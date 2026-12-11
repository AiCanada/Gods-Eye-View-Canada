import fs from 'node:fs';
import path from 'node:path';
import { areaOverlapsBox } from './area.js';
import {
  AUSTIN_COVERAGE_BOX,
  BRITISH_COLUMBIA_BOX,
  CALGARY_BOX,
  CALIFORNIA_BOX,
  CCTV_LIVE_PACK_RETRY_MS,
  CCTV_LIVE_PACK_TTL_MS,
  CCTV_LIVE_PACK_WAIT_MS,
  DEFAULT_AUSTIN_ROWS_URL,
  DEFAULT_CALGARY_ROWS_URL,
  DEFAULT_TALLINN_SOURCE_FILE,
  DEFAULT_TXDOT_DISTRICTS,
  DEFAULT_WARENDORF_SOURCE_FILE,
  DELAWARE_BOX,
  ESTONIA_BOX,
  FINLAND_BOX,
  GREATER_LONDON_BOX,
  HOUSTON_BOX,
  ICELAND_BOX,
  LITHUANIA_BOX,
  NORWAY_BOX,
  NYC_BOX,
  NSW_BOX,
  ONTARIO_BOX,
  TALLINN_BOX,
  TAIWAN_BOX,
  TEXAS_BOX,
  WARENDORF_BOX,
} from './constants.js';
import { readJsonFile, writeJsonFileAtomic } from './json-file.js';
import { withoutSchoolCameras } from './school-filter.js';
import {
  caltransDistricts,
  loadAustinSourcesFromOpenData,
  loadCaltransSourcesFromOpenData,
  loadTflSourcesFromOpenData,
  loadOntarioSourcesFromOpenData,
  loadFintrafficSourcesFromOpenData,
  loadDriveBcSourcesFromOpenData,
  loadTxdotSourcesFromOpenData,
  loadTallinnSourcesFromCatalog,
  loadTarkteeSourcesFromDatex,
  loadWarendorfSourcesFromCatalog,
  loadNswSourcesFromOpenData,
  loadCalgarySourcesFromOpenData,
  loadDelDOTSourcesFromOpenData,
  loadVegvesenSourcesFromOpenData,
  loadNycSourcesFromOpenData,
  loadHoustonSourcesFromOpenData,
  loadIcelandSourcesFromOpenData,
} from './sources.js';
import { loadLithuaniaSources } from './lithuania.js';
import { loadTaiwanSources } from './taiwan.js';

/** Env kill switch: unset or anything but "0" means enabled. */
const envEnabled = (env, name) => String(env[name] ?? '').trim() !== '0';
/** Opt-in: only "1" enables a pack whose feed needs an operator agreement. */
const envOptIn = (env, name) => String(env[name] ?? '').trim() === '1';

/** A curated pack file's identity (path, mtime and size), so an edit refetches. */
function packFileKey(file, sourceRoot) {
  const resolved = path.isAbsolute(file)
    ? file
    : path.resolve(sourceRoot || process.cwd(), file);
  try {
    const stat = fs.statSync(resolved);
    return `${resolved}:${stat.mtimeMs}:${stat.size}`;
  } catch {
    return `${resolved}:missing`;
  }
}

const LIVE_PACK_FORMAT = 'gev-cctv-live/1';

/**
 * The keyless open-data packs downloaded while the server runs. None has a
 * default size or cap: each returns every camera its feed lists. None
 * downloads at startup either: a pack loads only when a /sources area overlaps
 * its coverage box, its country is enabled, and (Caltrans, TxDOT) it is
 * configured. CCTV_<PACK>_ENABLED=0 turns a pack off (TfL, Ontario, Fintraffic,
 * DriveBC, TxDOT, Tallinn, Tarktee, Warendorf, NSW, Calgary, DelDOT,
 * Vegvesen, Iceland, Taiwan). NYC DOT stays off unless CCTV_NYC_ENABLED=1,
 * Houston TranStar unless CCTV_HOUSTON_ENABLED=1, and Lithuania unless
 * CCTV_LITHUANIA_ENABLED=1. `key` names what the download
 * depends on, so a changed setting refetches.
 */
export const CCTV_LIVE_PACKS = Object.freeze([
  {
    name: 'austin',
    country: 'US',
    box: AUSTIN_COVERAGE_BOX,
    enabled: () => true,
    key: (env) => String(env.CCTV_AUSTIN_ROWS_URL || DEFAULT_AUSTIN_ROWS_URL),
    load: loadAustinSourcesFromOpenData,
  },
  {
    name: 'caltrans',
    country: 'US',
    box: CALIFORNIA_BOX,
    enabled: (env) => caltransDistricts(env).length > 0,
    key: (env) => caltransDistricts(env).join(','),
    load: loadCaltransSourcesFromOpenData,
  },
  {
    name: 'tfl',
    country: 'GB',
    box: GREATER_LONDON_BOX,
    enabled: (env) => String(env.CCTV_TFL_ENABLED ?? '').trim() !== '0',
    key: () => 'jamcam',
    load: loadTflSourcesFromOpenData,
  },
  {
    name: 'ontario',
    country: 'CA',
    region: 'ON',
    box: ONTARIO_BOX,
    enabled: (env) => envEnabled(env, 'CCTV_ONTARIO_ENABLED'),
    // The 511on.ca list needs ONTARIO_511_API_KEY now: a key saved later
    // refetches at once. Only whether one is set, never its value.
    key: (env) =>
      String(env.ONTARIO_511_API_KEY ?? '').trim()
        ? 'ontario-511-key'
        : 'ontario-511',
    load: loadOntarioSourcesFromOpenData,
  },
  {
    name: 'fintraffic',
    country: 'FI',
    box: FINLAND_BOX,
    enabled: (env) => envEnabled(env, 'CCTV_FINTRAFFIC_ENABLED'),
    key: () => 'weathercam',
    load: loadFintrafficSourcesFromOpenData,
  },
  {
    name: 'drivebc',
    country: 'CA',
    region: 'BC',
    box: BRITISH_COLUMBIA_BOX,
    enabled: (env) => envEnabled(env, 'CCTV_DRIVEBC_ENABLED'),
    key: () => 'webcams',
    load: loadDriveBcSourcesFromOpenData,
  },
  {
    name: 'txdot',
    country: 'US',
    region: 'TX',
    box: TEXAS_BOX,
    enabled: (env) =>
      envEnabled(env, 'CCTV_TXDOT_ENABLED') &&
      String(env.CCTV_TXDOT_DISTRICTS ?? DEFAULT_TXDOT_DISTRICTS).trim() !== '',
    key: (env) =>
      String(env.CCTV_TXDOT_DISTRICTS ?? DEFAULT_TXDOT_DISTRICTS)
        .toUpperCase()
        .replace(/\s+/g, ''),
    load: loadTxdotSourcesFromOpenData,
  },
  {
    name: 'tallinn',
    country: 'EE',
    box: TALLINN_BOX,
    enabled: (env) => envEnabled(env, 'CCTV_TALLINN_ENABLED'),
    key: (env, sourceRoot) =>
      packFileKey(
        env.CCTV_TALLINN_SOURCES_FILE || DEFAULT_TALLINN_SOURCE_FILE,
        sourceRoot,
      ),
    load: loadTallinnSourcesFromCatalog,
  },
  {
    name: 'tarktee',
    country: 'EE',
    box: ESTONIA_BOX,
    enabled: (env) => envEnabled(env, 'CCTV_TARKTEE_ENABLED'),
    key: () => 'datex',
    load: loadTarkteeSourcesFromDatex,
  },
  {
    name: 'warendorf',
    country: 'DE',
    box: WARENDORF_BOX,
    enabled: (env) => envEnabled(env, 'CCTV_WARENDORF_ENABLED'),
    key: (env, sourceRoot) =>
      packFileKey(
        env.CCTV_WARENDORF_SOURCES_FILE || DEFAULT_WARENDORF_SOURCE_FILE,
        sourceRoot,
      ),
    load: loadWarendorfSourcesFromCatalog,
  },
  {
    name: 'nsw',
    country: 'AU',
    box: NSW_BOX,
    enabled: (env) => envEnabled(env, 'CCTV_NSW_ENABLED'),
    key: () => 'traffic-cam',
    load: loadNswSourcesFromOpenData,
  },
  {
    name: 'calgary',
    country: 'CA',
    region: 'AB',
    box: CALGARY_BOX,
    enabled: (env) => envEnabled(env, 'CCTV_CALGARY_ENABLED'),
    key: (env) => String(env.CCTV_CALGARY_ROWS_URL || DEFAULT_CALGARY_ROWS_URL),
    load: loadCalgarySourcesFromOpenData,
  },
  {
    name: 'deldot',
    country: 'US',
    region: 'DE',
    box: DELAWARE_BOX,
    enabled: (env) => envEnabled(env, 'CCTV_DELDOT_ENABLED'),
    key: () => 'videocamera',
    load: loadDelDOTSourcesFromOpenData,
  },
  {
    name: 'vegvesen',
    country: 'NO',
    box: NORWAY_BOX,
    enabled: (env) => envEnabled(env, 'CCTV_VEGVESEN_ENABLED'),
    key: (env) => String(env.CCTV_VEGVESEN_URL || 'cctv-simple'),
    load: loadVegvesenSourcesFromOpenData,
  },
  {
    // NYC DOT requires a data-sharing agreement, so the pack is off unless
    // the operator opts in (see DATA_SOURCES.md).
    name: 'nyc',
    country: 'US',
    region: 'NY',
    box: NYC_BOX,
    enabled: (env) => envOptIn(env, 'CCTV_NYC_ENABLED'),
    key: (env) => String(env.CCTV_NYC_CAMERAS_URL || 'nyctmc'),
    load: loadNycSourcesFromOpenData,
  },
  {
    // TranStar's Content Usage terms need TxDOT's written permission to copy,
    // distribute or frame its images, so the pack is off unless the operator
    // holds that permission and opts in (see DATA_SOURCES.md). A camera the
    // US pack file already holds is the same still and is served once.
    name: 'houston',
    country: 'US',
    region: 'TX',
    box: HOUSTON_BOX,
    enabled: (env) => envOptIn(env, 'CCTV_HOUSTON_ENABLED'),
    key: (env) => String(env.CCTV_HOUSTON_CAMERAS_URL || 'cctv-snapshots'),
    load: loadHoustonSourcesFromOpenData,
  },
  {
    // Opt-in until the Via Lietuva open-data terms are confirmed to cover the
    // camera photos (see DATA_SOURCES.md). The bundled international pack
    // lists the same cameras under an address that now answers 400; a live
    // camera of the same name within 1 km takes its place
    // (catalog.js markLiveNameDuplicates).
    name: 'lithuania',
    country: 'LT',
    box: LITHUANIA_BOX,
    enabled: (env) => envOptIn(env, 'CCTV_LITHUANIA_ENABLED'),
    key: () => 'eismoinfo',
    load: loadLithuaniaSources,
  },
  {
    // Vegagerðin's views at the addresses the bundled packs already use: a
    // view both list is one camera; the live list adds the views since.
    name: 'iceland',
    country: 'IS',
    box: ICELAND_BOX,
    enabled: (env) => envEnabled(env, 'CCTV_ICELAND_ENABLED'),
    key: () => 'vefmyndavelar2014_1',
    load: loadIcelandSourcesFromOpenData,
  },
  {
    // The Freeway and Highway Bureau tables, at the stream addresses the
    // bundled international pack uses: a camera both list is one camera.
    name: 'taiwan',
    country: 'TW',
    box: TAIWAN_BOX,
    enabled: (env) => envEnabled(env, 'CCTV_TAIWAN_ENABLED'),
    key: (env) => String(env.CCTV_TAIWAN_URL || 'motc20'),
    load: loadTaiwanSources,
  },
]);

/**
 * A live pack's cameras tagged with the pack they came from, and with the
 * pack's country and province/state where the feed itself names none.
 */
function tagPackSources(pack, sources) {
  return sources.map((source) => ({
    ...source,
    pack: pack.name,
    country: source.country || pack.country,
    ...(pack.region && !source.region ? { region: pack.region } : {}),
  }));
}

/**
 * Area-triggered live packs with a memory and disk cache (`cctv-<name>.json`
 * under `cacheDir`, written atomically) that stays fresh for `ttlMs`.
 * Concurrent triggers share one download; a failed or empty download is not
 * retried for `retryMs`. A partial download (a loader marks its list
 * `partial`, e.g. a Caltrans district that failed) is served from memory only
 * and retried after `retryMs`, never saved as the day's list. Past its day a
 * list keeps being served until an area asks for it again and the refresh
 * lands.
 */
export function createCctvLivePacks({
  cacheDir = '',
  sourceRoot = process.cwd(),
  env,
  fetchImpl,
  now = Date.now,
  packs = CCTV_LIVE_PACKS,
  ttlMs = CCTV_LIVE_PACK_TTL_MS,
  retryMs = CCTV_LIVE_PACK_RETRY_MS,
  waitMs = CCTV_LIVE_PACK_WAIT_MS,
} = {}) {
  const envNow = () => env || process.env;
  /** @type {Map<string, {key: string, at: number, sources: Array<object>|null, partial: boolean, loading: Promise<void>|null, failedKey: string, failedAt: number, diskKey: string|null}>} */
  const states = new Map();
  let warmed = null;

  const stateOf = (pack) => {
    let state = states.get(pack.name);
    if (!state) {
      state = {
        key: '',
        at: 0,
        sources: null,
        partial: false,
        loading: null,
        failedKey: '',
        failedAt: -Infinity,
        diskKey: null,
      };
      states.set(pack.name, state);
    }
    return state;
  };
  const cacheFile = (pack) =>
    cacheDir ? path.join(cacheDir, `cctv-${pack.name}.json`) : '';
  const turnedOn = (pack, countries) =>
    (countries === null || countries.has(pack.country)) &&
    pack.enabled(envNow());
  const isFresh = (state, key) =>
    Boolean(state.sources) &&
    !state.partial &&
    state.key === key &&
    now() - state.at < ttlMs;
  const hasData = (pack) => {
    const state = states.get(pack.name);
    return (
      Boolean(state?.sources) && state.key === pack.key(envNow(), sourceRoot)
    );
  };

  /** Adopt the disk copy when it is for this key and newer than memory. */
  async function readDisk(pack, key) {
    const file = cacheFile(pack);
    if (!file) return false;
    const saved = await readJsonFile(file);
    if (
      saved?.format !== LIVE_PACK_FORMAT ||
      saved.pack !== pack.name ||
      saved.key !== key ||
      !Number.isFinite(saved.at) ||
      !Array.isArray(saved.sources) ||
      !saved.sources.length
    )
      return false;
    const state = stateOf(pack);
    if (state.sources && state.key === key && state.at >= saved.at)
      return false;
    // A copy saved before the school filter existed is cleaned on the way in.
    const { kept } = withoutSchoolCameras(saved.sources);
    if (!kept.length) return false;
    Object.assign(state, {
      key,
      at: saved.at,
      sources: tagPackSources(pack, kept),
      partial: false,
    });
    return true;
  }

  async function download(pack, key) {
    const state = stateOf(pack);
    if (state.diskKey !== key) {
      state.diskKey = key;
      await readDisk(pack, key);
      if (isFresh(state, key)) return;
    }
    const loaded = await pack.load({ fetchImpl, env: envNow(), sourceRoot });
    const partial = Boolean(loaded?.partial);
    // School cameras never reach memory, the disk copy or a response.
    const { kept, removed } = withoutSchoolCameras(loaded);
    const sources = tagPackSources(pack, kept);
    if (removed) {
      console.log(
        `[CCTV] ${pack.name} live pack: left out ${removed} school camera${removed === 1 ? '' : 's'}`,
      );
    }
    if (sources.length) {
      const at = now();
      Object.assign(state, { key, at, sources, partial });
      if (partial) {
        // Part of the feed failed: serve what arrived, retry after retryMs,
        // and never save it (a restart would adopt it as the day's list).
        state.failedKey = key;
        state.failedAt = at;
        console.warn(
          `[CCTV] ${pack.name} live pack is incomplete; serving ${sources.length} camera${sources.length === 1 ? '' : 's'} and retrying in ${Math.round(retryMs / 1000)} s`,
        );
        return;
      }
      const file = cacheFile(pack);
      if (file) {
        await writeJsonFileAtomic(file, {
          format: LIVE_PACK_FORMAT,
          pack: pack.name,
          key,
          at,
          sources,
        });
      }
      return;
    }
    state.failedKey = key;
    state.failedAt = now();
  }

  /** Start (or join) a pack's refresh; null when nothing needs to run. */
  function ensure(pack) {
    const state = stateOf(pack);
    const key = pack.key(envNow(), sourceRoot);
    if (isFresh(state, key)) return null;
    if (state.loading) return state.loading;
    if (state.failedKey === key && now() - state.failedAt < retryMs)
      return null;
    const loading = download(pack, key)
      .catch((error) => {
        state.failedKey = key;
        state.failedAt = now();
        console.warn(
          `[CCTV] ${pack.name} live pack failed:`,
          error?.message || error,
        );
      })
      .finally(() => {
        if (state.loading === loading) state.loading = null;
      });
    state.loading = loading;
    return loading;
  }

  /**
   * Load the packs a selected area needs. Waits up to `waitMs` for them; a
   * pack still downloading with nothing to show yet is listed in `pending`.
   *
   * @param {{lat: number, lon: number, radiusKm: number}} area
   * @param {Set<string>|null} countries - Enabled countries (null: all).
   * @returns {Promise<{pending: string[]}>}
   */
  async function ensureArea(area, countries) {
    const loads = [];
    for (const pack of packs) {
      if (!turnedOn(pack, countries) || !areaOverlapsBox(area, pack.box))
        continue;
      const loading = ensure(pack);
      if (loading) loads.push({ pack, loading, done: false });
    }
    if (!loads.length) return { pending: [] };
    for (const entry of loads) {
      entry.loading.then(() => {
        entry.done = true;
      });
    }
    let timer = null;
    await Promise.race([
      Promise.all(loads.map((entry) => entry.loading)),
      new Promise((resolve) => {
        timer = setTimeout(resolve, waitMs);
      }),
    ]);
    clearTimeout(timer);
    return {
      pending: loads
        .filter((entry) => !entry.done && !hasData(entry.pack))
        .map((entry) => entry.pack.name),
    };
  }

  /**
   * Cameras of every turned-on pack that holds a list for its current key,
   * plus a signature that changes whenever that set changes.
   *
   * @param {Set<string>|null} countries
   */
  function sources(countries) {
    const out = [];
    for (const pack of packs) {
      if (!turnedOn(pack, countries) || !hasData(pack)) continue;
      for (const source of states.get(pack.name).sources) out.push(source);
    }
    return { sources: out, signature: signature(countries) };
  }

  /** @param {Set<string>|null} countries */
  function signature(countries) {
    const parts = [];
    for (const pack of packs) {
      if (!turnedOn(pack, countries) || !hasData(pack)) continue;
      const state = states.get(pack.name);
      parts.push(`${pack.name}@${state.at}@${state.key}`);
    }
    return parts.join('|');
  }

  /**
   * Adopt lists already saved on disk, once, without any download: a frame or
   * lookup request for a live-pack camera right after a restart still finds
   * it. Resolves true when something was adopted.
   *
   * @param {Set<string>|null} countries
   */
  function warmFromDisk(countries) {
    if (!warmed) {
      warmed = (async () => {
        let adopted = false;
        for (const pack of packs) {
          if (!turnedOn(pack, countries) || hasData(pack)) continue;
          if (await readDisk(pack, pack.key(envNow(), sourceRoot)))
            adopted = true;
        }
        return adopted;
      })();
    }
    return warmed;
  }

  /** Pack names with a download in progress. */
  function loading() {
    return packs
      .filter((pack) => states.get(pack.name)?.loading)
      .map((pack) => pack.name);
  }

  return { ensureArea, sources, signature, warmFromDisk, loading };
}
