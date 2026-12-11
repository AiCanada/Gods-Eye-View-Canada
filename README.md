<div align="center">

# 🌐 God's Eye View

**Official site: [godseyeview.ai](https://godseyeview.ai)** · [Download](https://godseyeview.ai/download/) · [Guide](https://godseyeview.ai/guide/) · [Releases](https://godseyeview.ai/releases/) · [Hosted version waitlist](https://godseyeview.ai/online/) · [Media](https://godseyeview.ai/press/)

[![CI](https://github.com/bilawalsidhu/gods-eye-view/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/bilawalsidhu/gods-eye-view/actions/workflows/ci.yml) [![Reached #1 on GitHub Trending](https://img.shields.io/badge/%231_GitHub_Trending-thank_you!-F0A63C?style=flat-square&logo=github)](https://www.star-history.com/?type=date&repos=bilawalsidhu%2Fgods-eye-view) [![GitHub stars](https://img.shields.io/github/stars/bilawalsidhu/gods-eye-view?style=flat-square&color=4fe3ff)](https://github.com/bilawalsidhu/gods-eye-view/stargazers) [![MIT License](https://img.shields.io/badge/license-MIT-4fe3ff?style=flat-square)](LICENSE)

### A spy-satellite simulator in your browser. Except the data is real.

_The window through which we see our world._

[![God's Eye View: a live 3D globe indexing the planet's public signals](docs/media/site/hero.webp)](https://godseyeview.ai)

Click any satellite, plane, ship or public camera and you can track it. Turn on FLIR mode and suddenly you're wondering, holy crap, is this real? And it's free, and open source.

**[One-click install with Pinokio](https://pinokio.co/apps/github-com-bilawalsidhu-gods-eye-view)** · **[Run it from the terminal](#-quick-start)** · **[Hosted version waitlist](https://godseyeview.ai/online/)**

God’s Eye View™ is a trademark of Metaversity LLC, used under license by Halfpixel, Inc. [Official download page](https://godseyeview.ai/download/).

🏆 **#1 on GitHub Trending**, daily and weekly · **[#8 Product of the Day](https://www.producthunt.com/products/god-s-eye-view?launch=god-s-eye-view)**, hunted by Chris Messina · _“pretty cool”_ — [Brendan Eich](https://x.com/BrendanEich/status/2094592096401490266), creator of JavaScript · Featured on **[Pinokio](https://pinokio.co/posts/01m1m4p9xxm3qw7dnnpj2wr93g)**

▶️ **From the project behind the God's Eye View series** _(formerly WorldView)_ — [25M+ views on YouTube](https://youtube.com/playlist?list=PL6qSg2I-7_koPbDnSMo0QeeHX_RknA2uv&si=nBGYMoHWQw41v93Q)

**As seen on** [Matt Wolfe](https://www.youtube.com/watch?v=S2VJU5DQqlU) · [Riley Brown](https://www.youtube.com/watch?v=NR_GMq2lDCE) · [Digg](https://digg.com/tech/r7whv988) · [The Escapist](https://www.escapistmagazine.com/news-gods-eye-view-spy-satellite-simulator-setup-focus-keyphrase-gods-eye-view/) · [UNILAD Tech](https://www.uniladtech.com/social-media/youtube/viewers-concerned-youtubers-safety-built-gods-eye-monitor-889810-20260309) · [Al Jazeera](https://www.aljazeera.com/video/the-stream/2026/3/8/how-do-you-track-a-war-in-real-time) · [NDTV](https://www.ndtv.com/video/strait-of-hormuz-news-hormuz-stranglehold-no-end-in-sight-1080351) · [Mojo Story](https://www.youtube.com/watch?v=UXkJjyFfrwc) · [all media](https://godseyeview.ai/press/)

</div>

---

<div align="center">

**[Quick Start](#-quick-start) · [What It Does](#️-what-this-thing-does) · [First Five Minutes](#-the-first-five-minutes) · [Talk to It](#️-talk-to-it) · [What's Live](#️-whats-on-the-globe) · [Your Security Cams](#-your-own-security-cameras) · [Keys & Costs](#-api-keys) · [Contributing](CONTRIBUTING.md)**

</div>

---

## 🌍 Why This Exists

God's Eye View brings public signals into one explorable globe. Track the world live. Talk to it. Break it. Extend it.

Flight transponders, ship beacons, orbital elements, seismographs, and public cameras already tell us a lot about the world. God's Eye View puts them in the same place, so you can move between a global picture and an individual aircraft, ship, or street. It runs locally in your browser, with source code you can inspect and extend.

> Half the magic is that it looks like a forbidden cockpit. The other half is that every line of code is inspectable.

Most feeds are live or regularly refreshed. Traffic is simulated along real
roads using aggregate location data. CCTV camera poses and rocket launch
trajectories are coarse estimates.

Start with the included data sources, then add your own. Each layer is a separate module.

---

## 🎛️ What This Thing Does

The world is already broadcasting. We fuse it together into a 3D globe for you and your agents.

We've got a plurality of sensor systems watching the planet right now. Satellite imagery, flights, ships, weather, public cameras. Each captures a sliver of what's happening. God's Eye View pulls that treasure trove of public data into a single picture.

<table>
<tr>
<td width="33%" valign="top"><img src="docs/media/site/voice.webp" alt="Ask the planet in God's Eye View" width="100%"><br><b>Ask the planet</b><br><sub>Use voice to ask the planet questions in natural language, and it annotates the 3D globe with the answer.</sub></td>
<td width="33%" valign="top"><img src="docs/media/site/flights.webp" alt="Flights and vessels in God's Eye View" width="100%"><br><b>Flights and vessels</b><br><sub>Click on a satellite, plane, ship or public camera and you can track it.</sub></td>
<td width="33%" valign="top"><img src="docs/media/site/satellites.webp" alt="Satellites in God's Eye View" width="100%"><br><b>Satellites</b><br><sub>Toggle on different kinds of satellites, everything from GPS to Starlink.</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><img src="docs/media/site/cameras.webp" alt="Public cameras in God's Eye View" width="100%"><br><b>Public cameras</b><br><sub>Some layers, like traffic and camera poses, are estimates, and the app says so.</sub></td>
<td width="33%" valign="top"><img src="docs/media/site/cockpit.webp" alt="Cockpit in God's Eye View" width="100%"><br><b>Cockpit</b><br><sub>Visualize a flight from the third-person perspective and jump into a rendered cockpit view.</sub></td>
<td width="33%" valign="top"><img src="docs/media/site/weather.webp" alt="World class weather in God's Eye View" width="100%"><br><b>World class weather</b><br><sub>Clouds, rain radar, lightning density and cyclone tracks with forecast cones. And since we say 4D, you can scrub the cloud imagery backwards in time.</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><img src="docs/media/site/imagery.webp" alt="Recent imagery in God's Eye View" width="100%"><br><b>Recent imagery</b><br><sub>Draw a bounding box around a fire and it'll retrieve the Sentinel-2 images, draped on the 3D terrain. All keyless, ladies and gentlemen.</sub></td>
<td width="33%" valign="top"><img src="docs/media/site/transit.webp" alt="Transit in God's Eye View" width="100%"><br><b>Transit</b><br><sub>Click a bus in Boston and it starts leaving a trail. This might be the most overkill way to track your bus.</sub></td>
<td width="33%" valign="top"><img src="docs/media/site/sdr.webp" alt="RF and SDR support in God's Eye View" width="100%"><br><b>RF and SDR support</b><br><sub>Now you can connect your own SDR and visualize everything you're detecting. The SDR nerds know all the other possibilities.</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><img src="docs/media/site/radio.webp" alt="World radio in God's Eye View" width="100%"><br><b>World radio</b><br><sub>Ask for radio near anywhere and the globe starts broadcasting. Drag the tuner across up to 750 stations.</sub></td>
<td width="33%" valign="top"><img src="docs/media/site/mcp.webp" alt="MCP server in God's Eye View" width="100%"><br><b>MCP server</b><br><sub>We've built MCP access so your agents can query the same picture and add their findings to a shared canvas.</sub></td>
<td width="33%" valign="top"><img src="docs/media/site/director.webp" alt="Director Mode in God's Eye View" width="100%"><br><b>Director Mode</b><br><sub>Draw outlines, sketch paths, drop your annotations on the map.</sub></td>
</tr>
</table>

<details>
<summary><b>Everything else it does</b></summary>

- **🛩️ Cockpit view:** Ride inside a tracked flight — the camera holds the terrain under you all the way down.
- **📡 Nearby** — On a selected item’s card, choose a radius from 25 to 1,000 km to explore nearby contacts. Open a contact for details or enter an aircraft’s cockpit from its card.
- **🎯 Click-to-track anything:** Camera locks on, draws a fading trail, surfaces full metadata — and a tracked fire or vessel hands you off to the nearest live camera in one click.
- **🖊️ Voice whiteboard:** Speak annotations onto the world — real boundary polygons, marks, and routes.
- **🛫 3D fleet:** 125 procedural models at life size — airliners, business jets, helicopters, drones, ships, buses, trams and trains, drawn by their type, and three Starship rockets — and every contact within 3 km of the camera swaps from glyph to its 3D model.
- **🎨 Reskin reality:** GLSL sensor looks over the normal globe — CRT, NVG, FLIR/thermal, Noir.
- **🟩 Detection overlay:** Screen-space bounding boxes and IDs on everything in view.
- **🎖️ Military HUD:** Tactical heads-up display with intelligence-style telemetry.
- **🌐 Context** — Pick an item on the globe to open its card. With nothing selected, Inspect describes the current view. Depending on the layer and zoom, it shows items in view, the closest available items outside it, worldwide totals or a sample of loaded records.
- **🎥 Scene director:** Capture cinematic camera tours for clips and demos.
- **🔗 Share Links:** Camera, style, layers, and even one tracked target serialize into a URL — a live target is a handoff, not a bookmark.
- **🏠 Reset Globe:** One control — or one sentence — back to the full Earth.
- **🌦️ Weather:** Animate GFS or ECMWF forecast wind, replay observed radar, satellite clouds and lightning on one timeline, and follow NHC/CPHC and JTWC cyclone tracks. No key needed.
- **📷 Mapped ALPR cameras:** License-plate-reader camera locations tagged in OpenStreetMap, one city at a time. Locations and tags only; no key needed.
- **🔭 Satellite passes:** Ask by voice when any loaded satellite next rises over you: rise, peak and set times, and whether you can see it.
- **🔎 Analyst answers:** Count, filter and rank satellites, datacenters and dams by voice, alongside flights, ships, fires and quakes; answers say when a feed is stale or on a fallback.
- **🧭 Tilt and North Up:** Switch between straight-down and a 35° oblique, or put north at the top, while a tracked target stays centered.
- **🔍 Keyless search:** Type decimal coordinates, a two-dimensional WGS84 `geo:` URI (for example, `geo:39.7392,-104.9903`), or a bundled city or landmark to fly there with no geocoder request; other names use Google when configured, then Photon and Nominatim.
- **📦 Shareable scenes:** Import, preview and share Director scenes as files or bundles, with camera anchors, authored moves and data packs.
- **🌊 Nepal flood scene:** Replay the Bhote Koshi flood: flood path, witness sources and before-and-after imagery (bundled data is non-commercial; see [DATA_SOURCES.md](DATA_SOURCES.md)).

</details>

---

<div align="center">

[![YouTube video about the God's Eye View open source release](https://img.youtube.com/vi/GRJaKcXZS94/maxresdefault.jpg)](https://www.youtube.com/watch?v=GRJaKcXZS94)

▶️ **[The full walkthrough of everything below, on YouTube](https://www.youtube.com/watch?v=GRJaKcXZS94)**

</div>

## ⚡ Quick Start

**Local setup needs no account or API keys.** The app opens with
Esri satellite imagery and keyless terrain. OSM is the fallback if Esri is
unreachable. Flights, military traffic, satellites, earthquakes, public
cameras, radio, and launches are available without keys.

For photorealistic 3D, add a **Cesium ion token** for eligible personal,
non-commercial use, or a **Google Maps key** for the direct, metered route and
Google place search. Provider terms and quotas apply. Add keys through the
app's **POWER UP** panel; [Keys & Costs](#-api-keys) explains the options.

> **Already installed?** Update to the latest version. Older versions query
> public OpenStreetMap Overpass servers, which now refuse them, so Traffic,
> Mapped Installations and ALPR stay empty until you update.

### Path 1 — One click, no terminal

1. Install or update [Pinokio](https://desktop.pinokio.co/) to **8.2 or later**.
2. Open [God's Eye View in Pinokio](https://pinokio.co/apps/github-com-bilawalsidhu-gods-eye-view).
3. Click **Install**, then **Start**.

Available on **Windows, macOS, and Linux**. The Pinokio maintainer reports
cross-platform testing of the fixed installer. The launcher installs the
locked dependencies, finds a free local port, and opens the app in your system
browser. The Server menu item keeps the launcher console available.

**Tried before and installation failed?** Update Pinokio and try again.
Version 8.2 fixes the launcher installation issue;
[details from the Pinokio maintainer](https://pinokio.co/posts/01m1m4p9xxm3qw7dnnpj2wr93g).

**Using an older launcher or opening the embedded view manually?** If the globe
is very choppy, before treating that as a GPU
compatibility or minimum-hardware problem, copy the local server URL shown by
Pinokio and open the same URL in your normal hardware-accelerated browser. One
Pinokio 8.2.0 user reported severe stutter in Pinokio's embedded view that went
away when the same running server was opened in an external browser ([#365](https://github.com/bilawalsidhu/gods-eye-view/issues/365)).
That points to the embedded browser rather than the app server or your
hardware; it does not establish a minimum GPU requirement.

### Path 2 — Terminal / coding agent

Use **Node.js 24.x (24.14.0 or later) or 26.x**; 24.22.1 or later (26.12.1 or
later on 26) includes the October 21, 2026 security fixes, among them
CVE-2026-111497. The setup doctor warns about Node 25, which is end-of-life.

```bash
git clone https://github.com/bilawalsidhu/gods-eye-view.git
cd gods-eye-view
npm ci
npm run doctor
npm run dev
```

Open **`http://localhost:4173`**. Choose **Space Missions**, **Environmental**,
or **Explore Manually** from the first-run panel.

`npm run dev` runs the server under a supervisor that relaunches it after a
crash or a hang and logs every exit, with the reason, to
`.gev-logs/dev-server.log`. Port 4173 is strict: a busy port fails the start
instead of moving to the next one (set `PORT=` to use another).
`http://localhost:4173/__gev/health` reports the server's pid, uptime, memory,
handle counts and restarts while it runs. `npm run dev:raw` runs Vite directly,
without the supervisor.

<details>
<summary>Startup performance</summary>

A point-in-time M5/Chrome capture measured a median 1.86-second cold start.
This is a comparison baseline, not a guarantee for your machine or connection.
See [docs/PERFORMANCE.md](docs/PERFORMANCE.md).

</details>

**macOS shortcut:** `./scripts/dev-fresh.sh` clears the Vite cache and pulls any
configured keys straight from the Keychain. It starts keyless too.

<details>
<summary><b>Path 3 — Docker</b></summary>

No Node install needed; the container publishes the same dev server.

```bash
git clone https://github.com/bilawalsidhu/gods-eye-view.git
cd gods-eye-view
docker compose up
```

Open **`http://localhost:4173`** as above. Everything the app saves stays in the folder you cloned, so `docker compose down` never loses anything:

- `.env` - your API keys, whether saved from Provider Settings or typed in by hand
- `.gev-cache/` - downloaded map and satellite data, so later starts are faster
- `.gev-logs/` - logs

Back up that folder and you've backed up everything; delete `.env` to forget your keys. Source edits still hot-reload. The port is published to `127.0.0.1` only, so the default matches the native one.

The local MCP server and ChatGPT OAuth voice are not available under Docker; use an OpenAI API key for voice.

Publishing it wider is the [Sharing an instance](#-sharing-an-instance) opt-in, and it hands out **Provider Settings** too: the launcher trusts the container gateway as this machine, and a wider publish delivers everyone else from that same address. For an instance you mean to share, put the keys in `.env` by hand instead. [SECURITY.md](SECURITY.md) has the detail.

When you widen the publish, also set `GEV_KEY_SETUP_TRUSTED_PEERS=none` so the launcher trusts no gateway address.

```bash
GEV_KEY_SETUP_TRUSTED_PEERS=none docker compose up
```

Compose forwards `GEV_KEY_SETUP_TRUSTED_PEERS`, `GEV_ALLOWED_HOSTS` and
`GEV_TRUSTED_PROXY_IPS` from your shell or the project's `.env`; an exported
shell value takes precedence. You can also put
`GEV_KEY_SETUP_TRUSTED_PEERS=none` in `.env` for a persistent setting.
Unset or blank trusted peers retain automatic gateway discovery; `none` explicitly
disables it. The startup log confirms that no additional peers are trusted.

<details>
<summary>Running on Linux, a NAS, or behind a reverse proxy</summary>

Run it as the user who should own the files it writes. `id` shows the numbers; for yourself on Linux:

```bash
env UID=$(id -u) GID=$(id -g) docker compose up
```

On a NAS, clone onto the share you want the data on and use the share owner's ids:

```bash
cd /volume1/docker
git clone https://github.com/bilawalsidhu/gods-eye-view.git
cd gods-eye-view
env UID=1026 GID=100 docker compose up -d
```

Keep the `env`: bash treats `UID` as read-only, so a plain `UID=1026` in front of a command is silently ignored. If the container can't write the checkout, it says so at start. Docker Desktop on macOS and Windows maps ownership for you.

On SELinux hosts (Fedora, RHEL), compose mounts the checkout with `:z` so the container may read it; Docker may relabel the checkout for container access, which can take a moment on a large checkout. Without that, the start fails with `Cannot find module '/app/scripts/docker-start.mjs'`.

Behind a reverse proxy, put your keys in `.env` or pass them as environment variables - Provider Settings refuses proxied requests on purpose, and so do the News layer, API-key voice and the other key-spending routes unless you list the proxy's address in `GEV_TRUSTED_PROXY_IPS` (ChatGPT OAuth voice and the CCTV Street View fallback stay direct-only) - and add the hostname you serve it on, for example `GEV_ALLOWED_HOSTS=globe.example.lan` (see [Sharing an instance](#-sharing-an-instance)). Under Docker a proxy on the host reaches the container from the Compose network's gateway address, not from `127.0.0.1`, so list that gateway address: the container log prints it at start, `[Docker] Provider Settings trusts the container gateway (…)`. Compose picks the network's subnet, so the address can change when the network is recreated (`docker compose down`); update the list then, or pin the subnet in a `compose.override.yaml`. The map routes compare the browser's `Origin` with the `Host` the server sees, so the proxy must pass the original `Host` and, when it terminates TLS, `X-Forwarded-Proto`. Caddy does both by default; for nginx add `proxy_set_header Host $http_host;`, `proxy_set_header X-Forwarded-Proto $scheme;` and `proxy_set_header X-Forwarded-For $remote_addr;`. A proxy listed in `GEV_TRUSTED_PROXY_IPS` may send one `X-Forwarded-For` address and one `X-Forwarded-Proto` and no other forwarding header, so with Caddy add `header_up -X-Forwarded-Host` and `header_up -Via` inside `reverse_proxy` (Caddy 2.10 and later always adds `Via`; see [SECURITY.md](SECURITY.md)). On an install outside Docker, a forwarding header also keys the proxy's users apart from your own browser in the rate limits. Under the default Docker bridge network every client on the host, your browser included, reaches the container from its gateway address and shares the same rate-limit buckets.

</details>

<details>
<summary>IPv6-only networks, rebuilding, and the test suites</summary>

The launcher reads the IPv4 default gateway, so an IPv6-only Docker network
finds none: it logs `No default gateway; Provider Settings stays loopback-only`
and the panel refuses every save. Put your keys in `.env` by hand there, or name
the gateway yourself with `GEV_KEY_SETUP_TRUSTED_PEERS` after reading
[SECURITY.md](SECURITY.md).

`node_modules` deliberately stays inside the image, so it survives in an
anonymous volume across restarts: after a `git pull` that changes dependencies,
recreate it with `docker compose down -v && docker compose up --build`. The
image also skips Puppeteer's Chromium download, which keeps it small but leaves
`npm run test:track` to the host — `npm run build` and `npm test` run fine in
the container.

</details>

</details>

<details>
<summary><b>Path 4 — GitHub Codespaces (cloud, no local install)</b></summary>

Codespaces requires a GitHub account. Overpass queries, the News layer and OpenAI
voice token requests return HTTP 403 through its forwarded HTTPS URL, even with API keys
in `.env` and `GEV_ALLOWED_HOSTS` configured. Use a local setup for these features.

The codespace runs the dev server in a cloud workspace, so Node and the dependencies
never touch your machine. The globe still renders in your own browser, so it
needs the same graphics there as any other path. GitHub Free includes 120
core-hours a month with no card on file — about 60 hours on the default 2-core
machine. Org and Enterprise plans include no free quota; current terms and
quotas apply.

1. Fork this repository, then open **your fork** on GitHub.
2. Click the green **Code** button, the **Codespaces** tab, then **Create codespace on main**.
3. In the codespace terminal:
   ```bash
   nvm install 24 && nvm use 24
   npm ci
   npm run doctor
   GEV_ALLOWED_HOSTS="$CODESPACE_NAME-4173.$GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN" npm run dev
   ```
4. Open the **Ports** tab, find `4173`, and click the globe icon to open it in
   the browser. The port is private by default, so the URL asks for your GitHub
   login. Keep it private: a public port lets anyone use the app and the keys
   in your `.env`.

`GEV_ALLOWED_HOSTS` there is required, not optional. The dev server answers only
the hostnames it trusts, and a forwarded port arrives on
`$CODESPACE_NAME-4173.$GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN`. Without it the
page is `Blocked request. This host is not allowed.` Leading-dot wildcards are
ignored on purpose, so pass that exact name.

⚠️ **A codespace is reachable from the internet.** Treat it as the
wider-publish case in [Sharing an instance](#-sharing-an-instance). Provider
Settings is unavailable on the forwarded URL. Never commit your workspace
`.env`. [SECURITY.md](SECURITY.md) has the threat model.

</details>

### Then power it up — in the app, not in a file

For a local setup, keys are upgrades, not prerequisites. When you want one,
click the **POWER UP** chip in the bottom-right corner: Provider Settings lists every supported key,
what it switches on, and where to get it. Paste, hit **SAVE KEYS**, and the app
restarts itself with the new capability on. Once everything is configured the
chip reads **POWERED UP** — and if a compact layout hides it, `?setup=1`
reopens the same panel.

- **Where keys land:** Pinokio → the app's ignored `pinokio/ENVIRONMENT`; a
  terminal clone → the repo-root `.env`. Either file is made owner-only
  _before_ a secret is written into it. These are local plaintext files,
  excluded from Git; the app uses your keys to contact the providers.
- **Keys you already have stay yours:** values from your shell or the macOS
  Keychain show as _configured externally_ and are read-only to the panel.
- **What to get first:** the free [Cesium ion](https://cesium.com/ion) token
  (eligible personal, non-commercial use; current terms and quotas apply) for
  photorealistic 3D and world terrain; a Google Maps key only for the
  billing-enabled, metered route + Google place search; OpenAI when you want to
  talk to the world. Full map, costs included, in [Keys & Costs](#-api-keys).
- **Your own security cameras:** below the keys, **HOME SECURITY · and
  **BUSINESS SECURITY** add any number of private sites and cameras — through
  Home Assistant, a username + password snapshot address, or the browser
  feed relay. Setup, notes and limits:
  [Your Own Security Cameras](#-your-own-security-cameras).

</details>

The server binds to **localhost** on both paths, and Provider Settings answers
requests only from your machine and, with `GEV_TAILNET_DASHBOARD=1`, your own
phone over Tailscale
([Mirror of PC GEVC on Cell](Mirror%20of%20PC%20GEVC%20on%20Cell/README.md):
the PC's dashboard on your phone, where everything works except removing
or deleting what is stored on the PC). Browser-side keys (Google Maps, Cesium ion)
must be restricted at their providers — [SECURITY.md](SECURITY.md) shows how,
and it carries the LAN-sharing rules alongside [Keys & Costs](#-api-keys).

---

## 🕐 The First Five Minutes

Choose a first-run mission, or try these in order. Your starting basemap depends on the keys you've added.

1. **Light up the sky.** Turn on **Live Flights** in Data Layers — thousands of live aircraft, gliding on real telemetry, detection mesh already reading the scene. Click one: the camera locks on, a trail draws behind it, and its live telemetry card comes up.
2. **Take the controls.** Hit **COCKPIT** on your tracked plane and ride it down, switching sensors mid-flight: NVG into Ironbow FLIR.

3. **Drop into a busy airport.** Search one and descend to the taxiways with **3D** aircraft on — grounded contacts, taxi trails, the whole apron working in real time.

4. **Look through a public camera.** Pick a city in Canada, the US or one of 166 other countries and territories and turn on **Cameras** (the CCTV layer) — the nearest public cameras load, up to 1,000 within 50 km of the place you picked. Pick a city outside that area and the cameras move with you, even within one state. Austin and London add their live city packs when you select them (California's Caltrans pack also needs `CCTV_CALTRANS_DISTRICTS`), and the live packs reach further — Finland, Delaware (live video) and more. The feeds aren't webcam embeds — they project _into_ the 3D city. Cycle coverage to **VIEWSHED** and every camera draws its estimated coverage volume — where it reaches, and where it goes blind.

5. **Track something in orbit.** Turn on **Satellites** and click the ISS to select it — the camera centres it and shows its orbit ring — then click it again, or press **Follow** on its card, to ride along at orbital distance.

6. **Switch the optics.** Tap `1`–`6` — FLIR, NVG, CRT — and the whole live planet re-renders through a different sensor.

7. **Talk to it** _(needs an OpenAI key)_: _"Take me to LAX and select the nearest airborne aircraft."_
8. **Come home.** Hit **Reset Globe** — or just say _"zoom out to a globe view."_

**Keyboard:** `1`–`6` visual styles · `H` HUD · `D` detection · `C` CCTV · `` ` `` frame rate · `Esc` out. Trackpad pinch zooms the globe.

---

## 🎙️ Talk to It

<details>
<summary><b>Providers, chat, ChatGPT OAuth and the voice check</b></summary>

The standalone app offers **OpenAI** and **Gemini** under **AI Provider** in Settings, one choice shared by voice and chat. OpenAI is the initial default; your choice is saved in this browser. To use Gemini, add `GEMINI_API_KEY` in Provider Settings or your local `.env` file, then select Gemini. `GEMINI_LIVE_MODEL` defaults to `gemini-3.8-live`. The permanent key stays on the local server, which issues a constrained, single-use session credential.

Changing provider ends the current conversation. If voice is on, the new provider starts with the same open-mic or push-to-talk mode; a held Space key is not carried over. Gemini uses the same map actions and captions, but has no OpenAI cost meter or MINI tier. When Gemini reports that its session has expired, start voice again for a new conversation. The AI Provider setting does not change the OpenAI-backed AI HUD summary.

Next to the mic, **CHAT** opens a typed chat with silent replies. It uses the selected provider and the same map actions, and never asks for the microphone. OpenAI chat needs an API key (`OPENAI_CHAT_MODEL`), so it is off while `GEV_PREFER_CODEX_OAUTH` pins OpenAI to ChatGPT OAuth; Gemini chat uses a separate text model (`GEMINI_CHAT_MODEL`). On wider screens chat and voice dock at the bottom-left corner, clear of the globe's centre and the right column; drag a panel's header to move it, and Dock returns it. Their panels can be minimized or expanded. Rows in a result open the item they name.

> Voice starts on an **OpenAI key**. On the same machine it can instead use an opt-in signed-in **ChatGPT/Codex OAuth** session; the API-key path remains the default. Selecting ChatGPT OAuth in Provider Settings reuses an existing local sign-in or starts the Codex browser sign-in flow and selects OAuth when it completes. The mic's provider control also runs the same commands through Claude, a custom endpoint, OpenRouter, Grok, or NVIDIA, using the keys already saved for Ask. Without a key for the provider you picked, the app still runs — the mic button just reports voice is unavailable. The OpenAI key still drives the **AI HUD summary**: a terse, five-word intelligence-style readout of the current view that regenerates as you move.

The OAuth option is experimental. OpenAI documents ChatGPT plan usage for the [Responses API](https://developers.openai.com/siwc/token-sharing-open-source/models-and-inference); a supported third-party Realtime contract for reusing Codex tokens has not been confirmed. A successful token mint does not establish billing or support terms.

GEV reads Codex's file credentials but does not write or refresh them. It checks token shape and expiry, and reports expired sign-in as requiring re-authentication. The login button runs `codex login`, permits one pending attempt, and reports exit failures or a two-minute timeout. `CODEX_HOME` must match the directory that Codex uses. If `CODEX_AUTH_JSON` points elsewhere, sign in separately or fix that mismatch before using the button. Codex credential storage must use `auth.json`; Keychain-only and in-memory storage are not readable by GEV. On Windows the button starts Codex without a shell: Codex's own `codex.exe`, else an npm-installed Codex's `codex.js` run with Node (the `codex.cmd` shim itself is never run), found on PATH folders given as full paths. Set `CODEX_BIN` to a full path when Codex is elsewhere. See [Codex credential storage](https://learn.chatgpt.com/docs/auth#credential-storage).

For a live voice check, run `node scripts/qa-voice-auth.mjs http://127.0.0.1:4189 oauth microphone.wav` against your local dev server. Use a WAV with three seconds of leading silence followed by a short spoken reply request. Replace `oauth` with `api-key` to check the API-key path. The check verifies audio input, a completed spoken reply, usage, resource cleanup, and reconnect. It saves screenshots and credential-free results under `.gev-logs/voice-auth/`.

</details>

Click **GEV MIC**, grant the microphone, and just talk. This is more than a voice-controlled remote:

- **🧠 It knows what it's looking at.** The agent pulls live scene context before answering — including coordinates, street names, active layers, and view scale. Ask _"what city is this?"_ mid-flight and it knows.
- **🎯 Entity Q&A.** Click any plane, ship, or datacenter and ask _"what's this?"_ It answers using the object's live telemetry.
- **👁️ Visual grounding.** At street level, it reads a viewport screenshot to identify legible signage and building names, and is instructed never to hallucinate labels.
- **🎬 Cinematic framing.** _"Show me the planes overhead"_ pulls the camera back, angles it, and frames the live traffic like a director.
- **🔒 Honest and secure.** The agent only confirms actions that succeeded. Your `OPENAI_API_KEY` never touches the browser; the client only gets a short-lived session token. If you choose **USE CHATGPT OAUTH** in Provider Settings, the local server uses that sign-in only to mint the same kind of short-lived Realtime credential, and refuses the OAuth path for non-loopback clients.
- **🎙️ Same commands, more voices.** Grok is a live voice socket; the xAI key stays on this machine and the browser only receives a short-lived secret. Claude and NVIDIA use this browser's speech. OpenRouter transcribes and speaks on its audio routes. A custom endpoint does that when it has audio routes, and this browser's speech when it does not. Those five do not use the OpenAI spend cap, and a street-level screenshot stays on the OpenAI session.

Thirty-nine tools (thirty-eight unless an Overpass server is set) — the commands below come straight from the product's voice test suite and tool playbook:

**🎥 Direct it** — drone-operator camera verbs:

“Rotate the globe” spins Earth to the right continuously; ask for left, a speed,
or stop. If it refuses, follow its reset-and-rotate or further-zoom guidance;
camera input stops rotation.

> 🗣️ _"Take me to Tokyo."_ · _"Orbit around this area slowly."_ · _"Draw the walking route from the Capitol to Zilker Park."_ → _"Fly the route we just drew."_ · _"Zoom out to a globe view."_

**🖊️ Annotate it** — a whiteboard over the real world:

> 🗣️ _"Outline the state of Texas."_ · _"Annotate the Texas State Capitol and its grounds"_ — it draws the **actual enclosing boundary**, not a circle. · _"How far is the Eiffel Tower from the Louvre?"_ — a connector arrow appears and it speaks the distance. Everything persists until you say _"clear the map."_

**🖐️ Press anything** — every button, menu, tick, slider and text field in every box (Outbreak, Ultra, Social Media, Ask, POWER UP) is reachable by its label:

> 🗣️ _"Open Outbreak and set the pathogen preset to measles."_ · _"Run the epidemic model."_ · _"Set compare against to no interventions."_ · _"Set variant emergence to second strain."_ · _"Set hospital stay to twelve days."_ · _"Download the epidemic results."_ · _"Untick show photos on map."_ · _"Search posts for flooding in Calgary."_ — a closed box opens first. Buttons that delete, clear, send or share wait for your spoken yes, and key or password fields are left for you to type. The epidemic model is a scenario tool for exploring what-ifs, not a forecast of real cases.

**🚆 Every rail line on the globe** — Outbreak finds every rail line on the globe once in the background, lights it by reach from every outbreak and every landing, and carries rail travellers in the epidemic model.

**✍️ Or draw it yourself** — TOOLS ▸ **Draw**: pick Area, Line or Pin and a colour, click the vertices on the real world, double-click to finish, then name, recolour, hide or fly to each shape from its row. Same whiteboard, same persistence, no microphone needed.

**🔎 Interrogate it** — analyst queries against the live layers:

> 🗣️ _"How many flights are over Texas right now?"_ · _"Which ships are headed to Oakland?"_ · _"What is the biggest fire near Los Angeles?"_ · _"Is anything flying above forty thousand feet?"_ · _"When does the ISS pass over next?"_ · _"How many datacenters are in view?"_

**🎛️ Operate it** — the whole console, hands-free:

> 🗣️ _"Switch to night vision and turn on the flights layer."_ · _"Turn on the camera viewsheds."_ · _"Play a news radio station near Austin."_ · _"Track that plane."_ → _"Enter Cockpit."_ · _"Show me only Delta flights."_ · _"Show me yesterday at 6 pm"_ → _"Play it at hour speed."_ → _"Go back to live."_

**And the rapid-fire tier** — one sentence each:

> 🗣️ _"Show me global infrastructure."_ (stages the layers and pulls back to the globe) · _"Play Orbital Watch."_ (a full cinematic scene) · _"Set detection density to fifty percent."_ · _"Next contact — helicopters only."_ (mid-cockpit) · _"Show me space missions."_ · _"Switch to OSM."_ · _"Sharpen the image a touch."_ · _"Switch to the tactical layout."_ · _"What's turned on right now?"_

---

**💬 Or ask from Claude and Codex.** God's Eye View is also an MCP server: ask Claude Desktop, Codex or ChatGPT desktop to show a place, and the live globe opens right in the conversation. Setup takes a minute — see [docs/MCP_SETUP.md](docs/MCP_SETUP.md).

## 🛰️ What's on the Globe

Layers and map sources. **Most have a keyless path, and most of those need no configuration at all.** Some offer additional capabilities with a provider key. (🟢 no key · 🟡 free key · 🔴 metered.)

<details>
<summary><b>All layers and map sources, with sources and keys</b></summary>

| Layer                                   | What you get                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Source                                                      | Auth                                                                                                |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| 🗺️ **Map Stack**                        | Esri satellite imagery, Google Photorealistic 3D, OSM, plus additional ion-hosted stacks                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Esri / Google / Ion / OSM                                   | 🟢 Esri satellite + OSM · 🟡 ion-hosted Google 3D + world terrain · 🔴 direct Google + place search |
| ✈️ **Live Flights**                     | 11,000+ live aircraft + route history                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | OpenSky + adsb.lol                                          | 🟢 (🟡 optional for more polling credits)                                                           |
| 🎖️ **Military Flights**                 | ADS-B military traffic in amber, emergency broadcasts in red                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | adsb.lol                                                    | 🟢                                                                                                  |
| 📡 **GNSS Integrity**                   | Regional navigation accuracy scores; anomalies do not confirm interference                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | adsb.lol, GPSJAM aggregation                                | 🟢                                                                                                  |
| 🔥 **Fire Perimeters**                  | Incident boundaries as one translucent ember burn area each with a clean ember-orange edge, plus a compact FIRMS-style ember glow from afar that dissolves into the mapped boundary as you zoom in and a name label at middle zoom; size, containment, cause and last growth on each card when the source reports them                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | WFIGS / NIFC                                                | 🟢                                                                                                  |
| 🚢 **Live Vessels**                     | Thousands of ships worldwide                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | AISStream                                                   | 🟡                                                                                                  |
| 🛰️ **Satellites**                       | About 1,600 objects in seven classes (Stations, Imaging, Telecom, Starlink, Probes, Debris, Classified) with a toggle and a live count each; Starlink loads its whole shell                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | CelesTrak; classified satellites: Amateur Optical Tracking (SeeSat-L) | 🟢                                                                                                  |
| 🌍 **Earthquakes**                      | Global seismic activity, last 24h                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | USGS                                                        | 🟢                                                                                                  |
| 📰 **News**                             | The last 24 hours of news in Context's **News** list, narrowed to 12, 6, 3 or 1 hours, with picture cards and clips. **Conflicts**: physical violence worldwide from GDELT's event files, one report per story at GDELT's place for it, plus Liveuamap's mapped items with a key. **Local**: the news of the country at the view centre, its outline and name on the globe; a disputed area of the bundled list, or a territory without a country code, is named as itself. Places and categories are machine-coded and can be wrong                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | GDELT · Liveuamap · World News API, or your own news server | 🟢 Conflicts · 🟡 Local (World News API) · 🔴 Liveuamap items                                       |
| ◍ **Air quality**                       | Eligible concentrations rated on a US AQI computed per station or per pollutant on EEA bands (CO on WHO-based bands). Inspect shows nearby readings and a keyless CAMS estimate when no station is close                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | OpenAQ · Open-Meteo                                         | 🟢 estimate · 🟡 station key                                                                        |
| 🚗 **Traffic** | Simulated vehicles on OSM roads, with road geometry from OpenFreeMap vector tiles (Overpass is the fallback). With TomTom, live flow speeds drive the simulation and congestion colors below ~8 km; individual vehicle positions are not live observations | TomTom + OpenFreeMap / OSM | 🟢 simulation · 🟡 live flow speeds |
| 📹 **CCTV Mesh** | Public cameras from four packs: Canada (9,615: Ontario 511 · DriveBC · Alberta 511 · Québec 511 · city systems · Atlantic provinces and more), the US state DOTs (48,697, listed via Road511), international (103,573 after dedupe; the exact number is in `tools/camera-pack/cctv_sources.intl.report.txt`: Windy · WebcamGalore · WorldCam · Panomax · feratel · OpenStreetMap · national road agencies and more) and the operators' own lists (17,345 more: Georgia · Illinois · New York City · Alabama · Houston · Seattle · Montréal · Toronto · South Korea · Finland · Taiwan · Indonesia and more); see [CAMERA_PACK.md](tools/camera-pack/CAMERA_PACK.md) and [DATA_SOURCES.md](DATA_SOURCES.md). School, university, college and library cameras are left out. Every camera is stored, but only the nearest 1,000 within 50 km of the place you select load, projected _into_ the 3D space. Austin · California (Caltrans) · London (TfL) live packs download only when their area is selected. Live city packs: Austin · Texas (TxDOT) · California (Caltrans) · London (TfL) · Ontario (511, free developer key) · Ottawa (City of Ottawa, free access certificate) · Finland (Fintraffic) · British Columbia (DriveBC) · Estonia (Tallinn, Tarktee) · Delaware (DelDOT live video) · New South Wales (Live Traffic NSW) · Calgary · Norway (Statens vegvesen) · Iceland (Vegagerðin) · Québec (MTQ locations with Québec 511 links, Montréal locations, regional webcams) · Oregon (TripCheck) · Japan (MLIT river cameras) · opt-in New York City (NYC DOT TMC, needs your own NYC DOT agreement) · opt-in Québec 511 in-browser video (embedding terms unconfirmed). US cameras that publish no image are looked up through Road511 only when you open one. Positions are published or attributed; poses are estimated priors **you calibrate by dragging a gizmo on the camera itself** | City APIs + state DOTs + road agencies + webcam directories | 🟢 (🔴 Road511 key for US cameras with no public image) |
| 📷 **Mapped ALPR Cameras**              | License-plate-reader camera locations tagged by OpenStreetMap contributors, loaded one city-sized view at a time with markers for covered cities at globe scale, with **SHOW NEAREST**. Locations and tags only: no plate data, no video                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | OpenStreetMap (incl. DeFlock mapping)                       | 🟢                                                                                                  |
| 📷 **Street Level**                     | Street-level photos, one chip per provider on its Data Layers row: coverage on the streets, image cones, and each photo on its own card in Context with **EXPAND** for a larger view. Mapillary, Google Street View, KartaView and Panoramax                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Mapillary · Google · KartaView · Panoramax                  | 🟢 KartaView, Panoramax · 🟡 Mapillary token · 🔴 Google Maps key                                   |
| 📻 **Radio**                            | Geolocated world radio with an **analog tuner** — drag the needle across up to 750 stations and the globe flies to each broadcaster                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Radio Browser / broadcasters                                | 🟢                                                                                                  |
| 🚌 **Transit**                          | Live buses, trams, metros, trains and ferries with delayed playback between reports, selected-vehicle trails, and mode-coloured DETECT labels — Boston, Austin, Minneapolis, Helsinki, the Netherlands, Norway, South East Queensland, Cairns, Rio de Janeiro (buses and BRT), Szczecin, Lisbon (Carris Metropolitana and the city’s Carris), Prague, Warsaw, Kraków, Poznań, Gdańsk, Rzeszów, Vilnius, Bucharest, Cluj-Napoca, Iași, Rome, Turin, Venice (buses and waterbuses), Bordeaux, Montpellier, Rouen, Toulon, Le Havre, Tours, Málaga, Sendai, Johor Bahru, Kota Bharu, Adelaide, Atlanta, Denver, Edmonton, Halifax, Victoria, the trams of Philadelphia, Seattle, Cincinnati, Charlotte and Toyama, and ten in Ontario: Toronto (surface vehicles; the subway publishes no positions), Mississauga, Hamilton, Durham Region, York Region, Guelph, Burlington, Barrie, Kingston and Waterloo Region (ION light rail). Trams, light rail and metro are here, not in Rail                                                                                                                                                                                                                                                                                                                                                                                                                                              | Operator GTFS-Realtime feeds                                | 🟢                                                                                                  |
| 🚆 **Rail**                             | Live trains, railway only (commuter, regional, national and international), across the US, Australia, Ireland, Finland, Spain, Norway and Malaysia, from 19 keyless operator feeds: live GPS positions from 18 of them and Irish Rail’s station reports, 17 live out of the box, and Renfe long and medium distance and KTMB once their pack is built. The layer places no train from a timetable; a server that serves trains it placed has them drawn dimmed in a hollow ring. Opt-in packs (`node scripts/build-rail-paths.mjs --feed <id>` or `--all`) add the operator’s own route lines, stop names, next stops and trip-update delays. Coloured by service category (local, regional, national, international) with a filter chip and legend for each; trains are drawn once when several feeds carry them, and open a card per train. Buses, trams and metro in mixed feeds are dropped by the server                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Operator GTFS-Realtime feeds (static GTFS for opt-in packs) | 🟢                                                                                                  |
| 🚲 **Bikeshare**                        | Live station availability                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | GBFS                                                        | 🟢                                                                                                  |
| 🧭 **Directions**                       | Click A and B on the globe for a street-following drive, walk or cycle route draped on the terrain with turn-by-turn steps — then FLY the camera along it. No key, no geocoder, no mic                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | OSRM on FOSSGIS servers (OpenStreetMap)                     | 🟢                                                                                                  |
| ⌖ **OSM Places**                        | Voice place search ("hospitals in Kathmandu") from OpenStreetMap, drawn as numbered points that follow-up questions can filter. Needs your own Overpass server (`OVERPASS_UPSTREAMS`); off otherwise                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 🔥 **Active Fires**                     | Live NASA FIRMS detections, trailing 24h                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | NASA FIRMS                                                  | 🟡                                                                                                  |
| 🚀 **Space Missions**                   | Rolling 30-day launches with payload, stage, and recovery detail                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Launch Library 2                                            | 🟢 (🔴 optional paid token raises the allowance)                                                    |
| 🎖️ **Mapped Installations**             | Viewport-bounded military-site context from community mapping — incomplete by nature, and labeled that way                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | OpenStreetMap                                               | 🟢                                                                                                  |
| 🚫 **Prohibited & Restricted Airspace** | FAA prohibited (P) and restricted (R) special-use airspace as ground polygons, with name, altitude range and times of use on select. Not the UAS Facility Map or UAS flight restrictions; informational only, not for flight planning                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | FAA SUA                                                     | 🟢                                                                                                  |
| 🦉 **Wildlife Sightings**               | Wildlife observed within 48 h (whales 7 d): density glow, taxon badges and anchored photo cards with creator/licence credit. Salish Sea marine mammals via Acartia; sensitive locations shown as 0.2° cells. Not a census                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | iNaturalist, Acartia                                        | 🟢                                                                                                  |
| 🌬️ **Wind**                             | Animated 10 m forecast wind with an optional speed, temperature or pressure color field and a reading at map center                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | NOAA GFS / ECMWF IFS                                        | 🟢                                                                                                  |
| 🌦️ **Observed Weather**                 | Rain radar (contiguous US), Satellite clouds (GOES regional or global infrared, Clouds only or Full image) and Lightning density (Americas and Pacific) on one history timeline                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | NOAA nowCOAST                                               | 🟢                                                                                                  |
| 🌀 **Cyclones**                         | Advisory positions, forecast tracks and uncertainty cones (Atlantic, eastern/central North Pacific); warnings with 34-knot wind danger areas elsewhere                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | NOAA NHC / CPHC · JTWC                                      | 🟢                                                                                                  |

</details>

**Weather, keyless.** **Wind** animates 10 m forecast flow from NOAA GFS or ECMWF IFS, with an optional color field and a reading at map center. **Rain radar**, **Satellite clouds** and **Lightning density** are observations on one history timeline: the world timeline moves through them (drag back, **Play**, **Live**), and Inspect's Weather card shows each reading and its age; **Cyclone advisories** draw NHC and CPHC positions, forecast tracks and cones, and JTWC warnings with their 34-knot wind danger areas for the other basins. On Google 3D Tiles the observed layers float above the city as translucent shells, sharpened around your view.

In the app, **Data Layers** groups them as Movement, Cameras, Infrastructure, Events, Weather and Audio; Directions sits in the separate **Tools** panel with Draw, Import and Workflows. OSM Places has no row: the voice search turns it on.

**The basemap ladder — what each tier buys you:**

| You have                   | The globe you get                                                                                                                                                            |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🟢 Nothing                 | Esri World Imagery satellite basemap + keyless terrain, in 2D. OSM takes over automatically if Esri is unreachable; if terrain is unavailable the globe continues without it |
| 🟡 A free Cesium ion token | **Google Photorealistic 3D cities** and world terrain — eligible personal, non-commercial use; current ion terms and quotas apply                                            |
| 🔴 A Google Maps key       | The same 3D direct from Google, plus Google place search — the billing-enabled, metered route                                                                                |

**Also on the globe:** neighborhood overlays · an optional cockpit WX cloud effect. **Bundled static infrastructure:** Datacenters (4,352), Dams (706), and Submarine Cables (712).

**Switching places.** Pick a spot in another province, state or territory (or another country) by search, a LOCATION or site pill, or by scrolling there and clicking the map, and the data layers move with you. The old place's feeds stop and the memory held for it is released: layer data in the browser, its 3D map tiles once the new view has loaded, and the local server's in-memory caches. The on-disk cache stays, so going back is still fast. The same layers stay on and load at the new place. Moving around inside one province or state changes nothing. Worldwide feeds (flights, ships, satellites, earthquakes, fires) keep their global data and only drop what was built for the old view.

**Missing a layer you want?** Open an issue — or add it and send the PR.

---

## 📷 Street Level

<details>
<summary><b>Street Level setup and use</b></summary>

> Street-level photos from any provider, each opened on its own card in Context. This build ships **Mapillary** (a free client token), **Google Street View** (your Google Maps key), **KartaView** and **Panoramax** (no key).

**Setup.** At [mapillary.com/dashboard/developers](https://www.mapillary.com/dashboard/developers), register an application with **Read** access and copy its **Client Token** (`MLY|…`). Paste it into **POWER UP → Mapillary**, or set `MAPILLARY_CLIENT_TOKEN` in `.env` and restart. Without it Street Level starts on **KartaView** instead, and the Mapillary chip says which key to add. **Google Street View** uses `GOOGLE_MAPS_API_KEY` with the **Maps JavaScript API** enabled for it in Google Cloud; its chip starts off, since every panorama is billed to the key. **KartaView** and **Panoramax** need nothing: their public APIs are keyless.

**Use.** Turn on **Street Level** under DATA LAYERS → Cameras. Its row there holds the provider chips, the filters, the coverage line and OPEN; a photo opens on its card in Context. Each provider has a chip in its own colour (Mapillary green), and one is lit at a time: lighting one switches the others off. Mapillary, which is free, is lit by default when its token is set; otherwise KartaView is. Zoom in to street level (below 60 km) for the coverage lines; at globe scale, city markers show where the active providers have coverage. The **IMAGERY** (ALL / 360° / FLAT) and **SINCE** filters apply to Mapillary, KartaView and Panoramax; Street View panoramas are all 360°, so with Street View lit the filters are hidden. A click on a Mapillary coverage line opens the nearest photo returned for that sequence when available, or the nearest photo in the lookup otherwise. Cones mark the sequence's photos and open them directly. Light **KARTAVIEW** (purple) and zoom in below about 6 km: its lines are the streets KartaView has photos of, and a click on one opens the photo nearest the click, flat or 360° (drag to look around), with cones along its drive; **‹ ›** or ← → step through the drive (Shift+← →, ↑ ↓ and + − look around a 360° photo; pinch zooms on a phone). Photos KartaView has archived are skipped, and where all are archived the row says so. For KartaView, **SINCE** goes by upload date, as KartaView's own map does (it can filter by nothing else), and the row notes it beside the SINCE value (ANY DATE (by upload date)); KartaView filters its lines on its own server, and a filtered area KartaView has not drawn before can take several seconds. Light **PANORAMAX** (orange) for the open, federated commons (strongest in France and Belgium): below about 60 km its lines are sequences. A click on a line opens that sequence's picture nearest the click without moving the camera, flat or 360°, with cones along the sequence around it; **‹ ›** or ← → step through it, and both filters apply. Its caption names the picture's authors (or the instance holding it) and licence (mostly CC BY-SA 4.0; pictures on the IGN instance are Licence Ouverte 2.0). On the **Google 3D** map (Google's terms keep Street View off other maps, where it does not appear), light **GOOGLE STREET VIEW** and click a street from below 3 km, or press **OPEN STREET VIEW** for the view centre, to open Google's panorama there; step along its arrows. Beneath the photo, beside its credit: **EXPAND** (in-page viewer where supported; Esc closes it) and **FIT / FILL** (Mapillary, and flat KartaView and Panoramax photos). The caption links to the image on the provider's site, and the globe credits each provider that is on ("© Mapillary contributors, CC BY-SA 4.0", "Street View imagery © Google", "© KartaView contributors, CC BY-SA 4.0", "© Panoramax contributors, licence per picture"). KartaView's own photo pages fail for signed-out visitors, so its link opens the full-size photo.

Share links carry the provider switches and filters (`0.m.0` Mapillary off, `0.m.0_0.r.google-1` Street View on, `0.m.0_0.r.google-0*kartaview-1*panoramax-0` KartaView on and `0.m.0_0.r.google-0*kartaview-0*panoramax-1` Panoramax on, as the app writes them (`0.m.0_0.r.kartaview-1` and `0.m.0_0.r.panoramax-1` work too; a link that leaves out `m` keeps Mapillary, the default, lit), `0.p.p` panoramas only, `0.s.365` the last year). To add a provider, implement the contract in `src/layers/streetLevel/registry.js` and register it in `src/app/layers/streetLevel.js`.

</details>

## 🎬 Reconstructions and the Series

This started as a mad science experiment that suddenly blew up. Next thing you know, Iran happened. Bilawal reconstructed it in 4D. The questions we kept getting: when can I use this thing, and can I bring my own data to the party?

<table>
<tr>
<td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=o_FJ1NIH9yw"><img src="https://img.youtube.com/vi/o_FJ1NIH9yw/mqdefault.jpg" alt="God's Eye View Blew Up. Here's What You Can Do With It." width="100%"></a><br><a href="https://www.youtube.com/watch?v=o_FJ1NIH9yw"><b>God's Eye View Blew Up. Here's What You Can Do With It.</b></a><br><sub>3.1M views on YouTube</sub></td>
<td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=0p8o7AeHDzg"><img src="https://img.youtube.com/vi/0p8o7AeHDzg/mqdefault.jpg" alt="I Built God's Eye View to Monitor Iran in 4D" width="100%"></a><br><a href="https://www.youtube.com/watch?v=0p8o7AeHDzg"><b>I Built God's Eye View to Monitor Iran in 4D</b></a><br><sub>1.9M views on YouTube</sub></td>
<td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=GRJaKcXZS94"><img src="https://img.youtube.com/vi/GRJaKcXZS94/mqdefault.jpg" alt="We Got Open Source God's Eye Before GTA 6" width="100%"></a><br><a href="https://www.youtube.com/watch?v=GRJaKcXZS94"><b>We Got Open Source God's Eye Before GTA 6</b></a><br><sub>1.2M views on YouTube</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=pMZR4HmziyA"><img src="https://img.youtube.com/vi/pMZR4HmziyA/mqdefault.jpg" alt="Florida Learjet Crash - Final 78 Seconds Reconstructed in God's Eye View" width="100%"></a><br><a href="https://www.youtube.com/watch?v=pMZR4HmziyA"><b>Florida Learjet Crash - Final 78 Seconds Reconstructed in God's Eye View</b></a><br><sub>3.5M views on YouTube</sub></td>
<td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=ccZzOGnT4Cg"><img src="https://img.youtube.com/vi/ccZzOGnT4Cg/mqdefault.jpg" alt="God's Eye View Reveals Iran's Chokehold on the Global Economy" width="100%"></a><br><a href="https://www.youtube.com/watch?v=ccZzOGnT4Cg"><b>God's Eye View Reveals Iran's Chokehold on the Global Economy</b></a><br><sub>700K views on YouTube</sub></td>
<td width="33%" valign="top"><a href="https://www.youtube.com/watch?v=g3toZwkrQQE"><img src="https://img.youtube.com/vi/g3toZwkrQQE/mqdefault.jpg" alt="God's Eye View Just Got a Massive Upgrade (Thanks To You!)" width="100%"></a><br><a href="https://www.youtube.com/watch?v=g3toZwkrQQE"><b>God's Eye View Just Got a Massive Upgrade (Thanks To You!)</b></a><br><sub>502K views on YouTube</sub></td>
</tr>
</table>

More reconstructions, interviews and press: [godseyeview.ai/press](https://godseyeview.ai/press/) · [the full series on YouTube](https://youtube.com/playlist?list=PL6qSg2I-7_koPbDnSMo0QeeHX_RknA2uv&si=nBGYMoHWQw41v93Q)

---

## 🏠 Your Own Security Cameras

Put your own home and business cameras on the globe next to the public ones.
They switch on with the **CCTV** button and appear in the CCTV panel and as map
cards, but they stay out of the public camera pipeline: their camera list,
logins and pictures go through a separate private camera server
(`/api/private-cams`) on your machine, kept apart so it can be hardened further
on its own.

**Add a site:** **POWER UP** → below the keys → **HOME SECURITY · or
**BUSINESS SECURITY** → **+ ADD HOME SITE** / **+ ADD BUSINESS SITE**. Any number
of sites, any number of cameras per site.

| Step                | How                                                                                                                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Place the site**  | Type a street address or a postal / ZIP code and press **LOCATE** (OpenStreetMap). A house-number match is placed exactly; otherwise the result is marked _Street only_ or _Approximate_. |
| **Aim each camera** | Pick a compass facing (N, NNE … NNW). Cameras spread about 12 m around the site, each on the side it faces.                                                                               |
| **Fine-tune**       | Drag a private camera icon on the map to its exact spot; a click still opens the camera.                                                                                                  |
| **Size the view**   | Click the **S / M / L / XL** badge on a map card (or drag it) to resize the cards; click or drag the CCTV panel's edge to widen the panel.                                                |
| **Jump there**      | Located sites appear as 🏠 / 🏢 pills at the front of the **LOCATION** bar (two rows).                                                                                                    |

**Three ways to connect a home site** — the site's sign-in choice:

| Sign-in                                    | Use it for                                                                                                                                 | What the app fetches                                                                                                                                    |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Home Assistant long-lived access token** | Any camera Home Assistant can show — for example cameras on a SmartHub or base station through Home Assistant's HomeKit Device integration | **Bridge URL** (e.g. `http://homeassistant.local:8123`) + camera entities such as `camera.front`, read from `/api/camera_proxy/<entity>` with the token |
| **Username + password**                    | Cameras, NVRs or bridges with a still-image (JPEG) snapshot address                                                                        | each camera's snapshot URL, with Digest login (Basic only when the camera asks for it)                                                                  |
| **Browser feed relay (Chrome extension)**  |

**Business sites** use a snapshot URL and one login per site — Hikvision,
Dahua, Axis, Reolink, Amcrest and most others (e.g.
`https://192.168.1.64/ISAPI/Streaming/channels/101/picture`). A login is never
sent over plain http beyond your local network, and an HTTPS camera's
certificate fingerprint can be pinned.

### cloud-only cameras

No public API, no per-camera picture address, no RTSP for other
apps and no email snapshots, and my.XXXX.com sits behind bot protection with
two-step verification. GEV never signs in and never works around that
protection. Two routes work:

**1. Browser feed relay** — no extra software, uses the tab you already
have open.

**2. Home Assistant, fully local** — for cameras on a SmartHub or base
station that supports Apple HomeKit. Pair the hub with Home Assistant's
[HomeKit Device](https://www.home-assistant.io/integrations/homekit_controller/)
integration (not _HomeKit Bridge_), create a long-lived access token in your
Home Assistant profile, and use the token sign-in above. Snapshots are taken on
request (640×480 by default).

Community bridges or the Scrypted plugin sign in to the
cloud themselves with browser-impersonation libraries; GEV does not set
those up. For other cloud-only brands the same rule applies: if Home Assistant
can show the camera, use the token sign-in; if a local device offers a JPEG
snapshot address, use username + password.

### Security at a glance

- An Ultra Security Package (its cards are at the bottom of the ULTRA SECURITY
  PACKAGE tab) follows a tracker or a phone on the map and can save what the
  map knows within 50 km of it, under
  the git-ignored `config/device-recordings/`, never served as a file. A phone
  is reached only through an app installed on it, never by its number. The
  simplest way is "Reports to this app": the phone's tracking app (Traccar
  Client, OwnTracks, GPSLogger, Overland) sends positions to a small listener
  on port 44173 (`DEVICE_REPORT_PORT`) that serves that one route and nothing
  else, opens only while such a device is saved, and admits a report by the
  device's own 256-bit key alone. Keep that port inside your network or a VPN
  (Tailscale, WireGuard); never forward it, or the app's port, on your router.
  Windows Firewall needs an inbound rule for it (see `.env.example`): the
  Public profile, which a VPN adapter falls under, blocks node.exe by default.
  A device with a recording also shows its saved route on the map as a line
  under its live trail (`/api/device-feeds/track/<id>`, positions only).
- Share help tokens (Ultra Security Package box → SHARE ENCRYPTED ULTRA TOKENS) are
  256-bit bearer secrets minted on this machine and kept AES-256-GCM sealed
  under the git-ignored, owner-only `config/ultra-tokens.key` in
  `config/ultra-tokens.json`, never served as files. The key file holds one
  master key; HKDF-SHA256 derives a separate AES subkey and HMAC subkey from
  it (v2 seals and checks; v1 records written under the raw key still open),
  and the token file carries a `keyId` header naming the key it was written
  under, so a swapped key is noticed without opening a seal, and a `storeMac`
  check over every row's id, hash, check and revocation in order, so a row
  removed, copied in, reordered or stripped of its check by hand is told
  (the box says the store was changed; a mint, revoke or edit accepts the
  file as it is). The key file's owner-only protection is checked again
  every time the key is read, not only when it was written: widened rights
  read `key-exposed` in the box until they are restored or RESET TOKENS
  mints a fresh key. A token carries
  one thing: the location poll, `GET /ultra/help/network` with
  `Authorization: Bearer <token>`, on the same listener as the phone link
  (LAN or Tailscale). The token is never part of the address (owner ruling,
  2026-10-04: it is used for authentication only): the old
  `/ultra/help/<token>/…` form, and a poll with no or a malformed bearer,
  answer the same 404 as an unknown token and count as a miss. Many tokens
  are valid at once, one per holder, so REVOKE on one row stops that holder
  alone. It works only while its
  Network is on and you have pressed SEND HELP for that token's package:
  then the holder's own GEVC receives this phone's position and the incident
  classification, and nothing else. There is no page and no message box.
  Until SEND HELP the poll answers only "not now"; a token with Network off,
  and every other path under `/ultra/help/`, answers the same 404 as an
  unknown token. A stored flag that used to keep a token open does not open it. A
  token published to the group directory is location only too. Tokens are
  compared in constant time and rate-limited per address. Optional skill sets
  (Doctor, Paramedic, First Responder, Lifeguard, Firefighter, Search and
  Rescue, Brave, Strong, Crisis Counselor, Enforcer, Animal Control, HAZMAT,
  Ranger, Transportation, Mr./Mrs. Nice Guy, plus up to five custom names,
  or none) are written into the token string; Transportation and Mr./Mrs.
  Nice Guy are the two newest tick boxes, and Transportation is also what a
  call's HELP DELIVERY can ask for. A long custom name is shortened to the
  words the token can carry, and two that would share one code are refused.
  Encrypt seals that list inside the string under the token key so
  the token does not spell it out. No skills and Encrypt off leaves the short
  `uht1.` plus 43 characters. While this machine's token key still opens the
  seal, editing a token's flags in the token file and leaving the old check
  value makes the token answer 404 and marks the row tampered. Skill names are
  taken from the opened token. The token file keeps an empty skill list. At
  most 200 help tokens are kept. Deleting or replacing the key file does not
  stop existing tokens while that key opens nothing in the file: they still
  admit by hash. A second copy of the same token stays in the file, and the
  poll follows the one whose seal still opens. Deleting one token's check
  while another token still has its check answers 404 and marks that row
  tampered; the check is left missing. A file with no checks yet still
  admits. Minting a token under a replacement key stops the older tokens.
  The helpers file has a check over your number, each saved helper, and each
  stored call, not the phone model. Change the number or plant a call and
  leave the old check, while this key opens a seal, and that file is not used
  for texts or for reloading a call; the box says so, and the next save
  replaces it with what the box is showing. A help message whose check fails
  is not shown or read aloud when another message still has a check. A helpers
  file or an inbox with no check yet is still used. Wiping every helpers-file
  check or every message check looks like that older file. Replacing the key
  so it opens nothing still trusts them.
  Your number (SAVE MY #) is never shown to a token holder: it is where
  calls for help from your home list are texted, when an SMS relay is set
  up. REVOKE stops that one holder's token at its next request and no other
  holder's. The token is a bearer secret, so keep it private; the encryption defends
  against a copied or committed file, not an account that can write to this
  checkout (which could change the code itself), so a shared PC is treated
  as a compromised one. The desktop page never sends an SMS itself: texts go
  from this machine's server through the relay you set up, and a text-back
  or OPEN IN SMS link only opens a messaging app (the phone's own SMS app; on
  the desktop, whatever handles sms: links, such as Windows Phone Link).
- The help network (Ultra Security Package box → SEND HELP and HELP NETWORK)
  gives a token holder your position only while that token's Network is on
  and you have pressed SEND HELP, and only your name, the coordinates, the two
  times and one incident word: their GEVC polls `GET /ultra/help/network`
  on your listener every 20 s with `Authorization: Bearer <token>` and gets
  `{"released":false}` until then. Their
  GEVC texts only its own owner's SAVE MY # number, never yours, and your own
  token is never in your own home list. Tokens minted before this read NETWORK
  off. A handout is two things and never one link (owner ruling, 2026-10-04):
  your tailnet address, `https://<machine>.<tailnet>.ts.net`, and the Ultra
  Token. The reveal shows them as two lines, "Tailnet address:" and "Ultra
  Token:", with COPY ADDRESS and COPY TOKEN (no address line for a token with
  Network off), and the box says "Your tailnet address for holders: <origin>".
  Your home list of other people's handouts lives in the git-ignored, owner-only
  `config/ultra-network.json`, each of their tokens AES-256-GCM sealed under the
  same `config/ultra-tokens.key`, never served as a file and never painted or
  logged (rows show a host, never a token). ADD TO HOME LIST takes their name,
  their tailnet address and their Ultra Token as three fields and posts
  `{ add, address, token, name }`; a whole legacy link pasted into the address
  box is split in the panel, and the server refuses a body carrying `link`.
  Only https `*.ts.net` and
  `100.64.0.0/10` addresses are polled, re-checked immediately before each call,
  with no cookie, no Referer and no redirect followed; the only header
  credential is that entry's bearer, sent to nowhere but a base that passed
  that check, and
  every answer is treated as hostile. Each home-list entry has a check over
  its id, the address it is polled at, and the token's hash. Change that
  address and leave the old check, and the token is not sent there; the row
  says TAMPERED, and adding another entry does not fill the check in. Deleting
  one entry's check while another still has one does the same. A home list
  with no checks yet is still polled, and the next owner write fills them in
  from whatever the file says then. Wiping every home-list check looks like
  that older file, so a changed address is trusted on the next poll. The
  poller never writes the home list. The directory address and its write
  token, and the SMS relay (Twilio and a gateway saved beside it), have a
  check in `config/ultra-outbound.json` under the same key. That file holds
  only the checks. It is written when you save the directory from the box or
  the relay from POWER UP. A status poll does not write it, and the poller
  never writes it. Until that save there is no check and the value is still
  used. Change the directory address or the write token and leave the old
  check, and UPDATE HOME LIST and PUBLISH MY TOKEN refuse and nothing is
  fetched or written. Change the relay, including a gateway saved while
  Twilio is the one sending, and TEST SMS and help texts refuse until you
  save the relay again from POWER UP. Deleting that check file, or wiping
  every check in it, looks like a setting that was never saved, so the new
  value is trusted. One section with no check, while another has one, is
  still trusted. A key that opens nothing still trusts them. Replacing the
  key and then minting a token makes the old checks fail until you save that
  setting again. When its check still matches, the group directory is read
  only when you click UPDATE HOME LIST, over https, and a merge never deletes an entry and
  never follows an entry whose address changed (it says MOVED instead, until the
  directory agrees again; an entry you added by hand is never switched off by
  it). One pull adds at most eight entries to any one machine, so rows a
  directory invents for someone's machine cannot use up the requests that
  machine allows yours. A call you are receiving ends when it ends on the
  other machine's clock, even if that machine drops off the tailnet first.
  What you publish to the directory is location only: its holders get the
  position poll and nothing else — no page, no message box, no number — even
  while you are asking for help, and the directory entry is
  `{ name, address, token }`, your tailnet address and the token as separate
  fields (PUBLISH refuses without an address; a hand-kept directory's legacy
  `link` entries are still read, never written). No holder is shown your number while a call
  for help is on. An SMS relay
  (POWER UP → SMS RELAY: Twilio, or your own https gateway) is optional, costs
  you money per message at your provider's rate, and is the only thing here that
  sends a text by itself. POWER UP refuses a value the relay could never use (a
  from-number without + and the country code, a gateway that is neither https
  nor http to a `100.64.x.x` Tailscale address, a user:password in its address)
  and does not count a hand-edited one as set (its row keeps REMOVE and marks
  the value saved but not usable). Its values, and the GitHub write
  token, live in `.env`, are never printed and never appear in the box, which
  shows only a provider
  word, a host and whether it is configured. Nothing is ever addressed to the
  phone of the person asking for help: a received call's OPEN IN SMS link has no
  recipient.
- Your drones, robots, marine drones and GPS trackers (POWER UP → YOUR DEVICES)
  follow the same rules: addresses and logins stay in the git-ignored
  `config/device-feeds.json`, the routes answer only this machine and your own
  Tailscale devices (which cannot remove a device), and the map
  is told a name and a position, never an address or a login. A phone
  package's key, address, picture address and login have a check in the same
  `config/ultra-outbound.json`. Change them and leave the old check, and the
  phone is not admitted and its position and picture are not fetched until
  you save the package again. Where the map last put the phone is not part of
  the check. A drone or a tracker is not. Those devices have their own check
  in `config/local-integrity.json`, under `config/local-integrity.key`. Change
  a drone, robot, marine drone, or tracker's address, picture address, or
  login and leave the old check, and it is not fetched and a report is refused
  until you save it again. Where the map last put it is not part of that check.
  Saving a device also checks the address a phone is told to report to, the
  public name, and the listener certificate paths. Change one and leave the old
  check, and after the next start that address is left off the card and the
  certificate is not loaded until you save a device again. The port and the
  interface are not part of that check.
- Private camera settings live in the git-ignored, owner-only
  `config/private-cameras.json`, which the server never hands out as a file.
  POWER UP shows only whether a password or token is saved, never its value.
  A camera's address, login, certificate pin, and paired relay have a check
  in `config/local-integrity.json`. Change them and leave the old check, and
  the picture is not fetched and the relay is not admitted until you save the
  camera again. Where the map last put the camera is not part of the check.
  Saving a camera also checks `config/private_cctv_feed.local.json`. Change
  that site file and leave the old check, and a picture is not fetched until
  you save a camera again. A relay that is already paired still answers.
- The private camera routes answer only this machine and your own Tailscale
  devices, and sites can be saved or paired only under the dev server. Your
  phone may add, edit, move and approve pairing; removing a camera or site,
  clearing a saved login and unpairing the relay stay on the PC.
- The relay extension sends GEV only image bytes, a camera name and a clip
  label. Pairing codes are issued
  by GEV and approved by you, and relay pictures are kept in memory only.
- Camera pictures (`/api/private-cams/frame/…`) can be read by any program on
  this computer, so avoid shared machines once private cameras are set up.

Full model: [SECURITY.md](SECURITY.md#private-home-and-business-security-cameras).

---

## 🔧 Under the Hood

How the globe handles live data:

- **World-stable icons.** Aircraft and ships point along their _true real-world heading_ at every camera angle — tracked or not, looking straight down or across the horizon — via per-frame screen-space course projection. No spinning, no viewport-locking.
- **Smooth motion from choppy data.** Live feeds arrive every 15–30s, often minutes late; the globe renders as far behind real time as the feed is late (at least one interval) and draws each aircraft along a smooth curve between its known fixes. Dead reckoning fills the gaps.
- **Honest satellites.** SGP4 propagation with orbit rings that stay locked to their satellites via GMST realignment — no drift, no per-second flicker.
- **Sits on the real ground.** Entity heights are aligned to work with Google 3D tiles, so aircraft park on aprons and cameras stand on street corners instead of floating.
- **Caching and request budgets.** An OpenSky credit governor, a TomTom daily tile budget, and disk-cached TLEs reduce repeated requests. These controls do not replace provider quotas or billing controls.
- **Server-side credentials.** Every API that touches a private key (OpenAI, AISStream, OpenSky OAuth, Road511 camera lookups, camera frames) is brokered through a hardened server-side proxy with SSRF protection, response caps, and sanitized errors. The only keys the browser sees are Google Maps and Cesium ion (restrict both at the provider).
- **A small stack.** **Vue 3** and **Pinia** for the interface, **CesiumJS** for the globe and **Vite** to build it — plus **Google Photorealistic 3D Tiles** for the planet and the **OpenAI Realtime API** for voice. Fast to read, fast to hack on.

```
src/
├── main.js                 # Bootstrap: Google 3D tiles, layer registration
├── ui/                     # Runtime UI — Vue views, Pinia stores, kit, controllers, styles
├── hud.js                  # Intelligence HUD + AI scene summary
├── keySetup.js             # POWER UP panel — in-app provider keys (dev server only)
├── mapStackController.js   # Basemap switching — Google 3D / Esri / OSM / ion stacks
├── voice/                  # OpenAI Realtime session + 32 voice tools
├── layers/                 # Layer components — weather, wind, cyclones, transit, ALPR, …
├── data/                   # One module per layer + orchestration + context store
│   ├── iconOrientation.js  # Horizon backdrop for labels (headings: screenRotation.js)
│   └── local_data/         # Bundled datasets (per-folder provenance)
└── scenes/                 # Cinematic scene director
```

See [`docs/CURRENT-STATE.md`](docs/CURRENT-STATE.md) for the authoritative runtime reference.

---

## 🔑 API Keys

🟢 **No key** · 🟡 **Free key** · 🔴 **Metered**

Use **POWER UP → Provider Settings** to add keys. The tables below explain what
each provider enables; none is required to start. See the
[setup instructions](#then-power-it-up--in-the-app-not-in-a-file) for storage
and configuration details. After a key is saved from POWER UP, a later hand
edit of that key, or of the address it is sent to, is not used until you save
it again from POWER UP. A later hand edit of which OpenSky sign-in is used,
`OPENSKY_CREDENTIALS_FILE` and the file it names included, is not used until
you save OpenSky again from POWER UP.

No key needed for Wind, Rain radar, Satellite clouds, Lightning density,
Cyclone advisories, Mapped ALPR Cameras, Transit, Directions, Delaware live
video, the News layer's Conflicts section, and coordinate or bundled-place
search. A layer row waiting on a key
names it.

### Choose the capabilities you want

Nine keys. Six have a free tier. Of the three 🔴 ones, Google Maps and OpenAI are
metered and Liveuamap is a paid subscription:

|     | Key                | Why                                                                                                                                                                                                                                                                                                                                                                                                        | Get it                                                                                                                                                               |
| --- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 🟡  | **Cesium ion**     | 🗺️ Google Photorealistic 3D, world terrain, and additional ion-hosted imagery stacks. The free Community plan is for eligible individual, personal/non-commercial use and has quotas                                                                                                                                                                                                                       | [cesium.com/ion](https://cesium.com/ion) — use a public `assets:read` token and check current [pricing/eligibility](https://cesium.com/platform/cesium-ion/pricing/) |
| 🔴  | **Google Maps**    | Direct Google Photorealistic 3D, Google place search and Street View ([Map Tiles API](https://developers.google.com/maps/documentation/tile); Street View also needs the Maps JavaScript API)                                                                                                                                                                                                              | [Google Cloud Console](https://console.cloud.google.com/) — URL-restrict it                                                                                          |
| 🔴  | **OpenAI**         | 🎙️ Voice + AI HUD summary through an API key. Provider Settings also offers **USE CHATGPT OAUTH** for cloud voice without removing the API-key option                                                                                                                                                                                                                                                      | [platform.openai.com](https://platform.openai.com) — API-key usage is metered, see costs below                                                                       |
| 🟡  | **AISStream**      | 🚢 Live global ships                                                                                                                                                                                                                                                                                                                                                                                       | [aisstream.io](https://aisstream.io) — free signup                                                                                                                   |
| 🟡  | **NASA FIRMS**     | 🔥 Live active fires                                                                                                                                                                                                                                                                                                                                                                                       | [firms.modaps.eosdis.nasa.gov](https://firms.modaps.eosdis.nasa.gov/api/map_key/) — free                                                                             |
| 🟡  | **TomTom**         | 🚦 Live flow speeds and congestion colors for the simulated traffic layer                                                                                                                                                                                                                                                                                                                                  | [my.tomtom.com](https://my.tomtom.com/keys) — free tier available                                                                                                    |
| 🟡  | **Mapillary**      | 📷 Street Level coverage and photos. A public client token by design (see SECURITY.md)                                                                                                                                                                                                                                                                                                                     | [mapillary.com/dashboard/developers](https://www.mapillary.com/dashboard/developers) — register an app, copy its Client Token                                        |
| 🟡  | **World News API** | 📰 News layer, Local: the news of the country in view. The free plan allows 50 points a day; `WORLDNEWSAPI_DAILY_READS` (default 30) keeps Core inside it. Core keeps each country's news for up to 1 hour, and World News API's [terms](https://worldnewsapi.com/terms/) allow caching only with its prior written permission, which is yours to get. The Data attribution popover credits it with a link | [worldnewsapi.com/console](https://worldnewsapi.com/console/) — free plan                                                                                            |
| 🔴  | **Liveuamap**      | 📰 News layer, Conflicts: Liveuamap's mapped items beside GDELT's reports (🟢 Conflicts works without)                                                                                                                                                                                                                                                                                                     | [liveuamap.com/promo/api](https://liveuamap.com/promo/api) — paid API                                                                                                |

### Cherry on top

|     | Key                  | Why                                                                           | Get it                                                           |
| --- | -------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| 🟡  | **OpenSky**          | ✈️ More flight-polling credits (🟢 anonymous works without)                   | [opensky-network.org](https://opensky-network.org)               |
| 🔴  | **Launch Library 2** | 🚀 Optional paid token for higher limits (🟢 no key needed for public access) | [thespacedevs.com/supportus](https://thespacedevs.com/supportus) |
| 🔴  | **Road511**          | 📹 Images for US traffic cameras that publish none. The server looks one up only when you open that camera, caches the answer for 24 h and spaces calls at least 1 s apart. The key stays server-side (🟢 the cameras still appear without it) | [road511.com](https://road511.com) — the free trial allows 60 requests/min and 1,000/day |

Add these if you need higher polling allowances, or images for US cameras that publish none.
Leave `LL2_API_TOKEN` blank for standard public access. LL2 tokens are optional
paid Patreon upgrades for higher limits; there is no free API-key signup.

`npm run doctor` reports Node/npm readiness, the primary provider routes, and
where each configured provider was found without printing credential values.
On macOS its Keychain-aware result previews `./scripts/dev-fresh.sh`; plain
`npm run dev` reads only explicit environment and Vite dotenv values. The
OpenSky summary reports keyless anonymous access for explicit `anon` or an
OAuth mode without a client pair, retains presence-only wording for a complete
OAuth pair, and identifies selected Basic or auto mode without guessing which
credentials runtime will accept. Basic and credentials-file modes remain
advanced `dev-fresh.sh` configuration.

<details>
<summary>Advanced setup: environment variables and macOS Keychain</summary>

For headless machines, coding agents, or scripted setups:

```bash
# Put keys in .env (see .env.example), or pass them as env vars:
OPENAI_API_KEY="…" AISSTREAM_API_KEY="…" npm run dev -- --host localhost --port 4173
# --port is strict: a busy port fails the start instead of picking the next one.

# Supervisor switches: keep a silent server instead of restarting it, leave
# the console's QuickEdit mode alone, and keep the process after many
# in-process restarts (by default, 30 restarts with 2 GB resident earn it a
# fresh process, since each restart leaves its old modules in memory). The
# launcher chain the server watches is always printed at start;
# GEV_DEV_WATCH_DEBUG is no longer needed.
GEV_DEV_HANG_RESTART=0 GEV_DEV_KEEP_QUICKEDIT=1 GEV_DEV_RECYCLE=0 npm run dev

# On macOS, store any of them in the Keychain and dev-fresh.sh pulls them in:
security add-generic-password -U -s "google-maps-api" -a "api-key" -w
security add-generic-password -U -s "openai-api"      -a "api-key" -w
security add-generic-password -U -s "aisstream-api"   -a "api-key" -w
security add-generic-password -U -s "firms-map"       -a "map-key" -w
security add-generic-password -U -s "cesium-ion"      -a "token"   -w
```

OpenSky can run fully anonymous (`OPENSKY_AUTH_MODE=anon`), or import OAuth credentials with `./scripts/opensky-import-client.sh /path/to/credentials.json`.

</details>

<details>
<summary>Live video cameras (HLS)</summary>

CCTV sources with `"feedType": "hls"` and a registered HTTP(S) `.m3u8`
URL play through a lazily loaded hls.js decoder shared by the monitor plane
and the camera's card or dock. DelDOT uses its official HTTPS HLS catalog
links. Disable that pack with `CCTV_DELDOT_ENABLED=0`.

The server allows two concurrent sessions. Each retains at most 12 segments
and 24 MiB in memory; individual downloads are capped at 8 MiB with a ten
second deadline. There are no segment files or ffmpeg processes. Redirects,
off-origin references, encrypted playlists and non-MPEG-TS segments are refused.
Each decoder has its own client lease (at most eight per session), including
native HLS. Closing it releases only that lease; abandoned leases expire after
15 seconds without access. The last release stops upstream work. Failed live video
uses the existing still/Street View/synthetic fallback, which is not live video.
RTMP-only sources are not supported by this integration.

</details>

### 💸 What it actually costs

Honest numbers, roughly, as of mid-2026 — always check the provider pricing pages:

|                          | Cost reality                                                                                                                                                                                                                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **🟢 Most layers**       | **$0, no signup.** OpenSky anon, USGS, CelesTrak, adsb.lol, city CCTV, Radio Browser, GBFS, Launch Library 2, transit feeds, OSRM routing, NOAA and ECMWF weather, OpenStreetMap ALPR mapping, GDELT news events, bundled datasets.                                                  |
| **🟡 The free-key tier** | **$0 with a signup.** AISStream, FIRMS, TomTom, OpenSky, World News API, plus Cesium ion for eligible personal/non-commercial use. Provider quotas and eligibility still apply.                                                                                                      |
| **🗺️ Google 3D tiles**   | **Free through an eligible Cesium ion Community account within its quota; metered through a direct Google key.** Use the direct route for Google place search or commercial deployment, verify current provider terms, and set budget alerts where billing is enabled.               |
| **🔴 OpenAI voice**      | API-key sessions keep the live spend readout, STD/MINI model toggle, $2 warning, and **$5 hard cap**. ChatGPT OAuth is an explicit choice in Provider Settings. Its usage is tracked without an API-dollar estimate or spend cap. The voice context window stays deliberately short. |

Google's direct 3D route is surprisingly generous: the first 1,000 Photorealistic
3D Tiles sessions each month are currently free, and one root request supports
roughly three hours of rendering. A solo user exploring sparingly can
realistically stay inside the free usage cap. Billing must still be enabled, so
restrict the key and set a quota or budget alert. Check Google's
[current pricing](https://developers.google.com/maps/billing-and-pricing/pricing)
before relying on these figures.

### 🧗 The floor is low on purpose

Everything above is the deliberately cheap baseline — enough to get a real taste of geospatial intelligence, GEOINT, and OSINT without ever talking to a sales team. You'll also notice the ceiling: terrestrial AIS goes quiet mid-ocean and satellite AIS costs real money; premium imagery, SAR, and the deeper commercial feeds live behind enterprise contracts. That's not a limit of the architecture — every layer here is a pattern you can point at your own data sources. This repo hands you the foundation; what you fuse into it is up to you.

### 🔒 Sharing an instance

By default nobody else can reach your server — it binds to localhost. To share on your LAN, opt in explicitly (`npm run dev -- --host 0.0.0.0 --port 4173`, or `HOST=0.0.0.0 ./scripts/dev-fresh.sh` on macOS/Linux). IP addresses work as they are; if you use a LAN hostname, add it with `GEV_ALLOWED_HOSTS=globe.lan`, since binding to `0.0.0.0` does not trust arbitrary Host headers. But know that ⚠️ **a LAN-visible server brokers your configured API keys to anyone who can reach it.** Per-IP throttles on the cost-bearing endpoints are on by default (`GEV_RATELIMIT_OPENAI_PER_MIN`, `GEV_RATELIMIT_GOOGLE_PER_MIN` — see `.env.example` to tune them), but before anything else, **configure provider quotas, usage limits, and billing alerts**: app-level throttles are not billing caps, and a budget alert alone does not stop spending. Behind a reverse proxy listed in `GEV_TRUSTED_PROXY_IPS`, everyone it forwards shares one bucket, and the proxy must authenticate them. Full threat model in [SECURITY.md](SECURITY.md).

Provider Settings is disabled when the server is shared, so remote users cannot
access the key-entry panel. Your own phone over Tailscale (the
[Mirror of PC GEVC on Cell](Mirror%20of%20PC%20GEVC%20on%20Cell/README.md))
is not sharing: only devices signed in to your Tailscale account get in.

**Pinokio LAN and Cloudflare sharing remain disabled for this launcher.** Use
a separately reviewed authentication proxy if remote access is required.
[SECURITY.md](SECURITY.md) explains the restrictions and threat model.

---

## 📋 Responsible & Open

God's Eye View runs on **public data, clear sources, and local-first execution.** No secrets, no private datasets, no mystery scraping — anything involving a private key is brokered server-side. It has the visual grammar of a classified ops room, built entirely from open signals and inspectable code.

**The line.** This project models **events, assets, infrastructure, and systems** — aircraft, vessels, satellites, fires, cameras, cities. It does not build features for named-person search, face recognition, or tracking individuals, and pull requests that cross that line won't be merged. People are not a query type here.

**Come build it.** This is the canonical live 3D client from the project that kicked off the recent wave of spatial-intelligence tools — and it's a canvas: the layers here are the signals one person could find and fuse. Add a city pack, a data source, a style, a voice tool. It's the window through which you see the world; bring that window to others.

**Status:** An evolving open-source client for exploration and learning — a fast, hackable foundation, not a hardened production service. Released under the **[MIT License](LICENSE)**. Bundled and live datasets carry their own terms — see **[DATA_SOURCES.md](DATA_SOURCES.md)**. Security model: **[SECURITY.md](SECURITY.md)**. Want to contribute? **[CONTRIBUTING.md](CONTRIBUTING.md)**.

**Maintainers:** [Bilawal Sidhu](https://github.com/bilawalsidhu) and [Sameh Khamis](https://github.com/samehkhamis) at [Halfpixel](https://halfpixel.ai).

<sub>Media note: the clips on this page are the ones shown on godseyeview.ai. Some show Google Photorealistic 3D Tiles and live data layers, used promotionally with in-frame attribution; they aren't licensed for standalone reuse. See [media provenance and permissions](docs/media/README.md); full source terms in [DATA_SOURCES.md](DATA_SOURCES.md).</sub>

> [!IMPORTANT]
> God's Eye View is an exploratory visualization of public and third-party data.
> Data may be delayed, incomplete, modeled, inferred, or wrong. Do not use it
> for flight or maritime navigation, emergency response, medical or health
> decisions, investment decisions, or other safety-critical or operational
> purposes. Verify important information with authoritative sources.

---

## 🧭 What's Next

First — thank you. To everyone who watched the God-view demos and went off to build their own, and to everyone who kept asking for the code: I'm grateful. And when I polled whether this should go open source, you weren't subtle about it:

<img src="docs/media/open-source-survey.png" alt="Community survey on open-sourcing God's Eye View" width="460">

So here it is. Step inside the spy-thriller cockpit — except the data is real — and let's turn this into our shared sandbox for making sense of the world, and have fun doing it. This repo is the baseline, it stays open, and the whole point is for you to break things and bolt on layers we haven't thought of yet.

One heads-up from the inside: build in this space for a week and you learn that **the present is the cheap part**. The moment you try to go back in time — tiling, serving, and scrubbing _what happened_ and _what changed_ at any real resolution — the data gets expensive and the compute gets brutal. That's the long game.

**Update — a hosted version is coming.** We originally planned to keep this repository as the open-source client and build a separate professional product. Then the launch happened, and the loudest request wasn't another feature — it was _"just give me a link."_ So we're building an official hosted God's Eye View at [Halfpixel](https://halfpixel.ai): no installation, just open it in your browser. The hosted version is the easiest way into this open-source project. Sign up for the [waitlist](https://godseyeview.ai/online/) and get notified.

---

<div align="center">

🌐 [godseyeview.ai](https://godseyeview.ai), the official site · ▶️ [Watch the God's Eye View series](https://youtube.com/playlist?list=PL6qSg2I-7_koPbDnSMo0QeeHX_RknA2uv&si=nBGYMoHWQw41v93Q) · 📬 [Map the World](https://maptheworld.ai/) — the newsletter behind the project

**🌐 God's Eye View. No place left behind.**

</div>
