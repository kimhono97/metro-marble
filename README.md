# 🚇 Metro Marble

**English** | [한국어](./README.ko.md) | [日本語](./README.ja.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Русский](./README.ru.md) | [Deutsch](./README.de.md) | [हिन्दी](./README.hi.md) | [Español](./README.es.md) | [ไทย](./README.th.md) | [Français](./README.fr.md) | [العربية](./README.ar.md) | [Português](./README.pt.md) | [Italiano](./README.it.md)

A free, non-commercial **3D real-geography subway transit board game** playable right in your browser — roll dice, ride real loops and transfer lines across **21 cities on 6 continents**, buy stations, and grow your network with no install, no login, and no ads.

Built with **TypeScript, React, Three.js (React Three Fiber), and Ably Realtime**, deployed as an installable PWA.

- 🌐 **Play Now**: https://metro-marble.vercel.app/
- 🎬 **Trailer (28s)**: [English](https://github.com/user-attachments/assets/ee486033-1c1d-46ea-993f-5eb2a49b32f5) · [한국어](https://github.com/user-attachments/assets/0fca0ecc-a00b-4d92-879f-a9bb740d3d5f) · [日本語](https://github.com/user-attachments/assets/23403cc0-cf7f-4e14-a1f8-2b9bc82ec134) ([v0.14.2 Release](https://github.com/kimhono97/metro-marble/releases/tag/v0.14.2))

https://github.com/user-attachments/assets/ee486033-1c1d-46ea-993f-5eb2a49b32f5

---

## ✨ Key Features

- **21 Real-Geography 3D Subway Boards across 6 Continents**: Real coordinates, loops, branches, transfer hubs, waterways/islands, 3D miniature landmarks, and dynamic **Day → Dusk → Night** three-act lighting.
- **Interactive 3D City Globe**: Natural Earth 110m 3D globe map selector with permission-free timezone & locale default city selection and multi-city roadmap (Kuala Lumpur and more coming soon).
- **Three-Act City BGM & Arrival Chimes**: Hybrid Web Audio engine with city-specific three-act scores (traditional → modern → finale), station arrival chimes, drop-in real-instrument audio support, and zero-latency procedural SFX.
- **Rich Rule Presets & Custom Options**: **Classic**, **Speed**, and **Hyper** presets plus customizable Loop Direction (`CW` / `CCW`), Transfer Mode (`Forced` / `Choice` / `Random`), Dynamic Market Volatility (`0%` / `±20%` / `±40%`), Starting Cash, Build Rule (`Monopoly` / `Free`) & Per-Turn Build Limit, Settlement Interval, **Hostile Takeover**, and **1:1 Station Trade Negotiation**.
- **1–4P Local Hot-Seat, Online Multiplayer & External LLM Agents**: Mix humans, 4-tier option-aware local AIs (`Novice` / `Easy` / `Normal` / `Hard`, plus 4-AI spectate), Ably Realtime 6-character online rooms, and external LLM agents via [public/agent-help.md](./public/agent-help.md).
- **Daily Challenge**: One shared game per UTC day — a rotating city, Speed-centred rules, and a fixed seed and AI line-up — with a device record, streak, and copyable share link.
- **Deterministic 3D Replays (`metro-marble-replay/v1`)**: Seeded PRNG replays with `0.5×`–`4×` speed, scrubber, highlight jump-to-turn, export/share, and tabbed Net Worth & OHLC Candlestick charts.
- **14-Language i18n**: Full support for **English, 한국어, 日本語, 简体中文, 繁體中文, Русский, Deutsch, हिन्दी, Español, ไทย, Français, العربية, Português, Italiano** across UI, 3D station labels, cards, city-themed operator names, and in-game manual, with a mirrored right-to-left UI in Arabic.

<details>
<summary><strong>🗺️ 21 Cities at a Glance (click to expand)</strong></summary>

| City | Ring & Core Lines | Scale (Lines · Playable) | Waterways & Geography |
|---|---|---|---|
| **Seoul** | Line 2 Loop + 12 interior lines | 13 lines · 46 stations | Han River · Saetgang |
| **Tokyo** | JR Yamanote + Metro, Toei, Yurikamome, Rinkai | 16 lines · 56 *(152 stops)* | Sumida River · Tokyo Bay · 5 islands |
| **Beijing** | Lines 10 (outer) & 2 (inner) double loop + 10 lines | 12 lines · 50 *(133 stops)* | Tonghui River · Beihai & Zhongnanhai |
| **Moscow** | MCC (outer) & Koltsevaya (inner) double loop + 9 lines | 11 lines · 49 *(85 stops)* | Moskva & Yauza rivers |
| **Singapore** | Circle Line (2026) + NSL, EWL, NEL, DTL, TEL | 6 lines · 42 *(100 stops)* | Singapore/Kallang rivers · Marina Bay · Sentosa |
| **London** | Circle Line + 11 lines (Central, Elizabeth, DLR, etc.) | 12 lines · 44 *(97 stops)* | River Thames · Regent's Canal |
| **Berlin** | S-Bahn Ringbahn + U1–U9, Stadtbahn, S15 (2026) | 14 lines · 47 *(123 stops)* | Spree · Landwehr & Spandau canals |
| **Delhi** | Pink Line ring (2026) + Yellow, Blue, Red, Airport Exp. | 7 lines · 46 *(96 stops)* | Yamuna River |
| **Madrid** | Línea 6 Circular + Lines 1–5, 7, 9, 10 & Ramal | 10 lines · 42 *(73 stops)* | Manzanares River |
| **New York** | 7 / G / A·C stitched ring + Manhattan trunks & Ferry | 8 lines · 44 *(59 stops)* | East River · Newtown Creek |
| **Mexico City** | Lines 7·6·5·9 stitched ring + Lines 1, 2, 3, 4, 8, B | 7 lines · 45 *(81 stops)* | Chapultepec Lakes |
| **Bangkok** | MRT Blue loop + BTS Sukhumvit/Silom, ARL & Boat | 6 lines · 45 *(62 stops)* | Chao Phraya River |
| **Paris** | Métro 2·6 stitched ring + Lines 1, 3, 4, 5, 10, 14 | 7 lines · 46 *(106 stops)* | Seine · Île de la Cité / Saint-Louis / Cygnes |
| **Riyadh** | Blue·Orange·Purple stitched ring + Red & Green | 3 lines · 42 *(51 stops)* | — |
| **Cairo** | Line 3 + LRT + Monorail east ring & Nile ring + BRT | 4 lines · 47 *(64 stops)* | Nile · Gezira & Roda islands |
| **Casablanca** | Casa Tramway T1·T2·T4 stitched ring + T2, T3, T4 | 4 lines · 42 *(57 stops)* | Atlantic coast & port |
| **São Paulo** | Lines 4·9·5·1 stitched ring + Lines 2, 3, 10 & 17 | 8 lines · 41 *(52 stops)* | Pinheiros & Tamanduateí rivers |
| **Sydney** | M1·T9·T3·T6 stitched ring + T1, T2, L1 & F3 Ferry | 5 lines · 48 *(82 stops)* | Port Jackson · Middle Harbour · Cockatoo Island |
| **Santiago** | L1·L4·L4A·L2 stitched ring + L2N, L3, L5, L6 | 6 lines · 42 *(64 stops)* | Mapocho River |
| **Taipei** | Circular · Airport · Orange · Green stitched ring (Y·A·O·G) + BL, R, G, BR | 7 lines · 44 *(67 stops)* | Tamsui, Xindian & Keelung rivers |
| **Milan** | Tram 9 · 10 ring + Metro M1, M2, M3 & M4 | 5 lines · 42 *(66 stops)* | Darsena · Naviglio Grande & Naviglio Pavese |

*Every city includes 11–15 color zones and 32 event cards; numbers in parentheses include omitted intermediate stops (dots).*

</details>

---

## 🏗️ Architecture

Metro Marble follows a **Hexagonal Architecture** (see [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)):

- `src/core/` — Pure, deterministic TypeScript game engine with **zero UI/IO dependencies** (`PlayerPort` / `PresentationPort` boundaries). Runs identically in browsers and Node.js Vitest simulations.
- `src/maps/` — Data-driven `CityMapSpec` city definitions (`seoul/`, `tokyo/`, `beijing/`, `moscow/`, `singapore/`, `london/`, `berlin/`, `delhi/`, `madrid/`, `newyork/`, `mexicocity/`, `bangkok/`, `paris/`, `riyadh/`, `cairo/`, `casablanca/`, `saopaulo/`, `sydney/`, `santiago/`, `taipei/`, `milan/` — each a `<city>Map.ts` + `<city>I18n.ts`).
- `src/ai/` — `LocalAiAdapter` implementing `PlayerPort`.
- `src/multiplayer/` — Ably Realtime host/guest rooms & `RemotePlayerAdapter`.
- `src/ui/` — React Three Fiber 3D scene, 3D Globe lobby, responsive Mobile/Tablet/Desktop HUD, Trade/Chart/Manual modals.
- `src/audio/` — Hybrid Web Audio BGM & SFX engine.

---

## 🚀 Quick Start

```bash
npm install
npm run dev       # Local dev server on http://localhost:5173
```

Single-player and 4-AI spectate modes work out of the box with no API keys.

### Optional: Online Multiplayer (Ably)
To host/join online rooms locally, create a `.env.local` file (never commit it):

```env
ABLY_API_KEY=your_ably_api_key_here
```

Browser clients authenticate via `/api/ably-token` (`api/ably-token.ts` on Vercel, Vite dev middleware locally) so `ABLY_API_KEY` never reaches client bundles.

---

## 🧪 Verification Commands

```bash
npm test          # Vitest unit, waterway, replay, and 10-game self-play invariants
npm run build     # Strict TypeScript check + Vite production build
npm run bridge    # Local HTTP Agent Bridge (:5174) for external agent testing
```

---

## 🗺️ Data & Credits

| Data | Source | License |
|---|---|---|
| City waterways, coastlines & station nodes | [OpenStreetMap](https://www.openstreetmap.org/copyright) (© OpenStreetMap contributors) · [Wikidata](https://www.wikidata.org/) | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) · CC0 |
| 3D Globe landmasses | [Natural Earth](https://www.naturalearthdata.com/) (`world-atlas`) | Public Domain · ISC |
| Fonts | Noto Sans family (Google Fonts) | SIL Open Font License |

<details>
<summary>Per-city OpenStreetMap & Wikidata attribution details</summary>

Moscow river lines (Moskva, Yauza), London waterways (River Thames, Regent's Canal), Berlin waterways (Spree, Landwehrkanal, Berlin-Spandau Ship Canal), Delhi river line (Yamuna), Madrid river line (Manzanares), New York water lines (East River, Newtown Creek), Mexico City lakes (Lago de Chapultepec, Lago Mayor), Bangkok river line (Chao Phraya & Express Boat piers), Paris river (Seine, Île de la Cité, Île Saint-Louis, Île aux Cygnes), Riyadh station positions (Riyadh Metro relations, checked against Wikidata), Cairo river & station positions (Nile, Gezira & Roda islands, checked against Wikidata), Casablanca coast & tram stops (Atlantic coastline, port, Casa Tramway relations), São Paulo rivers & station positions (Rio Pinheiros, Rio Tamanduateí, Linhas 9/10/17 nodes, Metrô checked against Wikidata), Sydney harbour & station positions (Port Jackson, Middle Harbour, Cockatoo Island, train/metro/light rail/ferry relations), Santiago river line (Río Mapocho), Taipei river lines (Tamsui, Xindian, Keelung & Dahan rivers), Milan canals & station positions (Darsena, Naviglio Grande, Naviglio Pavese, tram 9/10 and M1–M4 relations), Singapore water geometry (Singapore & Kallang rivers, Marina Reservoir, Sentosa, Pulau Brani), and Tokyo Port shoreline (canals, Tsukishima to Wakasu, Central Breakwater) are derived from OpenStreetMap data. The game also shows this credit under the full 2D map and in the manual whenever one of these maps is used.

</details>

*Station names, line names and line colours refer to the real networks for orientation only. Metro Marble is an independent project and is not affiliated with or endorsed by any transit operator; player operator names are fictional.*

---

## 💬 Feedback

Found a bug, a wrong translation or a station that does not match the real network? Use **Report a problem** in the game (top bar or the manual's Controls & Online tab) to open a [GitHub issue form](https://github.com/kimhono97/metro-marble/issues/new/choose) with your version, city, language and device filled in. Questions and ideas are welcome too, in any language.

---

## 📄 License

The source code is released under the MIT License — see [LICENSE](./LICENSE). Third-party data keeps its own licence (see Data & Credits above).
