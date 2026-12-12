// src/data/cctvOpeningPlace.test.mjs — God's Eye View Canada: a launch opens
// CCTV on the camera nearest its landmark.
//
// The launch marks its city (LocationNavigation.markActiveLocation) and hands
// the city's first landmark to the layer (setOpeningPlace). The first camera
// area to land picks the camera with a still nearest that landmark, not the
// one nearest the view's eye, which stands kilometres back from it: Saint
// John opens on its Danger Zone camera. A camera someone picked, NEAREST, a
// selected place or switching the layer off wins over it.
//
// Real layer paths under node:test (cctvTestHarness.mjs); no network.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import cctvLayer, { setActiveCamera } from './cctv.js';
import {
  AUSTIN,
  areaAnswer,
  installDomFakes,
  installPriorResolver,
  makeBillboards,
  makeCameraServer,
  makeRecord,
  makeSource,
  makeViewer,
  primeLayer,
  waitFor,
} from './cctvTestHarness.mjs';

/** The landmark, and the eye about 3 km west of it, as a launch view stands. */
const LANDMARK = AUSTIN;
const EYE = { lat: AUSTIN.lat, lon: AUSTIN.lon - 0.031 };

const activeId = () => cctvLayer.getUIState().activeCameraId;
const idle = () =>
  cctvLayer.getUIState().area.ready && !cctvLayer.getUIState().area.loading;

/** A camera beside the eye and one beside the landmark, in every area. */
function serve(t) {
  const server = makeCameraServer({
    areas: (query) =>
      areaAnswer(query, [
        makeSource('by-the-eye', EYE, 0.002),
        makeSource('by-the-landmark', LANDMARK, 0.0005),
      ]),
  });
  installDomFakes(t, { fetch: server.handler });
  installPriorResolver(t);
  t.after(() => cctvLayer.setOpeningPlace(null));
  return server;
}

test('without a launch place the first area picks the camera nearest the view', async (t) => {
  serve(t);
  primeLayer(t, {
    viewer: makeViewer(EYE),
    billboards: makeBillboards(),
    enabled: false,
  });
  cctvLayer.enable();
  await waitFor(idle);
  assert.equal(activeId(), 'by-the-eye');
});

test('a launch opens on the camera nearest its landmark, sending no lookup', async (t) => {
  const server = serve(t);
  primeLayer(t, {
    viewer: makeViewer(EYE),
    billboards: makeBillboards(),
    enabled: false,
  });
  cctvLayer.setOpeningPlace(LANDMARK);
  cctvLayer.enable();
  await waitFor(idle);
  assert.equal(activeId(), 'by-the-landmark');
  assert.equal(server.calls.lookups.length, 0);
});

test('the landmark camera replaces one a camera near the view opened on, and later settled moves keep it', async (t) => {
  serve(t);
  const home = makeRecord('home-cam', EYE, 0.001, { sourceKind: 'private' });
  primeLayer(t, {
    viewer: makeViewer(EYE),
    records: [home],
    billboards: makeBillboards(),
    enabled: false,
  });
  cctvLayer.setOpeningPlace(LANDMARK);
  cctvLayer.enable();
  assert.equal(
    activeId(),
    'home-cam',
    'enable opens near the view, as upstream does',
  );
  await waitFor(idle);
  assert.equal(activeId(), 'by-the-landmark');
  assert.equal(
    cctvLayer.reopenNearestCamera(),
    false,
    'a settled move leaves it',
  );
  assert.equal(activeId(), 'by-the-landmark');
});

test('a camera someone picked before the area landed stands', async (t) => {
  serve(t);
  const home = makeRecord('home-cam', EYE, 0.001, { sourceKind: 'private' });
  primeLayer(t, {
    viewer: makeViewer(EYE),
    records: [home],
    billboards: makeBillboards(),
    enabled: false,
  });
  cctvLayer.setOpeningPlace(LANDMARK);
  cctvLayer.enable();
  setActiveCamera('home-cam');
  await waitFor(idle);
  assert.equal(activeId(), 'home-cam');
});

test('a place selected before the area lands forgets the launch place', async (t) => {
  serve(t);
  primeLayer(t, {
    viewer: makeViewer(EYE),
    billboards: makeBillboards(),
    enabled: false,
  });
  cctvLayer.setOpeningPlace(LANDMARK);
  cctvLayer.enable();
  void cctvLayer.onLocationSelect({ point: EYE });
  await waitFor(idle);
  assert.equal(activeId(), 'by-the-eye');
});

test('switching the layer off before the area lands forgets the launch place', async (t) => {
  serve(t);
  primeLayer(t, {
    viewer: makeViewer(EYE),
    billboards: makeBillboards(),
    enabled: false,
  });
  cctvLayer.setOpeningPlace(LANDMARK);
  cctvLayer.enable();
  cctvLayer.disable();
  cctvLayer.enable();
  await waitFor(idle);
  assert.equal(activeId(), 'by-the-eye');
});

test('NEAREST before the area lands picks by the view, not the launch place', async (t) => {
  serve(t);
  primeLayer(t, {
    viewer: makeViewer(EYE),
    billboards: makeBillboards(),
    enabled: false,
  });
  cctvLayer.setOpeningPlace(LANDMARK);
  cctvLayer.enable();
  assert.equal(cctvLayer.focusNearest({ focus: false }), null);
  await waitFor(() => idle() && activeId() !== null);
  assert.equal(activeId(), 'by-the-eye');
});

/** Each camera the layer publishes as active, and whether it said it was its own. */
function watchActivations(t) {
  const seen = [];
  let last = null;
  const stop = cctvLayer.subscribe((state) => {
    const id = state.activeCameraId ?? null;
    if (id && id !== last) seen.push({ id, own: state.openingCamera });
    last = id;
  });
  t.after(stop);
  return seen;
}

// cctvPresentation announces a newly active camera as someone's pick, which
// opens its card in Context, unless the layer publishes it as its own
// opening camera. The first area's default and the launch camera are the
// layer's own: a launch leaves Context as it was.
test('the first area’s default is published as the layer’s own camera, not a pick', async (t) => {
  serve(t);
  primeLayer(t, {
    viewer: makeViewer(EYE),
    billboards: makeBillboards(),
    enabled: false,
  });
  const seen = watchActivations(t);
  cctvLayer.enable();
  await waitFor(idle);
  assert.deepEqual(seen, [{ id: 'by-the-eye', own: true }]);
});

test('the launch camera is published as the layer’s own camera, not a pick', async (t) => {
  serve(t);
  primeLayer(t, {
    viewer: makeViewer(EYE),
    billboards: makeBillboards(),
    enabled: false,
  });
  const seen = watchActivations(t);
  cctvLayer.setOpeningPlace(LANDMARK);
  cctvLayer.enable();
  await waitFor(idle);
  assert.equal(seen.at(-1)?.id, 'by-the-landmark');
  assert.deepEqual(
    seen.filter(({ own }) => own !== true),
    [],
    'no camera the launch chose reads as a pick',
  );
});
