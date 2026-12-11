import path from 'node:path';
import { promisify } from 'node:util';
import zlib from 'node:zlib';
import { createCctvCatalog } from './cctv/catalog.js';
import { normalizeFeedType, isVideoFeedType } from './cctv/normalize.js';
import {
  buildSyntheticCctvSvg,
  cctvLiveMediaType,
  cctvRasterImageType,
  proxyMediaResponse,
  createPublicOnlyFetch,
  fetchCctvImageFromUpstream,
  fetchTxdotSnapshot,
  fetchCctvMediaUpstream,
  watchDownstreamClose,
  setRoadCctvKeysRoot,
  setRoadCctvSiteSource,
} from './cctv/media.js';
import { sanitizeCctvRangeHeader } from './cctv/range.js';
import { admitSameSiteKeyless } from './common/same-site.js';
import { discardBody } from './common/http.js';
import { PROXY_SIGNALS } from '../../src/localRequestGate.mjs';
import { createHlsPuller, HlsCapacityError } from './cctv/stream.js';
import {
  CCTV_AREA_RADIUS_KM,
  CCTV_FRAME_CACHE_TTL_MS,
  CCTV_FRAME_FAILURES_MAX,
  CCTV_FRAME_FETCH_TIMEOUT_MS,
  CCTV_MEDIA_FETCH_TIMEOUT_MS,
  CCTV_HEALTH_MAX_ENTRIES,
  CCTV_HOST_BUDGET_FILE,
  CCTV_IBI_ACTIVE_REFRESH_MS,
  CCTV_IBI_CARD_REFRESH_MS,
  CCTV_IBI_LAST_GOOD_MAX_MS,
  CCTV_LOAD_CAP_HARD_LIMIT,
  ROAD511_CACHE_FILE,
} from './cctv/constants.js';
import {
  frameFailureBackoffMs,
  frameHostAllowed,
  resolveFrameUrl,
} from './cctv/frame-resolver.js';
import {
  GOOGLE_DEFAULT_PER_MIN,
  googleServerApiKey,
} from './places/google-key.js';
import {
  CCTV_PROXY_USER_AGENT,
  browserDirectImageUrl,
  roadMatchedThumbnail,
} from './cctv/upstream-headers.js';
import {
  clampCctvAreaRadiusKm,
  parseCctvAreaPoint,
  queryCctvArea,
} from './cctv/area.js';
import { createFrameCache } from './cctv/frame-cache.js';
import { createUpstreamGate, upstreamHostOf } from './cctv/upstream-gate.js';
import { createHostBudget, isBudgetedFrameUrl } from './cctv/host-budget.js';
import { fetchHlsClip, rangedBufferResponse } from './cctv/hls-clip.js';
import {
  HLS_PLAYLIST_MAX_BYTES,
  HLS_SEGMENT_MAX_BYTES,
  decodeHlsTarget,
  encodeHlsTarget,
  hlsTargetAllowed,
  isHlsPlaylist,
  rewriteHlsPlaylist,
  safeHlsPlaylistUrl,
} from './cctv/hls-proxy.js';
import {
  CCTV_THUMBNAIL_ALIGNMENT_MAX_KM,
  createThumbnailAlignmentStore,
  isAlignmentCameraId,
  normalizeThumbnailAlignment,
} from './cctv/thumbnail-alignments.js';
import {
  createRoad511Lookup,
  safeRoad511StillUrl,
  safeRoad511StreamUrl,
} from './cctv/road511-lookup.js';
import {
  originIs,
  resolvedAllowedHosts,
  servedRequestOrigin,
} from './common/allowed-hosts.js';
import { coalesceProxyRequest, readCappedResponseText } from './common/http.js';
import {
  clientKey,
  clientNetworkKey,
  makeCostRateLimiter,
  makeRateLimiter,
} from './common/rate-limit.js';
import {
  isOwnerDeviceRequest,
  sendOwnerRemovalRefusal,
} from '../../src/keySetupCore.mjs';
export { CCTV_FRAME_FETCH_TIMEOUT_MS, fetchCctvImageFromUpstream };

const gzip = promisify(zlib.gzip);

/** Placeholder text for a camera with no public still, by lookup state. */
const LOOKUP_PLACEHOLDERS = {
  'no-image': { status: 'NO PUBLIC IMAGE', message: 'No public image' },
  'no-key': {
    status: 'ROAD511 KEY NOT SET',
    message: 'Road511 lookup needs ROAD511_API_KEY',
  },
  'key-rejected': {
    status: 'ROAD511 KEY REJECTED',
    message: 'Road511 refused ROAD511_API_KEY',
  },
  unresolved: {
    status: 'SELECT CAMERA TO LOOK UP',
    message: 'Still not looked up yet',
  },
};

/** Camera id from a route path, or '' when it cannot be decoded. */
function cameraIdFrom(pathname, prefix) {
  try {
    return decodeURIComponent(pathname.slice(prefix.length).trim());
  } catch {
    return '';
  }
}

/** An http(s) .m3u8 URL: what the HLS puller behind /media can play. */
const isPullableHlsUrl = (url) =>
  /^https?:\/\//i.test(url) && /\.m3u8(?:\?|$)/i.test(url);

/** Street View runs only when CCTV_STREETVIEW_FALLBACK=1 (off by default). */
function streetViewEnabled() {
  return String(process.env.CCTV_STREETVIEW_FALLBACK || '').trim() === '1';
}

/**
 * Vite plugin: CCTV camera proxy with an area-scoped source index, frame and
 * media serving, per-host upstream gating, the 511 request budget, on-demand
 * Road511 still lookups, and health tracking.
 *
 * Endpoints:
 *   GET  /api/cctv/sources?lat&lon[&radiusKm] — cameras of one selected area
 *   GET  /api/cctv/health         — per-camera health/status report + counters
 *   GET  /api/cctv/stream/:id     — stream info (feedType, URLs) for a camera
 *   GET  /api/cctv/media/:id      — proxy live video media from upstream
 *   GET  /api/cctv/frame/:id      — single frame (cache, gate, placeholder)
 *   POST /api/cctv/lookup/:id     — look up one camera's still (explicit open)
 *
 * Location switch: CCTV is deliberately not in LOCATION_SWITCH_RELEASES. The
 * source index is global (one catalogue serves every place, cut per request),
 * the frame cache is small and bounded, and lookups are keyed by camera id, so
 * nothing here is area-keyed memory a change of place should release.
 *
 * @returns {import('vite').Plugin}
 */
export function cctvProxy({
  sourceRoot = process.cwd(),
  cacheDir = path.join(sourceRoot, '.gev-cache'),
  catalog,
  frameCache,
  upstreamGate,
  hostBudget,
  road511Lookup,
  // Test seam: the fetch for stills on hosts no catalogue vouches for. By
  // default those use the public-only fetch in cctv/media.js.
  guardedFetch,
  frameFailuresMax = CCTV_FRAME_FAILURES_MAX,
} = {}) {
  // Nothing below reads a file, opens a timer or contacts a network until the
  // first request: building the plugin is free.
  const cameras = catalog || createCctvCatalog({ sourceRoot, cacheDir });
  // POWER UP lists this catalogue's camera sites for the road CCTV keys.
  setRoadCctvSiteSource(() => cameras.snapshot());
  // Its stills are keyed from this checkout's saved road CCTV keys, the same
  // folder POWER UP's ROAD511 keys section writes (src/roadCctvKeysSetup.js).
  setRoadCctvKeysRoot(sourceRoot);
  const frames = frameCache || createFrameCache();
  const gate = upstreamGate || createUpstreamGate();
  // Hand-made thumbnail alignments, kept in a tracked config file.
  const alignments = createThumbnailAlignmentStore({ sourceRoot });
  const budget =
    hostBudget ||
    createHostBudget({ file: path.join(cacheDir, CCTV_HOST_BUDGET_FILE) });
  const road511 =
    road511Lookup ||
    createRoad511Lookup({ cacheFile: path.join(cacheDir, ROAD511_CACHE_FILE) });
  const lookupAllowed = makeRateLimiter({
    windowMs: 60_000,
    max: 30,
    globalMax: 120,
  });
  const counters = {
    upstreamFrameFetches: 0,
    frameCacheHits: 0,
    hostThrottled: 0,
    budgetDenied: 0,
    streetViewFetches: 0,
  };
  /** @type {Map<string,{id:string,status:string,sourceKind:string,label:string,message:string,updatedAt:number}>} */
  const health = new Map();
  /** Per-camera frame failures: { failures, until }, least recently failed
   * evicted first. While `until` is in the future the frame route serves the
   * placeholder without touching the upstream. */
  const frameFailures = new Map();
  /** One upstream still request per camera at a time, shared by every caller. */
  const inflightFrames = new Map();
  /** Live HLS sessions for pack cameras whose feed is an HLS playlist (see
   * ./cctv/stream.js). Shared across dev and preview. */
  const puller = createHlsPuller();

  /** Update the health entry for a camera, evicting the oldest entry if at capacity. */
  const setHealth = (cameraId, patch) => {
    if (!health.has(cameraId) && health.size >= CCTV_HEALTH_MAX_ENTRIES) {
      const oldest = health.keys().next().value;
      health.delete(oldest);
    }
    const prev = health.get(cameraId) || {};
    // Re-insert on every write so eviction is least-recently-updated: an active
    // camera must never be the one dropped because it was registered first.
    health.delete(cameraId);
    health.set(cameraId, {
      id: cameraId,
      status: patch.status || prev.status || 'unknown',
      sourceKind: patch.sourceKind || prev.sourceKind || 'unknown',
      label: patch.label || prev.label || '',
      message: patch.message || prev.message || '',
      updatedAt: Date.now(),
    });
  };

  /** Snapshot all camera health entries as an array. */
  const listHealth = () => Array.from(health.values());

  const noteFrameFailure = (cameraId) => {
    const failures = (frameFailures.get(cameraId)?.failures || 0) + 1;
    frameFailures.delete(cameraId);
    frameFailures.set(cameraId, {
      failures,
      until: Date.now() + frameFailureBackoffMs(failures),
    });
    while (frameFailures.size > frameFailuresMax) {
      frameFailures.delete(frameFailures.keys().next().value);
    }
  };

  /**
   * A catalogue camera by id. An id the catalogue does not know yet may belong
   * to a live pack saved on disk before a restart, so the saved lists are
   * adopted once (a file read, never a download) before giving up.
   */
  const findSource = async (snapshot, cameraId) => {
    if (!cameraId) return undefined;
    const known = snapshot.byId.get(cameraId);
    if (known) return known;
    if (!(await cameras.warmFromDisk())) return undefined;
    return (await cameras.snapshot()).byId.get(cameraId);
  };

  /**
   * The HLS stream of a video-only camera, or ''. One rule for every pack: the
   * stream the pack lists (`videoUrl`, Canadian, US and international alike),
   * else the one a Road511 lookup found. A camera with a still is never a
   * stream camera.
   */
  const streamUrlOf = (source, lookup) => {
    if (!source || normalizeFeedType(source.feedType) !== 'none') return '';
    if (lookup?.lookupState === 'resolved' && lookup.kind !== 'hls') return '';
    const listed = safeHlsPlaylistUrl(source.videoUrl);
    if (listed) return listed;
    return lookup?.lookupState === 'resolved' && lookup.kind === 'hls'
      ? safeHlsPlaylistUrl(lookup.url)
      : '';
  };

  /** The still a camera's frames come from, or '' for none (pack URL or looked-up still). */
  const stillUrlOf = (source, lookup) => {
    const feedType = normalizeFeedType(source?.feedType);
    if (feedType === 'none')
      return lookup?.lookupState === 'resolved' && lookup.kind !== 'hls'
        ? lookup.url
        : '';
    return (
      source?.snapshotUrl || (!isVideoFeedType(feedType) ? source?.url : '')
    );
  };

  /** Write JSON, gzipped when the client accepts it. */
  const sendJson = async (req, res, status, body, extraHeaders = {}) => {
    const json = JSON.stringify(body);
    const headers = {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      Vary: 'Accept-Encoding',
      ...extraHeaders,
    };
    const accepts = String(req?.headers?.['accept-encoding'] || '');
    if (/\bgzip\b/i.test(accepts)) {
      const packed = await gzip(json);
      res.writeHead(status, {
        ...headers,
        'Content-Encoding': 'gzip',
        'Content-Length': packed.length,
      });
      res.end(packed);
      return;
    }
    res.writeHead(status, headers);
    res.end(json);
  };

  /** Build a JSON payload describing stream info (feedType, URLs) for a camera. */
  const buildStreamPayload = (source, cameraId) => {
    const lookup = source ? road511.peek(source) : null;
    const rawType = normalizeFeedType(source?.feedType || 'image');
    const feedType = streamUrlOf(source, lookup)
      ? 'hls'
      : rawType === 'none' && lookup?.lookupState === 'resolved'
        ? 'image'
        : rawType;
    const stream = streamUrlOf(source, lookup);
    return {
      id: cameraId,
      feedType,
      // A stream-only camera's HLS is relayed through /api/cctv/hls (ask
      // /media/<id>?hls=1); a pack camera listed as HLS is pulled into a
      // leased session instead (/media/<id>?lease=<uuid>).
      hlsVia: stream ? 'proxy' : feedType === 'hls' ? 'pull' : undefined,
      // Only for a host whose certificate chain this server could not verify,
      // and only an https address: the browser plays that stream itself.
      directStreamUrl:
        stream &&
        stream.startsWith('https://') &&
        unverifiableStreamHosts.has(upstreamHostOf(stream))
          ? stream
          : null,
      mediaUrl: isVideoFeedType(feedType)
        ? `/api/cctv/media/${encodeURIComponent(cameraId)}`
        : null,
      frameUrl: `/api/cctv/frame/${encodeURIComponent(cameraId)}`,
      provider: source?.provider || '',
      sourceKind:
        source?.sourceKind || (source?.url ? 'configured' : 'fallback'),
    };
  };

  /** One camera as the /sources route lists it. */
  const serializeSource = (source, distKm) => {
    const lookup = road511.peek(source);
    const rawType = normalizeFeedType(source.feedType);
    const still = stillUrlOf(source, lookup);
    // A video-only camera plays its HLS stream through this origin (see
    // hls-proxy.js), whichever pack it came from.
    const stream = streamUrlOf(source, lookup);
    const feedType = stream
      ? 'hls'
      : rawType === 'none' && still
        ? 'image'
        : rawType;
    const lookupState = stream
      ? // Its stream is known: nothing is left to look up, and no Road511
        // request is spent on it.
        'resolved'
      : source.lookup === 'road511'
        ? lookup.lookupState
        : rawType === 'none'
          ? 'no-image'
          : 'resolved';
    const budgeted = isBudgetedFrameUrl(still);
    return {
      id: source.id,
      name: source.name,
      city: source.city,
      cityId: source.cityId,
      country: source.country || '',
      region: source.regionKey,
      provider: source.provider,
      lat: source.lat,
      lon: source.lon,
      headingDeg: source.headingDeg,
      headingConfidence: source.headingConfidence || '',
      pitchDeg: source.pitchDeg,
      fovDeg: source.fovDeg,
      rangeM: source.rangeM,
      mountHeightM: source.mountHeightM,
      groundElevationM: source.groundElevationM,
      feedType,
      // A live camera with a registered photo: its card shows that photo
      // (/frame/<id>?snapshotOnly=1, upstream's live-card snapshot).
      hasSnapshot: Boolean(source.snapshotUrl),
      // How an HLS camera plays: 'proxy' (?hls=1) or 'pull' (?lease=<uuid>).
      hlsVia: stream ? 'proxy' : feedType === 'hls' ? 'pull' : undefined,
      sourceKind: source.sourceKind || (source.url ? 'configured' : 'fallback'),
      poseSource: source.poseSource,
      model: source.model || '',
      manufacturer: source.manufacturer || '',
      license: source.license,
      // The pack a camera came from, a partner credit and the operator's own
      // camera code, and shipped ground heights (see cctv/groundHeights.js).
      pack: source.pack || '',
      credit: source.credit || '',
      code: source.code || '',
      groundHeights: source.groundHeights || null,
      // Set only for hosts the viewer's browser must load itself
      // (CCTV_BROWSER_DIRECT_HOSTS); every other still stays proxied.
      browserImageUrl: browserDirectImageUrl(source) || undefined,
      // Set only for hosts whose thumbnails are road-matched (CCTV_ROAD_MATCH_HOSTS).
      roadMatch: roadMatchedThumbnail(source) || undefined,
      distKm: Math.round(distKm * 1000) / 1000,
      lookup: source.lookup || '',
      lookupState,
      // 511 sites allow 20 requests a minute and 1,000 a day per host, so their
      // stills refresh every 15 minutes on cards and every minute when active.
      frameRefreshMs: budgeted ? CCTV_IBI_CARD_REFRESH_MS : undefined,
      activeFrameRefreshMs: budgeted ? CCTV_IBI_ACTIVE_REFRESH_MS : undefined,
      // The host those budgets are kept for (the world tape's recorder
      // shares them per host).
      budgetHost: budgeted ? upstreamHostOf(still) || undefined : undefined,
    };
  };

  const serveSources = async (req, res, url) => {
    const point = parseCctvAreaPoint(
      url.searchParams.get('lat'),
      url.searchParams.get('lon'),
    );
    if (!point) {
      // No point, no cameras: the whole catalogue is never sent.
      const snapshot = await cameras.snapshot();
      await sendJson(req, res, 200, {
        sources: [],
        area: {
          pointRequired: true,
          radiusKm: CCTV_AREA_RADIUS_KM,
          limit: CCTV_LOAD_CAP_HARD_LIMIT,
          total: snapshot.total,
          generation: snapshot.generation,
          pending: [],
        },
      });
      return;
    }
    const radiusKm = clampCctvAreaRadiusKm(url.searchParams.get('radiusKm'));
    // The area decides which live packs download; they are never fetched for
    // a place nobody selected. No `limit` query is read: 1,000 is fixed.
    const { pending } = await cameras.ensureArea({ ...point, radiusKm });
    const [snapshot] = await Promise.all([cameras.snapshot(), road511.ready()]);
    const { matches, area } = queryCctvArea(snapshot, { ...point, radiusKm });
    await sendJson(req, res, 200, {
      area: { ...area, generation: snapshot.generation, pending },
      // Packs the catalogue serves only part of. Live packs carry no cap, so
      // this is empty; the area cap is reported in `area` (capped, dropped).
      trimmedPacks: cameras.trimmedPacks?.() ?? [],
      sources: matches.map(({ source, distKm }) =>
        serializeSource(source, distKm),
      ),
    });
  };

  /**
   * Saved thumbnail alignments: GET lists them; POST /alignments/<id> saves one
   * ({lat, lon, bearingDeg}); DELETE /alignments/<id> forgets it. Writing
   * changes a tracked file, so it is same-origin only, exactly like a lookup.
   * The owner's own device through the tailnet mirror may save one but never
   * forget one: removing anything stored on the PC is done on the PC (owner
   * ruling 2026-10-11).
   */
  const serveAlignments = async (req, res, url, allowedHosts, snapshot) => {
    const refuse = (status, error, extra = {}) =>
      sendJson(req, res, status, { error }, extra);
    if (url.pathname === '/alignments' || url.pathname === '/alignments/') {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        await refuse(405, 'GET only', { Allow: 'GET' });
        return;
      }
      await sendJson(req, res, 200, { alignments: alignments.all() });
      return;
    }
    if (req.method !== 'POST' && req.method !== 'DELETE') {
      await refuse(405, 'POST or DELETE only', { Allow: 'POST, DELETE' });
      return;
    }
    if (req.method === 'DELETE' && isOwnerDeviceRequest(req)) {
      // Refused with no message: the saved alignment stays as it was.
      sendOwnerRemovalRefusal(res);
      return;
    }
    const headers = req.headers || {};
    const served = servedRequestOrigin(req, allowedHosts);
    if (!served) {
      await refuse(403, 'Refused for this host');
      return;
    }
    const site = String(headers['sec-fetch-site'] || '').toLowerCase();
    if (site && site !== 'same-origin') {
      await refuse(403, 'Cross-site request refused');
      return;
    }
    if (
      headers.origin !== undefined &&
      !originIs(headers.origin, served.origin)
    ) {
      await refuse(403, 'Cross-origin request refused');
      return;
    }
    const cameraId = cameraIdFrom(url.pathname, '/alignments/');
    if (!isAlignmentCameraId(cameraId)) {
      await refuse(400, 'Camera id required');
      return;
    }
    if (req.method === 'DELETE') {
      await sendJson(req, res, 200, { removed: alignments.remove(cameraId) });
      return;
    }
    if (
      !String(headers['content-type'] || '')
        .toLowerCase()
        .startsWith('application/json')
    ) {
      await refuse(415, 'Content-Type must be application/json');
      return;
    }
    const source = await findSource(snapshot, cameraId);
    if (!source) {
      await refuse(404, 'Unknown camera');
      return;
    }
    let raw = '';
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 4096) {
        await refuse(413, 'Body too large');
        return;
      }
    }
    let alignment = null;
    try {
      alignment = normalizeThumbnailAlignment(JSON.parse(raw));
    } catch {
      alignment = null;
    }
    if (!alignment) {
      await refuse(400, 'lat, lon and bearingDeg (or null) required');
      return;
    }
    // A thumbnail belongs by its camera: a spot far from it is a mistake or mischief.
    const dLat = (alignment.lat - Number(source.lat)) * 111.32;
    const dLon =
      (alignment.lon - Number(source.lon)) *
      111.32 *
      Math.cos((Number(source.lat) * Math.PI) / 180);
    if (!(Math.hypot(dLat, dLon) <= CCTV_THUMBNAIL_ALIGNMENT_MAX_KM)) {
      await refuse(
        400,
        `The spot must be within ${CCTV_THUMBNAIL_ALIGNMENT_MAX_KM} km of the camera`,
      );
      return;
    }
    await sendJson(req, res, 200, {
      id: cameraId,
      alignment: alignments.set(cameraId, alignment),
    });
  };

  const serveLookup = async (req, res, url, allowedHosts) => {
    const headers = req.headers || {};
    const refuse = (status, error, extra = {}) =>
      sendJson(req, res, status, { error }, extra);
    if (req.method !== 'POST') {
      await refuse(405, 'POST only', { Allow: 'POST' });
      return;
    }
    // Vite checks allowedHosts only after plugin middleware, so this route
    // checks the Host itself: a DNS-rebinding page (whose Origin matches its
    // own Host) or a tunnel to this port never spends a Road511 lookup.
    const served = servedRequestOrigin(req, allowedHosts);
    if (!served) {
      await refuse(403, 'Lookup refused for this host');
      return;
    }
    // Same-origin only: a browser marks a cross-site request, and a page on
    // another origin cannot send this JSON body without a preflight.
    const site = String(headers['sec-fetch-site'] || '').toLowerCase();
    if (site && site !== 'same-origin') {
      await refuse(403, 'Cross-site lookup refused');
      return;
    }
    // An Origin, when sent, must be exactly the origin this Host serves.
    if (
      headers.origin !== undefined &&
      !originIs(headers.origin, served.origin)
    ) {
      await refuse(403, 'Cross-origin lookup refused');
      return;
    }
    if (
      !String(headers['content-type'] || '')
        .toLowerCase()
        .startsWith('application/json')
    ) {
      await refuse(415, 'Content-Type must be application/json');
      return;
    }
    if (!lookupAllowed(clientKey(req))) {
      await sendJson(
        req,
        res,
        429,
        { lookupState: 'busy', feedType: 'none', retryAfterMs: 60_000 },
        { 'Retry-After': '60' },
      );
      return;
    }
    const cameraId = cameraIdFrom(url.pathname, '/lookup/');
    if (!cameraId) {
      await refuse(400, 'Camera id required');
      return;
    }
    const source = await findSource(await cameras.snapshot(), cameraId);
    const result = await road511.lookup(source);
    await sendJson(req, res, 200, {
      id: cameraId,
      lookupState: result.lookupState,
      feedType:
        result.lookupState === 'resolved' && result.kind === 'hls'
          ? 'hls'
          : result.lookupState === 'resolved' ||
              (source && normalizeFeedType(source.feedType) !== 'none')
            ? 'image'
            : 'none',
      // A looked-up stream plays through the HLS relay (?hls=1), not a pull.
      hlsVia:
        result.lookupState === 'resolved' && result.kind === 'hls'
          ? 'proxy'
          : undefined,
      retryAfterMs: Math.max(0, Math.round(result.retryAfterMs || 0)),
    });
  };

  let streetViewBudget; // undefined = not built yet; null = the explicit 0 opt-out

  /**
   * Fetch a Google Street View static image as a fallback frame. Server-side
   * call, never reaches the browser — prefers GOOGLE_MAPS_SERVER_API_KEY
   * (#33: a key scoped to Street View Static/Places, restricted by server IP
   * rather than HTTP referrer) and falls back to the browser-exposed
   * GOOGLE_MAPS_API_KEY for setups that haven't split the two yet. Only the
   * catalogue's own position and pose are ever sent.
   * Each IP (or IPv6 /64) has its own GEV_RATELIMIT_GOOGLE_PER_MIN window,
   * separate from Places. Setting it to 0 disables the limit.
   */
  const streetViewFallback = async (
    client,
    { lat, lon, heading, fov, pitch },
  ) => {
    const streetViewKey = googleServerApiKey();
    if (!streetViewKey || !Number.isFinite(lat) || !Number.isFinite(lon))
      return null;
    // Built on first use, after the standalone env has loaded.
    if (streetViewBudget === undefined)
      streetViewBudget = makeCostRateLimiter(
        process.env.GEV_RATELIMIT_GOOGLE_PER_MIN,
        GOOGLE_DEFAULT_PER_MIN,
      );
    if (streetViewBudget && !streetViewBudget(client)) return null;
    try {
      const sv = new URL('https://maps.googleapis.com/maps/api/streetview');
      sv.searchParams.set('size', '960x540');
      sv.searchParams.set('location', `${lat},${lon}`);
      sv.searchParams.set(
        'heading',
        String(Number.isFinite(heading) ? heading : 0),
      );
      sv.searchParams.set(
        'fov',
        String(Number.isFinite(fov) ? Math.max(20, Math.min(120, fov)) : 80),
      );
      sv.searchParams.set(
        'pitch',
        String(Number.isFinite(pitch) ? Math.max(-40, Math.min(20, pitch)) : 0),
      );
      sv.searchParams.set('source', 'outdoor');
      sv.searchParams.set('return_error_code', 'true');
      sv.searchParams.set('key', streetViewKey);

      counters.streetViewFetches += 1;
      const svResp = await fetch(sv.toString(), {
        headers: { 'User-Agent': 'gods-eye-view-cctv-proxy/1.0' },
        signal: AbortSignal.timeout(CCTV_FRAME_FETCH_TIMEOUT_MS),
      });
      const svType = cctvRasterImageType(svResp.headers.get('content-type'));
      if (!svResp.ok || !svType) {
        await discardBody(svResp);
        return null;
      }

      return {
        ok: true,
        body: Buffer.from(await svResp.arrayBuffer()),
        contentType: svType,
      };
    } catch {
      return null;
    }
  };

  const sendSynthetic = (
    res,
    { cameraId, label, city, status },
    extra = {},
  ) => {
    res.writeHead(200, {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'no-store',
      'X-CCTV-Source': 'synthetic',
      ...extra,
    });
    res.end(buildSyntheticCctvSvg({ cameraId, label, city, status }));
  };

  const sendStill = (res, still, cache, extra = {}) => {
    res.writeHead(200, {
      'Content-Type': still.contentType,
      'Cache-Control': 'no-store',
      'X-CCTV-Source': 'upstream-image',
      'X-CCTV-Cache': cache,
      ...extra,
    });
    res.end(still.body);
  };

  /**
   * One upstream still for a camera, through the host gate and (for 511
   * hosts) the request budget. Runs once per camera at a time; whoever starts
   * it records the outcome (cache, failure backoff, counters, health).
   */
  const fetchFrame = async (
    source,
    lookupStill,
    active,
    // A photo-only request (a live camera's card) records no health.
    { quiet = false } = {},
  ) => {
    const cameraId = source.id;
    const provider = source.provider || 'Configured source';
    const resolvedUrl =
      !lookupStill && source.frameResolver ? await resolveFrameUrl(source) : '';
    const candidate =
      resolvedUrl ||
      stillUrlOf(source, {
        lookupState: lookupStill ? 'resolved' : '',
        url: lookupStill,
      });
    if (!candidate) return { kind: 'missing', active };
    // A looked-up still or a page-advertised frame is on a host no catalogue
    // vouches for. It is fetched only from a public address (checked on the
    // address the connection uses), and every redirect hop must pass the same
    // test as the first URL. Catalogue stills keep fetch's own handling.
    const allowUrl = lookupStill
      ? (href) => Boolean(safeRoad511StillUrl(href))
      : resolvedUrl
        ? (href) => frameHostAllowed(source, new URL(href))
        : undefined;
    const budgeted = isBudgetedFrameUrl(candidate);
    if (budgeted) await budget.ready();
    let upstreamStatus = 0;
    const outcome = await gate.run(candidate, async () => {
      if (budgeted) {
        const grant = budget.take(upstreamHostOf(candidate), { active });
        if (!grant.ok)
          return { kind: 'budget', retryAfterMs: grant.retryAfterMs };
      }
      counters.upstreamFrameFetches += 1;
      // TxDOT ITS answers a JSON envelope around a base64 JPEG, not an image.
      if (source.sourceKind === 'txdot-its' && !lookupStill && !resolvedUrl) {
        const image = await fetchTxdotSnapshot(candidate);
        return image?.ok ? { kind: 'image', image } : { kind: 'failed' };
      }
      const image = await fetchCctvImageFromUpstream(candidate, {
        ...(allowUrl ? { allowUrl, fetchImpl: guardedFetch } : {}),
        // A budgeted 511 host allows 20 requests a minute: one grant is one
        // request, so a refusal there is never followed by a second attempt.
        secondAttempt: !budgeted,
        onResponse: (response) => {
          upstreamStatus = response.status;
          gate.noteResponse(candidate, response);
        },
      });
      return image?.ok ? { kind: 'image', image } : { kind: 'failed' };
    });
    let result;
    if (outcome.status === 'blocked') {
      result = { kind: 'blocked', retryAfterMs: outcome.retryAfterMs };
    } else if (outcome.status === 'throttled') {
      result = { kind: 'throttled' };
    } else if (
      outcome.value.kind === 'failed' &&
      (upstreamStatus === 429 || upstreamStatus === 503) &&
      gate.blockedFor(candidate) > 0
    ) {
      // The host said slow down: that is not this camera failing.
      result = { kind: 'blocked', retryAfterMs: gate.blockedFor(candidate) };
    } else {
      result = outcome.value;
    }

    if (result.kind === 'image') {
      frames.set(cameraId, {
        body: result.image.body,
        contentType: result.image.contentType,
      });
      frameFailures.delete(cameraId);
      if (!quiet)
        setHealth(cameraId, {
          status: 'ok',
          sourceKind: 'snapshot',
          label: provider,
          message: 'Upstream snapshot active',
        });
    } else if (result.kind === 'failed') {
      noteFrameFailure(cameraId);
    } else if (result.kind === 'budget') {
      counters.budgetDenied += 1;
    } else {
      counters.hostThrottled += 1;
    }
    return { ...result, active, budgeted };
  };

  /** `client` keys the Street View budget (read before the request awaited). */
  const serveFrame = async (req, res, url, snapshot, client) => {
    const cameraId = cameraIdFrom(url.pathname, '/frame/');
    // Only the active camera's monitor plane and panel preview send active=1.
    const active = url.searchParams.get('active') === '1';
    const source = await findSource(snapshot, cameraId);
    // A live camera card asks only for its registered photo. Its request
    // neither changes the camera's video health nor gets a stand-in frame
    // (Street View, a placeholder or a last good still): no photo is 404, a
    // photo that cannot be fetched is 503.
    const snapshotOnly = url.searchParams.get('snapshotOnly') === '1';
    // A docked still is labeled live: only a current camera frame may load.
    // No placeholder, Street View or last good still answers it; anything
    // else is refused with 503, as a photo-only request is.
    const liveOnly = url.searchParams.get('liveOnly') === '1';
    const refuseSnapshot = (status) => {
      res.writeHead(status, { 'Cache-Control': 'no-store' });
      res.end();
    };
    if (
      snapshotOnly &&
      (!source?.snapshotUrl ||
        !isVideoFeedType(normalizeFeedType(source.feedType)))
    ) {
      refuseSnapshot(404);
      return;
    }
    if (!source) {
      // Unknown id: the query's label, place and pose are never trusted, and
      // nothing upstream (Street View included) is contacted for it.
      if (liveOnly) {
        refuseSnapshot(503);
        return;
      }
      sendSynthetic(res, {
        cameraId: cameraId || 'camera',
        label: cameraId || 'camera',
        city: '',
        status: 'NO UPSTREAM CONFIGURED',
      });
      return;
    }
    const label = source.name || cameraId;
    const city = source.city || '';
    const provider = source.provider || 'Configured source';
    const feedType = normalizeFeedType(source.feedType);
    // /media reports a pullable HLS camera's health. Without a snapshot of
    // its own, the placeholder or Street View frame here says nothing about
    // its stream, so it leaves that health as it is.
    const keepHealth =
      feedType === 'hls' &&
      !source.snapshotUrl &&
      isPullableHlsUrl(source.url || '');
    const placeholder = (status, message, extra = {}) => {
      if (snapshotOnly || liveOnly) {
        refuseSnapshot(503);
        return;
      }
      if (!keepHealth)
        setHealth(cameraId, {
          status: 'degraded',
          sourceKind: 'synthetic',
          label: provider,
          message,
        });
      sendSynthetic(res, { cameraId, label, city, status }, extra);
    };

    // A camera with no public still shows its looked-up still once the user
    // opened it, else a placeholder. This route never calls Road511 itself.
    let lookupStill = '';
    if (feedType === 'none') {
      await road511.ready();
      const lookup = road511.peek(source);
      if (lookup.lookupState === 'resolved' && lookup.url) {
        lookupStill = lookup.url;
      } else {
        const state = !road511.eligible(source)
          ? 'no-image'
          : lookup.lookupState === 'no-image'
            ? 'no-image'
            : !road511.hasKey()
              ? 'no-key'
              : road511.keyRejected()
                ? 'key-rejected'
                : 'unresolved';
        const text = LOOKUP_PLACEHOLDERS[state];
        placeholder(text.status, text.message, { 'X-CCTV-Lookup': state });
        return;
      }
    }

    const unavailable = () =>
      placeholder(
        source.url || source.pageUrl || lookupStill
          ? 'UPSTREAM UNAVAILABLE'
          : 'NO UPSTREAM CONFIGURED',
        source.url || lookupStill
          ? 'Upstream unavailable'
          : 'No source configured',
      );
    // A camera the owner listed as browser-direct (CCTV_BROWSER_DIRECT_HOSTS)
    // is never fetched here, and no Street View request is spent on it.
    if (browserDirectImageUrl(source)) {
      unavailable();
      return;
    }

    const directUrl = stillUrlOf(source, {
      lookupState: lookupStill ? 'resolved' : '',
      url: lookupStill,
    });
    const budgeted = isBudgetedFrameUrl(directUrl);
    const reuseMs = budgeted
      ? active
        ? CCTV_IBI_ACTIVE_REFRESH_MS
        : CCTV_IBI_CARD_REFRESH_MS
      : CCTV_FRAME_CACHE_TTL_MS;
    const cached = frames.get(cameraId, reuseMs);
    if (cached) {
      counters.frameCacheHits += 1;
      sendStill(res, cached, 'hit');
      return;
    }
    /** A spent 511 budget or a blocked 511 host serves the last good still. */
    const held = (status, message, retryAfterMs = 0) => {
      const lastGood =
        budgeted && !snapshotOnly && !liveOnly
          ? frames.get(cameraId, CCTV_IBI_LAST_GOOD_MAX_MS)
          : null;
      const retry =
        retryAfterMs > 0
          ? { 'Retry-After': String(Math.ceil(retryAfterMs / 1000)) }
          : {};
      if (lastGood) {
        counters.frameCacheHits += 1;
        sendStill(res, lastGood, 'last-good', retry);
        return;
      }
      placeholder(status, message, retry);
    };

    // A camera inside its failure backoff is not retried yet.
    const failure = frameFailures.get(cameraId);
    if (failure && Date.now() < failure.until) {
      if (budgeted) held('UPSTREAM UNAVAILABLE', 'Upstream unavailable');
      else unavailable();
      return;
    }
    const hostProbe = directUrl || source.pageUrl || '';
    const blockedMs = hostProbe ? gate.blockedFor(hostProbe) : 0;
    if (blockedMs > 0) {
      counters.hostThrottled += 1;
      held('UPSTREAM RATE LIMITED', 'Upstream asked to slow down', blockedMs);
      return;
    }

    /**
     * Street View: opt-in, active camera only, never for a card. It spends the
     * Google key, so a forwarded request (whose client this server cannot
     * see) gets the placeholder, as if no key were configured. Any forwarding
     * header counts, even an empty one (upstream #1317). Each client spends
     * its own per-IP Google budget.
     *
     * The query sets only the view, the pose the browser draws the monitor
     * plane with (a camera the catalogue gives no pose, or one re-aimed in
     * ADJUST), so the stand-in faces the way the plane does; the position is
     * always the catalogue's.
     */
    const viewOf = (name, fallback) => {
      const raw = url.searchParams.get(name);
      const value = raw === null || raw.trim() === '' ? NaN : Number(raw);
      return Number.isFinite(value) ? value : fallback;
    };
    const streetView = async () => {
      if (snapshotOnly || liveOnly || !active || !streetViewEnabled())
        return false;
      if (PROXY_SIGNALS.some((name) => req.headers?.[name] !== undefined))
        return false;
      const heading = viewOf('heading', source.headingDeg);
      const sv = await streetViewFallback(client, {
        lat: source.lat,
        lon: source.lon,
        heading: Number.isFinite(heading)
          ? ((heading % 360) + 360) % 360
          : heading,
        fov: viewOf('fov', source.fovDeg),
        pitch: viewOf('pitch', source.pitchDeg),
      });
      if (!sv?.ok) return false;
      if (!keepHealth)
        setHealth(cameraId, {
          status: 'degraded',
          sourceKind: 'streetview',
          label: 'Google Street View',
          message: 'Fallback Street View frame',
        });
      res.writeHead(200, {
        'Content-Type': sv.contentType,
        'Cache-Control': 'no-store',
        'X-CCTV-Source': 'streetview',
      });
      res.end(sv.body);
      return true;
    };

    const videoFeed = isVideoFeedType(feedType);
    if (!directUrl && !source.frameResolver) {
      // Nothing to fetch. A video-only camera has no still, so it never reaches
      // Street View either.
      if (!videoFeed && (await streetView())) return;
      unavailable();
      return;
    }

    // A photo-only request fetches on its own, so it never takes over (or
    // records) the health of the camera's ordinary frame request.
    const inflightKey = snapshotOnly ? `${cameraId}#snapshot` : cameraId;
    let { promise } = coalesceProxyRequest(inflightFrames, inflightKey, () =>
      fetchFrame(source, lookupStill, active, { quiet: snapshotOnly }),
    );
    let result = await promise;
    if (result.kind === 'budget' && active && !result.active) {
      // A card's request was refused; the active camera may still have room.
      ({ promise } = coalesceProxyRequest(inflightFrames, inflightKey, () =>
        fetchFrame(source, lookupStill, true, { quiet: snapshotOnly }),
      ));
      result = await promise;
    }

    switch (result.kind) {
      case 'image':
        sendStill(res, result.image, 'miss');
        return;
      case 'budget':
        held(
          '511 LIMIT REACHED',
          '511 request limit reached',
          result.retryAfterMs,
        );
        return;
      case 'blocked':
        held(
          'UPSTREAM RATE LIMITED',
          'Upstream asked to slow down',
          result.retryAfterMs,
        );
        return;
      case 'throttled':
        held('UPSTREAM BUSY', 'Upstream queue full');
        return;
      default:
        if (await streetView()) return;
        unavailable();
    }
  };

  /**
   * Clips already cut. Keyed by camera AND by the token in the request address
   * (`clip=` or `ts=`), because a <video> fetches one address in several byte
   * ranges: every range of one address must come from the same bytes. Keyed by
   * camera alone, a clip rebuilt between two ranges had a different size, and
   * the second range answered 416 and stalled the player.
   */
  const streamClips = new Map();
  /** The newest build per camera, shared by tokens that arrive close together. */
  const latestStreamClip = new Map();
  /** The public-only fetch for stream hosts, made on first use. */
  let streamFetch = null;
  const STREAM_CLIP_MIN_REBUILD_MS = 4000;
  const STREAM_CLIPS_MAX = 48;

  const serveStreamClip = async (
    req,
    res,
    url,
    cameraId,
    source,
    playlistUrl,
  ) => {
    const now = Date.now();
    const token =
      url.searchParams.get('clip') || url.searchParams.get('ts') || '';
    const key = `${cameraId}|${token}`;
    let held = streamClips.get(key);
    if (!held) {
      const latest = latestStreamClip.get(cameraId);
      if (latest && now - latest.at < STREAM_CLIP_MIN_REBUILD_MS) {
        // Asked for again within a few seconds (thumbnail, plane and panel
        // all want it): the same build serves them, one upstream round.
        held = latest.entry;
      } else {
        const blockedMs = gate.blockedFor(playlistUrl);
        if (blockedMs) {
          res.writeHead(429, {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store',
            'Retry-After': String(Math.ceil(blockedMs / 1000)),
          });
          res.end(JSON.stringify({ error: 'Host is rate limited' }));
          return;
        }
        const entry = { clip: null, pending: null };
        // The stream is on a host no catalogue vouches for (Road511 named it):
        // public addresses only, and every playlist entry re-checked.
        entry.pending = fetchHlsClip(playlistUrl, {
          fetchImpl: guardedFetch || (streamFetch ||= createPublicOnlyFetch()),
          allowUrl: (href) =>
            Boolean(safeRoad511StreamUrl(href) || safeRoad511StillUrl(href)),
          headers: { 'User-Agent': CCTV_PROXY_USER_AGENT },
          signal: AbortSignal.timeout(CCTV_MEDIA_FETCH_TIMEOUT_MS),
        })
          .catch(() => null)
          .then((clip) => {
            entry.pending = null;
            entry.clip = clip;
            return clip;
          });
        latestStreamClip.set(cameraId, { at: now, entry });
        while (latestStreamClip.size > STREAM_CLIPS_MAX)
          latestStreamClip.delete(latestStreamClip.keys().next().value);
        held = entry;
      }
      streamClips.set(key, held);
      while (streamClips.size > STREAM_CLIPS_MAX)
        streamClips.delete(streamClips.keys().next().value);
    }
    const clip = held.pending ? await held.pending : held.clip;
    if (!clip) {
      // A failed build is not kept: the next request for this address tries again.
      streamClips.delete(key);
      if (latestStreamClip.get(cameraId)?.entry === held)
        latestStreamClip.delete(cameraId);
      setHealth(cameraId, {
        status: 'degraded',
        sourceKind: 'upstream',
        label: source.provider || 'Road511',
        message: 'Stream unavailable',
      });
      res.writeHead(502, {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      });
      res.end(JSON.stringify({ error: 'Stream unavailable' }));
      return;
    }
    setHealth(cameraId, {
      status: 'ok',
      sourceKind: 'stream',
      label: source.provider || 'Road511',
      message: 'Upstream stream active',
    });
    const answer = rangedBufferResponse(
      clip.body,
      clip.contentType,
      req.headers?.range,
    );
    res.writeHead(answer.status, answer.headers);
    res.end(req.method === 'HEAD' ? undefined : answer.body);
  };

  /**
   * Stream hosts whose certificate chain this server cannot verify (the operator
   * left out an intermediate certificate). A browser repairs that by itself; Node
   * rightly refuses, and certificate checking is never relaxed here. For these
   * hosts only, the stream payload also names the stream's own address so the
   * viewer's browser can play it directly.
   */
  const unverifiableStreamHosts = new Set();
  const CERT_CHAIN_ERRORS = new Set([
    'UNABLE_TO_VERIFY_LEAF_SIGNATURE',
    'UNABLE_TO_GET_ISSUER_CERT_LOCALLY',
  ]);

  /**
   * One HLS resource of a stream camera, through this origin: a playlist is
   * rewritten so everything in it returns here; anything else (a segment, an
   * init segment, a key) is passed through. `targetUrl` must stay on the
   * stream's own public host.
   */
  const serveHlsResource = async (
    req,
    res,
    cameraId,
    source,
    playlistUrl,
    targetUrl,
  ) => {
    const fail = (status, error) => {
      res.writeHead(status, {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      });
      res.end(JSON.stringify({ error }));
    };
    if (!hlsTargetAllowed(targetUrl, playlistUrl)) {
      fail(403, 'Not part of this stream');
      return;
    }
    const blockedMs = gate.blockedFor(targetUrl);
    if (blockedMs) {
      res.writeHead(429, {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
        'Retry-After': String(Math.ceil(blockedMs / 1000)),
      });
      res.end(JSON.stringify({ error: 'Host is rate limited' }));
      return;
    }
    const downstream = watchDownstreamClose(res);
    const proxied = (href) =>
      hlsTargetAllowed(href, playlistUrl)
        ? `/api/cctv/hls/${encodeURIComponent(cameraId)}?u=${encodeHlsTarget(href)}`
        : '';
    try {
      const headers = { 'User-Agent': CCTV_PROXY_USER_AGENT };
      const range = sanitizeCctvRangeHeader(req.headers?.range);
      if (range) headers.Range = range;
      const fetchStream =
        guardedFetch || (streamFetch ||= createPublicOnlyFetch());
      let href = targetUrl;
      let upstream = null;
      // A load balancer may bounce a request; followed by hand, same host only.
      for (let hop = 0; hop < 3; hop += 1) {
        upstream = await fetchStream(href, {
          headers,
          redirect: 'manual',
          signal: AbortSignal.any([
            downstream.signal,
            AbortSignal.timeout(CCTV_MEDIA_FETCH_TIMEOUT_MS),
          ]),
        });
        if (upstream.status < 300 || upstream.status >= 400) break;
        const location = upstream.headers.get('location') || '';
        try {
          await upstream.body?.cancel();
        } catch {
          /* already closed */
        }
        const next = location ? new URL(location, href).href : '';
        if (!next || !hlsTargetAllowed(next, playlistUrl)) {
          fail(502, 'Stream redirected elsewhere');
          return;
        }
        href = next;
      }
      if (downstream.closed) {
        try {
          await upstream.body?.cancel();
        } catch {
          /* already closed */
        }
        return;
      }
      gate.noteResponse(href, {
        status: upstream.status,
        headers: upstream.headers,
      });
      if (!upstream.ok || !upstream.body) {
        try {
          await upstream.body?.cancel();
        } catch {
          /* already closed */
        }
        if (href === playlistUrl) {
          setHealth(cameraId, {
            status: 'degraded',
            sourceKind: 'upstream',
            label: source.provider || 'Configured source',
            message: `Stream HTTP ${upstream.status}`,
          });
        }
        fail(
          upstream.status >= 400 ? upstream.status : 502,
          `Upstream returned ${upstream.status}`,
        );
        return;
      }
      const contentType = upstream.headers.get('content-type') || '';
      if (isHlsPlaylist(contentType, href)) {
        const { tooLarge, text } = await readCappedResponseText(
          upstream,
          HLS_PLAYLIST_MAX_BYTES,
        );
        if (tooLarge || !text.trimStart().startsWith('#EXTM3U')) {
          fail(502, 'Not an HLS playlist');
          return;
        }
        setHealth(cameraId, {
          status: 'ok',
          sourceKind: 'stream',
          label: source.provider || 'Configured source',
          message: 'Upstream stream active',
        });
        const body = rewriteHlsPlaylist(text, href, proxied);
        res.writeHead(200, {
          'Content-Type': 'application/vnd.apple.mpegurl',
          'Cache-Control': 'no-store',
        });
        res.end(body);
        return;
      }
      const declared = Number(upstream.headers.get('content-length'));
      if (Number.isFinite(declared) && declared > HLS_SEGMENT_MAX_BYTES) {
        try {
          await upstream.body.cancel();
        } catch {
          /* already closed */
        }
        fail(502, 'Segment too large');
        return;
      }
      const out = {
        'Content-Type': contentType || 'application/octet-stream',
        'Cache-Control': 'no-store',
      };
      for (const name of ['content-length', 'content-range', 'accept-ranges']) {
        const value = upstream.headers.get(name);
        if (value) out[name] = value;
      }
      res.writeHead(upstream.status, out);
      let sent = 0;
      for await (const chunk of upstream.body) {
        sent += chunk.byteLength;
        if (sent > HLS_SEGMENT_MAX_BYTES || downstream.closed) break;
        if (!res.write(chunk))
          await new Promise((resolve) => res.once('drain', resolve));
      }
      res.end();
    } catch (error) {
      if (downstream.closed) return;
      const timedOut =
        error?.name === 'AbortError' || error?.name === 'TimeoutError';
      // The public-only fetch reports the code on the error itself; plain fetch
      // puts it on the cause.
      if (
        CERT_CHAIN_ERRORS.has(error?.code) ||
        CERT_CHAIN_ERRORS.has(error?.cause?.code)
      ) {
        unverifiableStreamHosts.add(upstreamHostOf(playlistUrl));
        while (unverifiableStreamHosts.size > 256)
          unverifiableStreamHosts.delete(
            unverifiableStreamHosts.values().next().value,
          );
      }
      if (!res.headersSent)
        fail(
          timedOut ? 504 : 502,
          timedOut ? 'Stream timeout' : 'Stream proxy failed',
        );
      else res.end();
    }
  };

  /** `/hls/<id>?u=<address>`: a resource named by a playlist this proxy rewrote. */
  const serveHlsRoute = async (req, res, url, snapshot) => {
    const cameraId = cameraIdFrom(url.pathname, '/hls/') || '';
    const source = cameraId ? await findSource(snapshot, cameraId) : null;
    await road511.ready();
    const stream = source ? streamUrlOf(source, road511.peek(source)) : '';
    const target = decodeHlsTarget(url.searchParams.get('u') || '');
    if (!stream || !target) {
      res.writeHead(404, {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      });
      res.end(JSON.stringify({ error: 'No such stream resource' }));
      return;
    }
    await serveHlsResource(req, res, cameraId, source, stream, target);
  };

  /**
   * A pack camera whose feed is itself an HLS playlist: pulled into a bounded
   * session (./cctv/stream.js) that the viewer holds with a lease. GET with
   * `lease` answers the session playlist, `/seg_<n>.ts` its segments, and
   * DELETE releases the lease.
   */
  const servePulledHls = async (req, res, url, match, cameraId, source) => {
    const mediaUrl = source?.url || '';
    const leaseId = url.searchParams.get('lease');
    if (req.method === 'DELETE') {
      if (leaseId) puller.release(cameraId, leaseId);
      res.writeHead(204);
      res.end();
      return;
    }
    if (!/^[a-f0-9-]{36}$/i.test(leaseId || '')) {
      res.writeHead(400);
      res.end();
      return;
    }
    if (req.method !== 'GET') {
      res.writeHead(405);
      res.end();
      return;
    }
    if (!isPullableHlsUrl(mediaUrl)) {
      res.writeHead(503, { 'Content-Type': 'application/json' });
      res.end(
        JSON.stringify({
          error:
            'This stream requires an unsupported transport; use the frame fallback',
        }),
      );
      return;
    }
    if (match[2]) {
      const body = puller.getSegment(
        cameraId,
        url.searchParams.get('session'),
        Number(match[3]),
        leaseId,
      );
      res.writeHead(body ? 200 : 404, {
        'Content-Type': 'video/mp2t',
        'Cache-Control': 'no-store',
      });
      res.end(body || undefined);
      return;
    }
    const downstream = watchDownstreamClose(res);
    let entry;
    const cancelPending = () => {
      if (entry) puller.release(cameraId, leaseId);
    };
    try {
      entry = await puller.ensure(cameraId, mediaUrl, leaseId);
      if (downstream.closed) {
        cancelPending();
        return;
      }
      downstream.signal.addEventListener('abort', cancelPending, {
        once: true,
      });
      if (!(await puller.waitReady(entry, downstream.signal)))
        throw new Error('Stream unavailable');
      const playlist = await puller.buildPlaylist(entry, cameraId, leaseId);
      if (downstream.closed) return;
      if (!playlist) throw new Error('Stream unavailable');
      setHealth(cameraId, {
        status: 'ok',
        sourceKind: 'live',
        label: source?.provider || 'Configured source',
        message: 'Live HLS connected',
      });
      res.writeHead(200, {
        'Content-Type': 'application/vnd.apple.mpegurl',
        'Cache-Control': 'no-store',
        'X-CCTV-Source': 'hls-pull',
        'X-CCTV-Session': entry.token,
      });
      res.end(playlist);
    } catch (error) {
      // A capacity refusal says nothing about the source: keep its health.
      if (!(error instanceof HlsCapacityError))
        setHealth(cameraId, {
          status: 'degraded',
          sourceKind: 'fallback',
          label: source?.provider || 'Configured source',
          message: 'Live HLS unavailable',
        });
      if (!downstream.closed) {
        res.writeHead(503, {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store',
          'Retry-After': '2',
        });
        res.end(JSON.stringify({ error: 'Live stream unavailable' }));
      }
    } finally {
      downstream.signal.removeEventListener('abort', cancelPending);
    }
  };

  const serveMedia = async (req, res, url, snapshot) => {
    // `/media/<id>`, or `/media/<id>/seg_<n>.ts` inside a pulled HLS session.
    const match = /^\/media\/([^/]+)(?:\/(seg_(\d+)\.ts))?$/.exec(url.pathname);
    let cameraId = '';
    try {
      cameraId = match ? decodeURIComponent(match[1]).trim() : '';
    } catch {
      cameraId = '';
    }
    if (!cameraId) {
      res.writeHead(404, {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      });
      res.end(JSON.stringify({ error: 'not found' }));
      return;
    }
    const source = await findSource(snapshot, cameraId);
    const feedType = normalizeFeedType(source?.feedType || 'image');
    if (source && feedType === 'hls') {
      await servePulledHls(req, res, url, match, cameraId, source);
      return;
    }
    if (req.method === 'DELETE') {
      // A lease release for a camera that is not pulled: nothing to free.
      res.writeHead(204);
      res.end();
      return;
    }
    if (match[2] || (req.method !== 'GET' && req.method !== 'HEAD')) {
      res.writeHead(404);
      res.end();
      return;
    }
    // A video-only camera. `hls=1` (a browser that plays HLS itself): its
    // playlist, rewritten to come back through this origin. Otherwise a short
    // MP4 clip cut from the stream, which any browser plays (fragmented-MP4
    // streams only).
    if (source && feedType === 'none') {
      await road511.ready();
      const stream = streamUrlOf(source, road511.peek(source));
      if (stream) {
        if (url.searchParams.get('hls') === '1') {
          await serveHlsResource(req, res, cameraId, source, stream, stream);
        } else {
          await serveStreamClip(req, res, url, cameraId, source, stream);
        }
        return;
      }
    }
    // Live feeds only (upstream #595). A still camera is served by /frame,
    // whose fetch keeps redirects on the registered origin, accepts only
    // image/* and caps the body; relaying it here would bypass all three.
    if (
      source &&
      feedType !== 'none' &&
      !isVideoFeedType(feedType) &&
      feedType !== 'mjpeg'
    ) {
      res.writeHead(404, {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      });
      res.end(
        JSON.stringify({
          error: 'No live media for this camera; use the frame endpoint',
        }),
      );
      return;
    }
    // A camera with no public still or stream has nothing to proxy; its kept
    // video address (videoUrl) is never served.
    const mediaUrl = feedType === 'none' ? '' : source?.url || '';

    if (!mediaUrl || !/^https?:\/\//i.test(mediaUrl)) {
      if (source) {
        setHealth(cameraId, {
          status: 'degraded',
          sourceKind: 'fallback',
          label: source.provider || 'No upstream URL',
          message: 'No stream URL configured',
        });
      }
      res.writeHead(404, {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      });
      res.end(
        JSON.stringify({
          error: 'No media URL configured for this camera',
        }),
      );
      return;
    }

    // The 511 budget and host blocks apply here too, so this route is not a
    // way around them.
    const blockedMs = gate.blockedFor(mediaUrl);
    let denied = blockedMs;
    if (!denied && isBudgetedFrameUrl(mediaUrl)) {
      await budget.ready();
      const grant = budget.take(upstreamHostOf(mediaUrl), {
        active: url.searchParams.get('active') === '1',
      });
      if (!grant.ok) {
        counters.budgetDenied += 1;
        denied = Math.max(1000, grant.retryAfterMs);
      }
    } else if (denied) {
      counters.hostThrottled += 1;
    }
    if (denied) {
      res.writeHead(429, {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
        'Retry-After': String(Math.ceil(denied / 1000)),
      });
      res.end(JSON.stringify({ error: 'Upstream request limit reached' }));
      return;
    }

    // Bound before the request goes out: most of the wait is before any
    // header arrives, and a viewer who leaves during it must take the
    // upstream request with them.
    const downstream = watchDownstreamClose(res);
    try {
      const upstreamHeaders = {
        'User-Agent': CCTV_PROXY_USER_AGENT,
      };
      // Never forward the client's own string: a Range this proxy does
      // not accept is dropped and the request proceeds without one.
      const requestRange = sanitizeCctvRangeHeader(req.headers?.range);
      if (requestRange) upstreamHeaders.Range = requestRange;
      const upstream = await fetchCctvMediaUpstream(mediaUrl, {
        headers: upstreamHeaders,
        signal: downstream.signal,
      });
      if (downstream.closed) {
        // The headers arrived for a viewer who is no longer there.
        try {
          await upstream.body?.cancel();
        } catch {
          /* already closed */
        }
        return;
      }
      gate.noteResponse(mediaUrl, {
        status: upstream.status,
        headers: upstream.headers,
      });
      if (!upstream.ok) {
        try {
          await upstream.body?.cancel();
        } catch {
          /* already closed */
        }
        setHealth(cameraId, {
          status: 'degraded',
          sourceKind: 'upstream',
          label: source?.provider || 'Configured source',
          message: `Upstream HTTP ${upstream.status}`,
        });
        res.writeHead(upstream.status, {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store',
        });
        res.end(
          JSON.stringify({
            error: `Upstream returned ${upstream.status}`,
          }),
        );
        return;
      }

      // The relayed type is the feed kind's own, checked before the camera
      // counts as healthy and before any byte is relayed (upstream #1317).
      // An HLS camera is pulled by its own route above.
      const contentType = cctvLiveMediaType(
        feedType,
        upstream.headers.get('content-type'),
      );
      if (!contentType) {
        try {
          await upstream.body?.cancel();
        } catch {
          /* already closed */
        }
        setHealth(cameraId, {
          status: 'degraded',
          sourceKind: 'upstream',
          label: source?.provider || 'Configured source',
          message: 'Unexpected media type',
        });
        res.writeHead(502, {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store',
        });
        res.end(JSON.stringify({ error: 'Media proxy failed' }));
        return;
      }
      setHealth(cameraId, {
        status: 'ok',
        sourceKind: isVideoFeedType(feedType) ? 'live' : 'snapshot',
        label: source?.provider || 'Configured source',
        message: isVideoFeedType(feedType)
          ? 'Live stream connected'
          : 'Snapshot feed connected',
      });

      await proxyMediaResponse(res, upstream, {
        contentType,
        sourceHeader: isVideoFeedType(feedType)
          ? 'live-media'
          : 'upstream-image',
      });
    } catch (error) {
      if (downstream.closed) {
        // The viewer left mid-request. That is not a camera fault and
        // there is nobody to answer.
        return;
      }
      const timedOut =
        error?.name === 'AbortError' || error?.name === 'TimeoutError';
      // GET /api/cctv/health serializes `message`, and the CCTV panel renders
      // it as a status label, so the raw error (which names the camera's
      // upstream host) never goes there or into the log. The status codes
      // below carry the diagnosis: 504 for a timeout, 502 otherwise.
      console.warn('[CCTV Proxy] media fetch failed');
      setHealth(cameraId, {
        status: 'degraded',
        sourceKind: 'upstream',
        label: source?.provider || 'Configured source',
        message: 'Media fetch failed',
      });
      res.writeHead(timedOut ? 504 : 502, {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      });
      res.end(
        JSON.stringify({
          error: timedOut ? 'Upstream media timeout' : 'Media proxy failed',
        }),
      );
    }
  };

  /** @param {'server' | 'preview'} section - Which Vite server's hosts apply. */
  const installMiddleware = (server, section) => {
    // The hosts this server answers, for the route that checks Host itself.
    const allowedHosts = resolvedAllowedHosts(server.config, section);
    server.httpServer?.on('close', () => {
      puller.shutdown();
    });
    server.middlewares.use('/api/cctv', async (req, res) => {
      try {
        const url = new URL(req.url || '/', 'http://localhost');
        // Refuse cross-site requests before any catalog or upstream work. The
        // keyless gate keeps the routes reachable behind a reverse proxy; the
        // key-bearing Street View fallback has its own check.
        if (admitSameSiteKeyless(req, res)) return;
        // Read before any await: a socket the client has closed has no address.
        const client = clientNetworkKey(req);

        if (url.pathname === '/sources') {
          await serveSources(req, res, url);
          return;
        }

        if (url.pathname === '/health') {
          res.writeHead(200, {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store',
          });
          res.end(
            JSON.stringify({
              cameras: listHealth(),
              counters: {
                ...counters,
                road511Calls: road511.counters.road511Calls,
                road511CacheHits: road511.counters.road511CacheHits,
              },
              frameFailures: frameFailures.size,
            }),
          );
          return;
        }

        if (url.pathname.startsWith('/lookup/')) {
          await serveLookup(req, res, url, allowedHosts);
          return;
        }

        const snapshot = await cameras.snapshot();

        if (
          url.pathname === '/alignments' ||
          url.pathname.startsWith('/alignments/')
        ) {
          await serveAlignments(req, res, url, allowedHosts, snapshot);
          return;
        }

        if (url.pathname.startsWith('/stream/')) {
          const cameraId = cameraIdFrom(url.pathname, '/stream/') || 'camera';
          const source = await findSource(snapshot, cameraId);
          if (source) await road511.ready();
          const payload = buildStreamPayload(source, cameraId);
          res.writeHead(200, {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store',
          });
          res.end(JSON.stringify(payload));
          return;
        }

        if (url.pathname.startsWith('/media/')) {
          await serveMedia(req, res, url, snapshot);
          return;
        }

        if (url.pathname.startsWith('/hls/')) {
          await serveHlsRoute(req, res, url, snapshot);
          return;
        }

        if (!url.pathname.startsWith('/frame/')) {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'not found' }));
          return;
        }

        await serveFrame(req, res, url, snapshot, client);
      } catch (error) {
        console.error('[CCTV Proxy]', error?.message || String(error));
        if (!res.headersSent) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
        }
        res.end(JSON.stringify({ error: 'CCTV proxy error' }));
      }
    });
  };
  return {
    name: 'cctv-proxy',
    // The catalogue's size once it has been built (open data, no key); the
    // layer counts' warm-up builds it once when the cache is empty.
    api: {
      readLayerCount: () => cameras.cachedCount?.() ?? null,
      warmLayerCount: () => cameras.snapshot(),
    },
    configureServer: (server) => installMiddleware(server, 'server'),
    configurePreviewServer: (server) => installMiddleware(server, 'preview'),
  };
}
