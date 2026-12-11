import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  loadTaiwanSources,
  parseTaiwanCctvXml,
  taiwanCameraToSource,
  taiwanFreewayStream,
  taiwanHighwayCameraToSource,
} from './taiwan.js';
import {
  TAIWAN_FREEWAY_CCTV_URL,
  TAIWAN_HIGHWAY_CCTV_URL,
  TAIWAN_MAX_CATALOG_BYTES,
} from './constants.js';
import { createCctvCatalog } from './catalog.js';
import { fetchWithinHost } from './media.js';

function cctvXml(...blocks) {
  return `<?xml version='1.0' encoding='utf-8'?>
<CCTVList xmlns="http://traffic.transportdata.tw/standard/traffic/schema/">
  <AuthorityCode>NFB</AuthorityCode>
  <CCTVs>${blocks.join('')}</CCTVs>
</CCTVList>`;
}

function block({
  id = 'CCTV-N1-S-0.000-M',
  stream = 'https://cctvn.freeway.gov.tw/abs2mjpg/bmjpg?camera=10000',
  lat = '25.1229931',
  lon = '121.735695',
  road = '國道1號',
} = {}) {
  return `<CCTV>
    <CCTVID>${id}</CCTVID>
    <VideoStreamURL>${stream}</VideoStreamURL>
    <PositionLon>${lon}</PositionLon>
    <PositionLat>${lat}</PositionLat>
    <RoadName>${road}</RoadName>
    <RoadDirection>S</RoadDirection>
    <RoadSection><Start>基隆端</Start><End>基隆交流道</End></RoadSection>
    <LocationMile>0K+000</LocationMile>
  </CCTV>`;
}

/** A Highway Bureau row, its stream written with the explicit :443 the table uses. */
function highwayBlock({
  id = 'CCTV-14-0620-009-002',
  stream = 'https://cctv-ss02.thb.gov.tw:443/T62-9K+020',
  lat = '25.10529',
  lon = '121.7321',
} = {}) {
  return block({ id, stream, lat, lon, road: '台62線' });
}

test('parses the MOTC 2.0 table and registers the camera at its stream address', () => {
  const [row] = parseTaiwanCctvXml(cctvXml(block()));
  const camera = taiwanCameraToSource(row);
  assert.equal(camera.id, 'tw-freeway-cctvn-10000');
  assert.equal(camera.lat, 25.1229931);
  assert.equal(camera.lon, 121.735695);
  assert.equal(camera.name, '國道1號 S 0K+000 基隆端→基隆交流道');
  assert.equal(camera.cityId, 'taiwan');
  assert.equal(camera.country, 'TW');
  // A still: the frame proxy relays the stream's first JPEG, as it does for
  // the bundled Taiwan cameras at the same address.
  assert.equal(camera.feedType, 'image');
  assert.equal(camera.headingConfidence, 'low');
  assert.equal(
    camera.url,
    'https://cctvn.freeway.gov.tw/abs2mjpg/bmjpg?camera=10000',
  );
  assert.equal(camera.snapshotUrl, camera.url);
  assert.match(camera.license, /Open Government Data License, Taiwan/);
});

test('each freeway camera server keeps its own stream path, rebuilt from the camera number', () => {
  assert.equal(
    taiwanFreewayStream(
      'https://cctvs.freeway.gov.tw/live-view/mjpg/video.cgi?camera=373',
    ).streamUrl,
    'https://cctvs.freeway.gov.tw/live-view/mjpg/video.cgi?camera=373',
  );
  assert.equal(
    taiwanFreewayStream(
      'https://cctvn5.freeway.gov.tw/abs2mjpg/bmjpg?camera=c3a580c9-0232-46a1-bfc6-927590758ab4',
    ).streamUrl,
    'https://cctvn5.freeway.gov.tw/abs2mjpg/bmjpg?camera=c3a580c9-0232-46a1-bfc6-927590758ab4',
  );
  assert.equal(
    taiwanFreewayStream(
      'https://cctvc.freeway.gov.tw/abs2mjpg/bmjpg?camera=495&extra=1',
    ).streamUrl,
    'https://cctvc.freeway.gov.tw/abs2mjpg/bmjpg?camera=495',
  );
});

test('off-host, downgraded or malformed stream URLs never enter the proxy registry', () => {
  for (const stream of [
    'http://cctvn.freeway.gov.tw/abs2mjpg/bmjpg?camera=10000',
    'https://cctvn.freeway.gov.tw.evil.test/abs2mjpg/bmjpg?camera=10000',
    'https://user:pass@cctvn.freeway.gov.tw/abs2mjpg/bmjpg?camera=10000',
    'https://cctvn.freeway.gov.tw:8443/abs2mjpg/bmjpg?camera=10000',
    'https://cctvn.freeway.gov.tw/live-view/mjpg/video.cgi?camera=10000',
    'https://cctvs.freeway.gov.tw/abs2mjpg/bmjpg?camera=373',
    'https://cctvn.freeway.gov.tw/abs2mjpg/bmjpg?camera=../../admin',
    'https://cctvs.freeway.gov.tw/live-view/mjpg/video.cgi?cacamera=373',
    'http://127.0.0.1/private',
    '',
  ]) {
    assert.equal(taiwanFreewayStream(stream), null, stream);
    const [row] = parseTaiwanCctvXml(cctvXml(block({ stream })));
    assert.equal(taiwanCameraToSource(row), null, stream);
  }
});

test('a Highway Bureau camera is pinned to the eight camera servers and keyed by its CCTVID', () => {
  const [row] = parseTaiwanCctvXml(cctvXml(highwayBlock()));
  const camera = taiwanHighwayCameraToSource(row);
  assert.equal(camera.id, 'tw-thb-cctv-14-0620-009-002');
  // The explicit default port is dropped: the bundled cameras' address form.
  assert.equal(camera.url, 'https://cctv-ss02.thb.gov.tw/T62-9K+020');
  assert.equal(camera.feedType, 'image');
  assert.equal(camera.sourceKind, 'taiwan-highway-motc');
  for (const stream of [
    'http://cctv-ss02.thb.gov.tw/T62-9K+020',
    'https://cctv-ss09.thb.gov.tw/T62-9K+020',
    'https://cctv-ss02.thb.gov.tw:8443/T62-9K+020',
    'https://cctv-ss02.thb.gov.tw/T62-9K+020?x=1',
    'https://cctv-ss02.thb.gov.tw/a/b',
    'https://user:pw@cctv-ss02.thb.gov.tw/T62-9K+020',
  ]) {
    const [bad] = parseTaiwanCctvXml(cctvXml(highwayBlock({ stream })));
    assert.equal(taiwanHighwayCameraToSource(bad), null, stream);
  }
  const [badId] = parseTaiwanCctvXml(
    cctvXml(highwayBlock({ id: 'CCTV 14 中' })),
  );
  assert.equal(taiwanHighwayCameraToSource(badId), null);
});

test('coordinates outside Taiwan, swapped or missing are rejected', () => {
  for (const [lat, lon] of [
    ['121.735695', '25.1229931'],
    ['35.68', '139.76'],
    ['', '121.7'],
    ['NaN', '121.7'],
  ]) {
    const [row] = parseTaiwanCctvXml(cctvXml(block({ lat, lon })));
    assert.equal(taiwanCameraToSource(row), null, `${lat},${lon}`);
    const [highway] = parseTaiwanCctvXml(cctvXml(highwayBlock({ lat, lon })));
    assert.equal(taiwanHighwayCameraToSource(highway), null, `${lat},${lon}`);
  }
  assert.equal(taiwanCameraToSource(null), null);
  assert.equal(taiwanHighwayCameraToSource(null), null);
});

test('Chinese place names in CCTVID stay in the record without shaping the freeway key', () => {
  const [row] = parseTaiwanCctvXml(
    cctvXml(block({ id: 'CCTV-N1-N-55-R-中壢服務區&amp;(北)' })),
  );
  const camera = taiwanCameraToSource(row);
  assert.equal(camera.id, 'tw-freeway-cctvn-10000');
  assert.equal(row.cctvId, 'CCTV-N1-N-55-R-中壢服務區&(北)');
});

/** A fetch serving the two tables (`null` answers 503), recording requests. */
function tablesFetch(requested, freeway, highway) {
  return async (url, options) => {
    requested.push(String(url));
    assert.equal(options.redirect, 'manual');
    const body =
      String(url) === TAIWAN_FREEWAY_CCTV_URL
        ? freeway
        : String(url) === TAIWAN_HIGHWAY_CCTV_URL
          ? highway
          : null;
    return body === null
      ? new Response('unavailable', { status: 503 })
      : new Response(body, { headers: { 'content-type': 'application/xml' } });
  };
}

test('the loader reads both tables, keeps every camera once with no cap, and freeway numbers decide freeway duplicates', async (t) => {
  t.mock.method(console, 'log', () => {});
  const requested = [];
  const many = Array.from({ length: 700 }, (_, i) =>
    block({
      id: `CCTV-N3-${i}`,
      stream: `https://cctvc.freeway.gov.tw/abs2mjpg/bmjpg?camera=${i + 1}`,
      lat: String(23 + i / 1000),
      lon: '120.6',
    }),
  );
  const sources = await loadTaiwanSources({
    fetchImpl: tablesFetch(
      requested,
      cctvXml(block(), block({ id: 'CCTV-N1-S-0.000-M-dup' }), ...many),
      cctvXml(highwayBlock()),
    ),
  });
  assert.deepEqual(
    requested.sort(),
    [TAIWAN_FREEWAY_CCTV_URL, TAIWAN_HIGHWAY_CCTV_URL].sort(),
  );
  // 1 + 700 freeway cameras (the duplicate number is one) and 1 highway
  // camera: all of them (upstream capped the island at 600).
  assert.equal(sources.length, 702);
  assert.equal(sources.partial, undefined);
  assert.ok(sources.some((c) => c.id === 'tw-thb-cctv-14-0620-009-002'));
});

test('one table failing keeps the other and marks the list partial; both failing is an empty pack', async (t) => {
  t.mock.method(console, 'log', () => {});
  t.mock.method(console, 'warn', () => {});
  const onlyHighway = await loadTaiwanSources({
    fetchImpl: tablesFetch([], null, cctvXml(highwayBlock())),
  });
  assert.deepEqual(
    onlyHighway.map((c) => c.id),
    ['tw-thb-cctv-14-0620-009-002'],
  );
  assert.equal(onlyHighway.partial, true);

  const onlyFreeway = await loadTaiwanSources({
    fetchImpl: tablesFetch([], cctvXml(block()), '<CCTVList/>'),
  });
  assert.deepEqual(
    onlyFreeway.map((c) => c.id),
    ['tw-freeway-cctvn-10000'],
  );
  assert.equal(onlyFreeway.partial, true, 'an empty table is a failure too');

  assert.deepEqual(
    [...(await loadTaiwanSources({ fetchImpl: tablesFetch([], null, null) }))],
    [],
  );
  const redirected = await loadTaiwanSources({
    fetchImpl: async () =>
      new Response('', { status: 302, headers: { location: '/' } }),
  });
  assert.equal(redirected.length, 0);
  const oversized = await loadTaiwanSources({
    fetchImpl: async () =>
      new Response(cctvXml(block()), {
        headers: { 'content-length': String(TAIWAN_MAX_CATALOG_BYTES + 1) },
      }),
  });
  assert.equal(oversized.length, 0);
});

test('CCTV_TAIWAN_URL overrides the freeway table only', async (t) => {
  t.mock.method(console, 'log', () => {});
  t.mock.method(console, 'warn', () => {});
  const requested = [];
  await loadTaiwanSources({
    env: { CCTV_TAIWAN_URL: 'https://mirror.example/CCTV.xml' },
    fetchImpl: tablesFetch(requested, null, null),
  });
  assert.deepEqual(
    requested.sort(),
    ['https://mirror.example/CCTV.xml', TAIWAN_HIGHWAY_CCTV_URL].sort(),
  );
});

test('a redirect on a Highway Bureau camera server stays on that server', async () => {
  const frame = 'https://cctv-ss02.thb.gov.tw/T62-9K+020';
  const redirectTo = (location) => async (url) =>
    url === frame
      ? new Response(null, { status: 302, headers: { location } })
      : new Response('frame', { headers: { 'content-type': 'image/jpeg' } });
  assert.equal(
    await fetchWithinHost(frame, {}, redirectTo('https://evil.example/x.jpg')),
    null,
  );
  const followed = await fetchWithinHost(frame, {}, redirectTo('/T62-9K+021'));
  assert.equal(await followed.text(), 'frame');
});

/** A catalogue over a temporary pack file with `env`, one area over Taipei. */
async function catalogOverTaipei(t, env, bundled = []) {
  t.mock.method(console, 'log', () => {});
  t.mock.method(console, 'warn', () => {});
  const sourceRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'gev-cctv-tw-'));
  t.after(() => fs.rmSync(sourceRoot, { recursive: true, force: true }));
  const file = path.join(sourceRoot, 'intl.json');
  fs.writeFileSync(file, JSON.stringify(bundled));
  const requested = [];
  const taipei = { lat: 25.033, lon: 121.5654 };
  const near = (dLat) => String(taipei.lat + dLat);
  const catalog = createCctvCatalog({
    sourceRoot,
    cacheDir: path.join(sourceRoot, 'cache'),
    env: { CCTV_SOURCES_FILE: file, CCTV_COUNTRIES: '*', ...env },
    fetchImpl: tablesFetch(
      requested,
      cctvXml(block({ lat: near(0.01), lon: String(taipei.lon) })),
      cctvXml(
        highwayBlock({ lat: near(0.02), lon: String(taipei.lon) }),
        highwayBlock({
          id: 'CCTV-14-0020-000-003',
          stream: 'https://cctv-ss01.thb.gov.tw/T2-0K+100',
          lat: near(0.03),
          lon: String(taipei.lon),
        }),
      ),
    ),
  });
  await catalog.snapshot();
  assert.deepEqual(requested, [], 'no download before an area is selected');
  await catalog.ensureArea(taipei);
  return { requested, sources: (await catalog.snapshot()).sources };
}

test('an area over Taiwan loads both tables, and a camera the bundled pack lists at the same stream stays one camera', async (t) => {
  const { requested, sources } = await catalogOverTaipei(t, {}, [
    {
      id: 'intl-TW-cam-CCTV-11-0020-000-003',
      name: 'Provincial highway CCTV CCTV-11-0020-000-003',
      city: 'Taiwan',
      country: 'TW',
      lat: 25.063,
      lon: 121.5654,
      feedType: 'image',
      url: 'https://cctv-ss01.thb.gov.tw/T2-0K+100',
    },
  ]);
  assert.deepEqual(
    requested.sort(),
    [TAIWAN_FREEWAY_CCTV_URL, TAIWAN_HIGHWAY_CCTV_URL].sort(),
  );
  assert.deepEqual(
    sources
      .filter((s) => s.country === 'TW')
      .map((s) => s.id)
      .sort(),
    [
      'intl-TW-cam-CCTV-11-0020-000-003',
      'tw-freeway-cctvn-10000',
      'tw-thb-cctv-14-0620-009-002',
    ],
  );
});

test('CCTV_TAIWAN_ENABLED=0 makes no Taiwan request', async (t) => {
  const { requested, sources } = await catalogOverTaipei(t, {
    CCTV_TAIWAN_ENABLED: '0',
  });
  assert.deepEqual(requested, []);
  assert.ok(!sources.some((s) => s.cityId === 'taiwan'));
});
