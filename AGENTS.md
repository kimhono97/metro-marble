# AGENTS.md — Metro Marble Working Guide

This repository contains **Metro Marble**, a 3D real-geography subway Monopoly-style web board game built with **TypeScript + Vite + React + Three.js (React Three Fiber) + Ably Realtime**, deployed as an installable **PWA on Vercel** (`https://metro-marble.vercel.app/`).

---

## 1. Documentation Map
Read the relevant document before making architectural or UI changes:
- **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** — Hexagonal architecture (`PlayerPort` / `PresentationPort`), `CityMapSpec` multi-city schema, and directory layout.
- **[docs/ISSUES.md](docs/ISSUES.md)** — Issue board (`ISS-###`) tracking open & resolved UI/UX, responsive, and gameplay bugs.
- **[public/agent-help.md](public/agent-help.md)** — Protocol & quickstart guide for external LLM agents (Antigravity, Claude Code, Codex) joining live Ably rooms.

---

## 2. Architectural Invariants (Must Preserve)
1. **Zero UI/IO dependencies in `src/core/`**:
   - `src/core/` must remain pure, deterministic TypeScript (no React, Three.js, DOM, `window`, or Ably imports).
   - It must run identically in browser, Node.js Vitest simulations, and future server/CLI runners.
2. **Hexagonal `PlayerPort` Boundary**:
   - `GameSession` interacts with every seat exclusively via `PlayerPort.requestAction(view, legalActions)` (`HumanUiAdapter`, `LocalAiAdapter`, `RemotePlayerAdapter`, future `LlmApiAdapter`). Never branch on player implementation type inside `src/core/`.
3. **Data-Driven Multi-City Maps (`src/maps/`)**:
   - Never hardcode Seoul station IDs, coordinates, or currency strings inside `src/core/` or `src/ui/`. All city-specific data belongs in `CityMapSpec` modules registered in `src/maps/index.ts`.
   - Every station (both playable cells and omitted dots) must sit **outside** waterway polygons (enforced by Vitest in `tests/core.test.ts`).
4. **Deterministic Replayability (`metro-marble-replay/v1`)**:
   - All randomness must flow through `src/core/rng.ts` (`state.rngState`). Never call `Math.random()` inside `src/core/`.
   - Recording `seed + rules + players + actions[]` must deterministically reconstruct the exact `GameState`.
5. **Sequential Event Presentation**:
   - `App.tsx` plays `DomainEvent[]` sequentially (`DICE_ROLLED` → `TRAIN_MOVED` waypoint animation → post-arrival `RENT_PAID` / `STATION_BOUGHT`) so financial popups never appear before train movement completes.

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
node scripts/qa-capture.mjs <output_dir>    # Playwright captures across 390x844, 768x1024, 1280x800
```

---

## 5. UI, Responsive & QA Workflow
- **Mobile & PWA**: Maintain `100dvh`, `env(safe-area-inset-bottom)`, `touch-action: none` on the 3D canvas, and responsive layouts across Mobile (`390×844`), Tablet (`768×1024`), and Desktop (`1280×800`).
- **3D Label Stacking**: Keep `.viewport-3d` isolated (`isolation: isolate; z-index: 1`) and Drei `<Html>` `zIndexRange` strictly below HUD (`z-index: 15–20`) and modals (`z-index: 50`).
- **Issue Tracking**:
  - Log newly discovered issues in `docs/ISSUES.md` with viewport/repro details.
  - For visual/layout fixes, capture **before/after** screenshots via `scripts/qa-capture.mjs` and mark resolved items `🟢 Resolved` in `docs/ISSUES.md`.
- **Git Hygiene**: Keep commits scoped by logical unit (`feat:`, `fix:`, `docs:`). Confirm `.env.local` is untracked before pushing.
