import { attachCctvVideo, mediaUrlKey } from './videoPlayback.js';
import {
  CCTV_CARD_FADE_START_M,
  CCTV_CARD_FADE_END_M,
} from '../../data/cctvCards.js';
import {
  CCTV_PROJECTION_OVERLAY_SOURCE_ID,
  CCTV_PROJECTION_OVERLAY_SOURCE_OPTIONS,
  PLANE_OUTLINE_COLOR,
  PROJECTION_CANVAS_WIDTH,
  PROJECTION_CANVAS_HEIGHT,
  PROJECTION_PLANE_ALPHA,
} from './policy.js';
import { findQuery } from '../../render/rendererOf.js';

/**
 * The monitor plane's title card as the overlay host lays it out above its
 * anchor (CSS px): its gap, and width per character plus padding; and how
 * far a choice of anchor is held before it changes.
 */
const TITLE_GAP_PX = 6;
const TITLE_CHAR_PX = 8.2;
const TITLE_PAD_PX = 24;
const TITLE_HOLD_PX = 8;
/** A higher plane point takes the title once it stands this far above (under
 * the gap, so the card over the kept point still clears it). */
const TITLE_POINT_HOLD_PX = 4;

/**
 * Image currently bound to the monitor plane (video element or canvas buffer).
 * @param {Object} runtime - Projection runtime.
 * @returns {HTMLCanvasElement|HTMLVideoElement|*}
 */
export function projectionImageSource(runtime) {
  // A video drawn through the canvas buffers (`viaCanvas`) is textured like a still.
  if (runtime?.video && !runtime.viaCanvas) return runtime.video;
  // The buffer last swapped in, NOT the working canvas. The renderer reads a
  // canvas when a plane first names it, so only a newly named buffer shows new
  // pixels (see paintNextProjectionBuffer). A plane handed the one working
  // canvas uploaded it once, usually while it still held the placeholder: the
  // panel showed the camera's picture and the map showed a dark plane.
  const buffer = runtime?.buffers?.[runtime.bufferIndex];
  if (buffer) return buffer;
  if (runtime?.canvas) return runtime.canvas;
  const source = runtime?.planeSource;
  return source?.video || source?.canvas || source?.image || null;
}

/**
 * What the traffic projector needs to know about a monitor plane: where the
 * camera is mounted, where the picture stands, how it is turned, how big it is.
 */
export function trafficPlaneSpec(geometry, positions, orientation) {
  return {
    mount: positions.mount,
    center: positions.capCenter,
    orientation,
    halfW: geometry.halfW,
    halfH: geometry.halfH,
  };
}

/** A plain white image, for a plane with no media (tests). */
const WHITE_IMAGE =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1">' +
      '<rect width="1" height="1" fill="#fff"/></svg>',
  );

/** Copy a position's coordinates into `out`. */
function copyPosition(from, out) {
  out.x = from.x;
  out.y = from.y;
  out.z = from.z;
  return out;
}

/**
 * Build the protected label associated with one active monitor plane.
 * @param {{cameraId: string, name: string, position: object|Function}} input
 * @returns {Object} Shared-host presentation entry.
 */

function createCctvProjectionOverlayEntry({ cameraId, name, position }) {
  return {
    id: String(cameraId),
    position,
    variant: 'selected',
    selected: true,
    protected: true,
    paintLane: 'selected',
    collisionGroup: 'ambient-card',
    priority: Number.MAX_SAFE_INTEGER - 1,
    title: String(name || cameraId || 'CAMERA'),
    details: [],
    accent: '#6be8ff',
    interactive: false,
    gapPx: 6,
    verticalOnly: true,
    placement: 'above',
    altitudeFadeStart: CCTV_CARD_FADE_START_M,
    altitudeFadeEnd: CCTV_CARD_FADE_END_M,
    edgeFade: 'keyhole',
    horizonCull: true,
    terrainOcclusion: false,
  };
}

/**
 * Where the monitor plane's title card stands so that it covers neither the
 * video quad nor the active camera's badge. The card stands `TITLE_GAP_PX`
 * above its anchor, centred on it. `choice` holds the last answer and is
 * rewritten: `index`, the plane point to anchor on (the highest on screen of
 * `points`, the label point then the four corners; the last one is kept
 * until another stands `TITLE_POINT_HOLD_PX` higher, so a turning plane does not
 * flicker between corners), and `onBadge`, whether the badge would sit in
 * that card's way, so the title anchors above the badge instead (kept until
 * the two part by `TITLE_HOLD_PX`).
 * @param {Array<{x: number, y: number}>} points The plane's label point and
 *   corners on screen.
 * @param {{x: number, y: number}} badge The badge's centre on screen.
 * @param {number} half The badge's half-extent (CSS px).
 * @param {number} width The title card's width (CSS px).
 * @param {{index: number, onBadge: boolean}} choice The last answer.
 * @returns {{index: number, onBadge: boolean}} `choice`.
 */
export function cctvTitleAnchor(points, badge, half, width, choice) {
  let top = 0;
  for (let i = 1; i < points.length; i++)
    if (points[i].y < points[top].y) top = i;
  const kept = points[choice.index];
  if (!kept || points[top].y < kept.y - TITLE_POINT_HOLD_PX) choice.index = top;
  const anchor = points[choice.index];
  const bottom = anchor.y - TITLE_GAP_PX;
  const reach = half + (choice.onBadge ? TITLE_HOLD_PX : 0);
  choice.onBadge =
    Math.abs(badge.x - anchor.x) < width / 2 + reach &&
    badge.y - reach < bottom;
  return choice;
}

export function createProjection({
  state: layerState,
  services,
  parts,
  source,
  attachVideo = attachCctvVideo,
}) {
  const videoConsumers = { card: null, dock: null };
  const projectionAllowed = (id) =>
    Boolean(parts.model.isExplicitActiveCamera?.(id)) ||
    videoConsumers.card === id ||
    videoConsumers.dock === id ||
    parts.model.isPrefetchAltitudeAllowed?.() !== false;
  const videoNeeded = (id) =>
    (layerState._showProjection && projectionAllowed(id)) ||
    videoConsumers.card === id ||
    videoConsumers.dock === id;
  // God's Eye View Canada: a video streams only once the user asks for it: a
  // click on its camera, or its card or dock opened. An automatic activation
  // (start-up default, AUTO HOP, NEAREST on arrival) shows the idle note.
  const videoPlayAllowed = (id) =>
    layerState._videoPlayCameraId === id ||
    videoConsumers.card === id ||
    videoConsumers.dock === id;
  const { holdContinuousRender, releaseContinuousRender } = services.render;
  /** Street traffic the active camera can see is drawn onto its open picture. */
  const setCctvTrafficPlane = (viewer, cameraId, spec) =>
    services.pictureTraffic?.setCctvTrafficPlane?.(viewer, cameraId, spec);
  /** Whether the loop holds continuous rendering for a playing video. */
  let videoHeld = false;

  /**
   * Re-derives the monitor plane's placement (position, orientation,
   * dimensions) + label from the record's current frustum geometry, so the plane
   * always caps the wireframe exactly (corner rays terminate on its corners).
   * No-op when the record has no plane runtime (idle neighbors have no plane).
   * @param {Object} record - Camera record.
   */

  function updatePlanePlacement(record) {
    const runtime = record?.projection;
    const plane = runtime?.plane;
    if (!plane) return;
    const geometry =
      record.frustumGeometry ||
      parts.geometry.computeFrustumGeometry(
        record.camera,
        parts.ground.groundAltFor(record),
        record.probeClampRangeM,
      );
    const positions =
      record.frustumPositions || parts.rendering.frustumCartesians(geometry);
    placePlane(plane, record.camera, geometry, positions);
    runtime.trafficPlane = trafficPlaneSpec(
      geometry,
      positions,
      plane.orientation,
    );
    // A calibration edit moves the picture; keep the projected traffic on it.
    if (plane.show) {
      setCctvTrafficPlane(
        layerState._viewer,
        runtime.cameraId,
        runtime.trafficPlane,
      );
    }
    if (runtime.labelPosition)
      copyPosition(positions.label, runtime.labelPosition);
    setTitlePoints(runtime, positions);
    parts.drawSets.writePlane(plane);
    if (
      plane.show &&
      layerState._projectionOverlayOwnerId === runtime.cameraId
    ) {
      layerState._cctvOverlayHost.setMaskQuad?.(
        CCTV_PROJECTION_OVERLAY_SOURCE_ID,
        runtime.planeCorners,
      );
    }
  }

  /**
   * The plane points its title may stand above: the label point over the
   * cap's top edge, then the cap's corners. The title starts on the label.
   */
  function setTitlePoints(runtime, positions) {
    runtime.titlePoints = [
      runtime.labelPosition,
      positions.tl,
      positions.tr,
      positions.br,
      positions.bl,
    ];
    runtime.planeCorners = {
      tl: positions.tl,
      tr: positions.tr,
      br: positions.br,
      bl: positions.bl,
    };
  }

  /** Pose a plane handle on the frustum's far cap. */
  function placePlane(plane, camera, geometry, positions) {
    plane.center = positions.capCenter;
    plane.orientation = parts.model.planeOrientationFor(
      camera,
      positions.capCenter,
    );
    plane.size = [geometry.halfW * 2, geometry.halfH * 2];
  }

  /**
   * Give the monitor plane another image: a canvas, or the video element.
   * @param {Object} runtime - Projection runtime.
   * @param {{canvas: HTMLCanvasElement}|{video: HTMLVideoElement}} source
   */
  function setPlaneSource(runtime, source) {
    runtime.planeSource = source;
    if (!runtime.plane) return;
    runtime.plane.source = source;
    parts.drawSets.writePlane(runtime.plane);
  }

  /**
   * Clear the active monitor-plane label source and ownership marker.
   */

  function clearProjectionOverlay() {
    layerState._cctvOverlayHost.setMaskQuad?.(
      CCTV_PROJECTION_OVERLAY_SOURCE_ID,
      null,
    );
    layerState._cctvOverlayHost.clearSource(CCTV_PROJECTION_OVERLAY_SOURCE_ID);
    layerState._cctvOverlayHost.setVisible(
      CCTV_PROJECTION_OVERLAY_SOURCE_ID,
      false,
    );
    layerState._projectionOverlayOwnerId = null;
  }

  /** The plane's label point and four corners on screen, then the badge. */
  const titlePointsPx = Array.from({ length: 5 }, () => ({ x: 0, y: 0 }));
  const badgePx = { x: 0, y: 0 };
  const titleChoice = { index: 0, onBadge: false };

  /**
   * Keep the monitor plane's title card off the video quad and off the
   * active camera's flat Atlas badge, in every view. The plane is the
   * frustum's far cap: a steep or straight-down view foreshortens it under
   * its own label point, and a view from beyond the cap projects it onto the
   * camera. So the title stands above whichever of the plane's label point
   * and four corners projects highest, or above the badge (clear of its
   * focus brackets, `anchorRadiusPx`) when the badge is in that card's way
   * (`cctvTitleAnchor`). Six projections a frame while a camera is active; an
   * entry is published only when the title moves between the plane and the
   * badge, and nothing happens without Atlas badges.
   * @param {Object} record - The active camera record.
   * @param {Object} runtime - Its projection runtime.
   */
  function syncTitleAnchor(record, runtime) {
    const half = parts.rendering.atlasBadgeHalfPx?.(true) ?? 0;
    const points = runtime.titlePoints;
    if (
      !half ||
      !points ||
      !runtime.overlayEntry ||
      layerState._projectionOverlayOwnerId !== runtime.cameraId
    )
      return;
    const query = findQuery(layerState._viewer);
    const mount = record.spreadPosition ?? record.position;
    if (!query || !mount) return;
    for (let i = 0; i < points.length; i++)
      if (!query.project(points[i], titlePointsPx[i])) return;
    if (!query.project(mount, badgePx)) return;
    const title = runtime.overlayEntry.title;
    titleChoice.index = runtime.titlePointIndex ?? 0;
    titleChoice.onBadge = Boolean(runtime.titleOnBadge);
    cctvTitleAnchor(
      titlePointsPx,
      badgePx,
      half,
      TITLE_CHAR_PX * title.length + TITLE_PAD_PX,
      titleChoice,
    );
    runtime.titlePointIndex = titleChoice.index;
    if (titleChoice.onBadge === Boolean(runtime.titleOnBadge)) return;
    runtime.titleOnBadge = titleChoice.onBadge;
    runtime.badgeOverlayEntry ??= {
      ...createCctvProjectionOverlayEntry({
        cameraId: runtime.cameraId,
        name: title,
        position: () => record.spreadPosition ?? record.position,
      }),
      anchorRadiusPx: half,
    };
    layerState._cctvOverlayHost.setEntries(
      CCTV_PROJECTION_OVERLAY_SOURCE_ID,
      [titleChoice.onBadge ? runtime.badgeOverlayEntry : runtime.overlayEntry],
      CCTV_PROJECTION_OVERLAY_SOURCE_OPTIONS,
    );
  }

  /**
   * Shows/hides the monitor plane and its associated shared-host label.
   * @param {Object} runtime - Projection runtime.
   * @param {boolean} visible
   */

  function setPlaneVisible(runtime, visible) {
    if (!runtime) return;
    const show = !!visible;
    if (runtime.plane && runtime.plane.show !== show) {
      runtime.plane.show = show;
      parts.drawSets.writePlane(runtime.plane);
    }
    // Street traffic the camera can see is drawn onto its open picture.
    setCctvTrafficPlane(
      layerState._viewer,
      runtime.cameraId,
      show ? runtime.trafficPlane : null,
    );
    if (visible && runtime.overlayEntry && runtime.cameraId) {
      if (layerState._projectionOverlayOwnerId !== runtime.cameraId) {
        layerState._cctvOverlayHost.setEntries(
          CCTV_PROJECTION_OVERLAY_SOURCE_ID,
          [runtime.overlayEntry],
          CCTV_PROJECTION_OVERLAY_SOURCE_OPTIONS,
        );
        layerState._cctvOverlayHost.setVisible(
          CCTV_PROJECTION_OVERLAY_SOURCE_ID,
          true,
        );
        layerState._projectionOverlayOwnerId = runtime.cameraId;
        // Published above the plane; `syncTitleAnchor` moves it if needed.
        runtime.titleOnBadge = false;
      }
      if (runtime.planeCorners) {
        layerState._cctvOverlayHost.setMaskQuad?.(
          CCTV_PROJECTION_OVERLAY_SOURCE_ID,
          runtime.planeCorners,
        );
      }
    } else if (layerState._projectionOverlayOwnerId === runtime.cameraId) {
      clearProjectionOverlay();
    }
  }

  /** A plain white plane image, for a plane with no media (tests). */
  function plainPlaneSource() {
    return { image: WHITE_IMAGE };
  }

  /** Create the monitor plane plus its cached host-label presentation. */

  function createProjectionPlane(record, runtime, geometry, positions) {
    runtime.labelPosition ||= { x: 0, y: 0, z: 0 };
    copyPosition(positions.label, runtime.labelPosition);
    setTitlePoints(runtime, positions);
    runtime.cameraId = String(record.camera.id);
    runtime.overlayEntry = createCctvProjectionOverlayEntry({
      cameraId: runtime.cameraId,
      name: record.camera.name,
      // The plane point the title stands above (`syncTitleAnchor`): its
      // label point until a view puts a corner higher.
      position: () =>
        runtime.titlePoints?.[runtime.titlePointIndex ?? 0] ??
        runtime.labelPosition,
    });
    runtime.badgeOverlayEntry = null;
    const plane = {
      id: `cctv-${record.camera.id}-plane`,
      cameraId: record.camera.id,
      source: runtime.planeSource || plainPlaneSource(),
      alpha: PROJECTION_PLANE_ALPHA,
      outline: { color: PLANE_OUTLINE_COLOR, widthPx: 1 },
      show: false,
    };
    placePlane(plane, record.camera, geometry, positions);
    runtime.trafficPlane = trafficPlaneSpec(
      geometry,
      positions,
      plane.orientation,
    );
    runtime.plane = plane;
    parts.drawSets.writePlane(plane);
    return plane;
  }

  /**
   * Plays a stream-only camera relayed by the server's own HLS proxy
   * (`hlsVia: 'proxy'`). Where the browser plays HLS natively the live
   * playlist plays directly (it never ends, so nothing loops or chains); a
   * proxied stream that fails may be played from the operator's own address
   * once (some operators serve an incomplete certificate chain the proxy cannot
   * verify and a browser can). Elsewhere the server cuts short MP4 clips: when
   * one ends the next loads in a second element, so the picture keeps moving
   * forward in time instead of replaying the same seconds.
   * @param {Object} record
   * @param {Object} runtime
   * @param {HTMLVideoElement} video
   */

  function playProxyStream(record, runtime, video) {
    video.autoplay = true;
    video.loop = false;
    video.addEventListener('canplay', () => {
      video.play().catch(() => {});
    });
    if (parts.model.nativeHlsSupported()) {
      video.addEventListener(
        'error',
        async () => {
          if (runtime.video !== video || runtime.triedDirectStream) return;
          runtime.triedDirectStream = true;
          try {
            const response = await fetch(
              `/api/cctv/stream/${encodeURIComponent(record.camera.id)}`,
              { cache: 'no-store' },
            );
            const direct = response.ok
              ? (await response.json())?.directStreamUrl
              : null;
            if (
              runtime.video !== video ||
              typeof direct !== 'string' ||
              !direct.startsWith('https://')
            )
              return;
            // A cross-origin stream draws to a canvas but does not survive
            // the renderer's direct video-texture path (the plane stayed
            // dark): texture the plane from the canvas buffers instead, which
            // this video is drawn into anyway.
            runtime.viaCanvas = true;
            runtime.lastSwappedCanvasStamp = -1;
            setPlaneSource(runtime, { canvas: runtime.canvas });
            video.src = direct;
            video.play().catch(() => {});
          } catch {
            /* no direct address: the plane keeps its note */
          }
        },
        { once: true },
      );
    } else {
      const discard = (element) => {
        try {
          element.pause();
          element.removeAttribute('src');
          element.load();
        } catch {
          /* already released */
        }
      };
      const queueNext = (current) => {
        current.addEventListener(
          'ended',
          () => {
            if (runtime.video !== current) return;
            const next = document.createElement('video');
            next.muted = true;
            next.loop = false;
            next.autoplay = true;
            next.playsInline = true;
            next.crossOrigin = 'anonymous';
            next.preload = 'auto';
            next.addEventListener(
              'loadeddata',
              () => {
                if (runtime.video !== current) {
                  discard(next);
                  return;
                }
                runtime.video = next;
                if (!runtime.viaCanvas)
                  setPlaneSource(runtime, { video: next });
                next.play().catch(() => {});
                discard(current);
                queueNext(next);
              },
              { once: true },
            );
            next.addEventListener(
              'error',
              () => {
                discard(next);
                // No new clip: the last picture stays, and it is asked for
                // again shortly.
                setTimeout(() => {
                  if (runtime.video === current) {
                    queueNext(current);
                    current.dispatchEvent(new Event('ended'));
                  }
                }, 4000);
              },
              { once: true },
            );
            next.src = `${parts.frames.mediaUrlFor(record.camera)}&clip=${Date.now()}`;
          },
          { once: true },
        );
      };
      queueNext(video);
    }
    video.src = parts.frames.mediaUrlFor(record.camera);
  }

  /**
   * Show a video camera's stills on its plane: after its stream failed
   * (`runtime.video` gone), while its source offers no video, or while a
   * recorded stream waits for video to start (the stream stays attached).
   * @param {Object} record
   * @param {Object} runtime
   */
  function showStills(record, runtime) {
    if (runtime.disposed) return;
    runtime.frozen = false;
    if (runtime.mode !== 'image') publishSoon();
    runtime.mode = 'image';
    if (!runtime.image) {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        runtime.imageLoading = false;
        runtime.imageReady = true;
        runtime.imageStamp = Date.now();
      };
      image.onerror = () => {
        runtime.imageLoading = false;
        runtime.imageReady = false;
      };
      runtime.image = image;
    }
    setPlaneSource(runtime, { canvas: runtime.canvas });
    parts.frames.refreshProjectionImage(record, true);
  }

  /**
   * Publish the layer's state once the current change is done: whether a
   * plane shows video or stills is part of it (the docked camera follows).
   */
  let publishQueued = false;
  function publishSoon() {
    if (publishQueued) return;
    publishQueued = true;
    queueMicrotask(() => {
      publishQueued = false;
      parts.presentation.notifyListeners();
    });
  }

  /**
   * Keep the frame a video shows on the plane while its stream reloads (the
   * element blanks until the new source plays): it is drawn onto the plane's
   * canvas and the plane shows that until `onVideo`.
   * @param {Object} runtime
   * @param {HTMLVideoElement} video
   */
  function freezeFrame(runtime, video) {
    if (runtime.disposed || runtime.mode !== 'video') return;
    try {
      runtime.ctx?.drawImage(
        video,
        0,
        0,
        PROJECTION_CANVAS_WIDTH,
        PROJECTION_CANVAS_HEIGHT,
      );
    } catch {
      // A frame the canvas cannot take leaves the plane as it is.
      return;
    }
    runtime.frozen = true;
    runtime.canvasStamp = (runtime.canvasStamp || 0) + 1;
    // The canvas no longer holds the still it last drew: the next one draws.
    runtime.lastFrameSignature = null;
    runtime.drawnImageStamp = -1;
    setPlaneSource(runtime, { canvas: runtime.canvas });
  }

  /** Stop a runtime's stream and let its video element go. */
  function stopVideo(runtime) {
    runtime.waiting = false;
    runtime.frozen = false;
    runtime.playback?.dispose();
    runtime.playback = null;
    if (runtime.video) {
      runtime.video.pause();
      runtime.video.removeAttribute('src');
      runtime.video.load();
      runtime.video = null;
    }
  }

  /**
   * Play `url` on a video camera's plane; a null URL (the source offers no
   * video now) shows its stills. The URL's identity is kept to tell a new
   * source from the same one asked again (`syncMediaSources`).
   * @param {Object} record
   * @param {Object} runtime
   * @param {?string} url
   */
  function startVideo(record, runtime, url) {
    runtime.mediaKey = mediaUrlKey(url);
    if (!url) {
      showStills(record, runtime);
      return;
    }
    runtime.mode = 'video';
    const feedType = parts.model.normalizeFeedType(record.camera.feedType);
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.crossOrigin = 'anonymous';
    video.preload = 'auto';
    // The plane shows the video once it knows its size (the element's
    // width/height follow the real stream dimensions); the renderer reads
    // it at a new size on any later resolution change (camera switch,
    // adaptive source).
    const bindVideoTexture = () => {
      if (runtime.video !== video || runtime.disposed) return;
      if (runtime.mode !== 'video' || runtime.frozen) return;
      if (!(video.videoWidth > 0 && video.videoHeight > 0)) return;
      if (runtime.viaCanvas) return;
      video.width = video.videoWidth;
      video.height = video.videoHeight;
      if (runtime.planeSource?.video !== video)
        setPlaneSource(runtime, { video });
    };
    video.addEventListener('loadedmetadata', bindVideoTexture);
    video.addEventListener('resize', bindVideoTexture);
    runtime.video = video;
    // A stream-only camera the server relays through its own HLS proxy plays
    // the fork's way (native HLS, or chained MP4 clips).
    if (parts.model.isProxyStreamCamera(record.camera)) {
      playProxyStream(record, runtime, video);
      return;
    }
    const playback = trackStream(
      attachVideo(video, url, feedType, {
        paused: Boolean(layerState._streamsPaused),
        onFailure: () => {
          if (runtime.disposed || runtime.playback !== playback) return;
          runtime.playback = null;
          runtime.video = null;
          // No stream waits any more: a docked view may hold its own.
          runtime.waiting = false;
          showStills(record, runtime);
          parts.presentation.notifyListeners();
        },
        onStills: () => {
          if (runtime.disposed || runtime.playback !== playback) return;
          runtime.waiting = true;
          showStills(record, runtime);
        },
        onHold: () => {
          if (runtime.disposed || runtime.playback !== playback) return;
          freezeFrame(runtime, video);
        },
        onVideo: () => {
          if (runtime.disposed || runtime.playback !== playback) return;
          if (runtime.mode !== 'video' || runtime.waiting) publishSoon();
          runtime.waiting = false;
          runtime.frozen = false;
          runtime.mode = 'video';
          bindVideoTexture();
        },
      }),
    );
    runtime.playback = playback;
  }

  /**
   * Keep each video plane on the URL its source gives now. The source is
   * asked again whenever the layer publishes its state; a URL that names
   * something else (ignoring the `ts` and `lease` parameters added here)
   * replaces the stream, also on a plane showing stills after a failure.
   * A null URL shows stills until the source gives one again.
   */
  function syncMediaSources() {
    for (const runtime of layerState._projectionEntities) {
      if (runtime.disposed || !('mediaKey' in runtime)) continue;
      const record = layerState._recordById?.get(runtime.cameraId);
      if (!record || record.projection !== runtime) continue;
      if (!projectionAllowed(record.camera.id)) {
        if (runtime.video || runtime.mediaKey) {
          stopVideo(runtime);
          runtime.mediaKey = null;
        }
        continue;
      }
      const url = parts.frames.mediaUrlFor(record.camera) ?? null;
      if (mediaUrlKey(url) === runtime.mediaKey) continue;
      stopVideo(runtime);
      startVideo(record, runtime, url);
    }
  }

  /**
   * Hold a stream while it is attached, so the layer can pause and resume
   * every one of them (`pauseStreams`/`resumeStreams`).
   * @template {{dispose: () => void}} T
   * @param {T} playback
   * @returns {T}
   */
  function trackStream(playback) {
    if (!playback) return playback;
    layerState._streams ??= new Set();
    layerState._streams.add(playback);
    const dispose = playback.dispose;
    playback.dispose = () => {
      layerState._streams.delete(playback);
      dispose();
    };
    return playback;
  }

  /**
   * Creates the projection runtime for a camera record: an offscreen canvas,
   * the monitor plane plus associated host label, and either an
   * <img> or <video> element depending on the feed type.
   *
   * The plane is the only projection representation: the frustum's far cap,
   * perpendicular to the view axis (never billboarded; a wall primitive can't
   * pitch, the plane can). It is textured with the live frame: video element
   * direct, canvas double-buffer otherwise.
   *
   * A camera with no public still (`none`) paints its lookup note and never
   * creates an Image or requests a frame. A video camera plays only once the
   * user has clicked it; until then its plane says how to start it.
   *
   * @param {Object} record - Camera record.
   * @returns {Object|null} Projection runtime, or null if no viewer.
   */

  function createProjectionRuntime(record) {
    if (!layerState._viewer) return null;
    // Québec 511 denies CORS pixel access; Québec map previews are native DOM
    // videos positioned over the globe, never Cesium video textures.
    if (parts.model.isBrowserOverlayCamera(record.camera)) return null;
    const canvas = document.createElement('canvas');
    canvas.width = PROJECTION_CANVAS_WIDTH;
    canvas.height = PROJECTION_CANVAS_HEIGHT;
    const ctx = canvas.getContext('2d', { alpha: true });

    const feedType = parts.model.normalizeFeedType(record.camera.feedType);
    // 'none': no public still. The plane paints the lookup note locally and
    // never creates an Image or requests a frame.
    const mode =
      feedType === 'none'
        ? 'none'
        : parts.model.isVideoFeedType(feedType)
          ? 'video'
          : 'image';
    const runtime = {
      mode,
      drawnNote: null,
      canvas,
      ctx,
      image: null,
      video: null,
      plane: null,
      cameraId: String(record.camera.id),
      labelPosition: { x: 0, y: 0, z: 0 },
      overlayEntry: null,
      planeSource: { canvas },
      buffers: null,
      bufferIndex: 0,
      lastTextureSwapAt: 0,
      lastImageRefreshAt: 0,
      imageReady: false,
      imageLoading: false,
      imageStamp: 0,
      drawnImageStamp: -1,
      // Signature of the pixels currently ON the canvas, plus the reused 64x36
      // scratch used to compute it. null = "nothing known", which always redraws.
      lastFrameSignature: null,
      signatureCanvas: null,
      signatureCtx: null,
      lastPlaceholderPaintAt: 0,
      // canvasStamp increments on every canvas write (frame blit / placeholder
      // paint); lastSwappedCanvasStamp trails it so refreshProjectionTextures
      // only re-uploads the plane texture when there is genuinely new content.
      canvasStamp: 1,
      lastSwappedCanvasStamp: 0,
      disposed: false,
    };

    parts.frames.paintProjectionPlaceholder(ctx, record.camera);

    if (mode === 'video' && !videoPlayAllowed(record.camera.id)) {
      // Not asked for: no request is made. The plane says how to start it.
      runtime.idleNote = 'VIDEO · CLICK THE CAMERA TO PLAY';
    } else if (mode === 'video') {
      startVideo(record, runtime, parts.frames.mediaUrlFor(record.camera));
    } else if (mode === 'image') {
      const img = new Image();
      img.decoding = 'async';
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        runtime.imageLoading = false;
        runtime.imageReady = true;
        runtime.imageStamp = Date.now();
      };
      img.onerror = () => {
        runtime.imageLoading = false;
        runtime.imageReady = false;
      };
      runtime.image = img;
    }

    // Monitor plane = the frustum's far cap: video feeds bind the video element
    // directly once its dimensions are known (the renderer reads it every
    // frame); image feeds start on the placeholder canvas and switch to
    // double-buffer swaps at <=1Hz.
    const geometry =
      record.frustumGeometry ||
      parts.geometry.computeFrustumGeometry(
        record.camera,
        parts.ground.groundAltFor(record),
        record.probeClampRangeM,
      );
    const positions =
      record.frustumPositions || parts.rendering.frustumCartesians(geometry);
    createProjectionPlane(record, runtime, geometry, positions);

    return runtime;
  }

  /**
   * Lazily initializes the projection runtime for a record if it doesn't exist yet.
   * @param {Object} record - Camera record.
   * @returns {Object|null} The record's projection runtime.
   */

  function ensureProjectionRuntime(record) {
    if (!record) return null;
    if (!projectionAllowed(record.camera.id)) return null;
    if (
      parts.model.isVideoFeedCamera(record.camera) &&
      !videoNeeded(record.camera.id)
    )
      return null;
    if (record.projection && !record.projection.disposed)
      return record.projection;
    const runtime = createProjectionRuntime(record);
    record.projection = runtime;
    if (runtime) {
      layerState._projectionEntities.push(runtime);
    }
    return runtime;
  }

  /**
   * Tears down a projection runtime: stops video playback, removes the monitor
   * plane, and clears its host label if it owns the active source.
   * @param {Object} runtime - Projection runtime to destroy.
   */

  function destroyProjectionRuntime(runtime) {
    if (!runtime || runtime.disposed) return;
    runtime.disposed = true;
    setCctvTrafficPlane(layerState._viewer, runtime.cameraId, null);
    stopVideo(runtime);
    if (runtime.image) {
      runtime.image.onload = null;
      runtime.image.onerror = null;
      runtime.image.src = '';
    }
    runtime.frameRequest?.abort();
    runtime.frameRequest = null;
    if (runtime.frameObjectUrl) {
      URL.revokeObjectURL(runtime.frameObjectUrl);
      runtime.frameObjectUrl = null;
    }
    if (runtime.plane) {
      parts.drawSets.removePlane(runtime.plane);
      runtime.plane = null;
    }
    if (layerState._projectionOverlayOwnerId === runtime.cameraId)
      clearProjectionOverlay();
    runtime.overlayEntry = null;
    runtime.badgeOverlayEntry = null;
    runtime.titlePoints = null;
    runtime.planeCorners = null;
    runtime.labelPosition = null;
    runtime.planeSource = null;
  }

  /**
   * Destroys a projection runtime for good (location switch, area swap, a
   * resolved lookup): beyond destroyProjectionRuntime it cancels an in-flight
   * frame request, zero-sizes the 1920x1080 canvas, its texture buffers and
   * signature scratch (which frees their pixels at once instead of at the next
   * GC), and detaches the runtime from its record so the next activation
   * builds a fresh one.
   * @param {Object} runtime - Projection runtime to release.
   */

  function releaseProjectionRuntime(runtime) {
    if (!runtime) return;
    destroyProjectionRuntime(runtime);
    if (runtime.image) {
      runtime.image.onload = null;
      runtime.image.onerror = null;
      runtime.image.removeAttribute?.('src');
      runtime.image = null;
    }
    runtime.video = null;
    for (const canvas of [
      runtime.canvas,
      runtime.signatureCanvas,
      ...(runtime.buffers || []),
    ]) {
      if (!canvas) continue;
      canvas.width = 0;
      canvas.height = 0;
    }
    runtime.canvas = null;
    runtime.ctx = null;
    runtime.buffers = null;
    runtime.signatureCanvas = null;
    runtime.signatureCtx = null;
    runtime.imageLoading = false;
    runtime.imageReady = false;
    const record = layerState._recordById.get(runtime.cameraId);
    if (record?.projection === runtime) record.projection = null;
  }

  /**
   * While the active video plays on a shown plane, its quad asks for one
   * redraw per frame it presents (the draw port's quad sets), so the scene
   * redraws at the video's own rate, not every display frame. While another
   * owner holds the scene at a rate of its own, the video holds it too,
   * uncapped, so a slower holder does not cap it (the scene is redrawn
   * continuously then anyway); and so does a video that cannot report its
   * frames, or one drawn through the canvas buffers (`viaCanvas`, a direct
   * stream the renderer cannot texture). Let go once it pauses, stalls, hides
   * or leaves.
   * @param {?HTMLVideoElement} video - The playing video, or null.
   * @param {boolean} [viaCanvas=false] - The video reaches the plane through
   *   the canvas buffers.
   */
  function holdForVideo(video, viaCanvas = false) {
    const hold =
      !!video &&
      (viaCanvas ||
        typeof video.requestVideoFrameCallback !== 'function' ||
        (services.render.isHeldByOther?.('cctv-projection') ?? false));
    if (hold === videoHeld) return;
    videoHeld = hold;
    if (hold) holdContinuousRender('cctv-projection');
    else releaseContinuousRender('cctv-projection');
  }

  function startProjectionLoop() {
    if (layerState._projectionRaf) return;
    if (!parts.model.projectionLoopIsNeeded()) return;
    // The plane and icon sets request frames for their own updates, and a
    // playing video's quad one per frame it presents (holdForVideo).

    const tick = () => {
      if (!layerState._viewer || !parts.model.projectionLoopIsNeeded()) {
        layerState._projectionRaf = 0;
        holdForVideo(null);
        return;
      }

      parts.rendering.refreshCctvFocusStyles(performance.now());

      const active = parts.selection.getActiveRecord();
      let playing = false;
      let playingVideo = null;
      let playingViaCanvas = false;
      if (layerState._enabled && layerState._showProjection && active) {
        const runtime = ensureProjectionRuntime(active);
        const video = runtime?.mode === 'video' ? runtime.video : null;
        // Stills (no stream, a failed one, or one waiting for video) draw
        // here, and so does a video drawn through the canvas buffers; a
        // playing video is otherwise the plane's own texture, and the
        // camera's preview picture of it is retaken every few seconds.
        if (runtime && (!video || runtime.viaCanvas)) {
          parts.frames.drawProjectionFrame(active);
          parts.frames.refreshProjectionTextures(active);
        } else if (video) {
          parts.frames.notifyVideoPreview(runtime);
        }
        if (runtime?.plane?.show) syncTitleAnchor(active, runtime);
        playing =
          !!runtime?.plane?.show &&
          !!video &&
          !runtime.frozen &&
          !video.paused &&
          !video.ended &&
          video.readyState >= 3;
        if (playing) {
          playingVideo = video;
          playingViaCanvas = Boolean(runtime.viaCanvas);
        }
      }
      holdForVideo(playingVideo, playingViaCanvas);

      layerState._projectionRaf = requestAnimationFrame(tick);
    };

    layerState._projectionRaf = requestAnimationFrame(tick);
  }

  /** Cancels the projection animation loop. */

  function stopProjectionLoop() {
    if (layerState._projectionRaf) {
      cancelAnimationFrame(layerState._projectionRaf);
      layerState._projectionRaf = 0;
    }
    holdForVideo(null);
  }

  /**
   * Pauses video playback on all non-active camera projections and resumes
   * the active one (if projection is enabled).
   * @param {string|null} activeId - ID of the currently active camera.
   */

  /**
   * The active camera's decoded <video>, for a second surface (the panel card)
   * to paint from. Null when the active feed is a still or not yet attached.
   * @returns {HTMLVideoElement|null}
   */
  function getActiveVideoElement() {
    if (!layerState._enabled) return null;
    return parts.selection.getActiveRecord()?.projection?.video || null;
  }

  function releaseVideo(record) {
    const runtime = record.projection;
    destroyProjectionRuntime(runtime);
    record.projection = null;
    layerState._projectionEntities = layerState._projectionEntities.filter(
      (entry) => entry !== runtime,
    );
  }

  // The selected camera shares one decoder between its projection, card and dock.
  function setVideoConsumer(surface, cameraId) {
    if (videoConsumers[surface] === cameraId) return;
    videoConsumers[surface] = cameraId;
    const record = parts.selection.getActiveRecord();
    if (
      !record ||
      !layerState._enabled ||
      !parts.model.isVideoFeedCamera(record.camera)
    )
      return;
    if (videoNeeded(record.camera.id)) {
      // A card or dock opened on a camera whose plane sits idle (never asked
      // to play) starts it: rebuild the runtime, as a click does.
      const idle = record.projection;
      if (
        idle &&
        !idle.disposed &&
        idle.mode === 'video' &&
        !idle.video &&
        idle.idleNote &&
        videoPlayAllowed(record.camera.id)
      ) {
        releaseProjectionRuntime(idle);
        layerState._projectionEntities = layerState._projectionEntities.filter(
          (entry) => entry !== idle,
        );
      }
      ensureProjectionRuntime(record);
    } else if (record.projection?.video) releaseVideo(record);
  }

  function pauseInactiveProjectionFeeds(activeId) {
    for (const record of layerState._records) {
      if (!record.projection?.video) continue;
      if (
        record.camera.id === activeId &&
        layerState._enabled &&
        videoNeeded(activeId)
      ) {
        if (!layerState._streamsPaused)
          record.projection.video.play().catch(() => {});
      } else {
        releaseVideo(record);
      }
    }
  }
  return {
    createCctvProjectionOverlayEntry,
    getActiveVideoElement,
    setVideoConsumer,
    updatePlanePlacement,
    clearProjectionOverlay,
    setPlaneVisible,
    setPlaneSource,
    plainPlaneSource,
    createProjectionPlane,
    ensureProjectionRuntime,
    destroyProjectionRuntime,
    releaseProjectionRuntime,
    startProjectionLoop,
    stopProjectionLoop,
    pauseInactiveProjectionFeeds,
    syncMediaSources,
    trackStream,
  };
}
