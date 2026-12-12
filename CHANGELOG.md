# Changelog

- CI's Node jobs finish again. The world tape's bike-share feed kept to its
  share of /api/gbfs (60 requests a minute) by the wall clock, so its adapter
  test sat through two real minutes once the registry passed 60 systems at
  the 2026-12-11 merge; the feed now waits on its poll's own clock and timers
  (the recorder's, the wall clock in the app), the tests check the share on
  their own time at once, and a poll stopped while it waits ends then and
  asks nothing more. The Node jobs get 30 minutes, as the Street Level gate
  has: their unit tests take 13 to 16 minutes on GitHub's runner, and a
  slower one cut both short at 20 after the sync with upstream on 2026-12-12.
- The right column is tidy again after the upstream merges. Context starts
  folded, as it did before (upstream now opens it at launch, which in this
  column lifted every folded box over the STORIES button and the readouts); a
  folded Data Layers or Tools box shows only its header strip (upstream's
  Smart layers row and Tools sections spilled out of it); a folded Context
  shows its name (its search and expand buttons wait for the open panel);
  and upstream's switch that slides the panels over its icon rail to the
  screen edge goes with the rail, which this fork keeps off (a choice stored
  earlier pushed Visual and Context 48 px out of line, over their
  neighbours). With a box open, the column rises only to just under the
  STORIES button, the style and the clock, and the open box floats over the
  HUD below them. The camera CCTV opens on at launch is the layer's own, not
  a pick, so it leaves Context as it is. A camera, flight or photo picked on
  the map unfolds Context, or brings it in front of a box over it, as
  upstream's icon rail did, and a box brought into view comes to the front.
- The Omnibar offers the dock's old LOCATION pills again: with the field
  empty, a LOCATION strip leads with the pinned Rapid Falls landmark, LAST and
  2ND LAST, and the saved home and business security sites, each flying where
  its pill did; the arrow keys walk it and the strip below as one row. CCTV
  opens on Saint John's Danger Zone camera at launch again: the launch hands
  its landmark to the layer, and the first camera area to land selects the
  camera with a still nearest it rather than the one nearest the view (since
  True up 467 the eye stands about 3 km back from the landmark, where the
  Coast Guard's Saint John Range camera is nearer), unless a camera was picked
  or deselected, NEAREST pressed or another place selected first.
- Upstream merge of 2,017 commits (upstream's 0.4.0 "Ask the Globe, Ride a
  Satellite, Tell a Story" and the fixes after it: the CCTV, Street Level,
  Radio, Weather, News and Recent Imagery panels folded into Context, with
  Camera settings, a docked camera or photo view and the Radio fold; a TOOLS
  box with Vectors, Imagery and Workflows, runs a place can repeat, satellite
  and imaging passes; smart layers that follow the zoom and layer
  suggestions by known coverage; KEYHOLE and CINEMATIC entry, North lock
  (Shift+N) and P to copy the point under the mouse; voice time travel,
  flight filters, workflows and spotlights, tool calls run in order and
  places flown to by name; glow-dot cameras with Atlas stems; detection
  density and HUD styles; scenes saved to Stories; many speed-ups). Fork
  fits: the fork's CCTV (cameras by area, the 1,000 nearest within 50 km;
  video only after a click on the camera or with its card or dock open;
  still-only AUTO HOP; private cameras; traffic drawn on the camera picture)
  runs inside Context's camera tools, with the area chip in Camera settings;
  Data Layers, TOOLS, Scenes and SST stay on the right rail, and every open
  box stays open. The retired CCTV, Street Level and Radio panels took the
  fork's movable windows for them and the rail's Radio launcher with them.
  Upstream's Lithuania, Taiwan and Iceland camera lists are now live packs
  too, downloaded only for a selected area there and never capped: a camera
  the bundled lists already hold is served once (Lithuania's working live
  copy replaces the bundled one, whose address answers 400), and Lithuania
  stays off until CCTV_LITHUANIA_ENABLED=1 while its photo licence is
  unconfirmed. Fixed in the merge: overlay cards had lost upstream's morph
  and fade fields; a quiet voice reply sent a screenshot; the Context panel
  tests ran out of memory (Vue's dev reload kept every finished test's
  view). fr-CA, iu and egy gained the merge's 798 strings (machine drafts,
  like the rest of those catalogs) and lost 228 retired ones.
- Upstream merge of 467 commits (air quality worldwide from OpenAQ rated on a
  computed US AQI with EEA pollutant bands, a tile card and a timeline
  #1921 #1954; nearby items and suggested layers in Context #1908; a click on
  a cable or landing point names it in a card #1959 #1972 #1977; a Frame rate
  setting in the Display panel #1939; translation catalogs loaded only for
  the language in use #1966; the logo opening that turns into the globe
  #1909 #1941; far aircraft drawn as shaded sprites from the camera's angle
  #1903; every vessel bracketed #1943 and a click that selects and centres a
  moving thing once #1938; a camera's frame time #1956 and its registered
  photo on live camera cards; Cmd/Ctrl+K search #1937 and an optional entity
  lookup #1944; Fire Perimeters by age and redrawn only where they changed
  #1922; the wind decoded in a worker #1717, the AIS store pruned on a timer
  #1712 and other speed-ups; one layer panel interface #1964; only Google's
  attribution on the map, every other credit in Data attribution #1970; and
  the dock's Location and Visual Presets trays retired #1934). Fork fits:
  the Omnibar's city and landmark chips, Q-W-E-R-T, the location switch
  after a place lookup and the globe reset work again (True up 602 had left
  the location lookup's subscription and the controls' hookup inside the
  saved-site pill's click handler, so none of them was connected). The
  standalone page now starts at the launch city, Saint John, and upstream's
  opening closes in on it from the planet; the title's logo goes back to the
  planet over the visitor's country. The retired tray took the pinned Rapid
  Falls pill, LAST / 2ND LAST and the saved home and business site pills
  with it (all hidden since the last merge); their records stay in the
  location navigation (`setPrivateSiteLocations`, `flyToPrivateSite`,
  `locationShortcuts`) and the tray's corner grips are gone. Upstream's
  chunked catalogs replace the fork's own on-demand loading: Quebec French,
  Inuktitut and Ancient Egyptian load the same way, with the two-second
  English hover help kept, and the 176 new strings are in all three (Spanish
  keeps the four strings fork code still shows). The humidity and
  precipitation overlays run on upstream's decode worker and per-cycle wind
  cache, the analysis still borrowing the cycle's f006 mean rate. The AIS
  store takes upstream's timed prune and eviction (a ship silent for 30
  minutes comes back without its old name until its next static report) and
  keeps one copy per process and the health endpoint's sizes. The registered
  photo on live camera cards is served by the fork's own frame route (404
  without a photo, 503 when it cannot be fetched, no stand-in and no change
  to the camera's health), `/sources` stays area-only, and the camera
  catalogue reports its size to upstream's layer counts. The layer Finder
  binds to Data Layers on the right rail, the Cockpit's pitch ladder follows
  the fork's left stack, and `.env` edits now apply on the dev server's
  in-process restart. The AI World tape reads Fire Perimeters' new snapshot
  (fires and their pieces), YOUR DEVICES keeps upstream's layer panel
  interface, and the Sea Surface Temperature box and the Saint John fly-in
  no longer assume a Cesium viewer behind every scene. Air quality: upstream
  retired ECCC's AQHI, so the layer now needs a free OpenAQ key (Provider
  Settings).

- Global Abundance Map: a Monte Carlo forecast of every place's abundance 0
  to 100 years ahead (owner request 2026-11-07, "create monte Carlo
  simulator for future abundance (0-100 years), use fine grain detail and
  display on map", then "try for more advanced future abundance
  predictions"). YEARS AHEAD slides the map a year at a time to 2126 and
  PLAY walks it. Every figure walks forward from its own history: the server
  now fetches thirty years from the World Bank and Our World in Data and
  fifteen from the OECD, and sends each figure's trend (the latest steps
  weighing most), swing, steps and mean (a figure handed down carries its
  source's). Each walk is pulled toward a moving frontier, the best places'
  figures: money in today's dollars toward a frontier growing 1.5 % a year,
  deaths, crime, dirty air and prison rates toward the best figures above a
  floor, shares, life span, happiness and forest toward the best below a
  ceiling, inflation, unemployment and prices back to their usual level,
  with what a place did beyond that fading over decades and a short history
  shrunk toward the level's typical one. A year's swing is a world shock, a
  country shock, a place shock and the figure's own, each indicator loading
  on them its own way, so a place's GDP and income rise together, its
  unemployment against them, and a province's cities with their province;
  crises are regimes, world or local, a year or two of cuts and three years
  of partial recovery, their expected cut given back as drift. Four
  scenarios (BASELINE, OPTIMISTIC, PESSIMISTIC, VOLATILE) set the frontier's
  growth and the crises; two scales measure a future score AGAINST TODAY
  (100 is the best any place has today, so the map can turn greener) or
  AMONG THE OTHERS in that year (who is ahead, every place weighed by its
  population: the World Bank's for countries, shared out to states and
  provinces by their populated places' people, Natural Earth's for cities),
  and a line under the controls reads the world by population (`ALL PLACES
  BY POPULATION · ABUNDANCE 48 OF 100 TODAY → 55 IN 2051 · 49 TO 61 IN 8 OF
  10 RUNS · IN ABUNDANT PLACES 12 % → 18 % · IN SCARCE ONES 30 % → 21 %`).
  The server replays the model
  from ten years ago as a hindcast when it builds a level, shifts each
  indicator's trend by what the decade's trend paths missed (within 0.4 of
  its typical swing a year), scales its swing so the 8-of-10 band holds
  about 8 of 10, and reports it (`HINDCAST 2006→2026 · THE 8-OF-10 BAND
  HELD 87 % OF 5,836 FIGURES · THE TRENDS AND SWINGS ARE CALIBRATED BY IT`);
  it replays two decades (ten years ago against today, twenty against ten)
  and pools them, a share at its ceiling holding when it stays within the
  ceiling's zone, and interpolated sources (water, forest) keep the
  indicator's assumed swing as a floor. The world's people grow along their
  own thirty-year trends, a fan chart of them and DOWNLOAD FORECAST (every
  place's row at the chosen year, as CSV) sit under the FORECAST controls,
  and a place without a population figure counts for nothing among the
  others' people. States and provinces weigh by Wikidata's population of
  each (CC0, a committed snapshot the pack build asks for with `--only
  population`, carried into the states pack as `pop` for 3,837 of the 4,587
  units): the units with a figure share their country's people in
  proportion to it, the rest by their populated places as before, so
  Maharashtra weighs 129 million instead of 249 and Uttar Pradesh 282
  instead of 137. The units without a key of their own are matched by name
  among their country's units on Wikidata (of their kind and at their
  level by Wikidata's classes — no bare settlement, no unit inside a unit
  of the level, no item that holds another unit drawn apart from it, the
  labels read in the countries' languages and the neutral "mul"; the query
  written from the country outward, as the planner left to itself times
  out; an item the query service lacks asked of the Wikidata API; a unit's
  ISO code asked when its item has no figure; an abolished province's
  figure its one successor's), GeoNames' name for each polygon settling
  Natural Earth's mislabelled duplicates (its second "Uruzgan" is Daykundi,
  its second "Parwan" Panjshir), and a count that moves by half or more
  within five years giving way to the figure before the jump (Wikidata's
  Cebu and Bohol carry each other's 2024 counts, Vietnam's merged provinces
  the merged counts on the old items), so 4,008 of the 4,587 units carry a
  figure: Hong Kong's districts, Kosovo's municipalities, the Philippine
  cities (Natural Earth's Manila carried Metro Manila's 14.0 million, now
  its own 1.9), Lima Province, Ireland's cities, Naples's metropolitan
  city, British Columbia and Prince Edward Island among them. A populated
  place counts for the state or province whose polygon holds its point
  (the smallest where one is drawn inside another, Luxor's in Qina's) and
  takes that unit's figures as a city; its Natural Earth state name,
  matched before, misled: Lima city's "Lima" named the department beside
  Lima Province and handed it 16.7 million people on the share-out, Puno's
  towns said "Callao", Seattle's "Washington" found the District of
  Columbia, Hanoi's "Thái Nguyên" its neighbour. Of the 7,342 places 320
  move and 459 that no name found gain their unit; a port drawn just off a
  simplified coast (Xiamen, Santos, Genoa) keeps the name. Under the
  world's fan chart a line reads the world by
  scenario (`2051 BY SCENARIO · BASELINE 61 · OPTIMISTIC 62 · PESSIMISTIC
  58 · VOLATILE 60`), the other three scenarios simulated after the run at
  fewer runs. The hindcast also calibrates each indicator's pull toward the
  frontier: the trend misses set against the pull on each series give a
  factor between a half and two (kept when it makes the misses smaller), the
  MODEL line reading `PULL ×0.8`. The box's state (the level, SHOW ON MAP,
  the years ahead, the view, the scale, the scenario) rides in share links,
  `ab=c.1.25.m.t.b` in the long address and three bytes in the short code,
  and a link opened with it sets the box. AMONG THE OTHERS at the states and
  cities ranks every other year and reads the years between from their
  neighbours, so the ranked run of the cities takes about two thirds of the
  time.
  The map shows the TYPICAL OUTCOME, IF IT GOES BADLY or WELL (the 10th and
  90th percentiles), the CHANCE OF ABUNDANCE or SCARCITY, or the CHANGE
  FROM TODAY; RANKING and the grid follow the year. SELECTED reads a place's
  band on both scales, chances, rank and each indicator's projection with
  its fan chart; MODEL reads what each history gave the walk (`GDP PER
  PERSON · +1,010 $ A YEAR · ±2,501 $ · CATCHING UP WITH THE FRONTIER
  (66,056 $) · 28 STEPS OF HISTORY · SWING ×1.3 · HINDCAST TREND -210 $ A
  YEAR · HINDCAST BAND HELD 82 %`).
  The runs (100 to 2,000; 500 for countries) go in a Web Worker so the globe
  keeps turning, every draw is a hash of the series or place, run and year
  so a place's detail matches the map, and the strings are in Spanish,
  Quebec French, Inuktitut and Ancient Egyptian (docs/GLOBAL-ABUNDANCE-MAP.md,
  "The forecast"; TESTING.md §10.16–18).
- The two errors the audit of True up 602 and True up 59 found, fixed (owner
  request 2026-11-06: "offline fix plus NOMINATIM_URL", and "yes" to holding
  TxDOT's written permission for Houston TranStar). **The location switch
  works again.** True up 602 sent the fork's reverse lookups through
  upstream's Nominatim gate, which is off until `NOMINATIM_URL` is set, so
  since then a location switch never fired, COUNTRY GROUND TRUTH could not
  name the country outside Canada and the bot swarm had no nearest city. All
  three now answer offline from the bundled Natural Earth borders and cities
  (`src/data/naturalEarthPlace.js`): no endpoint, no daily allowance, and the
  map point never leaves the machine. A region is the province or state
  ("CA-ON", "US-TX"), or, where the borders are a level lower (French
  departments, British boroughs, Irish counties and the like), the region
  above them ("GB:London", "FR:Île-de-France"), so moving around one city
  never switches; a point within 12 nautical miles of a coast belongs to that
  shore. The nearest city is the nearest of 7,342 within 150 km, the page
  gazetteer's own reach. `NOMINATIM_URL` now only turns on upstream's voice
  outlines and last-resort place search. **Houston's live TranStar cameras.**
  True up 602 left upstream's Houston loader out on the belief that the US
  pack file already held those cameras; it held 513 of TranStar's 1,070
  snapshot cameras. The loader is in as a live pack, opt-in like NYC DOT
  (`CCTV_HOUSTON_ENABLED=1`, since TranStar's Content Usage terms need TxDOT's
  written permission), with no 250-camera cap, anchors or metro box filter: a
  Houston area downloads the list and adds the 601 cameras the file lacks,
  the 469 it shares are served once as the file's cameras, and the 44
  TranStar no longer lists stay. Upstream's TranStar credit, with those
  terms, is in the Data attribution popover.

- Upstream merge of 179 commits (Wildlife Sightings, off by default in a
  new Wildlife group: keyless iNaturalist observations from the last 48 h
  (whales 7 d) and Acartia's Salish Sea marine mammals, with a density glow,
  taxon badges, photo cards and BIRDS, MAMMALS, WHALES, INSECTS and PLANTS
  filters #1591; Street Traffic's separate Lines and Dots toggles, with the
  road modes a host offers #1609, and traffic errors that name the account's
  monthly allowance or rate limit #1595; Cockpit entered with only the
  ridden aircraft's layer on, `… FEED OFF · PARTIAL PICTURE` when another
  feed is off #1556, and the answering provider named in Contact counts
  #1521; voice tilt from a top-down view #1520 and the globe kept in view
  from orbit #1532; an event-age filter across S2 GhostMaps #1528; Rio de
  Janeiro buses and BRT in Transit #1481; Space Missions rolling back when
  its mission index fails to load #1578; the selected cyclone shared with
  the voice assistant #847; less dead reckoning for flights behind the
  horizon #870; Norway's datacenters refreshed #953; typed chat keeping its
  view across a provider switch #1546; keyless search keeping exact matches
  in non-Latin scripts #1585; Street Level opening on KartaView without a
  Mapillary token #1601; and translation fixes #1581). Fork fits: the new
  Lines look draws every road with flow, as the heat-lines and the dots do
  (`FLOW_LINE_CAP` is unbounded by the owner's no-max-on-traffic rule;
  upstream drew at most 1,500), and the fork's Overpass road fallback stays
  beside the road-mode offer. Wildlife Sightings takes share token `9`; the
  fork's tokens stay at the top (zz, zy, zx), so upstream's next free token
  is `00`. AI World lists Wildlife Sightings as STATIC and records none of
  it: iNaturalist's content may not be used for AI training. The help
  network's call-for-help framing sits beside the two sighting framings,
  the CCTV size badge draws after upstream's new card detail lines, and the
  server adds the iNaturalist and Acartia routes after the airspace route.
  The 76 new strings are in fr-CA, iu and egy (Inuktitut ᐆᒪᔪᐃᑦ, Nunavut's
  word for wildlife; Egyptian 𓂝𓅱𓏏𓄜𓏥 _ꜥw.t_ for animals and 𓋴𓅓𓆰𓏥 _sm.w_
  for plants; reptiles, amphibians and fungi are Inuktitut loans), their new
  words are in each glossary, and Russian stays upstream's. The voice tool
  schema and the Realtime prompt grew only by upstream's additions (the
  prompt is now 57,085 characters, so the fork's ceiling is 57,500). Tests:
  upstream's new hidden-contact rotation fixture gains the fork's location
  switch part (nothing to drain or hold), and the fork's sprite order, token
  ledger and AI World feed tests know the new layer.

- Upstream merge of 3 commits (chat autocomplete finds Arabic suggestions
  typed without short vowels or shadda #1561). Nothing to fit: the fork's own
  languages carry none of those marks.

- Upstream merge of 59 commits (Active Fires colored by fire radiative power,
  with a minimum-FRP slider, an All / Nominal+ / High confidence switch and an
  "N of M shown" counter in the layer row, a far-zoom heatmap that cross-fades
  with the markers, and share links and `get_active_fires` that keep the
  filter #1426 #1535; the Bosch MIC PTZ datasheet records that the City of
  Amsterdam camera register names #1319; Data Centers and Dams markers
  ground-sampled only where the camera sees the ground under them #1464; and
  the typed AI chat translations finished in upstream's eleven languages
  #1545). Fork fits: the location switch's Active Fires hold (nothing redrawn
  mid-flight, the arrival draws once) also holds the heatmap's per-frame fade
  and a filter change made during the flight; the heatmap is built from the
  worldwide fire set, so a switch keeps it, as it keeps the data. The fork's
  far-band switch test checked the cell rectangles #1426 replaced; it now
  checks that the markers and cards go and the heatmap stays, and a filter
  change in flight has a test of its own. #1426's 13
  strings and the two quick commands #1545 now translates ("Reset to globe
  view", "Show earthquakes") are in fr-CA, iu and egy (confidence is
  Inuktitut ᓇᓗᓇᙱᓐᓂᖓ, certainty, and Egyptian 𓌳𓂝𓏏 _mꜣꜥ.t_, truth, both now
  in their glossaries), and #1545's review carries over where the fork's
  languages had the same faults. Quebec
  French takes the French corrections that fit it (calques such as "Travail
  sur la carte…", Développer for Expand as its glossary has it, the article in
  "l'OAuth ChatGPT") and keeps clavardage for chat. Inuktitut "What am I
  looking at?" asked "are you looking at me?" (-pinga) and now asks what the
  thing I am looking at is (-tara). The quick commands that say "Show" use the
  word for show every other string uses (Inuktitut ᑕᑯᒃᓴᐅᑎᓪᓗᒋᑦ; Egyptian
  𓋴𓈍𓂝𓏛 _sḫꜥ_, which had read "open" and is now in its glossary). No fork
  camera pack names a Bosch MIC model yet. Fork terrain tests no longer
  measure this machine's real cache file: the shared-cache tests use the
  file's `isolate()` (a real stat on a busy disk could outlast the mocked-time
  steps, so the 429 restart test failed once in a full run and took the next
  test with it), and the location-switch disk fixture answers `stat` from its
  own files (past 24 MB, the real cache would have been skipped, failing all
  three).

- Upstream merge of 602 commits (the interface rebuilt as Vue 3 and Pinia
  views #1499, typed AI chat beside the mic #1507, the Utilities panel with
  Directions, Draw and Import #1469, Prohibited & Restricted Airspace, OSM
  Places voice search, Sea Marks and Ski Pistes, voice areas, imagery and
  OpenStreetMap queries, Arabic with a right-to-left layout, the CCTV view
  pass that shows one camera per ground cell zoomed out #1485, and the
  Nominatim gate that stays off until `NOMINATIM_URL` is set). Fork fits:
  every box still opens on its own and the collapsed tabs stay; upstream's
  desktop panel rails and its one panel per side are off
  (`PANEL_ICON_RAIL = false`), as the phone tab shell is, and every box keeps
  + / −, sideways ones too. The fork's boxes are Vue views of their own
  (`src/ui/views/fork/`). Utilities sits under Data Layers on the right rail,
  and Radio stays the rail's last member with its icon in the Context header.
  Upstream's Houston TranStar and A22 Brennero live camera loaders stay out:
  the fork's packs already hold those cameras (513 TranStar, 13 A22), and the
  Houston loader would add a 250-camera cap; the A22 image host is pinned for
  the pack's redirects. The area load (the nearest 1,000 within 50 km) runs
  under upstream's view pass. The fork's reverse lookups (the location
  switch, the bot swarm's nearest city and the Ground Truth country outside
  Canada) go through upstream's Nominatim gate, so they need `NOMINATIM_URL`
  as well. The AI World tab lists Prohibited & Restricted Airspace, Sea Marks
  and Ski Pistes as STATIC: no world tape feed records them yet. Arabic shows
  the fork's tabs in English, as upstream's other languages do, and has the
  seven fork main-UI strings; the merge's 170 new strings are in fr-CA, iu and
  egy. UTILITIES now names upstream's tools panel, so the Abundance category
  keeps "electricity and water" under its own entry (`abundance|UTILITIES`),
  and es.json no longer carries the three keys both sides had added
  (CONFIRMED, DELETE, UTILITIES) twice. `npm test` runs its 1,047 files in two
  batches: one command line no longer fits Windows' 32,767 characters.

- Faster and lighter (owner request 2026-10-31: "optimize program without
  reducing functions or using additional caps or max"): no feature removed,
  no new cap. **The dev server no longer swells with every restart.** Vite
  restarts the server in-process whenever a server file is saved, loading a
  fresh copy of every server module, and Node never unloads the old one, so
  each copy's module-level caches stayed pinned: `.gev-logs/dev-server.log`
  shows the server at 8 to 15 GB after thirty restarts, and the probe
  time-outs beside those lines are what a heap that size costs. The heavy
  caches are now one per process (`server/providers/common/process-shared.js`,
  the terrain proxy's own pattern): the Mapillary tiles and image answers,
  the AIS vessels, static data and tracks, the Overpass and
  military-installation answers, the CCTV frame URLs, and the world rail
  sweep (one job; a restart used to leave the old sweep running beside a new
  one); the road and traffic tile memories are let go when their server
  closes. A restart now keeps its warm caches and costs no memory. **The
  page loads one language, not thirteen.** The locale catalogs (thirteen
  files, 2 MB of JSON) were in the main script of every page; the active
  locale's is now fetched on its own (`loadCatalog()`, awaited before the
  first component is built; English fetches none; under Node a test still
  switches synchronously) and the build's main chunk fell from 5.82 to
  4.08 MB. TESTING.md section 12.

- COUNTRY GROUND TRUTH ASSESSMENT against the United States (owner request
  2026-10-30: "Use USA as a base line of 100 and update Country ground truth
  tab to also compare against USA, use pie chart for display of baseline and
  additional pie chart for selected country"). Every press of the button in
  AI RISK & TRUTH ASSESSMENT now reads the United States' table too (the FBI
  explorer, once a day, alongside the country's own) and sets the selected
  country against it. What is compared is the rate of findings among the
  figures each check examined (a total against its parts, a year's police
  coverage, a kind of crime's reporting share, a category's unfounded share,
  an "other" row, a series' start, a recomputed rate or change): findings per
  100 figures checked, scaled so the United States reads 100. On 2026-10-30
  the United States read 12.2 per 100 (9 findings in 74 figures) = 100,
  Canada 13.3 (93 in 697) = 109, France 19.8 = 162, Sweden 20.3 = 166,
  Germany 20.7 = 170, Australia 24.2 = 198, Mexico 28.6 (10 in 35) = 234,
  South Africa 12.1 = 99, and the United Kingdom, Japan, Brazil and India,
  whose one-offence UN series showed nothing in 26 to 31 figures, 0. A raw
  count of findings would have read the other way (Canada's 314 categories
  against a one-offence table), and the notes a table carries have no count
  of figures behind them, so they are counted beside the index, never inside
  it. The GROUND TRUTH CHECKS entry and the model's answer gain a fifth
  numbered line with List Details (the index, the rate and the counts of both
  countries per method, and the notes; the model copies them as it copies the
  other four and is told the index is not a grade), and two pie charts above
  the log show where each country's findings fall by method: the baseline
  first, the selected country beside it, the index under each; one pie when
  the view is in the United States, the country's alone with a note when the
  explorer cannot be read, an empty ring with 0 when nothing was found. Slice
  colours are the data-viz palette's first four, validated as a ring for
  colour-blind readers, with the share labelled on every slice a tenth or
  wider, a hover title and a legend (`src/askGroundTruthBaseline.js`,
  `src/askGroundTruthPies.js`). Strings in Spanish, Quebec French, Inuktitut
  and Ancient Egyptian; TESTING.md section 11.

- GLOBAL ABUNDANCE MAP (owner report 2026-10-30, `STATES AND PROVINCES ·
  FAILED TO FETCH`). A request that got no answer (the dev server between two
  in-process restarts, the tailnet link down) left the browser's own words on
  the status line until the level was changed or the page reloaded, and the
  tab never tried again. It now reads `NO ANSWER FROM THE SERVER · TRYING
  AGAIN IN 5 S` and tries again after 5, 10, 20, 40 and 60 seconds; a failed
  status poll leaves a loaded level alone and comes back sooner than the idle
  poll; a page served in place of the figures counts as no answer; every
  request has a time limit. The level answers go gzipped to a client that
  accepts it (the states' 2.5 MB of JSON travels as 0.19 MB, the cities'
  4.1 MB as 0.35 MB) and carry only the fields the tab reads. Strings in
  Spanish, Quebec French, Inuktitut and Ancient Egyptian; TESTING.md section
  10, item 15.

- Upstream merge of 129 commits (German #1477, French #1476, Italian #1473,
  Japanese #1478, Brazilian Portuguese #1475 and Ukrainian #1470 in the
  language picker, the Context panel's Radio icon and compact player removed
  #1471, the Operator HUD layout #1467 and the Snow preset #1468 retired,
  vessels idle without the render loop #871, Vite 6.4.4 and Puppeteer 25.16.0
  #1463). Fork fits: the six new languages show the fork's tabs in English,
  like Russian and Chinese, and have the seven fork main-UI strings; upstream's
  two new cyclone errors are in fr-CA, iu and egy. A browser asking for plain
  French (fr, fr-FR) gets upstream's French and one asking for fr-CA gets
  Quebec French. The fork keeps the Context header's radio icon, which shows
  and hides the Radio controls below the Scenes tab (Radio has no tab of its
  own); upstream's compact player under it goes, and the icon reads Expand or
  Collapse Radio section. The fork's HUD corner offsets stay, without the
  Operator selectors. The Street Level CI gate failed once after the last
  merge with a page call stuck past Puppeteer's 300 s limit in its third
  step (the re-run passed, and it did not happen locally), and its evidence
  could not say which call or why. A failing gate now keeps its own stack
  frames and records how much CPU each Chrome process used in the two seconds
  after the failure, which tells a script that does not end from software
  rendering that does not finish.
  The fork's eight server features (Abundance, AI World, Device Feeds,
  Distill, LLM Training, MLflow, TensorFlow, Ultra Help) share one shutdown
  hook per dev server instead of one each, so starting the dev server no
  longer warns of a possible EventEmitter memory leak.

- Upstream merge of 131 commits (release v0.3.0 #1439, Scope controls and HUD
  text backplates #1410, S2 GhostMaps layer #1297, voice preview and settings
  panel #1299, short `/share/<code>` links #1418 with their codec exports
  #1419, share links opened in an open tab #1416, Clear All and the shared
  layer selection #1417, a missed location search kept in the field #1420,
  style labels without the catalogs #1421, Street Level bearing 0° #1431,
  Traditional Chinese #1430, director callback failures #1014 and seek layer
  state #1374, layer errors English in data #1209, stale fire perimeters
  #1404, terrain 429 pause #1402, "place, region" searches #1401, HUD readout
  paused while hidden #1344, stale Traffic flow #1405, fewer HUD Google
  lookups #1459). Upstream's release folded the changelog fragments into this
  file; the fork keeps its own wording of #1172 and #1234 and leaves out the
  entries of the CCTV loaders it does not take (Taiwan, Hong Kong, Florida,
  WSDOT, Lithuania, King County, Toronto RESCU, Catalonia). Fork fits: S2
  GhostMaps takes token `5`, the digit the fork's layers gave up for
  upstream's next layer. The fork's tokens stay at the top (zz, zy, zx),
  where field 10's bitset would grow a short link from about a dozen
  characters to about 230 whenever Cell, Private CCTV or Outbreak is on, so
  those layers travel in a fork field (2047, a bitset counted down from zz)
  and cost one byte; a decoder without it skips it. The copied short link
  still goes through the fork's copy fallback, so the phone mirror copies it
  too. The voice heading keeps the
  fork's provider button; in the standalone app the model tier and cost move
  into Voice Settings as upstream has them, and the heading shows only a cost
  warning beside the provider button. Traffic shows ROADS PARTIAL ahead of
  upstream's STALE flow state. The terrain 429 pause lives with the shared
  terrain cache, so a dev-server restart does not ask a rate-limited upstream
  again before the pause is over. Traditional Chinese shows the fork's tabs in
  English like Simplified Chinese, and has the seven fork main-UI strings;
  upstream's 44 new strings are in fr-CA, iu and egy.

- Upstream merge of 171 commits (keyless Google tiles-token probe #1066,
  weather frame wake #1345, Vite fs.deny for logs and caches #948, Pinokio
  browser launch #1222, HUD DMS carry #1339, Docker SELinux label #1391 and
  HEALTHCHECK #1394, four unused modules removed #1403, geocoder bias across
  the antimeridian #1272, ground snap after a clock step #1399, sharpen off at
  0 #1398, GBFS invalid coordinates #1232, route ramp and lane wording #1343,
  north-bound bearings and tracks #1390 #1396 #1389, kilometre and minute
  rounding #1384-#1388, FIRMS tool acquisition time #1395, new-layer PR
  requirements #957, turned-off layer memory #1367, stale TomTom flow #1239,
  English entity labels in voice data #1207, first-run touch dismiss #1226,
  aircraft models without the environment map #1366, aircraft label
  candidates #1379, separated hemisphere letters #1340, street-level zoomFor
  shape #1288, terrain cache eviction #1326, cyclone classification codes
  #1349 and movement knots #1350, touch zoom and aircraft updates #1378,
  transit 90-second age #1353, cockpit destination heading #1352, FIRMS FRP
  #1354, GBFS rate-limit entry #1184, AIS static motion #1351, stale wind
  #1303, terrain test isolation #1244, hidden-tab polling #1282, OpenSky OAuth
  credential files and retired Basic auth #1229, antimeridian distances
  #1304, KartaView timestamps #1341). Fork fits: the dev server's deny list
  keeps the fork's private stores beside upstream's root-anchored `dist`
  rule, and the Google token fallback sits after the local MCP route, ahead
  of the API 404 and the tailnet dashboard. OpenSky no longer sends a Basic
  sign-in, so nothing is left there for the integrity gate to guard;
  `OPENSKY_CREDENTIALS_FILE` and the file it names join the OpenSky check
  only while it is set, so a check saved before this merge still matches.
  The fork's wheel and trackpad zoom factor was set after upstream's
  touch-first pinch setting and undid it; it now applies to fine pointers
  only. Terrain eviction now takes the oldest points from the front of the
  map, and points the location switch reads back from disk are sorted in by
  their fetch time so that stays true. AIS static data keeps the sweep's
  `_at` stamp beside upstream's partial-report fallbacks, and the terrain
  tests use upstream's own cache-file helper. Five new strings are in fr-CA,
  iu and egy.

- Upstream merge of 81 commits (radio station tags #1268, Traffic render hold
  #1281, dead-code cleanup #1321, phone layout #1325, globe rotation #1225,
  street-level provider exports #1324, phone contact selection and context
  drawers #1338, space cooldowns #1270, military history #1273, KML root
  scanner #1274, launch hover throttle #1279, Overpass cache reservation
  #1278, FIRMS acquisition dates #1342). Upstream's phone tab
  shell stays off in this fork (`PHONE_TAB_SHELL`): it would hide every fork
  tab of the left stack on a phone and restyle the owner's deliberate phone
  layout. Fork fits: the left-out Catalonia, Hong Kong and Taiwan live CCTV
  loaders stay out; the CCTV policy re-exports only what is still exported and
  imported; Traffic keeps the fork's sprite-order restore after upstream's
  render-demand sync, and its road-retry constants; Cyber's side tabs keep the
  owner's no-accordion ruling (2026-10-06); `src/data/localLayers.js` goes, as
  upstream removed it (nothing imports it; its layers register in
  `src/app/constructCatalog.js`); the phone tab labels (Layers, Search, More,
  Panels) in fr-CA, iu and egy. The voice tool-schema pins are re-derived
  for both sides' additions (upstream's 30,878 characters + the fork's 623).
  On touch screens a tap just beside a moving contact now selects it (#1338),
  whatever the phone shell. Put back what upstream's dead-code cleanup
  removed but fork code uses: `PROJECTION_VERT_ASPECT` (CCTV geometry), the
  `ACTIVE_FRAME_REFRESH_MS` import in CCTV frames, bikeshare's default export.
  The outbreak S2-8 cost pin now compares each profile's fastest run in CPU
  time instead of the median wall-clock time, which a busy CI runner inflated
  (Node 26.x failed it on 27a5109f); its limits are unchanged. The fork's
  Launch Library cache test follows upstream's space cooldown (#1270): after
  a failed refresh the stale answer is served with no upstream call until
  the minute is up. The point-and-ask prompt ceiling rises to 54,000
  characters (the merged prompt measures 53,774). The Road511 queue test no
  longer races real 5 ms timers: the queued calls now wait on the first
  answer, which a second call beat on a loaded machine (2026-10-23). Voice
  keeps the fork's analyst location reset beside upstream's cockpit check.

- GLOBAL ABUNDANCE MAP: the fill now sits out Cesium's pick passes, which
  is what CI's Street Level browser gate needed; the change before this one
  ("the fill takes no picks") was not enough. In Cesium 1.138 an
  unpickable classification primitive still draws in the pick pass, as
  nothing, so the fill went on wiping the picks of the ground layers drawn
  before it: no street-level line or cone under it could be selected. The
  fill's update is skipped in a pick pass, and the fill now sits in the
  ground collection with the app's other ground layers. Checked against a
  production build served as CI serves it, with fixtures and no keys: all
  twelve gate steps pass with the map on; with the change before this one
  the gate failed as in CI, and with the map off it passed.

- GLOBAL ABUNDANCE MAP: the map's country and state fill no longer takes
  the clicks of the layers under it. With SHOW ON MAP on (the default) the
  fill was a pickable ground primitive over every country, so a pick on the
  ground returned the fill: street-level photo lines could not be clicked,
  and CI's Street Level browser gate has failed since f6d94180 ("a sequence
  line across the middle of the view"). The fill now takes no picks; the
  place under the pointer is found from its point on the globe (inside a
  ring, outside its holes), a city dot is still picked as itself, and
  another layer's object under the pointer comes first.

- GLOBAL ABUNDANCE MAP, the detail round (owner request 2026-10-23: "A real
  legend when one indicator is ticked … Weights per indicator (sliders) …
  all data upgrades, and integration"). A weight slider on every INDICATORS
  row (×0.5 to ×3) with RESET WEIGHTS, the score a weighted mean; with one
  indicator ticked the legend reads the figure behind each end and the
  middle in that indicator's units; every figure carries its change over
  five years (`▲ +2,500 SINCE 2019`, from six years of each source); two
  more indicators, AIR (PM2.5 breathed, World Bank and OECD urban areas,
  the cities from the OECD's release 1.2 because its release 1.5 of
  2026-10-09 is corrupt; an OECD release whose figures collapse in a year
  is refused, and a cached answer is read only for the URL it answered) and
  GREEN SPACE (forest share; green area per person in OECD urban centres);
  the states pack carries each unit's larger region, so an OECD region that
  names no unit (Scotland, a French région, an Italian regione, a Hungarian
  region) gives its figure to the units inside it, marked FROM ITS LARGER
  REGION, and a small region whose name lists places gives its figure to
  each place it names (matched by name only, so a list never lands on its
  first place alone, and a large region's list name never on one place);
  the OECD's English names are settled against the pack's local ones. OECD
  requests ask for English (Node's default `accept-language: *` got HTTP
  500 from the OECD), and a World Bank answer one value deep is asked again
  by years, so inflation and forest area carry their change too; a zero
  GDP, life span, income, education or PM2.5 figure is no figure (the OECD
  writes 0 for regions it has none for), and a change that rounds to
  nothing reads ■ 0, not ▼ -0. The AI
  World tab's TRAIN ON gains a GLOBAL ABUNDANCE row that writes each world
  place's abundance places beside the demographics, read by the Python
  reader. The city dots on the globe skip the depth test only inside the
  horizon, so the far side's cities no longer show through the Earth.
  Strings in the four fork locales; guide, data sources, world-model data
  format and TESTING.md section 10 updated.

- GLOBAL ABUNDANCE MAP, a new left tab under AI DISTILLATION (owner request
  2026-10-22: "Global abundance grid, idea to replace resource scarcity with
  algorithmic orchestration … display Global abundance on MAP … use GDP per
  person, Life Span, Health, Income, Inflation, Expense/Cost, Education,
  Infrastructure, % in Prison, Utils, Happiness, etc. … by
  country/state/province/city, all or just selected indicators"). Fourteen
  indicators (the owner's eleven plus water, safety and work) from the World
  Bank, Our World in Data and the OECD regional database, fetched by the dev
  server and kept thirty days (`/api/abundance`,
  `server/shared/abundanceData.mjs`); every country, state or province and
  city from the bundled Natural Earth packs (a new populated places pack,
  `scripts/build-admin-packs.mjs --only places`), a state taking its
  country's figure where it has none and a city its state's or country's,
  each figure saying where it came from. The score is each place's mean
  place among the others over the ticked indicators (ALL or some); the globe
  colours countries and states as ground polygons and cities as dots from
  scarce (red) to abundant (green), reads the place under the pointer and
  keeps a clicked one with a card; RANKING lists the most and least
  abundant; ABUNDANCE GRID, a first model of the orchestration layer, links
  every scarce place to its nearest abundant one as arcs; LOAD CSV puts the
  owner's own figures on top. Strings in Spanish, Quebec French, Inuktitut
  and Ancient Egyptian; guide docs/GLOBAL-ABUNDANCE-MAP.md; TESTING.md
  section 10.

- Upstream merge, 2026-10-22 (sixth): the 44 upstream commits after
  7be5937f, up to 5d95e9ad (6 pull requests).
  - What came in: Simplified Chinese (`zh-CN`) in the language picker, with
    Chinese dates, hemisphere letters kept as letters in coordinates, and a
    CJK type stack (#1298); Docker Compose passing
    `GEV_KEY_SETUP_TRUSTED_PEERS` and `GEV_ALLOWED_HOSTS` through, with
    `none` turning off gateway access to Provider Settings (#1265); one
    shared OpenSky refresh at a time, with a cool-down after failures and
    dated last-good data kept on a 5xx (#1269); share links refusing
    inherited style keys (#1271); the forecast layer staying on when its
    first load is replaced (#1275); and one 64-point upstream chunk per
    terrain height request, a larger request answered 413 (#1276).
  - Left out: nothing.
  - Fitted to the fork: Simplified Chinese sits beside the fork's
    languages (Spanish, Quebec French, Inuktitut, Russian, Ancient
    Egyptian) and, like Russian, shows the fork's own tabs in English. It
    has the fork's seven other strings too (fly to a city or a call for
    help, the panel snap-back and resize hints, and the voice control
    words). `zh` and `zh-Hans` tags pick it, and Traditional tags do not,
    while `fr` still means Quebec French. OpenSky's shared refresh keeps the
    fork's local provider check on Basic credentials. The terrain route
    reads its disk cache after the request checks, then restores the
    fork's released cells. Upstream's seven new strings are in Quebec
    French, Inuktitut and Ancient Egyptian too.
  - On this machine: the running dev server picks the merge up at its next
    restart.

- CUSTOM LLM TRAINING: a training pipeline per model family (owner request
  2026-10-22: "Each LLM will have its own training pipeline determining the
  type of data and format; research pipelines for Qwen 3.5, 3.6, Nvidia
  Nemotron, Meta Spark Open, Gemma 4, DeepSeek-V4-Pro"). A registry,
  `ml/gevtape/llm_pipelines.json` read by `ml.gevtape.llm_pipelines` and
  `server/shared/llmPipelines.mjs`, says for each family which layers the
  LoRA adapters go on, what stays frozen (vision and audio towers, perception
  encoders, per-layer embeddings, routers, routed experts), how its own chat
  template renders a training target with thinking off (`enable_thinking:
  false` for Qwen and Nemotron, no `<|think|>` token for Gemma 4,
  `reasoning_strength: low` for Muse Glimmer), the data types it takes, its
  licence and what it needs installed. The trainer, the chat tool and the
  MLflow model take their rules from it (a base is told from its config.json,
  or its name where the classes are shared), and refuse a teacher-only or
  unsupported base before anything loads. BASE MODEL lists every open size of
  Qwen 3.5, Qwen 3.6, NVIDIA Nemotron 3.5 Lightning (experimental, slow path
  on Windows), Gemma 4 and Meta Muse Glimmer, one group each, with how it fits
  this PC (TRAINS ON THE GPU, GPU + RAM · SLOW, TOO BIG FOR THIS PC), a
  PIPELINE line, the one `hf download` command with COPY THE COMMAND, and a
  line naming the teachers only (Muse Spark Open, DeepSeek V4: AI
  DISTILLATION through OpenRouter or the custom endpoint). Strings in Spanish,
  Quebec French, Inuktitut and Ancient Egyptian; guide part 4 and TESTING.md
  updated.

- Upstream merge, 2026-10-22 (fifth): the 57 upstream commits after
  713285b5, up to 7be5937f (10 pull requests).
  - What came in: shared panel controls, so ordinary selectors, sliders,
    action buttons, dropdowns, number fields and read-only badges look and
    behave the same everywhere (#1301, #1287, #1302, #1305, #1306, #1309);
    Street Level's SINCE note on the value's own line, `(by upload date)`
    (#1286); bounded Overpass request checks and refused cross-site POSTs
    (#1264); catalogue stars and a soft Milky Way instead of the blocky sky
    box, with the Sun and Moon kept and the Milky Way fading under the Anime
    style (#1243); and provider response hardening (#1317): CCTV stills are
    relayed only as JPEG, PNG, GIF, WebP or AVIF, live camera media only in
    its feed's own type, media redirects stay on the camera's host, catalog
    image URLs are pinned by parsed URL, GBFS answers are re-sent as JSON,
    every `/api` answer carries `Content-Security-Policy: default-src
    'none'; sandbox` and `nosniff`, and the CCTV routes refuse cross-site
    browser requests.
  - Left out: nothing of the ten. #1317's pinned directories for the Hong
    Kong, King County and WSDOT loaders are not listed, since the fork does
    not run those loaders.
  - Fitted to the fork: #1317's checks sit in the fork's own CCTV frame,
    media and Street View paths. The still path, by fetch or by the
    node:https retry, answers only those image types (the first picture of a
    motion-JPEG stream still counts), and `image/jpg` and `image/pjpeg` are
    read as JPEG, since some camera servers still send them; live media keeps
    the road CCTV keys and now follows redirects only on its own host; the
    opt-in Street View fallback is skipped for a request that came through a
    proxy; the HLS route is unchanged. The CCTV area chip (at most 1,000
    cameras within 50 km) is a shared badge too, amber when the area is
    full. The Scenes panel in the context column and the Radio panel below
    the last tab take the shared button and field classes. The changed
    Street Level note is in Quebec French, Inuktitut and Ancient Egyptian.
  - On this machine: the running dev server picks the merge up at its next
    restart. The Street View fallback is off here
    (`CCTV_STREETVIEW_FALLBACK` unset), so the proxy rule changes nothing.

- AI DISTILLATION, a further review pass (owner request 2026-10-22:
  "continue upgrade of AI Distillation tab with full review"). CONFIRM
  START runs what was estimated: the estimate shows the plan of each
  question (`EACH QUESTION: STUDENT 1 GROK BOT, TURN 1 NVIDIA NIM GRADES THE
  STUDENTS AND UPGRADES, …`), another RUN choice, settings saved, questions
  added or a question failed since clears it, and the server refuses a start
  whose count of calls changed (`POST /start` takes `calls`). Grades are
  read from more forms (`**S1** — 2 errors, 6/10`, `Student 1: 7.5 / 10`,
  `Answer 2: 9 out of 10`; a score goes to the last id before it; `7/100`
  is no grade). A bot key's review turn no longer sends back an id made here
  when the key gave none. A student, teacher or reviewer that failed while
  the question went through is kept on the record (`failures`) and named in
  the LAST GROUND TRUTH box (`DID NOT ANSWER: …`); opened, that box fetches
  the whole record with its lines instead of the status's one-line head. A
  custom LLM deleted mid-run fails its turn plainly; a question typed again
  is refused instead of dropped in silence; the sub-heading's line counts
  the questions done, not how far the run got; heading 2 without REVIEW
  marks a student upgrade as `upgrade`. Strings in Spanish, Quebec French,
  Inuktitut and Ancient Egyptian; guide and TESTING.md updated.

- AI DISTILLATION reviewed and upgraded (owner request 2026-10-21: "continue
  upgrade of AI Distillation tab with full review"). A failed question is
  now listed in the sub-heading's `run.json` and shown on its line
  (`2 FAILED`); RUN offers FROM WHERE IT STOPPED, START OVER FROM THE FIRST
  QUESTION or RETRY THE FAILED QUESTIONS, which runs only those, in order,
  and takes each one that passes off the list (CONTINUE keeps a paused
  retry's queue; the estimate reads `n FAILED QUESTIONS TO RETRY`). ONE
  QUESTION, THEN PAUSE runs one question and pauses, to try the prompts
  before paying for the rest. The run line names who is answering (`TURN 2 ·
  NVIDIA NIM`, `STUDENT 1 · GROK BOT`, `RETRY 1/3`), and a refusal or a
  note on it gives way to the run after fifteen seconds instead of staying
  until the next press. Each sub-heading shows a STUDENT REPORT (each
  student's mean grade over its dataset) and LAST GROUND TRUTH (the last
  record's question, ground truth and grades, folded), with OLDER and NEWER
  to look back through the records and DROP THIS RECORD (PC only, two
  presses) to take a question's records out and list it for RETRY (routes
  `GET` and `DELETE /records`); the status reads a dataset only as it
  grows, byte-exact across a write under way, never the whole file per poll
  (`server/shared/distillJobs.mjs`). A Grok Bot computer busy with a swarm
  task is waited for, up to ten minutes, before the next route is tried
  (`server/shared/distillTeachers.mjs`). Strings in Spanish, Quebec French,
  Inuktitut and Ancient Egyptian; guide and TESTING.md updated.

- Students in AI DISTILLATION (owner request 2026-10-21: "Add ability to
  choose students … students answer original question. Teachers grade
  student answer and upgrade response from student and fix any errors").
  Every sub-heading gains STUDENTS (NONE TO ALL), ticked from the same list
  as the teachers (the custom LLMs trained here are the natural students).
  With students, each question starts with their answers (turn 0, S1, S2 …,
  three at a time), and the heading's first teacher turn becomes an upgrade:
  the teacher grades each student answer from 0 to 10 with what is wrong,
  fixes every error and writes the upgraded answer, which heading 1 keeps as
  the ground truth, heading 2's reviewers grade, and headings 3-7 review on
  (`planTurns` in `src/distillCore.mjs`, `server/shared/distillJobs.mjs`).
  Records keep the students' answers and each teacher's grades of them
  (`studentGrades`); EXPORT CSV adds `students` and `student_grades`;
  ESTIMATE counts the student answers; a student on a paste route waits as
  STUDENT n; PROMPTS gains GRADING AND UPGRADING THE STUDENTS' ANSWERS.
  Fixed on the way: START OVER no longer resets a run's progress before the
  estimate is confirmed; CONTINUE keeps the run's count of calls and its
  errors; PAUSES AFTER THIS QUESTION no longer lingers on a paused or
  stopped run; the ground truth is read after the last `GROUND TRUTH
  ANSWER:` line (a review may quote the one it reviews), with Markdown bold
  around it accepted; grades written as `S1: 7/10` are read like `R1: 7/10`;
  when every reviewer fails the error names them; ESTIMATE and CONFIRM START
  with unsaved settings say SAVE SETTINGS FIRST instead of silently using
  the saved ones. New strings in Spanish, Quebec French, Inuktitut and
  Ancient Egyptian. Guide: `docs/AI-DISTILLATION.md`, "Students".

- Upstream merge, 2026-10-21 (fourth): the 248 upstream commits after
  93ea088f, up to 713285b5 (20 pull requests and four direct commits).
  - What came in: Gemini Live voice beside OpenAI, chosen in the GEV MIC's
    provider select, with its key in POWER UP (#872); Street Level slimmed to
    one provider registry, coverage lines at street zooms only (above 60 km
    the panel says to zoom in), EXPAND as the browser's full screen, a
    memory-only tile proxy, and no FOLLOW, legend or viewer prewarm (#974);
    Statens vegvesen cameras on Kartverket ground heights (#945); Ontario 511
    cameras again, now with a free developer key, `ONTARIO_511_API_KEY`
    (#1228); hardened Tarktee catalog reads with a 30 s timeout (#1233,
    #1234); CCTV stills keep their aspect (#1201) and video cameras show
    violet (#1200); voice reports what really happened when it switches CCTV
    (#1205), with the CCTV QA script run headful (#1133); the terrain route's
    cross-site gate and cache bounds (#975, #686); Space Missions marked
    STALE on cached Launch Library data, with the provider's request guidance
    and no key needed for public access (#1197, #1199); cached satellite
    records marked STALE (#1283); aircraft route labels kept to the scheduled
    leg (#1284); ambiguous region names resolved only with a geocoded anchor
    (#1235); a typed OpenAI command the channel refuses no longer starts a
    reply (#1220); Context Radio ownership (#816); a model-free World Packet
    (#880); and `group_by` and `stats` for the aircraft and vessels area
    tools (#1056).
  - Left out: the live camera loaders for Hong Kong (#990), Taiwan's
    freeways (#1237) and FL511 Florida (#605). The fork's packs already hold
    those cameras (971 Transport Department cameras and about 1,700 freeway
    cameras in the international pack, 4,956 FL511 cameras in the US pack),
    and each loader adds a per-pack camera cap. #1234's background refresh of
    upstream's catalog is not taken either: the fork's catalogue is rebuilt
    from its pack files and the live packs an area loads.
  - Kept from the fork against #974: the CCTV and Street Level windows stay
    portable (drag a header out of the rail, resize from any edge, the CCTV
    window minimizes to the rail, a finger held on a header picks it up), so
    `panelPositionControls.js`, `panelResize.js`, the panel QA scripts and
    their tests stay as they were. The Street Level viewer follows its window
    with #974's own size observer.
  - Fitted to the fork: the AI World tape's Mapillary image search
    (`/api/mapillary/images`) now lives in the single `mapillary.js` plugin,
    its settings in `images.js`; the tape's street-level feed uses the new
    `tilesForBbox` form, and the coverage decoder keeps the image id, on-foot
    and quality fields the tape records. Vegvesen height lookups use the live
    pack's own fetch and settings, and a list still missing many heights is
    marked partial, so the pack asks again after five minutes instead of
    keeping it for a day. Adding an Ontario key refetches that pack at once.
    The terrain cache shared across in-process restarts belongs to the
    default cache file only, and a merged cache file keeps the same entry
    ceiling as memory. The GEV MIC select picks OpenAI or Gemini; the fork's
    voice provider button keeps choosing the engine inside OpenAI and hides
    while Gemini is chosen (it has its own id now). POWER UP accepts 48 names
    in one save for its 33 keys and 8 optional boxes. The 61 new strings are
    in Quebec French, Inuktitut and Ancient Egyptian too, and Spanish and
    Russian keep the two panel-window strings upstream dropped.
  - On this machine: Ontario 511 cameras load from the live pack only with
    `ONTARIO_511_API_KEY` set. The running dev server picks the merge up at
    its next restart.

- Spanish in the fork's tabs (owner request 2026-10-19: "Finish coding for
  all Espanola"). Spanish (`es`) joins Quebec French, Inuktitut and Ancient
  Egyptian in `src/i18n/fork-locales.json`, so the six left tabs (AI RISK &
  TRUTH ASSESSMENT, ULTRA SECURITY PACKAGE, SOCIAL MEDIA ANALYSIS, OUTBREAK
  LOCATIONS & PREDICTED SPREAD, the AI World Training Sim with TENSORFLOW,
  MLFLOW and CUSTOM LLM TRAINING, and AI DISTILLATION), what they draw on the
  globe and the POWER UP chip's count are now Spanish too: 2,146 new
  entries in `src/i18n/locales/es.json`, neutral Spanish with "tú" as in the
  rest of the catalog, and names that stay as written (tickers, product,
  licence and card names, the MLflow aliases) listed in
  `same-as-english.json`. Glossary in `docs/translations/es.md`. Russian is
  unchanged and still shows those tabs in English.

- AI DISTILLATION, a new left tab under the AI World tab (owner request
  2026-10-19; rulings: unlimited sub-headings, each its own saved run; the
  custom LLMs trained here are teachers too; heading 2 offers both the best
  graded answer and one a reviewer writes; every Grok Bot and OpenAI Dots
  fallback). Seven headings, one question at a time: one teacher's answer;
  many teachers graded by adversarial reviewers; self-correction once and
  twice with the response id sent back; a second, different teacher; and
  their mixes (`src/distillCore.mjs` plans each heading's turns). The owner
  adds as many sub-headings under each as wanted, each with its own
  questions (typed or from a CSV file), teachers, prompts and dataset in
  `.gev-data/distill/` (`server/shared/distillJobs.mjs`, routes
  `/api/distill`). The teachers are the Ask panel's LLMs, GROK BOT (its key,
  the Grok Bot computer, the Chief of Staff webhook, the app), OPENAI DOTS
  (its key, the ChatGPT app) and the custom LLMs from CUSTOM LLM TRAINING
  (`server/shared/distillTeachers.mjs`). The apps' replies come back by
  themselves, best effort (owner, 2026-10-19: "use same method in fallback
  methods to copy and paste answers back in GEVC", "still uses DOTs
  automation follow best effort"): the prompt is pasted as the swarm pastes
  a task, tagged on its last line, and `scripts/read-desktop-reply.ps1`
  waits for the reply after the tag through Windows UI Automation, then
  brings it back with ChatGPT's own Copy response button or reads Grok Bot's
  text (`server/shared/desktopReply.mjs`, one app at a time; the Chief of
  Staff webhook's reply is read from the Grok Bot window too). When that
  fails, the run waits until the owner pastes the reply. ESTIMATE shows the
  paid calls before CONFIRM START; PAUSE, CONTINUE and STOP as in the other
  tabs; EXPORT as JSONL or CSV; CUSTOM LLM TRAINING gains the source
  DISTILLED ANSWERS (class restricted). The Grok Bot computer's ask is shared
  with the social swarm (`server/shared/grokBotComputer.mjs`), and the Ask
  panel's chat call is reusable (`buildLlmChatCall`). From the phone mirror
  every removal is refused. New strings in Quebec French, Inuktitut and
  Ancient Egyptian. Guide: `docs/AI-DISTILLATION.md`.

- MLFLOW in the AI World tab (owner request 2026-10-17; ruling: all six,
  local only): six expandable sections below TENSORFLOW
  (`src/mlflowSetup.js`, routes `/api/mlflow`, `server/shared/mlflowJobs.mjs`),
  on MLflow 3.17 (Apache 2.0) in the Windows Python 3.13, everything in
  `.gev-data/mlflow/` with MLflow's usage telemetry off. MLFLOW TRACKING keeps
  every training run of the tab (the kit's PyTorch models, the TensorFlow
  jobs, CUSTOM LLM TRAINING) as an MLflow run, written through the server's
  REST API from the protocol events the job managers already read
  (`server/shared/mlflowTrack.mjs`), so GPU runs in WSL2 are tracked with
  nothing installed there: parameters, the loss by step, the held-out error
  against persistence per domain, device, licence classes and the run's
  metrics.json and manifest.json. MLFLOW UI runs the MLflow server on
  127.0.0.1 and opens it through `/api/mlflow/ui/` (from the phone mirror too,
  where removals are refused). MODEL REGISTRY registers a trained world model
  (PyTorch or Keras) or a custom LLM as a pyfunc version with CHAMPION and
  CHALLENGER aliases (`ml.gevtape.mlflow_register`, `mlflow_models`); MODEL
  SERVING serves a version (`mlflow models serve`, `/api/mlflow/serve/`) with
  one request shape for every world model; EVALUATION scores the registered
  world models side by side against persistence on the held-out days
  (`ml.gevtape.mlflow_evaluate`); LLM TRACING asks a custom LLM and keeps the
  question and answer as an MLflow trace (`ml.gevtape.llm_chat --trace`). The
  MLflow server and a served model are ended with their whole process tree
  (`server/shared/processTree.mjs`: on Windows the `py` launcher lets
  uvicorn run on otherwise). New strings in Quebec French, Inuktitut and
  Ancient Egyptian.

- TENSORFLOW in the AI World tab (owner request 2026-10-17; ruling: all
  four, Python 3.13, the GPU through WSL2): four expandable sections near the
  bottom of the tab (`src/tensorflowSetup.js`, routes `/api/tensorflow`,
  `server/shared/tensorflowJobs.mjs`). TENSORFLOW TRAINING trains a Keras
  world model (`ml.gevtape.tf_world`, `tf_train`) on the kit's bins, holds
  out the same days and scores it against persistence per domain; it starts
  as persistence, carries on from its saved model and grows to new channels.
  TENSORBOARD serves the curves of every trainer, the kit's PyTorch ones
  included, through `/api/tensorflow/board/` (the phone mirror reaches it);
  the curves are written by `ml.gevtape.board`, a standard-library writer, so
  the PyTorch trainer does not load TensorFlow. EXPORT FOR TENSORFLOW adds
  TFRecords (observed entries only), a SavedModel and a TFLite file checked
  against Keras to the licence-filtered training set (`tf_export`). POST-TRAIN
  A TENSORFLOW MODEL brings a Keras model up to date through an adapter
  (`tf_posttrain`, `ml/adapters/keras_world.py`). Jobs run on the GPU in
  WSL2 when `npm run tensorflow:wsl-setup` has set it up
  (`scripts/tensorflow-wsl-setup.sh`, `tensorflow-wsl-run.sh`: TensorFlow
  2.21 with its CUDA wheels, no sudo), else on the CPU with `py -3.13`. The
  child-process protocol moved to `ml/gevtape/protocol.py` and the adapter
  loader to `ml/gevtape/adapters.py` (both still imported through `train` and
  `posttrain`), and `torch_data` imports without torch. New strings in Quebec
  French, Inuktitut and Ancient Egyptian.

- AI World tab (owner request 2026-10-17): the LINKS section is gone, with
  its seven study-pair lines and the TICK LINK FEEDS button; the measured
  links (`MEASURED: …`, from `ml.gevtape.links`) now show last under STATUS,
  one per line, once there is a report. `src/trainingLinks.mjs` keeps the
  study pairs, which `scripts/world-tape-bin.mjs` still writes beside the
  bins, and the measured-link text; the 36 strings only the removed lines
  used are gone from the Quebec French, Inuktitut and Ancient Egyptian
  catalogs.

- Hover help in Ancient Egyptian and Inuktitut (owner request 2026-10-17): a
  mouse that rests two seconds on hieroglyphs or syllabics shows the English
  the text was translated from, in a small box above the pointer. While either
  locale is active, the i18n core keeps the English of each line it translates
  (`shownEnglish()`, values filled in, a translated value read back too; the
  latest 4,000 lines with values are kept), and `src/i18n/backToEnglish.js`
  reads anything else back from the catalog: whole lines, lines with values
  (matched against their pattern) and lines joined from translated pieces.
  `src/ui/englishHint.js` follows the pointer: mouse only, a 6-pixel rest
  tolerance, hidden on any move, click, key or scroll. Every other language,
  and the phone page, are unchanged.

- Upstream merge, 2026-10-17 (third): the 45 upstream commits after
  1df2a272, up to 93ea088f, all taken. Launch pads without coordinates stay
  unknown instead of drawing at 0°N 0°E, and a missing stage flight number no
  longer reads "FLIGHT 0" (#1186); satellite catalog numbers written in
  Alpha-5 decode (`A0000` is 100000) instead of colliding as NaN (#767), and a
  TLE set whose two lines name different satellites is skipped (#1101); one
  shared great-circle distance, `src/geoDistance.js` with `{ lat, lon }`
  points, replaces the local copies (#287); the dev server stops watching
  `.gev-cache` and `.gev-logs` (#761); dompurify, sharp and source-map-js move
  to their patched releases (#1094); nine Spanish city bike systems join the
  bike-share registry, underscores in station names read as spaces, and PBSC
  capacity counts docks, not the geofenced area; plus earthquake-record tests
  (#867) and documentation fixes (#839, #1196). Fork fits: the flight,
  military and traffic location switches use `greatCircleKm` from
  `src/geoDistance.js` (#287 removed the four-argument copies they imported
  from `routePlausible.js` and `trafficBounds.js`), and the `military-flights`
  package lists it; the dev watcher also skips `.gev-data`, where the AI World
  recorder writes its tape and models; the new watcher test builds its config
  from the isolated temp root like its neighbours. A checkout picks up the new
  package versions with `npm ci`.

- Ancient Egyptian, shown as **Ancient Egyptian**, is a new interface
  language in the language picker (owner request 2026-10-17), added the way
  Inuktitut was, the five tabs on the left included:
  `src/i18n/locales/egy.json` with all 4,525 messages in hieroglyphs, `egy`
  in `LOCALES`, `LOCALE_NAMES` and `src/i18n/fork-locales.json`, its catalog
  in `src/i18n/index.js` and `scripts/package-boundaries.json`, its
  kept-as-English list in `src/i18n/same-as-english.json`, and its notes in
  `docs/translations/egy.md` (sources, script, the dual plural, glossary).
  The language of the Old Kingdom is preferred: each word takes an Old
  Kingdom spelling from the Thesaurus Linguae Aegyptiae corpus where one is
  attested, else a later one, else Wikidata's TLA lemma. Signs come from the
  Unicode base block only, written in a plain line; Hieratic and Demotic have
  no Unicode encoding, and Coptic, a much later stage, is not used. `Intl`
  has no Egyptian plural rules, so `pluralRulesLocale()` counts Egyptian as
  Inuktitut (one, two for the dual, other), in the page and in
  `npm run i18n`; numbers and dates follow Canadian English (`1,234.5`).
  Pages in Ancient Egyptian name the fonts that carry hieroglyphs (Noto Sans
  Egyptian Hieroglyphs, which `index.html` now loads from Google Fonts and
  the browser fetches only when a hieroglyph is drawn, Segoe UI Historic,
  Aegyptus, NewGardiner), and the CCTV control row wraps for it. The
  translation is a first draft; it needs an Egyptologist's review. Spanish,
  Russian, Quebec French and Inuktitut are unchanged.

- Inuktitut, shown as **Inuktitut**, is a new interface language in the
  language picker (owner request 2026-10-17), added the way Quebec French
  was, the five tabs on the left included: `src/i18n/locales/iu.json` with
  all 4,525 messages in syllabics, `iu` in `LOCALES`, `LOCALE_NAMES` and
  `src/i18n/fork-locales.json`, its catalog in `src/i18n/index.js` and
  `scripts/package-boundaries.json`, its kept-as-English list in
  `src/i18n/same-as-english.json`, and its notes in
  `docs/translations/iu.md` (spelling, the dual plural, glossary). Counts
  take Inuktitut's three forms (one, two, other). `Intl` has no Inuktitut
  number or date data, so numbers and dates follow Canadian English
  (`1,234.5`) whatever the browser is. Pages in Inuktitut name the system
  fonts that carry syllabics (Pigiarniq, Euphemia UCAS, Gadugi, Noto Sans
  Canadian Aboriginal), and the CCTV control row wraps for it as for Spanish
  and Quebec French. The translation is a first draft, checked word by word
  against the Nunavut Hansard parallel corpus; it needs a fluent speaker's
  review. Spanish and Russian are unchanged.

- The five tabs on the left are in Quebec French too (owner request
  2026-10-17): AI RISK & TRUTH ASSESSMENT, ULTRA SECURITY PACKAGE, SOCIAL
  MEDIA ANALYSIS, OUTBREAK LOCATIONS & PREDICTED SPREAD and the ARTIFICIAL
  INTELLIGENCE WORLD TRAINING SIM, with what they draw on the globe (AI World
  predictions and market cards, the outbreak layer, Ultra photos and videos),
  the panels' corner resize grip and the POWER UP chip's count. Their text is
  marked with `tl()`, `tln()`, `msgl()` and `data-i18n-local*`, which
  translate only into the locales listed in `src/i18n/fork-locales.json`
  (Quebec French): Spanish and Russian keep these tabs in English, and their
  catalogs are unchanged. Code the server shares (the outbreak and epidemic
  summaries, the Ultra help request, the world tape) takes its words from a
  `say` argument, so a model or a message still gets English. The AI World
  row labels and licence notes, and the custom LLM's data sources and base
  models, come from the server; the tabs list them for translation, and tests
  fail when a list drifts from the server's. `fr-CA.json` now holds 4,525
  messages. Still English in every language: SST, POWER UP's device, home and
  business camera and road CCTV key sections, and what the server writes
  (model answers, a forecast's reasons). How to mark text in these tabs:
  `docs/I18N.md`, "The fork's own tabs".

- Quebec French, shown as **Français Québécois**, is a new interface
  language in the language picker (owner request 2026-10-17), added the way
  Spanish and Russian were: `src/i18n/locales/fr-CA.json` with all 2,627
  messages, `fr-CA` in `LOCALES` and `LOCALE_NAMES`, its catalog in
  `src/i18n/index.js` and `scripts/package-boundaries.json`, its kept-as-
  English list in `src/i18n/same-as-english.json`, and its notes in
  `docs/translations/fr-CA.md` (Quebec vocabulary, French spacing, plurals,
  glossary). A tag with a region is matched exactly first, and any French
  (`fr`, `fr-FR`) opens in Quebec French, the only French shipped. Dates and
  numbers follow Canadian French. The CCTV control row wraps for it as it
  does for Spanish. Russian is unchanged.

- ULTRA SECURITY PACKAGE moved from POWER UP → YOUR DEVICES to the bottom of
  the ULTRA SECURITY PACKAGE tab (owner request 2026-10-17). The package
  cards are laid out like the tab's other sections (its heading with the
  count, its notes, rows and buttons); the tab mounts them and ends them with
  itself, and they stay hidden until `/api/device-feeds` answers. Every
  control, saved field, route and rule is unchanged: how a phone or tracker
  connects, its address and login, the report-in key and lines, NEW KEY,
  SAVE PACKAGE and REMOVE PACKAGE (refused quietly on the owner's phone, as
  before). POWER UP keeps the drones, robots, marine drones and GPS trackers,
  and its count no longer includes the package. One device is followed at a
  time, so a save in either place redraws the other when it changes what
  that one shows. The SMS relay and help-network directory keys stay in
  POWER UP with the other keys.

- Tests are isolated from this machine's data, caches and private config
  (owner rule 2026-10-17: isolate a test; never move its fixtures out of the
  way). A file-access sweep of `npm test` found `previewServing.test.mjs`
  booting every provider on this checkout: each run appended two `restart`
  gaps to the world tape and rewrote the AI World job state and market files
  beside the running app. Other tests read the live Overpass, camera live-pack
  and road CCTV key files, the Ultra token key, help network and inbox, the
  private camera feed config, the integrity store and `.env`. Each now works
  in an empty temp folder (`src/tooling/isolatedCwd.mjs`, imported first), or
  passes a temp root, or both: `localProviderPlugins` and the app's Vite config
  take an optional `sourceRoot` (without one nothing changes), the camera
  server keys its stills from its own checkout, help-network pins are served
  only for the Ultra module's own checkout, and two Vite test builds load no
  `.env` (`envDir: false`). The media provenance test runs on a catalogue
  with no live packs and checks that only its two fixture hosts are asked.

- CUSTOM LLM TRAINING moved from POWER UP to the bottom of the ARTIFICIAL
  INTELLIGENCE WORLD TRAINING SIM tab (owner request 2026-10-17). It is laid
  out like the tab's other sections (its headings, notes, tick boxes, lists
  with REMOVE and buttons), the tab mounts it and ends it with itself, and it
  stays hidden until `/api/llm-training` answers. The settings, sources, runs
  and trained models are unchanged; POWER UP no longer shows the section. The
  tab's INSTRUCTIONS, `docs/TRAINING-GUIDE.md` part 4, `docs/AI-WORLD-TAB.md`
  and `DATA_SOURCES.md` say where it is now.

- Upstream merge, 2026-10-17 (second): the 44 upstream commits after
  a571142d, up to 1df2a272, all taken. The map retries the real imagery and
  terrain provider after a boot-time fallback instead of keeping OSM or a flat
  globe for the session (#1111); `geo:` URIs resolve offline in location
  search (#1071); camera snapshots call Street View fallback imagery
  historical (#1118; the fork's frame route sends the same provenance
  values); the TomTom routes refuse cross-site requests before they spend the
  daily tile budget (#973; the phone's tiles through the mirror are
  same-origin and still load); tracked aircraft publish their vertical rate
  (#718); the scene director's save status and run counts are accurate
  (#1135); fire-perimeter queries and cards handle the antimeridian (#1142);
  and rocket-launch normalization has edge-case tests (#1136). Upstream's
  #718 dropped three earlier changelog entries (FM seek, Bogotá and
  Santiago, Barcelona) by accident; this changelog keeps them.

- Upstream merge, 2026-10-17 ("True Up"): the 57 upstream pull requests
  merged into gods-eye-view main after the 2026-10-14 merge, up to a571142d.
  What came in:
  - Interface localization (#602): Spanish and Russian, an EN | ES | RU
    switch, `npm run i18n` and its catalog test. The fork's own features keep
    English text for now: their panels carry `data-i18n-skip` and their
    modules are listed in `src/i18n/fork-english-only.json`, which the
    unmarked-text check skips (every catalog check still runs). A few fork
    strings that sit in upstream's flows are translated: the startup flight
    ("Flying to {city}..."), the two whole-app voice tools' plan steps and the
    Cockpit refusal for flying to a call for help.
  - New layers: GNSS integrity with emergency-squawk highlighting (#1108,
    share token `3`) and Air quality, Canada's AQHI (#568, token `4`); the
    fork's tokens stay at `zz`, `zy` and `zx`. Panoramax as a fourth street
    level provider (#1134), dropping your own GeoJSON, KML, KMZ or GPX file on
    the globe (#1122), a Docker install path bound to 127.0.0.1 (#208), a web
    app manifest and home-screen icons (#636), Google geocoding through the
    server (#693), nine Ontario transit feeds (#634), bike share for Toronto,
    Brazil, Norway, Detroit, Pittsburgh, Aspen, Kona, Barcelona, Bogotá and
    Santiago (#641, #359, #946, #1082, #1176, #1063), a satellite cloud filter
    slider (#1084), SDR playback fixes (#1183), camera model specs (#452 with
    #645's model and manufacturer fields), `/api/cctv/media` refusing still
    cameras (#595), bounded upstream body reads (#581), changelog fragments in
    `changelog.d/` (#787) and the smaller fixes.
  - Left out: the live camera loaders for Toronto RESCU (#640), WSDOT (#644),
    King County (#645), Lithuania (#607) and Catalonia (#595). The fork's
    packs already hold those cameras, and each loader adds a per-pack camera
    cap; King County's also drops offline cameras.
  - Fitted to the fork: the AI World recorder's bike share feed keeps itself
    to 60 requests a minute, half of `/api/gbfs`'s new per-client limit (#690),
    because the registry grew from 19 to 52 systems; its PM2.5 feed is paired
    with the new Air quality layer, and GNSS integrity shows in the tab as
    STATIC until a feed records it. The voice prompt ceiling is 53,000
    characters (52,848 with both sides' tools and rules).
  - On this machine: Overpass cache entries now carry the configured
    `OVERPASS_UPSTREAMS`, so the existing cache is fetched again once (#937).
    Geocoding no longer uses the browser's Google key, which can now be
    limited to Map Tiles and the Maps JavaScript API.

- Ultra box, the phone's camera and the mirror (owner report 2026-10-16:
  TAKE PHOTO and TAKE VIDEO did nothing, and the map would not load on the
  phone). What the log and the live machine showed, and what changed:
  - The map: this PC had no Tailscale address for hours at a time (from the
    morning reboot until the early afternoon), so the mirror that serves the
    dashboard on it could not listen and nothing from the phone arrived; the
    mirror only looked again every 30 s and a restart inside that window
    cancelled the look. It now looks every 3 s, retries a failed listen
    (saying so once, then once a minute), closes the phone's sockets when it
    goes down, keeps an unanswered owner check for 15 s instead of five
    minutes, and logs each refused address. Keeping Tailscale connected on
    the PC (its "Run unattended" setting) is what keeps the phone's page up.
  - A phone that opens the mirror by this machine's MagicDNS name got the
    page but a dead Ultra box: the owner stamp binds to the address, so every
    owner route answered 403 by name. The mirror now sends a by-name request
    (302) to the address form, so an old bookmark keeps working.
  - The camera link in the box carried this machine's LAN address whenever
    the Tailscale address was missing at the listener's start, and Windows
    Firewall blocks node on the Wi-Fi's Public profile. The listener now
    lists the Tailscale address first and looks at its addresses again every
    15 s, so the link moves to the address the phone can reach without a
    restart; with no listener it hands out no link at all.
  - The box's status line said LIVE VIDEO as soon as a button was pressed,
    while the command only waited for a phone page that was not open (the
    page polls every second; the box only queues the press). It now says LIVE
    VIDEO only while the page is polling; otherwise ASKED with what is
    missing (the page, the listener, or this PC's Tailscale address), NOT
    TAKEN once a press has waited fifteen minutes (it is dropped rather than
    fired whenever the page opens), and TAILSCALE · THIS PC HAS NO TAILSCALE
    ADDRESS while the mirror is on and the listener has none. The phone side
    is unchanged: the page needs the chrome://flags "Insecure origins treated
    as secure" entry for the Tailscale addresses (Mirror README) to take the
    still itself; without it the page offers one tap.
  - With two phones saved (two Ultra packages), a press went to whichever
    phone's tracker app reported last, and so did the camera link. A CELL
    select above the camera buttons now picks the phone (owner request
    2026-10-16; kept with the phone model, route `/camera-cell`); AUTO goes
    to the phone whose camera page is open, else the last reporter, and the
    link names the package it is for.
  - No page needed (owner request 2026-10-16): with no camera page open on
    the chosen phone, a press goes to the phone's camera app instead (IP
    Webcam on port 8080, DroidCam on 4747, as the box already tried once).
    TAKE PHOTO pulls one still and keeps it as the photo; TAKE VIDEO reads
    the app's stream for the recording time, shows it live on the map card
    (LIVE VIDEO · CAMERA APP) and keeps its first frame, since this machine
    has no video encoder to write a clip with. When neither answers, the box
    says so and names both ways.
  - Checked end to end on the owner's phone over Tailscale (the debug bridge
    only to read the page): the page is a secure context with the flag set,
    the live camera runs, a press from the box is taken within seconds and
    the still is stored and listed.
  - Also: the AI World job state no longer declares `selection` twice (an
    esbuild warning at every start).
- Fixed, AI World tab (2026-10-16): the running job binned only the newest
  finished day, so backfilled history (thirty days of earthquakes from
  `world-tape:backfill`) and any day the server slept through at midnight
  were never binned, and the world model kept saying one day recorded.
  Every finished day with tape and no bin is now binned, oldest first and
  one day at a time, and `learning.daysBinned` counts them (LEARNING shows
  the binned days when they exceed the recorded ones). The world model is
  launched only once three binned days exist (two to train on, one held
  out); until then the TRAINING line reads WAITING with what it needs,
  instead of a torch process starting and failing every fifteen minutes and
  STATUS showing ERROR. A trainer that does fail is tried again when a new
  day is binned. `docs/AI-WORLD-TAB.md` lost its duplicated paragraphs and
  now describes the 42-asset MARKETS feed as it is.
- Fixed: three leftovers of the 2026-10-14 upstream merge that failed five
  unit tests. The NYC DOT camera pack's 250-camera cap
  (`DEFAULT_NYC_MAX_SOURCES`, `CCTV_NYC_MAX_SOURCES`, the borough anchors
  and a `prioritizeSources` that no longer existed, so the pack could never
  load) is gone: once enabled, every online NYC camera loads and the area
  cap bounds what is served, as for every other pack. Mapillary's orbit
  guard is back: no overview dots are fetched or drawn from orbit (owner
  ruling 2026-10-09); the shared line coverage takes `overviewDots`. The
  right rail's merged-in test asserted the one-box "exclusive" mode the
  fork turned off (owner ruling 2026-09-27); it now checks the fork's rule:
  the other tabs stay in reach, and a panel an older version auto-collapsed
  is released once the HUD is away.
- OpenRouter's default model is NVIDIA: Nemotron 3.5 Super VL (free) (owner
  ruling 2026-10-16; `nvidia/nemotron-3.5-super-vl:free`, 120 B parameters
  with 12 B active, replacing Nemotron 3 Ultra of 2026-09-27). It is asked
  the way NVIDIA's own sample call asks it: thinking on, temperature 1,
  top_p 0.95, seed 42, and a 16,384-token budget so the thinking leaves room
  for the answer (`MODEL_SAMPLING` in `server/providers/llm/ask.js`). The
  same settings apply to OpenRouter's paid id for the model and to NIM's
  `nvidia/nemotron-3.5-super-vl-120b-a12b`, which the NVIDIA NIM MODEL box
  now suggests. On NIM the chat template switches the thinking on, so no
  `reasoning_effort` is sent. Every other model keeps temperature 0.3 and
  the usual budget. The panel still shows the finished answer only: the
  upstream call is not streamed, and the thinking is not shown. Checked
  live: OpenRouter answered in 1.8 s and an Overview-style question in
  10.5 s, at no cost; NIM answered in 1.1 s.

- POWER UP · CUSTOM LLM TRAINING: the default base model is Qwen3.5-0.8B
  (owner ruling 2026-10-16; `Qwen/Qwen3.5-0.8B`, Apache-2.0, 1.7 GB, trains
  on the GPU alone). Qwen3.6-35B-A3B is the large option (owner ruling
  2026-10-16, "use Qwen3.6-A3B"; `Qwen/Qwen3.6-35B-A3B`, Apache-2.0, about
  72 GB). A list under the base box offers both, says which are on this PC,
  and any other id or folder can be typed. A base is found in
  `.gev-data/llm/base/<name>`, the Hugging Face cache or a named folder, and
  never downloaded by the app; untouched settings on the earlier default
  move to the new one. Checked on this PC: Qwen3.5-0.8B trained on the GPU in
  84 s on a small set (held-out loss 4.43 → 0.08), and the trained model
  answered from it.
  - A base too big for the GPU is split across GPU and RAM, with gradient
    checkpointing (`--placement auto`; `gpu`, `split` and `cpu` force one).
    A base that fits neither together is refused.
  - LoRA now also adapts the gated-delta linear-attention projections
    (`in_proj_qkv`, `in_proj_z`, `out_proj`) that most of Qwen3.6's layers
    use.

- Dashboard boxes resize from a corner on desktop (owner requests
  2026-10-16). Every box in the left stack has a grip at its bottom-right
  corner, and every box on the right rail has one at its bottom-left: that
  rail is anchored to the screen's right edge, so the box grows onto the map.
  Drag to set the width and height, use the arrow keys (Shift for bigger
  steps), or double-click for the box's own size. A size stays on screen,
  is fitted again where a box opens, and is remembered per box in this
  browser (`gev:panel-size:<panel id>`). A floating CCTV or Street Level
  window keeps its own edge resizing. Phone-width layouts are unchanged
  (`src/ui/panelCornerResize.js`, `panel-resize.css`). Open, the AI World tab
  is now 520 px wide instead of 360.
- AI World tab, financial assets and price moves (owner request 2026-10-15).
  FINANCIAL ASSETS records 42 assets every five minutes:
  - currencies and the dollar index;
  - US 5-, 10- and 30-year yields;
  - WTI, Brent, natural gas, gold, silver, copper, wheat, corn, soybeans,
    gasoline, heating oil, jet fuel and kerosene;
  - the S&P 500, Dow, Nasdaq, TSX, FTSE, DAX, CAC 40, Nikkei, Hang Seng,
    Shanghai, Sensex, ASX 200 and Bovespa;
  - the VIX, Bitcoin and Ether.

  Yahoo Finance is read 20 symbols a request. The Twelve Data key now goes in
  a header, not the address. Each asset carries the place its benchmark is
  set (`src/marketAssets.mjs`, `assets.json` beside the bins). PRICE MOVES
  draws the world model's predicted move there: a dot and a card on the
  world-overlay host, green up, red down, biggest move first. The FINANCIAL
  ASSETS list shows each quote with its predicted move. Not advice.

- AI World tab, military travel left out entirely (owner request
  2026-10-15). The flights and local ADS-B feeds drop every airframe the
  app's military list names before recording, and hold their poll (an error,
  so the hour is not read as quiet) when no list newer than 6 hours can be
  had. AIS military vessels (ship type 35) are never recorded. The bins'
  empty `military` mobility column is gone, as is the track model's
  military kind.
- AI World tab, measured links. `ml.gevtape.links` measures every recorded
  channel against every asset's hourly returns, from 24 hours before to 24
  hours after, after each day is binned. It fits on the earlier hours, checks
  on the later ones, and applies a false-discovery rate. LINKS shows the
  strongest links in plain words, and each study pair's best one. A
  correlation is not a cause.
- AI World tab, post-training (owner request 2026-10-16: "update existing
  World models via Post training to keep the most up to date"). The world
  model meeting new channels (a new layer or asset) is now grown, keeping
  what it learned (`models.grow_world_model`), instead of starting over.
  POST-TRAIN keeps another world model up to date through an adapter
  (`ml.gevtape.posttrain`; template `ml/adapters/kit_world.py`, owner adapters
  in `.gev-data/ai-world/adapters/`): now, or daily on new data, scored on
  held-out days before and after.
- AI World tab, for someone training a new model of their own:
  - `ml.gevtape.world_env.WorldMarketEnv`, a reinforcement-learning
    environment over the recorded hours (data layers in, asset weights out,
    time-split train and test, imagined episodes with any world model);
  - `ml.gevtape.export`, a self-contained, licence-filtered training set
    with its `DATASET.md` card;
  - an INSTRUCTIONS block in the tab, and `docs/TRAINING-GUIDE.md`.
- POWER UP, CUSTOM LLM TRAINING (owner requests 2026-10-16). Pick a base
  model already on this PC (default Qwen/Qwen3-0.6B; nothing is downloaded
  but the custom URLs). Tick the data sources: recorded headlines, asset
  prices, headlines with next-day moves, measured links, hourly readings,
  custom URLs and local files or folders. Then INITIALIZE TRAINING:
  - the URLs are fetched, public https only, every redirect checked;
  - a dataset is built, with one example in twenty held out;
  - LoRA adapters are trained, with PAUSE, CONTINUE and STOP;
  - the held-out loss is shown before and after.

  POST-TRAIN FROM continues an earlier model, and POST-TRAIN DAILY
  post-trains it on what was recorded since. Routes `/api/llm-training`. The
  owner's phone may add and run, never remove (`server/shared/llmTraining.mjs`,
  `ml.gevtape.llm_data`, `ml.gevtape.llm_train`, `ml.gevtape.llm_chat`,
  `src/llmTrainingSetup.js`).

- Fixed: the news-URL feed followed redirects blindly, so a public page could
  send the request to an address on the owner's network. Redirects are now
  followed by hand, each address checked after DNS
  (`server/shared/publicFetch.mjs`). Also fixed:
  - observed weather never recorded anything (a wrong import path, caught
    silently);
  - a blank prediction was drawn as 0;
  - three AI World tests had fallen behind the feed list and the bin files.

- CCTV, Toronto and Catalonia frames (owner request 2026-10-15). Toronto's
  `ComparisonImages/loc<n><direction>.jpg` addresses are 2016 reference
  stills (Last-Modified June 2016), not frames. Each camera's four direction
  rows become one entry on its live view, `CameraImages/loc<n>.jpg`. In the
  Canada pack that is 955 rows into 248 cameras; 247 of them are already
  live in the inventory pack, so the two share one still and show once. In
  the inventory pack, 188 stills of cameras it already lists live go, and 7
  cameras become live entries. All 318 answered live (HTTP 200) on
  2026-10-15. Catalonia SCT's `RenderService` links (196, each of 98 cameras
  listed twice) never loaded over https: that host's TLS fails in Node
  (`ERR_SSL_DH_KEY_TOO_SMALL`), and it redirects to plain http anyway. They
  now name the frame directly,
  `http://mct.gencat.cat/mct2bo/TransitCamera?nom=<id>` (all 98 answer, 38
  showing the operator's "no images" card while offline), refreshing every
  3 minutes. A Terrassa link lost its trailing `%20&#13;`. The catalogue
  applies the same rules to every source at load (`liveStillUrl` and
  `decodeNumericEntities` in `cctv/normalize.js`, ported from upstream
  #595), so a pack that still carries an old link is fixed too. Not ported
  from #595: the `/media` video-only guard, since the panel still links
  stills through `/media`.

- Share links: the fork's own layers moved to the top of the token range,
  so a new upstream layer can never take one of their tokens again (owner
  request 2026-10-15). Your Devices `5` → `zz`, Private CCTV Cams `3` →
  `zy`, Outbreak `4` → `zx`; upstream counts up from the free digits and
  `00`, the fork counts down from `zz` (`FORK_LAYER_STATE_IDS`,
  `nextForkLayerStateToken`, `npm run layer-token:next -- --fork <id>`).
  The digits freed go to upstream's GNSS integrity (`3`) and air quality
  (`4`) at the next merge. Saved layer state keeps layer names, so nothing
  saved changes. A share link made before this with one of those three
  layers on no longer restores its layers (an unknown token voids the whole
  layer list, by design); after the merge, `3` and `4` in such a link open
  upstream's layers instead.
- CCTV: a CCTV window minimizes to the rail. Collapsed, its tab docks in the
  right rail with the dashboard's other tabs, the same size and never over an
  open box (before, it stayed on the map at the width it was resized to).
  Opened, it comes back as the window where it was, at the size chosen for
  it; pulled out of the rail, the minimized tab opens where it is dropped.
  Open, it moves and resizes from every edge as before
  (`panelPositionControls.js` `minimizeToRail`, `controls.css`).
- ARTIFICIAL INTELLIGENCE WORLD TRAINING SIM (owner request 2026-10-13): a
  new left tab, last in the stack, to train world models on the Outbreak sim
  plus every live feed. TRAIN ON lists a tick box per data layer plus NEWS
  EVENTS, POPULATION DEMOGRAPHICS, OUTBREAK SIM EPISODES and YOUR DEVICES,
  with ALL; INITIALIZE (after an estimate), PAUSE / CONTINUE, STOP, and
  DELETE, which lists what it would remove and deletes only that, never from
  the owner's phone (`pc-only`). Routes `/api/ai-world/*`
  (`server/providers/aiWorld.js`); the world tape records each ticked feed
  through the app's own API with its licence class
  (`server/shared/worldTape*`); sim episodes come from a frozen world graph
  on worker threads (`scripts/outbreak-world.mjs`,
  `scripts/outbreak-dataset.mjs`); training and prediction run `ml/`
  (Python, `py -3.13`); PREDICTIONS draws each ready domain on the globe
  (`src/aiWorldOverlay.js`). AREAS holds the places cameras, traffic, news,
  imagery and street level record around (ADD VIEW AS AREA takes the middle
  of the map; REMOVE is the PC's alone); YOUR DEVICES records every personal
  feed. Camera stills go through `/api/cctv/frame/<id>` and its 511 host
  budget (the catalogue now names each still's `budgetHost`), at most the
  nearest 1,000 per area within 50 km, never a school, university, college or
  library camera. STREET LEVEL also records per-image Mapillary metadata
  (`kind: 'image'`, at most 32 searches an area a day, no pixels) through a
  new cached, same-site route `GET /api/mapillary/images?bbox=w,s,e,n`
  (boxes ≤ 0.05°, the token only in an `Authorization` header to
  `graph.mapillary.com`); FLIGHTS records hourly under anonymous OpenSky and
  tags OpenSky rows with `auth`. The Wind layer's GFS proxy gained opt-in
  `humidity` (2 m specific) and `precipitation` (time-mean rate) overlays,
  which the tape records. The calibration on real epidemics
  (`ml.gevtape.calibrate`) runs from the tab once the outbreak model and the
  real data exist. Data lives in the gitignored `.gev-data/`
  (docs/WORLD-MODEL-DATA.md, docs/AI-WORLD-TAB.md), which the dev server
  neither serves nor watches (it had been readable as static files).
- Outbreak EPIDEMIC MODEL, for world models: optional `tape` (each run as an
  episode: state of every country and 5,000 tracked places each day,
  interventions exactly and as features, every infected leg, first events),
  control of the three decisions the model makes (window, per-place
  switches, border flags; a run's own logged decisions replay it byte for
  byte), `stream` (xoshiro128** keyed streams for datasets; the box keeps
  mulberry32) and `drivers` (recorded humidity, departures, trains and
  transit service: `season`, `travel`, `commute`). A day's control may also
  set the magnitudes — lockdown level, travel-ban share, tests a day and
  the campaign's doses a day — logged exactly (`controls_magnitudes`) so a
  replay stays byte for byte; a steady dose rate given each day vaccinates
  exactly as the closed form does. All absent by default, and then
  bit-identical (the golden master). The network assembly moved from the
  route to `server/shared/outbreakEpidemicWorld.mjs` unchanged.
- Sim datasets: `--drivers` starts scenarios on days the world tape binned
  and runs them under the conditions recorded then; `--from-export` makes a
  box run saved with DOWNLOAD RESULTS the base of a sweep (its pathogen,
  places, window and scan flights on the frozen world, the policy and random
  stream varying). DOWNLOAD RESULTS now keeps the scan's flights. The random
  policy also explores the magnitudes, from its own generator; the
  closed-loop environment takes them in its actions.
- World tape tools: `npm run world-tape:bin` (hourly features per tracked
  place; weather sampled from the recorded GFS and ECMWF grids, trains by
  the transit layer's own modes; each aircraft, vessel or vehicle counted
  once an hour, whatever the polling), `world-tape:backfill` (USGS
  catalogue, FIRMS archive, the NOAA GFS archive on AWS, NHC HURDAT2 best
  tracks, past VIIRS images of the AREAS),
  `outbreak:real-data` (OWID COVID-19 and OxCGRT policy, CC BY 4.0, in the
  same schema), `outbreak:env` (a closed-loop environment on stdio for
  reinforcement learning).
- Outbreak EPIDEMIC MODEL: a leg that lands within the hour it boards now
  lands the next hour (owner ruling 2026-10-13). Each simulated hour handles
  its landings before its departures board, so a half-hour train, a
  20-minute hop, or a short flight in a window that starts past the hour
  (the box's `now − d days`) was filed under an hour already read. Those
  infected travellers stayed in transit for good, and the place was never
  reached that way. Dated flights and daily routes now land at
  `max(h + 1, …)` (`src/outbreakEpi.mjs`). Results change for short legs
  only; every longer leg gives the same result on the same seed. A golden
  master (`src/outbreakEpiGolden.test.mjs`) now pins the full result of a
  20-scenario matrix (`src/testSupport/outbreakEpiMatrix.mjs`), the guard
  for the world-model work.
- OPENAI BOT SWARM / OPENAI DOT SWARM without an OPENAI DOTS key (Social
  Media, Outbreak SOCIAL SEARCH, and CONFIRM ULTRA TOKEN SKILLS) copies
  the ChatGPT task, opens ChatGPT, and pastes it into the focused composer
  and sends it (`POST /api/social/openai-dots/open` with
  `{ paste: true, text }`), the same last-resort as GROK BOT SWARM. The
  server writes the task to the clipboard itself (stdin to
  `scripts/paste-openai-dots.ps1`). Window hunt covers ChatGPT Classic and
  ChatGPT (EnumWindows, because MainWindowHandle is often 0). OPEN CHATGPT
  still posts `{}` and only opens. Swarm buttons still do not POST the
  Chief of Staff webhook.
- GROK BOT SWARM without a key or computer (Social Media, Outbreak SOCIAL
  SEARCH, Ultra, and CONFIRM ULTRA TOKEN SKILLS) still copies the Chief of
  Staff task and opens Grok Bot, and now pastes that task into the focused
  Grok Bot composer and sends it (`POST /api/social/grok-bot/open` with
  `{ paste: true, text }`). The server writes the task to the clipboard
  itself (stdin to `scripts/paste-grok-bot.ps1`) so a phone-mirror share
  sheet is not mistaken for the PC clipboard. The paste waits for Grok Bot
  to come to the front (2.5 s after open, then the window, then the
  composer) and sends Ctrl+V / Enter with SendInput from an STA PowerShell
  that is not CREATE_NO_WINDOW (a hidden console cannot inject keys). The
  PowerShell `-File` path is quoted so a repo folder with spaces still
  runs the paste script. Grok Bot stays HWND_TOPMOST until after Enter so a
  Chrome window in front does not eat the click; clicks use SetCursorPos in
  the same DPI space as the window (150% DPI SendInput ABSOLUTE was landing
  in the front app). OPEN GROK BOT still
  posts `{}` and only opens. Swarm buttons still do not POST the Chief of
  Staff webhook. `grokbot://` links still cannot carry a prompt.
- Ultra: CONFIRM ULTRA TOKEN SKILLS sends GROK BOT SWARM, OPENAI DOT
  SWARM, or LLM. LLM asks every ready Ask-panel model POWER UP has a key
  for (`GET /api/llm/providers`, `POST /api/llm/ask`), or one named model
  when the list has more than one. The Grok Bot computer / clipboard task
  is the short Chief of Staff check (sites, today, the person, short
  rules, and "Is this token Skill claimed trust worthy?"). Per-bot swarm
  prompts stay the longer public-page rules.
- Ultra: CONFIRM ULTRA TOKEN SKILLS sits below the token REMOVE rows and
  above HELP NETWORK. Apps to search are selectable options filled from
  the known sites (LinkedIn, X, GitHub, Facebook, and the rest).
- Ultra: CONFIRM ULTRA TOKEN SKILLS takes a pasted Ultra Token and decrypts
  the skills it carries (a clear `.s.` suffix on this page; an encrypted
  `.e.` suffix with this machine's token key). The form has Alias/AKA under
  the name. Verdicts are shown, not kept. The details help the bots or LLM
  find the right person.
- Ultra: CONFIRM ULTRA TOKEN SKILLS. The button sits below the token REMOVE
  rows and above HELP NETWORK. The form takes the skills to check, and optional
  details to find the right person: name, location, age, male/female/other,
  profession, their URLs and the apps to search. GROK BOT SWARM or OPENAI DOT
  SWARM sends one bot each to LinkedIn, X, Facebook, Instagram, Threads,
  TikTok, licence registries, and news and the web, plus one for their own
  links and apps (`POST /api/social/swarm/skill-check`). Without a Grok Bot
  key, the whole check goes to the Grok Bot computer, or the Chief of Staff
  task is copied and its pasted report is read back. Each skill comes back
  CONFIRMED, NO CONFIRMATION or REJECTED CLAIM, with the public links behind
  it. Finding nothing is never a rejection, a verdict with no link counts as
  nothing found, and a contradiction wins over a confirmation (marked MIXED).
  The verdicts are shown in the form. A last check kept on a home-list
  row (`config/ultra-network.json`) still shows on that row. The details typed in
  are only sent with the press and are never kept. The bots check the
  claimed skills only, read public pages only, never sign in, and never
  report anything else about the person; age and sex only tell people with
  the same name apart. Costs: one search request per bot on the swarm's own
  key, 8 or 9 a check.
- Outbreak tab: the yellow boat/vehicle reach circle from a northern
  outbreak (Irkutsk) stops at the south pole, in Antarctica. Train and road
  circles are unchanged: they still grow to the far-side antipode. The boat
  ring used to close on that antipode too, which for Irkutsk is southern
  Chile.
- Outbreak world rail: the crossing kernel (where two lines meet) can run on
  an NVIDIA GPU. `node scripts/build-outbreak-rail-cuda.mjs` (or
  `npm run outbreak:rail-cuda`) builds `native/outbreak-rail-cuda/rail_cross`
  when nvcc is present. The world-rail worker uses it for 4096+ pairs; a
  missing binary, `GEV_OUTBREAK_RAIL_CUDA=0`, or a failed spawn stays on the
  same CPU path. The rest of the graph (snap, joins, Dijkstra) stays on CPU.
- Outbreak tab: a new SCAN TRAVEL drops leftover roads, rail and assumed air
  traffic from the last run at once (the same drop as CLEAR DATA), so they
  cannot stay on the map or come back under the new run; PLAY and MAP FUTURE
  SPREAD grey out while a scan, search or epidemic run is working; world-rail
  progress stays on the travel note while SCAN DONE holds the status line;
  SOCIAL SEARCH names every outbreak location.
- Outbreak tab: the spread moves smoothly along the roads and rail on the
  map, in PLAY and MAP FUTURE SPREAD alike. Each piece of a line lights at
  the reach its far end is reached at, not all of its band at once (past
  48 h a band of the roads and rail after a landing spans 6 hours, past 10
  days a whole day, so the map stood still for several steps and then jumped),
  and between steps the lit edge slides forward frame by frame instead of
  jumping. Still never lit before the spread gets there.
- Outbreak tab: the reach circles keep growing all the way round the globe,
  past the south pole, closing in on the far side of the Earth, instead of
  stopping at 10,000 km, a quarter of the way round.
- Outbreak tab: every rail line on the globe is now found once in the
  background (OpenFreeMap z8, about 20,000 land tiles, cached on disk, 6 at a
  time, progress shown) and joined into one world network. Rail lights by
  reach from every outbreak and every landing across the whole network
  instead of stopping at 500 km or 200 km, with finer z10 detail kept within
  100 km. Rail is drawn only orange once reached: never grey, no backdrop of
  the world's rail, and each band lights only once the spread has passed it,
  so no rail shows at the start of a run before the spread gets there; each
  piece is banded by its far end, and rail and roads after a landing are cut
  at every hour band, so no part of a piece lights hours early. Rail and
  roads round an outbreak location start only once the spread has got from
  the location to them at road speed. CLEAR DATA
  removes every lit road and rail line, and an air-traffic answer still on
  its way when it is pressed no longer brings the old flights back. Roads out of a landing airport
  light up green. The epidemic model now carries rail travellers between the
  places rail connects (national rail passenger-km, World Bank; P1P2/D along
  the line, Zipf 1946), and towns on rail far from airports become places.
  Until the world network is ready, rail works as before.
- Outbreak tab: FIND FUTURE SPREAD LOCATIONS now looks the full 30 days ahead
  by default, in windows (24 h, 48 h, 3, 7, 14 and 30 days), and a menu beside
  it picks a shorter reach; places past 48 h assume each route flies daily.
  RUN EPIDEMIC MODEL, DOWNLOAD RESULTS and DOWNLOAD CSV sit on their own row
  below the model settings, at the same size. The results list, log, CSV and
  JSON carry every place reached, with no limit, and the whole result is kept
  across a reload. Only one yellow boat-reach ring shows on the map at a time,
  as an outline with nothing inside.
- Outbreak epidemic model: an optional second strain (seeded on a chosen day
  and airport, with its own transmissibility, severity and cross-immunity,
  replacing drift and takeover when on), a paired comparison against fewer
  measures using the same random numbers (infections, deaths and hospital peak
  averted, with intervals), Rt from the runs on the model's own generation
  interval, a time limit that now stops a run cleanly instead of failing, a
  blue ring on the map where beds run short in most runs, and voice that lists
  every control of one box (up to 150). With the new options unset, results
  are unchanged.

- Mirror of PC GEVC on Cell: your own phone over Tailscale now has every PC
  function, writes included: saving POWER UP keys, road CCTV keys and social
  logins, the Ultra box (tokens, contacts, number, home list, SEND HELP,
  STAND DOWN), private camera and device settings, CCTV alignment saves,
  ChatGPT OAuth voice and `/mcp`. The mirror stamps each request from a
  device Tailscale names as yours with an in-memory token and its own
  address, and writes still need the exact Origin and JSON. By owner ruling,
  removing or deleting anything stored on the PC stays PC-only: from the
  phone it is refused with no message (403, `X-GEV-Removal: pc-only`,
  `{"removal":"pc-only"}`) and the item stays as it was. On the phone, hold the mic
  to talk, double-tap where the PC double-clicks, long-press a panel header to
  move it, and twist two fingers to turn a CCTV thumbnail. Copy falls back
  when the clipboard is blocked, downloads finish before their link is
  released, and voice and location errors on a plain-http page point to the
  chrome://flags setting. Fonts, sizes, buttons and tap areas are unchanged.

- Outbreak epidemic model: hospital and intensive-care occupancy with bed
  shortages, recovered and waning immunity, vaccination (prior coverage and
  campaigns), susceptibility variation, per-place restriction triggers with end
  dates and compliance fatigue, country border policies and imported-vs-local
  cases, two-way commuting, local departure times, hub transfers, testing
  capacity, peak and cost lines, Monte-Carlo intervals, a random-seed box and
  JSON/CSV export. Random streams are now per run, so seeded results differ
  once from earlier builds.

## [Unreleased]

- No more "an image is a URL, SVG, blob, canvas or atlas slot" in the console
  while transit vehicles turn into views of their models: a vehicle draws its
  flat glyph until the icons have moved to the GPU (Sameh Khamis,
  @samehkhamis, #2176).
- A tracked aircraft's trail no longer stalls the globe for up to a second
  every few seconds: as it grows, only its newest line is drawn again, not the
  whole trail. A dense trail (a fix every few seconds over hours) rebuilt all
  its lines each time the aircraft passed a report or its track was read again
  (Sameh Khamis, @samehkhamis, #2174).

## [0.4.0] — 2026-12-03 — Ask the Globe, Ride a Satellite, Tell a Story

- A helicopter's box keeps its shape as its rotor turns, instead of being sized
  from another aircraft's model on two of every three rotor frames; and a
  selected card, its leader and its box no longer shake a pixel while the view
  holds still (Sameh Khamis, #2140).

- `resolve_area` outlines a US city by its plain name: "San Francisco",
  "Austin" and "Denver" were refused because the boundary source "did not
  verify the administrative level". A bundled outline now says which level of
  unit it is (a Census place is a city), and a natural request takes a place
  at whatever level it is (Sameh Khamis, @samehkhamis, #2136).

- Find a selected vessel's photo on Wikimedia Commons by its IMO number or
  MMSI, and say "Looking for a photo…" or "No photo available" in the Context
  card's Photos view for vessels and aircraft (samehkhamis, #2135).

- A named city, county, state or neighbourhood is outlined by the boundary the
  geocoder found, not one matched by name: "Kathmandu" draws the metropolitan
  city, not the district of the same name. Place search answers carry the
  OpenStreetMap element they are (Sameh Khamis, @samehkhamis, #2134).

- A city's outline is never a numbered ward inside it: "Kathmandu" drew ward
  Kathmandu-28. Number words now count when names are matched (Sameh Khamis,
  @samehkhamis, #2130).

- Following an aircraft in busy airspace draws more frames a second: dimming the
  icons beside it no longer works out where every aircraft in the world is on
  screen (samehkhamis, #2122).

- Brackets and callouts are kept off the HUD by erasing its regions once, not by
  a full-screen clip for each: panning a busy map and the Cockpit draw more
  frames a second (samehkhamis, #2121).

- The Cockpit camera stays with its aircraft on a slow page, where it fell
  further behind every minute, and moves on every rendered frame instead of at
  most 20 times a second (samehkhamis, #2120).

- At a past time an aircraft is on the ground, and at its altitude and speed,
  when its own fixes say, so one landing is no longer drawn on the ground a
  minute early (Sameh Khamis, #2109).

- Google 3D tiles refused in a burst (403 or 429) are asked for again, so a
  blurry area sharpens by itself instead of staying blurry until a reload
  (Sameh Khamis, #2108).

- Following an aircraft over 3D tiles with an application's camera controller
  runs at a higher frame rate: the ground under the camera is read when it has
  moved, not on every frame (Sameh Khamis, #2107).

- Aircraft at a past time keep a fix every 5 seconds, not 20, with its reported
  track, so a circling helicopter flies its circles, and a selected aircraft's
  loaded history is drawn along its turns (Sameh Khamis, #2101).

- KartaView photos open and step in about a second again: every photo, and
  the check that a photo still exists, goes through KartaView's image proxy,
  as its storage hosts no longer answer browsers (each photo waited 8–15 s
  before). A photo with only its full file or only its thumbnail is shown
  (Sameh Khamis, #2088).

- An aircraft and its trail follow one path: no Catmull-Rom; reports the biarc
  cannot join are joined straight, and an aircraft drawn between two reports
  faces along its motion once they are clearly apart, helicopters included
  (Sameh Khamis, #2087).

- Voice: turning the radio on says which call plays a station, and an
  unreadable time names dayOffset (Sameh Khamis, #2086).

- Voice: "take me to Boston" goes to Boston; fly_to_location takes the place by
  name, and turning the Radio layer on says nothing is playing (Sameh Khamis,
  #2085).

- Street-level cones sit at heights read once instead of clamped to the
  ground, so stepping through photos over 3D tiles no longer stalls frames
  for seconds (Sameh Khamis, #2084).

- Radio replies are the model's own words: it no longer repeats a scripted
  "Turning on the radio" (Sameh Khamis, #2082).

- The radio tool says what each action does: play and select start sound,
  enable and disable only show or hide the stations (Sameh Khamis, #2080).

- Voice stays open while Radio plays: Radio is muted while you or the
  assistant speak, a reply is owed or a tool runs, and fades back in once voice
  is quiet (Sameh Khamis, #2079).

- Voice reads "yesterday" as a move back one day, and a fly-to that names a
  place that is not a city preset searches it as a place name (Sameh Khamis,
  #2075).

- Voice answers ordinary area, city and history questions: a plain count over a
  named area or radius on a layer that loads around the view answers with the
  live feed's count and says what it covered; city counts fall back to the
  Nominatim outline; a preset with a different place name searches that name
  near the preset; a field the current-state layers lack says they hold no
  history (Sameh Khamis, #2074).

- Voice runs the tool calls of one reply in the order the model made them,
  each after the one before it has answered, and asks for one follow-up once
  the last has finished. Before, they started together, so "turn on rain
  radar and go back a day" moved the time before the layer was on. Each
  reply keeps its own order when replies overlap. A call not finished 35
  seconds after it started (time spent waiting for an earlier step does not
  count) no longer holds the calls after it or the follow-up: if it has not
  answered by then, it is answered as still running, its own result, if it
  comes, is not sent, and the calls waiting for it go ahead. A call still
  waiting well past that is answered as not run and does not run. A call
  cancelled, or a voice session reset, while it waits its turn does not
  run, and the follow-up is told about the first call that failed, was not
  run or was still running, even when a later one completed
  (Mazeyar Moeini Feizabadi; Sameh Khamis, #2066).
- Cockpit entry on a named aircraft searches every loaded aircraft: a busy sky
  holds more than the first 2,000 it read, so an aircraft voice had just
  selected could come back as not loaded. `track_entity` naming an aircraft,
  vessel or satellite layer that is off turns it on and searches it (Sameh
  Khamis, #2066).

- Restore the cockpit’s left panel for aircraft and satellites, with Previous,
  Next, Closest satellites and a collapse button in the orbital view. The
  Contact card lists nearby airline flights (major passenger carriers from
  every region) for a Live Flights aircraft and says "Contact data
  unavailable" for a military one. The bridge radar moves to the left, steps
  between civilian vessels with Previous and Next (Previous skips vessels it
  cannot select now) and lists the nearest ones beyond its range. Cockpit Radio
  uses the shared mini player and station list, with distances from the
  ridden satellite. Flights and Local ADS-B list aircraft overhead within the
  Overhead range, count those past the first 20, and count them, with the
  aircraft in view, on a folded Flights card and its category bar; a satellite
  without a known sensor uses the Context radius. Context keeps its worldwide
  summary whenever nothing is selected and opens a new pick at the top. Showing
  the summary can fill an empty provider cache once per 30 minutes per layer
  on a self-hosted server
  (the camera catalog, the CelesTrak core groups and, with OAuth credentials,
  one OpenSky snapshot). Vessel cards show type, speed, course and destination,
  and their Nearby rows show type, speed and destination; the selected item's range ring is a dashed
  amber line centred on the drawn aircraft; the flown part of a route is
  filled; layer suggestions are switched off for now. The tactical HUD's
  bottom-right readout lines up with the bottom-left one again, without the
  4rem lift (manjunath22466, #2065).

- After a count within a radius of a given place, a follow-up sorted by
  distance keeps measuring from that place to the same point the first
  answer used (a fire's `analystPoint`), not from the view centre to where
  the record is drawn (German, @gekh, #2064).

- Air quality reads the ground under at most the 40 station dots nearest the
  view's centre, one read every 200 ms and none from above 200 km, so a
  tilted regional view with flights and satellites on no longer queues
  seconds of ground reads (samehkhamis, #2059).

- Google 3D tile requests carry the current token after a renewal instead of
  being refused once first (Sameh Khamis, #2057).

- Voice tools report what they found so the model can choose the next step: a
  named place found only far from the view comes back with its full name and
  distance (flyTo places it), a failed arrow or route says nothing was
  measured, an outline with no source says the mark stays a point, Cockpit
  entry with nothing tracked lists the nearest loaded aircraft (or says the
  layer is off) and can name the aircraft to ride, also while already in the
  Cockpit, an empty in-view question counts the matches outside the view, and
  pausing a radio that is not playing succeeds; applications can supply
  annotations' outline lookup (Sameh Khamis, #2056).
- Voice prompt, tool and follow-up text describes what tools and results mean
  instead of scripting when to call them: a question on a layer that is off
  names `enableLayers: true`, which turns the layer on and waits for its first
  data in the same call; a count beyond the view on the flights or vessels
  layer names the `aircraft_in_area` or `vessels_in_area` call for that area,
  and both are offered to voice; place names in route, weather and nearby
  lookups are looked up near the current view (Sameh Khamis, #2056).

- Turning Air quality on no longer holds the page for seconds with 3D tiles
  on. The layer reads the ground under the station dots in view one at a time,
  keeps each height, and stands the dots and their labels on it, instead of
  each clamped dot reading the ground from the GPU as it is added and again as
  tiles stream in (samehkhamis, #2054).

- Voice: "stop moving the camera" stops and says so; "rotate the globe" from
  close in zooms out to the whole globe and rotates; "turn on Bloom" gives it a
  visible strength; a request with several parts does every part, and no reply
  claims an action no tool performed (Sameh Khamis, #2053).

- Jump between far places the way the opening does: the camera rises until
  both places are in view, the planet turns under it to the new place, and the
  camera closes in. Places nearer than 50 km and reduced motion keep the
  direct flight (gekh, #2052).

- An arrow drawn by voice from two points ("mark the Golden Gate Bridge to
  Stanford") is drawn from them instead of failing to find its ends
  (Sameh Khamis, #2050).

- Voice moves the world timeline ("show me yesterday at 6 pm", "rewind an
  hour", pause, play, speed, back to live) and filters the Flights layer by
  category, airline and type, which the Flights row also shows and share links
  keep. A request whose layer is off turns that layer on and answers, instead
  of asking the person to turn it on first (Sameh Khamis, #2049).

- Context's hazards near a spot read the sources the application gives its
  Earthquakes, Cyclones, Fire Perimeters and FIRMS layers, rather than each
  feed's default, so they no longer read Unavailable where those layers draw;
  a feed the application was not given reads as unavailable
  (samehkhamis, #2048).

- Aids to navigation keep their mark until their buoy model is drawn about as
  large. With 3D models on, a buoy's model took over at the fixed 3 km range,
  where it is a pixel or two wide, so the mark vanished; it now hands over by
  its drawn size, as every other vehicle's does (samehkhamis, #2047).

- Show each Near block's layer name in a camera card again, let a map
  registry choose the imagery of a hazard card's close-up and a satellite's
  ground view, and label archived FIRMS hits with their 24 h window and hide
  fire perimeter times later than the snapshot in Context's nearby hazards
  (German Khokhlov, #2046).

- Air quality's station dots draw whole over the ground: depth-tested against
  the ground they are clamped to, they showed as crescents or not at all on
  slopes and 3D tiles. Dots on the far side of the globe stay hidden. Each
  station's label stands on the ground under it, so its leader ends on its
  dot in a tilted view (samehkhamis, #2045).

- Follow-ups to the whole-project cleanup: the `./sources/live` package
  subpath exports `normalizeReadsbAircraft`, `normalizeOpenSkyAircraft` and
  `normalizeVesselObservation` again, `TIANGONG_VEHICLE_NODES` is exported
  again, the adsbdb proxy releases the response body on a 404 or an upstream
  failure, and the range ring band paints a word per pixel again (gekh,
  #2044).

- Fix three unit tests that failed at random on loaded CI runners: the traffic
  navigation test waits on the requested tile rather than a fixed count of
  timer turns, the layer panel contract holds the wall clock still so a retry
  countdown cannot repaint a row mid-test, and the analyst engine's 250k-row
  timing budget moves to `npm run test:perf` (samehkhamis, #2039).

- Grow vessels, transit vehicles and trains to their true size as you zoom
  in, as aircraft do, with 3D models on or off, then dissolve into the 3D
  model when 3D models are on. A train with a course is now drawn as the
  shaded view of one of its cars, in its category colour and along its
  course, instead of its round badge, and grows to that one car's length;
  only its 3D model shows the whole train (samehkhamis, #2037).

- `@gods-eye-view/core/fleet` exports the aircraft, transit, satellite and vessel view
  sheets the fleet layers draw from, with their refs and registration
  (samehkhamis, #2035).

- Draw a timed-imagery video tile only once its video has presented the frame
  asked for, not as soon as its seek ends: on a busy machine the tile could
  be drawn before any frame was shown, leaving it blank while `frameReady`
  said it was ready (samehkhamis, #2034).

- A flight feed that judges positions itself can say which fix it is holding
  back as an implausible jump (`heldByIcao` beside state vectors, `held` on a
  readsb-style row) and which jumps it confirmed (`jumpedByIcao`, `jumped`).
  Live Flights and Military Flights take its word: a held fix is held with the
  usual faded look and "position unconfirmed" card, never marked stale, also on
  a page opened mid-hold, and a confirmed jump is taken at once with the trail
  broken there instead of being held a second time.

- Keep a selected military aircraft's trail on the ground at its bases, as a
  selected flight's trail is. A trace point marked as on the ground used to
  be drawn at sea level, under the field at an inland base, wherever the
  ground under it had not been looked up yet; it now stands on the floor
  under it, and while that is still unknown it is left out, never drawn at
  sea level, and appears once its floor arrives. The take-off roll and the
  end of an approach with no altitude join the ground only within two
  minutes and 3 km of it; a longer dropout breaks the line instead. The
  rendered 3D surface is read only under points marked as on the ground,
  never where a live aircraft reads it, and a spot the surface check keeps
  refusing is given up after three tries. For military and civil flights
  alike, live reports on the ground stand on the floor the same way instead
  of at the height the aircraft is drawn at (a stand-in at sea level or a
  neighbouring spot's ground), and are left out while that floor is unknown,
  as is the line to an aircraft on the ground; a floor that arrives later,
  or new surface readings, redraw the trail on it. Following the world
  clock, each fix a snapshot carries says whether it was on the ground
  (`onGround`), and the trail stands it on the ground by that, not by what
  the aircraft is doing now, so a trail across a landing or a take-off keeps
  the approach and the climb in the air (samehkhamis).

- An aircraft of an unlisted type is named "Aircraft" on its card in its own
  context, so a translation of "Aircraft" as a plural label elsewhere no
  longer replaces the card's singular word (samehkhamis).

- The Rail layer's metro badge draws its "M" from a fixed path instead of the
  browser's bold sans-serif, so the letter looks the same on every machine; it
  keeps the shape and place Arial Bold gave it (samehkhamis, #2027).

- Buses, coaches, vans, ferries and gondolas on the map are shaded sprites
  that show the vehicle from where the camera is, instead of flat top-down
  glyphs, on a renderer that draws view sheets: each is the view of the 3D
  model it hands over to up close, laid flat on the ground along its course
  and tinted in its mode's colour. Trams, metros and trains, under a pixel
  wide at icon size, keep their glyphs and badges, as does a vehicle with no
  known course (`samehkhamis`, #2026).

- Aircraft and transit no longer hold a frame to read the ground under them.
  On the photoreal stack, each poll read the 3D-tiles ground height under up
  to forty nearby vehicles in one frame, each a render read back from the GPU,
  so the frame after a poll took 100–500 ms at an airport; the reads now go
  one a frame, a poll's forty within a second (samehkhamis, #2025).

- Expand multi-layer AR detection annotations with unified density budgets,
  fixture half-brackets, and weighted allocation (bilawalsidhu, #2021).

- The satellite view sheet is redrawn: imaging, telecom, Starlink, probe,
  rocket-body and fragment sprites are now drawn from spacecraft models, at
  the same sizes as before (Sameh Khamis, #2019).

- Add scale- and time-aware Smart Layers across Globe through District view with
  `AUTO` pinning chips, a 7 s settled transition toast with `Undo`, hysteresis
  deadbands, geographic coverage and memory budget filtering, Cameras proximity
  probing, pause guards across scenes/Cockpit/stories, dormant share-link
  restoration, and a persisted Data Layers switch; fix stray left-edge wheel,
  tour, and style-reveal writes that reopened the Visual panel on cold start
  (bilawalsidhu, #2017).

- The Keyhole HUD's summary caret blinks from the HUD's timer instead of an
  endless CSS animation, so the page no longer redraws every frame for it; it
  looks and blinks the same (`samehkhamis`, #2014).

- Bike share stations no longer freeze the page when a city comes into view,
  and no longer sink under the 3D tiles: each dot starts on the terrain height
  already known, and one terrain request per city moves the city's dots onto
  the ground in place (Sameh Khamis, @samehkhamis, #2004).

- Keyhole HUD now offers four selectable visual styles (`Dual Reg` default,
  `Vault`, `Dual Bezel`, and `Classic`) under Visual → Overlay → HUD → Style
  with aligned CSS corner registration marks, real `LIVE` / `REPLAY` / `REC`
  clock states driven by the world clock and recording controls, and a host
  identity hook (`bilawalsidhu`, #2003).

- A city or town's centre node from the place search (`place=city` or
  `place=town` with no extent) frames as a city, not as a neighbourhood:
  picking "Manchester" no longer lands about 800 m up (Sameh Khamis,
  @samehkhamis, #2002).

- Picking a place from the search suggestions lands at the place's own scale
  instead of 250 m over its point: a city or region frames its extent, a strait
  or other natural feature its extent or a regional swath, an airport is seen
  from 3 km, a park or neighbourhood from 1.4 km, a street from 900 m and a
  house or shop from 250 m, the same on every map. "Go to Manchester" no longer
  ends about 90 m above the ground with nothing in view. Typed coordinates keep
  250 m (Sameh Khamis, @samehkhamis, #2000).

- Tracked satellites, nearby orbital payloads, and approaching space stations (ISS and Tiangong) now transition smoothly from catalog dots into camera-angle-selected shaded view-sheet silhouettes, matching the 3D station models at close range.

- Live Flights and Military Flights hold or flag an aircraft whose surface
  position was decoded in the wrong 90° longitude window, instead of drawing it
  in mid-ocean as if it were there. A fix that jumps farther and faster than an
  aircraft flies is held back until a newer fix confirms or drops it (the same
  fix re-sent confirms it only after two minutes). Meanwhile the aircraft
  carries on along its last course and speed, as if the feed had missed an
  update, never toward the held position. A low contact with
  fewer low neighbours than busy airport traffic 90° or 180° of longitude away
  at its latitude is flagged. Either way the aircraft is drawn faded, its card
  reads "position unconfirmed", and a tracked one reads POSITION UNCONFIRMED
  instead of STALE. Played back on the timeline, positions are taken as
  reported (Denis Groshev, @ZloyS, #1996).

- The orbital view draws the ridden satellite's imaging Swath and Reach on the
  ground along its track, in place of the strip painted over the picture: the
  Swath is what its sensor sees in its standard mode (straight down for
  optical, to one side for radar), the Reach a fainter dashed band as far as it
  points; a radar whose standard mode can be placed anywhere in a wide range
  draws only its Reach. Parts on the night side dim for sensors that need
  daylight, split along the day/night line where it crosses a band's width.
  The bands hide while the clock runs faster than 480× real time. The HUD
  reads the standard mode's swath, the width drawn on the ground, also while
  the view is tilted, and a REACH line, marks values no source confirmed
  with `~`, and says when a satellite images only where it is tasked.
  Every imaging sensor entry now records how it images, with its sources
  (Denis Groshev, @ZloyS, #1995).
- When the full Starlink catalog fails to load, the STARLINK chip in the
  Satellites row goes back to its normal off look with a small `⚠` and the
  reason on hover, instead of a red `STARLINK ✕` that looked on and broken
  while Starlink was off. A click still tries again (Denis Groshev, @ZloyS, #1995).

- Unified Cesium and WorldFX map attribution into a single quiet bottom-left `#gev-credits` bar (`CreditsView.vue`) with predictable single-line width, hover/focus popover for clipped supplier lists, and a bottom-left split "Map & Data Sources" drawer separating active view sources ("On the map now") from the startup catalog ("All sources").
- Displayed Google Photorealistic 3D Tiles per-tile copyright attributions (`showCreditsOnScreen: true`) and Esri World Imagery's mandatory "Powered by Esri" credit inline while those basemaps are active.

---
area: render
kind: added
---

Smooth true-size 2D-to-3D zoom handoffs across Flights, Military Flights, Local ADS-B, Vessels, Transit, and Rail, matching sprite and model dimensions with wall-clock dissolves, early hidden pre-warming, and strict 1:1 scale at deep zoom.

- Keep orbital 3D stations and satellites in front of surface GPU sprites
  (vessels, flights, military, rail, transit) without affecting wheel-zoom
  ground depth picks, and smooth ISS and Tiangong close-up dot-to-model
  handoffs, centered orbit rings, and per-frame ring rotation (bilawalsidhu,
  #1992).

- Draw contact sprites and 3D models above flight, military, vessel, transit,
  rail, launch and satellite trails by routing default-blend line sets at or
  below `TRAIL_DRAW_ORDER` into Cesium's pre-opaque pass (bilawalsidhu,
  #1989).

- Keep a selected flight's history trail out of the ground at its airports.
  The track history sends 0 for a waypoint with no altitude, including the
  take-off roll and the end of an approach, and the trail drew those points
  at sea level, under the field. Taxi, roll and the last of an approach now
  run along the ground floor in one line with the climb or descent, only
  within two minutes and 3 km of the ground; a longer dropout, or one in
  mid-flight, breaks the line instead of running along or diving to the
  ground. Each point stands on the floor under it; while that is still
  unknown, the point is left out, never drawn at sea level or at a
  barometric height, and appears once its floor arrives. The floor is the
  rendered 3D surface where the flights layer has sampled it, as for the live
  aircraft, else bare-earth terrain. The surface is read only under the
  history's reports marked as on the ground, so a runway deck that bare-earth
  terrain puts metres lower lifts those reports onto it; a roll with no
  altitude stays on the bare earth unless a live aircraft has read its spot.
  The surface is never read under a report in the air (with an altitude or
  without one), never in place of a live aircraft's own reading, and a spot the surface check keeps refusing is given up after
  three tries. A floor that arrives after the trail's 1.2 s wait, a
  failed lookup that succeeds on a later poll, or new surface readings
  redraw the history once on it (Denis Groshev, @ZloyS, #1986).

- Add category toggles to the Live AIS Vessels row: Tankers, Cargo,
  Passenger, Fishing, Service (tugs, offshore and work vessels, government and
  safety), Leisure and Other (untyped ships, stations, platforms and
  navigation aids), all on by default. A shown chip carries its category's
  live count and a representative colour dot (each vessel keeps its own
  kind's colour), and Context splits vessels by these categories before ship
  type. A vessel is classed by its detailed type, then its broad type, then
  its AIS code, so every tanker subtype is a tanker; the toggles are kept in
  share links. The selected or followed vessel stays drawn and selected when
  its category is hidden, as a tracked flight does. Vessel traffic service and
  coast stations, platforms and navigation aids are no longer drawn as ships:
  they get no ship model, are left out of vessel counts, and draw as the
  existing ground-station mast or buoy. A coast station stands on the
  ground, is lifted onto the 3D tiles on the photoreal stack once they are
  read under it, has no trail, and is not drawn, nor restored from a share
  link, until its ground is known. MMSIs
  that AISStream sends as a number get their leading zeros back, so a `00`
  station is known; a `111` search-and-rescue aircraft draws as the turboprop
  glyph at its reported altitude, with its trail at that altitude, and a
  `970`/`972`/`974` distress beacon as a red buoy. The server keeps at most
  5,000 stations, a tenth of its cache (Denis Groshev, @ZloyS, #1985).
- Draw offshore platforms, rigs and fixed offshore structures as fixed marks
  under Other: the aids' buoy, with no model except the special-mark buoy for
  the aid types that also mark wind farms. Lightships, light vessels and
  LANBYs are navigation aids. A distress beacon is the red can under 3D (Denis
  Groshev, @ZloyS, #1985).

- Show or hide Flights by category: the layer row has a chip each for
  Airliners, Regional, Business, Light, Helicopters, Ground and Other
  (gliders and balloons among them), with live counts, kept in share links.
  Ground transmitters (`TXLU` callsigns, feed types `TWR` and
  `GND`, readsb `C0` non-transponder emitters on the ground) now read as
  ground stations, and test callsigns on
  the ground (`ADSTEST`, `TEST`) as test transmitters, even when a feed or a
  lookup types them `ZVEH`; Local ADS-B and Military Flights class them so
  too while they report on the ground, and draw their 3D model as the
  mast. A contact a lookup finds to be a ground station moves onto the drawn
  ground as soon as the ground under it is known, without waiting for its
  next report. The selected or followed
  flight stays drawn while its category is hidden. An aircraft type the
  classifier does not know takes the feed's emitter category (a light
  `KODI` is Light, a rotorcraft one a helicopter), unless that category
  only gives an airliner's weight or is missing; then it reads as Aircraft
  in Other instead of Airliner. A contact with no type and no category
  still reads as an Airliner; more light, turboprop,
  business-jet and balloon types are known. Voice and Cockpit filters take a
  category word too: "next regional" takes regional jets and turboprops,
  while a class word such as "turboprop", "glider" or "unknown" takes that
  class only, whatever the type name says. A live Flights poll that started
  before one already applied is dropped, answer or failure, so polls never
  apply out of order (Denis Groshev, @ZloyS, #1984).

- Let vessel models float on a moving sea surface.
  `createApplicationCatalog({ seaSurface })` takes an optional sea surface,
  asked once a frame for its height and slope at a longitude and latitude:
  each AIS vessel model is raised by the height under it and tilted so its
  deck lies on the slope (`fleetModelTilt`). Without one, models stand level
  as before (samehkhamis, #1981).

- `find_submarine_cables` rows carry the facts a cable's or landing point's
  data gives, as `facts` (samehkhamis, #1977).

- The height-service, input-ownership, Cesium-internals and renderer-contract
  tests compare paths with forward slashes, so they no longer fail on Windows
  (djabhi31, #1975).

- A whole-project cleanup removes about 19,400 lines of dead code, duplicate
  helpers and tests that only restated constants, and fixes a few small bugs:
  Local ADS-B lookups retry after a temporary failure, adsb.lol categories
  C1-C5 map to their OpenSky codes, a level CCTV camera sends 0 degrees pitch,
  the Rail prompt shows its real activation altitude, the launch landing label
  follows the current language, the HUD sun elevation uses the real sun
  position, and an oversized key-setup request gets 413. Voice context no
  longer guesses a country from overlapping boxes: without reverse geocoding,
  or above 750 km, it describes the view by latitude and longitude. Google
  Places searches and the HUD summary give up after 10 s and read at most
  256 KiB, and the HUD summary refuses redirects. Panoramax asset links must
  be public HTTPS, and AIS reports only `live` as healthy. Vessel search
  matches upper-case UUIDs and needs a 1-10 digit MMSI, shipwreck links with
  embedded credentials are no longer links, Retry-After parsing is stricter
  for Panoramax and GNSS, and cyclone diagnostics count `items` instead of
  `entities`. Package subpaths drop helpers nothing imported, such as
  `pointInRing`, `kartaViewZoomFor`, `panoramaxZoomFor` and
  `getSnapshotDetail` (gekh, #1974).

- Submarine cables draw as 8 px lines with darker edges, easier to see and
  click, and a Context card's long facts wrap across the card instead of
  being cut short (samehkhamis, #1972).

- With Esri World Imagery as the map, Data attribution names Esri once, with its full credit line, instead of twice.

- The credit line at the bottom left shows only Google's attribution, while Google content is shown, and the "Data attribution" link. Cesium's logo, the map source's credit (e.g. Esri), the OpenStreetMap and OpenMapTiles credits, Street Level providers other than Google and ALPR camera sources are in the Data attribution list, which now opens over every panel and player.

- Fire Perimeters no longer blink out between timeline steps, and a step
  redraws only the newest fills and the edges of the fires that changed.
  Each fire draws as one bright orange area with a light amber edge over a
  dark halo, with no lines between its growth bands. From 80 km out each
  fire has a flame marker sized by its acres, drawn under aircraft. From 80
  to 1,200 km it also has a "name · acres" label; at most 64 labels show at
  once, the largest fires in view. The legend is one row, Burned area.
  Ground draw sets now stack by `drawOrder` too; trails and rail routes
  still draw over other ground sets. Renderers can advertise `setDrawn`.
  Their shape and line sets (`DrawnSet`) notify `on('drawn')` listeners
  once the latest write is drawn. The `draw.sets.drawn` check covers it.
  **Breaking:**
  `gods-eye-view/layers/perimeters` no longer exports
  `PERIMETER_AGE_BANDS`; use `PERIMETER_LEGEND` (German, @gekh, #1969).

- A Fire Perimeters source may list the analyst fields its fires carry
  (`analystFields`). Analyst queries then refuse any other field
  (`FIELD_UNAVAILABLE`) instead of answering zero. A fire may also carry a
  fixed `analystPoint`, which analyst queries over an area or around a given
  place use in place of the card anchor, so such a count no longer changes
  with the camera. In view and around the pointer a fire still counts where
  it is drawn. WFIGS is unchanged (German, @gekh, #1968).

- Bring layer lists, item cards and pinned views into Context. Cameras, Radio,
  Weather, News, Recent Imagery and Space Missions open in Context instead of
  panels of their own, a Street Level photo gets the same card as any other
  pick, and Context is the only right-rail panel. Below globe height, with
  nothing selected, item layers count what is in view and Satellites what is
  overhead within their range; a selected item's Nearby is measured from it.
  Old share links still open (manjunath22466, #1967).

- The page loads only the translation catalog for the language it starts in,
  instead of all thirteen. It loads another language's catalog when you pick
  that language, and switches once the catalog has loaded. If you pick again
  before it arrives, your last choice wins. If a catalog fails to load, the
  page keeps its current language. At startup, the page uses English if its
  language fails to load or takes longer than 4 seconds. The loading screen's
  status line stays hidden until the language applies, so English text no
  longer shows first. `startPageLocale` and `switchLocale` from the `./i18n`
  entry now return promises: await `startPageLocale` before views render, and
  await `switchLocale` before relying on the new language. `switchLocale`
  resolves `'superseded'` when a later choice replaced it, and rejects when
  its catalog fails to load (Sameh Khamis, @samehkhamis, #1966).

- Any Context card shows an item's description as a paragraph instead of a
  cut-off line, and a Wikipedia, Wikidata or website field shown as a link is
  no longer listed as a fact too. Custom layers can open and close the
  Context card and hear the map selection through `ui/context/card`.
  Submarine cable records keep the facts a source gives in a feature's
  `facts` (samehkhamis, #1965).

- Join every data layer to the layer panel through one interface: the layer
  describes its row as data (`getRowControls()`) and calls `panel.invalidate()`,
  handed to it at `init`. One scheduler paints the rows and the Weather, News
  and Recent Imagery readouts once per frame, only where they are displayed,
  with one catch-up paint for what changed while hidden. Layers whose row reads
  the scene time declare `panelFollowsTime` instead of following the timeline.
  A layer that defines the old `setRowControlsListener` is refused, and data
  layers can no longer import the panel UI (samehkhamis, #1964).

- Satellite orbit rings, including the ISS's red ring, no longer show
  through the Earth: the part of an orbit behind the planet is hidden (#1963).

- The idle globe with Satellites and Flights on allocated about 130 MB/s, most
  of it in the detection overlay's paint: a new position object per aircraft
  per paint, a copy of every icon id, and new arrays, maps and strings in the
  label solve. Positions are now written into kept vectors
  (`motionPosition`'s optional result) and the overlay reuses its arrays,
  maps and query objects, with nothing drawn differently (samehkhamis, #1960).

- A click on a submarine cable or landing point names it in a card on the map
  (CABLE · name, LANDING POINT · name), where the click met the line or at
  the reference of a pin or stem, and centres the camera there once at the
  same height, in place of a dive to 6.5 km that left the cable out of
  sight. The card stays until a click lands elsewhere, another layer selects
  something, or the layer is turned off (samehkhamis, #1959).

- Stop the hidden world timeline from redrawing at every clock tick: while no
  layer with time to show is on, the bar no longer renders each time the world
  clock moves (samehkhamis, #1958).

- Let a camera source give each frame's time: a source that sets
  `framesCarryTime: true` answers its frame URLs with the capture time in
  epoch milliseconds in an `X-CCTV-Frame-Time` header, and the CCTV panel, the
  camera's card and its bigger view show that time with the picture. A frame
  without the header shows no time, and other sources load frames as before
  (samehkhamis, #1956).

- An `entityLookup` answer may carry `at` (epoch ms), the world time its
  position is from when the host placed it at another time than the one
  asked. Choosing it moves the timeline there (`worldClock.seek`) before its
  layer is switched on and it is centred and picked, so it is drawn and its
  card opens where the lookup placed it (samehkhamis).

- Air quality follows the timeline. Away from now the layer asks for the hour
  the timeline is in and draws its stations once the provider answered for
  that hour, aged against it; ahead of now no station is drawn. The OpenAQ
  route takes `at` for a past hour, read from OpenAQ's hourly means up to it,
  and a host's source receives `atMs` and reports the time it answered for in
  its coverage (samehkhamis, #1954).

- Stop repainting the Data Layers and Utilities rows, and the Weather and News
  readouts, while their panel is collapsed or hidden. A scene whose time
  advances (e.g. playback) refreshed them on every time step, re-rendering the
  whole layer list about every 1.4 s. They now repaint once, with current
  content, when the panel is displayed again, and a list whose rows have not
  changed is not rendered again (samehkhamis, #1953).

- Airport vehicles in Flights and Local ADS-B are a shaded car seen from the
  camera's angle, in their amber tint, instead of a flat van (Mazeyar Moeini
  Feizabadi, #1951).
- The aircraft view sheet is redrawn from the same fleet models, and an airport
  vehicle drawn as the car is sized by the car, so it matches its 3D model up
  close (Sameh Khamis, #1951).

- Letting go of a followed satellite (a click on empty space, Escape or closing its card) flies to the globe view straight down over its ground point, upright and north up, at 18,000 km or the eye's own height when farther out, instead of leaving the camera tilted in the follow's pose with the Earth at the edge of the screen.

- Give every `flyToBounds` sphere an ECEF centre, as the renderer contract
  types it: a drawn mark's Fly to, an installation's focus, a launch's site
  focus and roster preview, and street level's photo framing passed lon, lat
  and height, which only the Cesium camera port converts, so a camera that
  reads the contract's type flew to a NaN eye and the globe stopped drawing.
  Cesium flies to the same places as before (asturksever, #1948).

- Phones and tablets without a mouse, trackpad or pen draw the overlay canvases
  and the scope mask at CSS pixels instead of the full device pixel ratio, and
  the hidden detection surface holds no memory until a detection layer draws,
  cutting the opening globe's canvas memory on a phone by over 100 MB (#1945).

- An app embedding the viewer can give the search box an optional
  `entityLookup` (`createApplicationControls`): it is asked with the typed
  line once typing pauses, and the aircraft, ships, cameras and satellites it
  answers with are listed as rows, one named exactly by the line first.
  Choosing one switches its layer on if need be and picks it there as a
  Context row does, waiting for the layer's next load when it is not there
  yet; it is never followed. While the timeline is held away from live the
  lookup is asked as of that time (`at`), and an answer it marks
  `placed: false` (no position then) is listed with its detail and, when
  chosen, centred on where it was last seen with that detail under the
  field. The CCTV layer gains `pickById` (samehkhamis, #1944).

- With detection on, every live vessel on screen gets its corner brackets, on its icon or its 3D model, as every aircraft does. Before, a wide view loaded vessels worldwide and only about one ship in twenty in view was bracketed, and the selected ship often was not.

- Imagery layers of kind `vector` in the renderer contract: a MapLibre style's vector map at `styleUrl`, draped as any imagery layer, its labels drawn as text; `overlay` draws its lines and labels alone over other imagery. They need `vectorBase`.
- A map source whose imagery resolves to null shows the globe with no imagery layer; a source registered beyond `MAP_STACKS` and marked `presented: true` gets a Map Source chip; `publishMapLayer(id, row)` shows a select under Map Source in the Visual panel.

- The vector base painter (`gods-eye-view/render/vectorBase`). The Cesium renderer no longer claims `vectorBase` and refuses a vector base.

- The opening (`playOpeningIntro` and its helpers) can be imported from the package as `gods-eye-view/application/opening`, next to `application/chrome`, whose `playOpening` option it fills. The view over the visitor's country that it flies to (`homeCountryView`, `homeCountry`) is `gods-eye-view/application/home-country`.

- The search box no longer holds back typed text it guesses is private (an
  email address, a card, phone or account number, a password, key or
  recovery phrase): every line goes to place suggestions, the place search
  and Ask GEV like any other, and the "Looks private" note and the
  "search as a place anyway" row are gone. A callsign such as BAW15K or
  EZY12AB is no longer mistaken for a secret (samehkhamis, #1940).

- The Display panel has a Frame rate setting: the most frames a second the globe draws, moving or parked, from 30 to 240 or Unlimited (the display's own rate). It is 60 until you set it, and your choice is kept across visits.

- A click on any moving thing (aircraft, military aircraft, satellites,
  ships, transit, local ADS-B, trains) selects it and centres it once, at
  every zoom; nothing is followed, and the selection stays while the map is
  dragged. A second click on the selected aircraft, military aircraft,
  satellite or ship follows it, as its card's Follow does; a click on the
  followed one keeps following; the trail drawn up to the selected thing
  never takes that click from it. Ships can now be followed: the camera rides
  the ship where the vessel layer draws it, a ship's card offers Follow, a
  spoken "track" on a ship follows it, and a share link made while
  following one opens following it (a new thing field; links with a ship
  only selected, and every older link, still open selecting it). Picks
  from the Context panel and search select the same way, and closing a
  card deselects its item. Following is a second click, the card's
  Follow, a spoken "track" or a share link (samehkhamis, #1938).

- Cmd/Ctrl+K and "/" focus the search field again on a page that keeps a
  closed modal dialog inside a hidden container: a modal now holds the
  shortcut only while it is shown (samehkhamis, #1937).

- Phones, tablets without a mouse or trackpad, and devices reporting 4 GB of
  memory or less keep at most 384 MiB of photorealistic 3D tiles (plus 128 MiB
  of overflow) instead of 1.5 GiB plus 1 GiB, so a few city fly-tos no longer
  push a phone browser past its memory limit; going back to a place
  re-downloads what was dropped (#1935).

- Phones use the desktop search dock: microphone, Omnibar and chat in one row
  above the World Timeline, with touch-sized controls; the Omnibar no longer
  sits at the top, the separate voice card and the Search tab are gone, and
  More shows the Visual panel alone. The old location and visual-preset trays,
  which no layout showed any more, are removed; place, coordinate and landmark
  search stay in the Omnibar (#1934).

- GNSS Integrity cells no longer streak through photorealistic 3D tiles at
  globe scale: they draw as a flat layer over the tiles and terrain, hidden
  only past the Earth's horizon. Draw sets take a new `clampTo: 'overlay'`
  for this (Sameh Khamis, @samehkhamis, #1933).

- On macOS, Command+drag tilts and rotates the globe as Ctrl+drag does, since
  Ctrl+click is a right click there. Ctrl+drag still works and Ctrl+wheel (the
  trackpad pinch) is unchanged (samehkhamis, #1931).

- Fire Perimeters redraws only the pieces that changed when the timeline
  steps: with an id on every piece (WFIGS now gives one), new pieces are
  added, gone ones removed and aged ones recoloured in place. An hourly step on
  a synthetic peak day of 1,000 pieces rebuilds only the draw sets it changes
  (German, @gekh, #1922).
- Hosts can place fire-perimeter cards and cancel stale reads without
  workarounds: the package's `./layers/perimeters/records` export carries
  `perimeterAnchorDegrees` with no rendering code, so a server or worker
  stands a card where the map does, and `refreshLayer(id, { supersede: true })`
  cancels a read in flight instead of waiting for it (German, @gekh, #1922).

- Air quality now reads every provider together as one station set, reviewed
  by kvnloo. OpenAQ is the bundled station source, worldwide (khanmjk, #1291).
  m3ayush's CPCB feed (#1204) was dropped because OpenAQ carries those
  stations: it republishes national networks such as India's CPCB and South
  Africa's SAAQIS, so they are not read separately. Every station is rated
  from its concentrations: the default view is a US AQI that GEV computes per
  station with the US EPA's breakpoints (not an official reading), and one
  view per pollutant uses the
  European Air Quality Index bands (carbon monoxide on WHO-based bands). The
  computed US AQI is the one index worldwide: Canada's AQHI is retired, as it
  covered Canada only, Canadian stations come through OpenAQ like every other
  country's, and no network's own index is requested or shown. Stations
  cluster at far zoom, and the Weather panel gets a slim tile card for the
  index and each pollutant. A host can supply a gridded model field with its
  forecast, drawn under the stations and spanned by the timeline, with the
  field's own credit shown in the data credits; a stand-alone install can read
  one from a local folder (`AIR_QUALITY_FIELD_DIR`) for development. Enter the
  OpenAQ key in Provider Settings (or set `OPENAQ_API_KEY`) to use OpenAQ. A
  stand-alone install without it therefore shows no stations: the layer still
  turns on, its Layers row says KEY REQUIRED and names the key it needs instead
  of reading unavailable, and its card says which key to add. Installs with
  the key are unaffected. A host can replace the provider list with its own
  station networks (`createAirQualitySource({ providers })`); a host's
  provider returns pollutant concentrations, one row per station and
  pollutant. For example:

  ```js
  const row = {
    id, provider, stationId, name, lat, lon, observedMs,
    parameter: 'PM2.5', units: 'µg/m³', value: 9,
    kind: 'observation', averagingMinutes: 60,
  };
  ```

  Rows of the previous index contract (`scale`, `value` and `band` without
  `parameter`) draw no stations. A host using the reference source needs the
  `/api/air-quality` routes or its own providers, or should withhold the layer.
  `createEcccAirQualitySource` is removed from `./layers/air-quality` and
  `./layers/air-quality/source`, as are the AQHI helpers `./layers/air-quality`
  exported (`AIR_QUALITY_BANDS`, `AIR_QUALITY_PROVIDERS`, `airQualityBandById`,
  `airQualityColor`, `aqhiDisplayValue`, `bandForValue`, `bandRiskText`,
  `valueLabel`, `normalizeAqhiStations`, `normalizeAqhiObservations`). A layer
  source without provider definitions is read as one station network, and an
  empty list of them is refused. A layer's `requiresKeyId` may now be a string
  or an array of key ids, all of which the Layers row names.

  The US AQI rates each pollutant on the EPA's averaging period: PM2.5 and
  PM10 on the NowCast of their last 12 hourly means (two of the last three
  needed), ozone on the EPA's ozone NowCast over two weeks of hours (its
  surrogate when they are too few) and on the 1-hour rows from 0.125 ppm, CO
  on its 8-hour mean (six of eight hours), NO2 and SO2 on their 1-hour
  values, with SO2's 24-hour value above 304 ppb; a 24-hour SO2 rates on its
  own where no 1-hour value of its time is usable. Ozone's 1-hour mean and
  SO2's 24-hour value count only within three hours of the value they go
  with, and an hour above its fault ceiling counts as missing. A pollutant without its
  period gets no sub-index, and the station's details say why. A host's rows
  change meaning accordingly: one hourly PM row alone no longer gives an
  index (send the last hours for a NowCast), rows stating `averagingMinutes`
  1440 for PM or 480 for ozone and CO are rated as they are, and a PM, ozone
  or CO value without a stated period is not rated. Low-cost sensors (OpenAQ's
  `isMonitor` false, `monitor: false` on a host's rows) get no US AQI; the
  pollutant views keep them, their rows and details marked as sensors. Where
  two networks report one site, the AQI view pools their pollutants, each the
  freshest value, and names the network a pooled value came from; matching
  sites works across the antimeridian and near the poles. OpenAQ asks each
  sensor's hourly means at most once an hour, one view spends at most a
  quarter of the hourly request budget and asks less often while nothing new
  arrives in it, re-checking the stations it shows before their readings age
  out so a wide view holds a stable set, and only a refusal naming the key (a 401, or a 403 that
  says so) stops the key being sent.

- Moving layers no longer hold the globe at the display's refresh rate.
  Satellites, flights, military flights and vessels draw as often as their
  fastest mark in view moves on screen, about half a pixel a draw: never
  fewer than 3 draws a second, never more than 30. Following a contact draws
  at 30; steering the camera still draws at the display's rate. On a still
  camera the whole globe with flights went from 132 to 10 draws a second, and
  with satellites from 162 to 6. Placed flights replan spread over time (far
  or off-screen ones about every 4 s), a new report that moves one eases it
  there instead of jumping, and a tracked aircraft's trail head ends where it
  is drawn in that frame (samehkhamis, #1919).

- Merge the Satellites row's class chips and its list of counts into one pill
  per class. A class that is on shows its point colour, its name and how many
  are loaded; a class that is off shows only its name (Sameh Khamis,
  @samehkhamis, #1918).

- Icons keep their glyph when a stylesheet brings jQuery UI's `.ui-icon`
  rule into the page, as some browser extensions do on every site: it pushed
  each icon out of its box, leaving empty buttons (Sameh Khamis, @samehkhamis, #1917).

- Leave the clock at live when Play is pressed at live. Play used to jump to
  the start of the track and play the whole range from there; paused in the
  past it still plays from that time (samehkhamis, #1915).

- Stop restyling the whole page on every DOM change. Rules that checked
  `body:has(...)` now read classes on the page root that the components owning
  that state set, and the Intel HUD runs no timers and writes nothing while it
  is not displayed (samehkhamis, #1911).

- Color Fire Perimeters by how recently each area was mapped instead of by
  containment: each burned-area piece is yellow under 6 hours old, orange at
  6–24 hours, red at 1–3 days and dark red when older or of unknown age, with
  no line along the cuts between pieces. The legend counts fires by their last
  growth, the card adds "last growth … ago" and keeps containment, and
  `get_fire_perimeters` returns `last_growth`. A perimeter source now has one
  `getSnapshot` method, and `perimeterOptions: { inciweb: false }` turns off
  InciWeb links (gekh, #1910).

- The app opens with the loading screen's logo turning into the globe: the eye
  flies at you and opens onto the app as it grows, and the planet in the pupil
  becomes the real globe, which grows to the whole planet, turns and stops over
  your country, taken from the browser's time zone. The title's logo goes back
  to that view. A link to only a view plays it too, closing in on that view
  after the turn; a link that follows or selects something or opens Street Level
  photos, a link that cannot be opened, a Stories link, an embedded view,
  reduced motion and `?intro=0` open as before. The address keeps out of the
  flight, so a reload during it reopens on the view it ends at (gekh, #1909).

- With nothing selected, Context shows the place and local time in view,
  plus local weather and a radius for finding nearby items. Globe view
  shows loaded layer totals, and when all layers are off, Context can show
  last-known counts. Suggested Layers opens a filtered Data Layers list.
  The Bhote Koshi reconstruction keeps its dedicated evidence panel
  (manjunath22466, #1908).
- Keep the UI shell compatible with custom Intel HUDs that omit
  `setDisplayed()` (manjunath22466, #1908).
- Remove the sundial from Context. Globe view keeps the UTC clock, and the
  zoomed-in view shows daylight (manjunath22466, #1908).

- Vessels on the map are shaded sprites that show the view of the ship from
  where the camera is, instead of flat top-down hulls: each hull shape (the
  ten vessel kinds, a dredger and a pilot boat) is drawn from a sheet
  rendered from straight above down to the horizon, laid flat on the water
  along its course, so a ship seen at an oblique angle looks solid. A
  vessel keeps its kind's colour; aids to navigation keep their upright buoy,
  and a renderer without view sheets draws the flat hulls as before
  (Mazeyar Moeini Feizabadi, #1907).
- The vessel sprites keep each hull's true shape and grow to the vessel's true
  length up close, as aircraft do, so they meet the 3D models at the same size
  (Sameh Khamis).

- Far-away aircraft in Flights, Military Flights and Local ADS-B are shaded
  sprites seen from the camera's angle, so an aircraft seen obliquely looks
  solid. The TR-3B, airport vehicles, ground stations and Cockpit's far pips
  stay flat, as do aircraft on WebGL 1 or while the sprite sheet is unavailable
  (Mazeyar Moeini Feizabadi, #1903).

- Quantized-mesh terrain can supply its tiles through `fetchTile`, as `xyz`
  imagery does: Cesium still reads `layer.json`, schedules, cancels and
  decodes the tiles, and a `missing` tile draws its parent's terrain there
  (samehkhamis, #1902).

- A click on a camera's projected image or its view rays opens that camera's
  card with the camera's name and its latest frame when available, instead of a
  card for the drawn geometry (manjunath22466, #1901).

- Clearing the selected camera while Cameras is turning on now leaves the
  globe in place and the camera unselected (manjunath22466, #1899).

- Add receive-only HackRF One support to the Radio panel over WebUSB. The
  receiver works with broadcast FM and Local ADS-B at 1090 MHz, with live LNA,
  VGA and RF amplifier controls (musithang, #1898).

- A line can be drawn as several runs (`LineItem.breaks`, capability
  `lineBreaks`): the segments across its breaks are not drawn nor picked,
  and each run has ends of its own, so many lines in one style, such as
  many moving objects' trails, can be sent as one item; the Cesium renderer
  draws it, draped or not (samehkhamis, #1895).

- A line can show only the part of it within a span of the scene clock
  (`LineAgeFade.showMs`, capability `lineTimeWindow`): the renderer cuts it by
  time on the GPU as the clock moves, so a moving trail can be sent once as
  its whole track; the Cesium renderer draws it, draped or not (samehkhamis,
  #1894).

- Opening the phone Context tab with an aircraft tracked shows its card and no
  longer switches Contacts on (samehkhamis, #1893).

- Lines can fade with the age of their points (`LineItem.ageFade`, capability
  `lineAgeFade`), drawn by the renderer on the GPU on the scene clock, so a
  moving trail is not re-sent each frame; the Cesium renderer draws it, draped
  or not (samehkhamis, #1892).

- Cyclone advisories show the Joint Typhoon Warning Center's storms beside
  NHC's: the western Pacific, the Indian Ocean and the Southern Hemisphere.
  JTWC's 34-knot wind danger area is drawn where it publishes no cone, its
  cards say the regional centre's warning is the official one, and each storm
  now ages out on its own (samehkhamis, #1891).

- A voice or chat selection opens its card in the Context panel, as a click
  does, and a docked assistant panel steps down so the card shows; the reply
  stays until the next one (samehkhamis, #1890).

- Voice Cockpit entry no longer switches Contacts on; a request for a class
  such as a military helicopter finds the nearest matching aircraft itself
  and switches on only the layer it needs (samehkhamis, #1889).

- Live traffic works with TomTom keys that are only assigned the Orbis Maps
  traffic product: when TomTom refuses the key on the TomTom Maps flow tile
  endpoint (HTTP 403), the proxy uses the Orbis one and keeps it. A key both
  endpoints refuse now reads "TomTom key rejected" instead of "TomTom upstream
  unreachable", and stops spending the daily tile budget on retries (#1809).

- A plane that lands and is reported on the ground with no altitude stays on
  the ground, instead of hanging at its approach height until it takes off
  or its 3D model appears; its labels read "On the ground" (samehkhamis,
  #1877).

- On desktop the search dock sits above the World Timeline, which takes the
  dock's floor (Sameh Khamis, @samehkhamis, #1876).

- Weather imagery and shells say what they show (`shows`, such as
  `'clouds'`), so a renderer can tell such a layer apart; nothing draws
  differently (samehkhamis, #1875).

- Satellite clouds draw again in a built app instead of showing "Weather
  imagery unavailable": the weather shell read its texture limit in a
  parameter default, which esbuild compiles for older browsers into code that
  throws. A test now refuses the form under `src/` (samehkhamis, #1873).

- On a phone the search field is centred when no language picker sits beside
  it, instead of keeping the picker's room empty on its right (samehkhamis,
  #1872).

- Street Level's photo viewer settles every open and mount, draws one
  viewer at a time and states its view contract (manjunath22466,
  samehkhamis, #1871).

- A selected vessel or aircraft can be found again from its card: while it is
  off screen or has left its feed (the clock moved, or the view moved away),
  Find it flies back to it, looking it up where it was at the clock's time
  when the feed no longer has it (samehkhamis, #1870).

- The view scan now forbids any hand-written button, Material glyph,
  checkbox or range in the views, and any control built in script
  (manjunath22466, samehkhamis, #1869).

- Street Level's photo viewer is a Vue view with kit step buttons, and a
  provider switch always gets a fresh panorama canvas (manjunath22466,
  samehkhamis, #1868).

- An application can name the layers a bare address starts with
  (`startLayers` on `createApplicationControls`; none by default): they turn on
  without being saved as the user's own choice, and a link's own layers always
  win (samehkhamis, #1867).

- Tapping the search box or any other text field on an iPhone no longer leaves
  the page zoomed in: the page stays at its own scale and the map does the
  zooming (samehkhamis, #1866).

- The Bhote Koshi panel's buttons are kit controls, CINEMATIC's pressed
  state is Vue state, and its media cards are a Vue view (manjunath22466,
  samehkhamis, #1865).

- Space Missions', Contacts', Radio's, the RTL-SDR card's and key setup's
  buttons and glyphs are now kit controls (manjunath22466, samehkhamis, #1864).

- Draw's and Import's buttons and glyphs are now kit controls
  (manjunath22466, samehkhamis, #1863).

- The AI chat panel's and voice control's buttons and glyphs are now kit
  controls (manjunath22466, samehkhamis, #1862).

- Opening the bare address starts with the default layers again, instead of
  bringing back the last session's: a link still restores everything it
  carries, so clearing the address always resets the view (samehkhamis,
  #1861).

- The Cockpit HUD's buttons and glyphs are now kit controls, and its rim
  pointers are hidden from screen readers (manjunath22466, samehkhamis, #1858).

- Wheel and trackpad zoom no longer freeze below 150 km while an aircraft or
  vessel icon is under the centre of the view: icons drawn over depth write a
  depth of exactly 0, which the camera's depth pick ignores (asturksever, #1857).

- The small views' buttons and glyphs (locale picker, phone tabs, globe
  actions and compass, News and rail cards, credits, the Omnibar guide's
  rings and others) are now kit controls (manjunath22466, samehkhamis, #1856).

- The command dock's and Context's buttons and glyphs are now kit controls,
  and the style buttons say whether they are pressed (manjunath22466,
  samehkhamis, #1855).

- The remaining selects, pressed toggles and close buttons in the views are
  kit controls, and a test now keeps every view that way (manjunath22466,
  samehkhamis, #1854).

- The Stories views' buttons and Explore's filter checkbox are now kit
  controls, with the same look and behaviour (manjunath22466, samehkhamis,
  #1852).

- The Layer Finder's buttons and glyphs are now kit controls, with the same
  look and behaviour (manjunath22466, samehkhamis, #1851).

- The entity card's buttons and glyphs are now kit controls, with the same
  look and behaviour (manjunath22466, samehkhamis, #1850).

- The Visual panel's buttons and glyphs are now kit controls, with the same
  look and behaviour (manjunath22466, samehkhamis, #1849).

- The welcome card's buttons and glyphs are now kit controls, with the same
  look and behaviour (manjunath22466, samehkhamis, #1848).

- The Omnibar's mic, suggestion strip chips and glyphs are now kit controls,
  with the same look and behaviour (manjunath22466, samehkhamis, #1847).

- The Omnibar's guided walk is now a single-file component with the kit's
  close and buttons, and a walk started while the page is still drawing no
  longer fails (manjunath22466, samehkhamis, #1846).

- The Québec CCTV camera window and its map marker are now a single-file
  component with the kit's close and buttons, and the window's labels follow
  the language at each update (manjunath22466, samehkhamis, #1845).

- The data credits line and its list are now a single-file component. The
  close button is the kit's, and a focused link keeps focus when the list
  redraws (manjunath22466, samehkhamis, #1844).

- The Data Library and scene sharing dialogs are now one kit component,
  `UiDialog`. A scene sharing dialog the browser closes on its own now
  cancels through its owner, so the next share is not blocked, and a late
  close event no longer shuts a dialog opened again since (manjunath22466,
  samehkhamis, #1843).

- The Visual panel's toggles, the voice settings, the Data Library's
  "available only" box and the welcome screen's "Don't show this again" are
  now one kit component, `UiCheckbox`, with the same look and behaviour as
  before (manjunath22466, samehkhamis, #1842).

- The Context panel search and the Layer Finder search are now one kit
  component, `UiSearchField`, with the same look and behaviour as before
  (manjunath22466, samehkhamis, #1841).

- Every close, dismiss and clear button in the views is now one kit
  component, `UiCloseButton`, with the same look and behaviour as before
  (manjunath22466, samehkhamis, #1840).

- The Vue kit's button, chip, badge, empty state and segmented control now
  carry Core's standard looks, so controls can be built from the kit without
  restyling them; nothing in the app changes look (manjunath22466,
  samehkhamis, #1839).

- "Villages near" a name picks the place of that name in view over a far
  bigger namesake, a place lookup reads the detail tiles within 500 km at
  most, and rebuilding the places pack never leaves it half removed
  (manjunath22466, samehkhamis, #1838).

- Keep the left and right panel rails clear of obstacles across the middle
  of a short window, such as the World Timeline or a card: both rails put
  the panels on the side with more room, whatever order the obstacles come
  in (manjunath22466, samehkhamis, #1837).

- The delayed-live aircraft icon test holds the clock still while it compares
  drawn and read positions, so it no longer fails on a busy machine
  (samehkhamis, #1836).

- Icons drawn over depth (aircraft, vessels) no longer vanish for a frame now
  and then in dense far-away clusters: they sit just past the near plane instead
  of exactly on it, where rounding could discard them (samehkhamis, #1835).

- Renderer contract: a timed imagery source can be `decoded` (the
  `imageryDecoded` capability), tiles the application makes itself and hands
  over as finished images, slot by slot; the Cesium renderer draws each slot
  as an imagery layer of its own, and the check `globe.imagery.decoded` covers
  it (Sameh Khamis, #1834).

- Keep the HUD's bottom corners, the Omnibar dock and the corner row clear of
  the map credits at every desktop width, also right to left and when the
  credits wrap onto several lines; and carry Sonar with the Minimal HUD layout
  in share links and scene shots (manjunath22466, samehkhamis, #1833).

- The fire layer's marker stand-in can set how far the camera stands from a
  fire it draws (`focusRangeM`), and a world focus request may carry its own
  range (samehkhamis, #1832).

- The Omnibar reads more lines the way they are meant: a country named with
  "and" stays whole ("flights near Trinidad and Tobago"), places show as they
  were typed, "hide everything except flights" switches off every other
  layer that is on, "remove flights from the map" and a doubled verb are
  understood, a grid reference after "near" is the place, and a layer word
  that begins a name ("Fire Island") no longer offers a plan to the rest of
  it (manjunath22466, samehkhamis, #1831).

- More private text typed into the Omnibar or Location search stays off the
  place service: emails spelled out or spaced, IP addresses, wallet recovery
  phrases, door, alarm and lockbox numbers, codes after their labels,
  document and ID numbers, SSNs, more API token shapes and codes in links.
  More real places get through: "Boise ID 83702", house numbers in the
  order their country writes them, addresses of up to ten words, and long
  questions for Ask GEV (manjunath22466, samehkhamis, #1830).

- Space Missions going off no longer acts on a launch hovered, selected or
  replayed meanwhile, and Satellites keeps the state it was saved with when
  it is still busy (unless it was switched on or off by hand meanwhile); a
  Satellites setting changed during a mission, such as a place search ending
  tracking, is kept when the mission ends. A click on a mission label is a
  click on the card on top, so no layer selects, turns on, flies to or opens
  the link of what lies under it; in the cockpit a mission chosen by its
  label, its dot or the row's arrows is selected without moving the camera
  (manjunath22466, samehkhamis, #1829).

- The fire layer takes a stand-in for its markers (`setMarkerStandIn`), for an
  application that draws the same detections another way: the markers,
  heatmap and ambient cards hide, and a click on a fire the application draws
  selects it and moves the camera to it, with its card, as a click on its
  marker does (samehkhamis, #1828).

- Replace the first-run launcher with a three-step welcome: an introduction to
  the modes, where to start (Space Missions, Environmental or Explore
  manually), then quick tips and links. The Live Contacts starting choice is
  gone. GEV Stories opens in the app from the last step, and a light tint (no
  blur) sits over the globe while the card is up (manjunath22466, samehkhamis, #1827).

- Space Missions moves out of the Context panel into its own right-rail panel,
  with its own tab on phones, and becomes an ordinary layer. It no longer
  switches other layers off or refuses them while it runs, and Context leaves
  it and Satellites alone, so it runs beside Contacts in either order
  (Contacts no longer switches Satellites off). On desktop, opening Context or
  Space Missions collapses the other. Mission labels on the globe are
  clickable and select their mission, even where they sit over aircraft or
  ships, and picking a mission on the globe opens the panel. The Data Layers
  row gets previous and next mission controls. Share links keep the panel
  open or closed (a short link made from an older long link, which does not
  mention the panel, is two bytes longer), voice can open it, and Cockpit
  folds it away like the other map panels. An explicit user or voice
  Satellites off request made after Space Missions was switched on ends it
  and keeps Satellites off afterwards; scene, story, preset and other
  programmatic Satellites changes leave Space Missions running
  (manjunath22466, samehkhamis, #1826).

- Remove the Cyber HUD layout and keep its sonar as a visual style. Display >
  HUD > Sonar turns it on over Tactical or Minimal; it is off by default and
  ON reveals its five sliders. Share links, scenes and saved views that name
  Cyber open in Tactical with Sonar on, links and scene shots carry Tactical
  with Sonar the same way, and the `set_cyber_sonar` voice action works under
  any layout. A newer Sonar choice takes precedence over a pending share-link
  restore. From 1200px wide the command dock and World Timeline sit 74px up,
  the map attribution sits on the Power Up baseline, and the coordinates start
  level with the bottom-right readout instead of overlapping the attribution
  and Power Up (manjunath22466, samehkhamis, #1825).

- Add the Omnibar: one field for places, coordinates, map items, layers
  and commands, with a strip of nearby places, guided walks through the
  real controls (found by everyday wording such as "how do I change the
  map style"), plans such as "go to Austin and show flights", and Ask GEV
  for questions. On desktop the dock rises to a bar above the bottom with
  the map credits below it on the Power Up row, World Time hides while
  suggestions or chat are open, and the dock's Location and Visual trays
  and the HUD's mode readout give way to the Omnibar and the Visual panel.
  Phones get the field too, with the HUD readout under it on short
  screens. The last 20 places you went to from the Omnibar are kept in
  this browser (`localStorage` `gev:omnibar:recent-places`)
  (manjunath22466, samehkhamis, #1824).

- The fire layer module exports the FRP and Confidence filter its markers use
  (`filterFires`, `DEFAULT_FIRE_FILTER`), so an application that draws the same
  detections another way can apply the same filter.

- The fleet model set and its loader, the aircraft and vessel model
  resolvers, the icon-to-model handover distances, model lighting and part
  posing, and the vessel hull sprites are part of the package's public entry
  points as `gods-eye-view/fleet`, with declarations, so contacts can be drawn
  exactly as the Flights and Vessels layers draw them (Sameh Khamis,
  @samehkhamis, #1820).

- Place suggestions keep more private text to the browser (a capital
  after "@", keys after "=" or in quotes, letter codes after a code label,
  phone numbers that looked like a postcode), and a house is suggested by
  its number and street (manjunath22466, samehkhamis, #1819).

- Read a typed search line into places, layers, actions and questions,
  and pick what Enter runs, ready for the search bar; coordinates after
  "go to" are flown to, and text that may be private never leaves the
  app (manjunath22466, samehkhamis, #1818).

- An aircraft feed can mark estimated positions (`estimatedByIcao` beside state
  vectors, `estimated: true` on a readsb-style row). Such a position still
  places the aircraft, but stands in on the tracked trail only until the next
  received one, so oceanic trails no longer zigzag (samehkhamis, #1817).

- Bundle a pack of 137,662 smaller Wikidata settlements (1,000 to 14,999
  people, CC0) in 5° tiles, read only for the tiles a lookup touches, so
  nearby places and small places by name can be found without a place
  service (manjunath22466, samehkhamis, #1816).

- An application built with `createApplicationTools` can leave the Data Library
  out with `library: false`: no catalog is asked and no Browse button is drawn
  (samehkhamis, #1815).

- The place suggester asks Photon for candidates while a place is typed: at
  most one request every 500 ms per tab, none for a minute after a refusal
  or a failed request, and never text that may be private (an email address,
  long numbers, an IBAN shape, a password, PIN, token or key). An empty
  `PHOTON_URL` turns it off along with the place search. The search box that
  uses it follows (manjunath22466, samehkhamis, #1814).

- An application can ask the Data Library's catalog with its own fetch
  (`createApplicationTools({ library: { fetchImpl } })`), for a server that
  wants the application's credentials on its library routes (samehkhamis,
  #1810).

- Zoomed out, a CCTV ground cell with two or more cameras is now one round
  marker with a camera icon and the count (`999`, `1.7K`, `12K` in every
  language). It grows with the count, merges with markers it would overlap,
  takes in a lone camera right beside it, and zooms in on click until the
  group splits. Idle cameras and markers are green. The active camera stays
  amber and video cameras violet. Cameras on one mount draw side by side, and
  a camera the terrain height service never answered for stands on the drawn
  terrain (gekh, #1808).

- The Data Library's proxy is a fetch handler any server can mount
  (`createLibraryHandler`, `sources/library`). A server can hide catalog
  entries or route browser-direct ones through its proxy, view-bounded entries
  ask it for a grid-snapped box, answers are cacheable for `cacheSeconds`, and
  an application can fetch library tiles and datasets through its own cache
  (`createApplicationTools({ library })`) and offer only what the server's
  catalog names, nothing while it does not answer (`requireCatalog`). Tile
  paths and view boxes have one spelling, and partitioned reads can be capped
  per process and per request (samehkhamis, #1807).

- Renderer plugins can hand the application their own engine (`ApplicationHooks.engine`,
  Cesium's is `{kind: 'cesium', viewer}`) for drawing beside the contract
  (samehkhamis, #1806).

- The world timeline's speed control names its real-time speed **Real-time** instead of `1×`, beside `1 min/s`, `1 h/s`, `1 d/s` and `1 wk/s` (Sameh Khamis, @samehkhamis, #1805).

- `gods-eye-view/sources/places` also exports `normalizeOsrmSteps`, so a route
  proxy outside Core's dev server can serve the same turn-by-turn steps the
  Directions layer asks for with `steps=1`.

- Clicking a shot row anywhere (its number, title or summary), or pressing
  Enter or Space on its title, now goes to the shot, as LOAD did; the LOAD
  button is gone. In its place, up and down arrows swap the shot with its
  neighbour, saved with the project (Sameh Khamis, @samehkhamis, #1803).

- Bike Share marks every covered city on the globe above the height its
  stations draw at; clicking a city's marker flies down into it
  (samehkhamis, #1802).

- The title logo goes back to live at the starting view: the clock goes live
  and the camera flies to where the app started (`homeView` of
  `createApplicationControls`, the start view unless given) (samehkhamis,
  #1801).

- Pass the host's live placement the ground under each aircraft (`groundM`),
  where the layer already knows it, so landings can be judged above the ground
  (samehkhamis, #1800).

- Draw a feed's airport vehicle as a vehicle only while it drives on the
  ground, and stand a ground station on the ground whatever height it reports
  (samehkhamis, #1799).

- Selecting or tracking a contact no longer recolours it: a tracked aircraft's
  icon and 3D model keep the colours they have untracked (no cyan, or lighter
  amber in Military Flights), a selected vessel or aid to navigation keeps its
  type colour instead of turning white, and a tracked satellite's dot keeps
  its class colour instead of turning yellow. An emergency stays red while
  tracked (samehkhamis, #1797).

- Draw civil aircraft with their own class and model from the first fix when
  the snapshot sends a type (`typeByIcao`), instead of as an airliner until
  the type lookup returns (samehkhamis, #1796).

- The followed aircraft's trail runs to where the aircraft is drawn when an
  application places live contacts, instead of ending far behind it, and its
  head no longer drops out after the page loads (Sameh Khamis, @samehkhamis, #1795).

- Keep a tracked or emergency aircraft model's paint visible: its tint now
  mixes in instead of multiplying, which drew red models black under the
  cyan tracked colour (samehkhamis, #1794).

- Show the reported ground speed in the flights and military panels while an
  aircraft's placement waits for its next report, instead of 0 m/s
  (samehkhamis, #1793).

- Fix the model parts conformance check timing out while a part spins: it
  waits for drawn frames instead of a settled scene (samehkhamis, #1792).

- Let AIS vessels turn on and off again when their feed fails; the live
  position load no longer passes the poll's answer to `enable()`
  (samehkhamis, #1790).

- Ship the fleet models with named parts: rotors, propellers, landing gear and
  doors on every aircraft, helicopter, vessel, ground vehicle and transit
  model, so renderers that draw model part state can spin, pose or highlight
  them. Stowed gear and closed doors are built hidden, so models look as
  before without it (samehkhamis, #1789).

- Draw contacts by kind: aircraft icons share one size, helicopters turn a
  three-frame rotor while airborne or moving, ADS-B ground vehicles get one
  amber sprite and ground stations one mast, and vessels get hull sprites by
  type plus one buoy. Going back to live keeps contacts on screen and replaces
  them by id instead of emptying the map, and 1 min/s playback no longer
  stalls waiting for positions. Cesium models move their parts (rotors,
  propellers, gear, doors) from the optional model part state (samehkhamis, #1788).

- Keep an application's Cockpit subject steady. A subject whose entry frame
  gives a height stands there until a later frame or the floor under it gives
  another, so the view no longer ends while the floor loads. The camera keeps
  up when the browser draws few frames: updated every frame at 5 frames a
  second, it used to fall 700 m behind a 30 m/s subject in a minute. A
  provider's Live Signals rows change where they stand, their tone included,
  and rows it drops leave before new ones come in, so a changing ETA or a
  replaced row no longer pushes a steady warning off the list. Progress labels
  give CJK, kana and Hangul names the width they need. Labels, entry face and
  look keep their last good words when a later read fails
  (German, @gekh, #1787).

- Fix application Cockpit rides on Rail trains and Transit vehicles: a held
  parked vehicle no longer leaves its icon under the view, turning Transit off
  ends a hold, a view waits for the ground instead of standing on the
  ellipsoid, and GPS jitter at a platform no longer turns a ride around
  (German, @gekh, #1786).

- Aircraft, vessels, transit and rail vehicles draw as 3D models only within
  3 km of the camera, at their true size, and as icons farther away; Proximity
  and All use the same distance and differ by how many models they allow.
  Deselecting a plane drawn as a model no longer flashes its icon for a second
  before the model returns (Sameh Khamis, @samehkhamis, #1785).

- Make earthquake discs and magnitude labels selectable, with magnitude, USGS
  class, depth, location, time and source details. Labels also fly to the quake;
  the selected disc shows a fading gradient and bounded contour animation. A
  drag ending on a quake does nothing. The card or label painted on top now
  takes a click in every layer: what is drawn under it neither acts nor loses
  its selection, and the Context panel names nothing there
  (Manjunath, @manjunath22466, #1781).

- Launches and satellites stop holding the world clock after they are
  destroyed, so an application started again in the same page no longer keeps
  the old one in memory (Sameh Khamis, @samehkhamis, #1778).

- Switch the base map through the globe port on Cesium as well: Google 3D
  turned off is kept and shown again without reloading, Esri reaches its
  deepest level with the parent's imagery where it has none, and keyless
  terrain that does not answer falls back to the flat ellipsoid (Sameh
  Khamis, @samehkhamis, #1775).

- Preview what Context's card shows: a flight's photo, its route on a small
  globe, its fleet model turning and the view from its cockpit; a vessel's
  photo; and the ground beneath a satellite, with its altitude and speed
  graphed (manjunath22466, samehkhamis, #1774).

- Rebuild Context around one card for whatever is picked (facts, route,
  weather, local news and what is nearby) and a description of the view when
  nothing is; Contacts, Space Missions and Radio stay in it, and the Labels
  and 3D aircraft settings move into its Properties tab while their layers
  are on (manjunath22466, samehkhamis, #1773).

- Draw the ISS as NASA's 3D model of the current station when the camera is
  near it, its moving parts following computed rules: the solar arrays and
  radiators by the Sun, the Ku-band dishes toward the relay satellites, the
  robotic arms in an illustrative sway. The model draws through the renderer
  contract, whose model items gain `nodes` for a model's moving joints
  (Itallo Brandão, @IMBrandao; Denis Groshev, @ZloyS, #1767).
- Draw China's Tiangong station as a 3D model up close, the second station
  after the ISS: an original model of the T configuration with a Shenzhou
  forward and nadir and a Tianzhou aft, its wings following the Sun, its
  antenna aimed at the Tianlian relay satellites and its two arms swaying for
  illustration (computed values; China publishes no telemetry). The model
  stands in for the dots of the entries docked to it (Denis Groshev, @ZloyS,
  #1767).
- Add a STATION section to Context while a space station is selected on the
  map: Automatic says where the moving parts' angles come from, Manual offers
  Sun positions, array and radiator folding as a labelled demonstration, dish
  aim and the arms joint by joint, and Zoom brings the camera to the station.
  Selecting a module or a docked vehicle offers it as selecting the station
  does (Itallo Brandão, @IMBrandao; Denis Groshev, @ZloyS, #1767).
- Let the ISS model's solar arrays, radiators and Ku-band dish take their
  real angles from NASA's public ISSLive telemetry. Off by default: set
  `ISS_TELEMETRY_ENABLED=1` and the server relays the feed over one
  connection, open only while the model is on screen; without signal the
  joints keep their computed rules (Denis Groshev, @ZloyS; Kevin Rajan,
  @kvnloo, #1767).
- Add a LIVE section to Context while the ISS is selected: NASA's two live
  streams (exterior cameras; live video with space-to-ground audio), stepped
  with arrows, in YouTube's embedded player. Nothing loads until you press
  Play, under a line saying YouTube sees your IP address, and collapsing the
  section stops it. In the Cockpit the same stream is the briefing's fourth
  page, LIVE (Itallo Brandão, @IMBrandao; Denis Groshev, @ZloyS, #1767).
- Ride a space station in the Cockpit from views on its model instead of
  the straight-down picture: Nauka, Zarya, Poisk, the Cupola, Kibo and a
  docked vehicle on the ISS; Tianhe, Wentian, Mengtian and a docked vehicle
  on Tiangong. Two arrows step through them, the readout describes the module
  each view is from, and leaving selects the station (Denis Groshev, @ZloyS,
  #1767).
- Let a click on a mapped installation's label box select the site, as a
  click on its 7 px dot does: from orbit the label is what a click lands on.
  The label takes a click only where nothing else is drawn under it, so an
  aircraft or vessel under a base's label stays selectable (Denis Groshev,
  @ZloyS, #1767).

- A grounded aircraft turns from its icon into its 3D model as soon as the 3D tiles under it have loaded. Tiles still streaming no longer count as a failed ground sample, so after a pan the models no longer appear late and in batches, up to half a minute after the view settled.

- Playing the world clock away from live now draws at the display's own refresh rate instead of at most 60 FPS.
- Vessels following a playing clock are moved again once the fastest would have moved half a pixel on screen, at least once a second, and at once when the camera moves or zooms. Before, every drawn vessel moved every frame by a fraction of a pixel, which took most of each frame with thousands of vessels in view.

- A civil or military aircraft whose feed sends neither a ground track nor a true heading now faces the way its newer positions went, instead of north, so a taxiing aircraft no longer appears to move sideways or backwards. An older position from another feed, or position noise on a parked aircraft, never turns it.

- While anything moves (layers in motion, the camera, a followed contact), the globe now draws at the display's own refresh rate instead of a fixed 60 frames a second. A parked scene still ticks at most 60 times a second. Waits that counted frames (a followed contact's first position, a shared follow view, a trail's temporary copy) now count drawn time, so they last the same at any refresh rate. Screen marks over a followed contact fade out over the same time at any refresh rate.

- GNSS Integrity bins aircraft into H3 resolution-4 hexagons, the grid
  gpsjam.org uses, and draws each as its hexagon instead of a 0.5° square. As
  on gpsjam.org, every hexagon with an aircraft is shown: the three-aircraft
  minimum is gone, and discounting one bad aircraft remains the only
  small-sample guard. Cells are keyed by their H3 index and carry their centre
  and boundary.

- Search reads coordinates written the other common ways, with no geocoder
  or key: degrees, minutes and seconds (`40°26'46"N 79°58'56"W`), UTM
  (`18T 585628 4511322`), MGRS (`18T WL 85650 11369`) and full plus codes
  (`849VCWC8+R9`). Before, these went to the geocoders, which matched them
  to some place by name or found nothing. Like decimal degrees, a query
  either reads exactly or goes to the geocoders as before.

- Flights, military flights and vessels move back as smoothly as they move on.
  A source whose snapshots at a time carry each contact's own fixes either
  side of it (`timeline.spanMs`, record `fixes`) lets a seek or a drag back
  within those fixes move every contact along its track, with no blank and no
  wait; the step there then loads in place of every contact. A contact is not
  drawn more than a minute before its first fix.

- A weather feed that supplies its own tiles can name how deep they go for
  each product (`frameMaximumLevel`). Global satellite clouds are then drawn
  from those tiles to that level instead of from one 2048 × 1024 image, so
  they stay sharp when zoomed in; radar and the other tiled products take the
  named level too. Without it, clouds keep the single image and level 3.

- Move vessels every frame. Vessels between fixes, and live vessels a host
  placement places, were redrawn at most every 250 ms with a frame asked for
  once a second; they are now redrawn every frame, and the next frame is asked
  for once the fastest drawn vessel will have moved half a pixel on screen
  (Sameh Khamis, #1747).

- Move satellites every frame. Points were propagated once a second and held
  still in between, so at 1 min/s they jumped about 45 px a second; each now
  glides from its last SGP4 sample (position, velocity, gravity and its rate
  of change) to the world time, resampled every second and whenever time
  moves 30 s from it, within about 10 m of SGP4 (Sameh Khamis, #1746).

- Timeline marks have labels. Hovering a tick shows its label (a launch's
  mission name, or an earthquake's magnitude and place, such as
  `M6.4 · 113 km SSE of Lata, Solomon Islands`), and a tap on or within 6 px
  of a tick goes exactly to its mark rather than to the point tapped; a tap
  elsewhere and a drag work as before. The arrow keys still step from mark to
  mark, and the handle then tells the mark's label with the time to screen
  readers and shows it over the track while focused. A layer's world clock
  coverage may give each mark as `{ time, label, id, kind }` as well as a
  bare time. `worldClock.coverage()` keeps `marks` as the sorted times and
  adds `markDetails`, the merged marks themselves, merged on their whole
  label; a label longer than `WORLD_CLOCK_MARK_LABEL_LENGTH` (60 characters,
  exported from `gods-eye-view/time`) is then cut, ending in `…`, never
  splitting an emoji. A zoom or a pan clears the hovered label, and a label
  is never wider than the track (samehkhamis, #1745).
- The timeline marks only events: launches, and earthquakes of magnitude 6
  and up while the Earthquakes layer is on (about one every two days
  worldwide). It no longer draws a tick for every weather frame, which came
  every few minutes and made the track a wall of dashes; the weather frames
  still set the time the timeline covers, and Play still waits at each next
  frame until it loads. With no mark ahead, the arrow keys step along the
  track. The map still draws every earthquake, and an earthquake layer never
  widens the timeline beyond its strong quakes' own times. The Earthquakes
  layer registers with the world clock (`gods-eye-view/time`) once it is
  initialised, and has time to show only while on;
  `gods-eye-view/layers/earthquakes` adds `EARTHQUAKE_MARK_MAGNITUDE`,
  `earthquakeMagnitudeTitle`, `earthquakeMarkLabel` and `earthquakeCoverage`.
  A weather row's `step` param goes to the previous or next weather frame
  (samehkhamis, #1745).
- The main timeline is the only time control. The Weather panel no longer
  has a slider, step buttons, Latest or Play of its own; it shows the frame
  time instead: the newest frame and its age while live, the timeline time
  alone at a past time; while live it shows the newest frame even when the
  products are suspended (reduced motion, a hidden page, no imagery host).
  The timeline's Play runs the world clock at the chosen speed for weather
  too, stopping at each next frame until it loads, rather than stepping the
  observed frames every two seconds and going round from the last to the
  first. A weather row's `play` and `latest` params move the world clock as
  the timeline does: `play` runs at the timeline's chosen speed, from the
  start when live or at the end, and does nothing while every product the
  row shows is suspended or while there is no time to show. The world clock
  keeps a chosen rate while paused and live (`goLive()` no longer sets it
  back to 1), so any play runs at it, and the timeline's speed shows the
  clock's rate whoever set it (the nearest offered speed for another rate).
  A weather layer made without a weather clock leaves the world clock alone
  until it is first enabled, does nothing once destroyed, and destroying it
  leaves the world clock's time where it is. **Breaking:** the catalog's
  `weatherClock` (`gods-eye-view/application/layers`) no longer has
  `setTarget`, `step`, `latest`, `play`, `pause` or `togglePlay`, its state
  no longer has `playing`, and it no longer attaches itself to the world
  clock as a driver; move time with the world clock (`gods-eye-view/time`,
  also `weatherClock.world`) instead (samehkhamis, #1745).

- A weather source can name its provider for each product with
  `sourceName(kind)`; the Rain radar, Lightning density and Satellite clouds
  rows show it until a manifest names its own, instead of always saying NOAA
  nowCOAST (samehkhamis, #1744).

- Bundle 31,827 cities from Wikidata (CC0) for offline place lookups: the
  nearest city, the cities around a point and a city by name, matched without
  accents (manjunath22466, samehkhamis, #1743).

- Let an application that composes Core use its translator and word Core's
  messages its own way. The `./i18n` entry exports `t`, `tn`, `msg`,
  `translateKnown` and the number and date formatters, and
  `setMessageOverrides({ en: {…}, de: {…} })` shows the application's text for
  any catalog key, in the active locale or else in English (samehkhamis,
  #1741).

- Add a search and a filter (On / Off and category) to the Data Layers panel,
  matching layer names in the UI language, and a section index down its side
  that jumps to each group (manjunath22466, samehkhamis, #1740).

- Give the desktop cockpit the main page's side rails: Data Layers alone on the
  left, and Display and Radio as a right rail that opens one panel at a time
  beside it, at the same height, with Contact and Live Signals restyled to
  match (manjunath22466, samehkhamis, #1739).

- Group the Visual panel into Look, Map source, Overlay and Effects with a
  Reset at its foot, and add a Scope opacity slider (50–100%) that share links
  carry when it is below full; Reset keeps the HUD layout, and the HUD gets
  shadows when Scope is off (manjunath22466, samehkhamis, #1738).

- Let a host application decide where live contacts are drawn.
  `createApplicationCatalog({ placement })` takes a placement provider whose
  `layer(kind)` hands Flights, Military Flights, AIS Vessels, Transit and Rail
  a `place(id, wallMs)` (and optionally `observe(id, fix)`, `forget(id)`):
  each layer tells it every live fix it accepts and draws a contact where it
  places it. Without one, or for a contact it does not place, every layer
  moves as before (samehkhamis, #1737).

- Fix three time readings on the world timeline. A scrub near now goes live
  only within two minutes of now, however long the track: with a layer whose
  source covers years, any time in the last few weeks used to snap to live.
  Fire cards and fire details count a detection's age from the end of the
  24 hours shown, and from now only when live, so a window that ended months
  ago reads "new 3h" rather than "new 105d". Weather and satellite cloud
  frames stay shown, and the latest reads late, for at least one and a half
  of the feed's own frame spacings, so a feed whose frames come an hour apart
  no longer goes blank for half of every hour (samehkhamis, #1736).

- Move Visual to the left rail, after Data Layers, Utilities and Authoring, and
  lead the right column with Context; an open Context or CCTV panel takes the
  column's full height. A switch in each panel header moves that side's panels
  over their rail to the screen edge, and the scroll wheel at a screen edge
  steps through that side's panels (manjunath22466, samehkhamis, #1735).

- Draw transit vehicles as their kind, not one of five: trolleybuses, cable
  cars, funiculars, gondolas and monorails are modes of their own, with their
  own icon, colour, card word and fleet model. A vehicle record may carry its
  route's GTFS `route_type` (`routeType`), which settles its mode before the
  feed's route hints and picks the finer model (a coach for 200, a high-speed
  set for 101). Prague's trolleybuses and Petřín funicular, and Bucharest,
  Cluj and Turin's trams, trolleybuses and metro lines, now read as such from
  the route ids in each operator's routes.txt. Le Havre's funicular, which its
  routes.txt types as a bus, is a named correction that outranks the route
  type (samehkhamis, #1734).

- Draw aids to navigation as buoys instead of ships: a buoy, beacon, RACON,
  light or mark from the vessel feed (or any AIS station numbered 99MIDxxxx)
  is now the fleet set's buoy of its IALA mark (cardinal, port or starboard
  hand, safe water, isolated danger or special mark), standing still with no
  heading, and its icon is a disc rather than a chevron. Its card and readout
  show its kind of mark with no speed or heading. AISStream now subscribes to
  aid-to-navigation reports and names each by its kind of mark and its full
  name; the feed lists every ship ahead of any aid, and `vessels_in_area`
  counts ships only. A virtual aid (a mark broadcast where nothing physical
  stands) keeps its disc, is never drawn as a buoy, and its card says it is
  virtual; vessel sources may mark any record `virtual` (samehkhamis, #1733).

- An aircraft that reports no ground track (parked or taxiing, from adsb.lol
  or a local receiver) now faces its reported true heading instead of north,
  so one taxiing south no longer looks like it is moving backwards
  (samehkhamis, #1732).

- Draw aircraft models in their own mesh colours instead of a 94% flat
  white (amber for military) over the model; the tracked and emergency
  colours now tint the mesh without hiding its paint (samehkhamis, #1731).

- Draw airport ground vehicles as real shapes instead of stacked boxes: the
  car is an operations SUV, the van a high-roof panel van, the fire truck an
  airport crash tender with turrets and the pushback a low tug with a glazed
  cab, all on the ground at their built size (samehkhamis, #1730).

- Draw airport ground vehicles and ground stations as what they are instead of
  the generic plane. An airport vehicle (type `ZVEH`) is a fire truck, pushback
  tug, van or car by its callsign, a ground station (`GRND`) is a new 11.8 m
  radio mast, and one with no altitude stands on the ground instead of at the
  10 km airborne default (samehkhamis, #1729).

- Stories: GEV scenes told as stories on the live globe. A Stories button
  opens Explore, a feed of the scenes GEV ships and the person's own (saved
  from AUTHORING, or drafts) with a pin each and an idle tour between them; a
  story plays with chapters, key moments and its data sources, and Close puts
  the person's view, clock and layers back. Play after a pause, a seek or a
  paused story link goes on from that exact moment. AUTHORING gains
  THUMBNAIL, topic tags and SAVE TO STORIES
  (Manjunath, @manjunath22466; Kevin Rajan, @kvnloo; #1724).

- Collapse the CCTV panel when the layer is switched off. It stayed open with
  an empty frame and a meta line that still described the last camera; the
  meta line of a disabled layer now reads the catalog count. Contacts, Space
  Missions and Clear selected data layers leave the panel as it is
  (asturksever, #1723).

- Satellite clouds on the 3D Tiles map apply their transparency in the shader
  instead of rewriting each image on the page, and changing the cloud filter
  strength no longer builds a new image (mazy1998, #1721).

- The Wind server no longer blocks every other request while it decodes a
  forecast. Decoding runs on a worker thread. A refresh used to block the
  server for 40 to 160 ms, and up to about 1 s when every feed refreshed at
  once. Now it blocks for a few milliseconds. Choosing an overlay after wind
  has loaded fetches only the forecast index and the overlay's field while
  the forecast file is the same (mazy1998, #1717).

- Draw a vessel whose feed sends no length at its ship type's typical size, so
  a cruise ship or container ship no longer shows as its type's smallest model
  (samehkhamis, #1715).

- Draw every 3D model from the project's procedural fleet set: 121 models
  (about 2 MB, MIT like the code) chosen per vehicle by type and drawn life
  size, replacing the eight third-party aircraft models. Flights, Military
  Flights and Local ADS-B pick a model by ICAO type, class and emitter
  category; Vessels, Transit and Rail now draw models too, under the same 3D
  toggle and distances, a ship at its AIS length and beam and a tram, bus or
  train in its mode or category colour. The whole set loads once when a layer
  starts (samehkhamis, #1714).

- Satellite clouds prepare each cloud image about twice as fast, on the globe
  and on 3D Tiles (mazy1998, #1713).

- The AIS vessel store no longer walks every vessel for each position message.
  Expiry runs on the existing 15 s tick and the cap evicts in update order.
  Static data, which used to pile up without a bound, now expires with its
  vessel and is otherwise capped at 50,000 entries, so a vessel heard again
  after 30 minutes silent shows its type and destination only from its next
  static report (mazy1998, #1712).

- `/api/firms` reuses one serialised response for requests that would get the
  same payload instead of rebuilding the whole fire set each time, and gzips it
  for clients that accept gzip. `gods-eye-view/sources/firms-csv` now exports
  `trailing24hWindow`, the trailing-24-hour filter with the span over which its
  result holds (mazy1998, #1711).

- A CCTV camera showing stills no longer keeps the scene rendering 60 times a
  second: the scene redraws when a new image reaches the monitor plane. A video
  feed keeps the scene rendering only while it plays (mazy1998, #1710).

- Shorten the hitch when the Radio directory loads from about 450 ms to about
  180 ms. A station's tags and categories are worked out once instead of for
  every category check (mazy1998, #1709).

- Live Flights aircraft at cruise altitude skip the ground lookup when their
  position is dead-reckoned, and the lookup for the rest formats no numbers
  (mazy1998, #1708).

- Shorten the pause when Submarine cables is switched on from about 0.25 s to
  about 0.13 s. Landing markers are now added a few dozen per frame instead of
  all at once (mazy1998, #1707).

- ALPR cameras no longer take depth samples while the overlay paints, and on
  photoreal tiles a camera's height is remembered once confirmed, so turning
  the layer off and on does not sample it again. On a terrain globe the height
  comes from the loaded terrain. Some badges move a few metres onto the drawn
  surface (mazy1998, #1706).

- Cut the stutter while zooming and panning with Street Traffic on in dense
  cities: loading roads no longer clips and parses the whole road set again
  at once (mazy1998, #1705).

- Fix rendering stopping for good after a wheel zoom with the pointer on the
  centre of a whole-globe view (mazy1998, #1704).

- Switching Shipwrecks on over a loaded globe no longer freezes the page for
  seconds: only the markers in lakes and rivers above sea level read the
  terrain height (mazy1998, #1703).

- Keep the CCTV camera picked with NEAREST, FOCUS or by a scene when it is
  the camera CCTV switched to after the view moved. The pick did not stick:
  NEAREST's own flight, or the next pan, switched to another camera, so the
  panel showed a camera nobody had picked. To keep the camera the list
  already shows, press FOCUS (gekh, #1702).

- Recent Imagery: when the automatic day probes empty, the next ranked day now
  drapes once its probe says present. Focus stayed on the empty day, or moved
  to the nearest card rather than the next ranked day, so the successor never
  reached the map. A day picked while the automatic one was still being probed
  is no longer replaced by that hand-over (gekh, #1701).

- Give counts real plural forms in every language: the wildlife count, the
  Data Library list, the News time window, the GhostMaps event age and the
  bridge radar range now read "1 Tag" and "7 Tage", «0,75 МОР. МИЛИ» and
  «12 МОР. МИЛЬ». Street level words "the view centre" in each language's
  grammar, the News heading Latest agrees with the news it heads, and FOCUS,
  CONFIRMED and the course readout each have their own translation where one
  word served two places (German, @gekh, #1700).

- Generate the Traditional Chinese catalog instead of translating it:
  `npm run i18n -- --zh-hant` writes `zh-Hant` from `zh-CN` with OpenCC `s2tw`
  and its character corrections, and `npm test` fails, naming the key, when
  `zh-Hant` is edited by hand (German, @gekh, #1699).

- Fix the translations of the strings added since the last review (News,
  Data Library, Wildlife Sightings, Shipwrecks, Rail, the vessel and orbital
  cockpits) in all twelve languages: neutral side labels and counts no longer
  break the sentence, terms follow each glossary, and Traditional Chinese
  follows Simplified Chinese again (German, @gekh, #1698).

- Add an `./i18n` entry so an application with its own language menu can
  start, follow and switch the interface language as the globe picker does
  (samehkhamis, #1696).

- Show a selected vessel's photo, credited with its photographer and
  licence, and its MMSI beside its name in the CONTACTS
  view (samehkhamis, #1695).

- End a CCTV camera's monitor plane where its view meets the ground on globe
  maps too, instead of a kilometre-wide plane hundreds of metres up
  (samehkhamis, #1694).

- Show a new CCTV camera's frame the moment it is decoded, with no fade, so
  switching cameras no longer lingers on an empty preview (samehkhamis, #1693).

- Leave browser and system chords alone: a shortcut key held with Cmd, Ctrl or
  Alt no longer runs its single-key shortcut. Copying with Cmd+C or Ctrl+C used
  to turn the CCTV layer on and open the nearest camera, Cmd+F opened the layers
  panel and Cmd+1 to 6 changed the visual style. The Q/W/E/R/T keys of an
  expanded city's points of interest follow the same rule (asturksever, #1691).

- Fix the page freezing for seconds at a time with Transit on over a terrain
  globe, most visibly while zooming over a large fleet. Every reread asked the
  terrain for the height of every trail fix of every vehicle in view; heights
  are now kept per point until the loaded terrain changes, and read within a
  time budget that puts vehicle positions first (mazy1998, review by kvnloo,
  #1688).

- Let an application add its own Cockpit subjects through
  `services.cockpitSubjects`. A provider supplies the subject's position,
  heading and HUD (in the page's language, via `getLocale` and
  `onLocaleChange` from `./i18n`); the camera can follow it without the
  ground clamp, anchored exactly on it, and a generic HUD adds source rows, a
  banner, a veil (its light streaks stand still under reduced motion) and a
  bottom progress line. The Rail and Transit layers expose read and hold APIs
  so a selected train or vehicle can be ridden, and `./layers/rail/paths` is
  exported; that export and the read APIs are experimental.
  `docs/APPLICATION.md` shows a minimal provider. GEV itself registers none,
  and entry to the built-in aircraft, satellite and vessel views is
  unchanged; a provider's subject takes entry when it was selected after them
  (Denis Groshev, @ZloyS, #1686).

- The News layer reads its time from the world clock, so a host that follows
  the clock for News can show a past time's reports with their ages, window and
  counts as they were then. Nothing changes while the timeline is live
  (Denis Groshev, @ZloyS, #1677).

- Show a 999.5–999.9 m camera height as "1.0KM" in the HUD summary and
  "1 km up" in the spoken view state, as at 1000 m. They read "1000M" and
  "1000 m up" (@quanticsoul4772, #1676).

- Add Rail in the Movement group, off by default: live trains from 30 keyless
  operator feeds in the United States, Canada, Australia, Ireland, Finland,
  Spain, Norway, Malaysia, Japan and France, from commuter and long-distance
  rail to the streetcars and trams of Seattle, Cincinnati, Toyama, Bordeaux
  and Montpellier. A new `/api/rail` proxy fetches registered feeds only,
  needs no key and drops buses from mixed feeds. Every train shown is live:
  29 feeds publish GPS positions and Irish Rail its station reports, and 28
  of them show with no setup. No train is placed or moved from a timetable;
  a feed whose live positions fail shows as unavailable. Packs are an opt-in
  extra: `node scripts/build-rail-paths.mjs --feed <id>` (or `--all`) builds
  a feed's path and schedule packs into `.cache/rail-paths/`, which add the
  operator's own route lines, stop names, the next stop and trip-update
  delays to its live trains; Renfe long and medium distance and KTMB, whose
  vehicles name no route, appear once their pack is built. Nothing is
  downloaded when the app starts, and lines are only ever the operator's own
  shapes. Trains are coloured by category (urban, local, regional, national,
  international), each with a chip and legend entry shared via token `02`,
  glide between reports with Transit's delayed playback, are drawn once when
  several feeds carry them, and open a card on click. A selected train that
  is moving is followed by the camera, as an aircraft is, and any other is
  flown to once; the selected train and its line stay on the map from orbit.
  No train is placed in Ukraine. Feeds that publish no licence are used on
  the basis each one's entry records, and their credit never presents that
  as a licence (Denis Groshev, @ZloyS, #1675).

- A weather feed can supply decoded frames to the weather layers. With an
  optional `getFrameImage` or `getFrameTile`, Core draws the images and tiles
  the feed returns instead of reading the image and tile routes; a feed
  without them is unchanged (samehkhamis, #1665).

- Flights, Military Flights and AIS Vessels follow the world clock when their
  source declares a timeline, that is, can answer a snapshot at a given time
  (`source.timeline`, read by `readSnapshotTimeline` from
  `gods-eye-view/sources/live`). Away from live they show the snapshot at the
  clock's time and move on with it as it plays; back at live they poll as
  before. A source's `timeline.subscribe` may also tell of a better answer
  for a time it has answered; paused, the layer loads the time shown again.
  A source with no timeline keeps them live, unchanged (Sameh Khamis,
  @samehkhamis, #1662).
- AIS Vessels are keyed by the stable id their live source gives (`id` on a
  vessel record), not by MMSI: vessels can share an MMSI, through spoofing,
  reused numbers or defaults such as 0, and a number can move to another
  hull. Two vessels sharing an MMSI are now two vessels, each selected,
  followed and carded on its own. The MMSI is an attribute (`mmsi`), shown
  when known and `--` otherwise, up to ten digits; looking a vessel up or
  selecting it by MMSI (an older link, say) still finds a vessel with it, and
  a vessel with no name is no longer named by its id. `vesselSnapshot` takes
  `idFor(row)` for a source whose rows carry an id of their own. Tool and voice results carry the vessel's id beside its MMSI
  (`id`, or `vesselId` where `id` is a display label), and `get_vessel_track`
  also takes an `id`. AISStream has only MMSIs, so its vessels are keyed by
  MMSI and nothing changes there (Sameh Khamis, @samehkhamis, #1662).
- A share link made while a vessel is selected (and the camera follows
  nothing) now opens that vessel: the link names it, opens with the camera
  where it was, looking at the vessel, and selects the vessel once the feed
  has it, at the link's world time when it has one. A vessel id that is a
  source's stable id, such as a UUID, travels as its 16 bytes in a new thing
  field (13), so the link stays short (62 characters where a followed
  aircraft's is 44). MMSI and other ids, and links already shared, are
  unchanged; an app that predates the field opens such a link at the same
  camera, without selecting the vessel. A camera that no follow offset can
  carry (below the vessel's horizon, say) still makes a place view.
  A shared flight, military flight, vessel or satellite that is not reporting
  now says so in a sentence ("The shared vessel isn't reporting now — showing
  where it was at 14:05"), with its id on a second line under it (ICAO,
  NORAD, MMSI or vessel UUID) instead of at the head of the sentence (Sameh
  Khamis, @samehkhamis, #1662).

- Gemini voice messages follow a language change. A Gemini Live status or
  error, such as "Gemini quota is unavailable", is shown in the new interface
  language after you switch it, instead of staying in the old one, as OpenAI
  voice messages already do (Sameh Khamis, @samehkhamis, #1661).

- Keyless Gemini voice no longer blames the microphone. Without
  `GEMINI_API_KEY`, the voice control shows only "Add a Gemini API key in
  Provider Settings", without the microphone-permission hint, as OpenAI voice
  already does (Sameh Khamis, @samehkhamis, #1660).

- Hide street-vehicle brackets and callouts behind buildings and terrain. A
  Street Traffic contact behind a building, a 3D tile, a hill or a tunnel roof
  now loses its bracket and "VEH-nnnn" callout along with its dot, instead of
  having them painted over the facade; aircraft, vessels and satellites keep
  their labels over the scene as before (Sameh Khamis, @samehkhamis, #1659).

- A tracked aircraft's Planespotters photo is shown even when the answer names
  no photographer, linked to its Planespotters page with no credit line,
  instead of no photo at all (Sameh Khamis, @samehkhamis, #1657).

- A tracked aircraft is dimmed as STALE while the whole flight feed is
  stalled, as it is after a missed update, instead of staying at full
  brightness (Sameh Khamis, @samehkhamis, #1656).

- A long flight keeps its origin and destination when weather or airways take
  it far off the great circle: the route check now allows 200 km or 15% of the
  route's length, whichever is larger (623 km for JFK–SFO), while a short hop
  still allows 200 km (Sameh Khamis, @samehkhamis, #1655).

- A tracked flight's trail splits at feed gaps, impossible jumps and reports
  without altitude instead of joining a day of history into one line, keeps
  every history point, and follows the path the aircraft was drawn along so it
  no longer cuts across turns. A tracked aircraft that stops reporting shows
  STALE, keeps flying on its last heading for five minutes, then stops dimmed
  as SIGNAL LOST and is kept ten minutes after its last report; aircraft on or
  near the ground hold instead (Sameh Khamis, @samehkhamis, #1654).

- A FIRMS snapshot that ends at a set time (`at`, epoch ms, from a source that
  serves one) is no longer labelled live: the Active Fires row reads
  `NASA FIRMS · 24 h to 10-21 15:00 UTC`, and `get_active_fires` says "in the
  24 hours to" that time and reports it as `window_end` (samehkhamis, #1650).

- Show a photo of the tracked aircraft. Tracking a civil flight asks
  Planespotters for that aircraft's photo, and the CONTEXT panel's CONTACTS view
  shows it with the photographer's credit and a link to the photo's page. A
  flight lookup (type, route or photo) that failed temporarily is now asked
  again after a minute instead of staying empty for the session, and a callsign
  change drops the previous callsign's route (Sameh Khamis, @samehkhamis, #1647).

- Street Traffic Lines build one set at a time while a city loads, instead of
  one per paint, so panning with Lines on no longer piles up line builds
  (Sameh Khamis, @samehkhamis, #1645).

- Keep buses and trains off rooftops and out of bridge decks on the photoreal
  3D tiles: the ground floor probes the rendered mesh where each vehicle is,
  keeps each reading at the point it was taken (up to sixteen a cell) and
  answers from the reading nearest the vehicle, instead of one probe at each
  110 m cell's centre that lifted every vehicle in the cell onto whatever lay
  there. Transit probes each vehicle's latest point, and grounded flights read
  the floor at their own position (Sameh Khamis, @samehkhamis, #1642).

- A sun just below the horizon reads `SUN 0°` in the HUD summary and
  `SUN: 0.0° EL` in the corner readout, not `SUN -0°` or `SUN: -0.0° EL`
  (@quanticsoul4772, #1640).

- Voice on OpenAI connects again: OpenAI Realtime refused every session, so
  the mic failed with "Failed to create Realtime token", because
  `resolve_area`'s area-id pattern uses Unicode classes it no longer accepts.
  Voice leaves those patterns out, as typed chat does; area ids are still
  checked before the tool runs (avaldini, #1638).

- Keep the orbital cockpit's sensor strip steady through a zoom step, load the
  satellite owner flags at startup from one generated 15 KB sheet, and name
  "Place names" in the loading status while the place-name packs load on first
  lookup (Sameh Khamis, @samehkhamis, #1637).

- Draw rows take an application's own actions: `createApplicationTools({
  drawMarkActions })` adds buttons to drawn areas' and lines' rows, each given
  the shape's `[lon, lat]` geometry, with what it answers shown under the row.
  The standalone build passes none and is unchanged (samehkhamis, #1636).

- An application built with fewer layers no longer restores, saves or shares a
  layer it does not have when a link or saved state from a full build names it
  (samehkhamis, #1634).

- Earthquake counts on the map, in the Context card and from `get_earthquakes`
  exclude events USGS classifies as explosions, quarry blasts or other
  non-earthquake types (@ariannamethod, #1633).

- Add Swedish (sv) to the language picker: the whole interface in Swedish,
  with Swedish number and date formats and a style guide and glossary in
  docs/translations/sv.md (Kaj Obst, @Kajjan7610, #1630).

- Add 34 keyless feeds to the Transit layer, the first in Central and Eastern
  Europe, Italy, Spain, France, Japan and Malaysia: Szczecin, Lisbon (Carris
  Metropolitana and the city's Carris), Prague, Warsaw, Kraków, Poznań,
  Gdańsk, Rzeszów, Vilnius, Bucharest, Cluj-Napoca, Iași, Rome, Turin, Venice
  (buses and waterbuses), Bordeaux, Montpellier, Rouen, Toulon, Le Havre,
  Tours, Málaga, Sendai, Johor Bahru, Kota Bharu, Adelaide, Atlanta, Denver,
  Edmonton, Halifax and Victoria. Each feed records its licence, or that none
  is stated, in the registry and DATA_SOURCES.md. Speeds published in km/h
  (Lisbon, Montpellier, Toulon) are converted to m/s by the proxy; route ids
  read as the line on the vehicle; Prague metro, trains, trams and ferries,
  Bordeaux trams and boats, the Rouen Métro, Le Havre trams and Venice
  waterbuses take their own mode. The Warsaw and Poznań credits carry the
  data date their terms ask for, and the data.gov.my feeds are fetched at
  most twice a minute to stay inside the API's rate limit (IMBrandao).

- Turning CCTV on opens the camera nearest you instead of the first camera in
  the catalog, which showed a Sydney camera in London. A share link opens on
  the camera nearest the shared view once its flight lands (samehkhamis, #1620).

- Add an optional Giroc / Webcam Romania CCTV source pack with corrected
  coordinates, live HLS, a snapshot fallback and provider attribution. Allow
  HLS segments up to 8 MiB so high-resolution cameras whose segments exceed
  4 MiB can play, while retaining the 24 MiB per-session cache and existing
  origin and session limits (NeoXrated23, #1619).

- Add Icelandic road cameras from the Icelandic Road and Coastal Administration
  (Vegagerðin) as a CCTV pack. The camera list is one keyless JSON request to
  `gagnaveita.vegagerdin.is/api/vefmyndavelar2014_1` (about 500 views at 166
  stations); frames are JPEG stills in `www.vegagerdin.is/vgdata/vefmyndavelar/`,
  and only links inside that directory are registered. The catalog is fetched
  over https with redirects refused and a 2 MiB body cap. An explicit facing in
  the view description ("til vesturs", "í suður", "séð austur") sets a
  high-confidence heading; other views keep the low-confidence fallback pose.
  IRCA publishes the images under CC BY 4.0, credited in the Data attribution
  popover. Loads the 250 views nearest Reykjavík, Akureyri, Egilsstaðir,
  Ísafjörður and Selfoss; `CCTV_ICELAND_MAX_SOURCES` changes that cap and
  `CCTV_ICELAND_ENABLED=0` turns the pack off (daikaginza, #1617).

- Typed chat on OpenAI answers again: OpenAI refused every message because
  `resolve_area`'s area-id pattern uses Unicode classes Chat Completions does
  not accept. Chat leaves those patterns out; area ids are still checked
  before the tool runs (samehkhamis, #1616).

- French catalog review: missing narrow no-break spaces, apostrophes, one
  mistranslated message and the Starlink shell wording (abiyeenzo, #1611).

- Street Traffic offers separate Lines and Dots toggles while live flow is on:
  Lines draws each road with flow in green, amber or red, and Dots shows or
  hides the moving dots. A host can choose which road modes it offers; without
  OpenStreetMap the layer never draws simulated roads (#1609).

- Add the Data Library. New regional and niche sources no longer join the
  Data Layers panel: **Browse data library** at its foot lists live entries
  (a manifest each in `src/library/entries/`, fetched from the provider, never
  bundled) with their licence, coverage and what this instance needs to serve
  them, and **Add** puts one under a Library heading. Datasets (GeoJSON, CSV,
  ArcGIS), raster tiles and host-layer packs are supported; selections persist
  and travel in share links as `lib=`, separate from the layer tokens; one
  generic `/api/library` proxy serves entries without CORS. Seeded with NASA
  EONET events, EIA and WRI power plants, NWS alerts, NOAA tide stations,
  Smithsonian volcanoes, NASA Black Marble, and the
  opt-in IMF PortWatch and CCTV packs, plus the City of Amsterdam's
  traffic and ANPR camera positions (opt-in; contributed by @Maher-Reven in
  #251). FEMA USA Structures and the
  National Bridge Inventory load what is in view once you zoom in, and
  Addresscloud's EPC ratings stream from Source Cooperative's GeoParquet on
  S3, coloured A–G with live legend counts. Open tile overlays (geology,
  biodiversity, surface water, national aerial photos and maps)
  join GDACS alerts and EPA Superfund and TRI facilities. 57 aerial photo
  layers from the Open Imagery Register (national programmes across Europe,
  NSW, NAIP and US state, county and city services, WMS and ArcGIS export
  included) show their resolution, true-ortho flag, years flown and refresh
  cycle in Browse; aerial photos stay above every other drape, are clipped to
  their coverage, and the providers' blank fill no longer whitens the globe.
  Kartverket's open Norwegian maps (topographic, nautical charts, hillshade,
  terrain relief, sea depths, boundaries and the cadastre) and Mapterhorn's
  global terrain, drawn in the browser as shaded relief with an elevation
  legend, are in the library too. Stat tiles head the dialog. A library layer's row has
  Zoom to layer and Remove icons, and the dialog has Zoom and a confirmed
  Remove all (asturksever, #1604).

- MCP and voice tools resolve place names through the keyless Photon geocoder
  when the server has no geocoder configured, instead of failing for every
  name. `PHOTON_URL` chooses its endpoint or turns it off, as for the search
  box (asturksever, #1603).

- The CCTV Street View fallback answers only for cameras the server lists, at
  their catalog position; a request sets only the view. Bundled seed cameras
  get the placeholder. A per-IP limit on `GEV_RATELIMIT_GOOGLE_PER_MIN`
  (default 120) keeps the Google key from serving as an unmetered Street View
  service (asturksever, #1602).

- Without a Mapillary token, Street Level starts on the first keyless source
  (KartaView) instead of opening on Mapillary's `KEY REQUIRED` with nothing on
  the globe. A share link that turns a source off is respected
  (asturksever, #1601).

- Without `OPENAI_API_KEY`, the mic now says the key is missing and to add it in
  Provider Settings, instead of showing the raw server error with a hint to
  check microphone permissions. `/api/realtime/token` returns
  `code: "API_KEY_MISSING"` with its 503 (asturksever, #1599).

- `F` now collapses and reopens the Data Layers panel the way the panel's own
  button does, and its rail entry stays. Before, `F` hid the panel together
  with its rail entry, so only another `F` brought it back. When `F` or a
  panel's collapse button hides a panel that holds the focus, including one
  the opened panel folds away, the focus moves to that panel's rail entry;
  in Cockpit, focus in the Contact card it folds moves to the card's expand
  button (asturksever, #1598).

- Add Hebrew (he), the second right-to-left language: the title, rails, dock
  and corner row mirror, numbers keep Western digits, and plurals use the
  one/two/other Hebrew forms. Noto Sans Hebrew joins the font stacks and the
  style, plural and glossary notes arrive in docs/translations/he.md
  (Hebrew, @meirm, #1594).

- Add the News layer (Events ▸ News) and its right-rail NEWS panel: the last
  24 hours of news, narrowed in the panel to the last 12, 6, 3 or 1 hours with
  the hotspot counts read for that window. Markers are coloured by severity
  only, with hotspot beacons, outlines with disputed areas, picture cards for
  major events and a continuous feed whose cards fly the globe to the event.
  An open card plays the post's clip on request. The panel has two sections.
  Conflicts lists the hotspots' news. Local, below 3,000 km, lists every
  report in the area at the view centre, newest first, names and outlines that area on the
  globe, and shows those reports on the map instead while it is chosen; a
  disputed area is named as itself and read from no country's outlets. Set
  `GEV_NEWS_ORIGIN` to a news server and the local server forwards the
  layer's three read routes there. Unset, Core answers them itself:
  Conflicts from the last 24 hours of GDELT 2.0 event exports with no key
  (physical violence only, one report per story at GDELT's place for it,
  titled from GDELT's GKG files for the newest 3 hours), plus Liveuamap's
  mapped items with `LIVEUAMAP_API_KEY`; Local from World News API with
  `WORLDNEWSAPI_KEY`, at most `WORLDNEWSAPI_DAILY_READS` reads a day
  (default 30), each country's news kept for at most 1 hour. The routes
  refuse cross-site and proxied requests. A section says when its key is
  required, refused or out of its daily allowance. The Data attribution popover credits the GDELT
  Project, World News API and, once its items show, Liveuamap
  (Denis Groshev, @ZloyS, #1593).
- Cockpit Regional News holds its list to the last 24 hours, newest first, on
  the server and in the client, and labels its four states apart: fresh
  results with no banner and a `LAST 24 H` footer, earlier results kept after
  a failed refresh near the same place as `CACHED · REFRESH FAILED`, `NO NEWS IN THE LAST 24 H`,
  and `REGIONAL NEWS UNAVAILABLE`. The banner is now really hidden over a
  populated list, and the footer no longer reverts to a static `RECENT` on a
  page change (Denis Groshev, @ZloyS, #1593).

- Add Wildlife Sightings in the Wildlife layer group, off by default, using
  keyless iNaturalist observations within 48 h (whales 7 d) and Acartia Salish
  Sea marine mammals. CONFIRMED and taxa filters share via token `9`.
  A noninteractive density glow accompanies real-sighting taxon badges,
  decluttered species labels and credited ambient photos. Selection stays
  pinned across camera and sample changes and opens an anchored photo card
  with a contained image, creator/licence and one iNaturalist source link.
  Obscured and Acartia sightings use text-only cards; private records and
  Acartia comments are excluded. Attribution appears in the layer row and
  Data attribution popover. Cached progressive tiles, bounded image/billboard
  work and a paced queue preserve iNaturalist's 60/minute and 8,000/day limits.
  All 11 locales supported. (lyehe, #1591)

- Keep keyless place search on a nearby exact match for names written in
  non-Latin scripts instead of discarding the match and retrying without its
  proximity ranking (mertkayacs, #1585).

- New Shipwrecks layer (Events): about 8,000 wrecks from EMODnet (CC BY 4.0)
  and Wikidata (CC0). Each has a card with deaths, date, vessel, cause, depth,
  position quality and a source link. Markers grow with the death toll, and
  a start and end year picker filters by period (IMBrandao, #1583).

- Fix the translations of the voice area cards, the fire confidence filter,
  the drone airspace layer and Sea Marks: one word for "landmark" per
  language, the airspace layer names the airspace again, and Traditional
  Chinese follows Simplified Chinese again (German, @gekh, #1581).

- Hold the orbital camera on a mapped site as the satellite passes over it,
  from a click on its marker or its Live Signals row, and list nearby sites
  and satellites in orbit's Live Signals, where a row focuses a site or rides
  a satellite (Denis Groshev, @ZloyS, #1580).

- When the globe stops drawing after a render error or a lost WebGL context,
  an alert dialog says so instead of leaving a frozen or black globe behind
  working controls. Retry restarts drawing (Reload after a lost context), and
  Reset view reopens the app without the view restored from the address bar.
  Cesium's "Rendering has stopped" panel no longer appears in the app
  (German, @gekh, #1579).

- Space Missions no longer locks the workspace when its mission index fails to
  load (429, timeout or bad payload): entry rolls back to the previous layers
  and camera view and a toast says the index could not load (German, @gekh,
  #1578).

- A vessel whose ambient card is on the map no longer gets a Detection callout
  showing through the card and covering its speed and course. A vessel whose
  card the overlay did not paint keeps its callout (German, @gekh, #1577).

- Say why Transit and Bike Share are empty outside coverage. Over a city with
  no feed or system (London, Tokyo) their Layers rows say so and count the
  covered regions or systems, or say how low to fly, instead of `never`;
  leaving coverage clears the last-update time (German, @gekh, #1576).

- Give transit vehicle icons a readable front: the bus, tram, metro and unknown
  glyphs now carry a nose or cab in their outline, so the direction of travel
  shows at fleet size and survives the sensor profiles. A vehicle with no known
  course gets a symmetric outline instead of one that points north, and
  switches to the pointed glyph once a course arrives (IMBrandao, #1574).

- Stop the browser caching a refused Google Places or Geocoding answer, so a
  fixed key works at once (Rudy Celekli, @rudycelekli, #1570).

- Show a fire perimeter under one acre at its reported size. The incident card
  rounded WFIGS sizes to whole acres, so a 0.25-acre fire read "0 ac"
  (Rudy Celekli, @rudycelekli, #1569).

- Chat autocomplete finds Arabic suggestions typed without short vowels or
  shadda, so «تتبع» now suggests «اعرض تتبّع الرحلات المباشر»
  (German, @gekh, #1561).

- Zoom imaging satellites past 8×, up to 128×, as far as their sensor's
  confirmed swath allows at the live altitude, with a to-scale swath strip, a
  SENSOR step, mouse-wheel zoom, imagery pre-loaded ahead of the ground track and
  the TLE's age (Denis Groshev, @ZloyS, #1560).

- Ride a tracked satellite in an orbital view: a track-up nadir camera, 1–8×
  zoom, off-nadir tilt with an approximate swath, a CURRENTLY OVER line, and the
  owner's flag, operator and TLE identity. `C` no longer enters or leaves first
  person; double-click and the entry buttons do (Denis Groshev, @ZloyS, #1559).

- File satellites under six classes, Stations, Imaging, Telecom, Starlink,
  Probes and Debris, each with a toggle; all but Starlink show by default.
  Classes come from CelesTrak SATCAT, the UCS Satellite Database and name rules
  (Denis Groshev, @ZloyS, #1558).

- Ride the selected AIS vessel from its bridge: an eye height by vessel type,
  dead reckoning between fixes, a bridge HUD with a 3–24 NM radar, look-around
  with the arrow keys, and a waterline read from the scene so river boats sit on
  the river rather than at sea level (Denis Groshev, @ZloyS, #1557).

- Enter Cockpit with only the ridden aircraft's layer on. Contacts is no longer
  required, and ending Contacts mid-session keeps the view and the layer it
  rides; turning off the aircraft's own feed ends the view, a missing other
  feed reads `… FEED OFF · PARTIAL PICTURE`, and double-clicking the followed
  aircraft or the entry beside its readout enters it (Denis Groshev, @ZloyS,
  #1556).

- Stop requesting Suomi NPP in Active Fires. NASA stopped delivering its data
  on November 2, 2026, so `VIIRS_SNPP_NRT` returned no rows while still costing
  a MAP_KEY transaction on every refresh; the layer now merges VIIRS NOAA-20,
  VIIRS NOAA-21 and MODIS (IMBrandao, #1552).

- Keep the phone Cockpit's Display and Radio launchers off the flight
  instruments. In the phone layout (720 px wide and below), the collapsed row
  of the flight and bridge views now sits centred on the Reset/Exit axis
  above the reticle, clear of the destination cue, instead of right-anchored
  over the ground speed and altitude readouts. On short landscape phones it
  stays on screen and tappable below the vision controls, though it may cover
  the top of the readouts. Very short or narrow split-screen windows keep
  the old place above Reset/Exit. The first-visit Stories announcement waits until
  Cockpit closes (Denis Groshev, @ZloyS, #1549).

- The Nominatim disk-cache test checks the cache directory and file modes
  only where POSIX modes exist, so it no longer always fails on Windows
  (quanticsoul4772, #1547).

- Keep typed chat's view when switching AI Provider: Settings opened from
  chat stay chat's Settings for the new provider instead of falling back to
  voice and widening the dock. Opening chat or closing the
  voice panel now also clears a voice error left on the dock (Manjunath,
  @manjunath22466, #1546).

- Finish the typed AI chat translations. The "Reset to globe view" and "Show
  earthquakes" quick commands are now translated, Traditional Chinese follows
  Simplified Chinese again, Arabic docks the panel to the side it actually
  lands on, and the new strings use each language's glossary terms
  (German, @gekh, #1545).

- Stop fetching the active CCTV camera's pictures when nobody can see them. The
  monitor plane skips its 10 s still while it is off screen or below the
  horizon, and the still preview waits for a visible tab and an open panel or
  Context camera card (on phones, the open Cameras or Context sheet) (Byrd-IT, #1543).

- Recent Imagery takes a box dragged across the dateline as the short box across
  ±180° instead of refusing it as about 360° wide. A day counts when either side
  has imagery. A side confirmed empty is not draped, and the VIIRS overview
  drapes only a side confirmed to have data. Voice accepts named areas across
  the dateline. EXPORT and `get_recent_imagery` refuse such a box, since
  Worldview Snapshots cannot draw one (Byrd-IT, #1540).

- Keep retained Active Fires heat imagery hidden when an empty filtered layer is
  re-enabled while a new snapshot is pending (radianx, #1535).

- Keep the globe in view from orbit. Cesium's free look (Shift+drag) turned
  the camera in place, so a few drags from the whole-globe view left only
  stars, and the pose stayed in the share link. Free look now works only below
  1,000 km, and above it a drag that starts on the stars orbits the globe
  instead of turning the camera; a camera move that ends above it with no
  planet surface in view (inside the scope keyhole when the scope is on) turns
  straight down; and voice tilt and turns from orbit stop while the planet is
  still on screen and say so instead of reporting a turn they could not make.
  Thanks to [Chad Elliott](https://github.com/THEtheChad) for the review that
  closed the drag path and kept authored scenes framed (Manjunath,
  @manjunath22466, #1532).

- FIRMS fire ages round to whole hours before choosing a unit, so an age of
  47.5–48 hours reads "2d", as exactly 48 hours does, not "48h". Detections
  are filtered to the trailing 24 hours, so this shows mostly in the
  `STALE · cached {age}` stats line after about two days without a successful
  refresh (@quanticsoul4772, #1531).

- Add an adjustable event-age filter across S2 GhostMaps products, defaulting
  to seven days with 1-, 3-, 14- and 30-day choices and an All markers option.
  Preserve undated features, save the selected window and expire old events
  while the map stays open. Thanks @dylanmaniatakes (#1528).

- The agent and voice query tools wrap whole-degree directions into 0–359, so
  a vessel course or heading, aircraft course, transit bearing, camera heading
  or satellite azimuth that rounds to 360 reads 0 (@quanticsoul4772, #1524).

- Keep the globe on screen when zooming out from a tilted view. User zoom is
  capped at 40,000 km, and above 300 km outward zoom pitches the view down so
  Earth stays framed. Correction finishes when zoom stops, respects tilt
  gestures and stricter host limits, and yields to other camera actions
  (asturksever, #1522).

- Cockpit Contact counts and the Contacts list name the provider that
  answered, marked `FALLBACK` or `STALE` as in the Layers panel. Flights from
  the adsb.lol fallback no longer read OpenSky, and vessels no longer always
  read AISStream (German, @gekh, #1521).

- Voice "tilt the camera" works from the top-down view a fly-to lands on: the
  camera swings about the place under the crosshair, keeps its heading, and can
  tilt to a spoken angle ("tilt 45 degrees") or a default oblique view. A tilt,
  orbit, pan or rotate said with a fly-to ("fly to Paris and orbit it") now
  waits for the flight to land, and is dropped if you move the map meanwhile
  (Manjunath, @manjunath22466, #1520).

- The Global Context range ring pulses like a sonar: three dim rings with a
  soft inward glow grow from the subject to 250 km, and the ring flashes as
  each one arrives. Flights, military aircraft and AIS vessels a pulse crosses
  get a brief echo around their brackets. The pulses run for about 9 s after
  a selection or camera move, dimming the ring between flashes, then rest
  with the ring steady on screen, so a parked view stops repainting. Under
  reduced motion there are no pulses and the ring stays on screen
  (manjunath22466, #1519).

- Draw the Global Context 250 km range ring as a 4 px line with a dark halo,
  so it stays visible over desert, snow, ocean and forest and under the FLIR,
  NVG and CRT styles, where the old 1 px outline disappeared (manjunath22466,
  #1518).

- The timeline brings launches up as the time passes them, offers play
  speeds from real time to a week a second, and plays smoothly, holding only
  when the next weather frame has yet to load, with a spinner by the time
  while it waits. The time rides in a bubble over the handle. The track zooms
  with a scroll or a pinch, drags along, and goes to the time under a tap, on
  a phone as on a desktop. Zooming out on the globe stops while the globe is
  still in view instead of leaving it a speck (samehkhamis, #1513).

- One world clock now drives everything with a time of its own: the sky,
  the HUD clock, satellites, launches and weather. A timeline along the
  bottom of the screen, shown while one of those layers is on, plays, pauses
  and scrubs it, with a tick for each launch or frame and a way back to
  live. Share links made away from live carry the time (samehkhamis, #1512).

- Routing outages report "Routing service unavailable" in voice route planning
  and "Routing unavailable" in Directions instead of "no route found"
  (quanticsoul4772, #1509).

- Add a typed AI chat beside the voice mic in the command dock. Replies are
  silent and never use the microphone; messages run the same map actions as
  voice through OpenAI Chat Completions (`OPENAI_CHAT_MODEL`) or Gemini
  `generateContent` (`GEMINI_CHAT_MODEL`). Chat is throttled per IP by
  `GEV_RATELIMIT_OPENAI_CHAT_PER_MIN` or `GEV_RATELIMIT_GEMINI_CHAT_PER_MIN`,
  which default to that provider's voice throttle, and `GEV_PREFER_CODEX_OAUTH`
  turns OpenAI chat off. The chat and voice panels minimize to a bar or dock
  beside the right rail, and step aside for the Location and Visual Presets
  trays (Manjunath, @manjunath22466, with Darren Dignam, @darrendignam, #1507).

- Expand CCTV coverage with a keyless Taiwan Highway Bureau fallback, 1,120
  Québec camera locations, City of Ottawa traffic cameras (needs a free city
  access certificate, `OTTAWA_CAMERA_CERTIFICATE`), and 2,230 curated
  image-backed cameras from Oregon and Japan (InoukT, #1506).
- Québec 511 in-browser video is opt-in (`CCTV_QUEBEC_VIDEO_ENABLED=1`) and
  loads only after the viewer presses Play; enforce provider-specific frame
  refresh limits, and report recognized MLIT maintenance images as degraded
  instead of healthy camera snapshots.

- The side panel rails show each panel as a labelled pill while no panel on
  that side is open, and fold to icons once one opens. `UiRail` takes
  `collapsible` for this (samehkhamis, #1501).

- `build/register-vue` loads components on the test thread and keeps compiled
  components between test processes in a per-user cache directory, so Node
  tests that import views run about twice as fast. `GEV_VUE_CACHE=0` compiles
  every time (samehkhamis, #1500).

- The language picker switches language in place instead of reloading the
  page. Views re-render; code that publishes translated text words it again
  through `onLocaleChange` (`src/i18n/index.js`), and `<html lang>`/`dir` and
  the page's `data-i18n` markup follow. `persistLocale` replaces
  `persistLocaleAndReload`, and `registerUnsavedWork` and the switch's
  unsaved-work prompt are removed, since a switch no longer loses anything
  (samehkhamis, #1499).

- A map source's `unavailableReason` may be a function, read when the reason
  is shown so it follows the locale; the sources from `createDefaultMapSources`
  (`./maps/defaults`) give functions. `MapSourceController` reads either form
  (samehkhamis, #1499).

- The application views translate their text with `t()` as they render,
  so it follows the active locale; they no longer carry `data-i18n*`
  attributes, and `npm run i18n` rejects those in a Vue template. The boot
  pass (`applyDocumentTranslations`) still translates static page markup
  such as the loading screen and a host's own markup (samehkhamis, #1499).

- The page's locale lives in a vue-i18n instance installed in every
  application view, and `t()`, `tn()` and the Intl formatters read it from
  there, so a view that translates while rendering renders again when the
  locale changes. `bindLocale` (`src/i18n/index.js`) keeps the locale in a
  given ref; Core's Vite config builds vue-i18n without its message
  compiler. Catalogs, messages and call sites are unchanged
  (samehkhamis, #1499).

- Cockpit's Display popover shows the Display panel's own HUD, Detection,
  Parameters and 3D groups through Vue teleports: `CockpitDisplayPortal`
  publishes the popover's slots (`publish`, with `afterRender` to lay out once
  they have moved) instead of moving the groups itself (samehkhamis, #1499).

- The Cockpit utility strip's measured layout renders from the `gev-cockpit`
  store: the layout pass publishes `utilityLayout` (the HUD's
  `--cockpit-utility-*` lengths, `primaryOnly` and `hideCollapsed`), and a host
  constructing `CockpitController` passes `publish.utilityLayout` beside its
  other publishers (samehkhamis, #1499).

- The Cockpit Contact and briefing cards' collapse renders from the
  `gev-cockpit` store: the controller publishes `contextCollapsed` and
  `signalCollapsed` in its presence, and each card's `data-collapsed` and its
  toggle's state, words and icon follow it (samehkhamis, #1499).

- The panels' own state classes (`collapsed`, `dock-pinned`, `dock-pinned-top`,
  `layout-auto-collapsed`, `accordion-collapsed`) render from the
  `gev-panel-chrome` store: the shell, the rails and the accordion present each
  panel's state there instead of writing its classes. `layoutLeftPanelRail` and
  `layoutRightPanelRail` (`./ui/layout`) now call
  `onCollapse(panel, {collapsed, auto})` and leave drawing it to the host.
  Without a shell to own the panels, the voice tools' `set_panel_open` now
  reports that there is no panel to open instead of writing its classes
  (samehkhamis, #1499).

- The shell's panel chrome no longer writes the panels' collapse buttons, the
  dock tray toggles' names or the dock pins' pressed state: it presents each
  panel's open and pinned state to the `gev-panel-chrome` store, and the
  buttons, now views, call it there. `bindPanelDisclosure` (`./ui/panels`) binds
  only a panel's Escape; it no longer takes `buttons` or `onChange`. `UiButton`
  joins the component kit (samehkhamis, #1499).

- `SceneControls` (`./ui/scenes`) no longer takes `elements` or writes the Scene
  panel's buttons, status, progress or runtime chip: it presents them to the
  `gev-scenes` store and the panel's buttons call its actions there.
  `sceneElements`, `presentSceneButtons`, `presentSceneProgress` and
  `presentSceneRuntime` give way to `sceneButtonsDisabled` and `scenePercent`.
  It no longer stands down when the page has no Scene panel: ESC still stops a
  playing scene and the runtime chip still shows (samehkhamis, #1499).

- `initFirstRunExperience` (via `./application/chrome`) no longer writes the
  launcher's classes, attributes or text, or removes the card: it presents them
  to the welcome view's `gev-first-run` store (its new `store` option) and
  connects the controls the view's buttons call (samehkhamis, #1499).

- `IntelHUD` (`./ui/hud`) no longer builds or writes `#intel-hud`: it hands its
  readouts, visibility, layout variant and style colors to its `publish` option,
  and Core's `intel-hud` view renders them. A page places that view with
  `<div class="gev-view" data-gev-view="intel-hud">` instead of a bare
  `#intel-hud` element. `./layers/vessels` shows the selected vessel's HUD
  readout through `services.readouts.presentSelectedVessel()` instead of writing
  `#hud-ais-vessel`; the application passes `src/hudReadouts.js`, which IntelHUD
  follows (samehkhamis, #1499).

- `LocationControls` (`./ui/location`) no longer builds the city and landmark
  pills or writes the mini status: it presents the tray, including the search
  error (`setSearchError()`), and hands it to its `publish` option, and Core's
  dock renders it and calls `chooseCity()` and `choosePoi()`. Its `elements` are
  now only `search`: `resetButtons` and `searchToggle` are gone, and the reset
  buttons and the search toggle call its new `reset()` and `toggleSearch()`. It
  presents the search field's open and searching state too (`searchExpanded`,
  `searching`; a `searchExpanded` option starts it open), set through
  `setSearching()`, `settleSearch()` and `closeSearch()`, and a host renders the
  field's `expanded` and `searching` classes from it; `LocationSearch` takes a
  `setSearching` option in place of writing the field's class, and
  `NavigationController` a `settleSearch` option in place of `searchInput`.
  `createOrbitIndicator()` is replaced by `showOrbit(active)`, which adds the
  ORBIT indicator to the presented tray as `orbit: { active }` (null until
  offered) (samehkhamis, #1499).

- `createMapSourceControls()` (`./ui/maps`) no longer renders the map source
  chips into a `container` or writes a `statusElement`: it presents the chip row
  and status badge and hands them to its `publish` option, and Core's dock
  renders them and calls `select()`. `renderMapStackChips`, `syncMapStackChips`
  and `MAP_STACK_CHIP_CLASS` are removed (samehkhamis, #1499).

- `./layers/launches` no longer writes the Space Missions roster or the selected
  mission panel into `#space-mission-panel-host`: the layer publishes both
  through `subscribePanel(listener)` and Core's Space Missions views render
  them, calling the layer's panel commands (`selectMissionAt`,
  `selectPreviousMission`, `selectNextMission`, `deselectMission`,
  `focusSelectedLaunchSite`, `startSelectedReplay`, `toggleReplayPause`,
  `cancelReplay`, `setReplaySpeed` and the `roster*` preview inputs). The
  `bindMissionRosterItemKeyboardPreview`, `captureMissionRosterFocus` and
  `restoreMissionRosterFocus` helpers are gone; the roster keeps focus itself
  (samehkhamis, #1499).

- `./layers/awareness` no longer writes the Contacts panel into
  `#military-awareness-panel`: the layer publishes a plain panel view through
  `subscribePanel(listener)` and Core's Contacts view renders it, calling the
  layer's `navigatePrevious`, `focusCurrent`, `navigateNext` and `focusTarget`.
  The `awarenessPanelControlKey`, `captureAwarenessPanelFocus` and
  `restoreAwarenessPanelFocus` helpers are gone; the view keeps focus itself
  (samehkhamis, #1499).

- `./ui/cctv` and `./ui/radio` import Vue and Pinia: their controllers publish
  the panel's state to a store that the CCTV and Radio views render, instead of
  writing the panel's markup themselves (samehkhamis, #1499).

- `./ui/display`'s `bindDisplayControls` is gone: the Display panel's controls
  and the dock's style buttons call their owner through the display store's
  `connect`/`act`, and its allocation and 3D model choices are the kit's
  `UiSegmented`. `initDrawTool` takes `connect(actions)`, which returns their
  disconnect, and no longer listens on the Draw controls; its view publishes
  `color` and `label` too, and the shape choice is a `UiSegmented`.
  `initGeoFileImport` takes `connect(actions)` the same way and no longer
  listens on the Import button, picker or list, nor restores focus itself: the
  `GeoImport` view does both, and its `publish` need not settle once the list
  renders. Street Level's fit and panorama filters and Recent Imagery's mode are
  `UiSegmented` too: the Street Level store's owner answers `setPano` and
  `setRenderMode`, and `RecentImageryReadout` takes `onSetMode`. The Radio
  panel's and Cockpit's internet radio controls and the tuner slider's events
  call `RadioControls`, and the local RTL-SDR card's controls
  `LocalSdrControls`, through the radio store's new `connect`/`act`; the card
  labels its gain options itself. `act` returns what the answering action
  returned. The Display, Radio, RTL-SDR, Cockpit, mission replay, style
  parameter, rail card, observation timeline, imagery opacity, Street Level date
  and Bhote Koshi sliders are the kit's `UiSlider`, a native range input that
  emits numbers, and the pressed toggles are the kit's `UiButton`, which gains
  `pressedClass`; so are the rail card chips, map source chips and location
  pills (which now report `aria-pressed`), and the voice card's chips are the
  kit's new `UiChip`. The selects are the kit's new `UiSelect`, the status
  badges its new `UiBadge` and the one-line empty states its new `UiEmpty`. The
  top-center clear, share, tilt, north-up and reset buttons, and the cockpit's
  reset, call the shell through the new globe actions store, which also carries
  the camera's tilt and compass heading. The recording safe frame renders what
  `RecordingControls` publishes to the new recording store. `syncScopeControls`
  (`./ui/display`), `shouldHideCollapsedRightPanels` (`./ui/layout`),
  `bindClearLayersControl` (`./ui/layers`) and `createStyleParameters`
  (`./ui/input`; the Display panel renders the style parameters VisualSettings
  publishes to the display store) are deprecated: the Display view, the rail and
  the globe actions view now own what they did. `./ui/input` imports Vue
  (samehkhamis, #1499).

- `./scenes` presents the scene sharing dialogs and the EDIT DETAILS / SHARE
  SCENE bar through a store that the scene panels view renders, so a page that
  omits `layer-panels` shows neither (samehkhamis, #1499).

- `./voice/control`'s `createVoiceControl({ panel })` returns the voice
  control's presenter instead of element handles: owners write it by part
  (`update('detail', { text })`) and listen with `on('button', fn)`, and the
  command dock renders it from a store. `createVoiceCommands`' `createControl`
  and `VoiceCardControls` (`{ ui }` instead of `{ root }`) take the same
  presenter; the `reset` option is gone, since a newer control replaces the
  previous one (samehkhamis, #1499).

- Pages place each view with a `<div class="gev-view" data-gev-view="NAME">`
  host and write their own loading screen; the `build/html` template expansion
  and its `gev:template` markers are gone. `createApplication` takes `omitViews`
  (for example `['provider-settings']`) for views an application leaves out
  (samehkhamis, #1499).

- The page's panels, dock, cockpit and dialogs are Vue views with the same
  markup as before. Hosts that do not initialize Core's locale pass
  `localePicker: false` to `createApplicationControls` to drop the language
  picker, and Node tests that import application modules register the component
  loader with `--import=<core>/build/register-vue` (samehkhamis, #1499).

- The Data, Authoring, Weather, Recent Imagery, Context, CCTV, Street Level and
  Radio panels are one component, `UiPanel` (`src/ui/kit/`), with the same
  markup plus the kit's `ui-panel` classes, their titles translated by `t()`
  rather than `data-i18n`; `RailPanel` binds it to the panel chrome store.
  `PanelCollapseButton` drops its `initial` and `initialTitle` props and takes
  `startCollapsed`, so before startup presents a panel its button already shows
  that state's glyph, words and `aria-expanded` (samehkhamis, #1499).

- The Authoring, shot list and CCTV buttons and Street Level's nearest button
  are the kit's `UiButton` (danger buttons in the `alert` tone, primary ones the
  `primary` variant), keeping their classes; the CCTV on/off, coverage,
  auto-hop, projection and adjust toggles now say their state with
  `aria-pressed` (samehkhamis, #1499).

- Each desktop sidebar has an icon rail that lists every panel on that side and
  opens one with a click. One panel is open per side in every HUD layout, so the
  collapsed panel headers no longer take up the sidebars. Phones keep the bottom
  tab bar. The rail is the first view built with Vue and Pinia, which now ship
  with the app; see docs/VUE-MIGRATION.md (samehkhamis, #1499).

- Street Traffic gives the two TomTom `one_side` lines of one two-way street
  a two-way direction's half share of simulated vehicles each, so the street
  is no longer drawn twice as dense as the same street from OpenStreetMap
  (quanticsoul4772, #1495).

- Let a weather source describe its own products through an optional
  `display` object in each manifest (source, credit, units, coverage, info,
  legend and extent). Each valid field replaces the built-in value, and
  manifests without it render as before (samehkhamis, #1494).

- Let a GNSS integrity source set the layer's evidence window (`windowMs`). A
  missing or invalid value keeps the 30-minute default, and the layer row now
  names the window in use instead of a fixed "30 min" (samehkhamis, #1491).

- Write the AI HUD summary in the interface language, led by the HUD's own
  translated feed-state warning. A partial layer no longer reads as off or
  nominal in the HUD, voice and analyst answers (German, @gekh, #1488).

- Draw only the CCTV cameras in view, and thin them to one per ground cell when
  zoomed out. Dragging the globe with the default 4,000-camera catalog no
  longer stalls, and the camera picker lists the cameras in view with a count
  of the ones outside it (samehkhamis, #1485).

- Add Rio de Janeiro to the Transit layer: municipal buses and the Mobi-Rio BRT
  from SMTR's keyless GTFS-Realtime feeds (CC BY 4.0), the layer's first Latin
  American region. Rio's internal route keys are joined to SMTR's published
  GTFS `routes.txt`, so a card reads "Route SN731" rather than
  "Route O0731AAN0A" (IMBrandao, #1481).

- Add Arabic (ar), the first right-to-left language: the title, rails, dock and
  corner row mirror, numbers keep Western digits, and plurals use all six
  Arabic forms. FIRMS cards and Space Missions landing labels are now
  translated in every language. Based on translations by @abiyeenzo (#915)
  (German, @gekh, #1479).

- Add Japanese (ja) to the language picker, with year-first dates, Japanese
  counters, unit words joined to their numbers (5分前, 1時間5分) and CJK label
  rules for Japanese text. Based on translations by @abiyeenzo (#913)
  (German, @gekh, #1478).

- Add German (de) to the language picker, with a full translation of the
  interface and a German style guide in docs/translations/de.md. Based on
  translations by @abiyeenzo (#908) (German, @gekh, #1477).

- Add French (fr) to the language picker, with French typography and plural
  forms. With nine languages the picker now shows its search field. Based on
  the translation by @abiyeenzo (#907), checked against @meirm's French
  catalog (#312) (German, @gekh, #1476).

- Add Brazilian Portuguese (pt) to the language picker, with every screen
  translated and Portuguese plural forms. The CCTV summary line now names its
  calibration, source and view in the page language. Based on translations by
  @abiyeenzo (#909) (German, @gekh, #1475).

- Radio Next, Previous and the tuning dial no longer start a broadcaster stream
  before Play is pressed; while a stream plays, it follows the new station.
  Play reads Pause while a stream connects, and a tuner release onto a station
  the directory removed or changed no longer leaves a Resume for another
  station (gekh, #1474).

- Add Italian (it) to the language picker: the whole interface in Italian,
  with Italian plural forms and labels shortened to fit the panels. Based on
  the translation by @abiyeenzo (#912) (German, @gekh, #1473).

- Rename the Scenes panel to Authoring and lay it out in steps (Scene, Shots,
  Preview, Save & share) with larger, higher-contrast text, numbered shots, a
  tooltip on every action and buttons that are disabled when they would do
  nothing (asturksever, #1472).

- Remove the Radio icon from the Context panel header, along with the compact
  Radio player it opened; Radio stays in Context as its own section, and
  Cockpit's compact Radio is unchanged. Context is also easier to read: the
  Contacts / Space Missions modes are one segmented control, labels and
  guidance are larger and higher contrast, the standby hint is plain text
  instead of a dashed box, and the panel draws no glow halo. Cyber keeps its
  own framed buttons and red titles (asturksever, #1471).

- Add Ukrainian (uk) to the language picker: the whole interface in Ukrainian,
  with its four plural forms and Cyrillic HUD units. Based on the Ukrainian
  translation by @meirm (#312) (German, @gekh, #1470).

- Gather Directions, Draw and Import in a new UTILITIES panel in the left
  column, between Data Layers and Scenes. Draw and Import leave DISPLAY, and
  Radio stays in Data Layers under "Audio". Each drawn shape now gets a row
  under Draw, like an imported file: name it, recolour it, hide it, fly to it
  or remove it there. Area, Line and Pin are icon buttons, and the colour for
  the next shape is a row of swatches (asturksever, #1469).

- Remove the Snow visual preset. Visual Presets, keyboard shortcuts, the
  Cockpit vision carousel and the visual-style voice action now offer Normal,
  CRT, NVG, FLIR, Anime and Noir; share links and scene shots that name Snow
  open on Normal (asturksever, #1468).

- Remove the Operator HUD layout. Display > HUD > Layout and the HUD voice
  action now offer Tactical, Minimal and Cyber; share links, scenes and saved
  views that name Operator open in Tactical (asturksever, #1467).

- Give the side panels one look. Every panel title now uses the command dock's
  label type in a brighter colour; a panel's edge and title light up on hover,
  as the dock's trays do; and in the default theme each collapse button sits
  19px from its panel's edge (plus the scrollbar's width in an open, scrolling
  panel where the system always shows scrollbars) (asturksever, #1466).

- Ground-sample Data Centers and Dams markers only when the camera sees the
  ground under them. Unseen ground read through the Earth and retried every
  2 s; over Ashburn, Virginia on the Esri map, slow frames reached 2 s
  (quanticsoul4772, #1464).

- Update the development tools to Vite 6.4.4 and Puppeteer 25.16.0, which
  clears the open npm advisories for the dev server and the browser test
  tooling, and remove the unused local screenshot helper `scripts/shot-sink.mjs`
  (samehkhamis, #1463).

- Leave layer aliases the layer id already spells, such as "dams" for
  `local-dams`, out of the voice layer hint. The Realtime prompt is 305
  characters shorter, leaving room under the 52,000 gate for new
  voice-toggleable layers; every alias is still accepted (@quanticsoul4772,
  #1462).

- Export saved Director scenes as camera-only USD (`.usda`) stages that Blender
  imports natively, with ENU meter coordinates, lens in USD units, rational fps
  and the same runtime shot timing as Director seeking (UBN606, #1460).

- Cut the Google requests the HUD's AI summary makes on its own. It no longer
  looks up place names when no OpenAI key is configured, reverse-geocodes at
  most two points instead of up to four, and looks up again only once the view
  shows a different area, not after every small pan, so a small pan no longer
  asks OpenAI for a new summary either (samehkhamis, #1459).

- The Docker image and CI now pin Node 24.22.2, the current 24 LTS patch. It
  carries the October 21, 2026 security fixes first released in 24.22.1,
  including CVE-2026-111497 in the Brotli decoder (Luis Ortiz, @anobjectn,
  #1458).

- Between 721px and 900px wide (tablet portrait, phone landscape), the
  Location and Visual Presets dock wings show only their icons, so their
  labels no longer spill over the voice control or take taps meant for the
  mic button. The full name stays in the tooltip and accessible name, and the
  Cyber layout keeps its labels (Denis Groshev, @ZloyS, #1457).

- A terrain request the proxy can only partly answer (a 429 pause, or a point
  the upstream returns without a height) now keeps the real heights it has
  instead of putting the whole chunk on the geoid (quanticsoul4772, #1456).

- Describe a selected flight or military contact on 359.5° or more to the
  voice assistant as heading 0°, not 360° (Aditya, @Rohilalala, #1454).
- Heading and bearing readouts share one rounding helper, so the Cockpit's
  TRACK ACQUIRED course no longer reads 360°, and a negative bearing wraps
  instead of printing a minus sign (#1454).

- Space Missions no longer shows an older satellite with a similar name and a
  different known launch year as a new payload's orbit: the launch-year check
  on loaded satellites now runs (Aditya, @Rohilalala, #1453).
- Satellite launch years come from one TLE designator parser for both the
  loaded catalog and the active-TLE fallback; a blank designator is an
  unknown year instead of 2000 (#1453).

- Show a transit vehicle's reported bearing of 359.5° or more as 0°. The
  selected-vehicle card rounded it without wrapping, so a bus heading 359.6°
  read "reported hdg 360°" (Aditya, @Rohilalala, #1452).

- Show an ALPR camera's mapped bearing of 359.5° or more as DIRECTION 0°
  rather than DIRECTION 360° (Aditya, @Rohilalala, #1451).

- Show a route of 9.95 km or more as 10 km. The Directions row and step
  cards kept one decimal until the raw distance reached 10 km, so 9.96 km
  read "10.0 km" (Aditya, @Rohilalala, #1450).

- List each submarine cable once in find_submarine_cables. TeleGeography
  splits 17 cables (2Africa, Echo, Hawaiki) into several features, so a
  search for Echo read "3 submarine cables" (Aditya, @Rohilalala, #1449).

- Local ADS-B decoder feeds now carry a GNSS-sourced vertical rate
  (`geom_rate`) when no barometric rate is sent, so the card shows V/S
  instead of a dash (Aditya, @Rohilalala, #1448).
- Local ADS-B, military and the adsb.lol flight fallback read the vertical
  rate through one shared readsb field reader, so all three prefer the
  barometric rate and fall back to the GNSS rate the same way (#1448).

- Bike Share stations whose feed publishes no capacity now take it from each
  status poll's bikes and docks instead of keeping the first poll's value or
  the placeholder 15 (Aditya, @Rohilalala, #1447).

- Show a drawn area of 9,999.5 m² or more as 1.0 ha, and of 999,500 m² or
  more as 1.00 km². The draw hint picked the unit before rounding, so it read
  "10000 m²" and "100.0 ha" (Aditya, @Rohilalala, #1446).

- Label a route, arrow or drawn line of 995 m or more as 1.0 km, and of
  9,950 m or more as 10 km. The placed label picked the unit before rounding,
  so it read "1000 m" and "10.0 km" (Aditya, @Rohilalala, #1445).

- Keep Space Missions' replay countdown in real time when the replay speed
  changes before liftoff; 0.25× had stretched T−8 to T−32 (Aditya,
  @Rohilalala, #1444).

- Run Space Missions' Replay Ascent countdown from T−10 after the five-second
  tile hold; the hold ran 10 s and the countdown started at T−05 (Aditya,
  @Rohilalala, #1443).

- Keep Street Traffic's flow status honest at the edges. A few TomTom-matched
  dots among hundreds rounded to 0% and read "(no matches)", and a few
  simulated dots rounded to "100% cov"; coverage now stays within 1–99% while
  both are shown (Aditya, @Rohilalala, #1442).

- Show a CCTV camera facing 359.5° or more as HDG 0°. The HUD heading token
  and the camera panel rounded the bearing without wrapping, so a camera
  facing 359.6° read "HDG 360°" (Aditya, @Rohilalala, #1441).

- Military aircraft whose transponders report a GNSS vertical rate now carry it
  in analyst and tracked-aircraft data instead of null (Aditya, @Rohilalala,
  #1436).

- Military aircraft that leave the adsb.lol feed fade and are removed again.
  The feed's routine position-less rows no longer mark every snapshot partial,
  which kept vanished aircraft at full opacity for up to five minutes; those
  rows keep only their own aircraft, and a likely-landed one still leaves on
  the landed limit (Aditya, @Rohilalala, #1435).

- Selecting the nearest aircraft by voice no longer says "0 feet" for a contact
  whose feed reported no altitude; the reply and card leave the altitude out
  (Aditya, @Rohilalala, #1434).

- Show a Contacts marker 999.5 m or more away as 1.0 km. The on-globe marker
  chose metres before rounding, so 999.6 m read "1000 m" while the panel read
  "1.0 km" (Aditya, @Rohilalala, #1433).
- Distance labels share one formatter that takes each unit cut after rounding,
  so the Contacts panel and markers, the drawn-line measure and the Cockpit
  show 9.96 km as 10 km rather than 10.0 km (#1433).

- Show a vessel course of 359.5° or more as 0°. Vessel cards and the AIS HUD
  rounded the course without wrapping, so a ship with no reported heading on
  a 359.7° course read "360°" and "HDG: 360DEG" (Aditya, @Rohilalala, #1432).

- Add Traditional Chinese (zh-Hant) with language selection and localized
  Chinese readouts: the Simplified Chinese catalog written in Traditional
  characters, based on translations by @abiyeenzo (#914) and @EDIT-Aeterna
  (#979) (German, @gekh, #1430).

- The military-installations proxy (`/api/military-installations`) now refuses
  cross-site and reverse-proxy-forwarded browser requests with 403 before any
  Overpass work, through the same shared gate as `/api/overpass`. Same-origin
  app requests and local tools such as curl still work (@Sunil56224972, #1427).

- Color every Active Fires detection by fire radiative power on a six-stop
  ember → white-hot ramp (ember · red · flame · orange · gold · white-hot at
  0 · 5 · 20 · 50 · 100 · 300 MW, brighter as power rises), and add a
  log-scale minimum-FRP slider whose track is the ramp, an All / Nominal+ /
  High confidence switch and an "N of M shown" counter to the layer row. Far
  zoom shows a Snap Map–style heatmap in the same colors instead of squares,
  one distinct spot per fire, empty where nothing burns, and cross-fades with
  the markers around 4,500 km with no gap, keeping weak fires as markers. The filter applies once before
  rendering, so markers, cards, the heatmap, context and the top-fires query
  agree; share links keep it (`w` token: `f`, `c`), and `get_active_fires`
  takes matching `min_frp_mw` and `confidence` arguments. Default 0 MW / All
  (gekh, #1426).

- The Traffic layer reads STALE instead of LIVE when the TomTom proxy serves
  cached flow tiles (budget spent or TomTom failing), and the row dates them by
  the oldest cached tile (quanticsoul4772, #1405).

- Fire Perimeters and `get_fire_perimeters` say when WFIGS is unreachable and
  the last snapshot is being shown (STALE, its age, "data may be stale"), and
  that snapshot is served for at most 24 hours (quanticsoul4772, #1404).

- The terrain proxy stops asking the upstream for a while after a 429
  (its Retry-After, at most 10 minutes, or 60 s) instead of retrying on every
  page request, and a Retry-After longer than its 10 s retry budget now ends
  the retries at once instead of sleeping the budget out (quanticsoul4772,
  #1402).

- A "place, region" search such as "Paris, Texas" now lands on the place in
  that region instead of a namesake elsewhere (quanticsoul4772, #1401).

- Restore a shot's declared layer visibility when seeking within it after manual
  layer changes, including toggles still in flight. Only changed layers are
  reconciled; refused restoration reports a failed seek and keeps the last
  position, while undeclared operator layers are preserved (@oneill9, #1374).

- Mapped ALPR cameras whose OpenStreetMap `model` tag names known hardware
  (Motorola Solutions Vigilant, Genetec AutoVu, Axis, Verkada, Bosch MIC) show
  a datasheet spec line on their card, from 16 vendored CCTV Camera Database
  records, when their source supplies `model` (an Overpass-backed source or an
  integration adapter; the default hourly extract does not yet); unknown,
  generation-ambiguous or mis-attributed models show nothing
  (bassem chagra, @ch-bas, #1360).

- Pause the HUD's camera readout while the page is hidden, as polled layers
  already do. An app embedded inline in a panel keeps both updating, because the
  panel's host can report the page as hidden while it is on screen (nu-stats,
  #1344).

- Vendor the Bosch MIC PTZ datasheet records that the City of Amsterdam camera
  register names (MIC-7522, MIC-7502, MIC-7130), with the register's `x` colour
  wildcard as an alias, from the CCTV Camera Database v2.29.0 (ch-bas, #1319).

- Keep Overpass-backed layers working behind a reverse proxy: `/api/overpass`
  now uses the keyless same-site gate, admits forwarding headers and still
  refuses cross-site requests. Direct loopback requests keep their own
  admission window; proxied requests, including those a local reverse proxy
  relays over loopback, are admitted as remote traffic keyed by their socket,
  and IPv6 peers are keyed by /64, so neither LAN peers nor proxied users can
  exhaust the owner's admission. The upstream budget stays shared, so an owner
  cache miss can still be rate-limited (asturksever, #1308).
- Give the tracking arrival check a wall-clock budget per observed frame and
  retry only an inconclusive timeout: a timeout keeps every angle it
  measured, including a late frame's, and a wrong one fails without retry, so slow software-rendered
  frames no longer fail the check and a real violation is never retried into a
  pass (asturksever, #1308).

- Keep outside text in voice and MCP tool results to one line of 180
  characters: ALPR tags, station names and other display fields (asturksever,
  #1280).

- Drawing a large board of screen annotations no longer stalls the app for
  seconds: marks behind the camera, past the horizon or out of view no longer
  sample the surface height under them, and marks still waiting for the map
  surface to load share a small sampling budget and retry once a second
  (asturksever, #1277).

- Stop reporting a live HLS camera as degraded when a viewer is refused because
  every viewer or session slot is taken: the refusal answers 503 with
  `Retry-After`, the frame shown in its place leaves the camera's health
  as it was, and that viewer's panel labels the frame `FALLBACK · DEGRADED`
  rather than live (asturksever, gekh, #1267).

- Refuse Ontario 511 catalog redirects and keep the key-bearing request URL
  and upstream error text out of failure logs, which now name only the error
  class and system code; release the body of an error response. Credit
  Ontario 511 with the Open Government Licence – Ontario attribution statement
  (asturksever, #1266).
- Abort the other Tarktee (Estonia) DATEX request as soon as one fails, before
  its headers or while its body is read, instead of waiting out the shared
  30 s deadline; a response that arrives after the failure is released too.
  The Lithuania pack reads its two catalogs through the same helper
  (asturksever, #1266).
- Frame the calibration gizmo before the CCTV QA drag regression drags it;
  default autofocus could leave the arrow shorter than the 10 px grab
  threshold (asturksever, #1266).

- Return the Mapped Installations status (site counts, Overpass retries) to the
  voice analyst in English; the Layers panel, the nearby-search toast and the
  awareness panel translate it where they show it (daikaginza, #1210).

- Keep Directions route errors, the Local ADS-B receiver error and Global
  Context cohort reasons English in layer data; the Layers panel, Radio card
  and awareness panel still show them in the interface language. The route
  proxy's "routing busy" and "route proxy error" refusals are now translated
  too (daikaginza, #1209).

- Add optional keyless Radio priority-country coverage with up to 40 stations
  per configured country inside the existing 750-station cap; the UK alias uses
  the canonical GB code. Country query
  failures do not block a healthy global catalog. Bound mirror attempts to three
  and retry failed or partial refreshes after 60 seconds on all installations,
  including those without priority countries configured (m3ayush, #1206).

- Satellites catalogued since July 2026 now appear. CelesTrak serves catalog
  numbers above 99999 only as OMM, never as TLE, so the CelesTrak proxy now
  fetches OMM JSON and gzips it for the browser; TLE caches written before the
  switch still load as stale fallbacks. Satellite classes, the server layer
  count and the Cockpit's element-set epoch and COSPAR ID read either format
  (Marco Scheffler, @marco-scheffler, #1191).

- Transit adds TransLink Cairns, a keyless feed under CC BY 4.0. TransLink
  trains, Gold Coast light rail and ferries, and Adelaide Metro trains, trams
  and the SeaLink ferry, now show as their own modes instead of buses.
  TransLink route labels drop the GTFS version and Cairns's `C` prefix, so a
  bus reads "Route 123", not "Route C123-33" (willrenzo39, #1169).

- Add the Acaray and Yacyretá dams from OpenStreetMap to the Dams layer, and
  credit the layer to OpenStreetMap / OpenInfraMap instead of USACE (radianx,
  #1152).

- Add Houston traffic cameras from Houston TranStar as a CCTV pack. The camera
  list is one keyless JSON request to
  `traffic.houstontranstar.org/data/layers/cctvSnapshots_json.js`; frames are
  stills synthesized from each numeric camera id on `www.houstontranstar.org`,
  so a catalog field cannot steer the proxy off-host. Cameras without a
  snapshot id, and cameras outside Greater Houston, are dropped. TranStar's
  `dir` field (the side of the freeway the camera sits on) seeds a
  low-confidence heading along the nearest lanes' travel direction. TranStar's
  Content Usage terms (traffic.houstontranstar.org/disclaimer.aspx) prohibit
  copying, distribution and external framing of its images without TxDOT's
  written permission, so the pack is off by default; operators should set
  `CCTV_HOUSTON_ENABLED=1` only if they hold that permission. Frames are
  relayed on demand with `no-store` and not archived. Once enabled, it loads
  the 250 cameras nearest downtown, Uptown, the Medical Center, IAH and
  Galveston; `CCTV_HOUSTON_MAX_SOURCES` changes that cap.
  Snapshots update about every 3 minutes. The catalog-wide ceiling is
  unchanged; extra cameras share it round-robin with the other packs
  (mvanhorn, #1125).

- "Show me X on Street View" (or on Mapillary, KartaView or Panoramax): a
  `show_street_level` voice and typed action flies to the place, switches to
  Google 3D when the source needs it, lights that source in Street Level,
  turns the layer on and opens the nearest photo, saying which step failed.
  With no place named it looks under the screen centre, as OPEN does. Views
  and share links carry the same request (`street_level`, `sl=`). A plain
  `sl=google` link never loads a billed panorama by itself: it arms Street
  View and leaves the load to OPEN GOOGLE STREET VIEW; embedded views open it,
  and so does the God's Eye View panel for a result issued in the last five
  minutes; a link whose source has no working key says so. A request stops
  when the user navigates, or enters cockpit, clean view, recording or scene
  playback, before its photo loads (collapsing the panel does not stop it: the
  photo reveals it); a new photo replaces the open one in place, so EXPAND
  stays. When nothing is found and a 360°, flat or SINCE filter is on, the
  answer names the filter. Failure cards are in the interface language. An
  unavailable map stack now reports the
  controller's own reason instead of always asking for a Cesium ion token
  (Said Turksever, @asturksever, #1113).

- Keep every submarine-cable segment associated with its source feature after
  Cesium expands multipart geometry, correcting segment colors, click destinations
  and horizon culling while retaining one reference stem per feature
  (@Aliciawque, #1093).

- Add a Prohibited & Restricted Airspace layer for FAA prohibited (P) and
  restricted (R) special-use airspace. The keyless `/api/drone-airspace` proxy
  pages the public SUA FeatureServer, keeps a one-hour snapshot, and serves
  stale data when a refresh fails. Zones draw as ground polygons (red
  prohibited, orange restricted); selection shows name, altitude range, times
  of use and agency, and the row legend states the layer is informational only
  and does not include the UAS Facility Map or UAS flight restrictions. Off by
  default; share-link token `8` (mvanhorn, #1086).

- FIRMS fire data loads on hosts where IPv6 is unreachable and IPv4 is slow to
  connect: a request whose every address fails to connect retries once over
  IPv4, and FIRMS warnings name the underlying connection errors instead of
  only `fetch failed` (jeffblakely, #1078).

- Director clock listeners, interaction observers and scene release failures
  no longer leave the director inconsistent: each scene is released once, and
  a phase error is kept (with the release failure logged) when cleanup also
  fails (deepeshbind, #1014).

- Document GitHub Codespaces as a fourth setup path in the README: a cloud
  workspace runs the dev server while the globe renders in your own browser
  (John Leshan, @johnleshan, #980).

- Add the Autostrada del Brennero (A22, Brenner–Modena) motorway webcams as a
  CCTV pack, the first Italian cameras. The 13-camera list is one keyless
  request to the Open Data Hub (NOI Techpark) tourism API, which republishes
  Autobrennero's own list with coordinates; frames are the operator's stills,
  refreshed about once a minute and pinned to each camera's own `km<N>.jpg`.
  Each camera's ground elevation comes from a per-kilometre DEM table, since
  the road climbs from the Po valley to the Brenner Pass. `CCTV_A22_ENABLED=0`
  disables the pack (Jibran Tahir, @jibraaan, #956). Closes #155.

- Add Troll Housing to the Datacenters layer (4,352 features) by refreshing
  Norway from OpenStreetMap data of 2026-10-05 (trygvehhh, #953).

- Cancel Recent Imagery thumbnail fetches that are no longer wanted when focus,
  the visible strip, pins or sources change; a day already known to have
  imagery stays known. When the automatic day turns out empty, fetch the next
  day again even if scrolling had cancelled it (kvnloo, #881; reviews:
  quanticsoul4772, gekh).

- Let the scene idle with AIS vessels enabled. Vessels no longer hold the
  continuous render loop; they request frames for new data and selection, one
  trailing frame after the camera stops, and hold the loop only while focus
  emphasis animates or a vessel stays dimmed under a tracked target. A parked
  vessels-only scene went from continuous rendering to 0 frames in 5 s. While
  anything is tracked, the vessel focus pass skips hidden sprites at rest:
  about 4 ms to 1.2 ms per pass over 12,000 vessels (waar19, #871).

- An AIS report whose position is "not available" (latitude 91, longitude
  181) no longer places the vessel near the pole or starts its trail there;
  it still counts as the feed being live (waar19, #866).

- Let the voice assistant read the storm you select in Cyclone advisories:
  its official advisory, position, intensity and movement. Clearing the
  selection and the storm leaving the feed are reported apart (kvnloo, #847).

- Voice can reuse what it outlines. `resolve_area` turns a named place into a
  reusable area, keeping every part and hole, from the same sources as voice
  outlines; a name several countries or states share ("Georgia", "Punjab") is
  asked about unless the view is inside one of them. "Draw an area around
  <landmark>" outlines the mapped area enclosing it, or a 250 m buffer marked
  approximate. `analyst_query` counts inside an area, the area you drew or an
  outline on the map, and `find_imagery` shows the best recent acquisition for
  an area, the view or the spot under the pointer (manjunath22466, #846).
- `osm_query` ("hospitals in Kathmandu") lists places of one kind into a
  session-only OSM Places layer. It is offered only when `OVERPASS_UPSTREAMS`
  is set, and `/api/osm/features` refuses before fetching otherwise; public
  Nominatim is never used for it (manjunath22466, #846).
- Analyst counts that combine flights, military aircraft and local ADS-B are
  named "aircraft". Follow-ups keep the displayed scope and the loaded-data
  caveat until a new scope replaces them (manjunath22466, #846).

- Add source-backed voice outlines without public Overpass calls: bundled Census and
  Who's On First boundaries cover places and neighborhoods, OpenFreeMap tiles
  cover streets, buildings, and grounds, and guarded Nominatim lookup handles
  remaining named areas with bounded caching and usage limits (bilawalsidhu,
  #842).
- Preserve standalone server-token maps, project tile outlines only on demand,
  select building components with their holes independently, preserve non-Latin
  street-name marks, and enforce public Nominatim spacing at fetch invocation.
  Nominatim now requires explicit endpoint configuration (manjunath22466, #842).
- Keep Census labels in filled geometry, handle local dateline outlines in one
  coordinate frame, and require whole settlement names or explicit returned
  aliases while retaining landmark shorthand (manjunath22466, #842).
- Harden and integrate voice outlines with main (manjunath22466, #842).
- Wait for the original building installation before reporting duplicate results,
  including deferred outline installs, without restarting probes
  (manjunath22466, #842).
- Carry actual outline provenance to visible geometry and retain inline map
  credits only while the owning outline is displayed (manjunath22466, #842).
- Require a named building's resolved anchor inside its tile footprint, outside
  courtyard holes, while keeping nearby selection for pointed-at buildings
  (manjunath22466, #842).
- Start each queued building's ground-sampling budget when it reaches the head
  of the queue, keep Nominatim outlines that cross the antimeridian, let an
  unnamed school, university, hospital, cemetery, stadium or zoo area answer a
  grounds ask whose head noun names that kind, keep the shared OpenFreeMap tile
  caches within the 64 MiB budget of the single source traffic and installations
  shared before, fold place names in one shared helper, and exclude Who's On
  First sources whose licence is only listed as CC BY or CC0 "equivalent",
  including the Ottawa, Saskatoon, Gatineau and Madrid records
  (manjunath22466, #842).
- Skip Nominatim place and outline lookups when the server reports that no
  Nominatim endpoint is configured, so a default install sends no request it
  would refuse (manjunath22466, #842).
- Keep the phone credit line on screen when map and outline credits make it
  longer, wrapping it within the screen instead of running off the edge
  (manjunath22466, #842).
- Outline nothing from tiles when the tile under the point failed to load, so a
  neighbouring building or area never stands in for it, and match each of a
  Nominatim name tag's ";"-separated names (manjunath22466, #842).
- Keep bent streets outlined when the geocoded point sits beside the
  centreline, never answer a landmark ask with the park or square around it,
  pick the same-name Nominatim outline that holds the resolved place, and keep
  a new outline when an identical older mark fails to clean up
  (samehkhamis, #842).
- Tighten the remaining voice outline review items: Nominatim name checks use
  the bundled packs' place-name key ("St. Paul" = "Saint Paul"), "E Street" no
  longer matches "East Street" while "E St NW" answers "E Street" near it,
  "Burj Khalifa Tower" still finds the tower, no neighbour standing in
  for a building cut at the tile edge, no cut area answering grounds, https-only
  PHOTON_URL, an interrupted Nominatim dispatch reclaimed after ten minutes,
  no node:sqlite startup warning, and lazily decoded shared OpenFreeMap layers
  (samehkhamis, #842).

- The voice debug log now says why OpenAI Realtime did or did not get a
  viewport screenshot or pointer crop. When an entity-context answer reaches
  the image step, the log records a reason-coded decision and, when an image
  was due, one outcome under the same id: sent, or why it was dropped (a stale
  pointer, a camera move, a newer turn). What is captured, sent and kept is
  unchanged, and no image data or user text is logged (Kevin Rajan, @kvnloo,
  Manjunath, @manjunath22466, #835).

- Add a CCTV control method to select the catalog camera nearest an explicit
  WGS84 point, optionally flying to it. Viewer-nearest navigation uses the same
  coordinate lookup (Kevin Rajan, #808).

- Compress the live flight snapshot on the wire. `/api/flights` gzips its
  cached global snapshot and its regional adsb.lol fallback once per refresh
  and sends that frame to clients that offer gzip: about 860 KB becomes about
  250 KB. Other clients get the same bytes uncompressed, and both answers carry
  `Vary: Accept-Encoding` (daikaginza, #795).

- Answer `405 Method Not Allowed` with `Allow: GET` to anything but `GET` on
  `/api/flights`, `/api/military` and `/api/route`, as the other query proxies
  do. They answered every verb with the same body. The refusal comes before
  rate limiting and any upstream call (daikaginza, #794).

- Run the existing GC-bracketed allocation regression gates on Node 26 as well as Node 24. Keep the current byte budgets so CI catches allocation regressions on both supported runtimes (BreezeDelegate, #766; fixes #39).

- Move the tile budget helpers `utcDayKey`, `normalizeBudget` and
  `isOverBudget` out of the TomTom module into `src/data/tileBudget.js`, so
  other keyed tile proxies can share them. `src/data/tomtomTiles.js`
  re-exports them; behaviour does not change (monwiss, #762).

- Bound the adsbdb enrichment proxy. `/api/adsbdb` had no request limit and no
  cache eviction, so a caller cycling through the callsign or hex keyspace
  could drive unlimited live requests at the free community API and grow
  `.gev-cache/adsbdb.json` without end — every distinct key, 404s included, was
  remembered forever. The route now admits 720 requests/minute per client, an
  IPv4 address or an IPv6 /64 (`GEV_RATELIMIT_ADSBDB_PER_MIN`; one tab's two
  enrichment queues top out at 600), and 2,160/minute across all clients, three
  times the per-client cap. The rest are refused with 429 and `Retry-After: 60`
  before any cache, disk or upstream work. Everyone reaching the server through
  one reverse proxy shares a single per-client budget, so such setups should
  raise `GEV_RATELIMIT_ADSBDB_PER_MIN`. Both enrichment queues already asked
  for a refused lookup again after their 60-second cool-down; they now wait the
  refusal's own `retryAfterMs` instead, 45 seconds for a 429, and the same goes
  for a rate-limited Planespotters photo lookup, which shares the Flights
  queue. Each cache holds
  at most 20,000 entries, dropping the least-recently-written first, an order
  the cache file now keeps across a restart. Entries past the existing 24-hour
  TTL are discarded when the file is read back, and requests that arrive while
  it is read wait for it. Cached answers and response shapes are unchanged
  (daikaginza, #689).

- Stop the OpenSky track-backfill proxy from turning a varied `icao24` into
  unbounded upstream spend. `/api/flights/track` carries an always-on
  30-per-minute per-client limiter (90 global) on upstream calls. A client is
  a socket peer, with the addresses of one IPv6 /64 counted together, so
  users who reach the server through one reverse proxy, or through Docker's
  default bridge network, share one budget. A cached answer, a malformed
  request, or a request that joins a lookup already in flight for the same
  `icao24` is not charged. Concurrent misses for one `icao24` share a single
  upstream call. A `429` from OpenSky `/tracks/all` starts a cooldown for that
  credit bucket, whose deadline a later, shorter `429` never pulls in: until
  OpenSky's retry-after passes, any answer still inside its 60-second cache
  window is served (a fresh `404` included), past that window only a track
  fetched in the last 15 minutes is replayed (never an expired error), and
  other lookups are answered `429` locally instead of asking for 4 more
  credits. The route's `400`, `429` and `502` answers carry
  `Cache-Control: no-store`, like its other answers. The `/tracks/*` bucket
  is separate from the `/states/*` one `/api/flights` spends, so a flights
  cooldown does not block backfill. The existing per-key cache bounds memory
  through its 200-entry and 5 MiB-per-answer caps, not spend. Single-aircraft
  backfill, issued once per selected contact, is unaffected (daikaginza,
  #685).

- Contributor docs: CONTRIBUTING lists what each of the three baseline checks
  needs to run, DATA_SOURCES documents loading a local CCTV source pack, and
  KNOWN-ISSUES points the floor-placement note at its verification script
  instead of a missing report (Gaurav Patidar, @gaurav7902, #210).

- Add Sea Marks (OpenSeaMap) and Ski Pistes (OpenSnowMap) as two raster
  overlay layers under Infrastructure. They drape on the globe stacks and on
  Google 3D, and share links keep each one (Tom-Neverwinter, #114).

- Loading the camera catalog no longer asks for the ground height of every
  camera. Cameras with a precomputed height use it, and on a globe map the
  exact height is asked for as a camera comes into view. With a large catalog
  the lookups passed the terrain service's rate limit, and aircraft, trails and
  other layers could not get theirs (samehkhamis).
- An aircraft rolling along a sloping runway or taxiway rises and falls with
  it smoothly; its model stepped by up to a metre every 50 m (samehkhamis).
- At a past time an aircraft landing where its altitude reads low is drawn
  on the runway, not hidden under it until it reports itself on the ground,
  and its trail with it (samehkhamis).
- A double-click on the map no longer follows or zooms to what is under
  it. The globe's own double-click did that for some layers' markers and
  shapes (earthquakes, cyclones, air quality, news, cables, places and
  others); following something is a click, as for aircraft and ships. The
  Cockpit's double-click and a drawing's finishing double-click are
  unchanged (samehkhamis).
- Aircraft no longer jump ahead or back, and their trails no longer kink,
  when the feed is late. The civil and military layers draw as far behind
  real time as their feed is late (the 90th percentile of recent report
  lags plus 5 s, at least 30 s civil and 15 s military, at most five
  minutes), so an aircraft is placed between two real reports rather than
  dead reckoned past them; the delay changes slowly, and the icons, the
  renderer's live clock, labels, the HUD, detection, the tracked camera and
  the trail all read the same one. Between two reports an aircraft flies
  one smooth curve that leaves each report along its track, sent to the
  renderer as `arc` segments; its trail is its reports joined along that
  same curve, so the icon always sits on it. A late report a coasting
  aircraft missed is eased onto, at most 30% faster than it flies; past
  its newest report an aircraft coasts straight on (samehkhamis).
- A bus, tram or train drawn standing still no longer turns its wheels, and
  its doors open while it is drawn at the stop, not when the report of
  stopping there arrives (samehkhamis).
- The Display panel has a Sky group on a renderer with a sky to set: the
  atmosphere, day and night (sun lighting by scene time), the sun, the
  moon, the stars and the Milky Way's brightness. The choice is kept for the
  next visit; what is not set stays as the renderer draws it (samehkhamis).
- The renderer contract no longer ties a renderer's look to the default
  renderer's: `globe.sky` switches parts of the sky on and off, while how
  the sky, atmosphere, haze, lighting, tone mapping and exposure look is
  the renderer's own. `globe.weather`'s `clouds` is the fraction of the sky
  covered, as observed; clouds are placed by scene time and the wind and
  shade the ground under them where the sun lights it. New conformance
  check `globe.weather.sceneTime` (samehkhamis).
- Selecting an aircraft, a vessel, a train or a transit vehicle no longer
  makes it bigger: it keeps the size and form it had and changes colour (a
  transit vehicle only widens its dark ring). A click on an aircraft, a
  vessel or a train no longer moves the camera to a new framing either: the
  camera keeps its distance and viewing angle, the contact slides to the
  centre over one second, and the camera then follows it from there (a
  vessel, which is never followed, is left centred). A
  follow target asks for this glide with `transitionS` (renderer contract,
  conformance check `camera.follow.transition`); without it a follow frames
  at once, as before. An aircraft chosen by voice, search or a shared link
  is still framed as before (samehkhamis).
- The renderer contract's `models` capability draws the procedural fleet
  models: a model item can carry its glTF bytes (`gltf`, drawn without a
  fetch), a per-axis stretch (`axisScale`), a colour for its tinted parts
  (`maskColor`) and a cut below its origin (`clip: 'belowOrigin'`, a hull at
  the waterline). Aircraft, military, local ADS-B, vessel, transit and rail
  models are drawn through it (samehkhamis).
- A tracked aircraft's trail no longer draws a straight line from its track
  history across a landing or take-off that was not seen: a parked or
  taxiing aircraft whose history ends in the air (often its previous flight)
  starts its trail on the ground (samehkhamis).
- Aircraft from adsb.lol that report no ground track (parked or taxiing
  slowly) now face their reported true heading instead of north, so parked
  models line up with their gates (samehkhamis).
- A renderer can draw weather: the `weather` capability adds `globe.weather`,
  with clouds, fog, haze, rain and snow (each 0 to 1) and the wind they drift
  on. `./render/weather` and `./weather/effects` export the shared rules and
  the strengths of a weather observation. The Cesium renderer does not draw
  weather (samehkhamis).
- Groups of toggles, sliders and notes can be added to the Display panel
  under Effects, with `publishDisplayGroup` from `./ui/display/groups`
  (samehkhamis).
- The globe opens at planet level, the whole Earth in view, instead of
  flying in to Austin. A shared link still flies from
  there to its view. The `startView` option of `createApplicationControls`
  starts it somewhere else, a city for instance (longitude, latitude and
  height, and heading and pitch in degrees) (samehkhamis).
- An application's own tool can take the pointer as Draw does, and its click
  handlers can yield while a tool holds it, as the layers' do (`pointer` from
  `createApplicationTools`) (samehkhamis, #1641).
- `gods-eye-view/annotations` no longer reaches Cesium: the world annotation
  renderer draws its areas, building columns, routes, arrows, rings and
  markers through the renderer's draw port (the Cesium renderer now drapes
  arrows, draws clamped rings by camera height and pulses shape alpha), and
  samples a building's ground through the height service. A click on a
  world mark now hits its draw set (`meta: { annotation: id }`) rather than
  an entity. A viewer with no renderer bound needs
  `gods-eye-view/render/cesium/unbound` loaded once first (samehkhamis).
- `gods-eye-view/application/layers` and `gods-eye-view/standalone/catalog`
  no longer reach Cesium: the weather shells and the wind layer's colour
  shell and flow draw through the renderer's `draw.field` (`rasterShell` and
  `windStreamlines`, which the Cesium renderer now draws), and the wind
  relief is the globe port's `hillshade` surface shading. The flow animates
  as before, and still falls back to the canvas where the renderer refuses
  it. A viewer with no renderer bound needs
  `gods-eye-view/render/cesium/unbound` loaded once first (samehkhamis).
- `gods-eye-view/input` no longer reaches Cesium: the dispatcher takes its
  pointer events from the renderer's input port and its picks from the query
  port. A click's `hit`, `topHit`, `drawHit` and `drill()` hits, and
  `pickAt`'s result, are the renderer contract's `Hit`; positions are plain
  `{ x, y }`; `HANDLER_EVENT_TYPES` is gone. Cesium's own picks stay on
  `event.native` (and `event.pick` and `event.pickWindow`). A viewer with no
  renderer bound needs `gods-eye-view/render/cesium/unbound`
  loaded once first (samehkhamis).
- `gods-eye-view/application/operations` no longer reaches Cesium: ground
  snapping and mesh floor sampling ask the renderer's globe, camera and query
  ports, and see through the caller's draw sets by id (the raw
  `excludeObjects` option and exclusion callbacks are gone). A viewer with no
  renderer bound needs `gods-eye-view/render/cesium/unbound`
  loaded once first, or location framing throws and snaps answer nothing
  (samehkhamis).
- `gods-eye-view/layers/traffic` (and `gods-eye-view/application/sources`,
  which reaches it) no longer reaches Cesium: the layer keys cached road
  heights by the globe port's `surfaceVersion()` and waits on
  `isSettled('surface')`. Heat-lines are always asked for draped; a renderer
  that cannot drape draws them over the surface instead of the layer
  dropping them. A viewer with no renderer bound needs
  `gods-eye-view/render/cesium/unbound` loaded once first (samehkhamis).
- Where the Cesium renderer cannot drape (a WebGL context without depth
  textures), every draped line now draws over the surface, as the renderer
  contract asks: along the surface's curve between its positions, in its
  colour where the surface hides it, hidden past the horizon. Segment colours
  are dropped (it draws in its style colour) and it runs from its first shown
  segment to its last (samehkhamis).
- Moving the time on the timeline draws its first frame sooner with vessels
  on: each vessel no longer asks the browser what kind of pointer the page has,
  which was over 11,000 questions in that frame (Sameh Khamis, #2141).
- Moving the time on the timeline back draws its first frame sooner: each
  moved icon is written with only where it is and how it moves, not its
  whole look, and vessels send theirs to the renderer in one write
  (Sameh Khamis, #2142).

## [0.3.0] — 2026-10-27 — Street Level, On Your Phone, in Your Language

- Show a Street Level view facing 359.5° or more as 0°. The viewer caption
  rounded the bearing without wrapping, so a view facing 359.6° read "360°"
  (Aditya, @Rohilalala, #1431).

- The visual styles and their presets mark their labels with the catalog-free
  `msg()`, so the share-link codec, and any server that loads it, no longer
  bundles every translation catalog (about 0.9 MB) (samehkhamis, #1421).

- Keep a location search that found nothing, or failed, in the field so it can
  be corrected: the query stays, focused and selected, and a persistent
  announced message under the search row says what to do next, instead of a
  toast followed by a cleared and closed field (samehkhamis, #1420).

- Hosts can read share links on their server: the share-link codec and the
  `/share/<code>` address helpers are now package exports,
  `@gods-eye-view/core/share/view-codec` and `@gods-eye-view/core/share/link-path`
  (samehkhamis, #1419).

- Share links are now short: the share button makes `/share/<code>` links
  that open on any copy of the app, follow the aircraft, military aircraft or
  satellite you were following, and fall back to its last-known position with
  a notice if it isn't reporting. A mistyped link is refused instead of
  opening a different view. Long `#v=2` links keep working (samehkhamis, #1418).

- Make Clear All clear the saved and shared layer selection. Layers that a
  context mode had already switched off no longer stay in the share link and
  come back on reload (samehkhamis, #1417).

- Restore a share link opened in an already-open tab. Pasting a link into the
  address bar, following one, or using Back/Forward now moves the camera and
  restores the style, map, panels and layers instead of changing only the URL
  (samehkhamis, #1416).

- Add a Scope checkbox and extend feathering to 200%, retaining scope settings
  across HUD layouts, share links and scenes. First run opens with Scope ON at
  100% feather; explicit settings and historical links retain their values. Give
  Tactical, Operator and Minimal text black backplates only when Scope is OFF,
  including vertical metadata, without changing the original HUD text color, glow or
  opacity. Scope ON retains its original HUD presentation (bilawalsidhu, #1410).
  Keep title and tagline positions stable when toggling Scope, include the eye
  in the title backing, and brighten the two secondary labels only with Scope OFF.

- Remove four modules nothing in the app imports: `src/app/sourceSlot.js`,
  `src/data/flowTiles.js`, `src/data/issPass.js` and `src/data/localGeojson.js`.
  The local GeoJSON layer tests now build layers the way the catalog does, so
  they keep covering `localGeojsonCore.js`. Package exports are unchanged
  (samehkhamis, #1403).

- Aircraft on the ground keep getting ground-height samples after the
  computer's clock steps back, instead of waiting for it to catch up
  (quanticsoul4772, #1399).

- The Sharpen slider at 0 now turns the sharpen pass off instead of still
  sharpening at a low amount (quanticsoul4772, #1398).

- Show a locally heard aircraft tracking 359.5° or more as TRK 0°. The Local
  ADS-B card rounded the track without wrapping, so 359.7° read "TRK 360°"
  (Rudy Celekli, @rudycelekli, #1396).

- Report a fire detection's acquisition time as a UTC timestamp in
  `get_active_fires`. The tool joined FIRMS's unpadded date and time, so a
  00:45 UTC detection read "2026-01-01 45"; it now reads
  `2026-01-01T00:45:00.000Z`. Missing or invalid dates and times remain
  unknown rather than rolling into another calendar day
  (Rudy Celekli, @rudycelekli, #1395).

- Report Docker container health with a local HTTP check using Node, with the
  same port parsing as the launcher (John Rogers, @14traits, #1394).

- Start the Docker install on SELinux hosts such as Fedora and RHEL. Compose now
  mounts the checkout with `:z`; without it the container could not read `/app`
  and stopped with "Cannot find module '/app/scripts/docker-start.mjs'"
  (Anıl Güvenç, @anilguvenc, #1391).

- Render awareness-overlay bearings and courses that round through north as
  `000°`, rather than `360°` (Rudy Celekli, #1390).

- Show cockpit wind from 359.5° or more as 0°, not 360°. Rounding 359.6°
  printed "N · 360°" on the local wind direction
  (Rudy Celekli, @rudycelekli, #1389).

- Show a drawn line of 999.5 m or more as 1.0 km. The draw hint kept metres
  below 1000, then rounded 999.6 m up to "1000 m"
  (Rudy Celekli, @rudycelekli, #1388).

- Show a Contacts entry 999.5 m or more away as 1.0 km. The panel kept meters
  below 1000, then rounded 999.6 m up to "1000 m"
  (Rudy Celekli, @rudycelekli, #1387).

- Show a route leg of 995 m or more as 1.0 km. The route summary and step
  cards kept meters below 1000, then rounded 996 m up to "1000 m"
  (Rudy Celekli, @rudycelekli, #1386).

- Show a route leg of 59.5 seconds or more as 1 min. The route summary and step
  cards kept seconds below 60, then rounded 59.6 s up to "60 s"
  (Rudy Celekli, @rudycelekli, #1385).

- The HUD's AI place summary drops a reply that arrives after the camera has
  started moving, so a summary asked for before a flight no longer names the
  old place mid-flight. Cancelled or partially typed summaries retry even if the place
  context stays the same (quanticsoul4772, #1384).

- Reduce repeated work in aircraft detection candidates by caching unchanged
  callsign/registration text and reusing resolved fleet models. Metadata updates,
  live positions and tracked-aircraft/model handoffs remain immediate
  (samehkhamis, #1379).

- Increase touch-first globe zoom sensitivity to three times the default while
  retaining Cesium collision and distance limits.
- Reuse one delayed display timestamp per civil-aircraft fleet update and cache
  extrapolation coordinate frames until their fix coordinates change. Preserve
  contact counts, movement cadence, tracked motion and ground corrections.

- Turning a layer off frees the memory its entities held. Cesium kept
  removed layers' draw commands in reused per-pass arrays, so Data Centers
  kept 116 MiB after it was switched off, submarine cables 74 MiB and dams
  30 MiB; they now keep 13, 9 and 9 MiB (quanticsoul4772, #1367).

- Aircraft 3D models (Flights, Military Flights, Local ADS-B) skip Cesium's
  dynamic environment map, a sky render and GPU readback per model. With
  ~150 models in the scene at Atlanta on Google 3D, GPU time per frame at
  rest falls from 14.3-14.8 ms to 12.1-12.5 ms; a same-model comparison
  showed no visible change (quanticsoul4772, #1366).

- Drop the decimal when fire radiative power rounds to 10 MW. A 9.96 MW
  detection was labeled 10.0 MW because the one-decimal cutoff ran before
  rounding (Rudy Celekli, @rudycelekli, #1354).

- Count a transit report that is 90 seconds old as one minute. The card kept
  seconds through 89s, then rounded 90s up to "Reported 2 min ago"
  (Rudy Celekli, @rudycelekli, #1353).

- Read a destination heading that rounds to north as 000. 359.6° was shown as
  360° on the destination bearing while the compass tape already uses 000
  (Rudy Celekli, @rudycelekli, #1352).

- Keep a tracked vessel's speed, course, heading and fix time when AISStream
  static data arrives; the static message only merges name, type, destination
  and IMO (rudycelekli, #1351).
- Apply changed static metadata immediately, retaining known fields when a
  later static report omits them, without refreshing the vessel's position
  (samehkhamis, #1351).

- Convert NHC cyclone movement speed from miles per hour to knots, so
  `movement.speedKt` in cyclone query results is no longer about 15% high
  (rudycelekli, #1350).

- Label NHC cyclone classifications by their published meanings: `PTC` is a
  post-tropical cyclone, `PC` a potential tropical cyclone, and subtropical
  systems arrive as `STS` and `STD` (rudycelekli, #1349).

- Wake staged weather imagery on a 150 ms timer while waiting for readiness,
  avoiding a continuous render loop and cancelling the wake when work ends
  (@nu-stats, #1345).

- Phrase slight and sharp ramps as directions, so a ramp reads "slightly left"
  instead of "on the slightly left", and a lane names its side in both
  the proxy response and localized browser instructions
  (Rudy Celekli, @rudycelekli, #1343).

- Keep an impossible wildfire acquisition date off the detection clock, so a
  fire is not labeled with a later day it did not happen
  (Rudy Celekli, @rudycelekli, #1342).

- Reject impossible KartaView photo timestamps, so 31 February is unknown
  instead of rolling forward into March and passing the imagery date filter
  (Rudy Celekli, @rudycelekli, #1341).

- Read a hemisphere letter that is separated from its number, so a search for
  `40.7128 N 74.0060 W` flies there instead of falling through to the geocoders
  (Rudy Celekli, @rudycelekli, #1340).

- Carry HUD LAT/LON seconds that round up to 60.00" into the minutes and
  degrees, so longitude -122.35 reads `122°21'00.00"W` instead of
  `122°20'60.00"W` (rudycelekli, #1339).

- Improve touch selection of aircraft and vessels through the shared contact
  picker, reveal tracked aircraft details when opening Context, support downward
  swipe dismissal of phone drawers while preserving scrolling and controls, and
  enlarge the phone logo (samehkhamis, #1338).

- Evict terrain-height cache entries in fetch-time order without repeatedly
  sorting the full cache, while keeping refreshed points newest and ordering
  restored entries by their fetch time (daikaginza, #1326).

- Add a phone layout for viewports 720px and narrower: the globe stays full
  screen and a bottom tab bar (Layers, Cameras, Context, Search, More) opens one
  panel sheet at a time, keeping attribution visible and scene STOP reachable.
  Adapted from the phone tab-shell in #203 by blearymoth (samehkhamis, #1325).

- Export the KartaView and Panoramax Street Level providers, so a host composing
  its own provider list can offer the keyless providers without Mapillary
  (samehkhamis, #1324).
- A Mapillary source can take a `graphEndpoint`, a Graph API base that adds the
  token itself (such as a same-origin proxy). Its sequence lookups go there
  through the source's transport, and the photo viewer uses MapillaryJS's
  Graph provider at that endpoint, so no client token is needed in the page
  (samehkhamis, #1324).

- Remove dead code across the repository: three modules nothing imports
  (`src/ui.js`, `src/standalone/ui.js`, `src/data/localLayers.js`), exports
  and locals nothing reads, a duplicate copy of the bundled dams data and an
  unused ship model. The app no longer builds an unused default wind layer
  and Bhote Koshi locator layer when it loads. Package exports are unchanged
  (samehkhamis, #1321).

- Validate provider response formats, strengthen camera source checks, and apply consistent API response protections (samehkhamis, #1317).

- Clarify shared field CSS ownership: CCTV owns calibration editor sizing,
  while Radio and Cyber supply explicit field palettes without changing the
  current appearance or native control behavior (mazy1998, #1309).

- Share read-only status badge presentation across CCTV source/frame labels,
  calibration provenance and Weather coverage, preserving status meanings,
  palettes, translations and announcements while preparing the view contract
  for a future Vue migration (mazy1998, #1306).

- Share native dropdown and numeric-field styling across Scene, CCTV, Display
  and Radio controls, with a shared CCTV number-input builder that preserves
  existing precision, validation and commit behavior (mazy1998, #1305).

- Point distances wrap longitude differences across the antimeridian, in voice
  proximity checks and `places_nearby` (quanticsoul4772, #1304).

- `get_wind` flags stale forecasts (`stale`) when the wind proxy serves a
  cached model run (quanticsoul4772, #1303).

- Give ordinary Scene and CCTV actions shared native buttons with consistent
  default, destructive and compact styling while preserving their existing
  behavior and specialized controls (mazy1998, #1302).

- Unify segmented selectors for model coverage, detection allocation, drawing
  shape, Street View and imagery comparison while preserving their existing
  behavior. Keep compact labels such as FILL and FLAT on one line, and let
  collapsed Weather release space to the open rail panel. Reserve the full mode
  button height in Recent Imagery so keyboard focus is not clipped (mazy1998, #1301).

- Add a shared Voice Preview and Settings panel with browser-local preferences,
  inactivity controls and accessible floating provider controls on compact layouts;
  recover inactivity after confirmed audio-less replies, release retired audio
  observers and keep cost warnings visible outside Settings
  (manjunath22466, #1299).

- Add Simplified Chinese (zh-CN) to the language picker, with localized dates
  and readable Chinese labels. Based on translations by @abiyeenzo (#914)
  and @EDIT-Aeterna (#979).
  (German, @gekh, #1298).

- Add the S2 GhostMaps layer: S2 Underground's public KMZ intel products
  (Common Intelligence Picture, 30-day kinetic pull, Border Crisis Map, Iran
  and Yemen products and the newest incident drop) from
  github.com/s2underground/GhostMaps, with one chip per product and report
  cards on click. `/api/ghostmaps` watches the repository's branch head every
  15 s and pushes each new commit to open pages, which reload only the
  products that changed (Black Pine Defense).
- Clear a temporary GhostMaps upstream error and notify open pages when the
  repository becomes reachable again, including when no new edition was published.
- Release packed-image resources when a load is cancelled or fails, respect
  injected or omitted GhostMaps sources, and wait for background cache warm-up
  before removing provider test fixtures.
- Include Simplified Chinese translations and keep the combined voice prompt
  within its existing size limit while retaining all spoken aliases.

- A Street Level provider whose `zoomFor` still answers `{zoom, kind}`, the
  shape before the core went slim, draws its lines again instead of a silent
  blank; an overview level or any answer that is not a whole zoom shows the
  zoom-in hint (asturksever, #1288).

- Give ordinary sliders a shared native control and consistent track, thumb,
  value, focus and disabled styling while preserving feature behavior and
  specialized controls (mazy1998, #1287).

- The Street Level SINCE note sits on the value's line, in its type and a
  size smaller: with KartaView lit it reads ANY DATE (by upload date). It
  had lost its size variable in the Street Level slim-down and rendered
  larger than the value, on a line of its own (asturksever, #1286).

- Keep aircraft route labels on the scheduled airport leg instead of accepting
  its distant great-circle extensions, preserving generous endpoint tolerance
  across the signed-angle branch cut (rudycelekli, #1284).

- Report cached CelesTrak satellite records as stale in the Data Layers row,
  preserving separate core and dense catalog provenance through refresh,
  removal and lifecycle cleanup (rudycelekli, #1283).

- Pause periodic network updates in hidden tabs; the overdue update on return restarts the polling schedule, so the next poll follows one interval later even when that update fails (asturksever, #1282).
- Report and guard browser visibility during Transit QA so hidden-page polling pauses cannot masquerade as playback regressions (asturksever, #1282).
- Require each live city to supply its own feed vehicles in Transit QA; retained vehicles cannot qualify another city (asturksever, #1282).
- Bound the Transit card-anchor probe by observed poll coverage instead of a fixed 20-second window (asturksever, #1282).
- Keep visible-page Transit probes focused through the browser testing API (asturksever, #1282).
- Add a real-browser regression gate for hidden-tab periodic work, explicit refresh, resume and teardown (asturksever, #1282).
- Restore minimized test windows before screenshots so native compositor pauses cannot stall browser acceptance (asturksever, #1282).

- Hold rendering only for animated content (asturksever, #1281).
- Exercise current vector road sources and published camera bounds in Traffic fixture QA (asturksever, #1281).
- Establish browser-level foreground visibility for Traffic QA and reject hidden-page samples (asturksever, #1281).
- Supply CORS headers on cross-origin traffic fixtures and report browser exceptions without disabling browser security (asturksever, #1281).
- Isolate the Traffic keyless browser scenario from the keyed page’s workers and intercepted cache (asturksever, #1281).
- Restore minimized test windows before screenshots so native compositor pauses cannot stall browser acceptance (asturksever, #1281).
- Intercept only Traffic provider URLs, leaving Cesium worker and module loading untouched (asturksever, #1281).
- Settle an unfinished Traffic height correction when the last animated point leaves, so the layer stops reporting loading once its render hold is released (asturksever, #1281).

- Throttle mission hover picks with a trailing check for the last pointer position, and clear stale cursors (asturksever, #1279).

- Reserve singleflight before disk cache reads (asturksever, #1278).

- Bound each height request to one upstream chunk (asturksever, #1276).

- Preserve enable during first-load replacement (asturksever, #1275).
- Release disabled weather camera listeners and make teardown resource leaks fail the browser probe (asturksever, #1275).
- Keep visible-page weather teardown probes focused through the browser testing API (asturksever, #1275).

- Scan the kml root delimiter in bounded time (asturksever, #1274).

- Retire unavailable history and keep local trails (asturksever, #1273).

- Normalize geocoder bias across the antimeridian (asturksever, #1272).

- Reject inherited style keys during restore (asturksever, #1271).

- Respect provider cooldowns and bound tle groups (asturksever, #1270).

- Coalesce refreshes and cool down opensky failures (asturksever, #1269).

- Normalize station tags and retain valid mixed rows; skipped malformed rows still report degraded coverage (asturksever, #1268).
- Correct Radio QA push-to-talk setup to target the mounted voice controller (asturksever, #1268).

- Honor Docker Compose trusted-peer and allowed-host settings from the shell
  or project `.env`, and let `GEV_KEY_SETUP_TRUSTED_PEERS=none` disable gateway
  access to Provider Settings before Vite starts (asturksever, #1265).

- Prevent malformed Overpass filters from blocking the local server, and reject
  cross-site or excessive query requests before reading their bodies
  (asturksever, #1264; fixes #1248).
- Release unread responses from the optional Google-token probe so keyless
  browser validation can settle; the Overpass gate recognizes only that probe's
  expected 404 as an unavailable capability (asturksever, #1264).
- Make tracking arrival checks respect the aircraft update cadence while checking
  orientation on the first reveal, avoiding false failures at faster render
  rates (asturksever, #1264).

- The terrain-heights bounds tests no longer read the checkout's
  `.gev-cache/terrain-heights.json`. Each test gets a cache file of its own, so
  `npm test` no longer fails after the dev server has cached terrain near
  Austin (KnottyDyes, #1244).

- Replace the blocky JPEG sky around the globe with the 9,096 stars of the
  Yale Bright Star Catalogue, drawn as sharp points where they are at the
  scene time, over a soft Milky Way from ESO/S. Brunier (CC BY 4.0). The Sun
  and Moon stay; the anime style hides the Milky Way. Assets: 296 kB (gekh,
  #1243).

- `get_traffic_flow` flags stale cached TomTom tiles and reports the oldest
  tile fetch time (`stale`, `oldest_tile_at`), with pending freshness metadata
  released on failed or cancelled tile reads (quanticsoul4772, #1239).

- Require a geocoded containment anchor for ambiguous analyst region names,
  preserve boundary provenance and cancellation safety, and retain exact-name
  precedence for natural outlines (manjunath22466, #1235).

- Estonia's slow Tarktee feeds get 30 s instead of 15 s, so the pack no longer
  drops out on about a third of loads (quanticsoul4772, #1234). God's Eye View
  Canada keeps its own catalogue, rebuilt from the pack files and the live
  packs an area loads, so the background catalog refresh is not taken.

- Harden the Tarktee (Estonia) DATEX2 camera catalog fetches: refuse redirects,
  cancel both response streams when either response fails or overflows the 4 MB
  byte cap, and deduplicate camera IDs before per-pack prioritization
  (yaka0007, #1233).

- Skip bike-share stations with missing, blank or invalid coordinates instead
  of placing them at coerced zero coordinates or accepting out-of-range values.
  Explicit zero coordinates and numeric strings remain supported (Bortlesboat, #1232).

- OpenSky sign-in matches what OpenSky accepts since 2026-03-18. The server
  now reads `OPENSKY_CREDENTIALS_FILE` (the `credentials.json` OpenSky's
  account page downloads) on every platform, not only through the macOS
  launcher, and no longer sends retired username/password Basic auth:
  `OPENSKY_AUTH_MODE=basic` loads anonymously with one warning saying what to
  set instead (quanticsoul4772, #1229).
- Credential-file warnings omit parser excerpts and filesystem error details;
  the path example also works with the macOS launchers.

- Load Ontario 511 cameras again. 511on.ca's camera endpoint now requires a
  free developer key; set `ONTARIO_511_API_KEY` to enable the pack, which is
  otherwise skipped with one log line saying where to get a key
  (quanticsoul4772, #1228).

- The first-run card can be closed on a phone or tablet. "ESC to dismiss" is
  now a button that closes the card the same way ESC does; touch screens read
  DISMISS, and phones no longer hide it, so choosing a mission is not the only
  way out (KnottyDyes, #1226).

- Add continuous globe rotation with direction and speed controls and a globe-fit
  check before starting (manjunath22466, #1225).

- Open God's Eye View from Pinokio in the system browser using the supported
  `popout` menu option. The application's framing policy is unchanged
  (NukeThemAII, #1222).

- Avoid starting or queuing a reply when the local channel rejects a typed OpenAI
  command, while preserving an earlier accepted deferred input
  (Manjunath, #1220).

- Keep NASA FIRMS fire and ALPR camera labels English in voice tool results
  (`track_entity`, `get_entity_context`, pointer context); the voice card still
  shows them in the interface language (daikaginza, #1207).

- Report actual outcomes when voice enables or disables CCTV through the shared
  layer lifecycle, including failed and cancelled changes (manjunath22466,
  #1205).

- Draw CCTV stills at their source aspect on the monitor plane instead of
  stretching them to the 16:9 canvas. Most DOT cameras publish 4:3 frames, so
  every still was widened; they are now centered and pillarboxed on the dark
  the placeholder already ends on (Danielslay86, #1201).

- Color CCTV cameras with a video feed violet. Cameras with an HLS, MP4 or
  WebM feed were the same cyan as stills, so a DelDOT or Statens vegvesen
  video camera could only be found by opening it. Stills stay cyan and the
  active camera stays amber, and focus de-emphasis fades the violet the same
  way (Danielslay86, #1200).

- Keep Space Missions marked STALE when Launch Library 2 falls back to cached
  launch data, and return to NOMINAL after a fresh response without discarding
  retained missions (rudycelekli, #1199).

- Share Launch Library request cache keys across installations refreshing in the
  same UTC minute, identify the app to the provider, and explain that standard
  space-missions access needs no key. Optional higher-rate LL2 tokens are paid
  upgrades; existing local cache and server-only token handling are unchanged
  (rudycelekli, #1197).

- Add nine Spanish city bike systems to Bike Share and `get_bike_share`: BiciMAD
  (Madrid), Valenbisi (Valencia), Bizi Zaragoza, Sevici (Seville), BIKI
  (Valladolid), BiciCoruña, Dbizi (Donostia-San Sebastián), Bilbao Bizi and
  BicinRivas, about 1,840 stations. Station names read underscores as word
  breaks, and station capacity counts docks rather than PBSC's geofenced area
  (ulihhhh, #1190).

- Keep missing launch-pad coordinates unknown so launches use the location
  fallback or stay off the map instead of appearing at 0°N 0°E. Missing stage
  flight numbers no longer show "FLIGHT 0"
  (Rudy Celekli, @rudycelekli, #1186).

- Flights' ground floor works across the antimeridian. The viewer-distance
  check behind the 150 km floor radius and its copy in the photoreal mesh-floor
  sampler subtracted longitudes without wrapping, so two points 21 km apart
  across 180° measured about 38,000 km and low or grounded aircraft just across
  the line from the viewer were never floored. A contact's display corridor
  walked a segment across 180° the long way round, spending its cell budget on
  ground behind the contact, and a contact on the seam lost its cell hysteresis.
  SEARCH NEARBY SITES on a view across 180° searched Google Places around
  longitude 0, on the far side of the globe, with a radius sized from the view's
  height alone; it now searches the view (Aditya, @Rohilalala, #1173).

- Keep missing CCTV numbers unknown instead of reading them as zero. `Number`
  turns null, blank strings and booleans into 0 or 1, and the camera source
  list sends an unknown number as JSON null, so a source-pack camera that left
  out its pose reached the browser as zeros clamped to each field's floor —
  facing north, pitch −2°, FOV 20°, range 120 m, mount 6 m and ground 0 m —
  instead of the defaults (id-hash heading, −17°, 74°, 700 m, 24 m and the
  city's ground); a null or blank position placed the camera at 0,0. The
  server's `toFiniteNumber` and the browser's `safeNumber` now treat absent,
  blank and boolean values as missing. The same conversion also stops a
  Tallinn row with a null heading reading as a confident north-facing camera,
  a Caltrans camera with a blank elevation losing its 150 m ground prior, and
  a TfL camera with a null or blank coordinate being kept at 0,0
  (omerbberk, #1172).

- Director shot actions land on the requested shot. A seek to a shot's start
  could round a hair below it and select the end of the previous shot for some
  shot counts and durations (Aditya, @Rohilalala, #1171).

- Fire-perimeter queries handle outlines and holes crossing the antimeridian:
  areas enclosed near ±180° are included, areas at the opposite meridian are
  excluded, and returned perimeter coordinates stay near the dateline. Incident
  cards use the same circular longitude mean and compare multipart outline
  areas along short longitude edges, keeping the card on the largest polygon
  (Arianna Method, @ariannamethod, #1142).

- Scenes keep the "Scene not saved" status when a capture, update, append or
  import cannot be saved, and an unreadable saved project no longer overwrites
  the recovery checkpoint. `startScene()` resolves to its documented result,
  `afterShotId` works without an explicit scene, and `scenesRun` counts the
  distinct scenes queued (djabhi31, #1135).

- Label camera-tool Street View fallbacks as historical Google imagery rather
  than the current camera view; keep unknown frame provenance explicit
  (rudycelekli, #1118).

- Release superseded Google Street View open waits and suppress metadata
  requests whose viewer was unmounted while the service loaded (rudycelekli,
  #1117).

- Exclude aircraft without a reported altitude from requested altitude bands;
  unfiltered aircraft queries still retain them (rudycelekli, #1115).

- A failed Esri Satellite or keyless terrain load still shows OSM or flat terrain
  at once, but no longer lasts the whole session: while the fallback is on
  screen, the real provider is retried in the background (30 seconds, doubling
  to a 10-minute cap) and replaces it live once it loads. Map switches never
  wait for a retry (Aditya, @Rohilalala, #1111).

- Skip TLE sets whose line 1 and line 2 carry different catalog numbers, so a
  spliced catalog cannot pair one satellite's elements with another's; the next
  valid set still parses (VG31OP, #1101).

- Overpass data whose element tags contain a failure phrase ("timed out",
  "runtime error", "too many requests" and similar, e.g. a place named "Timed
  Out Escape Rooms") is returned as data instead of being refused and putting
  the endpoint on cooldown; upstream failures are read from the remark (Aditya,
  @Rohilalala, #1097).

- Military aircraft keep their last heading and speed when an adsb.lol row omits
  `track` or `gs`, instead of turning north and stopping; a grounded row without
  a speed still reads 0 (Aditya, @Rohilalala, #1096).

- Update DOMPurify to 3.4.17, Sharp to 0.35.5 and source-map-js to 1.2.2 for
  GHSA-p98j-92pf-mc4p, GHSA-6688-9rhm-gjv2, GHSA-wq5f-xc86-pv6w and
  GHSA-68fv-2mgg-jv7q; `npm audit` now reports no vulnerabilities (NurstarK,
  #1094).

- Location search accepts two-dimensional WGS84 `geo:` URIs offline, with
  the existing coordinate framing and label. Unsupported URI fields are passed
  to the remaining search providers unchanged (cj-vana, #1071).

- Keyless standalone startup answers an unavailable Google tile-token endpoint
  with uncached 204 instead of a browser-visible 404. Existing providers take
  precedence, and unrelated API routes behave as before. (dvilrgamerz, #1066)

- On Windows, `npm run doctor` and the Pinokio install no longer print Node's
  DEP0190 warning ("Passing args to a child process with shell option true can
  lead to security vulnerabilities"): npm.cmd's fixed subcommand is now part of
  the shell command string instead of an argument array (quanticsoul4772, #1057).

- `aircraft_in_area` and `vessels_in_area` take `group_by` and `stats`, so an
  MCP client can ask which airlines, countries, aircraft types or ship types
  dominate an area, or the average altitude or speed, over every match instead
  of estimating from the returned rows. Airlines come from the ICAO designator
  in each callsign (SWA1234 counts as SWA), so the breakdown works on feeds
  that report no operator; operator and type are counted only where the feed
  reports them. Ship types count by family, so AIS codes 70 to 79 are all
  cargo; type 0 ("not available") and the reserved codes 100 to 255 count as
  unknown. Altitude and speed stats cover airborne aircraft only, so parked
  aircraft do not pull the means down. Every vessel answer, `find_vessel`
  included, now reads AIS ship-type codes as their family and a destination
  with no letters as unknown (quanticsoul4772, #1056).

- Cross-site pages can no longer fill the terrain-height cache or spend the
  visitor's own `/api/terrain/heights` rate-limit quota through the visitor's
  browser. The route refuses a cross-site `Sec-Fetch-Site` or a foreign or
  opaque `Origin` before rate limiting, cache access or upstream work. Unlike
  the cost-bearing routes it still answers same-origin requests that arrive
  through a reverse proxy, so terrain keeps rendering behind nginx, Caddy or
  Cloudflare instead of falling back to the geoid (Sunil56224972, daikaginza,
  #975).

- Street Level is rebuilt around one small provider registry: Mapillary,
  KartaView, Panoramax and Google Street View share one coverage drawer and
  one photo viewer, one source lit at a time. Floating and docked panels,
  FOLLOW, surface modes, the legend and the Mapillary proxy's disk cache are
  gone; `.gev-cache/mapillary/` from earlier runs is no longer read and can be
  deleted (gekh, #974).

- Cross-site browser requests can no longer spend the TomTom traffic-tile
  budget through `/api/tomtom/*`. The shared same-site gate runs before status,
  cache, and upstream work; same-origin app requests and non-browser local
  callers remain supported (Sunil56224972, #973).

- Recent Imagery: opening DETAILS scrolls its card into view when it opens below
  the fold. The panel used to restore the previous scroll position right after
  the reveal, so the card stayed out of sight (Ian Blenke, #970).

- Harden Vite's filesystem deny list for local-only artifacts: repo `dist/`,
  `.gev-logs/`, and `.gev-cache/` are denied without blocking dependency
  `dist/` directories, and checkout paths containing glob metacharacters are
  escaped before building the root-anchored pattern (blowing-a-raspberry, #948).

- Give each Statens vegvesen camera its own ground height from Kartverket's
  keyless point-height API (CC BY 4.0) instead of one flat 150 m prior, so
  mountain-pass cameras no longer sit hundreds of metres below the terrain
  where neither the point-height prior nor the ground snap resolves. About 850
  of ~855 cameras get a height; the rest keep the old prior. Requests carry 20
  points, the most the API answers from its 1 m terrain model, eight at a
  time; a cold lookup takes about 6–13 s. Cameras over water use the water
  surface rather than the sea-floor depth the API returns there; for bridge
  cameras that is still below the deck. Heights are cached for good and misses
  for 6 h, so a refresh only asks about new or moved cameras. After a
  failing request (a 408, 429 or 5xx, a network error, a request over 10 s or
  an unreadable body) the lookup stops and backs off (Retry-After, else
  30 min, longer than the refresh). The lane waits at most 12 s from its
  start, and only on a cold cache; a slower first lookup leaves the cameras it
  had not reached on the flat prior until the next 15-minute refresh, and
  keeps filling the cache meanwhile.
  `CCTV_VEGVESEN_HEIGHTS=0` turns it off. Follow-up to #929 (trygvehhh, #945).

- Extract a reusable model-free World Packet from the existing voice
  `get_current_view_state` owner without restoring disabled layers to the
  model context. Keep the enabled-only payload, disabled-layer count, source
  provenance, action result and view-state contract; read the layer roster once
  per packet; voice retains the speech/card envelope at its own boundary.
  Credits: original GEV voice/layer contributors and #880 implementation.

- Add optional Gemini Live voice to the standalone app, with a provider chooser,
  server-held API key, microphone streaming, shared map actions and captions.
  Switching providers ends the old conversation and preserves the input mode
  (Manjunath, #872).

- Close the compact Radio disclosure when an adaptive tactical right-rail
  restore directly expands Context, before Space Missions can be covered.
  A repeated Context-open request also clears stale disclosure state.
  Real PanelChrome constructor wiring and the rail reflow path are covered
  by focused regressions. Credits: kvnloo (#816), raysung-2026's original
  #804 report, asturksever's review, and quanticsoul4772's independent
  Windows diagnosis.

- Changelog entries are now one file per pull request. A change adds
  `changelog.d/<pull request>-<slug>.md` instead of editing the top of
  `CHANGELOG.md`, which two pull requests in flight could not share — it was the
  most frequent merge conflict in the open queue, and for six of them the only
  one. `npm run changelog` splices the directory into `CHANGELOG.md` at release
  time and empties it; `npm run changelog:check` reports the batch and changes
  nothing. Fragment text is copied through unchanged (daikaginza, #787).

- Read satellite catalog numbers written in Alpha-5, the TLE spelling of
  numbers above 99999: a letter for the first two digits, skipping I and O
  (`A0000` is 100000, `Z9999` is 339999). The satellites layer converted such a
  field to `NaN`, so every Alpha-5 satellite shared one catalog entry and all
  but the first were dropped as duplicates; the satellite tools read the same
  field as no number, so such a satellite could not be found by it. The layer
  and the tools now decode the field in `src/sources/tle.js`, and reject a
  malformed one (a sign, decimal point, hex, embedded space or stray letter)
  instead of reading part of it as a number. This is Alpha-5 TLE
  compatibility: CelesTrak's TLE feed carries no satellite above 99999, which
  needs the OMM feed (#1191) (Honorius Neogy, #767, fixes #751).

- The dev server no longer watches `.gev-cache` and `.gev-logs`. Providers write
  cache files and logs there while the app runs, and none of it is source, so
  the watcher now skips it; this guards against the DNS-lookup delays heavy
  cache writes have caused, though no difference was measured on current main
  (monwiss, #761).

- Bound what a caller can grow through `/api/terrain/heights`. Every distinct
  5-decimal point was a permanent in-memory entry, a permanent line in an
  uncapped `.gev-cache/terrain-heights.json`, and a live upstream call, with
  nothing limiting the rate. The point cache now holds at most 50,000 entries
  and evicts oldest-first, a cache file above
  24 MB is not read back, and the route is limited to 90 requests/minute per
  client (270 global). Evicting a point costs one refetch, never a wrong
  answer, since terrain does not move. Ordinary use is unaffected: a full
  `test:track` run drives 10 requests, peaking at 8/min (daikaginza, #686).

- The client's great-circle distances now come from one shared
  `src/geoDistance.js` (`greatCircleKm`/`greatCircleMeters`, `{lat, lon}`
  points). The Earth radius is standardized on 6371.0088 km, so distances shift
  by about 1.4 ppm and region areas by about 2.8 ppm, and missing or
  out-of-range points return `Infinity` (onionviolet, #287; Rajojha-1, #749).

- The tracked-aircraft descriptor now publishes `verticalRateMps`, on both the
  civil and military layers, so a consumer reading `getTrackedInfo()` no longer
  has to reach past it into the raw poll record for climb/descent. Reported,
  never derived: an aircraft that has not transmitted a rate reads as `null`
  rather than a level-flight `0`.

- Local FM seek finds stations after wrapping around 87.5–108 MHz, covers both
  band edges, skips the starting station and rejects spectra from an earlier
  tune (Aditya, @Rohilalala, #1174).
- Local RTL-SDR keeps USB reads queued in order and bounds pending decoder
  work. A stalled or overloaded decoder stops with an explicit error; stopping
  terminates its worker and rejects late audio. FM playback buffers short
  scheduling gaps, caps its audio queue at 256 ms, and reduces display updates
  and spectrum calculations while listening.

- Add Bogotá (Tembici, 250 stations) and Santiago de Chile (Bike Itaú, 200
  stations) to the GBFS bikeshare registry, the layer's first stations in
  Colombia and Chile. Both are PBSC feeds like the Brazilian Bike Itaú cities,
  so no proxy change is needed. Both feeds also list depot stations on other
  continents (São Paulo, Madrid) as in service; stations outside a city's load
  radius are now dropped instead of drawn as live docks.

- Add Barcelona's bike share to the GBFS registry: Bicing (543 stations, the
  city's PBSC system) and AMBici (237 e-bike stations across the metropolitan
  area, run by nextbike). Both are keyless GBFS 2.3 feeds listed in
  MobilityData's systems catalogue; AMBici's is CC0. `gbfs.nextbike.net` joins
  the proxy allowlist. These are the layer's first stations in Spain.

- Bound how often the GBFS proxy will relay. `/api/gbfs` already restricted
  where it could go — https, an allowlisted host, a station feed path, no
  redirects, a 12-second deadline and a 5 MB body cap — but nothing restricted
  how often, so the dev server would make unlimited requests at a third-party
  bikeshare operator on any caller's behalf. The route now admits 120
  requests/minute per client address, refusing the rest with 429 and
  `Retry-After` before any outbound fetch. The bikeshare layer needs about 15 a
  minute with every catalogued system in range, so ordinary use is unchanged.

- Add nine Ontario transit feeds: TTC, MiWay, Hamilton HSR, Durham Region,
  YRT/Viva, Guelph, Burlington, Barrie and Kingston, each carrying its own
  licence quote and attribution. A feed can now name its own modes, so Toronto's
  trams read "Streetcar" while Helsinki's stay "Tram", and a feed whose route ids
  are internal keys can translate them to the number a rider would say. TTC
  vehicles take their mode from the fleet number first, so replacement buses on
  streetcar routes read as buses and out-of-service streetcars stay streetcars.

- CCTV cameras with identified hardware show the model's datasheet specs. When a
  source names a camera model found in the vendored CCTV Camera Database records
  (CC0), the HUD meta line adds its resolution, night vision and PTZ capability.
  A fixed single-lens model's horizontal FOV fills in when the source states no
  FOV and the pose is not curated (`FOV n° (DATASHEET)`); a PTZ or varifocal
  range is what the lens can do, not its current zoom, so those cameras keep the
  estimate and show `SPEC FOV min–max° (CAPABILITY)` beside it (bassem chagra,
  #452).

- Ship a web app manifest and raster home-screen icons, so adding the app to a
  phone home screen or installing it on desktop uses the God's Eye View mark
  instead of a blank tile. The icons are generated from `public/logo.svg` by
  `node scripts/generate-icons.mjs` and committed, so a plain `vite build` needs
  no image toolchain. The existing SVG favicon still serves the browser tab.
  Manifest paths are relative to the manifest, so a build served under a path
  prefix installs and launches inside that prefix.

- Cyclone advisories no longer go dark while NHC publishes an advisory ahead
  of its nominal time: advisory and position times up to 90 minutes ahead of
  the server clock are accepted (previously 5 minutes), so the whole feed is
  not rejected for about half an hour each advisory cycle.

- Flights age out vanished aircraft again. OpenSky's routine position-less rows
  no longer mark every snapshot partial, which had kept vanished and landed
  aircraft at full opacity for up to five minutes; those rows retain only their
  own aircraft, and a likely-landed one still leaves on the landed limit.

- Refuse still-image cameras on the CCTV media relay. `/api/cctv/media` is the
  live-feed route, but it also relayed any registered still camera through an
  ordinary fetch that followed redirects to any host, passed through whatever
  content type came back and had no cap on the body, bypassing every protection
  `/api/cctv/frame` applies to the same URL. Only HLS, MP4, WebM and MJPEG
  feeds are relayed now; a still camera, or an unknown id, gets a JSON 404
  without an upstream request and is served only through `/api/cctv/frame`.
  The client already loaded stills through `/frame`, so nothing it requests
  changes.

- Stop one retired bikeshare feed from reporting the whole layer as failed.
  City feeds are fetched independently, but failure was recorded in a single
  flag that only a successful _activation_ cleared — and an already-loaded city
  never activates again. A dead feed re-entering camera range therefore latched
  LOAD FAILED permanently over a map still drawing every other city's stations.
  Failure is now tracked per city: a city that fails beside others still
  drawing marks the layer DEGRADED, polls that all fail over previously drawn
  points read STALE without advancing freshness, and LOAD FAILED is reported
  only when nothing is left to draw. A city that recovers clears its own
  failure, a failure is dropped once its city leaves range or the camera rises
  above the activation altitude, and late results from superseded requests are
  ignored.

  Repointed the three feeds whose operators had moved: Reddy Bikeshare (Buffalo)
  to Social Bicycles, Tugo (Tucson) and Trinity Metro (Fort Worth) to PBSC.
  Dropped CoGo (Columbus) and Broward B-cycle (Fort Lauderdale), whose systems
  have wound down — CoGo's feed reports no stations and last moved a bike in
  March 2025. The three repointed feeds were verified live.

- Add seven Brazilian Bike Itaú (Tembici) cities to the GBFS bikeshare registry:
  São Paulo, Rio de Janeiro, Salvador, Recife, Porto Alegre, Brasília and
  Curitiba (about 1,000 stations in total). These are the layer's first stations
  in South America.

- Add Bike Share Toronto (1,069 stations) to the bikeshare registry. The system
  publishes the same PBSC GBFS v2 feeds as the Austin, Honolulu and Chattanooga
  entries, so it needs no new plumbing; a registry test now holds every city's
  feed URLs against the proxy host and path allowlists, so a city the proxy
  would refuse fails the suite instead of rendering an empty layer.

- GBFS v3 station names use English translations when available, then the first
  usable translation or short name. Empty or malformed names no longer appear as
  `[object Object]` or interrupt station loading; legacy string names remain
  supported in the globe and bike-share tools. Thanks to
  [Kristóf Kékesi](https://github.com/KristofKekesi) (#61).

- Overpass and military-installation disk caches no longer serve answers from a
  previously configured `OVERPASS_UPSTREAMS` instance after it is repointed.

- A Radio Browser mirror answering 204, 205 or 304, or a status outside
  200–599, no longer crashes the local dev/preview server. Null-body statuses
  get an empty body; anything else that cannot become a response fails that
  mirror so the next one is tried.

- Snow flakes sway within a fixed range instead of drifting sideways faster the
  longer the app runs; the Wind setting still scales the sway.

- The right rail ignores panels that other CSS hides, such as during an event
  view, so they no longer force one-panel-at-a-time layout or collapse visible
  panels. Panels the rail collapses itself are still restored.

- Coordinate searches refuse empty latitude or longitude components instead of navigating to an unintended location.

- Bing Aerial and Bing Labels request HTTPS tiles on HTTP localhost through
  their ion-backed providers, retaining ion and per-tile attribution without
  widening the Content Security Policy.

- Add New York City traffic cameras from the NYC DOT Traffic Management Center
  as an opt-in CCTV pack. NYC DOT requires a data-sharing agreement for the
  camera feed, so the pack is off unless `CCTV_NYC_ENABLED=1` is set by an
  operator who holds one; otherwise no request reaches NYC DOT. NYC DOT's
  requested disclaimer is in the Data attribution popover. The camera list is one keyless JSON request to
  `webcams.nyctmc.org/api/cameras`; frames are stills synthesized from each
  camera UUID on that same host, so a catalog field cannot steer the proxy
  off-host. Offline cameras are dropped. Once enabled, the 250 cameras nearest
  the five borough cores load and `CCTV_NYC_MAX_SOURCES` changes the cap. The catalog-wide ceiling is
  unchanged; extra cameras share it round-robin with the other packs.

- Spanish interface (`es`), translated by @meirm (#602) and reviewed against the
  current English.

- Interface localization, starting with Russian. UI text is marked with
  `t()`, `tn()` (plurals) and `msg()` in code and `data-i18n*` in markup, keyed
  by the English text itself; each language is one flat JSON catalog
  (`src/i18n/locales/ru.json`). The language comes from `?lang=`, the language
  picker (the globe button in the bottom-right corner), then the browser
  language; English stays the default and the fallback. `npm run i18n`, also
  run by `npm test`, fails on missing, unused or broken translations. Built on
  the i18n foundation by @meirm (#601), with the Russian catalog started
  from #312. It also fails on UI text that is not marked at all.
- Street Level counts unique tiles before ranking so overlapping dateline halves
  in polar views do not waste slots in the 16-tile overview budget.

- Directions no longer shows a truncation notice for a route with exactly 200
  turns, and a roundabout at the 200th turn keeps its exit distance.

- Weather records keep missing conditions unknown and refuse summaries without a measured temperature.

- Tool string length validation counts Unicode characters correctly, including characters outside the basic multilingual plane.

- Director timeline seeks cross the dateline along the short longitude arc.

- Keep unknown GBFS availability counts neutral instead of turning null or empty
  values into zero bikes.

- Recent Imagery continues past malformed records in full catalog pages, respects the requested record limit, and reports results as truncated when that limit drops valid records.

- Regional articles retain unknown publication times when compact source dates do not identify a real calendar instant.

- Add Detroit (MoGo), Pittsburgh (POGOH), Aspen (WE-cycle) and Kona & Hilo
  (HIBike) to the GBFS bikeshare registry, the layer's first stations in
  Michigan.

- Treat explicitly current, complete empty vessel coverage as a successful update,
  clearing obsolete contacts while retaining stale or incomplete snapshots.

- Custom Street Level provider switches survive share links and stored state
  using URL-safe stable provider IDs and a shared boolean-switch codec; existing
  Mapillary links keep their meaning. Explicit provider toggles reach durable
  state without adopting unrelated live switch changes.

- Directions and Recent Imagery accept replaceable acquisition sources, including
  route transport, imagery catalog, thumbnails, tile templates and attribution.
  Explicitly removing either source leaves its layer unavailable; standalone
  defaults preserve the existing providers.

- Catalog source availability no longer modifies layer objects; unavailable
  tooltips use layer display names.

- Street Level with no providers uses the shared unavailable state and refuses
  activation before initialization, while keeping its layer identity visible.

- Application source configuration accepts replacements and explicit removal.
  Missing catalog feeds leave their layers unavailable without blocking startup
  or making fallback requests; malformed supplied feeds remain configuration errors.

- Street Level providers are optional in application composition. Omitting a
  Mapillary source no longer prevents startup; callers can inject a different
  provider list or an empty list without changing layer identities or share links.

- Vector tile sources take their allowed tile origin from the configured
  `tileJsonUrl`, so repointing only that URL at a mirror loads tiles from the
  mirror or fails visibly instead of silently using OpenFreeMap. Thanks to
  [daikaginza](https://github.com/daikaginza) (#935).

- MCP setup examples use the app's default port, `4173`. Thanks to
  [Huanyi Xie](https://github.com/xiehuanyi) (#934) and
  [shirunjies8-png](https://github.com/shirunjies8-png) (#959) for the same fix.

- Voice revisits numbered analyst records through current layer snapshots and
  preserves resolved pin coordinates. Requested analyst lists and rankings can
  speak returned items alongside the exact count and coverage caveats. Failed
  actions settle the voice card without reviving cancelled turns. Coverage
  benchmarks reject invalid calls before accepting semantic matches.

- Street Level is included in the voice layer manifest for visibility toggles;
  imagery is not exposed as countable analyst records.

- Voice debug logs omit complete tool-result bodies and serialized function
  outputs by default, including location queries and generated spoken replies.
  `GEV_VOICE_LOG_CONTENT=1` retains them for explicit content debugging.

- Unqualified Alps searches use the bundled European range for navigation
  and annotations instead of a same-named peak returned by a geocoder.
  Coordinates, supplied presets and geographically qualified place names
  keep their precedence; annotation proximity and containment guards remain.
- Contacts analyst follow-ups retain the snapshot's distance ranking rather
  than switching to the camera. Requested radii and explicit scopes remain
  authoritative, and a request for a list still requires an analyst query.
  Analyst speech names stale or degraded feeds and withholds authoritative
  counts when unavailable. The existing NOTES disclosure preserves complete,
  deduplicated coverage and source caveats, including crowded results.
- The voice card shows analyst counts ("At least 250,000 aircraft …") with
  their scope, feed window and caveats, and marks partial answers. Analyst
  speech uses the same deterministic headline, preserves lower bounds and says
  when an answer is partial. Follow-ups retain unanswered-layer coverage, and
  keep the original scope label when they narrow a remembered result.
  Contacts-window answers read one immutable panel snapshot, mark a 20,000-row
  layer cap as a lower bound, and commit that displayed cohort only after
  cancellation checks pass. Concurrent analyst calls from one model response
  remain independent; a stopped or replaced user turn still cancels them.
- Voice answers are shorter and fill slow work instead of going silent. Slow
  or multi-step requests may open with one short spoken plan; instant ones
  just happen. Tool results carry a code-built `say` line and a `display`
  card: sources and notes stay on screen, a caveat is spoken only when it
  changes the answer, and "at least" and partial answers are always said. A card above the mic shows captions, the plan's steps and the
  result. When a tool that reports steps (layers, place lookups, outlines,
  nearest-aircraft) is still running after 1.5 s its current step is spoken
  once; others say "still working" once after 8 s. A soft
  tick plays in push-to-talk. Holding Space while the assistant talks cuts it
  off. Each turn writes latency and speech figures to the debug log
  (`node scripts/voice-turn-spans.mjs`). Captions of what you say are
  counted in the voice cost meter; the debug log leaves out what was said
  unless `GEV_VOICE_LOG_CONTENT=1`.
- Point and ask: hold Space with the cursor on an aircraft, ship or spot on
  the map and say "what's that", "track that one" or "how many flights
  around here". A reticle marks the point and the voice card shows what
  "this" meant. In open mic it works when you have just moved the cursor
  there. "The second one" picks from the last numbered list. Asking about
  "the last one" resolves to the last of the five rows actually shown, and
  referent-only tracking calls are accepted while empty targets are rejected.
  Asking about
  bare ground up close gives the assistant a small crop of the map around the
  point. A slow render gets one bounded second frame request, while hidden,
  stale, moved-camera, invalid and oversized captures still fail closed.

- The dev server stays up on its own. `npm run dev` now runs a supervisor
  (`scripts/dev-server.mjs`) that starts Vite as a child, relaunches it after a
  crash, a hang or a restart that never came back, and writes every exit with
  its code, signal and uptime to `.gev-logs/dev-server.log`. It stops cleanly
  on `q`, Ctrl+C, when another dev server of the same checkout takes over, or
  after ten launches in a row died inside a minute. On a classic Windows
  console it turns QuickEdit off for the session, so a click in the window no
  longer freezes the server (`GEV_DEV_KEEP_QUICKEDIT=1` leaves it alone).
  `/__gev/health` answers with the pid, uptime, memory, live handles, restart
  count, listener and AIS store sizes; the supervisor probes it and restarts a
  server that stops answering for about 70 s (`GEV_DEV_HANG_RESTART=0` turns
  that off). Each in-process restart leaves its old modules in memory, so once
  `/__gev/health` reports 30 restarts and 2 GB resident the supervisor
  relaunches the server right after a good probe (`GEV_DEV_RECYCLE=0` turns
  that off). An uncaught exception that is a dropped socket is logged and
  survived; anything else exits 70 for a relaunch. A restart that is not
  listening 30 s later exits 75 for the same reason. Port 4173 is now strict:
  a busy port fails the start instead of silently moving to 4174 (`PORT=`
  chooses another). Provider caches, logs, builds, QA captures, Ultra media
  and device recordings are no longer watched, and the caches and logs are
  never served; terrain and aircraft caches survive restarts without stacking
  timers; the AIS store sweeps every 5 s instead of on every message, with the
  same rows served, and keeps a vessel's name, type, destination and IMO for a
  day so a returning vessel has them at once. The log is capped at 8 MB with
  one older generation kept (`dev-server.log.1`); each exit is one
  `[dev-server] exited code=… signal=… after …s` line followed by what the
  supervisor decided. The launcher chain the server watches is now always
  printed at start, so `GEV_DEV_WATCH_DEBUG=1` is no longer needed.
  `npm run dev:raw` is the old direct Vite command.

- Voice controls the whole program. Two new tools, use_ui_control and
  list_ui_controls, press any button, choose any menu option, tick, move a
  slider or fill a field by its on-screen label, in every box, opening a closed
  box first. Buttons that delete, clear, reset, send, post or share ask for a
  spoken yes; key and password fields are never filled by voice; the mic
  button itself stays out of reach. Open and close now reach the Ask, Street
  Level, Ultra, Social Media, Outbreak and sea temperature boxes too.

- ChatGPT sign-in for voice now starts on Windows. USE CHATGPT OAUTH ran plain
  `codex`, which Windows only has as an npm `codex.cmd` shim that Node will not
  start without a shell. The button now runs Codex's own `codex.exe`, or the
  shim's `codex.js` with Node, always by full path and with no console
  window. `CODEX_BIN` on Windows must be a full path.

- Add a keyless Air quality layer to the Weather group, with Environment and
  Climate Change Canada's AQHI as the first registered provider. Readings carry
  `{ provider, scale, value, band }` so another network can be added without
  inventing a shared numeric meaning across indices that do not share one; the
  row and readout both state that coverage is Canada only. The WEATHER card
  shows the band legend and the highest readings currently in view. AQHI is
  reported as an integer from 1 with an open-ended "10+", so readings round to
  that published form rather than the decimal precision the API returns.
  Readings older than six hours are dropped, and the layer reports `stale`
  through `getStats()` (also when every observation was dropped) so feed
  provenance cannot describe an aged feed as live. Voice can switch it on and
  query readings by value, band, station and observation time.

- Bound six upstream body reads (FIRMS CSV, CelesTrak TLE groups, adsb.lol
  `/v2/mil`, TomTom flow tiles, OpenSky `states/all` and adsbdb lookups) with
  streaming size caps that cancel the body at the cap or the route's deadline;
  the adsb.lol military poll gains a deadline of its own. An oversized OpenSky
  snapshot is not retried, and an OpenSky 429 starts its cooldown before the
  body is read.

- Keep later satellites when a TLE catalog entry is missing an orbital line.
  The parser skips the incomplete set and resumes at the next complete named
  set, instead of losing the rest of the group (#906).

- Satellite clouds keep Clouds only / Full as quick endpoints and add a continuous
  cloud-filter slider: 0% is Full, 100% is the existing brightness key, and
  intermediate values blend the keyed alpha. The slider commits on release to
  avoid restaging imagery for every drag event. Filter percentages round-trip in
  share links; legacy mode codes retain their old endpoint meanings. Background
  panel refreshes preserve the pending drag value until release. Contributed by
  [NotProniss](https://github.com/NotProniss) (#1084).

- Street Level: Panoramax is the fourth provider, keyless. Light its chip
  (orange; off by default, one provider at a time): below about 60 km the
  federated commons' sequences draw as lines from `api.panoramax.xyz` vector tiles. A click on a
  line opens that sequence's picture nearest the click without moving the
  camera, flat or 360°, with cones along the sequence around it and ‹ › /
  ← → following the picture's own links. The 360° and since filters apply,
  in the lines and in the lookup. The caption names each picture's author
  and licence (CC BY-SA 4.0, Licence Ouverte 2.0…) and links to it in the
  Panoramax viewer. HD originals load once, only when the viewer is wider
  than the 2,048 px version (a panorama: expanded), and every download stops
  when the photo changes; an image whose header declares more than 64 MP is
  refused before it decodes. Share links carry it as
  `0.m.0_0.r.google-0*kartaview-0*panoramax-1` (`0.m.0_0.r.panoramax-1` works
  too). KartaView's photo viewer
  is now shared (`photoViewer.js`, `panorama.js`); in it, for KartaView too,
  Esc clears the selected drive before it collapses the panel. Lines are
  simplified and drawn within a point budget (a tile's unsimplified lines
  over Paris hung the tab), decoded in slices so the globe keeps moving,
  and kept; the cones' tiles have their own connection, and the open
  picture's tile draws its cones before its neighbours arrive.

- Flights and Military Flights highlight emergency transponder broadcasts in
  fleet billboards, 3D models and Cockpit contacts. Colors update when a status
  starts or clears. Emergency squawks outrank ADS-B priority statuses; GEV
  reports minimum fuel and lifeguard without red tint. Cockpit names the code
  or ADS-B status, and analyst/voice results retain broadcast provenance and
  the latest known contact time. One omitted ADS-B status poll during a source
  switch may retain the previous status if the squawk is unchanged; an explicit
  clear takes effect immediately. Broadcasts are not confirmed incidents.
  Contributed by [Leo Pechnicki](https://github.com/leopechnicki) (#856).

- Street Level: KartaView is the third provider, keyless. Light its chip
  (purple; off by default, one provider at a time) and zoom in below about
  6 km: the lines are the streets KartaView has photos of (z13–14 tiles from
  `api.kartaview.org`). A click on a line opens the photo nearest the click
  without moving the camera, flat or 360° (a small WebGL panorama: drag to
  look, wheel to zoom), with cones along its drive and ‹ › / ← → to step
  through it. The caption links to the full-size photo (KartaView's photo
  pages fail for signed-out visitors), and the globe credits "© KartaView
  contributors, CC BY-SA 4.0". Share links carry it in the provider
  switches (`0.m.0_0.r.google-0*kartaview-1`). Archived photos (KartaView
  answers 409) are skipped by the click and by ‹ ›. Shift+← →, ↑ ↓, + − and
  pinch look around a 360° photo. The open photo's marker is a purple view
  cone pointing along the drive (KartaView's own compass headings are often
  0 or far off). The IMAGERY (ALL / 360° / FLAT) and SINCE filters apply to
  KartaView as to Mapillary: its lines are filtered by KartaView's own
  server (its filtered PNG tiles, as a mask over the JSON lines), and the
  photo a click opens, and the cones, by each photo's projection and upload
  date. KartaView's SINCE is the upload date (all its server can filter by);
  a note under the slider says so while KartaView is lit (`sinceBasis:
'upload'` in the provider contract).
  Mapillary's line coverage and sequence cones are now shared by both
  (`lineCoverage.js`, `sequenceCones.js`).

- Street Level: Google Street View is the second provider. On the Google 3D
  map (Google's terms keep it off other maps), light its chip (off by
  default: every panorama is billed to the Google Maps key, which needs the
  Maps JavaScript API) and click a street, or press OPEN STREET VIEW, to
  open Google's own panorama in
  the panel, with its arrows, the address and month in the caption, a link
  to Google Maps. Share links carry it in the provider switches
  (`r.google-1`). One provider is lit at a time (lighting one switches the
  other off), Mapillary by default since it is free. Street View's panoramas
  are all 360°, so the IMAGERY and SINCE filters apply to
  Mapillary only and hide while GOOGLE STREET VIEW is lit; its globe marker
  is a Google-blue view cone.

- Add an experimental ChatGPT/Codex OAuth option for cloud voice in Provider
  Settings. API-key voice remains the default. Local sign-in can start from
  the auth button and reports completion, failure, timeout, or expired
  credentials. OAuth credentials stay on the server; local routes require
  loopback access and same-site requests. OAuth sessions retain usage data
  and show unknown cost; caption transcriptions are counted rather than
  priced into the API-key cap. The auth button keeps keyboard focus after a
  mode change, and pending sign-in does not discard text in the key fields.
  Thanks to [Shayan Khan](https://github.com/devv-shayan) for #621 and
  [TheSmokeDev](https://github.com/TheSmokeDev) for the credential handling
  from #653.
- GROK BOT SWARM now sends from GEVC and writes the answers in GEVC. Social
  Media GROK BOT SWARM, Outbreak SOCIAL SEARCH (Grok Bot), and the new Ultra
  GROK BOT SWARM button each POST seven bots on `GROK_BOT_API_KEY` and put
  every report in that panel's log. Without that key, POWER UP → GROK BOT —
  COMPUTER (`GROK_BOT_GATEWAY_URL` and `GROK_BOT_GATEWAY_TOKEN`, usually
  `http://127.0.0.1:1340`) sends the same sweep to a bot on your Grok Bot
  computer and writes its report in the panel. Without a key or a computer
  the press copies the Chief of Staff task, opens Grok Bot, and keeps the
  task in the log. The press does not POST the Chief of Staff webhook.
  OPEN GROK BOT stays a manual opener.

- **Docker install path.** `docker compose up` builds on CI's Node 24.14.0 image,
  pinned by digest, and serves the app on `http://localhost:4173` with no local
  Node install. The repo is bind-mounted and the container runs as the host user
  (never root), so `.env`,
  `.gev-cache`, and `.gev-logs` persist on the host exactly as they do under
  `npm run dev` — Provider Settings included. The launcher
  (`scripts/docker-start.mjs`) trusts the container's gateway address for that
  panel, since that is where Docker delivers the host's own browser from; the
  opt-in behind it, `GEV_KEY_SETUP_TRUSTED_PEERS`, takes exact addresses only
  and is unset (so loopback-only, unchanged) under every other launcher.
  Thanks to [jklaze](https://github.com/jklaze) for finding and diagnosing the
  container-to-host 403, and to [14traits](https://github.com/14traits),
  [PoBruno](https://github.com/PoBruno) and [milu70hub](https://github.com/milu70hub)
  for testing on Apple silicon, Docker Engine on Linux, and NAS hosts.

- Stdio servers from one install share a panel key so a page read from one
  process can make requests through another. Concurrent malformed-key repairs
  now select one winner; unavailable storage or a busy repair retains the
  logged per-process fallback. Thanks to [Jibran Tahir](https://github.com/jibraaan)
  for #958, [MarvinNL046](https://github.com/MarvinNL046) for the report and
  proposed diagnosis in #927, and [kvnloo](https://github.com/kvnloo) for identifying
  the repair race. Windows/Claude Desktop Cowork confirmation remains outstanding.

- Street Level: street-level imagery from providers, Mapillary first (free
  client token, CC BY-SA 4.0). A right-rail panel holds a chip per provider,
  360°/flat and captured-since filters and an embedded viewer with EXPAND and
  FIT/FILL. Coverage lines (below 60 km) and image cones drape on terrain and
  Google 3D tiles; opening a photo frames it with one camera flight. Share
  links carry the provider switches, the filters and the panel's collapsed
  state. A server proxy adds the token to Mapillary coverage tiles, trims and
  caches them for 24 h, refuses cross-site requests and redirects, and limits
  load per IP and upstream. The panel reads KEY REQUIRED without a token and
  KEY REJECTED when Mapillary refuses it.

- Add Norway's city bikes to the Bike Share layer: Oslo, Bergen and
  Trondheim Bysykkel (Urban Sharing), Kolumbus Bysykkel in Stavanger and
  Farte Bysykkel in Skien/Porsgrunn (Entur Mobility), and Bysykkel
  Lillestrøm (JCDecaux), about 760 stations in all. Every feed is keyless
  GBFS. `gbfs.urbansharing.com`, `api.entur.io` and `api.cyclocity.fr` join
  the proxy allowlist; the last two are kept to their GBFS paths. The proxy
  now sends `Client-Identifier: gods-eye-view` on every request and
  `ET-Client-Name: gods-eye-view-bikeshare` to Entur, as the operators ask,
  and accepts Entur's extensionless feed paths. Attributed under NLOD and
  Licence Ouverte. `get_bike_share` covers the six systems too.

- Add Norway's road cameras from Statens vegvesen as a CCTV pack. The camera
  list is one keyless GeoJSON request to the agency's OGC API view of its
  DATEX 3.1 CCTV table, so no DATEX account is needed. Every working camera
  loads (~850; faulty ones are dropped) under one "Norway" category, and the
  ~135 working cameras that publish HLS play as live video through the existing in-memory
  relay with the still as fallback. Frames and manifests are pinned to each
  camera's own path on the agency hosts. `CCTV_VEGVESEN_ENABLED=0` disables
  the pack, `CCTV_VEGVESEN_MAX_SOURCES` caps it (keeping cameras nearest the
  largest cities) and `CCTV_VEGVESEN_VIDEO=0` keeps stills only. Attributed
  under NLOD 2.0.

- Import your own GeoJSON, KML, KMZ and GPX files from DISPLAY or by dropping
  them onto the app. Show, hide, fly to or remove each file for the session.
  GeoJSON/GPX draw on the ground; KML retains its styles and explicit heights.
  Large repeated-style exports use shared local pins, while recorded track
  vertices and segment gaps stay intact. Imports respect newer camera gestures,
  leave the shared clock alone, and report malformed or oversized files.
  File bytes stay on the device; rendered overlays may appear in shared map
  screenshots. Thanks to [Chase Mills](https://github.com/kapturner) (#925).

- GNSS Integrity (Events, voice-addressable, share token `3`) draws navigation
  accuracy scores from a keyless regional adsb.lol sample; aircraft-level analyst
  queries are unavailable for these aggregate cells. Cells do not intercept
  map clicks. Pan/zoom refreshes automatically; feed failures retain the display
  and explain the next retry. Aircraft-reported quality includes MLAT-positioned
  contacts after GPS loss, excludes TIS-B/MLAT-derived quality, and locates GPS-loss
  evidence at the last good GNSS position when available. Scores discount one
  bad aircraft per cell and retain 30 minutes of visited-view evidence; they
  do not confirm jamming. See [method and limits](DATA_SOURCES.md#gnss-integrity).
  Contributed by [Leo Pechnicki](https://github.com/leopechnicki) (#855).

- Live HLS cameras play on a page opened over plain HTTP from another machine
  (`HOST=0.0.0.0`). The client lease id came from `crypto.randomUUID`, which
  browsers only expose in secure contexts, so starting a live feed threw
  before playback. The id now falls back to a v4 UUID built from
  `crypto.getRandomValues`, which the server's lease check accepts.

- Move Google geocoding behind the local server. Forward and reverse lookups now
  go through `/api/google/geocode` and `/api/google/reverse-geocode` with the
  server key, joining Places and Street View. Google's Geocoding web service
  refuses referrer-restricted keys, so the previous browser call left
  `SECURITY.md`'s advice and working search mutually exclusive: the bundled
  browser key had to be unrestricted for search to work at all. That key now
  needs only the Map Tiles API and the Maps JavaScript API (Street View). Keyless sessions and the Photon/Nominatim
  fallback order are unchanged.

- Voice can switch on every shipped data layer (the two scene-driven
  Bhote Koshi layers stay scene-only), including transit, Recent
  Imagery, wind, the weather layers, cyclones and mapped installations, and
  understands their spoken names ("buses", "hurricanes", "military bases").
  One voice manifest (`src/voice/layerManifest.js`) generates the tool enums
  and aliases, and a unit test fails when a new layer has no entry.
- `analyst_query` counts up to 250,000 loaded records per layer instead of the
  first 2,000, and says when a layer went past that (`complete: false`). It
  also answers over bikeshare stations, transit vehicles, rocket launches,
  cyclones, ALPR cameras, mapped installations, local ADS-B aircraft and fire perimeters; fire
  records carry their sensor (VIIRS or MODIS).
- Unknown fields, operators, units, value types, scope kinds and invalid
  centres are refused with the allowed values instead of answering zero or widening to anywhere. A
  layer that is off, still loading or unavailable is reported as such, not
  as a count of zero; a partly answerable query is marked `partial`.
  Distance sorts honour `sortDir`, a written unit such as `altitudeM(ft)`
  converts, and large rankings no longer sort the whole set.
- Results carry `lat`/`lon` for each item and a `display` object with the
  scope, the feed window (earthquakes and fires cover the last 24 h) and any
  caveat for the screen. The model is asked to answer in one short phrase.
- The weather and Recent Imagery panels can be opened by voice.

## October 3, 2026

**Unlimited generic road CCTV API keys in POWER UP.** Right under the ROAD511 key, a GENERIC ROAD CCTV API KEYS section keeps any number of keys, like the Ultra packages: **+ ADD GENERIC ROAD CCTV API KEYS** opens a new entry with a name, the camera site it is for (for example `511ny.org`; an address is cut to its host), the address parameter that carries it (`key` unless the site names another) and the key itself, in a masked box. Each saved key shows only its last four characters, can be replaced in place or removed, and lives in `config/road-cctv-keys.json`, which is git-ignored and written owner-only. When the CCTV layer asks that site, or one of its subdomains, for a still or a stream over https, the key rides along as that parameter. It never goes to another site, never over plain http, and never overrides a parameter the address already has. The route that keeps them answers only this computer's own page.

**HELP DELIVERY for the gig and delivery platforms.** A new section in the Social Media box chooses the help item to be delivered: Medicine (up to two medications), Transportation (from the current location to Home or to Hospital), Food, Liquid or Items (up to two types each, for example a heart defibrillator). SAVE MY DEFAULT keeps the choice as this computer's own default, in this browser only, and fills the form with it next time, so every GEVC user sets their own. Nothing is sent: sending HELP through the delivery and gig platforms is under development, and the section says so.

**API keys and Power Ups in the Social Media box.** Each platform with a public developer API takes an API key beside its user id and password: Facebook (Graph API), Instagram, Threads, X (X API v2), TikTok, Uber (Uber Developers) and Lyft (Lyft Concierge API). Truth Social publishes no API, so it takes a login only. SAVE LOGIN stores what is typed, a login, an API key or both, and keeps whatever was already saved for that platform. The key is sealed with the login in the encrypted store on this computer, never listed or shown again. A button opens the saved sites: its menu picks ID & Pass (the default), API or All, and the button is named for the choice (OPEN ID & PASS SITES, OPEN API SITES, OPEN ALL SAVED SITES). A saved login opens the platform's site, and a saved key opens its developer console. At the top of the box, with no space between, sit the note "Your API Keys, User Id's and Passwords stay encrypted on this computer for integrating AI Tools", a fluorescent-green count such as "1/25 Power Ups Attained", and the heading. The count gives each platform with anything saved one Power Up, even when it has both a login and a key. The location note adds "If allowed by 3rd Party.", and the "Enter looks up public news…" note is gone.

## [0.2.1] — 2026-10-02 — God's Eye View through Your Agent (with security fixes and other features)

- Ship each bundled data pack once. The region, marine, admin-boundary,
  county, military-name and neighborhood packs were emitted twice by the
  production build, as the JSON the browser fetches and as an unused
  JavaScript copy; `dist/` drops from 54 MB to 42 MB. Under Node the loader
  reads the JSON file directly (reporting that Node 24.14 or newer is needed
  on a runtime too old to do so), and a test keeps app code from importing a
  pack as a module.

- Apply the Host check before the app's own routes. Vite installs its Host
  check after the middleware that plugins add, so the provider and `/api`
  routes used to answer any Host, including a DNS-rebinding name, in every
  mode. A first-running middleware now applies the same allowed hosts on the
  dev and preview servers.

- Refuse cross-site browser requests to the cost-bearing and log endpoints
  (`/api/realtime/token`, `/api/openai/hud-summary`,
  `/api/google/nearby-places`, `/api/google/text-search`,
  `/api/realtime/debug-log`): a foreign or opaque
  Origin, a cross-site `Sec-Fetch-Site`, or proxy forwarding headers get 403,
  while loopback tools and LAN use keep working. The dev and preview servers
  send one shared Content-Security-Policy (James Sumpter, #242).

- The voice debug log records the server's own time: a record can no longer
  supply its `loggedAt`. The dev and preview servers also send
  `X-Content-Type-Options: nosniff` (findings by Sunil, #710).

- Keep the Host-header check when binding to all interfaces. `HOST=0.0.0.0`
  used to accept any Host; the dev and preview servers now accept IP
  addresses, `localhost` and the LAN hostnames listed in `GEV_ALLOWED_HOSTS`
  (suffix and wildcard entries are ignored), which also keeps DNS-rebinding
  names out in LAN mode. The `.local` suffix is no longer accepted by default;
  list such a name explicitly (Puspo Aditya, #97, fixes #21).

- Throttle the cost-bearing proxies by default instead of on request. The
  OpenAI endpoints (`/api/realtime/token`, `/api/openai/hud-summary`) now allow
  30 requests per minute per client IP and the Google Places endpoints
  (`/api/google/nearby-places`, `/api/google/text-search`) 120 — the caps the
  Pinokio build already ships, so the packaged app is unaffected and only an
  unconfigured server changes, from unlimited to what the product already runs
  with. `GEV_RATELIMIT_OPENAI_PER_MIN` and `GEV_RATELIMIT_GOOGLE_PER_MIN` still
  override the caps, and exactly `0` disables them; a value that cannot be read
  as a number now falls back to the default rather than to unlimited, so a typo
  cannot silently disarm the guard (daikaginza, #683).

- Tighten the local MCP server and embed mode. The panel's `panel_request`
  needs the key in its MCP server's panel page, and refuses Provider
  Settings, credential and model endpoints, `/mcp` and development server
  routes in any letter case, encoding or dot suffix; panels on one server share six
  requests in flight, and further requests wait their turn. `/mcp` applies Provider Settings' proxy and sharing checks,
  requires a Host on the port it reached and an Origin from that host, and
  times out request bodies after 30 seconds; stdio honors
  `notifications/cancelled`. Embed mode is no longer framable unless
  `GEV_EMBED_FRAME_ANCESTORS` allows the framing page, and view answers go
  only to the origin that sent the view. SECURITY.md describes the MCP surface
  and the panel's browser keys.

- Cockpit now enters on the existing matching map style while keeping one fixed,
  duplicate-free carousel over `Normal / CRT / NVG / FLIR / Anime / Noir / Snow`.
  Normal remains a real unfiltered option; Cockpit-only choices still restore
  the captured map style through both Exit Cockpit and Reset.
- Cyber's compact right-rail and Cockpit utility buttons now center their glyphs
  vertically and share the same inset and edge alignment.
- Keep Cyber Voice help/error popups and Location/Visual Presets pins clear of
  their decorative frames. Leave space above attribution for its full logo row.
- Add an intentionally future-facing, opt-in panel surface contract for new
  panels to inherit compatible Normal, Cyber and Cockpit styling. Its first
  production adopter will land separately after this change.
- Restore the user's previous visual preset when they explicitly switch from
  Cyber to another HUD layout, without overriding scene or shared-link state.
- Move the aligned Cyber side-panel rails upward on desktop so the left stack
  clears the lower coordinate card; keep Cockpit's independent visor layout.

## [0.2.0] — 2026-10-02 — God's Eye View through Your Agent

- Show God's Eye View inside AI conversations. Answers that can be shown
  include a view (camera, layers, style, map, marks, something to follow),
  and `show_in_gods_eye_view` displays it as the live globe in clients that
  support MCP Apps, such as Claude Desktop and the Codex and ChatGPT desktop
  apps, and as a link everywhere else. The panel loads the app's panel build
  (`npm run build:panel`) and its data through the MCP server, so a local
  server needs no HTTPS or tunnel. `?embed=1` shows the globe alone for pages
  that frame the app.

- Add tools for language-model clients and a local MCP server, served over
  stdio by `npm run mcp` and over HTTP at `/mcp` on the development and preview
  servers for local requests only. `npm run mcp`
  serves earthquake, active-fire, launch, aircraft, ship, satellite, camera, radio,
  place, routing, bike-share, transit, traffic, weather, cyclone, fire-perimeter,
  terrain, installation and map-feature queries, plus a situation brief, over
  stdio to clients such as Claude Code, reading
  from a running app. Tools are defined
  once in `gods-eye-view/tools`, reuse the layers' source factories, and are
  exposed through the protocol adapter in `gods-eye-view/tools/mcp`. The
  catalog also covers weather maps, wind, recent imagery, submarine cables,
  license plate reader cameras, datacenters and dams, the Bhote Koshi flood,
  military awareness and links that open the app over an area with layers on.
  Voice offers the same queries next to its app actions.

- Public Overpass instances are no longer used by default. Street Traffic
  roads come from TomTom flow tiles, OpenFreeMap vector tiles, or both, chosen
  on the layer row (TomTom / OSM / Hybrid) or with `?trafficRoads=`. With a
  TomTom key the default is Hybrid: TomTom roads with live flow, plus
  OpenFreeMap roads TomTom does not cover, simulated. Without a key every
  choice draws OpenFreeMap roads. TomTom mode shows only roads with flow; OSM
  mode matches TomTom flow onto OpenFreeMap roads for congestion colors,
  speeds and closures, and unmatched roads stay simulated. Road failures name
  OpenFreeMap and retain HTTP status or timeout reasons separately from TomTom.
  Flow coverage counts
  rendered dots on roads with flow; mapped military areas come from OpenFreeMap and
  follow settled camera changes with cached tiles and retained site entities.
  Superseded requests preserve the next view’s pending load.
  Tile and API transports can be injected independently; the optional Overpass
  ALPR adapter remains available.
  OSM-derived layers share one attribution entry and a persistent inline map credit,
  including routing, Warendorf cameras, datacenters, dams and the Nepal locator.
  Military areas use bundled Overture/OSM names; wide views show bounded,
  decluttered named points that follow camera motion while Contacts holds a subject,
  using the shared world-overlay host for wide-point and polygon titles. Polygons appear while names load; cancelled views
  cannot publish late names, and stalled name downloads can retry. Merged groups
  keep their identity and parent name when a pan hides the largest member. Late
  names reconcile ids across zooms while retaining selection and marker ownership. Wide
  named points remain visible until matching close polygons take over. Installation
  titles share datacenter/dam card arbitration and keep incumbents while panning.
  Selecting an installation replaces its label with one card; deselection restores it.
  Selected footprints receive a translucent fill draped on the active map surface.
  ALPR cameras come from an hourly OpenStreetMap extract (US and Canada). Features
  without a replacement say they are unavailable; area and footprint
  annotations check once whether an Overpass instance is configured and skip
  the query when none is. Area annotations outline countries, states and provinces
  (Natural Earth, including UK constituent countries) and US counties (US Census Bureau) from bundled data, with no
  lookup. County names are disambiguated across countries by aliases, qualifiers
  and geography. `OVERPASS_UPSTREAMS` sets an
  Overpass instance you run or pay for. The cockpit regional brief resolves
  regions from bundled Natural Earth data instead of Nominatim. Traffic starts on enable and paints
  locally grounded roads incrementally, shares concurrent tile requests and
  reuses validated heights across pans. Camera moves and arriving tiles retain
  existing traffic dots on their roads; budget changes fade in/out incrementally,
  height refinements ease vertically, and live flow changes color and speed in
  place. The traffic footprint follows the reticle square at oblique angles, with
  cached detailed near tiles and coarse distant roads. Failed detail tiles retain
  coarse roads and retry at most three times. Road-pass deadlines also cancel
  queued tile paints and terrain callbacks;
  off-screen height corrections cannot hold loading open, and visible corrections
  stay pixel-limited at canvas and camera-plane boundaries. Completed road snapshots replace
  streamed previews without duplicating roads. Unresolved previews no longer delay or suppress detailed street roads.
  Road admission excludes private, parking, walking and unknown traffic categories;
  OpenStreetMap service ways and tunnels no longer receive surface vehicles.
  Detail tiles load alongside previews, arrival bypasses the movement debounce,
  and geographically validated rendered depth avoids repeated mesh redraws.
  Traffic releases surface-frame listeners on disable/destroy and reuses unchanged
  surface identities without frame-by-frame allocations.
  Grounded dots respect building occlusion instead of drawing through roofs,
  and the traffic status chip reports completion without a delayed text animation.
  Short road chunks and local surface elevation keep the budget on visible
  streets in elevated cities. Congestion and closures respect travel
  direction. ALPR distinguishes unsupported coverage from empty results and
  asks for zoom-in before exceeding its tile budget. Installation footprints
  retain visible fragments without joining separate parcels across zooms or
  across quantization gaps between different mapped identities. Keyless
  terrain tiles retry HTTP 429 and transient gateway failures with bounded,
  shared backoff. Operator-configured Overpass area and footprint queries
  retain relation member geometry so their outlines remain available.
  Contacts filters mapped installations to a true 100 km surface radius around
  the current tracked subject,
  including in Cockpit, instead of "?" or nothing. Search arrivals frame against the resolved
  ground and lift the eye above the rendered surface, so Camp Mabry and Denver
  no longer land underground (Milan Khanal, #118). Arrival corrections yield to
  new camera owners and are cancelled on layer/app teardown. ALPR floor preparation
  and marker placement share terrain requests, cancelled when the layer is disabled.
  Map-source changes reposition every ALPR marker without replacing entities. ALPR loads
  whole-city views from z9-z12 tiles, drops native ground wedges and clamping,
  keeps frame time with ALPR on within a few percent of ALPR off, seats nearby
  badges on the rendered surface and says when no loaded camera is on screen.

- CCTV cameras whose bearing is a guess now say so. Packs mark bearings derived
  from a hash of the camera id as `headingConfidence: 'low'`, but nothing read the
  flag, so roughly 70% of a default catalog rendered like surveyed facings. The HUD
  now reads `HDG n° (ESTIMATED)` and the coverage wireframe draws dashed; manual
  calibrations and curated poses are never marked estimated (bassem chagra, #643).

- Report which upstream declined a Street Traffic road load. The layer row now
  reads `Overpass rate-limited`, `Overpass timed out`, or
  `Overpass refused the road query (HTTP 406)` instead of a general
  "Road data temporarily unavailable", so a reader is not sent to check a
  TomTom key when the public OpenStreetMap mirrors are the side that failed.
  The proxy's own 502 (every mirror unreachable) and 503 (local limiter busy)
  read `Overpass mirrors unreachable` and `Overpass temporarily unavailable`.
  Failures the layer cannot classify keep the general line (daikaginza, #665).

- Bound the client terrain-height cache at 20 000 entries with least-recently-used eviction, so a long session no longer retains every coordinate it ever resolved. Consumer reads promote their entry and a batch still reports every point it resolved (Pedro Lobato, #594).

- Release CCTV media streams whose upstream falls silent after answering. The
  15-second media deadline covered only the wait for response headers, so a
  camera that replied and then stopped sending held both the proxy connection
  and its upstream socket open for as long as the camera host allowed; the
  declared `Content-Length` ceiling was the only body bound, and a chunked or
  length-less body had none. A 30-second idle deadline now bounds the gap
  between upstream chunks and releases a body that has gone silent. It is
  rescheduled while the response is still waiting to drain, so a viewer on a
  slow link is not mistaken for a dead camera; live feeds are unaffected
  (Ethan Stoner, #688).

- Aircraft track backfill (`/api/opensky-track`, `/api/adsblol/trace`) now
  answers 502 when the upstream body exceeds the 5 MB cap, instead of a 200
  whose error body the client read as an empty track. The failure is cached
  like other upstream errors, so retries inside the 60 s window do not spend
  OpenSky credits (Raushankumar0720, #720, #722).

- Saving a key from Provider Settings works again on Macs where Nix or
  Homebrew coreutils sit ahead of `/bin` on `PATH`. The credential hardener
  now spawns Apple's `/bin/chmod -N` by absolute path; GNU `chmod` has no `-N`,
  so the ACL strip failed closed and every save was refused (Arthur Bogaart, #694).

- Render on iPad and iPhone instead of stopping with "An error occurred while
  rendering." Cesium's per-vertex model atmosphere binds shader `out`
  parameters directly to varyings, which Apple's Metal/ANGLE backend cannot
  link, so the program failed and the render loop was torn down. The stage is
  now kept out of the pipeline on affected devices by clearing
  `scene.fog.renderable`, which leaves `fog.enabled` — and the fog density that
  drives 3D Tiles refinement — untouched. Detection is a WebGL2 link probe of
  the same pattern, so a future driver fix restores the effect with no code
  change, with iOS/iPadOS detection as a backstop. Sky atmosphere and the
  ground-atmosphere fragment path route through locals and are unaffected;
  affected devices lose distance fog on 3D tiles and on the globe basemaps.
  `src/app/atmosphereCompat.test.mjs` pins the probe, the platform matrix and
  the `renderable`-not-`enabled` choice (KnottyDyes, #705).

- Make share-link layer tokens durable allocations instead of ad hoc picks.
  Existing one-character mappings are pinned permanently, while new layers use
  the next free single-character digit, then two-character base-36 tokens.
  Authors record each token in the permanent JSON ledger after running
  `npm run layer-token:next -- <layer-id>` on a rebased branch.
  `npm run layer-token:check -- --base-ref origin/main` guards published
  assignments and allocation order in
  pull-request CI. Existing v2 links keep their exact meaning.
  Malformed enabled-layer lists now reject the whole layer payload instead of
  restoring a partial list. A QA-only browser fixture exercises the future
  two-character path after a fixture-only exhausted-digit scenario, without
  reserving `00` in production.

- Region scopes in voice analyst queries ("in the Gulf of Mexico", "over
  the Alps") work again in the dev server: the bundled Natural Earth and
  neighborhood packs are fetched as JSON in the browser
  (`src/data/bundledJson.js`). When a region is not in the bundled packs, the
  geocode and admin-boundary fallback answers `region-timeout` after 3 s
  instead of holding the reply.

- Transit and Directions rows repaint as soon as their data lands again:
  `refreshLayerStats()` now lives on the layer lifecycle, not only on the
  compatibility facade. `scripts/qa-radio.mjs` uses it instead of a private
  panel method.
- On phones the title bar sits 16 px from the top so both Radio broadcast
  waves stay on-screen.
- Keep Cyber right-rail panels mutually exclusive and Display, CCTV and Context
  headers and frames fixed during content scrolling. Restore Radio's nested Context placement and compact
  player. Add Cyber Sonar voice controls with settings and effect-state readback.
  Keep keyboard-focus outlines visible inside Cyber's clipped map and cockpit
  expand/collapse buttons, with a matching red hover border.

- Add the opt-in Cyber HUD layout with coordinated map and cockpit panel
  styling. Display exposes Sonar on/off, rings, range, power, opacity and sector.
  Native point, billboard and label highlighting uses GPU draw commands; there
  is no scene-dimming effect selector. Unsupported shaders retain native contact
  rendering, and leaving Cyber restores the standard shell and contact treatment.

- Add a **Recent Imagery** data layer (NASA GIBS · HLS + VIIRS, keyless).
  Select a box (drag, the current view, or around a pin; up to 1,000 km a
  side) and the right-rail panel lists the last 30 days of Sentinel-2 /
  Landsat (30 m) and, when switched on, VIIRS daily overview imagery over it,
  with thumbnails and scene cloud. Three modes: IMAGE shows one day, VS
  BASEMAP swipes it against the map, A / B swipes two days; a SHOW or A / B
  chip on each day card pins it, arrow keys preview the focused day while a
  slot is empty, and no control moves when anything changes. While imagery is
  shown on Google 3D the map switches to Esri and comes back when it is
  cleared. Either image exports as a PNG; box, pins, mode and split travel in
  share links; the NASA acknowledgement is in the credits and
  `DATA_SOURCES.md`. The swipe is now shared with the Nepal scene
  (`src/ui/imagerySplit.js`, `src/maps/imageryComparison.js`), and
  `MapSourceController.subscribe()` reports every settled map switch.

### Local receiver feeds

- The Local ADS-B layer also reads local 1090 MHz and 978 MHz UAT decoder
  feeds: the `aircraft.json` that dump1090-fa, readsb, tar1090 or skyaware978
  serves. Configure them server-side with `LOCAL_RECEIVER_FEEDS`
  (`band=url`, comma-separated); there is no feed editing in the browser.
  Hosts must be loopback, RFC1918, `localhost` or `*.local`, the scheme http or
  https and the path must end in `aircraft.json`; any other entry is logged at
  startup, reported `invalid` and never fetched.
- Add `GET /api/local-receivers/aircraft`. It reads every configured feed in
  parallel (2 s timeout, redirects refused, 2 MB body cap, about 1 s of shared
  cache) and reports each feed `live`, `stale` (its own `now` is over 10 s old),
  `unreachable` or `invalid`. Unconfigured, it answers
  `{ configured: false }` and fetches nothing. Upstream error text is never
  returned.
- The layer merges browser-SDR and feed aircraft by ICAO, keeping the newest
  position, polls the route every second only while it is enabled, and remembers
  which bands and sources heard each aircraft in the last 60 s. The click card
  names them (for example "Heard by your receiver · 978 MHz UAT · decoder
  feed"); aircraft heard only on 978 MHz carry a thin ring. The row status
  covers both inputs ("2 feeds live · 14 heard", "feed 978 unreachable"), and
  the Local RTL-SDR card shows a read-only decoder-feed line.
- While any input is producing aircraft (the browser receiver streaming, or a
  feed live), the Local ADS-B row stays ON and lists feeds that are not live as
  a trailing note ("3 heard · USB 5.8 msg/s · feed 1090 stale") instead of
  showing DEGRADED.
- Records carry `band` (`1090`/`978`) and `source` (`webusb`/`feed`).
- See `docs/LOCAL-RECEIVERS.md`.

### Local RTL-SDR and Local ADS-B

- Add a Local RTL-SDR card to the Radio panel. It connects a USB RTL-SDR in
  desktop Chrome or Edge through WebUSB and receives broadcast FM (tune, seek,
  volume) or 1090 MHz ADS-B. Local FM and internet-radio playback never play
  together: starting one stops the other.
- Add a gain control: AUTO or a manual R820T step, remembered per mode. ADS-B
  defaults to 28.0 dB (the earlier 20.7 dB gave about 1 msg/s against about 9
  at 28.0 dB on the same antenna; a stored choice still wins), FM to AUTO;
  changes apply without reconnecting. In
  ADS-B mode the card shows CRC-valid messages per second, aircraft heard,
  aircraft positioned and the IQ level.
- Prefer the ADS-B/1090 MHz channel of a dual-channel receiver, remember an
  explicitly chosen device per mode, and add CHANGE DEVICE to reopen the
  WebUSB picker.
- Add the Local ADS-B layer (`local-adsb`, off by default, not part of share
  links). Aircraft heard by the receiver draw in magenta beside public Flights;
  a marker drops when its position is 60 s old and the aircraft is forgotten
  after 60 s without a message. Clicking one opens a card; markers are not
  camera-followed. Voice `set_layer_visibility` accepts `local-adsb`.
- Normalize local ADS-B into one record shape, with a pure adapter for
  dump1090/readsb `aircraft.json` documents.
- Add `@jtarrio/webrtlsdr` and `@jtarrio/signals` (Apache-2.0); see
  `THIRD_PARTY_NOTICES.md`.

### Weather review

- On 3D Tiles, draw a 4096×2048 detail window around the view on each
  observed-weather shell except global infrared, sampled by the shell's own
  surface. It follows the view on camera move end, keeps its place while the
  view stays near its centre, and hides until its image is ready after a move;
  an older frame's detail stays over at most one newer frame. The image proxy
  accepts a 2:1 `bbox` inside the product bounds, rounded to 0.25°.
  Lightning's whole-extent image is now 4096×2048; each shell caches up to
  128 MiB of decoded images.

- On 3D Tiles, show observed weather and the wind color field as raised,
  translucent shells (5.0–6.6 km, lightning highest) with one full-extent image
  per frame instead of draping onto tiles; they show at any camera height.
  Globe hosts are unchanged. The weather image proxy serves every product
  (radar and regional infrared up to 4096×2048, lightning and global infrared
  up to 2048×1024) with a size parameter and a 16 MiB cap. Accept bounded tile
  sizes in the proxy with separate immutable cache entries.

- Cache exact-time weather images and tiles for 24 hours. Retain up to 6 decoded
  global mosaics per renderer and warm the next observation during playback;
  tile prefetch is bounded to eight requests and cancels when suspended.

- Move weather times, coverage, legends and cyclone advisory details into keyed
  right-rail cards; left rows keep status and configuration. Use one native
  observed-history timeline with local preview and coalesced drag commits.
- Add reusable rail card and timeline components. Keep panel collapse, count,
  hidden-empty behavior and first-appearance expansion.
- Show wind unit controls beside speed legends and inside inspection readings;
  changing units preserves the sampled location and open reading.
- Name satellite imagery Satellite clouds, with Clouds only / Full image modes
  and explicit regional coverage. Existing share parameters are unchanged.

- Share one observed history clock across radar, infrared and lightning. Step
  through their union timeline with bounded nearest-at-or-before selection;
  hide products without an eligible frame. Latest uses each product's newest
  observation; playback waits for all frame loads to settle before advancing.
- Label wind as a forecast that does not follow observed history. Keep history
  transient and product readouts synchronized.

- Keep Google 3D Tiles drawing while draped weather imagery loads and retain the
  old observation until the replacement has rendered.
- Decode one bounded global infrared mosaic per frame on both map hosts, then
  crop local tiles to avoid request-dependent brightness seams.
- Add Clouds only / Full image controls and share-link state. Filtered mode uses
  a soft linear-brightness alpha ramp from 0.40 to 0.70 around the old 0.55 cut.

- Dock the weather summary in the right rail with standard panel collapse and drag chrome.

- Filter infrared brightness so cold cloud tops stand out; this is a display
  filter, not a cloud mask.
- Retry throttled weather tiles up to three times per tile.

- Cull regional wind batches per frame, fade curves below 60 km, and stop idle
  rendering when no curve is visible.
- Fade the wind color field below ~1,200 km camera height and hide it at 200 km.
  On 3D Tiles, update alpha in 0.1 steps only at camera move end or installation;
  globe imagery keeps its smooth per-frame fade.

- Hide cyclone markers, labels, tracks and cones beyond the horizon on every map source.
- Reserve stable weather status space and coalesce panel refreshes per frame.

- Add keyless NOAA/NHC cyclone advisory positions, coherent forecast tracks and
  uncertainty cones, plus NOAA's observed 15-minute lightning density imagery.
  Preserve source clocks, basin coverage and explicit pending/stale states.
- Make wind default to trails, preserve earlier share-link appearance, retain
  geometry across scalar changes, and show a compact weather summary with a
  location marker and selected-field emphasis for forecast inspection.

- Add keyless NOAA observed rain radar and infrared satellite layers to Weather,
  with explicit coverage/freshness, recent observation playback and native Cesium tiles.
- Increase desktop wind density to 7,200 paths and improve temperature contrast
  while retaining the 1,200-path narrow-screen budget and unchanged forecast values.

- Expand Wind into a surface-weather prototype: globe-draped speed shading,
  optional same-run 2 m temperature and mean sea-level pressure, GFS/ECMWF model
  selection, a numeric legend, wind units, Pause, and a dismissible map-center
  reading. Keep wind visible when an optional field is unavailable; respect
  reduced motion and stop animation while hidden or disabled. Bake bounded
  forecast-following curves once per field and animate their phase on the GPU,
  with a canvas fallback and globe view lighting owned only while Wind is enabled.
  Display lift does not
  change the 10 m forecast level; this adds no cloud volume, radar or forecast-time
  playback. Native hardware GPU behavior remains unverified.

Add feed provenance to analyst/view answers and HUD context while retaining existing response fields and runner ownership (Matt Van Horn, #347).

Analyst records for loaded satellites, datacenters and dams, with explicit bounded count/rank coverage (Matt Van Horn, #351).

- New Fire Perimeters layer (Events group): live NIFC WFIGS interagency
  wildfire incident perimeters as ground-clamped polygons with a
  containment-colored fire line, refreshed every 5 minutes from the public
  keyless feature service with truncation paging. Clicking a perimeter shows
  an incident card (acreage, containment, cause, behavior, personnel, county,
  cost, complex membership) and, when the incident has a state- and
  recency-verified InciWeb page, a click-through link to it. Recency uses
  incident page origin and update times because the publication API was retired.
  The layer is reachable from the panel, voice control, share links (token `2`), and the
  analyst query engine. WFIGS and InciWeb requests use a capped, cached
  same-origin proxy with timeouts and a per-client limit. Unchanged refreshes
  retain geometry; incident-link checks abort on disable or selection change,
  and the row includes a containment legend.

- Remove the spurious scrollbars that appeared on both panel stacks at narrow
  widths (720px and below) as soon as a panel was expanded. The stacks scroll
  vertically there, and each panel's decorative glow, absolutely positioned
  with a negative inset, became 18–20px of scrollable overflow on both axes: a
  horizontal scrollbar band under the expanded CCTV, Context, Data Layers or
  Scenes panel plus a vertical scrollbar that scrolled nothing but glow. The
  narrow-screen rules now pin the glow to its panel box; the stacks still
  scroll for genuinely tall content such as an expanded DISPLAY panel, and the
  Context radio popover is not clipped. `src/ui/panelRails.test.mjs` pins the
  rule against every 720px media block.

- Enable responsive trackpad pinch zoom on the globe. Browser pixel-mode
  `Ctrl+wheel` pinch gestures now reach Cesium with bounded amplification,
  while ordinary wheel, line-mode and touch-pinch inputs retain their existing
  behavior; the listener is removed with the application scene.

- Report AIS speed and course that carry the standard "not available" code as
  unknown instead of 102.3 knots and 360 degrees. Genuine readings, including a
  stopped vessel's zero and the highest encodable values, are unchanged.

- Render native `<select>` option lists in the dark UI palette. The closed
  controls were already skinned, but the browser-painted popups fell back to the
  platform light palette, leaving near-white option text on a white surface in
  the HUD layout, Scenes, CCTV camera, Radio filter and Draw colour menus.

- Credit adsbdb, which supplies the aircraft type, model name and registration
  on enriched flights and the airline and origin/destination pair behind the
  tracked contact's route strip. `DATA_SOURCES.md` now records adsbdb's
  published credits and route-data restriction, along with the request bounds
  and gitignored 24-hour local cache. A matching `DATA_CREDITS` entry surfaces
  the credit in the in-app Data attribution popover, and a test protects it
  against accidental removal.

- Size the TomTom daily tile budget to the provider's real free allowance.
  `TOMTOM_DAILY_TILE_BUDGET` defaulted to 40,000/day against an allowance
  granted monthly (200,000 tile requests/month), exhausting a month in five
  days and leaving the traffic layer dead for the rest of the period. The
  default is now 6,000/day (186,000 over a 31-day month). Corrects the stale
  "~50k/day" free-tier figure in the proxy, `.env.example` and
  `DATA_SOURCES.md`. Still an application-side ceiling, not a billing cap.

- Distinguish PARTIAL vessel snapshots from STALE data in the layer panel, with
  accepted-record counts and unchanged retention, freshness and outage safeguards.

- Keep Nepal provider media inside the Pinokio compatibility boundary: use
  source-linked fallback cards instead of automatic embeds or hidden preloads
  that launch an external browser. Ordinary browsers retain embedded playback.
  Source-only timed shots use their authored card dwell and continue normally.
  Media autoplay now requires a live Play Scene or Play Shot action; passive
  loading, saved state and seeking do not grant playback authority.

- Add Director import previews, validated scene/shot detail drafts and selected-scene
  JSON or asset-bundle sharing. Preserve attribution; verify bounded bundle bytes
  before admission and release staged work on cancellation or teardown.

- Director scene documents now support bounded data-pack manifests, per-shot
  selection and registered GeoJSON/PNG/media loaders with explicit placement,
  visible attribution and cancellation/disposal on Stop or replacement.

- Director version 4 adds named camera anchors and explicit pose-to-pose moves
  with shared playback/seek interpolation, easing and holds. Navigation and
  manual input cancel authored motion; older scene files retain existing flights.

- Director validates bounded version-3 scene files before replacing a project,
  preserves unreadable browser saves, migrates legacy bloom once and preserves
  zero-pitch/low-altitude camera and scope/detection edits. Project normalization has a separate owner.

- Separate Director timing, seek calculations, playback clocks and registered
  scene-pack presentation rules. Preserve authored content and controls; Stop
  releases pending hold timers and stale ticks cannot affect replacement playback.

- Keep parked transit vehicles aligned to their world course during camera orbits, fall back to reported bearing, and keep vehicles with no course consistently screen-up.

- Separate Realtime connection, response/tool, Radio, input/audio, cost, viewport
  and diagnostic ownership while preserving voice controls and protocol behavior.
  Revoke stale connection offers/capture callbacks and release failed or stopped audio
  meters. Discard late action continuations after Stop or restart; add recorded
  push-to-talk acceptance alongside click-start voice.

- Separate application-shell responsibilities and state ownership while preserving
  the layer, scene and voice API. Revoke pending globe-reset callbacks on disposal
  and detach old Directions services when replacing a data manager.
- Transit: keep the normal vehicle silhouettes under NVG, thermal and noir (opaque white, CRT sizing, a 2 px dark halo) instead of solid bodies; drape the selected vehicle's trail onto Google 3D tiles and terrain so retained history is actually visible, with the head clipped to the sprite and markers recovering as soon as the camera arrives; place Transit in the Movement panel between Street Traffic and Bike Share.

- Extract a portable Director shot runner and connect existing scene playback to
  it. Preserve authored content, project files, camera/layer behavior and source
  attribution; document the planned timeline, scene-file and data-pack boundaries.

- Separate map-feature acquisition from annotation/search selection. Move road and mapped-installation decoding into source adapters while preserving geometry policy, cancellation, retry outcomes and compatibility exports.

- Cancel hidden Nepal provider preloads on Stop, event disable and replacement, and respect drawing-tool pointer ownership for fallback evidence cards. Preserve @manjunath22466’s Nepal scene contribution and source attribution.

- Cancel the Nepal Upper Valley locator's pending approach and orbit on scene Stop, replacement, seek, and teardown; late camera callbacks cannot take over a newer shot.

- Keep completed flood history visible when later Nepal media-only shots arrive and reveal their source cards.
- Reconcile an already-playing Nepal video when the YouTube API attaches, so missed playback notifications cannot truncate the seven-second clip or replay an already-ended clip.

- Clamp the Nepal flood trail and surge marker to the active terrain or photoreal surface so refined 3D tiles cannot bury the path.

- Preserve Nepal shot camera and map ownership through the public layer lifecycle; passive restoration does not start standalone playback.

- Separate transit snapshot/history acquisition from the layer and expose its bounded request service independently of Vite. Preserve feed selection, playback, cache policy and compatibility exports.

- Widen opaque sensor halos to 3 display pixels with a 30 px fleet core while retaining at least 60% opaque core coverage, adding contrast margin through thermal blur and bloom on bright roofs.

- Exclude Noir's intentionally vignetted outer field from transit core measurements and add separate Boston live oblique selection/readability coverage.

- Judge NVG transit readability by phosphor peak and halo contrast, use opaque black sensor halos, reject overlapping pixel samples, and report each selected-trail acceptance condition. Simplify transit source credits and ground-placement wording.

- Reserve numeric playback scratch before sampling, including resolved transit surface heights, and reuse the same output and segment objects on every frame.

- Keep moving and stationary transit above CCTV/Bikeshare consistently, and share camera sensitivity across the actual Traffic, Bikeshare and Transit lifecycles.

- Reject isolated transit history outliers without changing the active playback bracket; rejected live reports retain the last accepted route, mode and detection text.

- Isolate optional scene-card presentation callbacks from the shared overlay projection path, preserving ordinary-layer allocation budgets and recovering from failed animation callbacks.

- Rename scene shots inline with a double-click; Enter or focus loss saves, and Escape cancels.
- Stop scene playback and delayed media when its event layer is explicitly closed; reject stale seek and replay completions. Ship only the Nepal incident default, without a separate reconstruction recipe.

- Keep Nepal flood and locator components available through Scenes without separate entries in Data Layers.

- Start the shared Nepal flood route at the Debris-Dammed Lake river reach, removing the earlier upstream section from overview paths.

- Remove the redundant WITNESS panel shortcut; retain per-shot source media and Open Original links.

- Follow the Mailung Bazzar, Dandaguan video's source clock through 0:07 and advance after its brief fade-out, including older saved scenes. Bound delayed or blocked playback and cancel late provider callbacks on Stop or replacement.

- Keep the completed flood trail visible during the Debris-Dammed Lake to Second landslide camera handoff, without revealing the next reach early.

- Preserve loaded base imagery when successive scene shots use the same provider, avoiding a bare-globe flash at shot handoffs.

- Add the Nepal Flood Incident scene with geographic labels, synchronized event controls, linked witness sources, and Vantor comparison imagery over Esri. Nepal uses Google 3D when available and falls back to Esri with keyless terrain without rewriting saved shots. Bundled event imagery and derived data retain their separate non-commercial terms.

- Add an optional Nominatim geocoding adapter with configurable search/reverse endpoints, cancellation, bounded responses and retryable upstream errors. Extract portable response-reading and Overpass lexical helpers while retaining existing server exports.

- Expose reference feed factories independently of standalone catalog construction; preserve source choices and asset attribution.

- Add source-only layer exports and enforce source, browser, standalone and voice import directions. Move plain record/feed helpers and settings filesystem hardening to their owners while preserving compatibility and behavior.

- Separate voice session lifetime and common controls from the default Realtime protocol adapter.
- Add live public transit: vehicles from seven open GTFS-Realtime feeds played back a lag behind real time at their reported speed, a selected-vehicle trail with bounded MBTA history caching, mode-coloured detection brackets in every preset, and sprites that stay readable in night-vision and thermal views.
- Separate canonical voice action arguments from descriptive wording, preserving the existing Realtime tool inventory.

- Expose portable radio, camera-type and regional source helpers; keep HTTP transport separate from record normalization.

- The Realtime debug-log endpoint is bounded on every axis it was not: an always-on per-client rate limit, asynchronous appends through a serialized queue instead of a synchronous write on the request path, and rotation of the log file at 32 MB keeping one prior generation. The 8 MB cap applied to a single request body and never to the file those requests accumulated into, so any local page could grow it for as long as the dev server ran. A malformed record and a failed write are now told apart, 400 from 500, and neither answer carries the error text.

- Three proxy paths no longer relay upstream or JS error text to the client. The HUD summary passed OpenAI's own `error.message` through whenever upstream was not ok, carrying request ids and quota wording; the Realtime token route passed through non-success response bodies and echoed JS errors, which can expose upstream details; and a failed CCTV media fetch stored the raw errno as the camera's health message, which reaches the screen through `GET /api/cctv/health` rather than through the sanitized response beside it. Logs now name the failure and the upstream status without the text.

- Separate vessel records and feed acquisition from rendering while preserving selection, partial-feed retention, sea-surface placement and request cancellation.

- Separate military-flight records and acquisition from rendering while preserving ground-model ownership, source units and follow behavior.

- Separate civil-flight acquisition and record reconciliation from Cesium resource updates, preserving source timing, ground placement and tracking behavior.

- Separate navigation, share restoration, visual settings and panel state into focused UI owners with explicit dependencies and terminal cleanup.

- Separate layer lifecycle transactions from panel construction and render/detection reactions; retain existing transition and refresh behavior.

- Let CLI tools, development launchers and the setup doctor use an explicit project directory while retaining their existing default paths.

- Split application scene, controls, catalog, tools and HTML into reusable components; configure application request services and sources without changing global fetch. Preserve standalone markup and voice behavior. Explicit annotation navigation may resolve a distant named target.

### Satellite pass prediction

- Bisect pass rise/set to ~0.2 s and fit peak elevation with a parabola.
- Mark passes visible from Earth-shadow and civil-twilight checks.
- Add `getNextSatellitePass(noradId, options)` for any loaded catalog satellite.
- `next_iss_pass` retains the next geometric pass and adds visibility metadata. `next_satellite_pass` adds bounded loaded-catalog name/NORAD lookup and optional visible-only filtering (Rehaan Delmotra, #451; maintainer adaptation).

### Voice component boundaries

- Separate voice controls, Realtime connection requests and the action runner.
- Allow compatible endpoints and server-selected models through construction options.
- Cancel pending token/SDP requests on Stop or teardown and reject expired secrets.

### Configurable geospatial services

- Compose geocoding, place context and routes through independent providers.
- Allow compatible endpoint configuration without changing voice tools or annotation behavior.
- Isolate configured source caches and reject results after cancellation.

### ALPR camera locations

- Port Manjunath's (@manjunath22466) cyan camera badges, coral selection brackets,
  gradient direction wedges and animated tactical labels into the reusable ALPR
  layer. Keep bounded source loading, stable entities, selection and SHOW NEAREST.
- Align the ALPR layer-row header with other layers, keeping the toggle beside
  the name instead of wrapping it onto its own line.

- Label the loaded camera count as nearby, show a purple-dot legend, and add
  SHOW NEAREST to frame and select a loaded camera when none are on screen,
  using the available 3D-tile or globe terrain height.

- Keep nearby camera markers and selection stable during rotation, use bounded
  ground-centered coverage instead of the horizon rectangle, and reuse in-flight queries.

- Add optional, source-labeled OpenStreetMap ALPR camera locations, bounded city queries,
  cached-response and coverage notices, selection cards, share links, and voice toggles.
- Separate the request adapter, camera model, presentation, and instance lifecycle.
  Source cancellation also guards late response bodies and rejects invalid query bounds.

### Release disabled infrastructure rendering

- Remove built Data Center, Dam and Submarine Cable entities when their layers
  are disabled, avoiding retained visualizer work and entity memory.
- Keep parsed datasets cached for re-enable; rebuild entities without refetching.

### Camera layer components

- Separate camera source requests, placement, frames, projection, cards and calibration.
- Own visibility listeners and pending initialization within each layer lifetime.
- Preserve existing camera catalogs, URL families, geometry and playback behavior.

### Traffic and bikeshare components

- Separate traffic loading, animation, styling and lifecycle into factory-owned components.
- Give each flow source its own bounded decode cache and cancellation checks.
- Separate bikeshare registry, station requests, rendering, selection and proximity handling.

### Installation and context components

- Separate mapped-site requests, records, placement, selection and viewport lifecycle.
- Separate proximity queries, subject tracking, navigation/history, panel and direction rendering.
- Retain source and ground-floor ownership in standalone composition; reject malformed
  installation snapshots and ignore failures from cancelled requests.

### Satellite and mission layer components

- Separate catalog loading, orbit calculations, display, tracking and interaction
  into instance-owned satellite components.
- Separate mission ingestion, paths, placement, cards, roster, replay and camera
  operations, retaining existing layer controls and satellite coordination.
- Cancel late mission source work and reject malformed launch snapshots.

### Fire layer components

- Split fire source loading, state, rendering, cards, selection and viewport work
  into reusable components with application-owned scene services.
- Cancel late refreshes, retain good data after malformed responses, and preserve
  selection identity without repeating a user-selection notification on refresh.

### Earthquake components

- Separate earthquake snapshot loading, record validation, and display ownership.
- Cancel pending earthquake refreshes on disable or destruction, retaining the
  last good snapshot after malformed or failed refreshes.

### September 8, 2026

Earthquake refreshes validate the complete feed and construct replacement entities before clearing the previous snapshot. Malformed rows and duplicate rendered IDs retain the last good entities, overlays, count and timestamp and report a malformed response; unknown magnitude is excluded from M2.5+ rendering.

Non-object or array-valued properties reject the response instead of being treated as an unknown magnitude.

Launch payloads with missing records now say PAYLOAD DATA UNAVAILABLE. Missing names use Unnamed payload; absent or invalid mass stays unknown instead of appearing as 0 KG.

This changelog records public product changes. For the authoritative description
of current runtime behavior, see [`docs/CURRENT-STATE.md`](docs/CURRENT-STATE.md).

### Other changes

- Add ECMWF IFS model selection to Wind (#464, thanks @beneduzi), with model-scoped forecast-step caches, cancellation of replaced requests, and separate issue/valid timestamps.

- Add bounded Director feature actions with accessible controls, explicit camera/layer admission and cancellation; restore pack geometry on same-shot seek. Preserve existing scenes and content attribution.

- Give application request services, terrain/floor caches and annotation lookup state explicit owners and cancellation; share them across controls, layers and voice.

- Construct application layers from explicit sources, with standalone provider selection and catalog-owned aircraft classification; controls and voice queries use those instances.

- Let application data and controls receive the same explicit layer catalog; keep standalone defaults and registration-before-restoration ordering.

- Expose existing FIRMS CSV parsing and UTC time-window helpers through a portable package export, with shared contract fixtures.

- Separate map source factories from switching and resource ownership; retain current source IDs, attribution and fallbacks.

- Separate radio directory loading, station selection, globe presentation and playback into composed components with an explicit metadata source.

- Separate submarine cable sources and rendering components, and export bundled geography lookup modules.

#### Added

- DISPLAY ▸ Draw: draw on the world by hand. Pick Area, Line or Pin, click the
  vertices, double-click or press Enter to finish, label and colour it; Backspace
  undoes a vertex, Esc cancels the shape and a second Esc leaves draw mode, and
  Clear wipes the board. Drawn shapes go through the same annotation engine as
  spoken ones, so they render with the whiteboard look, persist, de-dup and clear
  together. While you are drawing, the draw tool owns the pointer and no layer
  selects what you click through (#235 — thanks @cora-fresh-labs).

#### Fixed

- Keep traffic-road bounds crossing the antimeridian monotonic and inside the
  longitude range accepted by the Overpass request path, preserving the small
  wrapped span instead of producing an inverted or rejected box (#392 — thanks
  @Ashfaqbs).
- Make `npm run doctor` report keyless anonymous OpenSky access for explicit
  `OPENSKY_AUTH_MODE=anon` and OAuth mode without a client pair, retain the
  existing OAuth-pair capability wording, and identify selected Basic or auto
  modes without guessing their eventual credential choice. OpenSky proxy
  authentication is unchanged.
- Bikeshare stations load again. The extracted station source addressed the
  proxy as `/api/gbfs?url=`, but the proxy reads its upstream target from the
  path, so every request answered 400 and the layer reported a fetch error for
  every city (#441 — thanks @MiguelGFerreira).
- Overpass requests now carry a User-Agent that names the application, its
  version and the project address, which is what the OpenStreetMap API usage
  policy asks for; the previous string identified neither. A mirror may refuse
  a client it cannot identify, and a refused mirror is one the fan-out has to
  skip, so this affects every Overpass-backed layer: Mapped Installations,
  traffic roads and annotation geometry. Mirror rotation, cooldown and cache
  admission are unchanged (#420 — thanks @GladiatorrX9).
- Place search has a last resort. With no Google Maps key, and when Photon does
  not answer, a named-place search now falls back to OpenStreetMap's Nominatim
  through `/api/geocode`, so search and voice fly-to still work on a keyless
  globe. The route keeps to the service's usage policy: an identifying
  User-Agent and Referer, at most one request per second, answers cached, one
  upstream call shared between identical searches in flight, a bounded queue so
  a burst is refused rather than held, and a queued search dropped once its
  caller has given up (#350 — thanks @sendmebits).

- Regional upstream reads now hold their deadline through the response body. The
  abort timer was cleared as soon as the headers arrived, so an upstream that
  answered and then stalled mid-body had no deadline at all. Redirect policy is
  now stated per call rather than inherited, and the fixed Nominatim endpoints
  refuse to be redirected.

- The location search box answers two kinds of query without a network request
  or an API key. A decimal-degree coordinate — `43.1731, -79.0384`, or either
  order when N/S/E/W say which is which — flies straight there; a bundled city
  or landmark name typed exactly (`paris`, `sf`, `Golden Gate Bridge`) flies to
  the bundled place. Anything else, including anything malformed, goes to the
  existing geocoders unchanged. Degrees/minutes/seconds and grid references are
  not parsed and fall through the same way (#388 — thanks @KuraPiee).
- A data-layer control a provider key is holding back now names that key. With
  no FIRMS key the fire layer's control read KEY REQUIRED without saying which
  key or where to put it; it now reads "Needs FIRMS_MAP_KEY — add it in Provider
  Settings", on the control and in its accessible name. A layer that needs no
  key, or already holds one, carries no such text, and an unrecognised key name
  produces none rather than a guess (#296 — thanks @Matthew-Selvam).

- Draped annotation geometry — area fills and outlines, routes and arrows —
  classifies onto terrain as well as 3D tiles. On a keyless boot, where Cesium's
  own globe carries the imagery, marks previously rendered their labels and no
  geometry at all. This affected spoken annotations as much as hand-drawn ones.

- A finished drawn area closes its ring, so its outline no longer misses the
  edge back to the first vertex.

- Areas measured and anchored across the antimeridian use unwrapped longitudes:
  a shape straddling 180° reported an area thousands of times too large and
  placed its label on the opposite side of the world.

- Traffic now retries a failed destination after city navigation without a layer
  toggle. Camera departure cancels pending work, arrival checks the final view,
  and superseded requests cannot keep a newer view loading.

#### Added

- Add MODIS NRT (Terra+Aqua, ~1 km) active fires to the FIRMS layer, sharing the
  existing `FIRMS_MAP_KEY` and 30-minute cache.
- Two map-orientation controls sit beside Share in the top-center globe
  actions. Tilt Map swings between a straight-down map and a 35-degree oblique
  around the point under the centre of the view, keeping that point and the
  distance to it. North Up rotates around the same point until north is at the
  top, keeping the pitch, and its needle shows the current bearing. Both decline
  without moving the camera when nothing is under the centre of the view, and
  both follow Reset Globe out of Clean UI, recording, Scene playback and Cockpit
  (#442 — thanks @yashveeeeeeer).
- The location search box answers two kinds of query without a network request
  or an API key. A decimal-degree coordinate — `43.1731, -79.0384`, or either
  order when N/S/E/W say which is which — flies straight there; a bundled city
  or landmark name typed exactly (`paris`, `sf`, `Golden Gate Bridge`) flies to
  the bundled place. Anything else, including anything malformed, goes to the
  existing geocoders unchanged. Degrees/minutes/seconds and grid references are
  not parsed and fall through the same way (#388 — thanks @KuraPiee).

- Add Open Calgary traffic cameras as a keyless CCTV source pack (thanks
  @rileygramlich): the public City of Calgary catalog, frames pinned to the
  city's own host and upgraded to HTTPS, with the Open Government Licence –
  City of Calgary attribution. The dataset publishes no camera facing — its
  quadrant field and the quadrant suffix on each camera name are Calgary's
  address grid — so headings use the shared id-hash fallback at low confidence
  and are corrected with the calibration gizmo. `CCTV_CALGARY_MAX_SOURCES` sets
  the cap and `CCTV_CALGARY_ENABLED=0` turns the pack off.
- **Transit layer** — keyless buses, trams, subways, trains and ferries in
  Boston, Austin, Minneapolis–St Paul, Helsinki, the Netherlands, Norway and
  South East Queensland. Vehicles use delayed timestamp playback and explicit
  waiting states. Selection shows available recent history, mode-coloured cards
  and clear report ages; MBTA history can survive a browser reload while the
  proxy remains running. Heights are aligned to work with Google 3D tiles.
  Subways are projected to street level and their cards explain that choice.
  Visible animation, detection membership, history storage and proxy requests
  are bounded. Share links carry Transit as token `j`.

- Add a keyless **Wind** layer from NOAA GFS 10 m wind (#459, thanks @beneduzi). The `/api/wind` proxy
  byte-range fetches only the UGRD/VGRD GRIB2 messages from the public AWS bucket,
  decodes them with ecCodes (WASM), and serves a compact Float32 U/V grid; the
  client renders nullschool-style animated particles in a canvas overlay that
  follows the Cesium camera and skips globe-occluded points. Forecast, not
  observations. Requires Node ≥24 for the WASM decoder.
- Add Ontario 511 as a keyless CCTV source pack, including Kitchener-area
  highway cameras, with server-registered still URLs and attribution.
- CCTV Mesh adds Finland: Fintraffic road weather cameras, keyless, nationwide, 300 by default. Each camera view of a station is placed separately; ambient stills refresh on the source's 10-minute cadence (the active camera keeps the usual 10-second refresh).
- Add DriveBC highway cameras for British Columbia to the CCTV layer: the 250
  nearest Vancouver and Victoria by default, with Open Government Licence –
  British Columbia attribution. `CCTV_DRIVEBC_MAX_SOURCES` sets the cap and
  `CCTV_DRIVEBC_ENABLED=0` turns the pack off.
- Add TxDOT highway cameras for Texas as a keyless CCTV pack: the Austin and
  San Antonio districts by default (`CCTV_TXDOT_DISTRICTS` selects any of the
  25), only cameras reporting Device Online, snapshots decoded from TxDOT's
  JSON-wrapped JPEG for the official origin only.
- Add Estonia CCTV source packs: Tallinn intersection stills (`ristmikud.tallinn.ee`,
  curated catalog) and nationwide Transpordiamet / Tarktee road-weather cameras
  (DATEX2 locations + rotating JPEG URLs), with Tallinn city POIs and attribution.
- Add a Warendorf (Germany) source pack: the Stadt Warendorf Marktplatz webcam, with a
  curated pose.
- Add Live Traffic NSW (Transport for NSW, CC BY 4.0) as a keyless CCTV pack: 217
  Sydney and regional cameras with compass headings and view descriptions.
- CCTV monitor planes no longer clip into the terrain. The plane is lifted
  rigidly by the largest clearance deficit over a 3×3 grid of support points
  against the ground under each (the ground at the mount where nothing finer is
  known), and the client honours pack ranges instead of inflating them to 220 m.
  `src/data/local_data/cctv_ground_heights/` ships precomputed ground heights under
  every camera's mount and plane footprint (3,445 of 3,446 cameras), aligned to work
  with Google Photorealistic 3D Tiles; cameras with shipped heights are placed
  with zero runtime sampling, and the rest resolve the ground under their plane
  from the Re:Earth DEM on activation. The footprint lift is capped at 60 m
  above the mount-based lift so a tower under a far edge cannot launch the plane.

- Press backtick (`) to toggle a rendered-frame-rate readout beneath the logo.
  Typing fields retain the key; monitoring stops when hidden.

- Extract vessel feed, store, rendering, selection, trail and card components with explicit source and scene services.
- Bound contact retention for incomplete vessel observations, preserve source freshness and refresh history references in place.
- Cancel pending vessel history during selection and layer teardown.

- Split military flights into instance-owned state, ingestion, motion, rendering, tracking and query components. Share the existing aircraft calculations and give military classification an explicit source and cleanup lifecycle. Preserve known military identities even when the source has no position for them.

- Split civil flights into instance-owned state, ingestion, motion, rendering, tracking and query components. Cancel enrichment on teardown and resolve model assets through the application.

- Separate aircraft/vessel transport and normalization from layer rendering, preserving observation timestamps, altitude datums and optional history.
- Retain absent aircraft during partially admitted snapshots and bound source error messages.

- Drive share updates, Location feedback and Scene controls through immutable state snapshots and disposable subscriptions.
- Keep stale lookup/load completions from publishing accepted results and retain shot rows during playback progress updates.
- Export the existing Scene director with explicit playback and editing outcomes.

- Separate UI assembly from standalone engine wiring, with dedicated panel layout, position, notice and recording owners.
- Stop pending UI presentation and drag work during disposal; preserve accessible status text when stopping its decoration.
- Organize component styles behind the same ordered stylesheet entry and include 3D model controls in the current-state snapshot.

- Separate Scene controls and text presentation from project/playback operations; revoke replaced row listeners and suppress stale completion feedback.
- Preserve shot-label identity on selection so double-click rename can complete.

- Split Cockpit camera/controller, instruments, briefing, signals and layout into focused modules with explicit application operations.
- Give Display portal moves cancellable focus/scroll restoration and stop Cockpit work before asynchronous UI teardown.

- Separate Context controls, mode transitions and layer restoration; release tab listeners and suppress late panel/search feedback after disposal.

- Separate camera-panel controls, frame loading, calibration editing and status display; cancel stale image and calibration work on camera changes or disposal.

- Restore UI observer, resize-listener and CCTV subscription cleanup after Location extraction.

- Extract Radio controls and tuner presentation with explicit actions and complete listener/subscription cleanup.

- Extract Location controls and cancellable search presentation; preserve navigation handoff and prevent delayed POI expansion after closing the row.

- Separate Layers panel presentation and clear-control bindings from layer lifecycle operations; revoke listeners and subscriptions on replacement or teardown.

- Extract Map Source controls with listener cleanup and protection against obsolete selection feedback.

- Separate visual effects, presets and animation from Display controls, with explicit stage ownership and teardown.

- Extract Display control bindings with synchronous listener cleanup; preserve existing visual actions and native input behavior.

- Extract application shortcuts and shader-parameter controls into reusable UI
  components, preserving inputs and cleaning up listeners on rebuild/disposal.

- Extract adaptive panel rail placement and measurement into reusable UI modules,
  preserving obstacle clearance, responsive allocation, disclosure and scroll behavior.

- Extract shared surface keyboard handling for the welcome launcher and Provider
  Settings, preserving Tab/Escape behavior and releasing the listener on teardown.

#### Added

#### Security

- The CCTV media route no longer forwards a client `Range` header to the upstream
  camera host as it arrived. A single `bytes=` range is canonicalized and
  forwarded, with every accepted form — explicit span, open-ended and suffix —
  bounded to 64 MiB, the ceiling the relay already applies to a response that
  declares its length. A response that declares no length has no ceiling — live
  streamed media, and anything an upstream sends chunked while ignoring the
  `Range` — which is unchanged. Multi-range, malformed, inverted, non-`bytes` and
  unsafe-integer values are dropped and the request proceeds without a `Range`,
  as RFC 7233 §3.1 prescribes; a multi-range value previously invited a
  `multipart/byteranges` answer, whose parts nothing here reads. A value carrying
  CR or LF made the outbound request throw, and the route recorded the thrown
  message — which contains the caller's own string — as that camera's entry in
  the health report. A request the browser has stopped waiting for is now
  released: whether the viewer leaves while the camera is still answering or
  part-way through the picture, the upstream request is cancelled rather than
  left running, and neither case marks the camera degraded. Ordinary seeking is
  unaffected. Contributed by Maher-Reven (#253).
- CI pins `actions/checkout` and `actions/setup-node` to the commits their
  `v4.4.0` tags name, so a repointed tag cannot change what runs in CI. The
  version stays in a trailing comment, and moving to a later release is a
  deliberate edit. Contributed by SurefireStudios (#309).

- Validate configured Google Places coordinates and text queries before rate
  limiting or upstream requests; preserve the keyless capability response.
- Bound CCTV media response headers to 15 seconds and cancel error bodies.
  Cap buffered snapshot downloads at 16 MiB while streaming.

- Cancel the active location lookup when its controls are disposed.

#### Fixed

- `DATA_SOURCES.md` states what the project does with camera frame content: a
  successful upstream response is relayed as the provider served it, nothing in
  the camera pipeline enhances it or recognises what is in it, resampling for
  display is the only change made to the picture, and no frame is written to disk.
  It also names what a viewer sees when an upstream has no frame — including a
  last good picture kept after a failed refresh — and the one feature that sends
  imagery anywhere: the voice assistant's viewport screenshot. Contributed by
  Lob26 (#357).
- Pinokio's Update shows what it is about to install before it installs it: the
  tracking branch, the remote it fetched from, the incoming commits and their
  diffstat. The remote is printed as host and path — a password or token in the
  URL's user field is replaced and any query string dropped, though a secret
  spelled as an ordinary path segment cannot be told from a repository name. It
  fetches once and applies exactly the revision it named, so a commit that lands
  mid-update cannot be installed unannounced. A git read it cannot complete is
  reported as such instead of as "already up to date", and if the revision to
  apply cannot be resolved at all the update stops without installing anything
  and exits unsuccessfully. Contributed by Lob26 (#356).
- On Windows, the credential-file hardening step verifies the file's permissions
  through the system PowerShell. A side-by-side PowerShell 7 install prepends its
  own module directories, which the 5.1 verifier cannot load, so the check failed
  and the credential was refused. The verify script now sets its module path from
  the running interpreter's own home, and the environment it is launched with
  carries that one value and no differently cased alias of it. The tests that
  cover it drive a stubbed process launcher, so what they check is the command
  and environment the code builds; the Windows onboarding CI job now also runs
  this file, where its one Windows-only case exercises the real hardener against
  real native tools. Contributed by michaelhan1208 (#161).
- The panel-recovery instructions in `docs/KNOWN-ISSUES.md`, `docs/CURRENT-STATE.md`
  and `scripts/dev-fresh.sh` describe what the interface does. The rails lay panels
  out themselves and write no stored position, so a CCTV panel that looks missing
  is collapsed or its layer is off; the collapsed-state key is what opens it, and
  the value to store is `'0'`, since removing the key returns the panel to its
  default, which is collapsed. A view opened from a share link is laid out from
  the link and ignores the stored value, so the console workaround is for ordinary
  loads only. A check keeps the documented keys and outcomes in step with the
  code. Contributed by vegettto (#408).

- Extract panel disclosure and hover/focus controls into a reusable module;
  cancel their listeners and pending work during replacement and teardown.

- Reuse cached military aircraft during adsb.lol rate limits and server errors,
  honor bounded retry delays, and preserve cached observation times and stale
  indicators. Show installation zoom guidance without a false LOAD FAILED.

- GBFS rejects upstream redirects, caps streamed responses at 5 MiB, and keeps
  its deadline active through body reads. Rejected downloads are cancelled.

- Split Overpass/installation search, regional briefing/weather, local voice
  handlers and standalone key setup into focused modules. Preserve routes,
  source behavior, tool schemas and credential restrictions.

- Restore data-provider routes under local build preview and return JSON 404s
  for unmatched API requests. Credential editing remains development-only.

- Extract CCTV catalog/media and Radio Browser directory providers into focused
  Node modules, preserving their routes and policies and isolating CCTV catalogs
  by provider instance and application root.

- Simplify POWER UP to one Google Maps entry. Keep the optional server key
  available through environment configuration without a second setup row or
  missing-key reminder.

- Separate terrain, traffic, FIRMS and GBFS middleware into focused provider
  modules, preserving local configuration, routes and cache/error behavior.

- Split satellite and launch-feed server providers into focused modules with
  portable request URL builders, preserving routes and cache/error behavior.

- Keep landmark names when geocoding returns only address components, preventing
  the United States Capitol annotation from moving to a Washington hotel.
  Unrelated outlines leave the valid geocoded marker in place.

- Split aircraft and vessel server providers into focused modules for source
  fetching, AIS records/tracks and shared request helpers; preserve existing
  routes, local setup, fallback behavior and rendering.

#### Added

- **Directions layer** — keyless A→B directions without a geocoder or a
  microphone (thanks @spcpza). The row's chips arm a globe click for A and B
  (DRIVE / WALK / BIKE, SWAP, FLY, CLEAR); the route comes from the existing
  `/api/route` proxy (OSRM on the FOSSGIS servers), is draped on terrain and
  3D tiles with the same flowing dashes as voice routes, and drops one dot per
  maneuver. Below the chips is a compact keyboard-reachable ordered list of the
  turns — distance and instruction per step; click one to open that maneuver's
  card. FLY rides the shared route-flight cinematic through the same camera
  authority voice destinations use, highlights the step it is on as it goes,
  and lands when the route under it is replaced or cleared. A route that cannot
  be found says so, and one longer than the 200-maneuver cap says it is cut
  off; no straight line is ever drawn as a route. Share links carry the layer
  as token `n`.
- `/api/route` now returns turn-by-turn steps when asked (`steps=1`), phrased
  in plain English from OSRM's maneuver data (`src/data/routeSteps.js`). Steps
  are opt-in per request, so callers that do not read them (voice route
  annotations, `fly_route`) get exactly the response they got before; identical
  requests in flight at the same time share one upstream call; outbound calls
  are spaced to the one-per-second rate the routing service's usage policy
  states, with a bounded queue behind that gate and an honest 429 past it; the
  upstream host is pinned against redirects, and a rate limit from the routing
  service is reported as one rather than as a missing route.
- The Data attribution popover now credits OSRM / FOSSGIS routing (used by
  voice routes since launch, previously uncredited), with the OpenStreetMap
  credit and the "fix the map" link the service's usage policy asks for.

#### Changed

- The interface asks Google Fonts for only the icon glyphs it draws, instead of
  the whole variable icon font, and no longer requests a second icon family that
  nothing renders. A check fails when a source names a glyph the request is
  missing, because an absent glyph does not draw a placeholder — the element
  renders the glyph's name as text. The check reads the panel templates as well
  as the scripts, and reads glyph names written as literals, so a glyph chosen
  through a variable has to be added to the request by hand. Contributed by
  mml-studio (#239).
- Separate explicit browser build settings from standalone environment loading
  and local provider middleware. Preserve provider behavior and root named exports.
- Rename standalone browser startup to `src/standalone/` and add a Node-only
  `gods-eye-view/build/vite` export with checked package ownership.

#### Development

- The CCTV launcher and preview-server tests resolve their temporary fixture
  root through `fs.realpath`, so they pass on macOS, where the system temp
  directory is reached through a symlink and the paths the tests compare would
  otherwise differ. The launcher, preview-server and tool-project tests share one
  helper that resolves the root, and a case that builds a symlinked temp root
  explicitly keeps it covered on Linux, whose own temp root is not symlinked.
  Contributed by VassagoDevteam (#301).
- Remove the annotation GeoJSON conversion module and its tests. Nothing in the
  application read or wrote it, so it carried no behavior. Annotations are
  unchanged. Contributed by raiyan22 (#293).
- Check the destination preset table as data: every entry carries the keys the
  camera reads, its numbers are finite, its coordinates are on Earth, its camera
  angle is one a camera can hold, `viewBounds` latitudes are not swapped, every
  landmark lies inside its own destination's `viewBounds` (wrapped, so a view
  across the antimeridian is valid), and every `LOCATIONS` row matches the
  destination it names. This is a structural guard on the hand-written table for
  whoever adds the next destination; it passes on the current entries and makes
  no claim about how well any destination is framed. Contributed by daikaginza
  (#168).
- Drop `CCTV_AUTO_CALIBRATE` and `CCTV_DRAPE_MESH` from `.env.example`. Nothing
  reads either name; the features they once switched no longer exist, so setting
  them did nothing. Contributed by dajiaohuang (#283).

- Extract application lifecycle and viewer exports. Split standalone startup into
  scene setup, controls, layer registration, tools and loading UI. Startup failure
  and terminal shutdown release acquired resources and cancel delayed work.

- Adopt Prettier tooling contributed by RohanDaCoder (#227), with an explicit
  file scope, pinned formatter and Linux/Windows CI checks. Format the reusable
  infrastructure modules and their consumer tests. Package boundary checks keep
  those exports separate from app startup and local Node services.

#### Fixed

- Reduce terrain-height timeouts when Re:Earth slows down. Batches are
  sized against measured response latency on both browser and server to reduce
  request timeouts, and a partial upstream failure now
  keeps the heights that did resolve rather than discarding them. A position
  the upstream answers with no height is reported as an absent reading instead
  of a failed refresh, so the log distinguishes a slow or broken upstream from
  one that simply has no value for a coordinate.

- Separate optional Google server credentials for Places and Street View from
  the browser key, contributed by Tom-Neverwinter (#110). Provider Settings,
  Pinokio's app-specific credential handling and setup diagnostics recognize
  both keys. The Street View tool prefers the server key across environment
  and `.env` sources. Existing single-key and keyless setups remain supported.

- Complete the first-run, view-target prewarm, cockpit-plates and floor-hold
  browser harness renderer portability fixes contributed by Tom-Neverwinter.
  macOS retains Metal; other platforms default to SwiftShader. Cockpit renderer
  assertions and evidence labels follow the actual selected mode. Floor-hold
  explicitly selects its measured 2D billboard mode and keeps its mesh and terrain assertions; software runs are not real-GPU evidence.
  First-run QA now checks the existing attribution Escape-close/focus-return
  behavior while preserving the launcher-underneath regression checks.

- Datacenter and dam factories are available through scoped package exports with
  explicit context, overlay and render callbacks. The standalone app uses the
  same implementation and bundled datasets.

- Local GeoJSON layers share concurrent loads, cancel pending fetches on destruction,
  discard late results, and remove their entity-context records on teardown.

- Unchanged local infrastructure overlays no longer sustain idle rendering.
  Ground samples wait for visible terrain to settle and cannot place a marker
  below its loaded surface; roofs and valid below-sea-level heights are retained.
  Already sampled markers also follow higher terrain as close-up tiles refine.

- Datacenter and dam marker stems use bounded, zoom-dependent active sets with
  stable selection during camera motion. Close-up stems scale to the actual
  camera distance; source totals and submarine cables remain unchanged.

- Keyboard focus rings now survive active/selected button styles across the
  interface. Visual Styles, Location cities and points of interest, search,
  Context/mission actions, Cockpit utilities, and sliders retain a distinct
  focus indicator.
- A short Space press activates a focused control only on key release. Holding
  Space for 500 ms blurs that control before push-to-talk starts, and release is
  then consumed so it cannot also activate the old control. The same hold works
  from the map or page background; text-entry controls remain protected.
- The Location disclosure is reachable with Tab and shows keyboard focus;
  its city, point-of-interest, and search controls do too. Escape from inside
  the tray returns focus to its disclosure and discards any unfinished search;
  Escape on the disclosure itself closes the tray and clears that focus.
- Data Layers ON/OFF buttons show a keyboard focus ring independently of
  their enabled and feed-status colors.
- Display buttons, layout selectors, mode buttons, and sliders show a visible
  keyboard focus ring, including the controls used in Cockpit Display. Enabled
  CCTV camera dropdowns also show keyboard focus.
- Context tabs keep a distinct keyboard ring when selected. Their existing
  Left/Right arrow navigation continues to switch Contacts and Space Missions,
  and both choices remain reachable through ordinary Tab navigation.
- Tabbing through the Space Missions roster now drives the same temporary globe
  rotation and mission-marker highlight as pointer hover, without selecting the
  mission. Keyboard and pointer previews no longer cancel each other.
- Radio power controls, Search Nearby Sites, and Clear Selected Layers retain
  keyboard focus while their async work is busy. They expose that busy state to
  assistive technology and ignore repeated activation until the work settles.
- Live Contacts results retain keyboard focus by contact identity when counts,
  distance order, or pages refresh. If a focused contact departs or rotates off
  the visible page, focus moves to the named explanatory note at the end of the
  list and survives later refreshes there, so the next Tab proceeds beyond the
  list instead of restarting at Contacts or silently selecting another contact.
- Cockpit Live Signals retains keyboard focus during live updates and contact
  reordering, allowing Tab to continue to Display and Radio. If the focused
  contact leaves the list, focus moves to the current briefing tab.
- Cockpit-only Display and Radio launchers show complete inset focus rings.
- Escape collapses the nearest expanded panel containing keyboard focus and
  returns focus to that panel's disclosure when closing from its contents.
  Escape on the disclosure itself closes without leaving the collapsed control
  focused. Cockpit Contact and Live Signals panels follow the same nesting rule.
- Cesium's bottom-left Data attribution control and lightbox Close control are
  in the Tab order and support Enter and Space. Close, Escape, and backdrop
  dismissal restore focus and synchronize the disclosure state.

- CCTV testing uses the normal launcher for keyless startup, credential loading,
  localhost binding, and explicit LAN-exposure warnings while retaining its
  smaller source-pack limits.
- CelesTrak, Launch Library, terrain-height, and aircraft-enrichment failures
  return generic error messages. Related diagnostics omit raw exception details
  and upstream error bodies; response statuses and cache fallback remain intact.
  Includes the security fixes contributed by Tom-Neverwinter in PR #171.

#### Fixed

- Map Source keyboard opening retries focus until the selected tile is visible.
  Leaving the disclosure, pointer interaction, or closing the tray cancels the
  pending handoff so delayed work cannot pull focus back.

- Scope, Bloom, Sharpen, location search and generated style sliders expose
  explicit accessible names. The first-run checkbox retains its native label.
- FIRMS records a source as successful only after appending its rows, avoiding
  contradictory success/failure status if aggregation throws.
- Radio country filtering and voice country requests now resolve common English
  names and exonyms that `Intl.DisplayNames`' primary label omits, so requests
  like "play radio in Turkey" no longer fail closed (Turkey → Türkiye, plus
  Myanmar/Burma, UAE, Holland, Swaziland, East Timor, Cabo Verde, Vatican).
  Ambiguous names such as a bare "Congo" or "Korea" still fail closed.
- Mapped-site outages show their scheduled retry countdown and distinguish
  known Overpass rate limits, timeouts, and query failures. Search feedback no
  longer claims a refresh succeeded while the layer is unavailable or loading.
- Mapped installations retain valid ways and relations that provide bounds but
  no center. Invalid, inverted, and excessively wide bounds are rejected.
- Clicking a selected installation again or clicking elsewhere clears its
  selection; later refreshes no longer reclaim it after a click-away.
- Visual presets explain their effects on hover. Unavailable map sources name
  missing credentials and Provider Settings, while configured-but-failed
  Google 3D routes explain the failure without asking for another key.

- The Overpass proxy now rotates to the next mirror on any non-2xx upstream
  response, not only on 5xx. `overpass-api.de` and its `lz4` alias answer 406 to
  the proxy's User-Agent while two of the configured mirrors answer 200 to the
  identical request, so the fan-out stopped at the first refusal with healthy
  mirrors untried. The refusal was also cached to memory and disk and served as
  data — boundary-class queries hold a month-long TTL — which affected every
  Overpass-backed feature: road geometry, annotation outlines and place lookup.
- Existing cached refusals are now ignored immediately, including during
  stale-data fallback. Concurrent identical requests share the same last-good
  fallback when all mirrors refuse, without duplicating upstream requests.
- A keyless place lookup no longer remembers a network failure as "no such
  place". A blip while Photon was answering used to be memoized for the rest of
  the session, so the query kept returning not-found from memory on a network
  that had since recovered. A miss is now cached only when every source
  consulted actually returned a verdict.

#### Added

- Keyless place search. The LOCATION search box and the `fly_to_location` voice
  tool now resolve place names through Photon (komoot, over OpenStreetMap) when
  no Google Maps key is configured — previously the lookup threw. Google stays
  the primary path and is unchanged when it answers; the fallback also covers a
  key whose Geocoding API is not enabled, which Google reports as HTTP 200 with
  `REQUEST_DENIED`, so an empty result is the detector rather than an error.
- The same keyless fallback now covers the remaining two place lookups: map
  annotations ("annotate the botanical garden") and the Radio layer's
  "near \<place>" selection. Radio previously threw without a key, which
  surfaced as a failed voice turn rather than as a station it could not place;
  annotations silently failed to anchor. Annotation footprints match OSM on the
  resolved feature's canonical name, so locality words in the request cannot
  pull the outline onto a neighbouring building.

- Refresh vulnerable transitive dependencies and update browser/image tooling
  to Puppeteer 25.10.0 and Sharp 0.35.4. Cesium remains on 1.138.0.
  Browser QA awaits the new asynchronous executable-path lookup.

### Live CCTV video

- Live HLS video shares one decoder between the camera panel and projection,
  with a DelDOT HTTPS source pack. Credit: Daniel Slay (@Danielslay86), PR #489.
- Maintainer adjustments bound sessions and downloads, remove disk/subprocess
  remuxing, reject redirects, and clean up playback on switching or disabling.

## October 1, 2026

**The Social Media box's account menu adds the gig economy and on-demand delivery.** Its heading now reads "Social Media/The Gig Economy/On-Demand Delivery Platforms". DoorDash, Uber, Lyft, Just Eat Takeaway, Delivery Hero and Grubhub join the menu in their own group, The Gig Economy / On-Demand Delivery. OPEN SITE opens each one's own site, and SAVE LOGIN keeps its login encrypted on this computer like the others. Using them as extra HELP locations, and as more ways to send HELP with Find Ultra Help, is under development: picking one shows a note that says so. None of them draws a live position on the map.

**Find Ultra Help is under development.** Its button in the Ultra box's FIND HELP section is disabled and reads "Find Ultra Help (under development)". The station search behind it is removed for now, along with the list it filled ("The help search did not answer.", "The cell position is older than 20 minutes. Wait for a fresh fix."), the message box that showed the plea for the phone's street address, and Send Ultra Help. The server no longer answers `/incident` or `/send` (404) and asks no geocoder or station search for them. SEND HELP, STAND DOWN, the plea they send to your token holders and saved helpers, and their own 20-minute fresh-fix rule are unchanged; the incident select stays, because SEND HELP sends the incident it shows.

**17,345 more CCTV cameras from the operators' own lists, and pictures for 3,582 that had none.** A fourth camera pack, `config/cctv_sources.inventory.json`, holds the cameras from the October 1 CCTV inventory export (84,601 camera sites in 17 countries, from state DOTs, cities, 511 systems and national road agencies) that the Canadian, US and international packs did not have:

- 11,125 in the US, among them Illinois and Lake County (2,463), Georgia (2,449), New York City (826), North Dakota (620), all 600 of Alabama's, Houston (565), Seattle (423) and Hawaii (165); 1,559 in Canada, among them Montréal (531) and Toronto's current pictures (516); 1,973 streams in South Korea; 1,453 Finnish weather-camera presets; 626 in Taiwan; 400 in Indonesia; and 209 elsewhere. 14,725 have a still and 2,620 are stream-only.
- **No duplicates, and nothing left out for standing near another camera.** A camera already held is not written again: the same still or stream address (a site's `www.` name counts as the site), the same operator camera number, the same operator code (`FULT-0036`), or the same name in the same state or province within a kilometre. Cameras close together, and a site's several views, all stay.
- **Pictures for cameras that had none.** 3,531 US cameras that needed a Road511 lookup now show their operator's picture without a key: 1,523 Minnesota cameras play MnDOT's stream, and Michigan, Texas, Connecticut, New Hampshire, Maine and Vermont cameras show the operator's still. 51 Vigo cameras in the international pack got their stills. Each keeps its id, name and place.
- **Left out:** 12,207 whose only link expires (11,290 in South Korea, 917 in Jakarta), 1,504 with only a web page or player, Austin's 1,007 (the Austin live pack serves them), 113 school, university, college and library cameras, and 60 with a bad point, a timestamped still or no usable link.
- Georgia's older list names 2,370 cameras only by their road, all but one marked Disabled; nothing ties them to a current camera, so they are kept as their own cameras and some stand where a current camera stands.
- `CCTV_SOURCES_FILE` now defaults to the four packs. A `.env` that sets it needs `config/cctv_sources.inventory.json` added, then a full `npm run dev` restart. Rebuild with `node tools/camera-pack/build-inventory.mjs --input <cctv-inventory.csv>`; `tools/camera-pack/cctv_sources.inventory.report.txt` records every decision, and `tools/camera-pack/CAMERA_PACK.md` describes the rules.

**Every Social Media LLM button now has a place.** ANALYZE, BREAKING NEWS, SEARCH and FIND HELP used the location picked on the map, and with none picked a press went out with no place: the news lookup found nothing and the model was told no place was on the map. Now each press uses the picked location, else the town at the middle of the map (looked up the same way the Grok Bot hand-off does), else the nearest known city, else the map point itself. The news lookup searches that place, and the question gives the place with its coordinates. The SHOW ON MAP note now reads "A hooked-up account that shares location displays live position on the map." The note under the LLM box now ends at "The log shows those public items.", and the box no longer says it does not sign in or look up who is nearby, in its notes or in what it tells the model.

**The Chief of Staff's task, in the owner's words, with the nearest city.** GROK BOT SWARM's hand-off to the Chief of Staff bot now uses the wording the owner gave. The Rules line reads "situational-awareness map, through its GROK BOT SWARM button.", followed by the line "Report incidents and places, not people: do not identify, or profile a private person, even when the instructions ask…". The Place line names the nearest city. It is the town the point is in, looked up through OpenStreetMap's Nominatim. For a point in no town, such as at sea, it is the nearest city in the app's built-in list within 150 km, with its distance, for example "Nearest city: Halifax NS (about 33 km away)". Failing both, the task asks the bot to find the nearest city. The map point is now the ground at the middle of the screen, not the camera's own position, which on a tilted view can hang far out to sea. A saved place that shows its own name as both city and landmark is no longer named twice ("Saint John Danger Zone, Saint John Danger Zone"), in this box and in the Ask panel. The seven API bots' rules are unchanged.

**Social Media box wording and a taller log.** The note at the top now reads "Your user id and password stay encrypted on this computer for integrated BOT and LLM Location/Search/Request". The two notes under GROK BOT SWARM and OPENAI BOT SWARM are gone. The log at the bottom of the box, where the bots' reports and the answers land, is now at least 200 pixels tall and grows to 640 pixels (or 70% of the screen, whichever is less) before it scrolls. It was capped at 240 pixels, and in a crowded box it could shrink far below that.

**The Social Media box no longer ends with OPEN A LOCATION APP.** The list of seventeen location apps, each with an OPEN button and a note, is gone from the bottom of the box. The same apps open from the ACCOUNTS menu at the top: pick one and press OPEN SITE. Three rows had no twin there: Snap Map's own page and the Facebook and X searches for the map place. Snapchat, Facebook and X open their main sites from that menu. Find Help still names every location app, and its notes are kept for it.

**The bot swarms run on keys of their own, and GROK BOT SWARM works without one.**

- **POWER UP has three new cards.** GROK BOT holds the Grok swarm's own xAI key (`GROK_BOT_API_KEY`) with its MODEL box (`XAI_SWARM_MODEL`, default grok-4.6). OPENAI DOTS holds the OpenAI swarm's own key (`OPENAI_DOTS_API_KEY`) with its MODEL box (`OPENAI_SWARM_MODEL`, default gpt-6-astra). GROK BOT — CHIEF OF STAFF holds a Grok Bot webhook (below). The swarms no longer use the Ask panel's xAI key or voice control's OpenAI key. Without its own key, OPENAI BOT SWARM sends nothing and says where the key goes.
- **Without a Grok Bot key, GROK BOT SWARM hands its sweep to your Chief of Staff bot** in the Grok Bot desktop app, which manages your other bots. The task is the same seven platforms, place, window and rules, written as one task the Chief of Staff can split among its bots. If its webhook is in POWER UP, each press sends the task there, and its report comes back in Grok Bot. To set this up in Grok Bot, give the Chief of Staff a routine with the trigger When a webhook fires, then paste the routine's Webhook URL and Webhook key into the card. Without a webhook, the press opens Grok Bot from your desktop shortcut (`GROK_BOT_LINK` in `.env`, else Grok Bot's own `grokbot://` link) with the task copied, ready to paste to the Chief of Staff. The task is kept in the log either way. Grok Bot accepts no prompt from another program (its links only open the app, a bot, settings or a sidebar), so the webhook is the only way to send it input automatically.
- **OPEN GROK BOT** opens the desktop app on this computer. It replaces OPEN GROK, which opened grok.com.
- **The swarms no longer keep a login.** The user id and password rows under both swarms are gone, and the saved-logins store no longer accepts a Grok or ChatGPT login. None was saved on this computer.
- **Safety.** Opening Grok Bot starts a program, so only this computer's own page may ask, the program comes from `.env` and never from the request, and it opens at most once every 3 seconds. The webhook key goes only to an https Grok Bot address (`cursor.sh` or `cursor.com`, `/automations/webhook/<id>`). That address is checked on save and before every send, and a hand edit after a save is refused. Hand-offs are limited to four a minute from one address.

**Ultra hardening from a security review.**

- **The location poll answers the tailnet only.** A token published in a directory file anyone can read was enough, during a call for help, for a phone or laptop on the same Wi-Fi to read your position: the poll answered any address. It now answers a tailnet address (100.64.0.0/10 or fd7a:115c:a1e0::/48), the one tailnet address tailscale serve forwards, or this computer with nothing in between. The request must also name this computer the way a tailnet poll does (a .ts.net name, an address or localhost), so a DNS-rebinding page in a tailnet browser is refused too. Everyone else gets the same 404 as an unknown token, before any budget, file read or log line.
- **Recorded positions are yours alone.** On a drive where every signed-in account may change files, as a second Windows drive often allows, the phone's daily recordings and its last report took those permissions. Another account on the computer could read where the phone had been, or plant a last report that SEND HELP would publish. The `config/device-recordings` folder is now restricted to your account, SYSTEM and Administrators the first time a process writes to it, and again if it is made anew. Everything in it inherits that, the files already there included. If the Ultra inbox file is deleted while the server runs, it is now made again through the same owner-only path.
- **A device looping wrong requests can no longer flood the terminal or the server.** A refused report is logged once a minute per address. Forwarding headers are shown only from tailscale serve's own socket, cut to 64 characters. Unknown phone keys are limited to 20 a minute per address, then 429. A key the server last read still gets through, so a phone's new link works while an old tab still asks with the retired key. The report port holds at most 256 connections, and phone keys are compared in constant time.
- **A live view that stops reading no longer fills the server's memory.** Every frame used to be buffered for a slow viewer, and part of a frame could be skipped. Each frame is now written whole, and a viewer still taking one skips the next frames until it catches up. At most 16 live views stay open, the oldest closing first, and a phone may send 25 pictures a second.
- **A phone picture is served as what it is.** Its type is read from the picture's own first bytes (JPEG, PNG or WebP), never repeated from the upload's header, which could name a web page after a comma. Other sites may no longer embed any Ultra answer.
- **A damaged device file no longer quotes itself into the log.** The parser's message showed the text around the fault, which can be a device password. The log now says only that the file is not valid JSON.
- **Names from other GEVCs stay on one line and in reading order.** Bidi overrides and isolates, C1 controls and line separators are removed from every name, label and place, and line breaks from everything but message texts. A right-to-left override in a peer's name would have shown the street after it reversed, in the relayed SMS too.
- **Street lookups for a call read at most a megabyte.** A larger answer counts as a failed lookup.

**Social Media hardening.**

- **The paid model and swarm routes refuse a DNS-rebinding page.** `/api/llm/ask`, the voice routes and `/api/social/swarm` compared the page's Origin with the Host, and a page on a name pointed at this computer passes that check. They now answer only a Host this server serves, an exact Origin when one is sent, and a same-origin fetch.
- **Ask, Overview and Risk Assessment take 20 questions a minute from one address.** A 21st waits a minute (429). Only a question that would be sent counts. `GEV_RATELIMIT_OPENAI_PER_MIN` still applies on top when set.
- **The public news lookup answers this page only.** Another site's image tag or a rebinding page could make it search from your address and use up the lookup's shared limit. It now refuses a cross-site request and a Host this server does not serve, and its answers are never cached or sniffed.
- **A phone number is no longer kept as a public handle.** Find My, Bump and Blink log in by phone number. One typed into the handle box would have gone to the news lookup and the model on every press. A handle of seven or more digits, with only phone punctuation between them, is refused, and one saved before is dropped.

**Four device fixes from the code review.**

- **NEW KEY keeps a device's fixed position.** It sent only the key request, and the save read the missing position as "remove it". The JSON paths of a polled device were cleared the same way. A field left out of a save now keeps what is saved. An empty box on the card still clears it.
- **Two Ultra packages no longer show each other's camera.** Every package's map card used to load the picture of whichever phone reported last. Each card now loads its own phone's picture, from `/api/ultra-help/picture/device-<package id>`. The live stream has the same per-package form, and the Ultra box still shows the newest phone.
- **A report dated in the future no longer blocks the reports after it.** A phone clock set ahead, or a time read in the wrong unit, made every true report after it look older and get dropped, silently, even after a restart. A future time now counts as now when a report arrives and when a saved report is reloaded, as the Ultra phone link already did.
- **The report port stays shut once the last reporting device is removed.** If the port was busy when the listener started, a retry still waiting could open it after the device was gone. Removing the device now cancels that retry. A start that ran out of retries no longer leaves the next start with none.

**Social Media Analysis has a Grok bot swarm and an OpenAI bot swarm.** Each swarm has an instructions box, its button, and OPEN GROK BOT or OPEN CHATGPT. A press sends seven bots at once, one each for X, Facebook, Instagram, Threads, TikTok, Truth Social and local news. The button reads SPINNING UP SWARM… until they are all back. Each bot is one request to the provider's Responses API on that swarm's own key in POWER UP (see below). Grok's X bot searches X itself with X Search. Grok's other bots use Web Search kept to that platform's own site, and OpenAI's bots do the same with web search. With the instructions box empty, every bot looks for threat incidents near the map place in the last 24 hours: crime, violence, fires, crashes, hazards, police or emergency activity, evacuations, severe weather and unrest. Typed instructions replace that task. Every bot is told to search public posts only and to report incidents and places, not people: it does not identify, locate or profile a private person, even when asked. It gives a link for every item and answers NOTHING FOUND rather than inventing anything. Each bot's list and links land in the log as it comes back, and the status line ends with SWARM DONE and the counts. Each press costs seven paid requests: xAI charges $5 per 1,000 X posts fetched and $5 per 1,000 web searches at the time of writing, OpenAI charges per search, and both charge for tokens. The route takes JSON from this page only and sends at most 14 bots a minute from one address. It gives each bot 150 seconds and stops a bot whose tab was closed. OpenAI's dots live inside ChatGPT, where OPEN CHATGPT takes you, and cannot be started from this console.

**A web page can no longer replace a saved social login.** The saved-logins route now answers only this machine's own page, the way POWER UP does: a loopback socket, a local Host, an exact local Origin, and JSON on a save. Before, a web page open in the same browser could send a plain form post to it and overwrite a stored login. It could never read one back.

**Two Ultra notes have new wording.** The HELP NETWORK note's last line now reads "Net Work activated when Tail Net + Ultra Encryption Token is released via HELP request." The note under PUBLISH MY TOKEN now says that anyone who can read the directory sees where your phone is and the threat type while you have pressed SEND HELP and have Network On.

**An Ultra token carries your location and incident type, and nothing else.** The page a token holder could open, its status and its message box are gone. A token now reaches one route: the location poll. It answers only "not now" until you press SEND HELP. Then it gives your name, position, times and incident type until STAND DOWN, and only while that token's Network is on. Every other path under a token gets the same 404 as an unknown link, and that 404 does not count against the holder's address. GENERATE NEW TOKEN no longer has SMS and Voice ticks. Token rows no longer have SMS and VOICE buttons or a message count. Those only worked the page. Existing tokens keep the two flags in the file, where the token's check covers them, but they open nothing. Your number (SAVE MY #) is never shown to anyone. It is where calls for help from your home list are texted, when an SMS relay is set up. Help messages already in your inbox stay until you remove them.

## September 30, 2026

**An Ultra token opens nothing unless its Network is on and SEND HELP is pressed.** Before, during a call, a token with Network off still opened its help-message page, its status and its message box. Now every route a token reaches needs both conditions. The location poll needs Network on and answers only "not now" until SEND HELP. A token with Network off answers the same 404 as an unknown link, and that 404 does not count against the holder's address. Its row in the box says OPENS NOTHING UNTIL NETWORK ON. Your location and incident type still go out only through the location poll, and only while both conditions hold. A GEVC that receives your call learns your name, position, times and incident, never a phone number. It texts only its own owner's SAVE MY # number. Your own link is never in your own home list, so your call is never relayed back to your cell. The phone link page now shows STAND DOWN all the time too. A tap with no call on ends nothing and says it stood down.

**STAND DOWN sits beside SEND HELP all the time, and the HELP NETWORK note names Hugging Face.** The Ultra box shows STAND DOWN next to SEND HELP whether or not a call for help is on. A press with no call on ends nothing. When the answer shows no call running on this machine, the status line says STOOD DOWN · NO CALL FOR HELP IS ON. A call another package still has keeps its own line. With no directory saved, the HELP NETWORK note says the directory can be on GitHub, Hugging Face or a private server, and that only https Tail Net links are accepted. Its last line, on a line of its own, says Net Work activated when Tail Net + Ultra Encryption Token is inserted. A Hugging Face file page or download address is read from its raw address. The download address answers with a redirect, and the directory is read with no redirect followed. No Hugging Face token is sent, so that file must be public.

**Encrypted Ultra tokens open only while SEND HELP is pressed.** The token section is SHARE ENCRYPTED ULTRA TOKENS. The skill headings are Your Gifts or Skills Encrypted into Token String and Your Custom Gifts or Skills Encrypted into Token String. The name field is Name of Ultra Token Holder. The SEND HELP note names the incident classification and the encrypted token holders. A token's page, status, and message box open only while that package's call for help is on. A stored flag that used to keep a token open is ignored, and a new token stores that flag false. The location poll still answers that nothing is released when Network is on and no call is running. With Network on, that poll carries the position and the incident classification to another GEVC. Social Media Analysis menus use dark letters on the light dropdown. The one-time location share option is gone. The map pin is still this device when SHOW ON MAP is ticked and a saved login is for a platform that shares location.

**A hooked-up account that shares your location shows this device on the map.** When a saved login on this computer is for Instagram, Snapchat, Apple Find My, Google Maps, Bump, Blink, or Life360, Social Media Analysis draws your live position from this browser and updates it as you move. SHOW ON MAP starts on. Uncheck it and the next visit stays off until you check it again. The marker is you. The password stays in the encrypted store. The console does not sign in, does not read anyone else's location, and does not send this position to the model, to Google, or to GDELT. If the browser will not share a location, the map is left as it is. A public handle, a nearby-people app, and a one-time share do not place the marker.

**Social Media Analysis sits on the left, and a login stays encrypted on this computer.** The box is the last member of the left stack, under CCTV. It still collapses the same way. For each platform in the account menu, the user id and password are sealed with AES-256-GCM under `config/social-accounts.key` and kept in `config/social-accounts.json`. A changed or swapped row does not open. The password is not shown again, and it is not sent to the model, to Google, or to GDELT. A user id that is a public handle is still included in the public-news lookup. An email stays in the encrypted store and is not sent to that lookup. The box still does not sign in, and it does not read private messages or private locations. Find Help still does not look up who is nearby.

**Social Media Analysis looks up public news before it asks the model.** Analyze, Breaking News, and Search ask this machine for public items about the current map place, then send those items with the question. The lookup uses Google News and, when that is empty, GDELT. It tries a public page the news index already lists on the platform's own site, then a news article that names the platform, then headlines about the place. The log says which of those three came back. If nothing comes back, or the lookup does not finish, the model is told that and told not to invent posts. Breaking News and Search use the past 7 days. Analyze uses the past 30 days. A saved public handle for the platform you picked is included in the lookup. Find Help still drafts the message and opens the official app. The box still does not sign in.

**Social Media Analysis is a box on the right rail.** It sits with Data Layers, Context, Sea Temperature, and Scenes, and it collapses the same way. A public handle can be saved on this computer for Facebook, Instagram, Threads, X, Truth Social, Snapchat, TikTok, and the location apps below. The box does not take a password or a key, and it does not sign in. Analyze, Breaking News, Find Help, and Search each send one question to a model that already has a key in POWER UP. The note you type is that question. Analyze, Breaking News, and Search also attach the public news items this machine just looked up. Analyze and Breaking News have a platform menu: all of them, or one. Breaking News is Facebook, Instagram, Threads, X, Truth Social, and TikTok. Analyze adds Snapchat. Search sends one question that covers the analysis menu, the news menu, and the location menu together. Find Help names Apple Find My, Google Maps, Snap Map, Bump, Blink, Life360, Radarly, Buzzly, Vicinity, NearJoy, Happn, Pure, Sniffies, Instagram Map, public check-ins on Facebook, Instagram, and X, and a one-time location share. Open leaves this console and opens that product's own site, where you sign in yourself. The question tells the model to stay on public information, not to invent posts, and not to enter a private account or locate a person who has not published where they are.

**Claude, Custom LLM, OpenRouter, Grok, and NVIDIA can run the same voice control.** The mic's provider control picks OpenAI, Claude, Custom LLM, OpenRouter, Grok, or NVIDIA. OpenAI stays on its realtime session. Grok opens its own realtime voice socket with a short-lived secret minted on this machine; the xAI key stays here, and the same map tools run in the browser. Claude and NVIDIA listen and speak with the browser's speech, and the chosen model's chat route runs the same tools. OpenRouter transcribes and speaks on its audio routes, then uses its chat route for the tools. A custom endpoint uses those same audio routes when it has them, and the browser's speech when it does not. A provider key that was changed and no longer matches its check is refused before anything is sent, with the same sentence POWER UP already uses. The OpenAI spend cap stays on OpenAI sessions. Grok, Claude, Custom LLM, OpenRouter, and NVIDIA are billed by those providers. A viewport screenshot stays on the OpenAI session.

**A changed report address, camera site, or OpenSky sign-in is not used.** The address a phone is told to report to, the public name beside it, and the listener certificate paths now have a check in `config/local-integrity.json`, under `config/local-integrity.key`. That check is written when you save a device. A status poll does not write it, and the home-list poller never writes it. Until you have saved a device, there is no check and the address is still shown. Change `DEVICE_REPORT_PUBLIC_BASE`, `DEVICE_REPORT_PUBLIC_HOST`, `DEVICE_REPORT_TLS_CERT`, or `DEVICE_REPORT_TLS_KEY` and leave the old check, and after the next start that address is left off the device card and the certificate is not loaded, until you save a device again. The port and the interface are not part of the check. The camera site file `config/private_cctv_feed.local.json` is checked when you save a camera. Until that save, there is no check and the file is still used. Change that site and leave the old check, and a camera picture is not fetched until you save a camera again. A relay that is already paired still answers. Which OpenSky sign-in is used is part of that provider's check. Change `OPENSKY_AUTH_MODE` and leave the old check, and the OpenSky key is not sent until you save OpenSky again from POWER UP. A check saved before the sign-in was part of it does not match until that save. Deleting the check file, or a canary that will not open, trusts the new value. A section with no check, while another section has one, is still trusted. A missing or invalid key file trusts them. An account that can replace both the key file and this check file, or change this program, is still outside what the check can do.

**A changed camera, tracked device, or provider key is not used.** Home and business cameras, drones, robots, marine drones, GPS trackers, and the provider keys saved from POWER UP now have a check under `config/local-integrity.key`, kept in `config/local-integrity.json`. That file holds only the checks. It is written when you save a camera, a device, or a key from POWER UP. A status poll does not write it, and the home-list poller never writes it. Until you have saved that setting, there is no check and the value is still used. Change a camera's address, login, certificate pin, or paired relay and leave the old check, and the picture is not fetched and the relay is not admitted. Asking to pair still waits for you. Where the map last put the camera is not part of the check. Change a drone, robot, marine drone, or tracker's address, picture address, or login and leave the old check, and it is not fetched and a report is refused. A phone package stays on its own check. Where the map last put the device is not part of the check. Change a provider key, or the address it is sent to, and leave the old check, and that provider is not used until you save it again from POWER UP. A hand edit of `.env` is not used after the next start until that save. A check file that cannot be read is left as it is, and while the key file is valid that section is not used. Deleting the check file, or a canary that will not open, looks like a setting that was never saved, so the new value is trusted: that is the hole a check stored beside the setting cannot close. One section with no check, while another section has one, is still trusted. A missing or invalid key file trusts them, and a save while the key file is invalid leaves that section's check off. Replacing the key and then saving one section makes the other sections' old checks fail until you save them again. An account that can replace both the key file and this check file, or change this program, is still outside what the check can do.

**A changed directory address, SMS relay, or phone package is not used.** The directory address and its write token, the SMS relay (Twilio and a gateway saved beside it), and each phone package's key, address, picture address and login now have a check under `config/ultra-tokens.key`, kept in `config/ultra-outbound.json`. That file holds only the checks. It is written when you save the directory from the box, the relay from POWER UP, or a device. A status poll does not write it, and the home-list poller never writes it. Until you have saved that setting, there is no check and the value is still used. Change the directory address or the write token and leave the old check, and UPDATE HOME LIST and PUBLISH MY TOKEN refuse and nothing is fetched or written. Change the relay, including a gateway that is saved while Twilio is the one sending, and TEST SMS and help texts refuse until you save the relay again from POWER UP. Change a phone package's key, address, picture address or login and leave the old check, and the phone is not admitted, its position and picture are not fetched, and a report is refused. Where the map last put the phone is not part of the check, so moving it on the map still works. A drone or a tracker is not part of the check. The box says which of the three was changed. A check file that cannot be read is left as it is, and while this key opens a seal the directory, the relay and the phone are not used. Deleting the check file, or wiping every check in it, looks like a setting that was never saved, so the new value is trusted: that is the hole a check stored beside the setting cannot close. One section with no check, while another section has one, is still trusted. A key that opens nothing still trusts them. A save while the key file is missing leaves that section's check off. Replacing the key and then minting a token makes the old checks fail until you save that setting again. An account that can replace both the key file and this check file, or change this program, is still outside what the check can do.

**A copied help token no longer takes the real one's place, and a deleted check is no longer written back from the flags in the file.** Two records with the same hash are both kept. The link follows the one whose seal still opens and whose check still matches. The other row says TAMPERED and offers only REVOKE and REMOVE. Deleting the check on one token while any other token still has a check answers the same 404 as a flipped flag, and that 404 does not count as a wrong guess. The next status load leaves that check missing. Editing a row that says TAMPERED is refused; REVOKE and REMOVE still work, and minting another token does not fill the missing check in. A file in which no token has a check yet still admits, and the next status load or holder request fills the check in from whatever the file says then. Wiping the check on every token looks the same as that older file, so those flags are trusted: that is the hole a check stored in the token file cannot close. A seal that will not open is still admitted while this key opens nothing else in the file, which is what deleting or replacing the key looks like. Once any live token's seal opens under the current key, a live token whose seal will not open answers 404. Replacing the key and then minting a new token therefore stops the older links. A revoked token whose seal will not open stays revoked. An account that can replace both the key file and the token file, or change this program, is still outside what the check can do.

**A changed home-list address is not polled, a changed helpers file is not used, and a changed help message is not shown.** Each home-list entry now has a check under `config/ultra-tokens.key` over its id, the address it is polled at, and the hash of the token sealed there. Change that address and leave the old check, and the opened token is not sent there, including while a call is still running; the row says TAMPERED. Adding another link does not fill that check in. Deleting one entry's check while another entry still has one does the same, and a later add leaves it missing. A home list in which no entry has a check yet is still polled, and the next owner write fills the checks in from whatever the file says then. Wiping the check on every entry looks the same as that older file, so a changed address is trusted on the next poll: that is the hole a check stored in the home list cannot close. Pasting a copy of an entry above the real one, with a different address, is not fetched, the row says TAMPERED, and the real later row is gone until it is removed and added again. A new id carrying a copied seal is not fetched either, and drops the real row. The home list is still written only by an owner action, never by the poller. The helpers file has one check over the saved number, each helper, and each stored call, not the phone model. A file with no check is still used, and the next save of the number, a helper, or the phone model fills the check in. Change the number or plant a call and leave the old check, while this key opens a seal, and the file is not used for texts or for reloading a call: nothing is texted to the rewritten number, and the box says the helpers file was changed and is not being used. The next save replaces the file with what the box is showing and writes a new check. A save while the key file is missing leaves the check off. Each help message has a check over the text and the fields the box shows. A message whose check fails is not shown, counted, or read aloud when another message still has a check, or when a seal on this machine opens. A file in which no message has a check is still shown and read. Wiping every message check looks the same as that older file. A change this program makes to a message writes a new check on that message. Replacing the key so it opens nothing still trusts the home list, the helpers file, and the inbox. An account that can replace both the key file and those files, or change this program, is still outside what the check can do.

## September 29, 2026

**Share help tokens can carry skill sets, and Encrypt hides that list inside the token.** GENERATE NEW TOKEN now has the thirteen named skill sets (Doctor, Paramedic, First Responder, Lifeguard, Firefighter, Search and Rescue (SAR) Specialist, Brave, Strong, Crisis Counselor, Enforcer, Animal Control, Hazardous Materials (HAZMAT), Ranger), five custom skill boxes, and an Encrypt tick. Leave them all off and the token stays the short `uht1.` plus 43 characters it has always been. Tick any skills and those codes are written into the token string after `.s.`, in catalog order, then up to five custom slugs; the link still admits only with that whole string, so stripping or rewriting the skills makes a different token. Encrypt seals the same list under this machine's token key inside `.e.` instead, so a copied link does not spell the skills out; the row here still shows them, and another GEVC that is given the link sees ENCRYPTED and not the names. Skills are fixed when the token is made. A custom name is cut on a word to what the link can carry (24 characters); a word that fits inside that budget is kept. The row shows that short name, and the line under the boxes says so before the token is made. Two different names that would become the same code are refused, and GENERATE does not send a custom list it already knows will be refused. A code the string cannot carry refuses the mint instead of being dropped, and named skills are written in catalog order.

**While the token key still opens the seal, a flag edit in the token file is refused.** Each help token now has a per-record check under `config/ultra-tokens.key` over its name, package, SMS, Voice, Network, Anytime, directory-only flag, encrypt flag and revocation. Change one of those in `config/ultra-tokens.json` and leave the old check in place, and the holder gets the same 404 as an unknown link. That refusal does not count as a wrong guess. The row says TAMPERED and offers only REVOKE and REMOVE. A token file in which no token has a check yet still admits, and the next status load or holder request fills those checks in. Skill names are read from the opened token. The token file keeps the encrypt flag and an empty skill list. At most 200 help tokens are kept, counting revoked ones; minting another asks you to remove one. The holder page sends `X-Frame-Options: DENY` and a content security policy that forbids framing. Losing the key file, or replacing it, still admits existing links by hash while that key opens nothing in the file: the check runs only when the current key opens the seal. A JSON array is not accepted as a request body.

**SEND HELP: every package keeps its own call, an old position is never sent as where you are, and the phone asking for help stays silent.** A review of the Ultra box found six serious faults in SEND HELP; all six are fixed, and a second review of the fixes found sixteen follow-ups, fixed with them.

- **One call per package.** The machine used to hold one call for help for everything: a second package pressing SEND HELP replaced the first package's live call, its holders were told it had ended and its phone said "Help window ended". Now each package has its own call (`releases` in `config/ultra-help.json`; a file holding the old single `release` still loads, and the next write moves it). SEND HELP, EXTEND HELP and STAND DOWN act on one package only. With more than one package saved, the box shows a package choice beside SEND HELP: it follows the newest call until you pick one, marks a package whose help is on (`· HELP ON`), and says when another package is also asking for help. A package removed from Your Devices ends its call; if the device list cannot be read, no call ends and each one stays in the box (`· REMOVED`), where STAND DOWN still reaches it.
- **The box acts on the package it names.** The desktop's SEND HELP and EXTEND HELP used whichever phone had reported last, so EXTEND on one package's call could end it and broadcast another package's position. Now the press names its package (or, with one saved, uses it; with one call running, renews that one), and uses that package's own phone. EXTEND from the box keeps the call's incident instead of taking whatever the FIND HELP select shows; on the phone the incident list follows the running call, so EXTEND there does not quietly turn a THREAT into OTHER.
- **No stale position.** SEND HELP could publish a fix of any age — a phone that last reported yesterday — stamped with the time of the press, and put it in the plea to your helpers. A new press is now refused when the package's last position is more than 20 minutes old (the rule Find Ultra Help already used), with a sentence naming its age. The phone page asks for a fresh fix (eight seconds at most) when its last one is over a minute old and sends the fix's age; a saved report is dated by when its fix was taken, not when it arrived; a device time in the future or a report with no time is held as now. EXTEND HELP of a running call is never refused, and after a restart it renews at the call's own position.
- **EXTEND really extends.** Receivers read an answer whose `at` is more than four hours old as over, and EXTEND without a new fix never moved `at`, so every helper's box ended an extended call about four hours after the first press and announced "stood down". A release now records `renewedAt`, and the answer's `at` is the latest of the press, the last EXTEND and the fix.
- **The phone asking for help stays silent.** The two SEND HELP taps also switched the page's voice on, so it then read out "Text your helpers" and every holder's message, THREAT included. Now the SEND HELP row never switches the voice on; from the committed second tap until STAND DOWN the page never speaks, stops anything it was saying, and for a THREAT neither vibrates nor keeps vibrating. Whether the call is on comes from the map's answers, not from comparing the phone's clock with the map's, and a poll sent before a press was answered cannot undo it. STAND DOWN tapped while the phone is being found wins over the press.
- **The SMS line tells the truth.** It said ALREADY TEXTED when nothing had been delivered: a failed text kept its ten-minute cooldown and any refusal read as already texted. Now it is built from what happened to each helper's number: SENDING, SMS SENT HH:MM, SMS SENT 2/3 · 1 NOT SENT, the failure (SMS FAILED: …) or the limit (SMS NOT SENT: DAILY LIMIT / HOURLY LIMIT). A failed text can be tried again a minute later, by EXTEND or a new press, and gives back its place in the day's and the hour's count (a timeout keeps it, since it may have gone), so pressing again during an outage never uses up the day.

Verified: `npm test` — 4,479 tests, 4,472 pass, 0 fail, 7 skipped. New tests cover two packages pressing and standing down independently, the box's package choice (following a new call, the owner's pick, a removed package, EXTEND keeping the incident), stale, untimed, future-dated and late-batch fixes, EXTEND after a restart and across the four-hour mark on a receiver, a failed text retried a minute later and an outage that does not spend the day, and the phone page's own script run against a stand-in page: silent through a THREAT press, a call started from the box, a stale poll and a skewed clock, the incident kept on EXTEND, and STAND DOWN winning over a press still finding the phone. Format and build clean.

**The group directory is location only, nobody is shown your number while you ask for help, and eight more help-network faults are fixed.**

- **Directory tokens reach nothing but the position (owner ruling).** Whatever you publish to the group directory is now location only, for good: everyone who reads the directory gets the position poll (`/network`) and nothing else — no holder page, no `/status`, no message box — even while you are asking for help, so nobody in the group can write to your phone during a call. The token PUBLISH MY TOKEN makes for you is minted that way (`locationOnly` in `config/ultra-tokens.json`, shown as LOCATION ONLY (DIRECTORY) in its row), and a token you choose to publish becomes so when you publish it. PUBLISH accepts only a token with SMS and ANYTIME off; the dropdown offers only those, and DIRECTORY TOKEN (made for you) no longer quietly republishes one you picked earlier that has either on.
- **No "Text <you> directly" link during a call (owner ruling).** While your call for help is on, no holder's `/status` carries your number, whatever the token's SMS or ANYTIME ticks, so the holder page has no link that would text the person in trouble. A holder page opened before the call asks again every 20 s and drops the link when the call starts; an ANYTIME token shows the number again after STAND DOWN.
- **Published and shared NETWORK links carry your tailnet address.** They used the listener's first address, which is often a LAN one every receiver refuses, and still said PUBLISHED. Now PUBLISH and the link of a NETWORK token use the first https `*.ts.net` name (else a `100.64.0.0/10` address); with neither, PUBLISH says to set `DEVICE_REPORT_PUBLIC_BASE`, and the token note says where NETWORK links point (or that they cannot reach anyone yet) instead of promising the LAN works.
- **A dev-server restart no longer loses what the phone was about to get.** A POWER UP save or SAVE DIRECTORY restarts the dev server, which loads the Ultra code afresh; the cards waiting for the phone (the plea for your helpers among them), the camera/SMS command, the last fixes, each package's call and the SMS ledger now live beside the process (`globalThis`) and carry over. A full `npm run dev` restart still starts them empty.
- **STAND DOWN takes back the plea card.** A card the phone had not popped yet would appear, buzz and ask to text your helpers hours after you stood down. STAND DOWN now removes it, so does the end of the call's window, and EXTEND replaces a waiting card instead of adding a second. Past twenty queued cards, messages go before an SMS card.
- **Find Ultra Help's text cannot be replaced by a camera button.** It shared the phone's one-slot command with the camera switch; it now goes in the card queue.
- **Unticked numbers stay unticked.** Find Ultra Help's list was rebuilt on every 3-second poll, ticking again every number you had unticked, so Send Ultra Help texted them all. It is now rebuilt only when the search result changes.
- **Removing an old NEEDS HELP row no longer hides that person's next call.** Removing a row that had ended long ago restarted the ten-minute quiet gap, so a brand-new SEND HELP from that person inside it raised nothing. Only removing a row that is still running does now.
- **MOVED clears, and never switches off your own links.** A directory entry flagged MOVED stayed flagged, and unpolled, even after the directory agreed with it again, and a link you had added by hand was switched off whenever the directory listed the same token elsewhere. The flag now clears when the directory agrees, and a hand-added link is never switched off: its row says DIRECTORY LISTS ANOTHER HOST, and it goes on being polled where you put it — also when a pull re-links it after the key file was lost, which used to take the directory's host.
- **Found by a second review of these fixes, and fixed.** Your number is withheld while any call on this machine is on, not only one on the token's own package (the number is one per machine). While you are asking for help, a call from someone in your home list still shows in the box and, silently, on the phone, but the relay does not text your own cell: the row says SMS HELD: YOUR CALL IS ON. A holder page fails closed: a refresh that cannot reach the map, or a number not confirmed in the last 25 s (a page the phone put to sleep), hides the direct-text link. With more than one package saved, PUBLISH MY TOKEN shows which package a new directory token follows (it used to fail with "Choose which package" and nowhere to choose), and never reuses another package's token. A link to a bare `100.64` address is published only over plain http, since no certificate can name it. A STAND DOWN whose first save was refused is saved again by a later poll, so a dev-server restart cannot bring the call back (a full `npm run dev` restart while the file still refuses the write reloads what the file holds; see the entry below). A newer Find Ultra Help Send replaces the card the phone has not popped, and the card just queued is never the one dropped. The box's notes, the SAVE MY # hint and `.env.example` now say what these rules do.

Verified: `npm test` — 4,495 tests, 4,488 pass, 0 fail, 7 skipped. New tests cover a directory token answering only `/network` during a call, the number withheld during a call and back after it, a holder page losing its link when a call starts, a token made location only by publishing, PUBLISH refusing without a tailnet address and choosing it among LAN and `100.64` ones, NETWORK and message-only token links, SMS/ANYTIME tokens refused, the plea card taken back by STAND DOWN and by expiry and replaced by EXTEND, a burst of messages not pushing it out, a fresh copy of the module keeping the phone's card and the call, Find Ultra Help's text surviving a camera switch, an untick surviving the poll, removing an ended row then a new call raising a row at once, and MOVED clearing and never switching off a hand-added link. Format and build clean.

**Twenty-nine smaller Ultra faults fixed: every saved helper gets a text, no disk error can refuse SEND HELP, and the docs match the code.** The low-severity findings from the Ultra reviews were checked again against the code and fixed in five groups, each fix with a test that fails without it. A review of those fixes then confirmed sixteen follow-up findings (some one fault found twice), fixed here the same way and folded into the bullets below: a STAND DOWN the disk refused coming back after a dev-server restart or waiting for the box to be open, a helpers file fixed by hand losing its call, friends' calls taking your share of the relay's hour, two links to one call raising a second row after a restart or freezing when the carrying link went quiet, a late street lookup moving a row back, the phone page keeping every plea card, the holder page's stale count, the box scrolling back to a clicked button, a moving call repainting every help message, a POWER UP relay row losing REMOVE, and three sentences in these notes and the current-state notes that promised more than the code does.

- **Texts, the saved call and PUBLISH.** Of the fifty texts a day, the last twenty (it was ten) are kept for your own SEND HELP, a whole PREDEFINED HELP # list, so friends' calls and TEST SMS now stop at thirty, and at forty of a provider host's sixty an hour, and a busy day or hour can no longer leave any of your saved helpers untexted. After a full `npm run dev` restart a call reloaded from the file said SENDING for the rest of the call; since what was texted is memory only, it now says SMS: NOT KNOWN SINCE RESTART, and EXTEND HELP brings the real line back. A friend's call with a relay set up but no SAVE MY # said NO SMS RELAY; it now says NO SMS: SAVE MY # FIRST. A refused write of `config/ultra-help.json` (a locked or read-only file) refused SEND HELP and STAND DOWN with a 409; now the press takes effect at once, the terminal says so once (an error code, nothing else), and the box's status poll, the phone's own poll or the home-list poller's tick writes it again at least 15 s later, so a STAND DOWN made on the phone with no GEV tab open lands too. A dev-server restart in between (a POWER UP save, SAVE DIRECTORY) keeps the STAND DOWN and never reads the file back over it; a full `npm run dev` restart while the file still refuses the write reloads the call the file holds, which nothing in the app can prevent. A helpers file that could not be parsed read as empty, and the next save wrote that empty list over your helpers and number; it is now never written over (saving helpers, your number or the phone model answers 409 with a sentence until it is fixed by hand) while SEND HELP and STAND DOWN still work; once it is fixed the call it holds loads again, except for a package pressed meanwhile, and a byte-order mark left by a Windows editor is read rather than taken for an empty file. A peer whose position changed on every poll queued a street lookup per poll; it now holds one place in the lookup queue and the row ends at the newest position, and a street that lands after the peer has moved on sets only the address, never taking the row or its pin back (a row more than 50 m on reads its coordinates until its next lookup). PUBLISH clicked twice while GitHub was answering made two tokens and two directory entries; it now makes one.
- **Receiving a call.** A directory pull adds at most eight polled links to any one machine (`ULTRA_NETWORK_HOST_ENTRY_LIMIT`, the port ignored), so rows a directory invents for someone's machine cannot spend the requests that machine allows yours; a link you add by hand is never capped. A link flagged NOT IN DIRECTORY or MOVED in the middle of a call was no longer polled, so its STAND DOWN was never heard; it is now followed at its old, already-trusted address until the call ends, never at the new host. A call outlived its real end when the other machine dropped off the tailnet; what is left of it is now measured on that machine's own clock (the HTTP Date header on its answer), so it ends here when it ends there. A REMOVE the disk refused still ended the call its row carried; the call now ends only once the file is written. Two links to one person's call (one pasted by hand and the directory's, say) raised two rows, two cards and two texts; they now raise one, matched on the same machine and the call's exact window end, while another package on that machine, which is another person, still raises its own. The match survives a restart, and when the link carrying the row stops hearing the call, the row moves to the link that still does and ends with it rather than freezing at NEEDS HELP. A street lookup that failed was kept as the address for good; it is asked again a minute later. An ADD, SET NAME or RENAME saved while UPDATE HOME LIST waited on the directory was lost when the pull finished; it is now kept, and a pull whose own write is refused rolls back to the list on disk.
- **The phone and holder pages, and the box's voice.** On a phone browser from before 2022 (no `AbortSignal.timeout`) SEND HELP failed before it was sent and said "no connection"; it now goes, with the same 15-second bound from a controller, and that timeout reads as one. The phone link opened as `/cam/` (or with a doubled slash) polled and pressed the wrong address; it now works under its key whatever the spelling. The phone page keeps ten cards as the map's queue does, so a burst of messages no longer pushes the plea card off the screen; through an EXTENDed call only the newest plea is held back, the older ones ageing out like any other card, and after STAND DOWN the last one ages out too. A holder page whose link closed while they typed (STAND DOWN, the four hours, or the link switched off; the page cannot tell which, on purpose) used to replace itself with "not valid any more" and lose the draft; it now keeps the draft, says the call has ended or the link was switched off, and works again when the owner next asks for help, showing as many messages left this hour as the map allows. Its heading reads "Message <name>", which fits a helper as well as someone asking. The box no longer reads a new call for help aloud with bare coordinates and then says nothing when the street lands: the row still shows at once, and the voice waits for the address, six seconds at most.
- **The box's buttons say what happened, and its rows hold still.** A SEND HELP, STAND DOWN or any other press that got no answer from the dev server (stopped, or restarting after a save) showed nothing at all: the line kept the phone's position and SEND HELP looked unpressed. It now says HELP NOT SENT (STAND DOWN NOT SENT, or Not sent) and asks for the press again; nothing is retried by itself. That sentence, and SAVE DIRECTORY's own (refused, no answer, or saved and restarting), now stays on the status line for fifteen seconds through the polls, failed ones included; the next poll used to paint the phone's position, or an older refusal, over it. RENAME no longer locks the link box, and lets go of the form when the rename is refused or its row goes; a rename of a row just removed used to leave the form saying RENAME, with no way to paste a link. ANYTIME is unticked after the token it made, so the next token is not always open by accident. The help messages, tokens, home list, saved helpers and phone link are compared row by row, and only a row whose text or buttons changed is replaced, so the three-second poll no longer takes the keyboard focus off a button or swallows a click pressed across it (a call's distance changing as you drive repaints that call's row alone); a row that does change gives the focus back to the same button or link (OPEN IN SMS, TEXT BACK), without scrolling the box back to it.
- **GENERATE NEW TOKEN.** Owner request: the token button under SHARE HELP TOKENS reads GENERATE NEW TOKEN (it was NEW TOKEN), says GENERATING… while the token is made — a second press then is not a second token — and GENERATED for two seconds once it is, when it can be pressed again at once. A refusal puts it back straight away, with the reason on the status line.
- **POWER UP, the dev server and the docs.** POWER UP took an SMS relay value the relay would never use (a from-number without + and the country code, a gateway on a LAN or `*.ts.net` address over plain http, a user:password in the gateway address, an account SID with a dash), counted the relay as set, and the box said NOT CONFIGURED; it now refuses such a value with a sentence naming the rule, never the value, and a hand-edited `.env` value the relay cannot use reads as not set, so POWER UP and the box agree; its row keeps REMOVE (or its configured externally badge) and marks which value is saved but not usable, so a value saved before the rule can still be replaced or removed there. Every in-process restart of the dev server (a POWER UP save, SAVE DIRECTORY) armed another launcher watch — a 2 s timer, a PowerShell process scan and more stdout and exit listeners — and the watch then closed the first server rather than the live one; it is now armed once per process and closes the live server. The POWER UP setup card and the README said a help link lets its holder message you at any time; both now say a link is dark until you press SEND HELP unless its ANYTIME tick is on, the Anytime tick explains itself on hover, and the SEND HELP confirmation names that package's token holders rather than every holder. The docs said a received NEEDS HELP pin is never recorded; a package of yours with RECORD on does capture it among its surroundings (the caveat in the September 28 entry), and they now say so. The September 28 entry and the current-state notes said the poller takes four links at a time (four a tick, rising to sixteen in flight on a long list), that the `/network` answer reads no file (admission re-reads the token and device stores, on purpose), that PUBLISH leaves the rest of the directory file untouched (it is rewritten as 2-space JSON) and that a row can read a state no poll produces (a link whose owner switched NETWORK off reads LINK DEAD (404), the same answer as a revoked one); all four are corrected, and `.env.example` gives the relay's day as fifty with the last twenty kept for your own call, and its host-hour as sixty with the same twenty kept. The current-state notes also said a failed text is retried a minute later by itself and never counts toward the day; they now say EXTEND HELP or a new press tries it again, and a timeout keeps its place in the count.

Verified: `npm test` (`node scripts/run-unit-tests.mjs`) — 4,543 tests, 4,536 pass, 0 fail, 7 skipped, and both allocation probes pass (1 and 13 tests). New tests cover a full helper list texted after friends' calls spent their share, the SMS line after a full restart, a refused save and an unparseable helpers file that no longer refuse SEND HELP or STAND DOWN (and a byte-order mark read as a file), PUBLISH clicked twice, a moving peer holding one place in the lookup queue, the eight-link cap per machine, a flagged link followed to its STAND DOWN, a call ending on the other machine's clock after it drops off, a refused REMOVE, two links to one call, a failed street lookup asked again, owner actions kept through UPDATE HOME LIST, the phone page on an old browser and under `/cam/`, the plea card through a burst of messages, the holder page after STAND DOWN, the voice waiting for the street, rows and focus through the poll, RENAME, HELP NOT SENT, SAVE DIRECTORY's sentence, ANYTIME after a mint, POWER UP agreeing with the relay, one launcher watch across re-evaluated copies, the setup card and README on dark links, what RECORD keeps, and the docs' poll and SMS figures against the code. One of them failed about one run in five: a street lookup still waiting its second in the lane when the module was pointed at another checkout went out through the new checkout's fetch; it is now dropped, with a test of its own. The follow-ups add tests for a refused STAND DOWN surviving a fresh copy of the module and reaching the file from the phone with no GEV tab open, a helpers file fixed by hand, friends' texts across midnight leaving your share of the hour, two links to one call across a restart and a link that stops hearing, a late street lookup, the phone page through an EXTENDed call, the holder page's count, the box's focus kept without a scroll and a moving call repainting one row, a POWER UP relay row keeping REMOVE, and the docs' retry, restart and hourly figures. Format clean.

## September 28, 2026

**A box you are reading no longer jumps back to the top.** Scroll down inside the Ultra box or CCTV and, a moment later, you were back at the top — every time the rail re-measured, which for Ultra is every three seconds. The cause was not the panel painters: a layout pass has to drop each box's allocated height to read the height its content actually wants, and with that height gone the box stops overflowing, so the browser sends its scroller to 0. Putting the height back does not undo that. Measured before the fix: Ultra set to 875 px read 0, 0, 0, 0, 0 over the next eight seconds; CCTV set to 163 px did the same. Both rails now record where every scroller inside a box is sitting before they take any height away, and put them back once the heights are written — Ultra holds 875 and CCTV holds 142 across five passes. The right rail had carried a one-off version of this for the Display panel since before the change, with a comment naming the cause; that special case is kept and the same care now covers every box on both rails.

**An open box uses the whole screen, over the HUD, and the boxes stack like windows.** Owner ruling, 2026-09-28. Until now a box was squeezed into the gap the tactical HUD left it — the layout measured HUD furniture as an obstacle and shortened the lane, so opening a box gave you a tall tab and a short window. Now, the moment a rail has something open, that rail's lane becomes the screen itself less a two per cent inset at each end, and the open boxes draw over the HUD at the top and the bottom. Measured at 1600×900 with the tactical HUD on, the Ultra box went from the old 295 px lane to 798 px — 226 px higher and 259 px lower than the old corridor stopped, two and a half times the working area — and where it covers the title bar and the HUD corners, a hit test at those points lands inside the box, so it is genuinely in front rather than merely larger. The one thing still allowed to bound the lane is the map attribution, which may not be covered. Open boxes also stop halving the lane with each other: each takes the height its own content wants and they overlap, cascaded so a strip of every box stays exposed, and clicking any box brings it to the front and keeps it there until you click another. A box that is merely repainted never moves. Two consequences worth knowing. A raise slides the box you clicked down one 40-pixel step for each box it passes (at most 200 px with six open) and slides the one it passed up, because the box in front has to be the one that starts lowest or the box behind loses the strip you click it by; its size never changes. And that step is 40 px rather than something tighter because the deepest collapse button in the app sits 39.7 px below its box's top edge — any less and a box behind another could be raised but not closed. On the right rail an open box starts at y=308 rather than the 302 the HUD used to allow, because its own column of collapsed tabs is taller than the HUD was; the 2026-09-27 ruling keeps those tabs visible and clickable, and that wins.

**Two tokens are never the same token, at any number of users.** A token is thirty-two bytes — 256 bits — straight from the system CSPRNG, and that is the whole of the uniqueness argument: by the birthday bound the chance that any two of n tokens collide is about n² / 2²⁵⁷, so at a hundred billion people holding ten tokens each (a thousand billion tokens) it is about 2⁻¹⁷⁷, one in 10⁵³. There is no counter, no central registry and no coordination between installs, which is exactly what lets two people who have never met hand tokens to each other and still never clash. What that argument does rest on is the generator, so the generator is now policed: a draw whose bytes are all one value — the shape a CSPRNG takes when it has failed, or when a stub has been left in by accident — is refused and redrawn rather than handed out as a secret, and a mint that somehow produced a token this machine has already issued redraws too and then says so plainly instead of issuing it. The redraw loops for the record id and the home-list entry id are bounded for the same reason: against a generator stuck on one value they used to spin for ever rather than report the fault. A test draws a hundred thousand real tokens and checks that none repeats and each is a full 32 bytes, and another replaces the system generator with one returning a run of zeros and then of 0xff and checks that nothing is minted from either. While proving that, the feed and token caches turned out to key on the file's timestamp and size, and rotating a report key rewrites a file of exactly the same length. Two writes inside one clock tick were therefore indistinguishable and a retired key could still be admitted — nanoseconds did not save it either, because Windows hands out the same mtime for about fifteen milliseconds at a time. Both caches now use the file's own contents as the stamp: the read is a few kilobytes from the page cache and only the parse is skipped when nothing changed. The retired-key test had been passing on timing luck and failed about one run in five before this; it is clean over eight consecutive runs now.

**A help token is dark until you ask for help.** Owner ruling, 2026-09-28, and the rule the rest of this entry now sits under: holding one of your tokens tells the holder nothing and reaches nobody until you press SEND HELP. The page, what it says about your package, your number and the message box all answer the same `404 Not found` the rest of the time — so a token in someone's hands is not a standing line into your phone, it is a credential that comes alive when you ask and goes quiet when you stand down. One route is deliberately exempt: the location poll keeps answering `{"released":false}` on its twenty-second cadence, because a subscriber's own server reads a 404 as a dead link and backs off for ten minutes, and would then miss the call it is waiting for. A token ticked **Anytime** (off by default, on the NEW TOKEN form and as ANYTIME ON/OFF on every row, and shown in the row as ANYTIME or ONLY WHEN ASKING) keeps the older always-open behaviour for anyone you want to be able to reach you unprompted. Nothing minted before this reads as Anytime.

**SEND HELP: the people holding your help tokens see where you are, and only while you ask.** The Ultra Security Package box gains a SEND HELP block at the top and a HELP NETWORK section at the bottom, and the phone link page gains the same press. One press releases this phone's position and one incident word (THREAT, FIRE, MEDICAL or OTHER; on the desktop it comes from the FIND HELP select, on the phone from a four-way list beside the button) to every one of your help tokens marked NETWORK, for four hours, until STAND DOWN, whichever comes first; EXTEND HELP renews the four hours and refreshes the fix. It is a subscription, not a broadcast: the holder's own GEVC polls `https://<your machine>.<tailnet>.ts.net/ultra/help/<token>/network` every twenty seconds, gets `{"released":false}` every time until you press, and then gets exactly your name, latitude, longitude, when the release last changed, when it ends and the incident word — no free text, no reply channel, no camera, no picture, no history, no other access rides that route. Tokens minted before today read NETWORK off, so no existing holder gains your location by upgrading; the tick is on for a new token, and NETWORK ON / NETWORK OFF on any token row changes it. On the receiving side each call for help becomes one HELP MESSAGES row (`JEFF · NEEDS HELP · 10 Example St, Saint John, New Brunswick (45.2744, -66.0622) · 22:14`, with the distance from your own phone when it is known, and ENDED and the time when the window closes), with the plea composed on the receiving machine underneath it, spoken aloud by the same read-aloud tick, an OPEN IN SMS link that is addressed to nobody so the helper can forward it to 911 or a neighbour, a MAP button that flies the globe to an amber pin on the Your Devices layer, and REMOVE; the same card pops on that person's own phone link page within a second, vibrating on a pattern of its own and speaking the plea. Nothing is ever addressed back to the phone of the person in trouble. The same press also keeps the original Ultra SMS detail: your phone gets a SEND SMS TO n HELPERS card whose one tap opens the composer with all of your PREDEFINED HELP # numbers and the plea in it. HELP NETWORK is where the links live: SAVE MY NAME (what your holders see), ADD TO HOME LIST (paste a help link someone gave you; only https `*.ts.net` addresses and `100.64.x` tailnet addresses are accepted), rows showing name, host, DIRECTORY or MANUAL and what the last poll said (WATCHING, NEEDS HELP, LINK DEAD (404), UNREACHABLE, BUSY (429), NOT IN DIRECTORY, MOVED; a link whose owner switched NETWORK off reads LINK DEAD (404), by design the same answer as a revoked one) with RENAME and REMOVE, CHECK NOW, and a directory for groups: SAVE DIRECTORY takes the https address of one shared JSON file of `{ name, link }` entries, UPDATE HOME LIST merges every valid entry it holds, and PUBLISH MY TOKEN writes your own entry into it through GitHub's contents API when a write token is saved, or hands you the entry to copy or email when it is not. Finally, optionally, a real text message: with Twilio or your own https gateway configured under POWER UP → SMS RELAY, a call for help you receive is texted to your own cell and your own SEND HELP texts your saved helpers without a tap. **That relay costs you money, at your provider's per-message rate, for every message it sends**; with no relay configured nothing is sent by any machine and every sms: link still only opens a messaging app, as before.

How it works. A token record gains `network`, coerced from `network === true`, so anything older or malformed reads off. `GET /ultra/help/<token>/network` sits on the report listener beside the holder page: address budget (60 a minute), miss budget (20 a minute), then the same constant-time hash admission as the rest, and a token whose NETWORK flag is off gets the same uniform `404 Not found` without spending a miss, because a valid token simply has no such route. Admission re-reads the two small stores (`config/ultra-tokens.json` and `config/device-feeds.json`, each file its own cache stamp, so a revocation or a key rotation is never missed); past that the answer is built from memory and carries the phone's latest fix when it is newer than the one recorded at the press. The phone's own press is `POST /ultra/<key>/help` under the phone key, six a minute, `415` before the body is read, `413` over 4 KiB, `400` for anything that is not JSON, `409` when no position has ever arrived; a pocket tap cannot publish anything, since the button asks for a second tap within five seconds ("TAP AGAIN TO SEND HELP"). The desktop's own presses are `POST /api/ultra-help/release` and `POST /api/ultra-help/network`, which answer this machine's own page only and refuse edits under `vite preview` like the token routes. The release itself lives in `config/ultra-help.json`, so a restart keeps it and an expired one reads as null. The home list is a new file, `config/ultra-network.json`: other people's bearer tokens, each sealed with AES-256-GCM under the same write-once `config/ultra-tokens.key` with its own associated data, beside the token's SHA-256 hash, the base and the host; it is git-ignored, written only by an owner action through the credential-store path, refused by vite's `fs.deny` and by the device-feeds store guard in every URL spelling, and the poller never writes it at all. Decrypted links live in memory and are never painted, logged or sent to the page; only hosts are shown. The poller re-parses and re-checks each link against the tailnet rule immediately before the call, sends no cookie, no Referer and no Authorization, follows no redirect, gives up after five seconds, stops reading at 4 KiB, runs four a tick, rising to sixteen in flight on a long list, oldest-due first, and backs off from twenty seconds by doubling to ten minutes (a 404 waits ten minutes, a 429 one). Every field that comes back is treated as hostile: numbers must be real, finite, in range and not 0,0, strings are cleaned and capped, the incident must be one of the four words, and what is left of the window is measured on the peer's own clock (the Date header its server puts on every answer, or their `at` when there is none), then re-based on this machine's and clamped to four hours, with a two-minute margin for theirs, so a call whose machine drops off the tailnet still ends here when it ends there. The address under the position is looked up on the receiving machine through the existing Nominatim path, one request a second at most, and the row reads coordinates alone when that fails and asks again a minute later (not on every poll); the plea is written locally by the same sentence builder Send Ultra Help uses. Each episode is one inbox row, and rows still open are resumed at start-up, so a restart neither duplicates a row nor re-notifies. Two links to one call (one handed over by hand and the directory's, say) raise one row as well: the second follows the first quietly, matched on the same machine by the call's exact window end, so another package on that machine, which is another person, still raises its own. The map pin is the same Your Devices layer: `ultraNetworkPins()` is appended to `/api/device-feeds/positions` from memory, is never written to the device store and is never followed by the camera. One caveat worth knowing: because the pin is an ordinary device on that layer, a security package of yours that has RECORD switched on can capture it among the surroundings it saves under `config/device-recordings/`, so a friend's call for help can end up in your own recording like anything else the map was showing. The directory is read only when you click: https only (a github.com blob address is rewritten to raw), ten seconds, 256 KB, at most 500 entries, each entry judged on its own, duplicates by token hash dropped; a merge adds and renames but never deletes, flags an entry whose host changed as MOVED rather than following it (a rewritten host would hand that person's token to whoever rewrote the file), and marks entries that vanished as NOT IN DIRECTORY instead of removing them, so a maintainer's mistake or a hijacked file cannot wipe your list; a call already running through a link that gets either flag is still followed at the address it was trusted at until it ends, so its STAND DOWN is heard. A pull adds at most eight links to any one machine, counting the ones already polled there, so rows a directory invents for someone's machine cannot use up the 60 requests and 20 misses a minute that machine allows yours and get the real link refused in the middle of a call; a link you add by hand is never capped. PUBLISH keeps every other element of the file (the file is rewritten as 2-space JSON, so spacing and number spelling may change), never writes over a file that is not the expected JSON, and always answers with the entry for you to copy or email even when the write failed. Two things worth knowing before you rely on it. RESET TOKENS empties the home list as well as your own tokens — every link in it was sealed under the key that RESET deletes, so it cannot be opened or polled again; UPDATE HOME LIST brings back the directory's share of it, and links people sent you by hand have to be pasted again. And the group's directory is only as trustworthy as whoever can write to it: reading it tells them nothing, but a maintainer (or anyone who takes that file over) can add entries your machine will then poll and rename the ones you have, which is why a merge never deletes, never follows a host that changed, and shows you what it did. Polling happens in your own dev server, so you receive a call for help only while `npm run dev` is running — the box says NOT POLLED when it is not. Secrets stay out of everything: `.env` holds `ULTRA_DIRECTORY_URL`, `ULTRA_DIRECTORY_WRITE_TOKEN`, and either the three Twilio values or your gateway's URL and token, all read at call time so a save from POWER UP applies at once (a hand edit of `.env` still needs `npm run dev` stopped and started); the write token is sent only to `api.github.com`; the status poll carries a provider word, a host and configured-or-not and nothing else; and no token, hash, link, sealed blob, released position, name or phone number reaches a log line — the poller prints `[Ultra help] Network: n-<id> <STATE>`, the relay prints its provider word and a failure code, and the directory prints an HTTP status or one word.

Verified: `node --test` over `src/ultraNetwork.test.mjs`, `src/ultraSmsRelay.test.mjs`, `src/ultraTokens.test.mjs`, `src/ultraHelpServer.test.mjs`, `src/ultraHelp.test.mjs`, `src/ultraHelpPanel.test.mjs`, `src/ultraSecurityPackage.test.mjs`, `src/keySetupCore.test.mjs`, `src/tooling/viteBuild.test.mjs`, `src/data/deviceFeeds.test.mjs`, `src/deviceFeedsServer.test.mjs` and `src/worldFocus.test.mjs` together: 187 tests, 0 failures. They cover the two new pure modules against hostile input (public, loopback, RFC1918, link-local and `100.63`/`100.128` hosts refused as poll targets; links with query, hash, userinfo or the wrong length refused; directory documents that are not objects, hold 600 elements, name duplicate tokens or unreadable bodies; peer answers with strings for numbers, NaN, out-of-range coordinates, 0,0, a five-hour-old timestamp or a window already closed on their clock; the backoff ladder; the 200-entry and 500-element caps), the server against a temp source root with the outside world scripted through an injected `fetch` (the two answer shapes and their exact key order, the network-off 404 spending no miss budget over twenty tries, every budget and refusal sentence, the sealed home-list file written through the hardening spy with no token in it, the merge counts, the GitHub GET/PUT with `sha` keeping a foreign element and the one retry, the relay's Twilio URL, Basic header and form body, the cooldowns and the daily and per-host caps, that no SID, auth token or from-number is anywhere in the status, that a hanging relay never holds up the phone poll, and that captured console output over a whole episode carries only `n-<id>` and a state word), and the panel and markup against the fake document (every new id and label, the collapsed panel, the status-line priority, the recipient-free OPEN IN SMS, that a release row never offers TEXT BACK, the read-aloud sentences once each, and the map events). `node scripts/format.mjs --check` is clean across 403 adopted files and `npm run build` succeeds. The whole `npm test` run is 4,437 tests with 3 failures, none of them in this work and all three (the icon glyph subset, the Realtime tool-inventory drift, the FIRMS provider) failing before it: the four `src/standalone/startupChrome.test.mjs` failures that stood beside them were a gap in that test's own sandbox and are fixed here. `node scripts/check-package-boundaries.mjs` still stops at `weather-providers` (Rollup cannot resolve `@meri-imperiumi/eccodes-wasm`) before it reaches the ultra group, as before. Then it was exercised live on this machine, in Chrome against the running dev server, with the package's own saved position: a Network token minted from the box (its row reading NET, the note changing from "Nobody receives this yet"), SEND HELP behind its confirm, the release recorded for four hours with the holder count, the box's own plea painted from a real reverse geocode — "Please HELP you are close by, to <street address>, City of Saint John, New Brunswick / Nouveau-Brunswick (<lat>, <lon>) of victim in progress, fire thank you." — the same sentence reaching the phone's poll as a SEND SMS TO HELPERS card addressed to the saved PREDEFINED HELP # number, the holder route answering `{"released":false}` while quiet and exactly `{released, name, lat, lon, at, until, incident}` while live with no message, number, id or token in it, a token without Network answering 404 there while still working as an ordinary help link, STAND DOWN clearing it from both, the home-list form refusing a public, loopback, LAN, link-local or plain-http link and refusing the owner's own link, accepting a tailnet peer link and writing it sealed with no plaintext token in `config/ultra-network.json`, and the box left clean afterwards. What is still untried, and cannot be tried on one machine: a real second GEVC over a shared Tailscale node (the guard refuses a link whose token is the owner's own, so a peer cannot be faked), a real phone pressing SEND HELP, a directory file read or written on GitHub, and an SMS actually sent through Twilio or a gateway — those claims rest on the test suites, which drive the real routes and the real modules with the network scripted. So take the money plainly: the relay is charged per message by whoever carries it, and it is off unless you configure it. No secret is printed anywhere — not the relay's SID or auth token, not a gateway token, not the GitHub write token, not a peer's help link — and none of them appears in the status the box polls. Then an adversarial review ran over the whole feature — five lenses (security and SSRF, the server state machine, the two pages and the box, robustness, and whether the tests and these paragraphs tell the truth), each finding attacked by two independent refuters — and what it turned up was fixed. The one it confirmed outright was the worst: a phone report key that had been retired with NEW KEY, or belonged to a package since deleted, was still admitted, because admission consulted a map of every key this process had ever seen a fix from rather than the saved packages; worse, the new phone SEND HELP route fell back to "whichever package is first in the file", so a retired link could publish a position as another package's and stand a real call for help down. Admission is now the saved packages alone, that route serves only its own package, the desktop's SEND HELP no longer falls back either, and everything this process remembers under a key the store has stopped naming — position, camera command, picture, notify queue, host — is dropped the moment the store changes; a test rotates a key and pins that the old one answers 404 on the poll, the camera page, a release and a stand-down, while the new one works. Beside it: an in-process Vite restart used to stop the poller for good, because Vite builds the new server before closing the old one and the departing server's close handler switched off the timer the new one had just started (the timer now has an owner, and the test fires the handlers in that order); a reverse geocode that came back after the peer had stood down, or after the owner had removed the link, could resurrect the call for the rest of its four hours; an answer already in flight when REMOVE landed could still raise a row for a link that was gone; REMOVE and RESET TOKENS left a call for help amber on the map with no link behind it; a refused write to the home list left memory and disk disagreeing, so a peer the owner was told had not been removed came back on the next restart; the SEND HELP line could read SENDING for the rest of a call when the relay's own cooldown refused the repeat, and EXTEND HELP reset it; a busy home list could spend the whole day's SMS allowance, so the owner's own helpers went untexted (peer notices now stop ten short of the cap, which only the owner's own call may spend); a long home list was walked four at a time whatever its length, so a call could sit unseen for minutes (the batch now scales to cover the due list inside one poll period, up to sixteen in flight, oldest-due first); the phone page's SEND HELP had no timeout, so a stalled connection left both it and STAND DOWN disabled for good on the one page a person in trouble is holding (fifteen seconds now, and it says to press again); and in the box, a single failed status poll repainted from nothing — putting SEND HELP back, hiding STAND DOWN and saying nobody receives it while a call was running — RENAME quietly swallowed a pasted link, every refusal sentence was wiped by the next three-second poll before it could be read (they now survive fifteen seconds), the publish picker was rebuilt under the owner's finger every three seconds, and RESET TOKENS left a "published" marker pointing at a token it had just deleted. One finding was left alone on purpose: the reverse-geocode queue is one lane, a second apart, so the owner's own plea can wait behind a queue of peers' addresses. A priority lane was written and then reverted — it cost a cached address and made the poller geocode the same spot twice — and with one refuter already refuting the finding, the honest state is that it stands unfixed rather than traded for a regression. Two things the live pass caught and fixed. The four `src/standalone/startupChrome.test.mjs` failures were a gap in that test's own sandbox, which had never been given the Ultra panel initialiser the standalone entry calls: it is stubbed now beside the two that were already there, counted on the side rather than pushed into the event list the assertions read by position, and one line pins that the box goes down with the shell so its poll and its map events cannot outlive it — the suite's seven failures are three. And the sticky title of a left-stack box was 92% opaque, so the brightest scrolled line still read through the letters of "ULTRA SECURITY PACKAGE" once the box grew long enough to scroll; the header is now fully opaque and its lower band is exactly the header's own margin, so a row sliding under it is covered to that edge and not shaved. Nothing was committed and nothing was pushed to the repository.

## September 27, 2026

**Share help tokens: a link that lets one person reach your phone.** The Ultra Security Package box gains two sections. SHARE HELP TOKENS, at the bottom, mints any number of tokens (NEW TOKEN, with a name for the holder and SMS and Voice ticks; a package choice appears only when more than one security package is saved) and lists them with SHARE, SMS ON/OFF, VOICE ON/OFF and REVOKE; a revoked token stays in the list dimmed, with its message count, until REMOVE or REMOVE ALL REVOKED. SAVE MY # stores your own number, which a holder sees only through a token marked SMS. A token whose package was since removed under POWER UP is marked PACKAGE REMOVED and offers only REVOKE and REMOVE, because its link answers 404. SHARE opens a box with the link (`<listener>/ultra/help/<token>`: the same address the phone link uses, https over Tailscale or http on the LAN) and COPY LINK / COPY TOKEN / HIDE; the box is painted only by that click, never by the status poll, so the poll can neither wipe nor re-show a link, and the plaintext is nowhere but in that box until HIDE. HELP MESSAGES, directly under the status line, lists what holders sent (time, token name, the holder's name or "someone", the text, a position when they shared one) with READ, TEXT BACK (only when the holder gave a number the server accepted as +E.164; it is an sms: link, which the desktop hands to whatever routes those, such as Windows Phone Link) and REMOVE, an unread count that also takes over the status line as "HELP · n NEW", and a "Read new help messages aloud" tick that speaks new messages through the browser's speechSynthesis (messages older than ten minutes at page load are never replayed). Nothing on the desktop sends an SMS; every sms: link only opens a messaging app. The holder opens the link and sees only "Ask <package name> for help", a 500-character message box, an optional name, an optional reply number (refused before sending unless it carries its country code, since the server would otherwise drop it silently), a "Share my location with this message" tick (one fix, 15 s), Send help message, and a footer saying the owner can switch the link off; with Voice, a Dictate button (the browser's SpeechRecognition, on the holder's own device, only on the https link; the page says "Dictation needs the https link (Tailscale)" otherwise) and Read it back; with SMS and a saved number, "Text <name> directly". A sent message reaches the phone link page on its next 1 s poll: the page vibrates, speaks it once the page has been tapped (the Sound on button, or any tap), lists it above the video with a Map (geo:) link and Text back or Open in SMS, and counts unseen messages in the tab title; the same message is in the box whether or not the phone has taken it.

How it works. A token is `uht1.` plus 43 base64url characters (256 random bits); the dot keeps it from ever passing as a phone key, and a phone key can never pass as a token. `config/ultra-tokens.json` holds each token's SHA-256 hash and the token itself sealed with AES-256-GCM (the record id as associated data) under a write-once, machine-local key in `config/ultra-tokens.key`, made on the first mint and read back before use; both files are written only through the credential-store path (owner-only permissions before the bytes land, atomic rename), are git-ignored, are refused as files by the device-feeds guard in every URL spelling and by vite's fs.deny, and hold no phone key: a token records the package's id, so NEW KEY does not break it. `config/ultra-help.json` now takes the same credential-store write and holds your shareable number beside the saved contacts, plain, since it is the datum you chose to hand to SMS holders. Losing the key file does not stop existing links (admission is by hash); it stops SHARE and NEW TOKEN until every live token is revoked (or RESET TOKENS is pressed), after which the next NEW TOKEN makes a fresh key; a key file that is present but not a key is never overwritten: fix it or RESET TOKENS. A store that cannot be parsed refuses every link and every token action (mint, reveal, edit, revoke, remove, purge) with "Not saved: …" until RESET TOKENS; your number, the contacts and the inbox are other files and still save. RESET TOKENS deletes only `config/ultra-tokens.key` and `config/ultra-tokens.json` (the inbox and your number stay) and refuses, with a plain sentence, when a folder sits at either path. The owner routes, `POST /api/ultra-help/tokens` (mint, reveal, edit, revoke, remove, purge, reset), `/number` and `/inbox`, answer only this machine's own page (loopback socket, local Origin, no forwarding headers, same-origin fetch) and `403 Editing is available under the dev server only` under `vite preview`; the owner status never carries a token, a hash or a sealed record, only an eight-character fingerprint; `GET /api/ultra-help/status` now answers like `/`, which the box had been polling and getting 404 for. On the listener, `/ultra/help/<token>` (page), `/status` and `POST /message` admit the token by shape check, one SHA-256 digest and a constant-time compare against every record with no early exit; unknown, revoked, malformed, orphaned (package removed) and unreadable-store all answer the phone routes' `404 Not found`; each address is held to 60 requests and 20 misses a minute (`429 Wait`), each token to one message per 10 s and 20 an hour, counted on accepted messages only, and the message body to 4 KiB of JSON (415/413/400 before anything is stored). The page carries no data at all (CSP `default-src 'none'`, `Referrer-Policy: no-referrer`, no-store), and `/status` gives the holder the package name, the two flags, the number when SMS is on, and how many sends remain; never a position, a camera, a contact or another token. Accepted messages live in memory and in `config/ultra-inbox.json` (no owner secret, newest 100, written within a second of a change: made through the credential-store path so it is owner-only like the other stores, then written in place), and on a per-package notify queue (20 deep) that `GET /ultra/<key>` now drains beside the one-slot camera command as `{ command, notify }`, so a queued camera switch and a help message arrive together; a page that reads only `.command` keeps working. Text is cleaned before it is kept (control characters out, whitespace runs collapsed, 500 characters), a holder's number is kept only as +E.164, and a position only when both coordinates are finite, in range and not 0,0; every render in the box and on the phone page is textContent. No SMS gateway exists. Dictation is the holder's browser's own speech recognition, and Chrome sends that audio to Google's speech service as it does for any site; the transcript is simply the message the holder chooses to send, and nothing else leaves either device. The OpenAI Realtime tools are untouched. Server logs never contain a token, a hash or a link.

Verified: `src/ultraTokens.test.mjs` (19 tests: token shape, seal/open, constant-time lookup, store and inbox normalisation, text cleaning incl. zero-width and non-string input, budgets, sms: links, address rule, and that the module loads without Buffer or crypto), `src/ultraHelpServer.test.mjs` (9 tests against a temp source root: mint with the key file and hardening spy, reveal/edit/revoke/remove/purge/number, no-key / key-invalid / unreadable semantics, owner admission and the preview 403, the ten uniform 404 spellings and the exact holder headers, messages and the inbox file, the budgets with a fixed clock, the phone poll's `{ command, notify }`), `src/ultraHelpPanel.test.mjs` (fake document: the reveal-box contract, status-line priority, textContent-only rows, TEXT BACK only for +E.164, read-aloud once per message) and `src/ultraHelp.test.mjs` (its markup pin now names every id of the two new sections and their order in the box) pass together with `src/ultraSecurityPackage.test.mjs` (50 tests, 0 failures; the server suite also pins the orphaned flag and 409, the fresh key after the last live token is revoked, and the preview 403 on `/inbox`); the never-served pins in `src/ultraSecurityPackage.test.mjs` and `src/tooling/viteBuild.test.mjs` cover the new file names; `src/deviceFeedsServer.test.mjs` gains a raw-socket test that every spelling of `/ultra/` reaches the phone routes and that a refused report's warning blanks key-sized path segments and caps the tailnet login it repeats. `node scripts/format.mjs --check` is clean and `npm run build` succeeds; `node scripts/check-package-boundaries.mjs` is still red at `weather-providers` (Rollup cannot resolve `@meri-imperiumi/eccodes-wasm`) before it reaches the ultra group, as before this change; the `ultra-help-provider` group was run on its own and passes. The box takes its sms: link builder from `src/ultraHelp.mjs`, so the browser bundle no longer carries `src/ultraTokens.mjs` or a `node:crypto` stub. Exercised live on this machine, against the running dev server, in Chrome: a token minted from the box (key file and sealed store written, the status poll never carrying the token), the holder page opened on the listener (headers as specified, "Ask Samsung for help", "20 more this hour", the "Text Samsung directly" link once a number was saved), a message typed with a name and a reply number and sent ("19 more this hour", the button held for the cooldown), the phone link page popping the card on its next poll (vibrate call, "Text back" to the holder's number, "(1) Ultra phone link" in the tab title, "Sound on" offered), the box showing "HELP · 1 NEW" with the row and TEXT BACK, SHARE painting the link and two polls leaving it alone, HIDE, NEW TOKEN, READ, REVOKE (the link answering 404 at once), then RESET TOKENS. Not tried: a real phone, `tailscale serve` end to end (the link is built from its address), and vibration or speech on a handset. A long left-stack box used to paint its scrolled rows straight through its sticky title; the header now has a backing that also covers the scroller's padding above it and the margin under it. An adversarial review then ran (five finders: security, server correctness, client and pages, robustness, tests-and-docs truth; two independent refuters per finding) and what survived was fixed: the inbox and token rows' compact-button rule lost to the panel's own full-width rule, so every READ / TEXT BACK / REMOVE and SHARE / SMS / VOICE / REVOKE stacked on its own line (the rule now carries the panel id); "revoke the existing tokens, then mint again" was a dead end with the key file missing because revoked records still blocked a fresh key (only live tokens do now, and the key-invalid refusal says "fix the file or RESET TOKENS"); `/inbox` did not honour the preview read-only rule the docs promised (it does); RESET TOKENS answered a bare 500 when a folder or a locked file sat at either path (it refuses with a plain sentence first, removes the key before the store so a half-reset leaves a state a second RESET clears, and the owner routes' generic 500 now prints the error code to the terminal); a token whose package was removed still looked live and SHARE handed out a link that only 404s (the row says PACKAGE REMOVED with REVOKE and REMOVE only, reveal answers 409); the status shipped 50 inbox rows but counted unread over 100 (every kept row ships); unticking "Read new help messages aloud" left queued speech talking (it cancels); an Enter on the empty SAVE MY # field silently cleared the saved number (it does nothing; CLEAR MY # is the way); the holder page kept saying "Listening…" after dictation ended and silently lost a reply number typed without its country code (it says so and refuses to send until fixed or emptied); the phone page hid Sound on until the first message and never armed sound on an ordinary tap (the button is there from the start and any tap arms it), queued unspoken messages without bound (last ten), restored a stale status line over a camera start (it restores only its own text), and built its card after the vibrate and voice calls (the card comes first, so a refusing voice cannot hide it); holder text made of zero-width characters or a non-string body passed as text (both are empty now). From the security lens: the listener dispatched to the phone routes only on the exact spelling `/ultra/…`, so `//ultra/help/<token>` (a base pasted with its trailing slash), `/Ultra/…` (dictation) or a percent-encoded first segment fell into the report route, whose refusal warning printed the whole path, token included (the listener now folds a doubled leading slash, decodes and case-folds the first segment before dispatching, and the refusal warning blanks every key-sized path segment); the miss-budget warning and that same refusal warning echoed a `Tailscale-User-Login` header of any length from any socket, letting a LAN device sign the owner's log as a tailnet user (both read it only on the loopback proxy socket, printable ASCII, 80 characters); the inbox file was written plain, which on Windows meant every local account could read holders' numbers and positions or plant a message the box would read aloud after a restart (it now goes through the credential-store path like the other stores); and TEXT BACK / Text back linked to a stranger's number without ever showing it (the number is in the row and the card, and in the link's title). Two more security findings were judged and left as they are, with the bound written into the README: a store or key file planted before the first mint by another local account is trusted, and the encryption cannot defend against an account that can write to this checkout at all, since such an account could change the code itself. Docs corrected in the same pass: dictation is the browser's speech recognition (Chrome sends the audio to Google), TEXT BACK on the desktop opens whatever handles sms: links, the link is https over Tailscale and http on the LAN, the inbox is written within a second, and only token actions are refused by an unreadable store. Keep in mind: the token travels in the URL like the phone key, so it lands in the holder's browser history; without `DEVICE_REPORT_PUBLIC_BASE` the link is a LAN address that works only on the same network (COPY TOKEN lets you hand the base separately); the encryption defends against a copied or committed store, not against an account that can read both files; address budgets, cooldowns and undelivered notify items live in memory and reset with the dev server (the inbox file keeps the messages); and Send Ultra Help still asks the phone to text, as before, unchanged by this.

**The LLM box is "LLM Risk & Truth", a member of the left stack; Data Layers, Sea Temperature and Scenes move to the right.** The LLM box used to be a free-standing panel pinned to the bottom-left corner with its own show/hide button (which the accordion did not know about), its rows clipped to half the screen: with several model keys the model blocks ran into each other. It is now a collapsible panel of the left stack like the others, titled LLM RISK & TRUTH (LLM when collapsed), with the shared collapse button and the same 176 px tab, ordered first; the Ultra Security Package sits under it, CCTV under that. Each model still has its own input, buttons and log; the blocks stack top to bottom and scroll inside the panel, whose height comes from the stack's corridor, so they never overlap. The panel is hidden by the modes that hide the other boxes (clean view, recording, scene playback, cockpit) and is one of the panels cleared on entering the cockpit; "llm", "ask" and "risk and truth" open it by voice. Data Layers, Sea Temperature and Scenes now live on the right rail with Context and Display: Data Layers first, above the Display panel the layout prepends at runtime; each takes the rail's allocation and scrolls inside it, collapses to the rail's tab width, and is hidden with the rail in cockpit mode. `src/tooling/panelPlacement.test.mjs` pins the placement and the LLM box's chrome. Verified in Chrome with three stubbed model rows (no model called): the rows stacked at 403, 483 and 574 px without overlap, the header button collapsed the box to 50 px and reopened it, the collapsed tab measured 176 px like Ultra and CCTV, and Data Layers opened at the top of the rail.

**The phone link puts the phone on the map with no app.** The Ultra Security Package's phone link (`https://<this machine>/ultra/<key>/cam`, the page the phone's browser opens for the camera) now also sends the phone's position: the browser's own location service, posted as a report every time the fix changes and at least every 20 s, with accuracy, altitude, heading and speed, and the page keeps the screen awake while it is open. The page says what it is doing ("Position sent 10:42:05 (±8 m)", "Location blocked: …", "Position not sent: no connection to the map"). Nothing has to be installed or configured on the phone beyond opening the link and allowing location; the tracking apps (Traccar Client, OwnTracks, GPSLogger, Overland) keep working as before. The Ultra box shows the link as soon as the package is saved (it used to wait for a first report, which the link is what produces), and the Samsung card's instructions name it first. This is what was missing while the Z Fold never appeared: no report had ever reached the app, because the tracking app on the phone was never sending.

**The tabs stay in reach while boxes are open.** With the tactical HUD on, the right rail hid every collapsed tab the moment one box opened, so a second box could not be opened at all; the left stack hid its collapsed tabs in the same way whenever the open boxes outgrew the corridor. Both rails now keep every tab visible and clickable in every mode, and open boxes scroll inside their share. The policy function that decided the hiding answers "no" for every HUD layout, and the rules that hid the tabs are gone.

**Every open box stays open, on the right rail as on the left.** The right rail used to collapse a box the moment a second one opened whenever the pair would not fit (and, with the tactical HUD on, collapsed every box after the newest); the left did the same except for the AI and Ultra boxes. Neither rail auto-collapses a box any more: boxes opened together share the corridor, the newest first, and each scrolls inside its share. The release path for a box an earlier version collapsed (`layout-auto-collapsed`) remains. The rail tests now pin the sharing rather than the collapsing.

**The HUD's bottom-right detail block sits at the very bottom, above the POWER UP chip.** Its GSD / ALT / AIS lines used to end 124 px from the bottom (tactical and operator HUDs) or 180 px (the base rule), holding the right rail's corridor short; they now sit just above the POWER UP chip (`calc(0.9rem + 2.6rem)` from the bottom), so the rail runs further down and the radio controls under the Scenes tab expand into the room that frees. The bottom-left block and the cockpit's own offsets are unchanged.

**Radio shows below the Scenes tab, only when selected; the AI box and Ultra stay open together; the LLM box is "AI Risk & Truth Assessment".** The Internet Radio controls lived inside the Context box and opened it whenever they opened. Radio is not a box of the dashboard any more: it has no tab in the rail's list and is not in the rail at all. It stays out of sight until it is selected (the radio control in the Context header, "radio" by voice, or a share link), then its controls appear at the bottom of the right rail, below the last tab (Scenes), taking the rail's allocation and scrolling inside it, with a − button that puts them away again; selecting it does not hide the rail's tabs. The radio icon in the Context header now opens those controls directly, there, and closes them when pressed again; it no longer pops the compact controls out under the Context tab; the compact radio controls in the Context header are unchanged. On the left, the AI Risk & Truth Assessment box and the Ultra Security Package are never auto-collapsed to make room for each other: each takes its share of the corridor and scrolls inside it, so both can be open at once. The LLM box is renamed AI Risk & Truth Assessment, in POWER UP's wording and in the voice aliases ("ai risk", "risk and truth assessment") too; its tab carries the full name as well, on two lines inside the same 176 px tab, with the collapse button kept at its full size.

**One expand/collapse button for every box.** The right rail's boxes (Display, CCTV, Context) showed ◀ / ▶ while every other box showed + / −, so the rail read two ways once Data Layers, Sea Temperature, Scenes and the LLM box joined it or sat beside it. Every collapsible box now uses the Data Layers button: + to expand, − to collapse, the same 22 px button (the Display box's was 20 px). The cockpit's own launcher arrows are unchanged.

**OpenRouter defaults to NVIDIA: Nemotron 3 Ultra (free), and every LLM key has a MODEL box in POWER UP.** `OPENROUTER_MODEL` now defaults to `nvidia/nemotron-3-ultra-550b-a55b:free` (OpenRouter's id for "NVIDIA: Nemotron 3 Ultra (free)", read from its model list on September 27, 2026) instead of `openai/gpt-5.2`. Under POWER UP each LLM key (NVIDIA NIM, xAI Grok, Anthropic Claude, OpenRouter) shows a MODEL box beside the key: the id that provider is asked for, saved as `NVIDIA_MODEL`, `XAI_MODEL`, `ANTHROPIC_MODEL` or `OPENROUTER_MODEL`. It is optional: an empty box means the provider's default, shown in the placeholder, and it never decides whether the key counts as set; a model in use is shown in the box's placeholder because a model id is a choice, not a credential. OpenRouter's box suggests its free Nemotron models (Ultra, Super, Nano Omni, 3.5 Lightning) and the paid Ultra and Super, and any id OpenRouter lists may be typed. A test keeps each box's default equal to the server's (`server/providers/llm/ask.js`). The Custom LLM slot keeps its required `CUSTOM_LLM_MODEL`.

**A recorded device shows its saved route on the map.** A device with a recording (the Ultra Security Package by default) now carries the route its daily files hold as a line under its live trail: `GET /api/device-feeds/track/<id>?days=N` (this machine only, like `/positions`) reads the last N daily files (30 unless asked, at most 366), takes one point per saved line from the `target` the server checked that line against, sorts them oldest first, drops a fix that did not move 3 m from the one before it, and thins anything longer than 4,000 points evenly, keeping the last. Only positions come back, never what was recorded around them. The map asks for the route once per device and again only when the recording has grown: the `/positions` poll now says, per device, how many days are saved and when the newest file was last written (`history: {days, lastAt}`), and the layer refetches when `lastAt` changes. The line is the device's own colour at half strength, 3 px, clamped to the ground; the live trail (2 px, brighter, in-memory since the page opened) draws over it. A device whose recording is removed loses the line. Verified: 3 saved lines over 2 days came back as 2 points, a day filter as 1, a recorded camera's name never appeared in the answer, and the layer test drew, kept, redrew and removed the line as the poll's `lastAt` changed.

**The report listener can speak HTTPS.** A phone's browser opens its camera only on a secure address, so the Ultra camera page cannot get a live picture over plain `http://100.x.y.z:44173`; the phone's own browser says so on the page. With `DEVICE_REPORT_TLS_CERT` and `DEVICE_REPORT_TLS_KEY` pointing at a certificate and key (with Tailscale: enable HTTPS in the tailnet's DNS settings and run `tailscale cert <machine>.<tailnet>.ts.net`), the listener serves https instead, and `DEVICE_REPORT_PUBLIC_HOST` puts that name first in the card's addresses; both files must read, or it stays on http and logs why. `.env.example` describes all three. The Ultra help's idea of "our network" now includes Tailscale's 100.64.0.0/10, so a phone that reports in over Tailscale is tried for a camera app's usual snapshot addresses too, and the camera link accepts an https base.

**Through Tailscale instead of through the firewall.** `tailscale serve --bg --https=443 http://127.0.0.1:44173`, run once on this machine, makes Tailscale's own process take the phone's connection and hand it to the listener over loopback: no firewall rule for the port, a real certificate (Tailscale issues it once HTTPS is enabled in the tailnet's DNS settings), and an address the phone's browser treats as secure, `https://<machine>.<tailnet>.ts.net`. `DEVICE_REPORT_PUBLIC_BASE` set to that address puts it first on the card, verbatim. Behind that proxy the socket is loopback, so the Ultra help reads the phone's address from the forwarded header instead.

**Found while testing:** nothing from the phone ever reached the listener because Windows Firewall had no rule for the port and its Public profile, which a Tailscale adapter falls under, blocks `node.exe` inbound by default. The rule to add is in `.env.example` and the README; the listener itself answered on the Tailscale address from this machine throughout. The last position the app holds for the package is still the one the September 23 test sent, and every recorded line since carries that position with nothing found within its 2 km.

## September 26, 2026

**Ultra Security Package box.** A collapsible panel on the left stack, next to Data Layers, CCTV, and Sea Temperature. It talks only to the phone already paired as an Ultra package. Front, rear, and inside-fold camera buttons follow the handset. The list is a generic cell, Apple iPhone 15 through 17, Google Pixel, Motorola, Oppo, Vivo, Xiaomi, Galaxy S26, S22 Ultra, Z8, Z3, and Z Fold. A fold offers the inner camera. The older S3 choice is now the Z3, and the older S6 choice is the generic cell. Find Ultra Help uses the phone's last fresh position, rejects a stale, unclassified, or repeated incident, and lists published police and fire stations plus numbers you saved. Send Ultra Help asks that phone to text only the numbers you tick: "Please HELP you are close by, to {place} of victim in progress, {type} thank you." The CCTV catalogues are unchanged. A phone forwards its camera without a picture address: open the link in the Ultra box on the phone. That page sends live video, about twelve frames a second, and the box plays it as a motion-JPEG stream. An app that already serves a still or motion-JPEG on port 8080, 4747, 8081, or 8888 is pulled from the address the phone used to report in.

**Wind, observed weather, and cyclone advisories.** Ported from upstream as their own layers, without the CCTV rewrite that shipped in the same upstream commit. Rain radar, satellite clouds, and lightning come from NOAA nowCOAST. Wind comes from GFS and ECMWF IFS. Cyclone advisories come from the National Hurricane Center. The Canadian, US, and international camera packs, private cameras, and traffic-over-CCTV compositing are unchanged. Radar's share token is `h` here because `v` is already the device-feed layer.

## September 23, 2026

**Fire perimeters, and MODIS in Active Fires.** Ported from upstream without replacing this fork's cameras, traffic, or device feeds. A new Fire Perimeters layer draws current NIFC WFIGS outlines (keyless, cached five minutes, share token `p`) and links a selected incident to InciWeb when the names match. Active Fires now also requests MODIS NRT beside the three VIIRS sources. The layer is off until you turn it on.

**The recording distance is the owner's choice: 1, 2, 3, 4, 5, 10, 15, 20, 25, 30, 40 or 50 km.** A recording device (any device with RECORD on, the Ultra Security Package by default) used to save everything the map knew within 50 km of it; the RECORD EVERYTHING WITHIN line on its card now carries that distance as a choice, 50 km unless the owner picks another, so nothing already saved changes. The choice is kept with the device (`recordKm` in `config/device-feeds.json`; a value that is not one of the twelve falls back to 50), the map's recorder gathers only what lies within it, and the server, which re-checks every record against the position it knows, keeps only what lies within it too; each saved line says which distance it was taken at. The card's RECORDING line reads "within 5 km" once something has been saved. Verified in Chrome: the twelve choices are offered, 5 km saved and came back, and the device layer was told 5.

## September 22, 2026

**A phone reports straight to the app: no Traccar server, no OwnTracks Recorder.** GPS Tracking Devices and the Ultra Security Package have a first connection method, **Reports to this app**. Nothing is asked for: the phone's own tracking app sends its positions here. Traccar Client (its OsmAnd protocol: `lat`, `lon`, `timestamp`, `speed` in knots, `bearing`, `altitude`, as a GET or a POST with an empty body), OwnTracks in HTTP mode (`{_type: "location", lat, lon, tst, vel, cog, alt}`, answered with the empty array it expects), Overland (a batch of GeoJSON features, the newest counts) and GPSLogger's custom URL (`speedMps=%SPD`, since its speed is metres a second) are all read; any other JSON with a point in it is too. Saving such a device mints its key, 32 random bytes, which is its whole login: the card shows the key and the addresses this machine answers on, in the words each app wants (Traccar Client: server URL `http://192.168.2.15:44173`, device identifier the key; OwnTracks and Overland: `http://192.168.2.15:44173/<key>`), and a NEW KEY button retires the old key at once. The address and login boxes are gone from the card for this method. Reports arrive from the phone, not from this page, so the report route is the one route not behind the loopback gate: it is admitted by the key alone (compared in constant time), answers nothing but "taken" or "not found", takes at most 64 KB, and can only put a position in. Because the dev server listens on localhost, the route is also served on its own small listener, `DEVICE_REPORT_PORT` (default 44173, the app's port with a 4 in front; `DEVICE_REPORT_HOST` default every interface), which serves that route and nothing else (`/api/device-feeds/status` on it is not found), opens when the first reporting device is saved and closes when the last is removed or the dev server stops, and says so in the card if the port is taken. A buffered batch flushed from the phone in the wrong order cannot move it backwards: the newest fix wins. The newest report is kept on disk beside the device's recordings, with their permissions, so a restart shows the phone where it last was. The map layer, follow, and the 50 km recorder are unchanged: the recorder is checked against the reported position exactly as against a polled one. The `phone-app` bridge note now points here first. Verified on the running dev server: a Traccar Client-shaped POST on port 44173 and an OwnTracks-shaped POST on the app's route both placed the device, a wrong key and any other path on 44173 answered 404, and the card read LIVE · reporting in. What to keep in mind: the listener answers on every interface so a phone on your Wi-Fi or VPN reaches it; never forward it, or the app's port, on a router. The README's security list and `.env.example` say the same.

**One dev server per checkout.** Stopping `npm run dev` on Windows ended npm and its `cmd` wrapper but not the Node process that is Vite, so every restart left a server running and the next one moved up a port: nine were found holding 4173 to 4181, and `npm run dev` printed "Port 4173 is in use, trying another one..." eight times. A new plugin, first in the server's list (`server/standalone/single-instance.js`), does two things. At start-up it reads the pid the last dev server of this checkout recorded (`node_modules/.vite/gev-dev-server.pid`), and if that process is still alive and its command line shows it is Vite, stops it and waits for it to go before the port is taken; any other process, or a dead pid, is left alone. While running, every two seconds it checks that every process in the chain that launched it is still there (cmd, npm, the shell, the terminal: recorded once at start-up from the process table, up to the session's root; a stop from a tool or a terminal can kill any one link and leave the rest) and, when its output is a pipe rather than a terminal, that the pipe's reader is still there (an empty write, which shows nothing, gets the EPIPE a closed reader answers with); on Linux and macOS an orphan is re-parented, which counts too. When any of that fails it closes the server and exits, three seconds at most. Vite would close itself when stdin ends, but a piped stdin is never read, so that never fired, which is how the servers were left behind; it is not read now either, because under some tools stdin is already at EOF when the server starts and reading it would end the server at once. `vite build` never runs it; `GEV_DEV_WATCH_DEBUG=1` prints the chain it watches. Verified: a recorded process was stopped in under a second; a server whose launcher, or the launcher's launcher, was killed exited within two seconds. What it cannot see: a launcher that stops reporting a command but keeps every process and pipe alive, which one automation tool does; that server is stopped by the next start instead, so no port drifts. Servers started before this change are not recorded, so the ones already running have to be stopped once by hand.

## [0.2.0] — 2026-09-22 — Country Ground Truth Assessments

Release of this fork's work since v0.1.1: the entries dated September 8 to September 20, 2026 below.

## September 20, 2026

**No maximum on the vehicle traffic drawn.** The street-traffic layer used to stop at 6,000 vehicle dots and 400 congestion heat-lines per view, sharing the dots out between roads when a view wanted more. Both ceilings are gone: every road in view carries the full count its length, the zoom level, the density setting and TomTom's congestion reading call for, and every slow or jammed road gets its heat-line. The fair-share allocator that divided the old ceiling went with it. Measured in headless Chrome at the highest density setting: Manhattan at 2,500 m drew 5,612 dots and Tokyo at 2,900 m drew 5,285, both at the same 36 to 38 frames a second as a few hundred dots. Unchanged: the daily TomTom tile budget (`TOMTOM_DAILY_TILE_BUDGET`, which guards the account's free quota), the 8 km altitude above which the layer is off, and the roughly 5.5 km box around the look-at point that roads are loaded for.

**Country Ground Truth Assessment reads Eurostat for the European countries.** Thirty-eight countries (the EU's 27, Iceland, Liechtenstein, Norway, Switzerland, Bosnia and Herzegovina, Montenegro, North Macedonia, Albania, Serbia, Türkiye and Kosovo) are now assessed from Eurostat's table of police-recorded offences by category (`crim_off_cat`: 25 categories of the International Classification of Crime, counts and rates, yearly since 2008), laid over what the same country reported to the United Nations and the World Health Organization's estimate. One more public, keyless request per country per day; if Eurostat does not answer, the country is still assessed from the UN as every other country is. **1. Incidents left out of totals**: a category against the parts listed under it (sexual violence is rape plus sexual assault: Sweden 2024 reports 21,207 and its two parts add to 20,617; a part that exceeds its whole is a finding too), beside the UN checks (Germany 2020: 2.2% of sexual-assault victims told the police). **2. Use of "other"**: the table has 25 named categories and no "other", and the report says so. **3. New categories and partial data**: categories that begin years after the table does (France: fraud, corruption, money laundering and computer offences from 2016, the environmental offences from 2020), categories whose figures stop (France's kidnapping figures stop in 2016), categories with no figure at all for the country, years missing inside a series, and a count that moves by two fifths or more in one year, said once per category with how many other years did the same (France's drug offences: 7,483 in 2015, 241,887 in 2016). **4. Incorrect numbers**: every category's rate implies a population, which must be the same whatever the crime; the police homicide rate against the WHO's interval; and the homicide count in Eurostat against the one in the UN series for the same country and year (Germany 2024: 694 and 779, apart in each of the four years before too). That last one is reported as a fact about two publications, once, with the caution that the two publishers may not define or count a homicide the same way; it is not counted five times and not called an error. The United Kingdom is read from the UN instead: Eurostat lists England and Wales, Scotland and Northern Ireland separately and stops in 2018. Kosovo, which the UN's table does not list, is read from Eurostat alone and the report says which checks it therefore lacks. Ukraine stays left out. The adapter is `server/providers/regional/eurostat-ground-truth.js`. The UN country-name table also lost its HTML character references ("T&#252;rkiye" now reads Türkiye).

**Country Ground Truth Assessment now runs for every country except Ukraine**, which is left out at the operator's instruction (the panel says so and asks no model, so it costs nothing). Canada and the United States keep their own adapters, reading the national agency's full table. Every other country is read from what it reported itself to the United Nations, with the same four methods and the same report layout. Three public, keyless requests per country, once a day: the UN Statistics Division's SDG database for indicator 16.1.1 (the police-recorded count and rate of intentional homicide each country sends the UN Office on Drugs and Crime, by sex and year since 1990, with the footnotes and the source of every figure) and indicator 16.3.1 (what share of victims told the police, from national victimization surveys), and the World Health Organization's own estimate of the homicide death rate with its uncertainty interval, which is the independent source method 4 had been missing. **1. Incidents left out of totals**: the homicide total against its parts by sex (Mexico 2024: 33,550 reported, 33,187 as male or female, 363 as neither); the share of victims who never told the police and so are in no police total (Mexico 2024: 4% of sexual-assault victims reported it, 11.8% of robbery victims; France 2022: 6% for sexual violence); and the notes attached to the figures that say what a count leaves out (Japan: "homicide" does not include "robbery-homicide"). **2. Use of "other"**: this source publishes one category, so the report says there is nothing to check rather than showing a zero. **3. New categories and partial data**: years with no figure inside the series (China: 1998 to 2001; Nigeria: 5 of 8 years), a series that stopped (China's latest figure is for 2020), figures the UN took from different sources over the years (a later collection round of the same source is not a change), figures that are estimates rather than the country's count, and the comparability notes ("Refers to financial year April-March"). **4. Incorrect numbers**: each year's count and rate imply a population, which cannot jump 5% in a year; and the police rate is set against the WHO estimate for the same year, a finding when it falls outside the WHO's whole interval (China 2020: police 0.5 per 100,000, WHO 0.72, between 0.54 and 0.93; Japan and South Africa sit above theirs). The report is about intentional homicide only and says so under the source line: it is the one offence every country counts in a comparable way and the one the UN collects from all of them. A country the UN database holds no figure for (North Korea) says so and asks no model; so does a place the UN's table of countries does not list (Taiwan, Kosovo). Country codes (alpha-2, alpha-3, UN M49) are a static table generated once from the UN Statistics Division's M49 standard and cross-checked against the World Bank's list: `server/providers/regional/country-codes.js`, 248 countries and areas. The adapter is `server/providers/regional/un-ground-truth.js`; which country goes where is `country-ground-truth.js`.

**Country Ground Truth Assessment now covers the United States**, with the same four methods and the same report layout as Canada. The source is the FBI's Crime Data Explorer (the Uniform Crime Reporting Program's national figures, monthly since 1985): twelve requests, one after another, once a day, answered from memory after that; no key is needed (set `DATA_GOV_API_KEY` to go through api.usa.gov instead). **1. Incidents left out of totals.** The American total is a sum of what police agencies chose to send, and the explorer publishes, month by month, what share of the population those agencies cover; where the rest live, nothing is in any total. The report gives the latest year and the least-covered years: 96.4% in 2025, eight years under 90%, and **77% in 2021**, when the FBI stopped accepting the old format and 77 million people lived where no report was made (932,565 violent crimes were reported that year; at the same rate the rest would add about 279,000, which the report labels as arithmetic on the published figures, not a count). Violent crime and property crime are checked against their parts (they agree). The explorer publishes no count of reports police struck as "unfounded", and the report says so rather than showing a zero. **2. Use of "other".** Arrests are published by offence: "All Other Offenses" held 2,358,889 arrests in 2024, 33.2% of all arrests and more than any named offence, up from 28.6% five years earlier. **3. New categories and partial data.** Neighbouring years that count different populations (2020 to 2021, 2021 to 2022, 1987 to 1989), the 2013 rape definition as the series itself shows it (83,439 in 2012, 96,316 in 2013, 136,168 in 2017), and categories the arrest table lists and holds nothing in ("Rape" holds 0 arrests while "Rape (Legacy)" holds 17,993). **4. Incorrect numbers.** Every published annual rate recomputed from the published counts over the population whose police reported, and clearances checked against offences: 20 figures, 0 disagreeing; the explorer publishes no list of corrections, which is said too. The explorer carries no footnotes, so the five notes in the US report are the Program's own documented rules (the Hierarchy Rule, unfounded reports, the 2013 definition, the 2021 transition, what "All Other Offenses" means), each marked "documented method"; everything else is a number from the explorer or arithmetic on one. The section lines now word themselves for what each country's source publishes (coverage where it exists, "no count published" where there is none), and a connected country is one entry in `server/providers/regional/country-ground-truth.js`: Canada is `statcan-ground-truth.js`, the United States `fbi-ground-truth.js`.

**4,848 more Canadian cameras.** The Canadian CCTV pack went from 4,767 cameras to **9,615** by adding everything in the Canadian webcam listing (`canada_webcams.tsv`, 7,387 rows) that the pack did not already hold; no camera it held before was lost. New: the City of Toronto (1,017 views), the City of Vancouver (852), the City of Surrey (597), the City of Ottawa (458), York Region (378), Panomax (210), 201 Ontario 511 views the pack lacked, the City of Edmonton (190), the City of Calgary (103), Burlington, Manitoba 511, Nova Scotia 511, harbours, BC Ferries terminals, the Coast Guard ice cameras, ski hills and resorts, and 37 stream-only cameras that play as video (Nova Scotia Webcams, City of Kamloops). A row listing several views becomes one camera per view, each pointing its own way. **Cameras with no coordinates are placed by address** (308 of them): the listing's location, street names or town are looked up once and remembered. Vancouver names its views by two streets run together ("Beatty Robson", "Cambie02East" for Cambie at 2nd Avenue), Newfoundland and Labrador by a place name with no spaces ("Portauxbasques"); an answer has to be in Canada, in the right province, within 60 km of the camera's own town, and a place rather than the province itself. 170 were placed from a street, junction or place name and 138 at their town's centre because the listing gives them no address at all ("Ottawa Traffic Camera 379"); cameras sharing an address step off it on a 40 m ring so none is hidden under another. Every such camera is marked `placedBy: address` with the address used, and you can move it: right-click its thumbnail, drag it, right-click to save. Already acquired and skipped: 2,815 rows with the same still (DriveBC serves one camera at two addresses; both count as one), 107 listed twice through two hosts (the city's own host kept, the 511 re-listing dropped), and 380 within 25 m of a camera from a province's own list on another host (on the same host it is another view from the same pole and stays). Left out: 754 rows with only a web page and nothing to watch (Québec 511's 678 are already in the pack from Québec's own dataset), 38 with no coordinates, no address and no town to place them by, 17 school, university and library cameras, and 2 advertising-billboard monitors: devices somebody left reachable, found by scanning address space, that no operator publishes; a marina, heliport or ski club that publishes its own camera stays. The area cap is unchanged (the nearest 1,000 within 50 km), so downtown Vancouver now has 1,822 cameras in reach and loads the nearest 1,000. Rebuild: `node tools/camera-pack/build-canada-listing.mjs --input <path>/canada_webcams.tsv` then `node tools/camera-pack/merge-pack.mjs`; the report is `tools/camera-pack/sources/cams-canada-listing.report.txt`.

**Ctrl+F searches the LLM output box.** With the pointer over the LLM panel, or the focus in it (the output box now takes a click), Ctrl+F / Cmd+F opens a search field over the box instead of the browser's page find: every match is marked, the current one is scrolled to inside the box, the count reads `3 of 17`, Enter and Shift+Enter (or the < and > buttons) step through and wrap, Escape closes. A Ground Truth report runs to a hundred lines in a box a few lines tall, which the page find could not scroll to. Matches are marked with the CSS Custom Highlight API, ranges over the box's own text with no markup added, so the log stays plain text that selects and copies cleanly; a new answer arriving under an open search is searched too. Anywhere else on the page Ctrl+F is still the browser's. Two old nuisances went with it, inside the panel only: Ctrl+F no longer toggles the layer panel, and Ctrl+C on a selected answer no longer toggles the CCTV layer (the globe's single-letter hotkeys take modified letters too; that policy is pinned by a test and is unchanged everywhere else). Country Ground Truth Assessment now lists only the **top five** details of each section 1 check (totals that don't equal their parts, categories struck as unfounded, exclusion notes), in the panel's entry and in the model's answer alike; the numbered line above them still carries the full count. Country Ground Truth and Risk Assessment also stopped mistaking **Toronto** for a US city: the country was guessed from latitude bands, and southern Ontario lies inside the band read as the United States, so Risk Assessment searched US sources for it and Ground Truth said no table was connected. The country now comes from the server's location lookup, then from the built-in Canadian city list, and from latitude only as a last resort.

The LLM panel has a third button, **COUNTRY GROUND TRUTH ASSESSMENT**, on the same row as OVERVIEW and RISK ASSESSMENT (all three a little smaller so they share it). It reads the selected country's own published crime table for the four ways a published total can say less than what happened, shows what it found, and then has the model explain it. Every finding is a number or a note from the table, or arithmetic on them; the model is given those findings and told to add nothing. **1. Incidents left out of totals**: each total against the sum of the parts listed under it, incidents reported to police and then struck from the count as unfounded, and the table's own notes saying what a category excludes or counts elsewhere (only the sentences that say so, for example "Incidents of child pornography are not included in the category of sexual violations against children. Excludes incidents of sexual assault levels 1, 2 and 3 against children and youth which are counted within those three violation categories."). **2. Use of "other"**: every catch-all category's share of its parent total, whether it outweighs every named category beside it, whether it is outgrowing its parent over five years or jumped in one, and notes that file offences under "other" ("Other sexual offences not involving assault or sexual violations against children are included with 'other violent offences'"). **3. New categories and partial data**: notes that rule out comparison across years, and series that reach a tenth of their recent level only part-way through the table (sexual violations against children: table starts 1998, reaches its recent level in 2008). **4. Incorrect numbers**: every published rate and percentage change recomputed from the published counts (each rate implies a population, which must be the same whatever the crime), and the corrections the agency has issued. **The report has one layout, for the panel's own entry and for the model's answer**: four numbered lines carrying the counts (`1. Incidents left out of totals, 2 totals that don't equal their listed parts, 15 categories with 10% or more of police reports struck as "unfounded", and 5 exclusion notes`, and so on), each followed by `List Details:` and one line per finding; section 4 lists details only when a recomputed figure disagrees with the published one. The counted lines are written by the code and the model is told to copy them, so a count is never something a model arrived at. There is no grade, indicator or verdict in the output. The panel's GROUND TRUTH CHECKS entry lists the findings (every one in sections 2 to 4, the top five of each check in section 1) and costs no model request; the model is handed the ten strongest of each check with the count of the rest, and room for a listed answer (a question may now raise its own answer budget, here to 6,000 tokens, never above 8,192 and never below `LLM_MAX_TOKENS`; a question that sets out its own layout overrides the panel's usual one-paragraph rule). The report ends with section 4 and carries no caveat line; what the checks cannot see (a number that is wrong but consistent with itself shows only against an independent source) is recorded with the evidence the route returns, not printed. The findings say what a practice does to a total, not why the agency does it; the table cannot show intent. Connected today: **Canada** (Statistics Canada table 35-10-0177-01, national row, all 314 violation categories, 1998 to the latest year; about 16 requests to the agency's data service once a day, answered from memory after that). On the 2025 table it finds 2 totals that do not equal their parts, 15 categories with a tenth or more of reports struck as unfounded, 5 exclusion notes, 11 unusual "other" categories, 65 late-starting series and 20 notes ruling out comparison, and 0 of 182 recomputed figures disagreeing. Any other country says plainly that no table is connected for it yet and asks no model, so it costs nothing. New route `GET /api/country-ground-truth?country=CA`.

Street Traffic no longer freezes the map while it loads a city's roads. A CPU profile of the running app found the main thread idle more than half the time and the app's own code a few percent of it, with one exception: every time roads loaded, the page stopped for 2 to 3.5 seconds. All but 8 ms of that was `scene.sampleHeight`, the GPU read-back that finds the ground under the start of each road, run for every road in one go. A worker thread cannot do that (it has no access to the map's GPU scene), so the roads are now parsed in slices of 100 ms with the thread handed back to the map between them: the same roads, the same probes in the same order, nothing thinned. The slice is as small as it usefully gets: the first probe after a drawn frame waits for the GPU to finish that frame (about 70 ms, against 3 ms for the probes behind it), so 8 ms slices took 44 s to the full roads and 50 ms slices 16 s. Measured in Chrome on Saint John (705 roads): the longest the map went without a frame during the road load fell from 2,166 ms to about 150 ms, and the full roads arrive about 4 s later than they did. A load overtaken by a move, or a layer switched off, stops probing at the next slice instead of finishing a parse nobody will see. A hidden tab parses in one pass as before.

The POWER UP chip on the dashboard now counts every power-up, not only the provider keys. It counted the 12 key slots and nothing else, so the seven sections that hold your own things (home cameras, business cameras, drones, robots, marine drones, GPS trackers, Ultra Security Packages) never moved the number: it read 7 KEYS WAITING whatever you added. Each section is now one power-up, ON when it holds at least one camera or device, so the chip reads `POWER UP · 13 WAITING` on this machine (19 in all: 5 keys and the home cameras are on), drops by one when a first drone is saved, and retires to POWERED UP only when everything is on. The sections report in as soon as they have loaded and again after every save.

POWER UP has a fifth device section, the **Ultra Security Package**, any number of them: a GPS tracker or a phone you are responsible for, which the map follows and records around. A phone is reached the only way a phone can be, through an app installed on it that reports to a server of yours (the card says so plainly: a phone cannot be found by its number). New direct method: **Home Assistant device tracker** (its phone companion app, and the iCloud, Life360 and every other tracker Home Assistant knows), alongside Traccar, OwnTracks, any JSON endpoint, GeoJSON, KML, NMEA and Signal K; listed with the bridge each needs: phone apps that report in (OwnTracks, Traccar Client, GPSLogger, Overland), Apple Find My / Google Find Hub / AirTag / Life360, and cellular and OBD trackers (GT06, TK103, Teltonika and the 200 other protocols Traccar speaks). The same methods were added to GPS Tracking Devices. Every login type as before. Two switches, on every device of every kind and on by default for a package. **FOLLOW ON THE MAP**: the device is handed to the same follow camera flights and satellites use, so the map stays on it wherever it goes, gliding between its reports, with its name, speed and heading as the tracked readout. One device is followed at a time (saving a second with FOLLOW on moves the follow to it). Going somewhere else lets go, exactly as for a flight: a search, a city, another tracked object, or a clean click on open map; it is not grabbed back until you save its card again or restart. The layer never flies the camera itself. **RECORD EVERYTHING WITHIN 50 KM**: while the map is open, every half minute, what each layer that is on knows within 50 km of the device is saved as it moves: aircraft, military aircraft, vessels, earthquakes, fires, cameras (name and place, never a stream address; the camera layer gained plain records for this), satellites overhead, bike share, installations, your other devices. Only what changed is written: a camera is saved once when it comes within range and again only if it leaves and returns, an aircraft every time it has moved, and the device's own track always. The traffic layer's dots are left out: they are an animation of flow, not vehicles anyone observed. Recordings are daily JSON-lines files under `config/device-recordings/<device>/`, and because they hold where someone's tracker or phone has been they are treated like the login store: git-ignored, never served as a file however the address is spelled, written only by a route that answers this machine and this page, and every record is re-checked by the server against the position IT knows for the device, not the one the page claims. The card shows how many days and how much has been saved. Removing a device leaves its recordings on disk; delete the folder to delete them. Verified in Chrome with a moving test phone (Home Assistant shape): the package followed it across Saint John, a click on open map let go, and the recording held its track and the 40 cameras within range.

POWER UP has four new sections for your own devices, any number in each: **Aerial drones (UAV)**, **Robots**, **Marine drones (USV / AUV)** and **GPS tracking devices**. Each device is a small form: a name, how it connects, the address, an optional camera picture (a snapshot or a motion-JPEG stream, of which the first frame is taken), and a login. The connection list is every standard method for that kind of device. The ones the application speaks directly: MAVLink over mavlink2rest (ArduPilot, PX4, BlueOS), Signal K, Traccar, OwnTracks Recorder, GeoJSON, KML, NMEA 0183 over HTTP, any JSON endpoint (the position is found automatically, or by two JSON paths you give), and picture-only at a fixed position. The ones that need something in between are listed too, each naming the bridge that turns it into one of the above: RTSP, RTMP, WebRTC, SRT, MAVLink over UDP/TCP, MQTT, ROS / ROS 2, DJI Cloud API, NMEA over TCP/UDP, AIS, APRS, satellite trackers (Iridium, Spot, inReach), OPC UA and vendor cloud APIs. Every kind offers every standard login: none, username + password (answered only on the device's challenge, Digest preferred, Basic only when asked for), bearer token, an API key in a header, or an API key in the address. A login is sent only over https, or over plain http to a device on your own network, and a redirect is never followed with it. Addresses and logins live in `config/device-feeds.json` (git-ignored, written through the same protected store as provider keys, never served as a file, never part of a share link); the routes answer this machine and this page only, the card is shown "saved", never the value, and the map is told a name, a kind and a position, never an address. Devices stand on the map in a new **Your Devices** layer (share-link token `v`), coloured by kind, with speed, heading and altitude or depth, a trail of where each has been, and the camera picture as a thumbnail when there is one. The layer turns itself on when you save a device. Devices are asked no more than once every 5 seconds each, and one that stops answering is asked less and less often (15 s up to 5 min). Verified in Chrome against a local test device: saved through the card with a bearer token, the layer came on, the position moved and the picture showed.

Every video camera now works the same way, in the Canadian, US and international packs alike. A stream-only camera (an HLS playlist kept as `videoUrl`, or the stream a Road511 lookup finds) is served as `feedType: 'hls'`. Current Chrome plays HLS in a plain `<video>`, MPEG-TS and fragmented MP4 both, so the server brings the stream to its own origin: the playlist is rewritten so that every address in it (segments, the init segment, keys, variant playlists) comes back through `/api/cctv/hls/<id>`, which fetches only from the stream's own public host. Same origin means the video can be textured onto the monitor plane and drawn in the side panel whatever CORS headers the operator sends. Pack streams need no Road511 lookup, so no quota is spent on them. **Video plays only when you click the camera**: nothing is requested for a thumbnail or for a camera the program activated by itself (its plane reads VIDEO · CLICK THE CAMERA TO PLAY), and once a camera has been played the last picture it showed becomes its thumbnail. A survey of every stream host, one request each: 1,668 cameras on 59 hosts play through the proxy as they are; 463 on 7 hosts (Seoul's TOPIS, Thailand's highways) serve an incomplete certificate chain, which this server refuses and never relaxes, so for those hosts only the viewer's browser plays the stream directly and the plane is textured through the canvas buffers; about 470 answer 404 or do not connect (dead at the source); and 974 kept addresses are not a plain `.m3u8` (Maryland's `GetVideo` endpoints, player pages) and are not served. A browser without HLS falls back to the stitched MP4 clips, fragmented-MP4 streams only. Verified in Chrome 153 on Wilmington DE (US, MPEG-TS), Seoul (international) and Lakewood NJ (lookup, fragmented MP4).

Video-only cameras (511NJ, for example US-9 @ Kennedy Boulevard in Lakewood) now appear on the map, not only in the side panel. The thumbnail tier was stills-only, so a camera whose stream had been looked up stayed a bare icon until clicked; it now gets a thumbnail, its picture a frame the browser takes from the camera's clip. Clicking that thumbnail opens the live video on the monitor plane. Whenever there is no current picture the previous one stays up: the next clip loads in a second video element while the finished one keeps its last frame on the plane, and the two change places only once the new one has a picture (re-pointing the one element blanked the plane every six seconds); a thumbnail keeps its last good frame the same way. Each clip address now serves one fixed set of bytes: a player fetches an address in several byte ranges, and a clip rebuilt between two of them answered 416 and stalled the video. Requests arriving within four seconds share one upstream round.

A camera's picture now shows on the map, not only in the side panel, for every still camera in the Canadian, US and international packs (about 141,000). The open monitor plane was stuck on whatever it was first given, usually the dark placeholder: Cesium re-uploads a canvas texture only when the material receives a new object, the entity plane was being handed the alternating buffers made for exactly that reason, but the primitive plane (the one actually drawn, so that traffic reads on top of it) was always handed the same working canvas, so its texture was uploaded once and never again. It is now handed the freshly swapped buffer. Seen on Québec 511, 511NY and Saint John alike. 511NJ now shows too. Its 808 cameras are video only: Road511 lists an HLS stream and no still, which the lookup used to write off as "no image". The lookup now keeps the stream, and because New Jersey's DOT streams (`nj-511.wink.co`) are fragmented MP4 the proxy cuts a clip from them with no decoding and no new dependency: the init segment plus the newest three media segments, joined, is an ordinary MP4 (about 390 KB, built in under a second, cached 8 seconds, served with byte ranges). The app's existing video path plays it on the monitor plane, the side panel shows a picture taken from that video every 4 seconds (status STREAM · OK), a thumbnail takes its frame from the clip, and when a clip ends the next one is fetched so the picture keeps moving. Cameras answered "no image" before this are asked again. Every playlist entry is re-checked and must stay on the playlist's own public host. The New Jersey Turnpike's cameras (`njtpk-wink.xcmdata.org`) go through exactly the same path, with no special handling. Their operator serves US networks only (from Canada every path on that host, and on 511nj.org, answers with a block page, even to a real browser), so whether they play depends on where the application is run, not on the code. 511NY thumbnails fill in slowly by design: that host allows 20 requests a minute and 1,000 a day, and the proxy keeps to it.

## September 19, 2026

CCTV thumbnails are upright again, standing where their picture opens, and you line them up with the map yourself. Right-click a thumbnail to start: its outline turns amber and its title reads R-CLICK TO SAVE. Drag it to move it over the map; turn the mouse wheel over it to rotate it (2 degrees a notch, 15 with Shift; the left and right arrow keys do the same). Right-click it again, or press Enter, to save; Escape cancels; Delete forgets the saved alignment and puts the thumbnail back where the program places it. What is saved is tied to the map, not the screen: the ground point under the middle of the picture and the compass bearing "up the picture" points to, so the thumbnail stays on its road as the view orbits and zooms. Alignments are written to a tracked file, `config/cctv_thumbnail_alignments.json` (one line per camera), so they come back on the next run and travel with the repository. A saved alignment outranks anything the program works out. The automatic road matching of the previous entries (position, width and turn) is now off by default; `CCTV_ROAD_MATCH_HOSTS` switches it back on for the hosts you list.

Road-matched thumbnails now turn to any angle to run along their road. The direction comes from the real road by the camera (the traffic layer's road lines, main roads preferred over side streets): a camera whose heading is known takes the road end nearest that heading, unless it plainly looks across the road, when its own heading stands; a camera whose heading nobody knows (385 of Québec 511's 678) takes the road's line and is kept the right way up, since the road says where it runs but not which way the camera faces along it. The card stands on the road's own line, is turned about the bottom-centre of its picture, and follows the view as you orbit. Clicks, the resize corners and the vehicles drawn across the picture all follow the turn. With the traffic layer off (no road lines loaded) a camera of known heading turns along its heading and the rest stay upright.

Québec 511 thumbnails are matched to the map by the widest road in their picture. In a road camera's picture the road is widest along the bottom edge: that is the road nearest the camera, where the lower edge of its view comes down (19 m ahead of a 10 m mount pitched 6 degrees down, across a strip 30 m wide). The thumbnail now stands with the bottom of its picture on that spot and is drawn as wide on screen as that strip of ground, so its road sits over the map's road at the same width; it grows as you close in and shrinks as you pull away, and the S/M/L/XL size and corner drag still multiply it. Scope is by host, `CCTV_ROAD_MATCH_HOSTS` (default `quebec511.info`; `*` for every camera; empty for none), plus any browser-loaded still. Every other camera keeps its thumbnail on the spot its picture opens at.

Stability. No setting was lowered and no data or capability removed. (1) One failed asset no longer freezes the application: Cesium stops its render loop for good the first time anything throws inside a frame, and its own sky box rethrows a failed texture load there, so a single dropped request at start-up left a dead globe behind a modal. The loop now restarts after a short, growing pause; an error that keeps returning (five times in a minute) gets the same modal as before. (2) One failing route no longer takes the dev server down: a rejected promise in an async provider route was an unhandled rejection, which ends the Node process and every layer with it. A guard installed before every provider answers that one request with a 500 and logs it, and background rejections are logged and survived. (3) The still proxy keeps two warm connections per host. Québec 511 refuses most new connections and keeps serving one it has answered (measured: 403, 200, 200, 200, 200 on a kept-alive connection against 403, 200, 403, 403, 403 on fresh ones), so a cold start now loads 24 of 25 Montréal frames at once instead of 15, and a warm still takes about 30 ms instead of 100. A refused new connection is retried twice, 150 ms apart; a camera's own 404, a timeout or a 429 no longer makes the proxy forget the host or send anything more; a budgeted 511 host never gets a second attempt, so one budget grant is one request. (4) The motion-JPEG reader is linear in the bytes read (it re-joined and re-scanned the whole stream on every chunk) and a wrong declared part length no longer strands it until the byte cap. (5) Thumbnail placement: a probe miss is no longer remembered, probe memory is per surface regime, the terrain reading covers the whole pose range, a sight line that starts under the terrain gives no opinion instead of a hit at 5 m, readings are staggered so cards do not all re-read on one frame, and the per-frame path compares three references instead of building key strings. (6) Private cameras: the vendor's site is recognised from the feed address even when the relay's picture hosts are missing, never as a bare public suffix such as `co.uk`, the local config is re-read when it changes, and a file that cannot be read is said out loud instead of silently leaving the saved-login guard knowing only the example hosts.

A CCTV thumbnail now stands where its monitor picture will actually open. When a camera is activated its picture is pulled in just short of the first thing its sight line hits, and for a road camera that is the road: a 10 m mount pitched 6 degrees down meets the ground within 50 to 100 m, far short of a 500 m pose range. Idle thumbnails were standing at the full range, which on screen put them well above the square their picture opens in (about 230 px in the reported Montréal view; now 2 to 4 px, measured from two angles). The expected spot comes from stepping the sight line against the terrain already loaded (no raycast; it matched the activation probe to within a metre), then from what the last activation found for that pose, and it follows the picture every frame instead of being captured once when the card is raised.

CCTV thumbnails sit exactly on the spot their camera looks at: the middle of the picture lands on that point of the map, where the spatial picture opens, so the vehicles crossing a thumbnail are the ones crossing that stretch of road and nothing shifts on a click. They used to float a leader's length above it. A thumbnail is never moved off that spot: the first version fell back to above or below whenever the spot was contested (by the active camera's title, by a panel), which is exactly where thumbnails were seen sitting above their picture. Now it stays put and the active camera's title reads on top of it; where two thumbnails would overlap, or the spot is under the HUD text, the lower-ranked one waits instead of drifting. Every camera gets this, cameras of unknown heading included (385 of Québec 511's 678, which is why only some Montréal thumbnails lined up): their picture opens along a placeholder bearing, and the thumbnail now stands there too. Thumbnails also fill in faster: cold fill launches up to six frame requests 150 ms apart (was four, 250 ms), the proxy spaces requests to one host 150 ms apart (was 250 ms), and Québec 511 is asked the way it answers from the very first frame instead of spending one refused request per server start.

Montréal and every other Québec 511 camera (678) show map thumbnails, cards and monitor pictures. Their stills had been handed to the viewer's browser on the belief that Québec 511 refuses every server; it refuses only Node's `fetch` client and answers node:https, so the proxy now retries a 401/403 that way (once more after a short pause), remembers the host, and asks it that way first from then on. `CCTV_BROWSER_DIRECT_HOSTS` now defaults to none; if your `.env` still lists `quebec511.info`, empty it and restart `npm run dev`. A host that is listed there no longer loses its map thumbnails: a browser-loaded still is now drawn on the thumbnail like any other (thumbnails are painted on the 2D overlay, which accepts a picture served without a CORS header). Only the 3D monitor plane, a WebGL texture, still cannot show such a still. The same retry recovers a Belgian traffic host (41 cameras). Cameras published only as a motion-JPEG stream (Taiwan's freeway and highway bureaus, about 3,500) now get a still too: the proxy reads the stream until its first picture is whole, then hangs up. A survey of every host with five or more cameras found the remaining misses are on the operators' side (hosts that no longer answer, removed cameras, and web pages catalogued as stills).

The private camera relay is vendor-neutral: it is the GEV Private_CCTV_Feed Relay (`tools/private-cctv-feed-relay`, installed with `npm run private-cctv-feed-relay:install`), and the repository names no camera site. The tracked extension carries reserved example hosts; your own feed address and picture hosts go in `config/private_cctv_feed.local.json` (never committed; see `config/private_cctv_feed.example.json`), and the installer writes them into the installed copy. Existing installs need one reinstall from the new folder and one re-pair, because the extension folder, its storage name and its request headers were renamed.

## September 18, 2026

The Ask route no longer caps the length of a question: Overview and Risk Assessment send their full instructions, and a 2,000-character limit was cutting them. Only the whole request body is bounded (2 MB) so one request cannot exhaust the dev server.

CCTV thumbnails resize from any of their four corners (the bottom-right badge still steps S/M/L/XL on a click). While detection is tagging vehicles, street traffic shows only the vehicles that carry a `VEH-0000` tag; with detection off every vehicle shows again. The corner brackets follow the same rule: a vehicle with no tag gets no bracket, so nothing frames empty road. Vehicles on a thumbnail ride the road band of the picture and never its sky. Risk Assessment states whether aljazeera.com has reported on the location in the past 90 days, lists those items in the visible search log, and distinguishes "nothing found" from "search failed". Flying to a preset never lands below the city's known ground elevation: terrain sampled from coarse far tiles read ~600 m over Calgary against a true ~1045 m and parked the camera a few metres above the street.

On CCTV camera views every vehicle dot now carries its `VEH-0000` identifier: a vehicle whose tag has no room on a thumbnail is left off rather than drawn as an anonymous dot, every marker on an open monitor picture is tagged, and the views can carry up to 1,000 tags a frame (was 4 per thumbnail and 40 per picture). Risk Assessment states each comparison with Canada as a multiple, "N times the Canada rate", both in the Statistics Canada items and in what the model is asked to write.

The LOCATION tray resizes from any of its four corners; a taller tray lays its pills out in more rows, the size is remembered, and a double-click on a grip resets it. A CCTV thumbnail is now a window onto the map: the vehicles shown on it are the ones driving behind it, as they show through the open monitor plane. Placing them through each camera's recorded pose was dropped, because most poses are estimates and the dots read as random.

CCTV thumbnails stand where their camera looks rather than where it is mounted, so they line up with the map without a click and do not jump when their spatial picture opens. The LOCATION row and the landmark row scroll sideways with a visible scrollbar (and the mouse wheel), so every option can be reached. Rapid Falls DZ has its own pill at the front of the row, followed by LAST and 2ND LAST, the two locations selected before the current one; they survive a reload.

A camera now has one view at a time: while its thumbnail is showing, its spatial monitor plane stays closed, and it opens again when the thumbnail goes. Vehicles drawn in a camera picture are limited to what that camera covers (no farther than the picture itself, clear of the frame edge, never in the sky band of a road camera), which removes the stray dots. The LLM Risk Assessment receives up to ten Statistics Canada outliers for the location, strongest first, from a wider scan of violations; a place with fewer simply returns fewer.

Vehicles now drive across CCTV thumbnails instead of vanishing under them, with nothing clicked. The thumbnail cards are painted on the 2D overlay, which sits above the WebGL scene, so no scene draw order could ever put a vehicle dot over one; the vehicles that fall behind a card's picture are now repainted on the overlay itself, after the cards, clipped to the picture. Inside a thumbnail a vehicle is placed by the CAMERA, not by the map behind the card: it is projected from street level through the camera's mount and recorded pose into the picture, so it travels along the street the picture shows as closely as that pose allows (a camera whose heading is unknown falls back to the vehicles passing behind its card). Each vehicle carries its `VEH-0000` ID tag over thumbnails (up to four per card) and over an open monitor picture, where detection's own tags were hidden beneath the cards. Street traffic now reads on top of CCTV camera views. The viewshed coverage volume was a translucent-pass primitive, so its faces blended over every traffic dot inside the cone and washed them out; it now draws in the opaque pass with its own alpha blend and no depth write, the same treatment the monitor picture already had, so sprites draw over it at full strength. Street traffic also appears on an open CCTV picture. Earlier attempts only changed draw order, which was never the obstacle: the picture stands at the far end of the camera's view, clear of terrain, so vehicles on the road in front of it almost never lined up with it. Each vehicle the camera can see (inside its field of view and its coverage range) is now projected through the camera's mount point onto the picture, sized by apparent distance, for still and video feeds alike. It follows calibration edits, is capped at 300 markers, and clears when the picture closes.

## September 16, 2026

Windows credential hardening isolates the ACL verifier from a side-by-side PowerShell 7 `PSModulePath`, so Get-Acl loads from Windows PowerShell 5.1's own module tree. CI pins `actions/checkout` and `actions/setup-node` to commit SHAs. Community PR review is documented in `docs/MAINTAINER_WORKFLOW.md` for this fork (`AiCanada/Gods-Eye-View-Canada`).

Overpass requests identify the application (`gods-eye-view/0.1` plus this repository URL) instead of a generic proxy label. Pinokio Update prints the remote and incoming commits, then fast-forwards that exact revision before reinstalling; if the revision cannot be shown, it stops. The Material Symbols font is subset to the glyphs the app renders, and the unused Material Icons Round family is no longer loaded. A closed or replaced voice session discards late tool and viewport completions so they cannot speak into the next conversation.

Launcher and preview tests resolve macOS temp directories through their physical path so a `/var` → `/private/var` symlink does not fail cwd comparisons.

The CCTV media route parses and bounds a client `Range` before forwarding it, and cancels the upstream camera request when the viewer leaves. Street traffic no longer drops a newer destination's abort controller when an older road fetch finishes, and a zoom above the traffic altitude cancels in-flight loads.

Backtick toggles a rendered-frame-rate readout. Tilt and north-up compass buttons sit in the top-center globe actions. The search box answers decimal-degree coordinates and bundled city/landmark names with no key, then Google, then Photon, then Nominatim as a last resort.

A Directions layer plots keyless A→B drive/walk/bike routes with turn-by-turn steps and FLY, using the existing OSRM proxy. Traffic sprites stay above CCTV.

CCTV area loading now returns at most 1,000 cameras within 50 km of the selected place (was 2,500). The radius is unchanged.

Street-traffic vehicles draw on top of the open camera picture. The monitor plane is a slightly see-through primitive that does not write depth, so it no longer covers the dots.

The LLM panel keeps Ask for typed questions and a separate Risk Assessment button beside Overview. Answers share one running log: each new report is added at the top and older text is kept. Overview rates on-screen activity as low, mid, or high and says how that volume changes operational risk (more cars raise accident risk, and so on). Risk Assessment searches government crime-stat pages and local headlines for the closest city to the selected location (Saint John, not a POI or Danger Zone label), shows those hits immediately, then adds the model write-up on top. In Canada it queries Statistics Canada table 35-10-0177-01 by Geography and Violations and reports rate outliers versus Canada.

## September 14, 2026

CCTV loads by area. The server stores every camera in its packs, and `/api/cctv/sources` now takes the selected place and returns at most the 2,500 nearest cameras within 50 km, nearest first and gzipped. Picking a place outside the loaded area swaps the cameras, even within one state. A request without a point returns no cameras instead of the whole catalogue. The per-state, per-province and per-country caps are gone, along with `CCTV_MAX_SOURCES` and `CCTV_REGION_CAP`.

US state DOT traffic cameras join the Canadian pack. `config/cctv_sources.us.json` is built offline from a Road511 listing by `tools/camera-pack/build-road511-us.mjs`, and `CCTV_SOURCES_FILE` takes a comma list of pack files. A US camera with no public image is looked up through Road511 only when you open it, using the new server-side POWER UP key `ROAD511_API_KEY`; answers are cached for 24 h and calls are spaced at least 1 s apart.

Public webcams from 166 other countries and territories join them. `config/cctv_sources.intl.json` is built offline, with no network requests, from an international webcam listing (Windy, WebcamGalore, WorldCam, Panomax, feratel, OpenStreetMap, SkylineWebcams and national road agencies such as DGT, Trafikverket, Digitraffic, Statens vegvesen, TfL, the Hong Kong Transport Department and MLIT), and `CCTV_SOURCES_FILE` now defaults to all three packs. Windy lists many of the same webcams twice under different image addresses, so one camera is kept per Windy webcam id. 103,573 cameras remain; the exact count is in `tools/camera-pack/cctv_sources.intl.report.txt`. Cameras marked offline stay. School, university, college and library cameras are removed by name in many languages (school, Schule, scuola, école, escuela, universidad, Hochschule, Gymnasium, škola, skola, skole, campus, academy, library, Bibliothek, biblioteca, 学校), and ski, kite, flight and driving schools named as the place are removed too; the report lists every exclusion for review. The pack has no defaults or caps of its own: it loads by area like the others, at most 2,500 cameras within 50 km of the selected place, and `CCTV_COUNTRIES=*` (the default) serves every country.

The Austin, Caltrans and TfL live packs keep every camera, with no special defaults or caps. Each list downloads only when a selected area overlaps its city and is cached for 24 h; Caltrans runs only when `CCTV_CALTRANS_DISTRICTS` names districts. `CCTV_AUSTIN_MAX_SOURCES`, `CCTV_PREFER_AUSTIN`, `CCTV_FORCE_AUSTIN`, `CCTV_CALTRANS_MAX_SOURCES`, `CCTV_TFL_MAX_SOURCES` and the launcher scripts' pack defaults are removed, and an empty area no longer shows placeholder Austin cameras.

IBI 511 camera hosts are held to 20 requests a minute and 1,000 a day per host: the open camera refreshes about once a minute, map cards about every 15 minutes, and a spent budget shows the last good still or a `511 LIMIT REACHED` placeholder. Unknown cameras and cameras without a still make no upstream request, and the Street View fallback is off unless `CCTV_STREETVIEW_FALLBACK=1`, and then only for the open camera.

Street traffic roads now come from OpenFreeMap vector tiles through the disk-cached `/api/roads/tiles/{z}/{x}/{y}.pbf` proxy. Public Overpass mirrors were refusing or timing out, which left uncached areas such as Austin with no roads; Overpass remains a fallback that skips failing mirrors.

## September 12, 2026

An LLM panel in the bottom-left corner answers typed questions and one-click overviews about the current view. One row appears per configured model (NVIDIA NIM, xAI Grok, Anthropic Claude, OpenRouter, or any OpenAI-compatible endpoint); nothing is called until Ask or Overview is pressed, and the route shares the opt-in `GEV_RATELIMIT_OPENAI_PER_MIN` throttle with the other paid LLM routes.

CCTV sources can be gated by country with `CCTV_COUNTRIES`, and a camera may declare a page plus a frame resolver instead of a fixed URL. (The catalogue ceiling this release introduced was replaced on September 14, 2026 by area loading: at most 2,500 cameras within 50 km of the selected place.) A Canadian camera pack ships in `config/cctv_sources.canada.json`, built by `tools/camera-pack/`. Failed frames back off before touching the paid Street View fallback.

Saint John, New Brunswick is a preset city, and a built-in Canadian gazetteer answers the search box without a Google key. A trackpad pinch now zooms the globe. Provider Settings repairs a hand-tightened `.env` DACL instead of failing the save with a generic error.

## [0.1.1] — 2026-09-01 — Installation and live-data fixes

### Changed

- Tightened the README opening around keyless setup, source freshness, modeled
  experiences, and the accessibility of the provider stack.

### Fixed

- Pinokio now recognizes its nested successful-install marker, so a completed
  one-click install exposes Start instead of returning to Install.
- The keyless `dev-fresh.sh` startup summary now names Esri World Imagery with
  keyless terrain and identifies OpenStreetMap as the fallback.
- All three VIIRS sources now reach the Active Fires layer. Merging a source's
  detections used argument spread, which exceeds the engine's argument limit on
  the two largest sources and dropped them entirely — leaving roughly a third of
  global detections while reporting each dropped source twice, once as
  successful with its real count and once as failed.
- `./scripts/dev-fresh.sh` no longer crashes on stock macOS bash 3.2 when no
  provider keys are exported: expanding the empty external-keys provenance
  array under `set -u` was fatal there. Launches with exported keys are
  unchanged.

### Security

- GBFS proxy body-size cap now measures the response in bytes
  (`Buffer.byteLength`) instead of JavaScript string length, so the
  `GBFS_MAX_BODY_BYTES` limit holds for multi-byte payloads and cannot be
  overrun by non-ASCII upstream responses.

## [0.1.0] — 2026-08-31 — One-click install, keyless boot, Provider Settings

### Added

- **One-click install** via Pinokio. Keyless boot lands on a live Esri World
  Imagery satellite globe with keyless terrain; OSM takes over automatically if
  Esri is unreachable, and the globe continues without terrain if its source is
  unavailable.
- **Provider Settings** (the POWER UP panel): add, replace, or remove API keys
  inside the app. Credential files are made owner-only before any secret is
  written — verified on macOS and Windows — and keys configured outside the
  panel are shown read-only, never rewritten.
- **Keyless capability responses**: the optional HUD summary and place-search
  endpoints return a deliberate "not configured" success instead of errors, and
  never consume rate-limit quota.
- `.gitattributes` normalizes line endings, so Windows clones pass the full
  test suite out of the box (#81 — thanks @ethanstoner).

### Changed

- README rewritten keyless-first around the provider ladder: zero keys → free
  Cesium ion (eligible personal, non-commercial use) → billing-enabled Google
  Maps.
- Browser-built data modules no longer import `node:fs`; a repo-wide boundary
  scan test keeps it that way (#83 — thanks @ethanstoner).
- Aircraft-identity voice answers explicitly cover operator, type, and route,
  and say so plainly when enrichment is unavailable instead of guessing.

### Security

- Provider Settings answers only local, unproxied requests and disables itself
  entirely whenever the server is shared. Public datacenter and dam datasets
  omit contact-oriented fields (see the dataset READMEs).

## Pre-release development history

The dated entries and internal milestone numbers below predate the first
tagged GitHub Release. They are retained as project history and do not
represent previously published GitHub Releases.

## [Unreleased] — 2026-08-24

### Added

- Added honest aircraft identity narration: callsign, operator, registration,
  type, and route come only from selected-contact context, and missing operator,
  route, or type enrichment is named explicitly.
- Added local, publication-compatible copies of the two README PNGs, with source
  records and third-party-license boundaries in `docs/media/README.md`.
- Added regression coverage for aircraft identity narration and optional-key
  loading feedback.

### Changed

- First-run presentation now opens with Detection `DENSE` at 75%, `ELASTIC`
  allocation, Fade 7%, Outside 1%, scope feather 11%, and aircraft 3D models in
  `PROXIMITY`. Stored state and share links still override these baselines.
- The 17 selected README GIFs remain unchanged and are documented separately
  from the two owner-published PNGs.
- Bundled datacenter and dam snapshots now omit contact-oriented fields and
  note values containing email or phone identifiers. Feature geometry, names,
  operator/capacity/river metadata, counts, and ODbL terms are unchanged.
- Public documentation and the L9 release matrix no longer reference non-public
  planning material or repository history.

### Fixed

- A missing optional FIRMS key no longer turns the complete Environmental
  mission into `LOAD FAILED`. The FIRMS row still reports `KEY REQUIRED`, while
  earthquakes continue to load. Real lifecycle and fetch failures retain
  failure priority.
- The mapped-installations layer retries after an unavailable request when it is
  enabled or the camera settles.
- Aircraft trails attach to the rendered aircraft transform and remain near the
  rear center across headings. Parked aircraft do not draw a moving head
  segment.
- Grounded aircraft keep validated floor evidence through temporary terrain
  outages and wait for measured photoreal-surface evidence before a 3D model
  takes over from its billboard.
- Cockpit altitude uses aviation MSL data rather than Cesium render height.

### Security

- Production transitive dependencies resolve to patched DOMPurify and
  protobufjs releases without changing the Cesium version or application APIs.
- Production dependency audit reports no known advisories; remaining audit
  findings are confined to development and QA tooling.

## [Unreleased] — 2026-08-23

### Added

- Added a first-run mission launcher for Contacts, Space Missions,
  Environmental, and manual exploration.
- Added terrain-validity gating and bounded last-known placement for grounded
  aircraft models.

### Changed

- Environmental consistently presents both earthquakes and NASA FIRMS fires,
  with honest optional-key degradation.
- The tracked aircraft trail acceptance bar is visual: roughly rear-center,
  stable across headings, with minor hull overlap allowed and no conspicuous
  top, bottom, or lateral projection.

## [Unreleased] — 2026-08-18 to 2026-08-22

### Added

- Added the four-source Map Source tray, share-link v2 state, cockpit/context
  voice parity, MSL altitude readouts, and close-range tracked aircraft models.
- Added the L9 release-candidate matrix, AIS feed watchdog, voice cost controls,
  satellite classes, and the shared world-overlay host.
- Added deterministic first-run, map-source, floor, overlay, tracking, and
  aircraft-model regression harnesses.

### Changed

- Consolidated world labels, cards, tracked readouts, CCTV thumbnails, cable
  labels, mission labels, and detection presentation under shared allocation and
  lifecycle rules.
- Reduced idle rendering through the render governor and explicit scope mask.
- Improved cockpit layout, context restoration, keyless feed honesty, and
  aircraft 2D/3D handoffs.

### Fixed

- Fixed degenerate depth picks, map-source restore states, route-camera motion,
  bright-ground label readability, grounded display flooring, and cross-layer
  tracking cleanup.
- Fixed stale overlay callbacks, parked-idle render leaks, cable-label sweep
  starvation, and several share-link state conflicts.

## [Unreleased] — 2026-08-02 to 2026-08-16

### Added

- Added Global Context modes, Cockpit briefing surfaces, Radio context,
  satellite mission replay, and real per-class aircraft models with adjacent
  provenance records.
- Added a shared screen-space overlay system with bounded allocation for labels,
  cards, callouts, detection brackets, and selected-object presentation.

### Changed

- Unified right-side product controls and responsive cockpit/map layouts.
- Migrated public-safe neighborhood geometry to DataSF and tightened safe local
  development defaults.
- Improved proxy resilience, annotation outline bounds, CCTV enable pacing,
  contact de-emphasis, and deterministic visual stacking.

## [Unreleased] — July 2026

### Added

- Added live NASA FIRMS fires, optional live TomTom traffic, Caltrans and TfL
  CCTV packs, CCTV viewsheds and direct-manipulation calibration, citywide CCTV
  cards, Natural Earth regions, analyst queries, and voice routing QA.
- Added the end-to-end vertical-datum system for aircraft, vessels, CCTV,
  annotations, trails, and terrain-aware rendering.
- Added aircraft class silhouettes, path-derived display heading, ADSBDB
  enrichment, cached CelesTrak TLE lookup, and next-ISS-pass prediction.

### Fixed

- Fixed elevated-airport aircraft placement, vessel sea-surface placement,
  close-zoom FIRMS anchors, antimeridian region framing, annotation resolution,
  cross-layer tracking ownership, and CCTV projection lifecycle issues.

## [Unreleased] — June 2026

### Added

- Added OpenAI Realtime voice control, scene-aware entity context, viewport image
  grounding, the AI HUD summary, live AIS vessels, infrastructure layers, map
  source switching, free-text navigation, and server-side data proxies.
- Added hybrid map annotations, 3D aircraft, panoptic detection, tracking
  harnesses, and public data attribution.
- Added MIT source licensing, security guidance, contribution guidance, data
  source notices, and third-party asset boundaries.

### Changed

- Removed the experimental AI video-edit style and retained seven deterministic
  visual styles.
- Moved Realtime text-history trimming to the server-side retention policy while
  keeping only the latest viewport image in conversation context.

## [0.7.0] — 2026-02-18

- Added the Bikeshare Pulse layer and panoptic label improvements.
- Improved tracked-item boxes, post-render alignment, and CCTV projection
  quality.
- Removed the experimental shift-drag CCTV calibration interaction.

## [0.6.0] — 2026-02-10

- Added the initial multi-layer 3D globe experience, visual styles, live
  aircraft, satellites, earthquakes, CCTV, traffic, FIRMS, infrastructure, and
  performance controls.
- Added entity inspection, tracking, scenes, keyboard controls, and shareable
  views.

## [0.1.0] — 2026-02-09

- Initial project version.
