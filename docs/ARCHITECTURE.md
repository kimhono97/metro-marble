# Metro Marble — Architecture & Design Specification

## 1. Concept & Vision
**Metro Marble** is a 2.5D/3D subway-network Monopoly-style board game set inside the loop line of major metropolitan cities (starting with **Seoul Line 2** and designed from day one for multi-city expansion such as Tokyo Yamanote, Moscow Koltsevaya, Beijing Line 2/10, London Circle).

Unlike schematic-only board games, Metro Marble preserves **real-world geographic relationships** (latitude/longitude projection with gentle overlap relaxation, river/terrain silhouettes, and 3D miniature tracks & stations) while providing:
- **Turn-Focus 3D Camera**: smoothly tracks the active train along curves, transfers, and station landings.
- **Interactive Overview / Full-Map UI**: toggleable full-city strategic map and corner minimap for instant situational awareness across all zones, owners, and market prices.
- **Vercel-Ready Web Deployment**: lightweight static SPA (TypeScript + Vite + React + Three.js / React Three Fiber).

---

## 2. Hexagonal Architecture (Ports & Adapters)

```text
               ┌─────────────────────────────────────────────────┐
               │                Inbound Adapters                 │
               │   HumanUiAdapter  |  LocalAiAdapter             │
               │   (Future: OnlineWsAdapter, LlmAgentAdapter)    │
               └────────────────────────┬────────────────────────┘
                                        │ PlayerPort
                                        ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                     src/core/  (Pure TypeScript, 0 deps)                │
│  • types.ts       — CityMapSpec, GameState, PlayerView, Action, Event   │
│  • rng.ts         — Deterministic Mulberry32 PRNG                       │
│  • mapGraph.ts    — Loop + branch topology, right-turn exit solver      │
│  • rules.ts       — RuleOptions (Classic default + future extensions)   │
│  • engine.ts      — Pure state machine: applyAction → {state, events[]} │
│  • session.ts     — GameSession orchestrator using PlayerPort[]         │
└──────────────────┬───────────────────────────────────┬──────────────────┘
                   │ PresentationPort (Event Stream)   │ MapRegistry
                   ▼                                   ▼
   ┌───────────────────────────────┐      ┌────────────────────────────┐
   │       Outbound Adapters       │      │  src/maps/seoul/           │
   │  src/ui/ (R3F 3D + React HUD) │      │  (Future: tokyo, moscow…)  │
   │  src/ai/ (Difficulty Ladder)  │      └────────────────────────────┘
   └───────────────────────────────┘
```

### Key Architectural Invariants
1. **Zero UI/IO dependencies in `src/core/`**: Runs identically in the browser, in Node.js Vitest suites, in high-speed Monte Carlo self-play simulations, and in a future authoritative multiplayer server.
2. **Actor-Agnostic `PlayerPort`**:
   - The core engine never knows whether a player slot is a local human, a local AI, a remote WebSocket player, or an LLM agent.
   - When a decision is needed, `GameSession` builds a fog-of-war `PlayerView` + `DecisionRequest` and calls `port.requestAction(view, request): Promise<PlayerAction>`.
3. **Domain Event Stream**:
   - Every state transition emits typed `DomainEvent[]` (`GAME_STARTED`, `HQ_CHOSEN`, `SETTLEMENT_PAID`, `CARD_DRAWN`, `DICE_ROLLED`, `TRAIN_MOVED`, `STATION_BOUGHT`, `RENT_PAID`, `AUCTION_STARTED`, `AUCTION_BID`, `AUCTION_WON`, `FACILITY_BUILT`, `MORTGAGED`, `BANKRUPT`, `GAME_ENDED`, etc.).
   - The 3D renderer and HUD subscribe to these events to animate trains, focus cameras, and update logs without coupling to rule internals.
4. **Rule Extensibility (`RuleOptions`)**:
   - Default preset is **Classic Mode** (faithfully implementing the validated `marble/` ruleset: forced right-turn transfers, omitted intermediate stops counted as steps, 5-turn Settlement Day + Event Card + Public Offering, ±20% traffic-based market factor, auctions, zone monopoly & even building, mortgages, 30-round limit).
   - `RuleOptions` reserves structured flags (`transferMode`, `enableTrade`, `enableTakeover`, `maxRounds`, `settlementInterval`, `startingCash`, etc.) so future per-session game modes can be layered cleanly without rewriting core invariants.

---

## 3. Multi-City Data-Driven Map Format (`CityMapSpec`)
Every city map is a self-contained data module conforming to `CityMapSpec`:
- `id`, `name`, `currencyUnit`, `locale`
- `geoBounds` & `waterways` (e.g. Han River polygon in normalized world coordinates)
- `lines[]`: loop line (`isLoop: true`) + interior branch lines (`isLoop: false`), each with official color and ordered real station IDs (both kept transfer stations and omitted intermediate dots)
- `stations[]`: real geographic `(lat, lng)` projected to world `(x, z)` + gentle overlap relaxation, `isCell` (kept vs dot), display name, deed stats (`street` / `hub` / `landmark`), zone group ID
- `zones[]`: regional color groups (e.g., 12 zones in Seoul)
- `hqCandidates[]`: starting HQ station IDs on the loop line
- `cards[]`: city-themed News & Official Notice decks mapped to generic core card opcodes

---

## 4. Directory Layout

```text
metro-marble/
├── docs/
│   └── ARCHITECTURE.md
├── src/
│   ├── core/              # Pure TS hexagonal domain + ports
│   ├── maps/
│   │   └── seoul/         # Seoul Line 2 + 1,3,4,5,6,7,9,SB real-geo map data
│   ├── ai/                # LocalAiAdapter (4 difficulty tiers)
│   ├── ui/
│   │   ├── scene/         # Three.js / R3F 3D map, tracks, trains, buildings, camera
│   │   ├── hud/           # Player cards, action bar, auction, station inspector, OHLC chart
│   │   └── overview/      # Full-map 2D strategic overlay + corner minimap
│   ├── App.tsx
│   └── main.tsx
├── tests/                 # Vitest unit, rule-invariant, and simulation tests
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vercel.json
```
