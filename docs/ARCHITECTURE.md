# Metro Marble — Architecture & Design Specification

## 1. Concept & Vision
**Metro Marble** is a 2.5D/3D subway-network Monopoly-style board game set inside the loop lines of major metropolitan cities. Twenty-one city maps ship today — **Seoul** (Line 2 loop), **Tokyo** (Yamanote loop), **Beijing** (Line 10 + Line 2 double loop), **Moscow** (MCC + Koltsevaya double loop), **Singapore** (Circle Line loop), **London** (Circle line loop), **Berlin** (S-Bahn Ringbahn loop), **Delhi** (Pink Line ring), **Madrid** (Línea 6 Circular loop), **New York** (a 7 · G · A/C ring stitched from three real lines), **Mexico City** (a Lines 7 · 6 · 5 · 9 ring stitched from four real lines), **Bangkok** (MRT Blue Line loop), **Paris** (a Lines 2 + 6 ring stitched at Étoile and Nation), **Riyadh** (a Blue · Orange · Purple ring stitched from three real lines), **Cairo** (an east loop stitched from Line 3, the LRT and the East Nile Monorail + a Nile ring from Lines 1 · 2 · 3, two loops side by side joined by Line 3), **Casablanca** (a T1 · T2 · T4 tram ring stitched from three real lines), **São Paulo** (a Linhas 4 · 9 · 5 · 1 ring stitched from four real lines), **Sydney** (a Metro M1 · T9 · T3 · T6 ring stitched from four real lines), **Santiago** (a Lines 1 · 4 · 4A · 2 ring stitched from four Metro lines), **Taipei** (a Circular · Airport · Zhonghe–Xinlu · Songshan–Xindian ring stitched from four MRT lines), and **Milan** (a tram 9 · 10 ring round the Bastioni with Metro M1–M4 inside) — and the data-driven `CityMapSpec` format is designed for further expansion (the 3D Globe roadmap cities).

Unlike schematic-only board games, Metro Marble preserves **real-world geographic relationships** (latitude/longitude projection with gentle overlap relaxation, river/bay/island silhouettes, and 3D miniature tracks & stations) while providing:
- **Turn-Focus 3D Camera**: smoothly tracks the active train along curves, transfers, and station landings.
- **Interactive Overview / Full-Map UI**: toggleable full-city strategic map and corner minimap for instant situational awareness across all zones, owners, and market prices.
- **Local & Online Play**: 0–4 local human seats (pass-and-play hot-seat) plus local AI, or online rooms over **Ably Realtime** that remote browsers and external LLM agents can join.
- **Installable PWA on Vercel**: static SPA (TypeScript + Vite + React + Three.js / React Three Fiber) with a service worker and a single serverless token endpoint.

---

## 2. Hexagonal Architecture (Ports & Adapters)

```text
               ┌──────────────────────────────────────────────────────┐
               │                  Inbound Adapters                    │
               │  HumanUiAdapter      (src/ui/adapters/)              │
               │  LocalAiAdapter      (src/ai/)                       │
               │  RemotePlayerAdapter (src/multiplayer/, Ably)        │
               │  (Future: LlmApiAdapter)                             │
               └──────────────────────────┬───────────────────────────┘
                                          │ PlayerPort
                                          ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                     src/core/  (Pure TypeScript, 0 deps)                │
│  • types.ts       — CityMapSpec, RuleOptions, GameState, PlayerView,    │
│                     PlayerAction, DomainEvent, PlayerPort, Presentation │
│  • rng.ts         — Deterministic Mulberry32 PRNG (state.rngState)      │
│  • mapGraph.ts    — Multi-loop + branch topology, transfer solver       │
│  • rules.ts       — CLASSIC_RULES, rent/price/market/trade helpers      │
│  • engine.ts      — Pure state machine: applyAction → {state, events[]} │
│  • session.ts     — GameSession orchestrator using PlayerPort[]         │
│  • replay.ts      — metro-marble-replay/v1 record & reconstruction      │
│  • daily.ts       — Daily challenge: UTC date → city, rules, seed       │
│  • index.ts       — Public barrel export                                │
└──────────────────┬───────────────────────────────────┬──────────────────┘
                   │ PresentationPort (Event Stream)   │ Map registry
                   ▼                                   ▼
   ┌───────────────────────────────────┐   ┌────────────────────────────┐
   │        Outbound Adapters          │   │  src/maps/index.ts         │
   │  App.tsx sequential event player  │   │   ├── seoul/               │
   │  src/ui/ (R3F 3D + React HUD)     │   │   ├── tokyo/               │
   │  src/audio/ (BGM + SFX)           │   │   ├── beijing/             │
   │  AblyHostRoom (event broadcast)   │   │   ├── moscow/              │
   │                                   │   │   ├── singapore/           │
   │                                   │   │   ├── london/              │
   │  src/storage/ (replay history)    │   │   ├── berlin/              │
   │                                   │   │   ├── delhi/               │
   │                                   │   │   ├── madrid/              │
   │                                   │   │   ├── newyork/             │
   │                                   │   │   ├── mexicocity/          │
   │                                   │   │   ├── bangkok/             │
   │                                   │   │   ├── paris/               │
   │                                   │   │   ├── riyadh/              │
   │                                   │   │   ├── cairo/               │
   │                                   │   │   ├── casablanca/          │
   │                                   │   │   ├── saopaulo/            │
   │                                   │   │   ├── sydney/              │
   │                                   │   │   ├── santiago/            │
   │                                   │   │   ├── taipei/              │
   │                                   │   │   └── milan/               │
   │                                   │   └────────────────────────────┘
   └───────────────────────────────────┘
```

### Key Architectural Invariants
1. **Zero UI/IO dependencies in `src/core/`**: Runs identically in the browser, in Node.js Vitest suites, in high-speed Monte Carlo self-play simulations, in the Node Agent Bridge (`scripts/agent-bridge.ts`), and in a future authoritative multiplayer server.
2. **Actor-Agnostic `PlayerPort`**:
   - The core engine never knows whether a seat is a local human, a local AI, a remote browser, or an LLM agent (`PlayerPort.kind` exists for UI badges only; `src/core/` never branches on it).
   - When a decision is needed, `GameSession` builds a fog-of-war `PlayerView` plus the list of legal actions and calls `port.requestAction(view, legalActions): Promise<PlayerAction>`. An optional per-decision timeout falls back to `getTimeoutDefaultAction()` from `replay.ts`.
3. **Domain Event Stream (`PresentationPort.onEvents(events, state)`)**:
   - Every state transition emits typed `DomainEvent[]` — e.g. `GAME_STARTED`, `HQ_CHOSEN`, `TURN_STARTED`, `SETTLEMENT_PAID`, `CARD_DRAWN`, `DICE_ROLLED`, `TRAIN_MOVED`, `ROUTE_CHANGED`, `STATION_BOUGHT`, `RENT_PAID`, `PUBLIC_OFFERING_BOUGHT`, `AUCTION_STARTED`, `AUCTION_BID`, `AUCTION_ENDED`, `FACILITY_BUILT`, `FACILITY_SOLD`, `STATION_MORTGAGED`, `STATION_REDEEMED`, `TRADE_PROPOSED`, `TRADE_ACCEPTED`, `STATION_TAKEN_OVER`, `SUSPENDED`, `PLAYER_BANKRUPT`, `GAME_ENDED`.
   - `App.tsx` plays events **sequentially** (`DICE_ROLLED` → `TRAIN_MOVED` waypoint animation → post-arrival `RENT_PAID` / `STATION_BOUGHT`) so financial popups never appear before train movement completes. The 3D scene, HUD, sound engine, and online host broadcaster all consume the same stream.
4. **Deterministic Replayability**:
   - All randomness flows through `rng.ts` (`state.rngState`); `Math.random()` is never used inside `src/core/`.
   - A `metro-marble-replay/v1` record (`seed + rules + players + actions[]`) deterministically reconstructs the exact `GameState` via `reconstructReplayState()`.
5. **Rule Extensibility (`RuleOptions`)**:
   - `CLASSIC_RULES` is the default preset, faithfully implementing the validated `marble/` ruleset: forced transfers, omitted intermediate stops counted as steps, Settlement Day every 5 turns + Event Card + Public Offering, ±20% traffic-based market factor, auctions, zone monopoly & even building, mortgages, 30-round limit.
   - Structured flags (`loopDirection`, `transferMode` = `forced` | `choice` | `random`, `buildRule`, `maxBuildsPerTurn`, `enableTrade`, `enableTakeover`, `maxRounds`, `settlementInterval`, `startingCash`, `startOrderBonus`, market tuning, etc.) let the lobby compose **Classic / Speed / Hyper** presets and custom Trade / Takeover modes (`preset: 'custom'`) without touching core invariants.
   - A new flag defaults to the old behaviour in `CLASSIC_RULES`, because replays merge their stored `rules` over it: `startOrderBonus` (P-002: the k-th player to move starts with (k − 1) × b extra cash, logged as `START_ORDER_BONUS` events after `GAME_STARTED`) is `0` there, and the lobby's Classic preset passes `CLASSIC_START_ORDER_BONUS` (50). Speed and Hyper keep it off; custom rule sets show it as an on / off setting.

---

## 3. Multi-City Data-Driven Map Format (`CityMapSpec`)
Every city map is a self-contained data module conforming to `CityMapSpec` (`src/core/types.ts`) and registered in `src/maps/index.ts` (`CITY_MAPS`, `getCityMapById`). No station IDs, coordinates, or currency strings are hardcoded in `src/core/` or `src/ui/`.
- **Identity & locale**: `id`, `name`, `subtitle`, `currencyUnit`, `nativeLocale`, per-locale `i18n` overrides, and city-themed `operatorNames` for default player / guest / AI rosters.
- **Currency** (`currency?: { code, symbol, unitValue }`): display-only city-native currency scaling; it never alters core game math or AI.
- **Globe & audio**: `geoCenter` (lat/lng for the lobby 3D Globe pin and GPS nearest-city selection) and `bgm` (`{ url?, theme }` with procedural theme fallback).
- **Lines**: `loopLineId` plus `lines[]`. One or more loop lines (`isLoop: true` — Beijing, Moscow and Cairo have two) and interior branch lines (`isLoop: false`), each with official color and ordered real station IDs (both kept transfer stations and omitted intermediate dots). A loop stitched from several real lines (New York's 7 · G · A/C ring, Mexico City's Lines 7 · 6 · 5 · 9 ring, Paris's Lines 2 + 6 ring, Riyadh's Blue · Orange · Purple ring, Cairo's Line 3 · LRT · Monorail east loop and Lines 3 · 1 · 2 Nile ring, Casablanca's T1 · T2 · T4 tram ring, São Paulo's Linhas 4 · 9 · 5 · 1 ring, Sydney's Metro M1 · T9 · T3 · T6 ring) stays one `isLoop` line for the engine and lists render-only `segments` (`from` station, name, colour) so the 3D scene, full map, inspector badges and route chips draw and name each stretch as its own line (`src/ui/lineSegments.ts`). Every non-loop line must end at a loop station or at an interchange with another line: `MapGraph` turns a train onto the loop or the crossing line at a terminus and has no dead-end turnback, so dead-end branches stay off the board (Singapore's east wedge closes at Tampines and Sungei Bedok, London's board at Hammersmith, Camden Town, Stockwell and Stratford, Berlin's U1 at Wittenbergplatz and Delhi's Pink Line without its Shiv Vihar spur and Mexico City's Line B at Guerrero, for this reason). A loop line that crosses itself (Bangkok's ρ-shaped Blue Line) keeps only the closed loop as `isLoop`; the tail beyond the self-crossing is a separate non-loop line that ends at the crossing station. A line or segment may also carry a render-only `mode` (`TransitMode`: `metro`, `tram`, `lrt`, `monorail`, `brt`, `ferry`; `metro` when absent, and a segment's `mode` overrides its line's) so each kind of transit can be drawn its own way; game logic never reads it. `src/ui/transitModes.tsx` gives each mode its 2D strokes and route-chip icon, and `src/ui/scene/TransitLines.tsx` its 3D track: a tram on a street strip, light rail on a low viaduct, a monorail on a raised beam, a BRT down a road with its colour as the lane marking and a bus, a ferry as a dashed sailing line with a boat. Pillars, beams and the bus and boat models follow the `landmarks` graphics setting. Tagged lines: Cairo's LRT, monorail and BRT, Casablanca's trams, São Paulo's Linha 17 monorail, London's DLR, Sydney's L1 light rail, and the New York, Bangkok and Sydney ferries.
- **Stations** (`Record<id, StationSpec>`): real `(lat, lng)` projected to world `(x, z)` with `minDist` overlap relaxation, `isCell` (playable cell vs. dot), localized names, and `deed` stats (`street` / `hub` / `landmark`, zone group).
- **Geography**: `waterways` ribbons (e.g. Han River), optional `waterBodies` polygons (e.g. Tokyo Bay, Marina Bay, the Singapore Strait), and optional reclaimed `islands` (e.g. Odaiba, Toyosu, Sentosa). Vitest enforces that every station sits outside waterway ribbons and that any station inside a water body sits on an island.
- **Gameplay**: `zones[]` (regional color groups), `hqCandidates[]` (starting HQ stations on the loop), and `cards[]` (city-themed News & Official Notice decks mapped to generic core card opcodes).

Each city ships a `<city>Map.ts` (topology/geo/gameplay data) and a `<city>I18n.ts` (station, line, zone, card, and operator names across all locales).

---

## 4. Supporting Subsystems

### 4.1 Online Multiplayer & External Agents (`src/multiplayer/`, `api/`, `scripts/`)
- `protocol.ts` — room seats (`host` / `local_ai` / `remote`), snapshots, and message types (`SeatJoinRequest`, `GameEvents`, `DecisionRequest`, `PlayerAction`) on channel `metro-marble:room:<ROOM_CODE>`.
- `onlineRoom.ts` — `OnlineRoom`, one controller for host and guests: the host runs the authoritative `GameSession` and broadcasts every move with the resulting state; guests mirror the state **and the move list**. When the host disappears, the lowest-seat browser guest on the same build takes over (P-006): it rebuilds the session from seed + moves (`GameSession` `resume`, checked with `stateFingerprint`), bumps `hostEpoch`, and everyone ignores messages from an older epoch. A returning old host rejoins as a regular player. Free of UI/i18n — it reports notice codes and snapshots; `roomEvents.ts` (pure) picks the successor and turns snapshot changes into log lines.
- `transport.ts` — `RoomTransport` port. `ablyRoom.ts` (`AblyTransport`, reached only via dynamic `import()`) is the production adapter; `memoryTransport.ts` is an in-memory bus (drops, partitions, delayed presence leave) used by `tests/online-room.test.ts`.
- `remotePlayerAdapter.ts` / `delegatingPort.ts` — a remote seat is a `PlayerPort` that forwards decision requests (re-sent after a reconnect) and, while its player is away, lets a stand-in `LocalAiAdapter` play (`delegated` in the snapshot).
- **Reconnects**: a device reuses its `clientId` per room code (`src/storage/roomClientStorage.ts`, 24 h), so a reload gets the seat back. Connection changes go to every client's live log and the banner.
- **Auth**: clients only ever use `/api/ably-token` (Vercel function `api/ably-token.ts`, mirrored by dev middleware in `vite.config.ts`), which issues short-lived TokenRequests scoped to `metro-marble:*`. `ABLY_API_KEY` never reaches the client bundle.
- **External LLM agents**: protocol guide at `public/agent-help.md`; `scripts/agent-bridge.ts` (`npm run bridge`, `:5174`) is a local HTTP bridge that hosts Ably rooms (with optional `LocalAiAdapter` seats) and lets agents join and play over plain HTTP (`/help`, `/host-room`, `/room-status`, `/join`, `/wait`, `/act`).

### 4.2 AI (`src/ai/localAi.ts`)
`LocalAiAdapter` implements `PlayerPort` with a 4-tier difficulty ladder (`beginner` / `weak` / `medium` / `strong`); the tiers must stay monotonic with a clear gap on every map, which the benchmark's ladder series checks. New city maps must pass the multi-scenario self-play balance gate (see `AGENTS.md`), run with `scripts/balance-benchmark.ts`: Classic / Speed / Hyper / Trade / Takeover self-play reporting traffic CV over cells and zones, HQ win rates (HQs assigned round-robin so every candidate is played equally), and win-rate separation across the difficulty ladder, against Seoul as the reference.

### 4.3 Internationalization (`src/i18n/`)
`I18nProvider` + `translate()` with message catalogs in `src/i18n/messages/` for `ko`, `en`, `ja`, `zh-CN`, `zh-TW`, `ru`, `de`, `hi`, `es`, `th`, `fr`, `ar`, `pt`, `it`, plus helpers for localized map/station names and currency formatting. A new city whose official language is not yet supported adds that locale alongside the map (`ru` arrived with Moscow, `de` with Berlin, `hi` with Delhi, `es` with Madrid, `th` with Bangkok, `fr` with Paris, `ar` with Riyadh, `pt` — one locale written in Brazilian Portuguese — with São Paulo, `it` with Milan). A locale added after a map exists can reach that map's stations and cards through id-keyed tables (`src/maps/localeOverlay.ts`, as `ar` did for the twelve earlier maps, `pt` for all sixteen and `it` for all nineteen) instead of another positional slot.
- **Right-to-left**: `ar` sets `<html dir="rtl">` (`isRtlLocale()`); the HUD, panels, modals, lobby and menus mirror through CSS logical properties (`margin-inline-start`, `inset-inline-end`, …) and directional icons flip. Geographic views (3D scene, 2D full map, globe, charts) never mirror; their labels render Arabic with per-label bidi (`unicode-bidi: plaintext`, SVG `direction="rtl"`). New CSS uses logical properties rather than physical `left` / `right`.
- **Map completeness**: `LocalizedText` is a `Partial` record, so a forgotten locale would silently fall back to the Korean base text; `tests/map-i18n.test.ts` requires every localized map entry (stations, lines, zones, cards, waterways, operators) to cover every active locale.
- **Currency display**: `en` uses `K` / `M` / `B`, `ru` uses Russian order (`250 млн ₽`), `de` a decimal comma with `Mio.` / `Mrd.` (`1,5 Mio. €`), `es` a decimal comma with `M` / `MM` (`90 M €`, `1,2 MM €`), `hi` the symbol first with lakh / crore and Indian digit grouping (`₹60 लाख`, `₹1,50,000 करोड़`), `th` the symbol first with ล้าน (millions) and grouped digits (`฿120 ล้าน`), `fr` the symbol last with `M` / `Md` and narrow no-break spaces (`3 M €`, `12 M SAR`), `ar` Western digits with مليون / مليار and the symbol last, with Arabic symbols for the riyal, the Egyptian pound and the dirham (`12 مليون ر.س`, `150 مليون ج.م`, `750 مليون د.م.`), `pt` the symbol first with a decimal comma and `mi` / `bi` (`R$ 4,5 mi`, `₩ 150 bi`, `R$ 300.000`), `it` a decimal comma with `mln` / `mld` and the symbol last (`1,5 mln €`, `150 mld ₩`, `60.000 €`), and the CJK locales use 万 / 億 units.
- **Locale resolution**: `?lang=` query → saved preference (localStorage) → browser languages → `en`. An explicit language change rewrites `?lang=` with `history.replaceState` (other params such as `?room=` are kept); copied invite links deliberately omit `lang` so each recipient keeps their own language.
- **No hardcoded UI language**: `<html lang>` and `document.title` (`app.documentTitle`) follow the active locale. The static `index.html` / `manifest.webmanifest` use neutral English as the pre-JS and crawler default. Clipboard text (result summaries, agent invite prompts) and fallback names are localized too.

### 4.4 Audio (`src/audio/soundEngine.ts`)
Hybrid Web Audio engine: city-themed BGM (real-instrument URL with crossfade, or regional procedural loops pre-rendered via `OfflineAudioContext`) and zero-latency procedural SFX. Fully offline-safe for the PWA.

**Three-act BGM (P-009)**: each map's `bgm.acts` holds a traditional (A), modern (B) and finale (C) track. `src/audio/bgmFlow.ts` picks the act from the audio setting `AudioPrefs.bgmStyle` — `flow` (default: A until a third of the rounds, B, then C for the last 20 % or once two operators remain), `traditional` (A) or `modern` (B) — and `App.tsx` crossfades on the next bar line. Act choice is presentation-only and never touches `src/core/` state. Only `flow` pre-renders later acts, and entering a game keeps just the lobby and current city's loops in the render cache.

### 4.5 Persistence (`src/storage/replayStorage.ts`)
Local replay history (save / delete / load), JSON download & import, and shareable text summaries for `metro-marble-replay/v1` records. `App.tsx` hosts the replay viewer screen (`lobby` / `game` / `replay`).

**Daily challenge (P-004)**: `src/core/daily.ts` turns a UTC date into one city (seeded rotation over `CITY_MAPS`, never the same city two days running), one rule set (Mon–Fri Speed, Sat Speed + Trade, Sun Hyper) and one seed; with the fixed AI trio (weak / medium / strong) every player of that date gets the same game. The lobby hub card starts it, `?daily=YYYY-MM-DD` opens a past date as practice, and the record carries `daily: { date, version, variant, practice }`. `src/storage/dailyStorage.ts` keeps per-date records on the device (first finished game = official, best, attempts, streak; 90 days). Changing the schedule, rules mapping or seed formula changes which game a date produces — bump `DAILY_CHALLENGE_VERSION`. A new city does not: it sets `CityMapSpec.dailySince` (a date after its release), which starts a new era of the rotation from that date, so earlier dates keep their games. Nor does a lobby preset change: `DAILY_RULE_CHANGES` gives dates before its `since` the rules they were played with (P-017: Speed has forced transfers from 2026-12-07, choice before), and `since` is set a few days after the release so cached older app versions never meet the new rules on the same date.

### 4.6 PWA & Deployment
`public/manifest.webmanifest`, `public/sw.js`, and app icons make the build installable; `vercel.json` rewrites `/api/*` to serverless functions and everything else to the SPA.

---

## 5. Directory Layout

```text
metro-marble/
├── AGENTS.md              # Working guide for all coding agents (CLAUDE.md / GEMINI.md point here)
├── api/
│   └── ably-token.ts      # Vercel serverless Ably TokenRequest endpoint
├── docs/
│   ├── ARCHITECTURE.md
│   ├── NEW_CITY_GUIDE.md  # Working guide for adding a city map
│   └── ISSUES.md          # ISS-### issue board
├── public/
│   ├── agent-help.md      # External LLM agent protocol guide
│   ├── manifest.webmanifest, sw.js, icons
├── scripts/
│   ├── agent-bridge.ts    # Local HTTP Agent Bridge (npm run bridge, :5174)
│   ├── balance-benchmark.ts # Multi-scenario AI self-play balance gate for city maps
│   ├── hq-scan.ts         # Benchmark one map with another HQ candidate set (no map edit)
│   ├── map-readability-check.ts # Whole-map node/track/water readability check for one city
│   ├── qa-capture.mjs     # Playwright responsive captures (390x844, 768x1024, 1280x800)
│   └── qa-map-spots.mjs   # 3D close-ups of named map spots for before/after geometry checks
├── src/
│   ├── core/              # Pure TS hexagonal domain + ports (types, rng, mapGraph, rules, engine, session, replay, daily)
│   ├── maps/
│   │   ├── index.ts       # CITY_MAPS registry
│   │   ├── seoul/         # Line 2 loop + interior lines (seoulMap.ts, seoulI18n.ts)
│   │   ├── tokyo/         # Yamanote loop + 16 lines incl. bay water bodies & islands
│   │   ├── beijing/       # Line 10 + Line 2 double loop + 11 lines
│   │   ├── moscow/        # MCC + Koltsevaya double loop + 9 radial lines, Moskva & Yauza rivers
│   │   ├── singapore/     # Circle Line loop + Dhoby Ghaut spur + 5 MRT lines, Marina Bay & strait water bodies
│   │   ├── london/        # Circle line loop + 11 lines (Underground, Elizabeth, DLR), Thames & Regent's Canal
│   │   ├── berlin/        # Ringbahn loop + U1–U9, Stadtbahn, S1, S2, S15, Spree, Landwehrkanal & ship canal
│   │   ├── delhi/         # Pink Line ring + Yellow, Blue, Red, Violet, Green lines & Airport Express, Yamuna
│   │   ├── madrid/        # Línea 6 Circular loop + 9 lines (L1–L5, L7, L9, L10, R), Manzanares River
│   │   ├── newyork/       # 7 · G · A/C stitched ring + Lexington, Broadway, 6th Av, 7th Av, L, J/Z and East River ferry
│   │   ├── mexicocity/    # Lines 7 · 6 · 5 · 9 stitched ring + Lines 1, 2, 3, 4, 8, B, Chapultepec lakes
│   │   ├── bangkok/       # MRT Blue Line loop (+ Tha Phra–Bang Wa tail) + BTS Sukhumvit, Silom, ARL, Chao Phraya boat
│   │   ├── paris/         # Lines 2 + 6 stitched ring + Lines 1, 3, 4, 5, 10, 14, Seine with three islands
│   │   ├── riyadh/        # Blue · Orange · Purple stitched ring + Red and Green lines
│   │   ├── cairo/         # East loop (Line 3 · LRT · monorail) + Nile ring, Line 3 link, Ring Road BRT, Nile with two islands
│   │   ├── casablanca/    # Tram T1 · T2 · T4 stitched ring + T3, T4 and T2, Atlantic coast and port
│   │   ├── saopaulo/      # Linhas 4 · 9 · 5 · 1 stitched ring + Linhas 2, 3, 10 and the 17 monorail, Rio Pinheiros and Tamanduateí
│   │   ├── sydney/        # Metro M1 · T9 · T3 · T6 stitched ring + T2, L1 light rail, T1, F3 ferry, Port Jackson with Cockatoo Island
│   │   ├── santiago/      # Lines 1 · 4 · 4A · 2 stitched ring + Lines 3, 5, 6 and historic center L2N, Río Mapocho
│   │   ├── taipei/        # Circular · Airport · Zhonghe–Xinlu · Songshan–Xindian stitched ring + Bannan, Tamsui–Xinyi, Songshan–Xindian, Wenhu, Tamsui · Xindian · Keelung · Dahan rivers
│   │   ├── milan/         # Tram 9 · 10 ring + Metro M1–M4 (M2/M3 end at Centrale), Darsena and the Navigli; one table per locale
│   │   └── localeOverlay.ts # id-keyed station/card tables for a locale added after a map
│   ├── ai/                # LocalAiAdapter (4 difficulty tiers)
│   ├── multiplayer/       # Room protocol, OnlineRoom (host/guest + handover), transport port + Ably/in-memory adapters
│   ├── audio/             # Hybrid BGM + procedural SFX engine
│   ├── storage/           # Replay history & daily challenge records, import/export
│   ├── i18n/              # I18nProvider, translate(), messages/{ko,en,ja,zh-CN,zh-TW,ru,de,hi,es}.ts
│   ├── ui/
│   │   ├── icons.tsx      # UiIcon + semantic lucide-react SVG icon registry
│   │   ├── adapters/      # HumanUiAdapter (PlayerPort → React state)
│   │   ├── lobby/         # GameSetupScreen, CityGlobePicker (3D Globe city roadmap)
│   │   ├── scene/         # Three.js / R3F 3D map, tracks, trains, buildings, camera
│   │   ├── hud/           # Station inspector, my stations, trade, value chart, manual, game over, audio
│   │   └── overview/      # Full-map 2D strategic overlay + corner minimap, label placement solver
│   ├── App.tsx            # Screen router, session wiring, sequential event playback, replay viewer
│   ├── index.css
│   └── main.tsx
├── tests/
│   ├── core.test.ts       # Vitest map invariants (waterways), engine, replay, per-city self-play
│   ├── map-i18n.test.ts   # Every localized map entry covers every locale; ru / de / hi / es / th / fr / ar / pt currency format
│   ├── ui-icons.test.ts   # Message catalogs stay free of emoji/icon glyphs
│   ├── i18n-share.test.ts # Shareable summaries follow the UI locale
│   ├── daily.test.ts      # Daily challenge schedule, determinism, device records, share text
│   ├── label-placement.test.ts # 2D map labels stay clear of each other in every map × locale
│   └── online-room.test.ts # Online rooms over the in-memory bus: drops, stand-in AI, host handover, partitions
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts         # Vite + dev /api/ably-token middleware
└── vercel.json
```
