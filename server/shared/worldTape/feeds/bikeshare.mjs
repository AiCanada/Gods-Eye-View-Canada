/**
 * World tape feed: station availability for every registered GBFS system
 * (services.bikeshare → /api/gbfs, the proxy's host allowlist and size
 * limits). A snapshot every 5 minutes (the layer polls every minute);
 * station positions are reread hourly.
 *
 * The tape shares /api/gbfs with the page's own bike-share layer, and the
 * proxy allows 120 requests a minute per client (upstream #690). The
 * registry has 61 systems since the 2026-12-11 merge, so a poll that also
 * rereads positions makes about 122 requests: the tape keeps itself to half
 * the proxy's rate and leaves the rest to the page.
 */
import {
  parseStationInformation,
  parseStationStatus,
} from '../../../../src/sources/gbfsStations.js';
import { HOUR, MINUTE, round } from './_util.mjs';

/** Requests the tape sends to /api/gbfs in any one minute, at most. */
export const TAPE_GBFS_PER_MINUTE = 60;

const GLOBAL_TIMERS = { setTimeout, clearTimeout };

/** Wait `ms` on the poll's timers; a pause, a stop or an untick ends it. */
function wait(ms, timers, signal) {
  return new Promise((resolve, reject) => {
    const stop = () => reject(signal.reason ?? new Error('aborted'));
    if (signal?.aborted) {
      stop();
      return;
    }
    const onAbort = () => {
      timers.clearTimeout(timer);
      stop();
    };
    const timer = timers.setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

/**
 * Wait until one more request fits this minute's share, on the poll's own
 * clock and timers: the recorder's wall clock in the app, a test's own clock
 * in a test. A clock that has not moved across a wait (a test's fixed one)
 * is read as having moved by the wait, so the share is still kept and the
 * tape never stalls on it.
 */
async function pace(state, { now, timers, signal }) {
  const sent = (state.sent ??= []);
  for (;;) {
    const t = Math.max(now(), state.waitedUntil ?? -Infinity);
    while (sent.length && t - sent[0] >= MINUTE) sent.shift();
    if (sent.length < TAPE_GBFS_PER_MINUTE) {
      sent.push(t);
      return;
    }
    const ms = MINUTE - (t - sent[0]) + 5;
    await wait(ms, timers, signal);
    state.waitedUntil = t + ms;
  }
}

export default {
  id: 'bikeshare',
  label: 'Bike-share stations (GBFS)',
  layers: ['bikeshare'],
  kind: 'feed',
  class: 'open',
  licence:
    'GBFS feeds per operator (Lyft, BCycle and others; attribution to each operator and its license_url)',
  cadenceMs: 5 * MINUTE,
  phase: 1,
  // 50 MB a day for the 19 systems before the merge, scaled to 52.
  bytesPerDay: 140e6,
  async poll({ services, state, now, timers = GLOBAL_TIMERS, signal }) {
    const { systems, getStations } = services.bikeshare;
    state.info ??= new Map(); // system id → { at, stations }
    const clock = { now, timers, signal };
    const t = now();
    const records = [];
    let answered = 0;
    let failure = null;
    for (const system of systems || []) {
      try {
        let info = state.info.get(system.id);
        if (!info || t - info.at > HOUR) {
          await pace(state, clock);
          info = {
            at: t,
            stations: parseStationInformation(
              await getStations(system.stationInformationUrl, { signal }),
            ),
          };
          state.info.set(system.id, info);
        }
        await pace(state, clock);
        const status = parseStationStatus(
          await getStations(system.stationStatusUrl, { signal }),
        );
        answered += 1;
        for (const [stationId, live] of status) {
          const station = info.stations.get(stationId);
          if (!station) continue;
          records.push({
            system: system.id,
            station: stationId,
            lat: round(station.lat, 6),
            lon: round(station.lon, 6),
            bikes: live.bikesAvailable,
            docks: live.docksAvailable,
            capacity: station.capacity,
            renting: live.isRenting,
            returning: live.isReturning,
            reported: Number.isFinite(live.lastReported)
              ? live.lastReported * 1000
              : null,
          });
        }
      } catch (error) {
        // A poll cut short ends here: the systems left are not asked, and
        // none of them spends the share the next poll will need.
        if (signal?.aborted) throw error;
        failure ??= error;
      }
    }
    if (!answered && failure) throw failure;
    return { records };
  },
};
