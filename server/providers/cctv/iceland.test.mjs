import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createCctvCatalog } from './catalog.js';
import {
  ICELAND_CAMERAS_URL,
  ICELAND_IMAGE_ORIGIN,
  ICELAND_MAX_CATALOG_BYTES,
} from './constants.js';
import { fetchWithinHost } from './media.js';
import { isLikelyIcelandCoordinate } from './normalize.js';
import { streamingResponse } from '../../../src/testSupport/cctvPackFixture.mjs';
import {
  icelandCameraToSource,
  icelandHeadingFromDescription,
  loadIcelandSourcesFromOpenData,
} from './sources.js';

/** One row shaped like the live `vefmyndavelar2014_1` payload. */
const row = (over = {}) => ({
  Maelist_nr: 7001,
  Myndavel: 'Hellisheiði',
  Vegheiti: 'Hringvegur',
  NrVegur: '1',
  Skyring: 'Hellisheiði séð til vesturs',
  Slod: `${ICELAND_IMAGE_ORIGIN}hellisheidi_1.jpg`,
  PntX: 395000,
  PntY: 390000,
  Breidd: 64.0136,
  Lengd: -21.4,
  ...over,
});

const json = (value) =>
  new Response(JSON.stringify(value), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });

const REYKJAVIK = { lat: 64.1466, lon: -21.9426 };

test('an Iceland row maps to a source on the pinned frame directory', () => {
  const source = icelandCameraToSource(row());
  assert.equal(source.id, 'is-vegagerdin-hellisheidi_1');
  assert.equal(source.name, 'Hellisheiði séð til vesturs');
  assert.equal(source.city, 'Iceland');
  assert.equal(source.cityId, 'iceland');
  assert.equal(source.country, 'IS');
  assert.equal(source.provider, 'Vegagerðin (IRCA)');
  assert.equal(source.lat, 64.0136);
  assert.equal(source.lon, -21.4);
  assert.equal(source.headingDeg, 270);
  assert.equal(source.headingConfidence, 'high');
  assert.equal(source.pitchDeg, -24);
  assert.equal(source.fovDeg, 56);
  assert.equal(source.rangeM, 210);
  assert.equal(source.mountHeightM, 10);
  assert.equal(source.feedType, 'image');
  assert.equal(source.sourceKind, 'iceland-vegagerdin');
  assert.equal(source.code, 'HELLISHEIÐI');
  assert.match(source.license, /CC BY 4\.0/);
  assert.ok(source.url.startsWith(ICELAND_IMAGE_ORIGIN));
  assert.equal(source.snapshotUrl, source.url);
});

test('a view that states no facing takes the low-confidence id-hash pose', () => {
  const source = icelandCameraToSource(
    row({
      Skyring: 'Hellisheiði séð niður á veg',
      Slod: `${ICELAND_IMAGE_ORIGIN}hellisheidi_2.jpg`,
    }),
  );
  assert.equal(source.headingConfidence, 'low');
  assert.equal(source.headingDeg % 22.5, 0);
  assert.equal(
    source.headingDeg,
    icelandCameraToSource(
      row({ Slod: `${ICELAND_IMAGE_ORIGIN}hellisheidi_2.jpg` }),
    ).headingDeg,
    'the fallback depends on the id, not on the text',
  );
});

test('the label collapses the feed’s doubled spaces and repeated words', () => {
  assert.equal(
    icelandCameraToSource(
      row({ Skyring: 'Strandarheiði séð niður á veg til  til austurs' }),
    ).name,
    'Strandarheiði séð niður á veg til austurs',
  );
  const label = (Skyring) => icelandCameraToSource(row({ Skyring })).name;
  // Repeats of words with Icelandic letters collapse too.
  assert.equal(
    label('Hellisheiði séð séð til austurs'),
    'Hellisheiði séð til austurs',
  );
  assert.equal(label('Brú á á Jökulsá'), 'Brú á Jökulsá');
  // A word ending in a letter the next word starts with is not a repeat.
  for (const text of [
    'Þverá Árnessýslu',
    'brú Úlfarsá',
    'Vesturlandsvegur við Elliðaá Ártúnsbrekku',
  ])
    assert.equal(label(text), text);
});

test('a row with no label, station or station number is named by its frame', () => {
  const source = icelandCameraToSource(
    row({ Skyring: '', Myndavel: '', Maelist_nr: undefined }),
  );
  assert.equal(source.name, 'Vegagerðin hellisheidi_1');
});

test('only an explicit facing sets a heading', () => {
  const cases = [
    ['Hellisheiði séð til vesturs', 270],
    ['Holtavörðuheiði til norðurs', 0],
    ['Klettsháls í suður', 180],
    ['Arnarneshæð séð austur', 90],
    ['Bústaðabrú séð norður Kringlumýrarbraut', 0],
    ['Staður séð til norðausturs', 45],
    ['Staður séð til suðausturs', 135],
    ['Staður séð í suðvestur', 225],
    ['Staður séð til norðvesturs', 315],
    ['STAÐUR SÉÐ TIL VESTURS', 270],
    ['Brú séð til austurs og Selfoss', 90], // "og" then a place, not a facing
    ['Staður séð til austurs og Vesturlandsvegur', 90],
  ];
  for (const [text, heading] of cases) {
    assert.equal(icelandHeadingFromDescription(text), heading, text);
  }
  for (const text of [
    '',
    null,
    'Gautsdalur niður á veg',
    'Miklabraut austur', // a road direction, not a facing
    'Biskupsháls - norður',
    'Hringtorg norðan Selfoss',
    'Norðurárdalur niður á veg', // a place name that contains a cardinal
    'Staður séð til suðurlands', // a longer word, not "suður"
    'Staður séð til norðurs og til suðurs', // two facings: ambiguous
    'Staður séð til austurs og vesturs', // the second facing shares "til"
    'Staður séð í norður og suður',
    'Staður séð í norður og í suður',
    'Norðfjarðargöng séð til Eskifjarðar',
  ]) {
    assert.ok(Number.isNaN(icelandHeadingFromDescription(text)), String(text));
  }
});

test('rows off the pinned directory, or with unusable frames or places, are dropped', () => {
  const bad = [
    { Slod: 'https://example.com/vgdata/vefmyndavelar/a_1.jpg' },
    { Slod: 'http://www.vegagerdin.is/vgdata/vefmyndavelar/a_1.jpg' },
    { Slod: 'https://user:pw@www.vegagerdin.is/vgdata/vefmyndavelar/a_1.jpg' },
    { Slod: 'https://www.vegagerdin.is:8443/vgdata/vefmyndavelar/a_1.jpg' },
    { Slod: 'https://www.vegagerdin.is/vgdata/other/a_1.jpg' },
    { Slod: 'https://www.vegagerdin.is/vgdata/vefmyndavelar/../x/a_1.jpg' },
    { Slod: 'https://www.vegagerdin.is/vgdata/vefmyndavelar/a%2Fb_1.jpg' },
    { Slod: 'https://www.vegagerdin.is/vgdata/vefmyndavelar/a_1.php' },
    { Slod: 'https://www.vegagerdin.is/vgdata/vefmyndavelar/a_1' },
    { Slod: 'https://www.vegagerdin.is/vgdata/vefmyndavelar/' },
    { Slod: 'https://www.vegagerdin.is/vgdata/vefmyndavelar/a b_1.jpg' },
    { Slod: '' },
    { Slod: null },
    { Breidd: 0, Lengd: 0 },
    { Breidd: null, Lengd: null },
    { Breidd: '64.01', Lengd: '-21.4' },
    { Breidd: '64.01' }, // each coordinate must be a number on its own
    { Lengd: '-21.4' },
    { Breidd: 59.9, Lengd: 10.7 }, // Oslo
    { Breidd: 64.01, Lengd: 21.4 }, // wrong hemisphere
  ];
  for (const over of bad) {
    assert.equal(icelandCameraToSource(row(over)), null, JSON.stringify(over));
  }
  assert.equal(icelandCameraToSource(null), null);
  assert.equal(icelandCameraToSource({}), null);
  assert.equal(isLikelyIcelandCoordinate(64.1466, -21.9426), true);
  assert.equal(isLikelyIcelandCoordinate(66.3, -14.0), true);
});

test('the Iceland loader reads the list with redirects refused and keeps every view once, with no cap', async (t) => {
  t.mock.method(console, 'log', () => {});
  const rows = Array.from({ length: 650 }, (_, i) =>
    row({
      Maelist_nr: 8000 + i,
      Slod: `${ICELAND_IMAGE_ORIGIN}cam_${i}.jpg`,
      Skyring: `Staður ${i}`,
    }),
  );
  // A frame the feed repeats keeps its last row, as the other packs do.
  rows.push(row({ Slod: `${ICELAND_IMAGE_ORIGIN}rvk_1.jpg`, Skyring: 'Old' }));
  rows.push(
    row({
      Slod: `${ICELAND_IMAGE_ORIGIN}rvk_1.jpg`,
      Skyring: 'Kringlumýrarbraut',
      Breidd: 64.1466,
      Lengd: -21.9426,
    }),
  );
  const seen = [];
  const sources = await loadIcelandSourcesFromOpenData({
    fetchImpl: async (url, init) => {
      seen.push([String(url), init.redirect]);
      return json(rows);
    },
  });
  assert.deepEqual(seen, [[ICELAND_CAMERAS_URL, 'manual']]);
  // 650 views and one repeated frame: all 651 cameras (upstream kept 250).
  assert.equal(sources.length, 651);
  const rvk = sources.find((s) => s.id === 'is-vegagerdin-rvk_1');
  assert.equal(rvk.name, 'Kringlumýrarbraut');
  assert.equal(rvk.lat, 64.1466);
});

test('a redirect on the Iceland frame host stays inside vefmyndavelar/', async () => {
  const frame = `${ICELAND_IMAGE_ORIGIN}hellisheidi_1.jpg`;
  const redirectTo = (location) => async (url) =>
    url === frame
      ? new Response(null, { status: 302, headers: { location } })
      : new Response('frame', { headers: { 'content-type': 'image/jpeg' } });
  for (const location of [
    '/vgdata/other/x.jpg',
    '/vgdata/vefmyndavelar/../x.jpg',
    '/',
  ])
    assert.equal(
      await fetchWithinHost(frame, {}, redirectTo(location)),
      null,
      location,
    );
  const followed = await fetchWithinHost(
    frame,
    {},
    redirectTo('/vgdata/vefmyndavelar/hellisheidi_1b.jpg'),
  );
  assert.equal(await followed.text(), 'frame');
});

test('the Iceland loader fails soft on HTTP errors, bad payloads and network errors', async (t) => {
  t.mock.method(console, 'log', () => {});
  t.mock.method(console, 'warn', () => {});
  for (const fetchImpl of [
    async () => new Response('x', { status: 503 }),
    async () => json({ rows: [] }),
    async () => new Response('<html>', { status: 200 }),
    async () => {
      throw new Error('network down');
    },
  ])
    assert.deepEqual(await loadIcelandSourcesFromOpenData({ fetchImpl }), []);
});

test('the Iceland catalog fetch refuses redirects and oversized bodies', async (t) => {
  t.mock.method(console, 'warn', () => {});
  const redirected = streamingResponse({
    status: 302,
    headers: {
      location: 'http://gagnaveita.vegagerdin.is/api/vefmyndavelar2014_1',
    },
  });
  assert.deepEqual(
    await loadIcelandSourcesFromOpenData({
      fetchImpl: async () => redirected.response,
    }),
    [],
  );
  assert.equal(
    redirected.state.cancelled,
    true,
    'the redirect body is cancelled',
  );

  const failed = streamingResponse({ status: 500 });
  assert.deepEqual(
    await loadIcelandSourcesFromOpenData({
      fetchImpl: async () => failed.response,
    }),
    [],
  );
  assert.equal(failed.state.cancelled, true, 'the error body is cancelled');

  const valid = JSON.stringify([row()]);
  assert.deepEqual(
    await loadIcelandSourcesFromOpenData({
      fetchImpl: async () =>
        new Response(valid, {
          headers: {
            'content-length': String(ICELAND_MAX_CATALOG_BYTES + 1),
          },
        }),
    }),
    [],
  );
  const padded = valid + ' '.repeat(ICELAND_MAX_CATALOG_BYTES + 1024);
  assert.deepEqual(
    await loadIcelandSourcesFromOpenData({
      fetchImpl: async () =>
        new Response(
          new ReadableStream({
            start(controller) {
              controller.enqueue(new TextEncoder().encode(padded));
              controller.close();
            },
          }),
        ),
    }),
    [],
  );
});

/** A catalogue over a temporary pack file with `env`, one area over Reykjavík. */
async function catalogOverReykjavik(t, env, bundled = []) {
  t.mock.method(console, 'log', () => {});
  t.mock.method(console, 'warn', () => {});
  const sourceRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'gev-cctv-is-'));
  t.after(() => fs.rmSync(sourceRoot, { recursive: true, force: true }));
  const file = path.join(sourceRoot, 'intl.json');
  fs.writeFileSync(file, JSON.stringify(bundled));
  const requested = [];
  const catalog = createCctvCatalog({
    sourceRoot,
    cacheDir: path.join(sourceRoot, 'cache'),
    env: { CCTV_SOURCES_FILE: file, CCTV_COUNTRIES: '*', ...env },
    fetchImpl: async (url, init) => {
      requested.push([String(url), init?.redirect]);
      return String(url) === ICELAND_CAMERAS_URL
        ? json([
            row(),
            row({
              Slod: `${ICELAND_IMAGE_ORIGIN}hellisheidi_2.jpg`,
              Skyring: 'Hellisheiði séð niður á veg',
            }),
          ])
        : new Response('unavailable', { status: 503 });
    },
  });
  await catalog.snapshot();
  assert.deepEqual(requested, [], 'no download before an area is selected');
  await catalog.ensureArea(REYKJAVIK);
  return { requested, sources: (await catalog.snapshot()).sources };
}

test('an area over Iceland loads the Iceland pack, and a view the bundled pack lists stays one camera', async (t) => {
  const { requested, sources } = await catalogOverReykjavik(t, {}, [
    {
      id: 'intl-IS-7001',
      name: 'Hellisheiði',
      city: 'Iceland',
      country: 'IS',
      lat: 64.018296,
      lon: -21.342636,
      feedType: 'image',
      url: `${ICELAND_IMAGE_ORIGIN}hellisheidi_2.jpg`,
      headingDeg: 90,
      headingConfidence: 'estimated',
    },
  ]);
  assert.deepEqual(requested, [[ICELAND_CAMERAS_URL, 'manual']]);
  const iceland = sources.filter((s) => s.country === 'IS');
  // hellisheidi_2 is listed twice (bundled with a stated heading, live without
  // one): the bundled camera stays; hellisheidi_1 only the live list has.
  assert.deepEqual(iceland.map((s) => s.id).sort(), [
    'intl-IS-7001',
    'is-vegagerdin-hellisheidi_1',
  ]);
});

test('CCTV_ICELAND_ENABLED=0 makes no Iceland request', async (t) => {
  const { requested, sources } = await catalogOverReykjavik(t, {
    CCTV_ICELAND_ENABLED: '0',
  });
  assert.equal(
    requested.some(([url]) => url === ICELAND_CAMERAS_URL),
    false,
    'a disabled pack makes no request',
  );
  assert.ok(!sources.some((s) => s.cityId === 'iceland'));
});
