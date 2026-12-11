import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { lithuaniaCameraToSource, loadLithuaniaSources } from './lithuania.js';
import {
  LITHUANIA_CAMERAS_URL,
  LITHUANIA_LOCATIONS_URL,
  LITHUANIA_MAX_CATALOG_BYTES,
} from './constants.js';
import { createCctvCatalog } from './catalog.js';

const row = {
  id: 72,
  name: 'Vilnius A1 10,04',
  x: 576154,
  y: 6056867,
  image:
    'https://eismoinfo.lt/eismoinfo-backend/image-provider/camera/last?id=72',
};
const feature = {
  id: '72',
  points: [{ point: [54.642550940833566, 25.17981587877114] }],
};
const layers = [{ layer: 'VKR', features: [feature] }];
const VILNIUS = { lat: 54.6872, lon: 25.2797 };

test('Lithuania joins by ID and uses WGS84 latitude/longitude, never LKS-94 metres', () => {
  const camera = lithuaniaCameraToSource(row, feature);
  assert.equal(camera.id, 'lithuania-72');
  assert.equal(camera.lat, 54.642550940833566);
  assert.equal(camera.lon, 25.17981587877114);
  assert.equal(camera.name, 'Vilnius A1 10,04');
  assert.equal(camera.country, 'LT');
  assert.equal(camera.feedType, 'image');
  assert.equal(camera.headingConfidence, 'low');
  assert.equal(camera.url, row.image);
  assert.match(camera.credit, /Via Lietuva/);
});

test('invalid joins, coordinates and image destinations cannot enter the proxy registry', () => {
  for (const invalid of [
    null,
    { ...feature, id: '8' },
    { ...feature, points: [] },
    { ...feature, points: [{ point: [25.18, 54.64] }] },
    { ...feature, points: [{ point: [576154, 6056867] }] },
    { ...feature, points: [{ point: [null, 25] }] },
  ]) {
    assert.equal(lithuaniaCameraToSource(row, invalid), null);
  }
  for (const image of [
    'http://eismoinfo.lt/eismoinfo-backend/image-provider/camera/last?id=72',
    row.image.replace('eismoinfo.lt', 'eismoinfo.lt.evil.test'),
    row.image.replace('https://', 'https://user:pass@'),
    row.image.replace('id=72', 'id=8'),
    row.image.replace('/last?', '/old?'),
    'http://127.0.0.1/private',
    '',
    null,
  ]) {
    assert.equal(lithuaniaCameraToSource({ ...row, image }, feature), null);
  }
  assert.equal(
    lithuaniaCameraToSource(
      { ...row, image: row.image + '&extra=ignored' },
      feature,
    ).url,
    row.image,
  );
  assert.equal(lithuaniaCameraToSource(null, feature), null);
});

/** A fetch that serves the two catalogs (and records every request). */
function catalogFetch(requested, cameras = [row, row, { ...row, id: 999 }]) {
  return async (url, options) => {
    requested.push(String(url));
    if (url === LITHUANIA_CAMERAS_URL) {
      assert.equal(options.redirect, 'manual');
      return Response.json(cameras);
    }
    if (url === LITHUANIA_LOCATIONS_URL) return Response.json(layers);
    return new Response('unavailable', { status: 503 });
  };
}

test('the loader keeps every placed camera once, with no cap, and leaves out those the location layer lacks', async (t) => {
  t.mock.method(console, 'log', () => {});
  const requested = [];
  assert.deepEqual(
    (await loadLithuaniaSources({ fetchImpl: catalogFetch(requested) })).map(
      (c) => c.id,
    ),
    ['lithuania-72'],
  );
  assert.deepEqual(
    requested.sort(),
    [LITHUANIA_CAMERAS_URL, LITHUANIA_LOCATIONS_URL].sort(),
  );
  // 450 placed cameras: all of them (upstream capped the pack at 400).
  const many = Array.from({ length: 450 }, (_, i) => i + 1);
  const manyFeatures = many.map((id) => ({
    id: String(id),
    points: [{ point: [54.6 + id / 10000, 25.2] }],
  }));
  const sources = await loadLithuaniaSources({
    fetchImpl: async (url) =>
      url === LITHUANIA_CAMERAS_URL
        ? Response.json(
            many.map((id) => ({
              id,
              name: `Kamera ${id}`,
              image: `https://eismoinfo.lt/eismoinfo-backend/image-provider/camera/last?id=${id}`,
            })),
          )
        : Response.json([{ layer: 'VKR', features: manyFeatures }]),
  });
  assert.equal(sources.length, 450);
});

/**
 * A catalogue over a temporary pack file (`bundled` cameras) with the
 * Lithuania flag set to `flag` (undefined: unset), with one area selected
 * over Vilnius.
 */
async function catalogWithFlag(t, flag, bundled = []) {
  t.mock.method(console, 'log', () => {});
  t.mock.method(console, 'warn', () => {});
  const sourceRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'gev-cctv-lt-'));
  t.after(() => fs.rmSync(sourceRoot, { recursive: true, force: true }));
  const file = path.join(sourceRoot, 'intl.json');
  fs.writeFileSync(file, JSON.stringify(bundled));
  const env = { CCTV_SOURCES_FILE: file, CCTV_COUNTRIES: '*' };
  if (flag !== undefined) env.CCTV_LITHUANIA_ENABLED = flag;
  const requested = [];
  const catalog = createCctvCatalog({
    sourceRoot,
    cacheDir: path.join(sourceRoot, 'cache'),
    env,
    fetchImpl: catalogFetch(requested),
  });
  await catalog.snapshot();
  assert.deepEqual(requested, [], 'no download before an area is selected');
  await catalog.ensureArea(VILNIUS);
  const snapshot = await catalog.snapshot();
  return { requested, sources: snapshot.sources, stats: snapshot.stats };
}

test('CCTV_LITHUANIA_ENABLED=1 wires the Lithuania pack into the catalogue for an area over Lithuania', async (t) => {
  const { requested, sources } = await catalogWithFlag(t, '1');
  assert.deepEqual(
    requested.sort(),
    [LITHUANIA_CAMERAS_URL, LITHUANIA_LOCATIONS_URL].sort(),
  );
  const camera = sources.find((c) => c.id === 'lithuania-72');
  assert.equal(camera?.cityId, 'lithuania');
  assert.equal(camera.pack, 'lithuania');
});

// The camera endpoints are the eismoinfo.lt website backend, not a service the
// open-data statement lists, so an install that has not opted in must never
// contact them.
for (const [label, flag] of [
  ['an unset CCTV_LITHUANIA_ENABLED', undefined],
  ['an empty CCTV_LITHUANIA_ENABLED', ''],
  ['CCTV_LITHUANIA_ENABLED=0', '0'],
  ['CCTV_LITHUANIA_ENABLED=true', 'true'],
]) {
  test(`${label} makes no Lithuania request`, async (t) => {
    const { requested, sources } = await catalogWithFlag(t, flag);
    assert.equal(
      requested.some((href) => href.includes('eismoinfo.lt')),
      false,
      'the pack never reaches its upstream',
    );
    assert.ok(!sources.some((c) => c.cityId === 'lithuania'));
  });
}

test('a live camera named the same within 1 km replaces the bundled copy at the dead address; another place or name stays', async (t) => {
  const bundled = (id, name, lat, lon) => ({
    id,
    name,
    city: 'Lithuania',
    country: 'LT',
    lat,
    lon,
    feedType: 'image',
    url: `https://eismoinfo.lt/eismoinfo-backend/image-provider/camera/old?id=${id.length}0001`,
  });
  const [lat, lon] = feature.points[0].point;
  const { sources, stats } = await catalogWithFlag(t, '1', [
    // The same camera at the bundled pack's address, 300 m off.
    bundled('intl-LT-cam-1', 'Vilnius A1 10,04', lat + 0.0027, lon),
    // The same name in another place, 5 km away: another camera.
    bundled('intl-LT-cam-22', 'Vilnius A1 10,04', lat + 0.045, lon),
    // Another name beside it: another camera.
    bundled('intl-LT-cam-333', 'Vilnius A1 11,20', lat, lon + 0.001),
  ]);
  const ids = sources
    .filter((c) => c.country === 'LT')
    .map((c) => c.id)
    .sort();
  assert.deepEqual(ids, ['intl-LT-cam-22', 'intl-LT-cam-333', 'lithuania-72']);
  assert.equal(stats.liveNameReplacements, 1);
});

for (const [failure, camerasResponse] of [
  ['failed', () => new Response('', { status: 503 })],
  ['malformed', () => new Response('<html>error page</html>')],
]) {
  test(`a ${failure} catalog cancels the sibling request instead of waiting for the timeout`, async (t) => {
    t.mock.method(console, 'warn', () => {});
    let siblingSignal;
    const fetchImpl = async (url, options) => {
      if (url === LITHUANIA_CAMERAS_URL) return camerasResponse();
      siblingSignal = options.signal;
      // Never settles on its own; only an abort ends it.
      return new Promise((_, reject) => {
        options.signal.addEventListener('abort', () =>
          reject(options.signal.reason),
        );
      });
    };
    assert.deepEqual(await loadLithuaniaSources({ fetchImpl }), []);
    assert.equal(siblingSignal?.aborted, true);
    assert.notEqual(siblingSignal.reason?.name, 'TimeoutError');
  });
}

test('a redirected catalog is reported as not followed', async (t) => {
  const warnings = [];
  t.mock.method(console, 'warn', (...args) => warnings.push(args.join(' ')));
  const fetchImpl = async () =>
    new Response('', {
      status: 302,
      headers: { Location: 'http://127.0.0.1/' },
    });
  assert.deepEqual(await loadLithuaniaSources({ fetchImpl }), []);
  assert.ok(warnings.some((line) => /redirects are not followed/.test(line)));
});

test('failed, redirected, malformed and oversized catalogs degrade to an empty pack', async (t) => {
  t.mock.method(console, 'warn', () => {});
  for (const makeResponse of [
    () => new Response('', { status: 503 }),
    () =>
      new Response('', {
        status: 302,
        headers: { Location: 'http://127.0.0.1/' },
      }),
    () => new Response('invalid json'),
    () => Response.json({ unexpected: true }),
    () =>
      new Response('[]', {
        headers: { 'Content-Length': String(LITHUANIA_MAX_CATALOG_BYTES + 1) },
      }),
  ]) {
    const fetchImpl = async () => makeResponse();
    assert.deepEqual(await loadLithuaniaSources({ fetchImpl }), []);
  }
});
