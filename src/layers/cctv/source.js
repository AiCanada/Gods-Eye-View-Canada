import {
  ACTIVE_FRAME_REFRESH_MS,
  FRAME_ENDPOINT,
  MEDIA_ENDPOINT,
} from './sourcePolicy.js';
const FRAME_SOURCE_KINDS = new Set([
  'upstream-image',
  'hls-pull',
  'streetview',
  'synthetic',
]);
function safeNumber(value, fallback = NaN) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}
/**
 * Builds the URL for fetching a camera frame image from the backend
 * (contract 4: `/api/cctv/frame/:id?...&ts=<tick>[&active=1]`). The position
 * never rides along: the server reads it from its own catalogue. The pose the
 * browser draws (heading, field of view, pitch) does, for the Street View
 * fallback.
 * A home or business camera loads from its own loopback-only frame route.
 * @param {Object} camera - Camera object.
 * @param {number} [refreshMs=ACTIVE_FRAME_REFRESH_MS] - Refresh interval used for tick bucketing.
 * @param {Object} [options]
 * @param {boolean} [options.active=false] - Only the active camera's monitor
 *   plane and panel preview set this; map cards never do.
 * @param {boolean} [options.snapshotOnly=false] - A live camera's card asks
 *   for its registered photo alone (no stand-in frame, no health change).
 * @param {boolean} [options.liveOnly=false] - The docked camera asks for a
 *   current camera frame only (no placeholder, Street View or last good still).
 * @returns {string} Frame URL.
 */
function frameUrlFor(
  camera,
  refreshMs = ACTIVE_FRAME_REFRESH_MS,
  { active = false, snapshotOnly = false, liveOnly = false } = {},
) {
  const cadenceMs = Math.max(
    1000,
    safeNumber(refreshMs, ACTIVE_FRAME_REFRESH_MS),
  );
  const tick = Math.floor(Date.now() / cadenceMs);
  if (camera.privateFrameUrl) return `${camera.privateFrameUrl}?ts=${tick}`;
  const params = new URLSearchParams({
    label: camera.name,
    city: camera.city,
    heading: String(Math.round(camera.headingDeg)),
    fov: String(Math.round(camera.fovDeg)),
    pitch: String(
      Math.round(Number.isFinite(camera.pitchDeg) ? camera.pitchDeg : -10),
    ),
    ts: String(tick),
  });
  if (active) params.set('active', '1');
  if (liveOnly) params.set('liveOnly', '1');
  if (snapshotOnly) params.set('snapshotOnly', '1');
  return `${FRAME_ENDPOINT}/${encodeURIComponent(camera.id)}?${params.toString()}`;
}
function mediaUrlFor(camera) {
  return `${MEDIA_ENDPOINT}/${encodeURIComponent(camera.id)}?ts=${Math.floor(Date.now() / 15000)}`;
}
/** Supply catalog/health records and the existing registered camera URL families. */
export function createCctvSource({
  fetchImpl = (...args) => globalThis.fetch(...args),
} = {}) {
  async function read(path, key, { signal } = {}) {
    signal?.throwIfAborted();
    const response = await fetchImpl(path, { cache: 'no-store', signal });
    if (!response.ok) throw new Error('Camera source HTTP ' + response.status);
    const payload = await response.json();
    signal?.throwIfAborted();
    if (!Array.isArray(payload?.[key]))
      throw new Error('Malformed camera ' + key + ' snapshot');
    return payload;
  }
  return {
    /**
     * The public cameras nearest a point (contract 2): at most 1,000 within
     * `radiusKm` (50 km), nearest first, plus the server's `area` report. The
     * server answers no cameras without a point.
     * @param {{signal?: AbortSignal, lat?: number, lon?: number, radiusKm?: number}} [options]
     */
    getCatalog(options = {}) {
      const params = new URLSearchParams();
      if (Number.isFinite(options?.lat) && Number.isFinite(options?.lon)) {
        params.set('lat', options.lat.toFixed(5));
        params.set('lon', options.lon.toFixed(5));
        if (Number.isFinite(options.radiusKm))
          params.set('radiusKm', String(options.radiusKm));
      }
      const query = params.toString();
      return read(
        `/api/cctv/sources${query ? `?${query}` : ''}`,
        'sources',
        options,
      );
    },
    getHealth(options) {
      return read('/api/cctv/health', 'cameras', options);
    },
    getFrameUrl: frameUrlFor,
    getMediaUrl: mediaUrlFor,
    /** Read a registered frame and its provenance, including fallback frames. */
    async getFrame(
      camera,
      { signal, refreshMs, snapshotOnly = false, liveOnly = false } = {},
    ) {
      signal?.throwIfAborted();
      const response = await fetchImpl(
        frameUrlFor(camera, refreshMs, { snapshotOnly, liveOnly }),
        {
          cache: 'no-store',
          signal,
        },
      );
      if (!response.ok) throw new Error('Camera frame HTTP ' + response.status);
      const bytes = new Uint8Array(await response.arrayBuffer());
      signal?.throwIfAborted();
      const type = response.headers.get('content-type') || '';
      const sourceKind = response.headers.get('x-cctv-source');
      return {
        contentType: type.split(';')[0].trim().toLowerCase(),
        bytes,
        sourceKind: FRAME_SOURCE_KINDS.has(sourceKind) ? sourceKind : null,
      };
    },
  };
}
