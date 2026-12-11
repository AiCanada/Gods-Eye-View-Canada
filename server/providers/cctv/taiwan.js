import {
  CCTV_SOURCE_FETCH_TIMEOUT_MS,
  TAIWAN_FREEWAY_CCTV_URL,
  TAIWAN_HIGHWAY_CCTV_URL,
  TAIWAN_HIGHWAY_IMAGE_ORIGINS,
  TAIWAN_MAX_CATALOG_BYTES,
} from './constants.js';
import { cameraDisplayCode, fallbackHeadingFromId } from './normalize.js';
import { readResponseTextCapped } from '../common/http.js';

/**
 * The Freeway Bureau's camera servers and the motion-JPEG stream path each
 * publishes. A camera is registered under its stream address rebuilt from the
 * host and camera number alone, the form God's Eye View Canada's bundled
 * Taiwan cameras use, so the same camera in both is one camera (the catalogue
 * matches still addresses); the frame proxy relays the stream's first JPEG.
 */
const FREEWAY_STREAM_PATHS = new Map([
  ['cctvn.freeway.gov.tw', '/abs2mjpg/bmjpg'],
  ['cctvn5.freeway.gov.tw', '/abs2mjpg/bmjpg'],
  ['cctvc.freeway.gov.tw', '/abs2mjpg/bmjpg'],
  ['cctvs.freeway.gov.tw', '/live-view/mjpg/video.cgi'],
]);

const DIRECTIONS = { N: 'N', S: 'S', E: 'E', W: 'W' };
const TAIWAN_HIGHWAY_CAMERA_HOSTS = new Set(
  TAIWAN_HIGHWAY_IMAGE_ORIGINS.map((origin) => new URL(origin).hostname),
);

/** Taiwan's main island with slack for the coast; the tables have no
 * offshore-island cameras. */
function isLikelyTaiwanCoordinate(lat, lon) {
  return (
    Number.isFinite(lat) &&
    Number.isFinite(lon) &&
    lat >= 21.8 &&
    lat <= 25.4 &&
    lon >= 119.9 &&
    lon <= 122.1
  );
}

const XML_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
};

function codePoint(value, radix) {
  const code = parseInt(value, radix);
  return Number.isInteger(code) && code > 0 && code <= 0x10ffff
    ? String.fromCodePoint(code)
    : '';
}

function decodeXml(text) {
  return String(text ?? '')
    .replace(
      /&(?:(amp|lt|gt|quot|apos)|#(\d{1,7})|#x([0-9a-fA-F]{1,6}));/g,
      (_, name, dec, hex) =>
        name ? XML_ENTITIES[name] : codePoint(dec ?? hex, dec ? 10 : 16),
    )
    .trim();
}

function tag(block, name) {
  const match = new RegExp(`<${name}>([^<]*)</${name}>`).exec(block);
  return match ? decodeXml(match[1]) : '';
}

/**
 * Parse a MOTC 2.0 `CCTVList` document (both bureaus publish one) into flat
 * rows. Regex-based: the schema is flat, and only these fields are read.
 *
 * @param {string} xml
 * @returns {Array<object>}
 */
export function parseTaiwanCctvXml(xml) {
  const rows = [];
  const blockRe = /<CCTV>([\s\S]*?)<\/CCTV>/g;
  let match;
  while ((match = blockRe.exec(String(xml || ''))) !== null) {
    const block = match[1];
    rows.push({
      cctvId: tag(block, 'CCTVID'),
      streamUrl: tag(block, 'VideoStreamURL'),
      lat: Number(tag(block, 'PositionLat')),
      lon: Number(tag(block, 'PositionLon')),
      roadName: tag(block, 'RoadName'),
      direction: tag(block, 'RoadDirection'),
      sectionStart: tag(block, 'Start'),
      sectionEnd: tag(block, 'End'),
      mile: tag(block, 'LocationMile'),
    });
  }
  return rows;
}

/**
 * A published Freeway Bureau stream URL -> its stream address rebuilt from the
 * host and camera number (so extra query parameters cannot alter the
 * request), with the host label and camera number, or null.
 *
 * @param {string} streamUrl
 * @returns {?{streamUrl: string, host: string, camera: string}}
 */
export function taiwanFreewayStream(streamUrl) {
  let url;
  try {
    url = new URL(String(streamUrl ?? ''));
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' || url.username || url.password || url.port)
    return null;
  const path = FREEWAY_STREAM_PATHS.get(url.hostname);
  if (!path || url.pathname !== path) return null;
  const camera = url.searchParams.get('camera') || '';
  if (!/^[A-Za-z0-9-]{1,40}$/.test(camera)) return null;
  return {
    streamUrl: `https://${url.hostname}${path}?camera=${camera}`,
    host: url.hostname.split('.')[0],
    camera,
  };
}

/** A row's display name: road, direction, mile and section, else its ID. */
function taiwanCameraName(row, fallback) {
  const road = String(row.roadName ?? '').trim();
  const direction = DIRECTIONS[String(row.direction ?? '').trim()] || '';
  const mile = String(row.mile ?? '').trim();
  const section = [row.sectionStart, row.sectionEnd]
    .map((part) => String(part ?? '').trim())
    .filter(Boolean)
    .join('→');
  // A bare carriageway letter is not a name.
  const name =
    road || mile || section
      ? [road, direction, mile, section].filter(Boolean).join(' ')
      : '';
  return { name: (name || fallback).slice(0, 160), road, mile };
}

/** The pose and record fields every Taiwan camera shares: the tables give the
 * carriageway direction, not the camera's bearing, so the pose is the shared
 * low-confidence prior. */
function taiwanRecord(cameraId) {
  return {
    city: 'Taiwan / 臺灣',
    cityId: 'taiwan',
    country: 'TW',
    headingDeg: fallbackHeadingFromId(cameraId),
    headingConfidence: 'low',
    pitchDeg: -18,
    fovDeg: 44,
    rangeM: 145,
    mountHeightM: 8,
    // A still: the frame proxy relays the stream's first JPEG.
    feedType: 'image',
  };
}

/**
 * One Freeway Bureau row -> one catalog source, or null.
 *
 * @param {object} row - Output of parseTaiwanCctvXml.
 * @returns {?object}
 */
export function taiwanCameraToSource(row) {
  if (!row || typeof row !== 'object') return null;
  const { lat, lon } = row;
  if (!isLikelyTaiwanCoordinate(lat, lon)) return null;
  const stream = taiwanFreewayStream(row.streamUrl);
  if (!stream) return null;
  // CCTVID carries Chinese place names and a few IDs repeat across distinct
  // cameras, so the stable key is the camera server plus its camera number.
  const rawId = String(row.cctvId ?? '')
    .trim()
    .slice(0, 80);
  const cameraId = `tw-freeway-${stream.host}-${stream.camera.toLowerCase()}`;
  const { name, road, mile } = taiwanCameraName(
    row,
    rawId || `Freeway camera ${stream.camera}`,
  );
  return {
    id: cameraId,
    name,
    provider: 'Freeway Bureau, MOTC',
    lat,
    lon,
    ...taiwanRecord(cameraId),
    url: stream.streamUrl,
    snapshotUrl: stream.streamUrl,
    sourceKind: 'tw-freeway-motc',
    license:
      'Freeway Bureau, MOTC open data, Open Government Data License, Taiwan (Version 1.0)',
    code: cameraDisplayCode(
      `${road} ${mile}`.trim().toUpperCase() || stream.camera,
    ),
  };
}

/**
 * One Highway Bureau row -> one catalog source, or null. Its stream must be
 * on one of the bureau's eight HTTPS camera servers, at a plain camera path.
 *
 * @param {object} row - Output of parseTaiwanCctvXml.
 * @returns {?object}
 */
export function taiwanHighwayCameraToSource(row) {
  if (!row || typeof row !== 'object') return null;
  const { lat, lon } = row;
  if (!isLikelyTaiwanCoordinate(lat, lon)) return null;
  let url;
  try {
    url = new URL(String(row.streamUrl ?? ''));
  } catch {
    return null;
  }
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.port ||
    url.search ||
    url.hash ||
    !TAIWAN_HIGHWAY_CAMERA_HOSTS.has(url.hostname) ||
    !/^\/[A-Za-z0-9._+~-]{1,100}$/.test(url.pathname) ||
    url.pathname.includes('..')
  )
    return null;
  const rawId = String(row.cctvId ?? '').trim();
  if (!/^[A-Za-z0-9-]{1,80}$/.test(rawId)) return null;
  const cameraId = `tw-thb-${rawId.toLowerCase()}`;
  const { name, road, mile } = taiwanCameraName(row, rawId);
  return {
    id: cameraId,
    name,
    provider: 'Highway Bureau, MOTC',
    lat,
    lon,
    ...taiwanRecord(cameraId),
    url: url.href,
    snapshotUrl: url.href,
    sourceKind: 'taiwan-highway-motc',
    license: 'Highway Bureau, MOTC open data',
    code: cameraDisplayCode(`${road} ${mile}`.trim().toUpperCase() || rawId),
  };
}

/** One bureau's table, read with redirects refused and the body capped. */
async function readTaiwanTable(url, label, fetchImpl) {
  const signal = AbortSignal.timeout(CCTV_SOURCE_FETCH_TIMEOUT_MS);
  const response = await fetchImpl(url, {
    headers: { Accept: 'application/xml,text/xml' },
    redirect: 'manual',
    signal,
  });
  if (!response.ok) {
    await response.body?.cancel().catch(() => {});
    throw new Error(
      response.status >= 300 && response.status < 400
        ? `${label} catalog redirected; redirects are not followed`
        : `${label} catalog HTTP ${response.status}`,
    );
  }
  return readResponseTextCapped(response, TAIWAN_MAX_CATALOG_BYTES, signal);
}

/**
 * Taiwan's national freeway (Freeway Bureau) and provincial-road (Highway
 * Bureau) cameras from their keyless MOTC 2.0 tables, read side by side. Every
 * camera with a usable stream and place is kept: no cap, no prioritization.
 * One table failing leaves the other's cameras, marked `partial` so the live
 * pack asks again soon instead of keeping half the island for the day; both
 * failing is an empty pack. CCTV_TAIWAN_URL overrides the freeway table.
 *
 * @param {{fetchImpl?: typeof fetch, env?: object}} [options]
 * @returns {Promise<Array<object> & {partial?: true}>}
 */
export async function loadTaiwanSources({
  fetchImpl = fetch,
  env = process.env,
} = {}) {
  const tables = [
    {
      label: 'Freeway Bureau',
      url: String(env.CCTV_TAIWAN_URL || '').trim() || TAIWAN_FREEWAY_CCTV_URL,
      toSource: taiwanCameraToSource,
    },
    {
      label: 'Highway Bureau',
      url: TAIWAN_HIGHWAY_CCTV_URL,
      toSource: taiwanHighwayCameraToSource,
    },
  ];
  const results = await Promise.allSettled(
    tables.map((table) => readTaiwanTable(table.url, table.label, fetchImpl)),
  );
  const cameras = new Map();
  const failed = [];
  results.forEach((result, i) => {
    const table = tables[i];
    if (result.status === 'rejected') {
      failed.push(`${table.label}: ${result.reason?.message || result.reason}`);
      return;
    }
    let usable = 0;
    for (const row of parseTaiwanCctvXml(result.value)) {
      const camera = table.toSource(row);
      if (!camera || cameras.has(camera.id)) continue;
      cameras.set(camera.id, camera);
      usable += 1;
    }
    if (!usable) failed.push(`${table.label}: no usable cameras in the table`);
  });
  const sources = [...cameras.values()];
  if (failed.length)
    console.warn(`[CCTV] Taiwan camera download: ${failed.join('; ')}`);
  console.log(`[CCTV] Loaded Taiwan camera sources: ${sources.length}`);
  if (sources.length && failed.length) sources.partial = true;
  return sources;
}
