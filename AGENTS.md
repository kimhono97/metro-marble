# AGENTS.md — Metro Marble Working Guide

This repository contains **Metro Marble**, a 3D real-geography subway Monopoly-style web board game built with **TypeScript + Vite + React + Three.js (React Three Fiber) + Ably Realtime**, deployed as an installable **PWA on Vercel** (`https://metro-marble.vercel.app/`).

---

## 1. Documentation Map
Read the relevant document before making architectural or UI changes:
- **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** — Hexagonal architecture (`PlayerPort` / `PresentationPort`), `CityMapSpec` multi-city schema, and directory layout.
- **[docs/DESIGN_PRINCIPLES.md](docs/DESIGN_PRINCIPLES.md)** — Non-commercial craft identity, strength-first resource allocation, non-goals, balance/pacing guardrails, and the `P-###` decision gate.
- **[docs/ISSUES.md](docs/ISSUES.md)** — Issue board (`ISS-###`) tracking open & resolved UI/UX, responsive, and gameplay bugs.
- **[docs/NEW_CITY_GUIDE.md](docs/NEW_CITY_GUIDE.md)** — Working guide for adding a city map: approval gates, candidate criteria, design contents, geometry/readability, new locales, balance and HQ scan, QA, release, data sourcing and environment pitfalls, and notes on candidate cities.
- **[docs/CITY_CANDIDATES.md](docs/CITY_CANDIDATES.md)** — Station-level research behind each candidate city's ring (lines, interchanges, risks, sources) and the sizing reference from the shipped maps.
- **[docs/PROPOSALS.md](docs/PROPOSALS.md)** — Proposal board (`P-###`) for undecided game-design, rule, balance and experience proposals, with evidence and decisions. Rule/balance changes from a proposal wait until it is `✅ 채택`; rejected proposals stay with their reasons.
- **[public/agent-help.md](public/agent-help.md)** — Protocol & quickstart guide for external LLM agents (Antigravity, Claude Code, Codex) joining live Ably rooms.
- **[.github/ISSUE_TEMPLATE/](.github/ISSUE_TEMPLATE/)** and **[.github/labels.json](.github/labels.json)** — Public GitHub issue forms (bug, translation, map data, question, idea) and labels; the in-game "Report a problem" links (`src/ui/issueReport.ts`) prefill the forms by field id, so keep field ids and `ISSUE_TEMPLATES` in sync (`tests/issue-report.test.ts`). Labels reach GitHub via `node scripts/sync-github-labels.mjs`.

---

## 2. Architectural Invariants (Must Preserve)
1. **Zero UI/IO dependencies in `src/core/`**:
   - `src/core/` must remain pure, deterministic TypeScript (no React, Three.js, DOM, `window`, or Ably imports).
   - It must run identically in browser, Node.js Vitest simulations, and future server/CLI runners.
2. **Hexagonal `PlayerPort` Boundary**:
   - `GameSession` interacts with every seat exclusively via `PlayerPort.requestAction(view, legalActions)` (`HumanUiAdapter`, `LocalAiAdapter`, `RemotePlayerAdapter`, future `LlmApiAdapter`). Never branch on player implementation type inside `src/core/`.
3. **Data-Driven Multi-City Maps (`src/maps/`)**:
   - Never hardcode city station IDs, coordinates, or currency strings inside `src/core/` or `src/ui/`. All city-specific data belongs in `CityMapSpec` modules registered in `src/maps/index.ts` (including `geoCenter`, `operatorNames`, `bgm`, `waterways`, and optional `waterBodies` / `islands`).
   - Preserve all original intermediate stops (dots) along each line with localized labels, and apply coordinate relaxation (`minDist`) so 3D/2D nodes do not visually overlap.
   - **Dot & Track Readability**: Cell relaxation alone is not enough — dots are interpolated straight between cells and can land on each other or on another line's track. Check dot–dot spacing (≥ 0.95), cell–dot spacing (≥ 1.15) and clearance from tracks of lines a node does not belong to (dot ≥ 0.33, cell ≥ 0.55). Fix offenders with a per-map, render-only `*_READABILITY_NUDGES` table applied as the final pass (dots ≤ 1.0, cells ≤ 0.5 world units; see `TOKYO_READABILITY_NUDGES` in `src/maps/tokyo/tokyoMap.ts`), add a regression test in `tests/core.test.ts`, and verify with `scripts/qa-map-spots.mjs`. Never move nodes to change gameplay.
   - **Line termini**: every non-loop line must end at a loop station or an interchange with another line — the engine has no dead-end turnback, so leave dead-end branches off the board (see the Singapore east wedge, closed at Tampines and Sungei Bedok).
   - Every station (both playable cells and omitted dots) must sit **outside** `waterways` ribbons, and any station falling inside a `waterBodies` polygon (e.g. Tokyo Bay) must sit **inside** a reclaimed `islands` polygon (enforced by Vitest in `tests/core.test.ts`).
   - **Balance & AI Gate**: Before releasing a new city map, run a multi-scenario AI self-play benchmark (Classic / Speed / Hyper / Trade / Takeover) comparing against Seoul to verify traffic distribution, HQ fairness, and `LocalAiAdapter` difficulty ladder separation — `npx tsx scripts/balance-benchmark.ts --maps seoul,<city>`.
4. **Internationalization (`src/i18n/`) & City-Native Language Policy**:
   - Keep English as a single international `en` locale in UI chrome, while naturally reflecting local rail terminology (`Subway`/`Transfer`, `Underground`/`Interchange`, `City Circle`, etc.) inside each city map's own subtitles, cards, and operator names.
   - Every new UI string, station, line, zone, card, operator name, and globe roadmap entry must be localized across all active locales (`ko`, `en`, `ja`, `zh-CN`, `zh-TW`, `ru`, `de`, `hi`, `es`, `th`, `fr`, `ar`, plus any added locales; `ar` is right-to-left, so new UI CSS uses logical properties such as `margin-inline-start` rather than physical `left` / `right`); `tests/map-i18n.test.ts` enforces this for map data.
   - **No Hardcoded UI Language Outside Catalogs**: User-visible text lives only in `src/i18n/messages/*` or a city map module (`CityMapSpec` data + its `*I18n.ts`) — including `index.html` / `manifest.webmanifest` (neutral English defaults; `document.title` comes from `app.documentTitle`), clipboard text (result summaries, agent invite prompts), error messages shown in the UI, and fallback names. Modules that must not import `src/i18n` (e.g. `src/multiplayer/`) take a formatter callback instead (see `AblyHostRoom`'s `formatRemoteName`).
   - **Locale in URLs**: An explicit language change syncs `?lang=` via `history.replaceState` (keeping other params). Copied invite links must **not** carry `lang`, so each recipient keeps their own language.
   - **New-City Language Rule**: When implementing a new city map whose local official language is not yet supported in `src/i18n/`, add that language as a new supported locale alongside the map.
5. **Deterministic Replayability (`metro-marble-replay/v1`)**:
   - All randomness must flow through `src/core/rng.ts` (`state.rngState`). Never call `Math.random()` inside `src/core/`.
   - Recording `seed + rules + players + actions[]` must deterministically reconstruct the exact `GameState`.
6. **Sequential Event Presentation & Local Hot-Seat (1–4P)**:
   - `App.tsx` plays `DomainEvent[]` sequentially (`DICE_ROLLED` → `TRAIN_MOVED` waypoint animation → post-arrival `RENT_PAID` / `STATION_BOUGHT`) so financial popups never appear before train movement completes.
   - Single play supports 0–4 local human seats (pass-and-play hot-seat): `myPlayerIndex` dynamically tracks the active deciding human (`pendingDecision.view.deciderIndex`) with clear owner/decider badges in `MyStationsPanel` and the Action Dock.

7. **Initial Bundle Budget**:
   - The Ably SDK is loaded only when a player hosts or joins an online room: `src/multiplayer/ablyRoom.ts` may be reached **only via dynamic `import()`** (`loadAblyRoomModule()` in `App.tsx`; `import type` is fine). A static import silently puts ~60 kB gzip back into every first load. To cut online-room latency, prefetch with the same dynamic import (e.g. when the online tab opens) instead.
   - Keep `vite.config.ts` `manualChunks` (`vendor-three`, `vendor`, one `maps-<city>` chunk per `src/maps/<city>/`, one `service-<city>` chunk per city's P-020 service & ridership data (`src/maps/<city>/*Service*.ts`, loaded on demand by `loadCityService`), `maps-locale` for the shared `localeOverlay.ts` and `maps` for the registry) so redeploys only invalidate the chunk that changed for returning PWA users. Content that is only shown on demand (e.g. `GameManualModal`, `SoundRoom`) is a `React.lazy` chunk. `chunkSizeWarningLimit` stays at 800 kB only because `vendor-three` (~700 kB) is needed on the first globe screen; a new warning is a signal to split, not to raise the limit.

---

## 3. Security & Environment Rules
- **NEVER** commit `.env.local` or hardcode `ABLY_API_KEY` in client bundles.
- Browser clients and external agents must authenticate exclusively via `/api/ably-token` (served by `api/ably-token.ts` on Vercel and `vite.config.ts` dev middleware locally), scoped to `metro-marble:*`.

---

## 4. Essential Commands & Verification Gates
Run these before committing any change:
```bash
npm test                                    # Vitest unit, waterway, replay, and 10-game self-play invariants
npm run build                               # Strict tsc + Vite production build
npm run dev                                 # Local dev server (:5173) with /api/ably-token
npm run bridge                              # Local HTTP Agent Bridge (:5174) for LLM agent testing
npx tsx scripts/balance-benchmark.ts --maps seoul,<city>   # Balance & AI gate for a city map
node scripts/qa-capture.mjs <output_dir>    # Playwright captures across 390x844, 768x1024, 1280x800
node scripts/qa-map-spots.mjs <output_dir> --map tokyo --lang ja 銀座 秋葉原   # 3D close-ups of map spots
```

**Long-running runs** (the balance benchmark, multi-minute AI/balance experiment loops):
- Run them in the background, and keep their outputs under `docs/qa/` (git-ignored).
- Answer "how far along is it?" from the progress file, not by guessing or stopping the run. `balance-benchmark.ts` keeps `docs/qa/balance-progress.txt` current: status, games done/total, ETA, the series in flight, and the finished summary rows. With `--json` it also flushes partial results after each scenario.
- New long-running scripts or experiment loops get the same kind of progress file: small, rewritten atomically every few seconds, and holding only what answers "where is it and what has it found so far". Do not write per-iteration log spam.
- A side session running such experiments for a long time should commit or report its intermediate findings at milestones rather than only at the very end.

---

## 5. UI, Responsive & QA Workflow
- **Mobile & PWA**: Maintain `100dvh`, `env(safe-area-inset-bottom)`, `touch-action: none` on the 3D canvas, and responsive layouts across Mobile (`390×844`), Tablet (`768×1024`), and Desktop (`1280×800`).
- **Touch Targets**: On mobile and tablet (`≤ 900px`) every button, tab and input is at least **40px** tall (chips ≥ 38px) — add new controls to the shared "minimum touch targets" selector list in `src/index.css` rather than sizing them ad hoc (see ISS-019).
- **SVG Icons, Not Emoji**: UI icons are `lucide-react` SVGs rendered through `<UiIcon name="…" />` from `src/ui/icons.tsx`, keyed by meaning (one icon per meaning — e.g. `language` = `Languages`, `online` = `Globe`). Message catalogs stay plain text (no emoji or leading/trailing icon glyphs; enforced by `tests/ui-icons.test.ts`). Icon-only buttons need an `aria-label`. Plain-text outputs (clipboard summaries, agent prompts, log sentences like `A → B`) may keep text glyphs.
- **3D Label Stacking**: Keep `.viewport-3d` isolated (`isolation: isolate; z-index: 1`) and Drei `<Html>` `zIndexRange` strictly below HUD (`z-index: 15–20`) and modals (`z-index: 50`).
- **Issue Tracking**:
  - Log newly discovered issues in `docs/ISSUES.md` with viewport/repro details.
  - For visual/layout fixes, capture **before/after** screenshots via `scripts/qa-capture.mjs` (screen layouts) or `scripts/qa-map-spots.mjs` (specific map spots; take the "before" set before editing) and mark resolved items `🟢 Resolved` in `docs/ISSUES.md`.
  - Captures are review material, not source: write them under `docs/qa/` (git-ignored) or a temp dir, show them to the user, and do not commit them or reference their paths from committed docs.
  - Playwright gotcha: the 2D full map captures the pointer for drag-panning, so a real `click()` on an SVG station label never reaches React — use `locator.dispatchEvent('click')`.
- **Local Preview Config**: `.claude/launch.json` holds the shared `dev` (`:5173`) and `preview` (`:4173`, production build) server entries for agent browser previews; keep machine-specific entries out of it.
- **Git Hygiene & Push Policy**: Keep commits scoped by logical unit (`feat:`, `fix:`, `balance:`, `docs:`). Confirm `.env.local` is untracked before pushing. **Never run `git push` without explicit user approval.**
- **Release Tags**: Every push to `main` deploys on Vercel, so every push that changes the deployed app gets an annotated semver tag on the pushed commit (`git tag -a vX.Y.Z -m "vX.Y.Z: <one-line summary>"`). Pushes that touch only docs or scripts don't need one.
  - Bump minor for a new city map or major feature, patch for fixes and tuning.
  - Bump `package.json` / `package-lock.json` `version` to match in the same push (`npm version X.Y.Z --no-git-tag-version`).
  - Push tags by name (`git push origin main vX.Y.Z`), never with `--tags`.
  - Tags so far: v0.1.0 Seoul, v0.2.0 Tokyo, v0.3.0 Beijing, v0.4.0 Moscow + `ru`, v0.5.0 Singapore, v0.6.0 London, v0.7.0 Berlin + `de`, v0.8.0 Delhi + `hi`, v0.9.0 Madrid + `es`, v0.10.0 New York, v0.11.0 Mexico City + Bangkok + `th`, v0.12.0 Paris + `fr` and Riyadh + `ar` (RTL), v0.13.0 Cairo + Casablanca, v0.14.0 São Paulo + `pt` and Sydney, v0.15.0 Spotlight tutorial (P-005), v0.16.0 Santiago + Taipei + Milan + `it`, v0.17.0 City life from service and ridership data (P-020), v0.18.0 Board animations and off-screen event framing (ISS-107–112).
