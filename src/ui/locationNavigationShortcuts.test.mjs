// src/ui/locationNavigationShortcuts.test.mjs — God's Eye View Canada: what
// the location navigation hands on for the Omnibar and for CCTV.
//
// The LOCATION shortcuts the dock's retired tray held reach the Omnibar
// through the location controls: the pinned landmark, LAST / 2ND LAST, then
// the saved security sites. The launch's city hands its first landmark to
// CCTV, which opens on the camera nearest it. Placeholder sites, as
// src/privateSiteLocations.test.mjs uses.
import '../testSupport/registerDom.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { CITY_POIS } from '../cityPois.js';
import { LocationNavigation } from './locationNavigation.js';

const HISTORY_KEY = 'gev.locations.recent';
const HOME = {
  id: 'private-site-home',
  kind: 'home',
  name: '🏠 Home',
  title: 'Home security: Home',
  label: 'Home, Home security site',
  lat: 45.27,
  lon: -66.06,
};

class LookupStub {
  subscribe() {
    return () => {};
  }
  getState() {
    return null;
  }
  run() {}
  destroy() {}
}

function navigation(t) {
  globalThis.localStorage.removeItem(HISTORY_KEY);
  t.after(() => globalThis.localStorage.removeItem(HISTORY_KEY));
  const calls = [];
  const views = [];
  const owner = new LocationNavigation({
    viewer: {},
    navigation: {},
    readCockpit: () => null,
    services: {
      CITY_POIS,
      LocationSearch: LookupStub,
      searchAndFlyTo() {},
      OrbitController: class {
        stop() {}
      },
      suspendDetection() {},
      resumeDetection() {},
      trafficLayer: {},
      flyToPOI(_viewer, cityId, index) {
        calls.push(['poi', cityId, index]);
        return { targetPosition: { cityId, index } };
      },
      flyToLandmark(_viewer, lat, lon) {
        calls.push(['landmark', lat, lon]);
        return { targetPosition: { lat, lon } };
      },
      cctvLayer: {
        setOpeningPlace: (point) =>
          calls.push(['opening', point.lat, point.lon]),
      },
    },
    operations: {
      _publishLocation: (view) => views.push(view),
      _runExplicitNavigation: (_noun, run) => run(),
      _updateTrafficSyncChip() {},
      _selectLocation: (point, options) =>
        calls.push(['select', point.name, options?.details || null]),
    },
  });
  t.after(() => owner.destroy());
  owner._initLocationControls();
  const shortcuts = () => views.at(-1).shortcuts.map((entry) => entry.name);
  return { owner, calls, shortcuts };
}

test('the Omnibar gets the pinned landmark, LAST / 2ND LAST, then the saved sites', (t) => {
  const { owner, shortcuts } = navigation(t);
  assert.deepEqual(shortcuts(), ['Rapid Falls DZ']);
  owner.setPrivateSiteLocations([HOME]);
  assert.deepEqual(shortcuts(), ['Rapid Falls DZ', '🏠 Home']);
  owner._onPoiClick('saintjohn', 2);
  owner._onPoiClick('saintjohn', 3);
  owner._onPoiClick('saintjohn', 4);
  assert.deepEqual(shortcuts(), [
    'Rapid Falls DZ',
    'LAST · Saint John Carleton Martello Tower DZ',
    '2ND LAST · Saint John City Market DZ',
    '🏠 Home',
  ]);
  owner.setPrivateSiteLocations([]);
  assert.deepEqual(shortcuts(), [
    'Rapid Falls DZ',
    'LAST · Saint John Carleton Martello Tower DZ',
    '2ND LAST · Saint John City Market DZ',
  ]);
});

test('a site or landmark shortcut chosen in the Omnibar flies there and selects it', (t) => {
  const { owner, calls } = navigation(t);
  owner.setPrivateSiteLocations([HOME]);
  const controls = owner._locationControls;
  controls.chooseShortcut('shortcut:site:private-site-home');
  assert.deepEqual(calls, [
    ['landmark', 45.27, -66.06],
    ['select', '🏠 Home', { selectCamera: true }],
  ]);
  calls.length = 0;
  controls.chooseShortcut('shortcut:poi:saintjohn:1');
  assert.deepEqual(calls, [
    ['poi', 'saintjohn', 1],
    ['select', 'Rapid Falls DZ', null],
  ]);
});

test('the launch city hands its first landmark to CCTV; an unknown city hands nothing', (t) => {
  const { owner, calls } = navigation(t);
  owner.markActiveLocation('nowhere');
  assert.deepEqual(calls, []);
  owner.markActiveLocation('saintjohn');
  const first = CITY_POIS.saintjohn.pois[0];
  assert.equal(first.name, 'Saint John Danger Zone');
  assert.deepEqual(calls, [['opening', first.lat, first.lon]]);
});
