import path from 'node:path';

import { openAqProxy } from './openAq.js';
import { airQualityFieldProxy } from './airQualityField.js';
import { openSkyProxy } from './aircraft/opensky.js';
import {
  amateurSatellitesProxy,
  celestrakProxy,
  rocketLaunchesProxy,
} from './space.js';
import { issTelemetryProxy } from './space/issTelemetry.js';
import { tomtomProxy } from './traffic.js';
import { firmsProxy } from './firms.js';
import { firePerimetersProxy } from './firePerimeters.js';
import { terrainHeightsProxy } from './terrain.js';
import { adsbdbProxy } from './aircraft/enrichment.js';
import { overpassProxy } from './overpass.js';
import { roadsTilesProxy } from './roads-tiles.js';
import { militaryInstallationsProxy } from './military-installations.js';
import { regionalBriefProxy } from './regional/briefing.js';
import { geocodeProxy, NOMINATIM_CACHE_DIR } from './regional/place.js';
import { weatherEffectsProxy } from './regional/weather-effects.js';
import { weatherProxy } from './weather.js';
import { windProxy } from './wind.js';
import { cycloneProxy } from './cyclones.js';
import { airQualityModelProxy } from './regional/air-quality-model.js';
import { cctvProxy } from './cctv.js';
import { defaultSourceRoot } from './common/source-root.js';
import { radioBrowserProxy } from './radio.js';
import { gbfsProxy } from './gbfs.js';
import { localReceiversProxy } from './local-receivers.js';
import { transitProxy } from './transit.js';
import { railProxy } from './rail.js';
import { adsbLolProxy } from './aircraft/adsb-lol.js';
import { aisLiveProxy } from './vessels/ais-live.js';
import { trackBackfillProxies } from './aircraft/tracks.js';
import { openAiRealtimeProxy } from './openai.js';
import { llmAskProxy } from './llm.js';
import { seaSurfaceTemperatureProxy } from './sst.js';
import { geminiLiveProxy } from './gemini.js';
import { googlePlacesContextProxy } from './places.js';
import { mapillaryProxy } from './mapillary.js';
import { keySetupEndpoint } from '../standalone/key-setup.js';
import { privateCamerasProxy } from './private-cameras.js';
import { deviceFeedsProxy } from './device-feeds.js';
import { noteOutboundEnvSaved, ultraHelpProxy } from './ultra-help.js';
import { bindLocalIntegrityRoot } from '../shared/localIntegrity.mjs';
import { locationSwitchReleaseEndpoint } from './location-switch.js';
import { socialAccountsProxy } from './socialAccounts.js';
import { roadCctvKeysProxy } from './roadCctvKeys.js';
import { socialSwarmProxy } from './socialSwarm.js';
import { grokBotDesktopProxy } from './grokBotDesktop.js';
import { openaiDotsDesktopProxy } from './openaiDotsDesktop.js';
import { outbreakProxy } from './outbreak.js';
import { aiWorldProvider } from './aiWorld.js';
import { llmTrainingProvider } from './llmTraining.js';
import { tensorflowProvider } from './tensorflow.js';
import { mlflowProvider } from './mlflow.js';
import { distillProvider } from './distill.js';
import { abundanceProvider } from './abundance.js';
import { createAbundanceStore } from '../shared/abundanceData.mjs';
import { gnssIntegrityProxy } from './gnssIntegrity.js';
import { ghostMapsProxy } from './ghostMaps.js';
import { shipwrecksProxy } from './shipwrecks.js';
import { droneAirspaceProxy } from './droneAirspace.js';
import { newsProxy } from './news.js';
import { inaturalistProxy } from './inaturalist/observations.js';
import { acartiaProxy } from './acartia.js';
import { libraryProxy } from './library.js';
import { layerCountsEndpoint } from './common/layerCounts.js';

/**
 * Construct the local provider plugins in their established order.
 * `realtime` configures the OpenAI voice session token endpoint; `gemini`
 * explicitly opts into Gemini Live. `sourceRoot` is the
 * checkout whose config and data folders the rooted providers use: this one
 * by default, a temp folder for a test, so no test reads or writes this
 * machine's recordings, caches or private config.
 * `nominatimStorageDir` binds an owned absolute directory before construction;
 * omitted, the geocoder keeps its durable cache and policy state under
 * `sourceRoot` (`NOMINATIM_CACHE_DIR` for this checkout).
 * `layerCountWarmup: false` keeps `/api/layer-counts` to cached data only.
 */
function localProviderPlugins({
  realtime,
  gemini,
  sourceRoot = defaultSourceRoot,
  nominatimStorageDir = sourceRoot === defaultSourceRoot
    ? NOMINATIM_CACHE_DIR
    : path.join(sourceRoot, '.gev-cache', 'nominatim'),
  layerCountWarmup = true,
} = {}) {
  // Provider checks apply only after this checkout is bound. A unit test
  // that never binds still uses the keys it set.
  bindLocalIntegrityRoot(sourceRoot);
  const mlflow = mlflowProvider({ root: sourceRoot });
  // The GLOBAL ABUNDANCE MAP's figures, shared with the AI World tab's
  // GLOBAL ABUNDANCE row (owner request 2026-10-23). Nothing is fetched
  // until the tab asks.
  const abundance = createAbundanceStore({
    root: sourceRoot,
    log: (line) => console.log(`[abundance] ${line}`),
  });
  const countReaders = {};
  function withCount(layerId, provider) {
    const { readLayerCount: read, warmLayerCount: warm } = provider.api;
    countReaders[layerId] = { read, warm: layerCountWarmup ? warm : undefined };
    return provider;
  }
  return [
    withCount('flights', openSkyProxy()),
    withCount('satellites', celestrakProxy()),
    amateurSatellitesProxy(),
    issTelemetryProxy(),
    tomtomProxy(),
    withCount('local-firms', firmsProxy()),
    firePerimetersProxy(),
    rocketLaunchesProxy(),
    terrainHeightsProxy(),
    adsbdbProxy(),
    overpassProxy(),
    // Street traffic road geometry (OpenFreeMap vector tiles, disk-cached).
    roadsTilesProxy(),
    militaryInstallationsProxy(),
    regionalBriefProxy(),
    geocodeProxy({ storageDir: nominatimStorageDir }),
    weatherEffectsProxy(),
    weatherProxy(),
    windProxy(),
    cycloneProxy(),
    openAqProxy(),
    airQualityFieldProxy(),
    airQualityModelProxy(),
    withCount('cctv', cctvProxy({ sourceRoot })),
    // Home and business security cameras: separate from the public CCTV proxy.
    privateCamerasProxy({ sourceRoot }),
    // The owner's own drones, robots, marine drones and GPS trackers.
    deviceFeedsProxy({ sourceRoot }),
    ultraHelpProxy({ sourceRoot }),
    radioBrowserProxy(),
    gbfsProxy(),
    localReceiversProxy(),
    transitProxy(),
    railProxy(),
    adsbLolProxy(),
    withCount('ais-live-vessels', aisLiveProxy()),
    trackBackfillProxies(),
    openAiRealtimeProxy({ realtime }),
    ...(gemini ? [geminiLiveProxy({ realtime: gemini })] : []),
    llmAskProxy(),
    seaSurfaceTemperatureProxy(),
    googlePlacesContextProxy(),
    // Releases the area-keyed memory caches above when the user changes place.
    locationSwitchReleaseEndpoint(),
    // The operator's own social logins. The password stays in the encrypted store.
    socialAccountsProxy({ sourceRoot }),
    // POWER UP → ROAD511: any number of generic road CCTV API keys.
    roadCctvKeysProxy({ sourceRoot }),
    // Social Media Analysis bot swarms: one paid search request per bot, on a press.
    socialSwarmProxy(),
    // Opens the Grok Bot desktop app for OPEN GROK BOT and the no-key swarm.
    grokBotDesktopProxy(),
    // Opens ChatGPT for OPEN CHATGPT and the no-key OPENAI DOT SWARM.
    openaiDotsDesktopProxy(),
    // OUTBREAK LOCATIONS & PREDICTED SPREAD: airports, flight history,
    // rail and water near an outbreak, and the global media search; every
    // rail line on the globe, found once in the background (2026-10-12).
    outbreakProxy({ railWorld: true }),
    // Street Level imagery (upstream): Mapillary tiles, cached.
    mapillaryProxy(),
    // GNSS integrity (upstream #1108): GET /api/gnss-integrity.
    gnssIntegrityProxy(),
    // Data Library (upstream): its one server route (src/library/proxy.js).
    libraryProxy(),
    // S2 GhostMaps (upstream #1297): the public GhostMaps KMZ catalog and files.
    ghostMapsProxy(),
    // Shipwrecks (upstream).
    shipwrecksProxy(),
    // Prohibited and restricted airspace for drones (upstream #1086).
    droneAirspaceProxy(),
    // News layer (upstream): /api/news/*, Conflicts and Local headlines.
    newsProxy(),
    // Wildlife Sightings (upstream #1591): iNaturalist observations and the
    // Acartia Salish Sea marine mammal sightings.
    inaturalistProxy(),
    acartiaProxy(),
    // The AI World tab's MLFLOW sections (owner request 2026-10-17): first,
    // so the jobs of the three providers after it are tracked from the start.
    mlflow,
    // ARTIFICIAL INTELLIGENCE WORLD TRAINING SIM (owner request 2026-10-13):
    // records every ticked feed, generates sim episodes, trains and predicts.
    aiWorldProvider({ root: sourceRoot, tracker: mlflow.tracker, abundance }),
    // CUSTOM LLM TRAINING (owner request 2026-10-16): the POWER UP section's
    // dataset build and LoRA training on a base model already on this PC.
    llmTrainingProvider({ root: sourceRoot, tracker: mlflow.tracker }),
    // The AI World tab's TENSORFLOW sections (owner request 2026-10-17):
    // Keras training, TensorBoard, TFRecord/SavedModel/TFLite export and
    // post-training, on the GPU through WSL2 when it is set up.
    tensorflowProvider({ root: sourceRoot, tracker: mlflow.tracker }),
    // AI DISTILLATION (owner request 2026-10-19): teacher LLMs and bots
    // answer, review and correct, one question at a time, for ground truths.
    distillProvider({ root: sourceRoot }),
    // GLOBAL ABUNDANCE MAP (owner request 2026-10-22): the World Bank, Our
    // World in Data and OECD figures behind the abundance score, cached.
    abundanceProvider({ root: sourceRoot, store: abundance }),
    layerCountsEndpoint(countReaders),
    keySetupEndpoint({ sourceRoot, onEnvSaved: noteOutboundEnvSaved }),
  ];
}

export { localProviderPlugins };

export { CCTV_LOAD_CAP_HARD_LIMIT } from './cctv/constants.js';
export { enabledCctvCountries } from './cctv/catalog.js';
export { normalizeSourceItem } from './cctv/normalize.js';
export {
  frameFailureBackoffMs,
  frameHostAllowed,
  resolveFrameUrl,
} from './cctv/frame-resolver.js';
export {
  admitLlmAskRequest,
  buildLlmAskCall,
  llmAnswerFromUpstream,
  llmAnswerTokens,
  llmAskTimeoutMs,
  llmMaxTokens,
  llmModelSampling,
  llmProviderRoster,
  llmProviderSettings,
  parseLlmAskRequest,
  resolveLlmProvider,
} from './llm/ask.js';
