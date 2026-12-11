// Overpass proxy: server-side geometry simplification, the boundary TTL, and
// the one answer-or-refusal predicate for cache reads, writes and stale
// fallback. No network.
// First: this process works in an empty temp folder, so the Overpass disk
// cache the proxy and these tests use is not this machine's .gev-cache.
import { isolatedCwd } from '../../src/tooling/isolatedCwd.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile, unlink } from 'node:fs/promises';
import { createHash, randomUUID } from 'node:crypto';
import path from 'node:path';
import { Readable } from 'node:stream';
import createViteConfig from '../standalone/vite.config.js';
import { isOverpassBoundaryQuery } from './overpass/query.js';
import { simplifyOverpassPayloadBody } from './overpass/geometry.js';
import { readOverpassDisk, resolveOverpassPreflight } from './overpass/cache.js';
import { fetchOverpassPayload, overpassPayloadIsData } from './overpass/transport.js';
import { resolveOverpassUpstreamTag } from './overpass/constants.js';
import {
  overpassMirrorHealthSnapshot,
  resetOverpassMirrorHealth,
} from './overpass/transport.js';
import {
  OVERPASS_PUBLIC_MIRRORS,
  OVERPASS_USER_AGENT,
  parseOverpassUpstreams,
} from './overpass/constants.js';

const ENDPOINTS = ['https://a.example/api', 'https://b.example/api', 'https://c.example/api'];
// The public mirrors use the measured 120 s → 30 min breaker windows.
const PUBLIC = OVERPASS_PUBLIC_MIRRORS.slice(0, 3);

/** Answer each endpoint from a map of url → {status, body}; record the order. */
function mirrors(byUrl) {
  const tried = [];
  const fetchImpl = async (url) => {
    tried.push(url);
    const answer = byUrl[url];
    if (answer instanceof Error) throw answer;
    return {
      status: answer.status,
      headers: { get: (name) => (String(name).toLowerCase() === 'content-type' ? answer.contentType || 'application/json' : null) },
    };
  };
  return { fetchImpl, tried, readBody: async (_, __) => byUrl[tried[tried.length - 1]]?.body ?? '' };
}

// Each fan-out case gets its own breaker state, so a refusal in one case never
// takes a mirror out of rotation for the next.
const run = (byUrl, options = {}) => {
  const m = mirrors(byUrl);
  return fetchOverpassPayload('data=x', 1e6, {
    endpoints: ENDPOINTS,
    fetchImpl: m.fetchImpl,
    readBody: m.readBody,
    simplify: (body) => body,
    mirrorHealth: new Map(),
    ...options,
  }).then((payload) => ({ payload, tried: m.tried }), (error) => ({ error, tried: m.tried }));
};

test('OVERPASS_UPSTREAMS uses no public instance unless the operator writes `public`', () => {
  assert.deepEqual(parseOverpassUpstreams(''), []);
  assert.deepEqual(parseOverpassUpstreams('public'), [...OVERPASS_PUBLIC_MIRRORS]);
  assert.deepEqual(
    parseOverpassUpstreams('https://mine.example/api, PUBLIC'),
    ['https://mine.example/api', ...OVERPASS_PUBLIC_MIRRORS],
  );
  assert.deepEqual(parseOverpassUpstreams('public,public'), [...OVERPASS_PUBLIC_MIRRORS]);
});

test('preflight checks memory, in-flight, then disk before consuming limiter quota', async () => {
  const key = 'normalized query';
  const fresh = { id: 'memory', status: 200, cachedAt: 900 };
  const joined = { id: 'inflight', status: 200, cachedAt: 950 };
  const disk = { id: 'disk', status: 200, cachedAt: 975 };
  let diskReads = 0;
  let limiterCalls = 0;
  const allowUpstream = () => { limiterCalls += 1; return true; };

  const memoryHit = await resolveOverpassPreflight({
    cacheKey: key,
    memoryCache: new Map([[key, fresh]]),
    inFlight: new Map([[key, Promise.resolve({ source: 'UPSTREAM', payload: joined })]]),
    readDisk: async () => { diskReads += 1; return disk; },
    allowUpstream,
    now: 1000,
    cacheMs: 200,
  });
  assert.equal(memoryHit.source, 'HIT');
  assert.equal(memoryHit.payload, fresh);
  assert.equal(diskReads, 0, 'memory hit must short-circuit before disk');
  assert.equal(limiterCalls, 0, 'memory hit must not consume limiter quota');

  const inFlightHit = await resolveOverpassPreflight({
    cacheKey: key,
    memoryCache: new Map([[key, { id: 'stale', status: 200, cachedAt: 0 }]]),
    inFlight: new Map([[key, Promise.resolve({ source: 'UPSTREAM', payload: joined })]]),
    readDisk: async () => { diskReads += 1; return disk; },
    allowUpstream,
    now: 1000,
    cacheMs: 200,
  });
  assert.equal(inFlightHit.source, 'INFLIGHT');
  assert.equal(inFlightHit.payload, joined);
  assert.equal(diskReads, 0, 'in-flight join must short-circuit before disk');
  assert.equal(limiterCalls, 0, 'in-flight join must not consume limiter quota');

  const diskMemory = new Map();
  const diskHit = await resolveOverpassPreflight({
    cacheKey: key,
    memoryCache: diskMemory,
    inFlight: new Map(),
    readDisk: async () => { diskReads += 1; return disk; },
    allowUpstream,
  });
  assert.equal(diskHit.source, 'DISK');
  assert.equal(diskHit.payload, disk);
  assert.equal(diskReads, 1);
  assert.equal(limiterCalls, 0, 'disk hit must not consume limiter quota');
  const publishedDisk = await resolveOverpassPreflight({ cacheKey: key, memoryCache: diskMemory, inFlight: new Map(), now: 1000, readDisk: async () => { throw new Error('disk result was not published'); }, allowUpstream });
  assert.equal(publishedDisk.source, 'HIT');

  const upstreamMiss = await resolveOverpassPreflight({
    cacheKey: key,
    memoryCache: new Map(),
    inFlight: new Map(),
    readDisk: async () => { diskReads += 1; return null; },
    allowUpstream,
  });
  assert.equal(upstreamMiss.source, 'UPSTREAM');
  assert.equal(diskReads, 2, 'disk must be checked before upstream admission');
  assert.equal(limiterCalls, 1, 'only a complete cache miss consumes quota');

  const denied = await resolveOverpassPreflight({
    cacheKey: key,
    memoryCache: new Map(),
    inFlight: new Map(),
    readDisk: async () => null,
    allowUpstream: () => false,
  });
  assert.equal(denied.source, 'RATE_LIMITED');
});

test('preflight treats cached refusals as misses without spending extra quota', async () => {
  for (const invalid of [{ status: 406 }, { status: 200, runtimeError: true }]) {
    let admissions = 0;
    const result = await resolveOverpassPreflight({
      cacheKey: 'refused',
      memoryCache: new Map([['refused', { ...invalid, cachedAt: Date.now() }]]),
      inFlight: new Map(),
      readDisk: async () => ({ ...invalid, cachedAt: Date.now() }),
      allowUpstream: () => { admissions++; return true; },
    });
    assert.equal(result.source, 'UPSTREAM');
    assert.equal(admissions, 1);
  }
});

/** Synthetic dense ring: N points on a circle with sub-tolerance jitter. */
function denseRing(n, { latC = 37.5, lonC = 14.2, radiusDeg = 0.5 } = {}) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 2 * Math.PI;
    // Jitter far below the simplification tolerance so the ring is genuinely
    // redundant — a correct simplifier should collapse most of it.
    const jitter = (i % 7) * 0.000004;
    pts.push({
      lat: latC + Math.sin(a) * (radiusDeg + jitter),
      lon: lonC + Math.cos(a) * (radiusDeg + jitter),
    });
  }
  pts.push({ ...pts[0] }); // closed ring
  return pts;
}

const TEST_OPTS = { minBytes: 0, minPoints: 200, toleranceDeg: 0.0004 };

test('simplify: giant way geometry is decimated, endpoints preserved', () => {
  const ring = denseRing(4000);
  const body = JSON.stringify({ elements: [{ type: 'way', id: 1, geometry: ring }] });
  const out = JSON.parse(simplifyOverpassPayloadBody(body, TEST_OPTS));
  const g = out.elements[0].geometry;
  assert.ok(g.length < ring.length * 0.5, `should shed most redundant points, got ${g.length}/${ring.length}`);
  assert.ok(g.length >= 16, `must keep enough points to stay a ring, got ${g.length}`);
  assert.deepEqual(g[0], ring[0]);
  assert.deepEqual(g[g.length - 1], ring[ring.length - 1]);
});

test('simplify: relation member geometries are decimated too', () => {
  const ring = denseRing(3000);
  const body = JSON.stringify({
    elements: [{
      type: 'relation',
      id: 2,
      members: [
        { type: 'way', role: 'outer', geometry: ring },
        { type: 'node', role: 'admin_centre' }, // no geometry — must survive untouched
      ],
    }],
  });
  const out = JSON.parse(simplifyOverpassPayloadBody(body, TEST_OPTS));
  assert.ok(out.elements[0].members[0].geometry.length < ring.length * 0.5);
  assert.equal(out.elements[0].members[1].geometry, undefined);
});

test('simplify: small geometries (building footprints) pass through untouched', () => {
  const square = [
    { lat: 30.27, lon: -97.74 }, { lat: 30.271, lon: -97.74 },
    { lat: 30.271, lon: -97.741 }, { lat: 30.27, lon: -97.741 },
    { lat: 30.27, lon: -97.74 },
  ];
  const body = JSON.stringify({ elements: [{ type: 'way', id: 3, geometry: square }] });
  const out = JSON.parse(simplifyOverpassPayloadBody(body, TEST_OPTS));
  assert.deepEqual(out.elements[0].geometry, square);
});

test('simplify: geometry stays within tolerance of the original shape', () => {
  const ring = denseRing(4000);
  const body = JSON.stringify({ elements: [{ type: 'way', id: 4, geometry: ring }] });
  const out = JSON.parse(simplifyOverpassPayloadBody(body, TEST_OPTS));
  const g = out.elements[0].geometry;
  // Douglas-Peucker keeps every dropped vertex within tolerance of the kept
  // polyline; check a sample.
  for (let i = 0; i < ring.length; i += 97) {
    const p = ring[i];
    let best = Infinity;
    for (let j = 1; j < g.length; j++) {
      const d = pointSegDistDeg(p, g[j - 1], g[j]);
      if (d < best) best = d;
    }
    assert.ok(best <= TEST_OPTS.toleranceDeg * 1.01, `vertex ${i} deviates ${best} deg`);
  }
});

test('simplify: sub-threshold bodies and non-JSON pass through byte-identical', () => {
  const tiny = JSON.stringify({ elements: [{ type: 'way', geometry: denseRing(3000) }] });
  assert.equal(simplifyOverpassPayloadBody(tiny, { ...TEST_OPTS, minBytes: tiny.length + 1 }), tiny);
  const junk = 'this is not json {';
  assert.equal(simplifyOverpassPayloadBody(junk, TEST_OPTS), junk);
});

test('boundary-class queries detected for the long disk TTL', () => {
  assert.equal(isOverpassBoundaryQuery(
    '[out:json][timeout:25];is_in(37.5,14.2)->.a;area.a["boundary"="administrative"]["admin_level"];out tags;',
  ), true);
  assert.equal(isOverpassBoundaryQuery(
    '[out:json][timeout:25];area(3600039152)->.x;rel(pivot.x);out geom;',
  ), true);
  // The enclosing-compound sweep and road fetches keep the default TTL.
  assert.equal(isOverpassBoundaryQuery(
    '[out:json][timeout:25];( way(around:1200,30.27,-97.74)["leisure"]["name"]; );out geom;',
  ), false);
  assert.equal(isOverpassBoundaryQuery(
    '[out:json][timeout:12];way["highway"~"motorway|trunk"](30.1,-97.9,30.5,-97.5);out geom;',
  ), false);
});

/** Perpendicular distance (deg, planar approx) from p to segment a-b. */
function pointSegDistDeg(p, a, b) {
  const vx = b.lon - a.lon;
  const vy = b.lat - a.lat;
  const wx = p.lon - a.lon;
  const wy = p.lat - a.lat;
  const c1 = vx * wx + vy * wy;
  if (c1 <= 0) return Math.hypot(wx, wy);
  const c2 = vx * vx + vy * vy;
  if (c2 <= c1) return Math.hypot(p.lon - b.lon, p.lat - b.lat);
  const t = c1 / c2;
  return Math.hypot(wx - t * vx, wy - t * vy);
}


test('cold disk lookup is single-flight through upstream publication and quota admission', async () => {
  const inFlight = new Map();
  let release;
  const disk = new Promise((resolve) => { release = resolve; });
  let reads = 0, admissions = 0, upstreams = 0;
  const payload = { status: 200, body: '{"elements":[]}' };
  const options = {
    cacheKey: 'cold', memoryCache: new Map(), inFlight,
    readDisk: () => { reads++; return disk; },
    allowUpstream: () => { admissions++; return true; },
    loadUpstream: async () => { upstreams++; return payload; },
  };
  const pending = Array.from({ length: 4 }, () => resolveOverpassPreflight(options));
  await Promise.resolve();
  assert.equal(inFlight.size, 1);
  release(null);
  const results = await Promise.all(pending);
  assert.equal(reads, 1);
  assert.equal(admissions, 1);
  assert.equal(upstreams, 1);
  assert.ok(results.every((result) => result.payload === payload));
  assert.deepEqual(results.map((result) => result.source), ['UPSTREAM', 'INFLIGHT', 'INFLIGHT', 'INFLIGHT']);
  assert.equal(inFlight.size, 0);
  const failed = { ...options, readDisk: async () => { throw new Error('disk failed'); } };
  const rejected = await Promise.allSettled([resolveOverpassPreflight(failed), resolveOverpassPreflight(failed)]);
  assert.ok(rejected.every((result) => result.status === 'rejected'));
  assert.equal(inFlight.size, 0);
  await resolveOverpassPreflight({ ...options, readDisk: async () => null });
  assert.equal(upstreams, 2, 'a rejected reservation does not poison the next retry');
});

test('a joined client retries admission with its own quota after another client is rate limited', async () => {
  const inFlight = new Map();
  let release;
  const disk = new Promise((resolve) => { release = resolve; });
  let reads = 0, upstreams = 0;
  const admissions = { a: 0, b: 0, c: 0 };
  const quota = { a: false, b: true, c: false };
  const payload = { status: 200, body: '{"elements":[]}' };
  const client = (name) => resolveOverpassPreflight({
    cacheKey: 'quota', memoryCache: new Map(), inFlight,
    readDisk: () => { reads++; return reads === 1 ? disk : null; },
    allowUpstream: () => { admissions[name]++; return quota[name]; },
    loadUpstream: async () => { upstreams++; return payload; },
  });
  // A (quota exhausted) owns the cold reservation; B (quota available) and
  // C (quota exhausted) join it while the disk lookup is pending.
  const pending = [client('a'), client('b'), client('c')];
  await Promise.resolve();
  assert.equal(inFlight.size, 1);
  release(null);
  const [a, b, c] = await Promise.all(pending);
  assert.equal(a.source, 'RATE_LIMITED', "A's own quota still rejects A");
  assert.equal(b.source, 'UPSTREAM', 'B is admitted on its own quota');
  assert.equal(b.payload, payload);
  assert.equal(c.source, 'INFLIGHT', "C coalesces onto B's admitted fetch");
  assert.equal(c.payload, payload);
  assert.deepEqual(admissions, { a: 1, b: 1, c: 0 });
  assert.equal(upstreams, 1);
  assert.equal(inFlight.size, 0);
});

const DATA = { status: 200, body: '{"elements":[]}' };

test('disk cache rejects old refusals for fresh and stale reads but preserves last-good data', async () => {
  const key = `overpass-cache-regression-${randomUUID()}`;
  const directory = path.join(process.cwd(), '.gev-cache', 'overpass');
  const file = path.join(
    directory,
    `${createHash('sha1').update(key).digest('hex')}.json`,
  );
  await mkdir(directory, { recursive: true });
  try {
    for (const refusal of [
      { status: 406 },
      { status: 429 },
      { status: 503 },
      { status: 200, rateLimited: true },
      { status: 200, runtimeError: true },
    ]) {
      await writeFile(
        file,
        JSON.stringify({ ...DATA, cachedAt: Date.now(), ...refusal }),
      );
      assert.equal(
        await readOverpassDisk(key, 60000),
        null,
        `fresh ${JSON.stringify(refusal)}`,
      );
      assert.equal(
        await readOverpassDisk(key, Infinity),
        null,
        `stale ${JSON.stringify(refusal)}`,
      );
    }
    const good = { ...DATA, cachedAt: Date.now() - 120000 };
    await writeFile(file, JSON.stringify(good));
    assert.equal(
      await readOverpassDisk(key, 60000),
      null,
      'expired good data misses normal TTL',
    );
    assert.deepEqual(
      await readOverpassDisk(key, Infinity),
      good,
      'last-good data survives an outage',
    );
    await writeFile(file, '{invalid');
    assert.equal(
      await readOverpassDisk(key, Infinity),
      null,
      'corrupt cache is ignored',
    );
  } finally {
    await unlink(file);
  }
});

// ── The predicate ────────────────────────────────────────────────────────────

test('only a 2xx that is neither rate-limited nor a runtime error is data', () => {
  assert.equal(overpassPayloadIsData({ status: 200 }), true);
  assert.equal(overpassPayloadIsData({ status: 204 }), true);

  // The measured refusal, and its neighbours. `< 500` admitted every one.
  for (const status of [400, 403, 406, 410, 429]) {
    assert.equal(
      overpassPayloadIsData({ status }),
      false,
      `${status} is not data`,
    );
  }
  assert.equal(overpassPayloadIsData({ status: 502 }), false);
  // A 200 can still not be data: Overpass reports runtime failures in the body.
  assert.equal(
    overpassPayloadIsData({ status: 200, runtimeError: true }),
    false,
  );
  assert.equal(
    overpassPayloadIsData({ status: 200, rateLimited: true }),
    false,
  );
  assert.equal(overpassPayloadIsData({}), false);
  assert.equal(overpassPayloadIsData(null), false);
});

// ── The fan-out ──────────────────────────────────────────────────────────────

test('a refusal moves to the next mirror instead of ending the fan-out', async (t) => {
  t.mock.method(console, 'warn', () => {});
  // The exact shape measured against the live mirrors.
  const { payload, tried } = await run({
    [ENDPOINTS[0]]: { status: 406, contentType: 'text/html', body: '<!DOCTYPE HTML><title>406</title>' },
    [ENDPOINTS[1]]: DATA,
    [ENDPOINTS[2]]: DATA,
  });
  assert.equal(payload.body, DATA.body);
  assert.equal(payload.endpoint, 'configured');
  assert.deepEqual(tried, ENDPOINTS.slice(0, 2));
});

test('every mirror is asked with a User-Agent that identifies the application', async (t) => {
  t.mock.method(console, 'warn', () => {});
  // The OSM API usage policy asks for a "Valid User-Agent identifying
  // application and version". Every outbound request must carry it, not just
  // the first: a mirror further down the list refusing an unidentified client
  // is exactly the case the fan-out exists to survive.
  const seen = [];
  const fetchImpl = async (url, options) => {
    seen.push({ url, agent: options?.headers?.['User-Agent'] });
    // Refuse everywhere, so the loop is forced through the whole list.
    return { status: 503, headers: { get: () => null } };
  };
  await fetchOverpassPayload('data=x', 1e6, {
    endpoints: ENDPOINTS,
    fetchImpl,
    readBody: async () => 'upstream down',
    simplify: (body) => body,
    mirrorHealth: new Map(),
  });

  assert.deepEqual(
    seen.map((request) => request.url),
    ENDPOINTS,
    'the fan-out must reach every mirror',
  );
  for (const request of seen) {
    const agent = String(request.agent || '');
    assert.match(
      agent,
      /^gods-eye-view\/\d/,
      `${request.url} must name the application and its version`,
    );
    assert.ok(
      !/proxy\/1\.0$/.test(agent),
      `${request.url} must not fall back to the unidentified label`,
    );
    assert.match(
      agent,
      /github\.com\/AiCanada\/Gods-Eye-View-Canada/,
      `${request.url} must carry a route back to this fork`,
    );
  }
});

test('a mirror that refuses the old label serves the same query under the identifying one', async (t) => {
  t.mock.method(console, 'warn', () => {});
  // Recorded from the canonical instance on 2026-09-14: the unidentified label
  // is answered with a 406 Not Acceptable HTML page before the query is read,
  // and the identifying one is served. This stub replays that shape so the
  // behaviour the header change buys is pinned without a live mirror.
  const REFUSED = 'gods-eye-view-overpass-proxy/1.0';
  const answer = (agent) =>
    String(agent || '').startsWith(REFUSED)
      ? {
          status: 406,
          body: '<!DOCTYPE HTML><title>406 Not Acceptable</title>',
          contentType: 'text/html',
        }
      : { status: 200, body: DATA.body, contentType: 'application/json' };

  let last = null;
  const runIdentified = (agentOverride) =>
    fetchOverpassPayload('data=x', 1e6, {
      endpoints: [ENDPOINTS[0]],
      fetchImpl: async (url, options) => {
        last = answer(agentOverride ?? options?.headers?.['User-Agent']);
        return { status: last.status, headers: { get: () => null } };
      },
      readBody: async () => last.body,
      simplify: (body) => body,
      mirrorHealth: new Map(),
    });

  const refused = await runIdentified(REFUSED);
  assert.equal(refused.status, 406, 'the old label is refused by the mirror');
  assert.equal(
    overpassPayloadIsData(refused),
    false,
    'a refusal is never treated as data',
  );

  const served = await runIdentified(undefined);
  assert.equal(served.status, 200, 'the header the proxy now sends is served');
  assert.equal(overpassPayloadIsData(served), true);
  assert.equal(served.body, DATA.body);
});

test('the first mirror to answer wins, and the rest are left alone', async () => {
  const { payload, tried } = await run({
    [ENDPOINTS[0]]: DATA, [ENDPOINTS[1]]: DATA, [ENDPOINTS[2]]: DATA,
  });

  assert.equal(payload.body, DATA.body);
  assert.deepEqual(tried, [ENDPOINTS[0]]);
});

test('a refusal every mirror agrees on is reported, not swallowed', async (t) => {
  t.mock.method(console, 'warn', () => {});
  // A genuinely bad query must still say so — but only after every mirror
  // has had its chance to answer it.
  const refusal = { status: 400, body: 'line 1: parse error' };
  const { payload, tried } = await run({
    [ENDPOINTS[0]]: refusal, [ENDPOINTS[1]]: refusal, [ENDPOINTS[2]]: refusal,
  });

  assert.equal(payload.status, 400);
  assert.equal(JSON.parse(payload.body).code, 'OVERPASS_QUERY_REFUSED');
  assert.deepEqual(tried, ENDPOINTS);
  assert.equal(overpassPayloadIsData(payload), false, 'so it is neither cached nor served as data');
});

test('a mirror that throws is no different from one that refuses', async (t) => {
  t.mock.method(console, 'warn', () => {});
  const { payload, tried } = await run({
    [ENDPOINTS[0]]: new Error('ECONNRESET'),
    [ENDPOINTS[1]]: { status: 503, body: 'busy' },
    [ENDPOINTS[2]]: DATA,
  });

  assert.equal(payload.body, DATA.body);
  assert.deepEqual(tried, ENDPOINTS);
});

test('when every mirror is unreachable the caller gets a sanitized refusal, not a throw', async (t) => {
  t.mock.method(console, 'warn', () => {});
  const { error, payload } = await run({
    [ENDPOINTS[0]]: new Error('ECONNRESET'),
    [ENDPOINTS[1]]: new Error('ETIMEDOUT'),
    [ENDPOINTS[2]]: new Error('ENOTFOUND https://c.example/api'),
  });

  assert.equal(error, undefined);
  assert.equal(payload.status, 502);
  assert.equal(overpassPayloadIsData(payload), false);
  assert.doesNotMatch(payload.body, /example|https:/);
});

test('production reader rotates past oversized, runtime-error and rate-limited bodies', async (t) => {
  t.mock.method(console, 'warn', () => {});
  for (const [status, body] of [
    [200, 'x'.repeat(200)], [200, '{"remark":"runtime error: timed out","elements":[]}'],
    [200, 'rate_limited'], [429, 'busy'], [403, 'forbidden'],
  ]) {
    const tried = [];
    const payload = await fetchOverpassPayload('data=x', 100, {
      endpoints: ENDPOINTS,
      mirrorHealth: new Map(),
      fetchImpl: async (url) => {
        tried.push(url);
        return new Response(tried.length === 1 ? body : DATA.body, {
          status: tried.length === 1 ? status : 200,
          headers: { 'content-type': 'application/json' },
        });
      },
    });
    assert.equal(payload.body, DATA.body);
    assert.deepEqual(tried, ENDPOINTS.slice(0, 2));
  }
});

// Configured endpoints replace defaults; refusals are sanitized and cooled down.
test('configured failover accepts empty data and keeps the application identity', async (t) => {
  t.mock.method(console, 'warn', () => {});
  const endpoints = [
    'https://first.example/query?secret=one',
    'http://localhost:12345/api',
  ];
  const seen = [];
  const payload = await fetchOverpassPayload('data=x', 1024, {
    endpoints,
    fetchImpl: async (url, options) => {
      seen.push(url);
      assert.equal(options.headers['User-Agent'], OVERPASS_USER_AGENT);
      assert.match(options.headers['User-Agent'], /^gods-eye-view\/0\.1 /);
      assert.equal(options.redirect, 'error');
      return new Response(seen.length === 1 ? url : DATA.body, {
        status: seen.length === 1 ? 406 : 200,
      });
    },
  });
  assert.deepEqual(seen, endpoints);
  assert.equal(payload.body, DATA.body);
  assert.equal(payload.endpoint, 'configured');
});

test('406 and 429 honor Retry-After across different queries without more egress', async () => {
  for (const status of [406, 429]) {
    const endpoint = `https://cooldown-${status}.example/private?token=secret`;
    let count = 0,
      now = 1_000_000;
    const options = {
      endpoints: [endpoint],
      now: () => now,
      fetchImpl: async () => {
        count++;
        return new Response(`Refused ${endpoint}`, {
          status,
          headers: { 'Retry-After': '90' },
        });
      },
    };
    const first = await fetchOverpassPayload('first', 1024, options);
    assert.equal(first.status, status);
    assert.equal(first.retryAfterMs, 90_000);
    assert.doesNotMatch(JSON.stringify(first), /secret|https:/);
    now += 30_000;
    const next = await fetchOverpassPayload('different', 1024, options);
    assert.equal(count, 1);
    assert.equal(next.retryAfterMs, 60_000);
    now += 60_001;
    await fetchOverpassPayload('third', 1024, options);
    assert.equal(count, 2);
  }
});

test('HTTP-date Retry-After is respected, and absent delays use bounded backoff', async () => {
  let now = Date.parse('2026-09-23T12:00:00Z');
  const endpoint = 'https://dated.example/api';
  const payload = await fetchOverpassPayload('x', 1024, {
    endpoints: [endpoint],
    now: () => now,
    fetchImpl: async () =>
      new Response('busy', {
        status: 429,
        headers: { 'Retry-After': 'Wed, 23 Sep 2026 12:02:00 GMT' },
      }),
  });
  assert.equal(payload.retryAfterMs, 120_000);
  const options = {
    endpoints: ['https://bounded.example'],
    now: () => now,
    fetchImpl: async () => {
      throw new Error('https://bounded.example/secret');
    },
  };
  for (let i = 0; i < 8; i++) {
    const reply = await fetchOverpassPayload('x', 1024, options);
    assert.ok(reply.retryAfterMs <= 300_000);
    assert.doesNotMatch(reply.body, /secret|https:/);
    now += reply.retryAfterMs + 1;
  }
});

test('production reader rejects oversized, malformed and runtime-failure bodies', async () => {
  for (const [i, body] of [
    'x'.repeat(200),
    '{"remark":"runtime error: timed out","elements":[]}',
    'rate_limited',
    '{}',
    'not json',
  ].entries()) {
    const endpoints = [
      `https://bad-${i}.example/`,
      `https://good-${i}.example/`,
    ];
    const seen = [];
    const payload = await fetchOverpassPayload('data=x', 100, {
      endpoints,
      fetchImpl: async (url) => {
        seen.push(url);
        return new Response(seen.length === 1 ? body : DATA.body);
      },
    });
    assert.equal(payload.body, DATA.body);
    assert.deepEqual(seen, endpoints);
  }
});

test('element data that mentions a failure phrase is data, and sets no cooldown', async () => {
  const names = ['Timed Out Escape Rooms', 'Runtime Error Bar', 'Out of Memory Lane', 'Too Many Requests Cafe', 'rate_limited'];
  for (const [i, name] of names.entries()) {
    const body = JSON.stringify({ elements: [{ type: 'node', id: 1, lat: 1, lon: 2, tags: { name } }] });
    let count = 0;
    const options = { endpoints: [`https://phrase-${i}.example/`], fetchImpl: async () => {
      count++; return new Response(body);
    } };
    const payload = await fetchOverpassPayload('first', 1024, options);
    assert.equal(payload.status, 200, name);
    assert.ok(overpassPayloadIsData(payload), name);
    assert.ok(payload.body.includes(name), name);
    await fetchOverpassPayload('different', 1024, options);
    assert.equal(count, 2, name);
  }
  const remark = JSON.stringify({ elements: [], remark: 'runtime error: rate_limited' });
  const limited = await fetchOverpassPayload('x', 1024, { endpoints: ['https://remark.example/'],
    fetchImpl: async () => new Response(remark, { headers: { 'Retry-After': '90' } }) });
  assert.equal(limited.status, 429);
  assert.equal(limited.retryAfterMs, 90_000);
  const error = await fetchOverpassPayload('x', 1024, { endpoints: ['https://error.example/'],
    fetchImpl: async () => new Response('{"error":"rate_limited"}', { headers: { 'Retry-After': '120' } }) });
  assert.equal(error.status, 429);
  assert.equal(error.retryAfterMs, 120_000);
});

test('caller cancellation aborts transport without cooling down the upstream', async () => {
  const endpoint = `https://cancelled-${randomUUID()}.example/api`;
  const controller = new AbortController();
  const entered = Promise.withResolvers();
  const first = fetchOverpassPayload('data=x', 1024, {
    endpoints: [endpoint],
    signal: controller.signal,
    fetchImpl: async (_url, { signal }) => {
      entered.resolve();
      return new Promise((_, reject) => {
        signal.addEventListener('abort', () => reject(signal.reason), {
          once: true,
        });
      });
    },
  });
  await entered.promise;
  controller.abort();
  await assert.rejects(first);

  let retried = 0;
  const next = await fetchOverpassPayload('data=y', 1024, {
    endpoints: [endpoint],
    fetchImpl: async () => {
      retried += 1;
      return new Response(DATA.body, { status: 200 });
    },
  });
  assert.equal(
    retried,
    1,
    'the next live caller is not held behind a cooldown',
  );
  assert.equal(next.body, DATA.body);
});

function proxyHandler() {
  const plugin = createViteConfig({ mode: 'test', sourceRoot: isolatedCwd }).plugins.find(
    (p) => p.name === 'overpass-proxy',
  );
  const routes = new Map();
  plugin.configureServer({
    middlewares: { use: (route, handler) => routes.set(route, handler) },
  });
  return routes.get('/api/overpass');
}

function invoke(handler, body) {
  const req = Readable.from([Buffer.from(body)]);
  Object.assign(req, {
    method: 'POST',
    headers: {},
    socket: { remoteAddress: '127.0.0.1' },
  });
  return new Promise((resolve, reject) => {
    const res = {
      writeHead(status, headers) {
        this.status = status;
        this.headers = headers;
      },
      end(body) {
        resolve({ status: this.status, headers: this.headers, body });
      },
    };
    Promise.resolve(handler(req, res)).catch(reject);
  });
}

test('coalesced outage callers both receive last-good data, never a cached refusal', async (t) => {
  const handler = proxyHandler();
  t.mock.method(console, 'warn', () => {});
  t.after(() => resetOverpassMirrorHealth());
  const prior = process.env.OVERPASS_UPSTREAMS;
  t.after(() => {
    if (prior === undefined) delete process.env.OVERPASS_UPSTREAMS;
    else process.env.OVERPASS_UPSTREAMS = prior;
  });
  for (const status of [406, 503, 429]) {
    // Each case starts healthy.
    resetOverpassMirrorHealth();
    process.env.OVERPASS_UPSTREAMS = `https://outage-${status}.example/api`;
    const query = `[out:json][timeout:12];node(around:10,30.27,-97.74)["name"="${randomUUID()}"];out;`;
    const body = `data=${encodeURIComponent(query)}`;
    const directory = path.join(process.cwd(), '.gev-cache', 'overpass');
    const file = path.join(
      directory,
      `${createHash('sha1').update(body).digest('hex')}.json`,
    );
    await mkdir(directory, { recursive: true });
    // Last-good data was fetched from the instance configured above, so it
    // carries that instance's tag the way the transport now writes it.
    const stale = {
      ...DATA,
      cachedAt: Date.now() - 40 * 86400000,
      upstreams: resolveOverpassUpstreamTag(),
    };
    await writeFile(file, JSON.stringify(stale));
    const entered = Promise.withResolvers();
    const release = Promise.withResolvers();
    let fetches = 0;
    const mock = t.mock.method(globalThis, 'fetch', async () => {
      fetches++;
      entered.resolve();
      await release.promise;
      return new Response('upstream unavailable', { status });
    });
    try {
      const first = invoke(handler, body);
      await entered.promise;
      const second = invoke(handler, body);
      // The second request consumes its in-memory stream and joins the pending
      // promise before releasing upstream. No network or elapsed-time sleep.
      await new Promise((resolve) => setImmediate(resolve));
      release.resolve();
      for (const response of await Promise.all([first, second])) {
        assert.equal(
          response.status,
          200,
          `${status}: both callers use last-good data`,
        );
        assert.equal(response.body, DATA.body);
        assert.equal(response.headers['X-Overpass-Cache'], 'STALE');
      }
      assert.equal(fetches, 1, 'one shared configured request');
      assert.deepEqual(JSON.parse(await readFile(file, 'utf8')), stale);
    } finally {
      release.resolve();
      mock.mock.restore();
      await unlink(file);
    }
  }
});

// ── The per-mirror circuit breaker ───────────────────────────────────────────
//
// Measured 2026-09-14: two public mirrors answer 406 to this proxy and two
// time out at 22 s, so every uncached query spent ~45 s re-learning that. An
// endpoint that times out, refuses or rate-limits is skipped for a window
// instead. Public mirrors use the measured 120 s → 30 min windows; operator
// instances use the bounded 30 s → 5 min backoff (pinned above).

const TIMEOUT = Object.assign(new Error('This operation was aborted'), { name: 'AbortError' });
const ALL_PUBLIC_DATA = { [PUBLIC[0]]: DATA, [PUBLIC[1]]: DATA, [PUBLIC[2]]: DATA };

test('a mirror that refuses or times out is skipped for its window, then probed again', async (t) => {
  t.mock.method(console, 'warn', () => {});
  const health = new Map();
  let clock = 1_000_000;
  const options = { endpoints: PUBLIC, mirrorHealth: health, now: () => clock };

  const first = await run({
    [PUBLIC[0]]: { status: 406, contentType: 'text/html', body: '<title>406</title>' },
    [PUBLIC[1]]: TIMEOUT,
    [PUBLIC[2]]: DATA,
  }, options);
  assert.equal(first.payload.body, DATA.body);
  assert.deepEqual(first.tried, PUBLIC);
  assert.deepEqual(overpassMirrorHealthSnapshot(health), {
    [PUBLIC[0]]: { failures: 1, openUntil: 1_120_000 },
    [PUBLIC[1]]: { failures: 1, openUntil: 1_120_000 },
  });

  clock += 60_000;
  const inWindow = await run(ALL_PUBLIC_DATA, options);
  assert.deepEqual(inWindow.tried, [PUBLIC[2]], 'dead mirrors cost nothing inside their window');

  clock += 60_000;
  const probed = await run(ALL_PUBLIC_DATA, options);
  assert.deepEqual(probed.tried, [PUBLIC[0]], 'a mirror past its window is asked again');
  assert.equal(probed.payload.body, DATA.body);
  assert.equal(health.has(PUBLIC[0]), false, 'an answer resets the mirror');
  assert.equal(health.get(PUBLIC[1]).failures, 1, 'a mirror nobody probed keeps its count');
});

test('a public mirror window doubles per consecutive failure up to 30 minutes, and one answer resets it', async (t) => {
  t.mock.method(console, 'warn', () => {});
  const health = new Map();
  let clock = 0;
  const options = { endpoints: [PUBLIC[0]], mirrorHealth: health, now: () => clock };
  const windows = [];
  for (let i = 0; i < 6; i++) {
    const { payload } = await run({ [PUBLIC[0]]: { status: 429, body: 'Too Many Requests' } }, options);
    assert.equal(payload.rateLimited, true, 'a rate-limited mirror still reports that it was');
    windows.push(health.get(PUBLIC[0]).until - clock);
    clock = health.get(PUBLIC[0]).until;
  }
  assert.deepEqual(windows, [120_000, 240_000, 480_000, 960_000, 1_800_000, 1_800_000]);

  const recovered = await run({ [PUBLIC[0]]: DATA }, options);
  assert.equal(recovered.payload.status, 200);
  assert.deepEqual(overpassMirrorHealthSnapshot(health), {});
});

test('query-level refusals, runtime errors and oversized bodies keep a mirror in rotation', async (t) => {
  t.mock.method(console, 'warn', () => {});
  const health = new Map();
  for (const answer of [
    { status: 400, body: 'line 1: parse error' },
    { status: 413, body: 'query too large' },
    { status: 200, body: '{"remark":"runtime error: Query timed out"}' },
    Object.assign(new Error('Upstream response too large'), { code: 'RESPONSE_TOO_LARGE' }),
  ]) {
    await run({ [ENDPOINTS[0]]: answer, [ENDPOINTS[1]]: DATA, [ENDPOINTS[2]]: DATA }, { mirrorHealth: health });
    assert.deepEqual(overpassMirrorHealthSnapshot(health), {}, JSON.stringify(answer.status ?? answer.code));
  }
});

test('with every mirror inside its window the call fails at once without a request', async () => {
  const health = new Map(ENDPOINTS.map((endpoint) => [endpoint, { failures: 3, until: 5_000, status: 429, probing: false }]));
  const { payload, tried } = await run(
    { [ENDPOINTS[0]]: DATA, [ENDPOINTS[1]]: DATA, [ENDPOINTS[2]]: DATA },
    { mirrorHealth: health, now: () => 1_000 },
  );
  assert.equal(payload.status, 429);
  assert.equal(payload.retryAfterMs, 4_000);
  assert.equal(overpassPayloadIsData(payload), false);
  assert.deepEqual(tried, []);
});

test('after a window passes one query probes the mirror while concurrent queries skip it', async () => {
  const health = new Map([[ENDPOINTS[0], { failures: 2, until: 0, status: 502, probing: false }]]);
  const probe = Promise.withResolvers();
  const tried = [];
  const options = {
    endpoints: ENDPOINTS,
    simplify: (body) => body,
    mirrorHealth: health,
    now: () => 10,
    fetchImpl: async (url) => {
      tried.push(url);
      if (url === ENDPOINTS[0]) await probe.promise;
      return new Response(DATA.body, { status: 200 });
    },
  };
  const probing = fetchOverpassPayload('data=x', 1e6, options);
  await new Promise((resolve) => setImmediate(resolve));
  const concurrent = await fetchOverpassPayload('data=y', 1e6, options);
  assert.equal(concurrent.body, DATA.body);
  assert.deepEqual(tried, [ENDPOINTS[0], ENDPOINTS[1]], 'the half-open mirror is left to its one probe');
  probe.resolve();
  assert.equal((await probing).body, DATA.body);
  assert.equal(health.size, 0);
});

test('queries that fail on the same outage together step the backoff once', async (t) => {
  t.mock.method(console, 'warn', () => {});
  const health = new Map();
  const options = {
    endpoints: [PUBLIC[0]],
    simplify: (body) => body,
    mirrorHealth: health,
    now: () => 0,
    fetchImpl: async () => new Response('Not Acceptable', { status: 406 }),
  };
  await Promise.all([
    fetchOverpassPayload('data=x', 1e6, options),
    fetchOverpassPayload('data=y', 1e6, options),
  ]);
  assert.deepEqual(overpassMirrorHealthSnapshot(health), {
    [PUBLIC[0]]: { failures: 1, openUntil: 120_000 },
  });
});

test('the proxy never sends a new query to a public mirror that just refused it', async (t) => {
  t.mock.method(console, 'warn', () => {});
  resetOverpassMirrorHealth();
  t.after(() => resetOverpassMirrorHealth());
  const prior = process.env.OVERPASS_UPSTREAMS;
  t.after(() => { if (prior === undefined) delete process.env.OVERPASS_UPSTREAMS; else process.env.OVERPASS_UPSTREAMS = prior; });
  process.env.OVERPASS_UPSTREAMS = 'public';
  const handler = proxyHandler();
  const hosts = [];
  t.mock.method(globalThis, 'fetch', async (url) => {
    hosts.push(new URL(url).hostname);
    return hosts.length === 1
      ? new Response('<title>406</title>', { status: 406 })
      : new Response(DATA.body, { status: 200 });
  });
  const query = (name) => `data=${encodeURIComponent(`[out:json][timeout:12];node(around:10,30.27,-97.74)["name"="${name}"];out;`)}`;
  const first = await invoke(handler, query(randomUUID()));
  const second = await invoke(handler, query(randomUUID()));
  assert.equal(first.status, 200);
  assert.equal(second.status, 200);
  assert.deepEqual(hosts, ['overpass-api.de', 'overpass.kumi.systems', 'overpass.kumi.systems']);
});

test('a disk entry is not served after OVERPASS_UPSTREAMS is repointed', async (t) => {
  const prior = process.env.OVERPASS_UPSTREAMS;
  t.after(() => {
    if (prior === undefined) delete process.env.OVERPASS_UPSTREAMS;
    else process.env.OVERPASS_UPSTREAMS = prior;
  });
  const key = `overpass-upstream-switch-${randomUUID()}`;
  const directory = path.join(process.cwd(), '.gev-cache', 'overpass');
  const file = path.join(
    directory,
    `${createHash('sha1').update(key).digest('hex')}.json`,
  );
  await mkdir(directory, { recursive: true });
  try {
    // Written while one instance was configured...
    process.env.OVERPASS_UPSTREAMS = 'https://first.example/api/interpreter';
    const first = resolveOverpassUpstreamTag();
    await writeFile(
      file,
      JSON.stringify({ ...DATA, cachedAt: Date.now(), upstreams: first }),
    );
    assert.ok(await readOverpassDisk(key, 60000), 'its own entry is a hit');

    // ...is not an answer once the operator points at a different one, on the
    // stale path either: the key is the query alone, so it would otherwise hit.
    process.env.OVERPASS_UPSTREAMS = 'https://second.example/api/interpreter';
    assert.notEqual(resolveOverpassUpstreamTag(), first, 'tag follows the env');
    assert.equal(await readOverpassDisk(key, 60000), null, 'fresh read refused');
    assert.equal(
      await readOverpassDisk(key, Infinity),
      null,
      'stale read refused',
    );

    // With nothing configured there is no instance to contradict, and serving
    // last-good data is what the not-configured path exists for.
    delete process.env.OVERPASS_UPSTREAMS;
    assert.ok(await readOverpassDisk(key, Infinity), 'unconfigured still serves');
  } finally {
    await unlink(file);
  }
});
