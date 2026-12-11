import {
  CCTV_SOURCE_FETCH_TIMEOUT_MS,
  LITHUANIA_CAMERAS_URL,
  LITHUANIA_FRAME_PATH,
  LITHUANIA_LOCATIONS_URL,
  LITHUANIA_MAX_CATALOG_BYTES,
} from './constants.js';
import { cameraDisplayCode, fallbackHeadingFromId } from './normalize.js';
import { readCatalogsTogether } from './catalogPair.js';

/**
 * One Eismoinfo camera row joined by ID to its VKR location feature -> one
 * catalog source, or null. Only the official still endpoint is registered.
 *
 * @param {object} row - Element of `camera-info-table`.
 * @param {object} feature - The VKR layer feature with the same id.
 * @returns {?object}
 */
export function lithuaniaCameraToSource(row, feature) {
  const id = String(row?.id ?? '');
  if (!/^[1-9]\d{0,8}$/.test(id) || String(feature?.id) !== id) return null;
  const point = feature?.points?.[0]?.point;
  if (!Array.isArray(point) || point.length !== 2) return null;
  const [lat, lon] = point;
  if (
    !Number.isFinite(lat) ||
    !Number.isFinite(lon) ||
    lat < 53.8 ||
    lat > 56.5 ||
    lon < 20.8 ||
    lon > 26.9
  )
    return null;
  try {
    const url = new URL(row.image);
    if (
      url.origin !== 'https://eismoinfo.lt' ||
      url.username ||
      url.password ||
      url.pathname !== LITHUANIA_FRAME_PATH ||
      url.searchParams.get('id') !== id
    )
      return null;
  } catch {
    return null;
  }
  // Reconstruct so extra query parameters cannot alter the request.
  const imageUrl = `https://eismoinfo.lt${LITHUANIA_FRAME_PATH}?id=${id}`;
  const cameraId = `lithuania-${id}`;
  const name = String(row.name || feature.name || `Lietuva ${id}`)
    .trim()
    .slice(0, 160);
  return {
    id: cameraId,
    name,
    city: 'Lithuania / Lietuva',
    cityId: 'lithuania',
    country: 'LT',
    provider: 'Via Lietuva / Eismoinfo',
    lat,
    lon,
    // No calibrated pose is published; use the app's low-confidence prior.
    headingDeg: fallbackHeadingFromId(cameraId),
    headingConfidence: 'low',
    pitchDeg: -18,
    fovDeg: 44,
    rangeM: 145,
    mountHeightM: 8,
    feedType: 'image',
    url: imageUrl,
    snapshotUrl: imageUrl,
    sourceKind: 'eismoinfo-public',
    credit:
      'Via Lietuva / eismoinfo.lt — periodically updated road-camera stills',
    code: cameraDisplayCode(name.toUpperCase()),
  };
}

/**
 * Via Lietuva / Eismoinfo road cameras: the camera table joined by ID to the
 * VKR location layer, two bounded requests read together (either failing
 * cancels the other). Every camera with a published location and the official
 * still endpoint is kept: no cap, no prioritization.
 *
 * @param {{fetchImpl?: typeof fetch}} [options]
 * @returns {Promise<Array<object>>}
 */
export async function loadLithuaniaSources({ fetchImpl = fetch } = {}) {
  try {
    const [rows, layers] = await readCatalogsTogether(
      [
        { url: LITHUANIA_CAMERAS_URL, label: 'cameras' },
        { url: LITHUANIA_LOCATIONS_URL, label: 'locations' },
      ],
      {
        accept: 'application/json',
        maxBytes: LITHUANIA_MAX_CATALOG_BYTES,
        timeoutMs: CCTV_SOURCE_FETCH_TIMEOUT_MS,
        parse: JSON.parse,
        fetchImpl,
      },
    );
    if (!Array.isArray(rows) || !Array.isArray(layers)) return [];
    const features = layers.find((layer) => layer?.layer === 'VKR')?.features;
    if (!Array.isArray(features)) return [];
    const locations = new Map(
      features.filter(Boolean).map((feature) => [String(feature.id), feature]),
    );
    const cameras = new Map();
    for (const row of rows) {
      const camera = lithuaniaCameraToSource(
        row,
        locations.get(String(row?.id)),
      );
      if (camera && !cameras.has(camera.id)) cameras.set(camera.id, camera);
    }
    console.log(`[CCTV] Loaded Lithuania camera sources: ${cameras.size}`);
    return [...cameras.values()];
  } catch (error) {
    console.warn(
      '[CCTV] Lithuania camera download error:',
      error?.message || error,
    );
    return [];
  }
}
