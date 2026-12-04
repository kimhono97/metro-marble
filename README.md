# 🚇 Metro Marble

**English** | [한국어](./README.ko.md) | [日本語](./README.ja.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Русский](./README.ru.md) | [Deutsch](./README.de.md) | [हिन्दी](./README.hi.md) | [Español](./README.es.md) | [ไทย](./README.th.md) | [Français](./README.fr.md) | [العربية](./README.ar.md) | [Português](./README.pt.md)

A **3D real-geography subway transit board game** built with **TypeScript, React, Three.js (React Three Fiber), and Ably Realtime**, deployed as an installable PWA.

🌐 **Live Demo**: https://metro-marble.vercel.app/
🎬 **Trailer (28s)**: [English](https://github.com/kimhono97/metro-marble/releases/download/v0.14.2/metro-marble-trailer-en.mp4) · [한국어](https://github.com/kimhono97/metro-marble/releases/download/v0.14.2/metro-marble-trailer-ko.mp4) · [日本語](https://github.com/kimhono97/metro-marble/releases/download/v0.14.2/metro-marble-trailer-ja.mp4) ([v0.14.2 Release](https://github.com/kimhono97/metro-marble/releases/tag/v0.14.2))

---

## ✨ Key Features

- **Real-Geography 3D Subway Boards (Seoul · Tokyo · Beijing · Moscow · Singapore · London · Berlin · Delhi · Madrid · New York · Mexico City · Bangkok · Paris · Riyadh · Cairo · Casablanca · São Paulo · Sydney)**:
  - **Seoul**: Line 2 Loop + 12 interior lines (**13 lines · 46 playable transfer stations · 12 color zones · 32 cards**) with Han River & Saetgang waterways.
  - **Tokyo**: JR Yamanote Loop + 15 Metro/Toei/Chuo-Sobu/Yurikamome/Rinkai lines (**16 lines · 56 playable transfer stations · 152 total stops · 15 color zones · 32 cards**) with Sumida River, Tokyo Bay, and 5 reclaimed islands (Odaiba, Ariake, Toyosu, Tsukishima, Tennozu Isle).
  - **Beijing**: Line 10 (outer) + Line 2 (inner) double loop + 10 radial/cross lines (**12 lines · 50 playable transfer stations · 133 total stops · 14 color zones · 32 cards**) with the Tonghui River and Beihai & Zhongnanhai lakes.
  - **Moscow**: MCC (Line 14, outer) + Koltsevaya (Line 5, inner) double loop + 9 radial lines (**11 lines · 49 playable transfer stations · 85 total stops · 14 color zones · 32 cards**) with the Moskva and Yauza rivers.
  - **Singapore**: Circle Line loop (closed in 2026) with its Dhoby Ghaut spur + North–South, East–West, North East, Downtown and Thomson–East Coast lines (**6 lines · 42 playable stations · 100 total stops · 12 color zones · 32 cards**) with the Singapore and Kallang rivers, Marina Bay, the Singapore Strait, Sentosa and Pulau Brani.
  - **London**: Circle line loop + Central, Bakerloo, Victoria, Northern (both branches), Piccadilly, Jubilee, Elizabeth, Waterloo & City, District, DLR and Hammersmith & City lines (**12 lines · 44 playable stations · 97 total stops · 12 color zones · 32 cards**) with the River Thames and Regent's Canal.
  - **Berlin**: S-Bahn Ringbahn loop + U1–U9, the Stadtbahn, the north–south S1/S2 tunnel and the S15 (opened 2026) (**14 lines · 47 playable stations · 123 total stops · 13 color zones · 32 cards**) with the Spree, the Landwehrkanal and the Berlin-Spandau Ship Canal.
  - **Delhi**: Pink Line ring (closed in 2026) + Yellow, Blue (with its Vaishali branch), Red, Violet and Green (with its Kirti Nagar branch) lines and the Airport Express (**7 lines · 46 playable stations · 96 total stops · 13 color zones · 32 cards**) with the Yamuna.
  - **Madrid**: Línea 6 Circular loop + Lines 1, 2, 3, 4, 5, 7, 9, 10 and the Ópera–Príncipe Pío Ramal (**10 lines · 42 playable stations · 73 total stops · 12 color zones · 32 cards**) with the Manzanares River.
  - **New York**: an outer ring stitched from the 7, G and A/C lines (drawn in each line's colour) + the Lexington, Broadway, 6th Av, 7th Av, L and J/Z trunks and the East River ferry (**8 lines · 44 playable stations · 59 total stops · 12 color zones · 32 cards**) with the East River and Newtown Creek.
  - **Mexico City**: an outer ring stitched from Metro Lines 7, 6, 5 and 9 (joined at Tacubaya, El Rosario, Instituto del Petróleo and Pantitlán; drawn in each line's colour) + Lines 1, 2, 3, 4, 8 and B (**7 lines · 45 playable stations · 81 total stops · 13 color zones · 32 cards**) with the Chapultepec lakes (Lago de Chapultepec, Lago Mayor).
  - **Bangkok**: MRT Blue Line loop (with its Tha Phra–Bang Wa tail as a separate line) + the BTS Sukhumvit and Silom lines, the Airport Rail Link and the Chao Phraya Express Boat (**6 lines · 45 playable stations · 62 total stops · 13 color zones · 32 cards**) with the Chao Phraya River.
  - **Paris**: a ring stitched from Métro Lines 2 and 6 (joined at Charles de Gaulle–Étoile and Nation; drawn in each line's colour) + Lines 1, 3, 4, 5, 10 and 14 (**7 lines · 46 playable stations · 106 total stops · 13 color zones · 32 cards**) with the Seine and the Île de la Cité, Île Saint-Louis and Île aux Cygnes.
  - **Riyadh**: a ring stitched from the Riyadh Metro Blue, Orange and Purple lines (joined at KAFD, Qasr Al Hokm and An Naseem; drawn in each line's colour) + the Red and Green lines inside it (**3 lines · 42 playable stations · 51 total stops · 12 color zones · 32 cards**).
  - **Cairo**: two loops joined by Metro Line 3 — the east loop stitched from Line 3 (Cairo Stadium → Heliopolis → Adly Mansour), the LRT (→ Badr → Arts & Culture City in the New Administrative Capital) and the East Nile Monorail (→ New Cairo → Nasr City → Cairo Stadium), and the Nile ring stitched from Lines 3, 1 and 2 (both drawn in each line's colour) + Line 3 between them (Nasser → Attaba → Abbassia → Cairo Stadium) and the Ring Road BRT across the east loop (Adly Mansour → One Ninety) (**4 lines · 47 playable stations · 64 total stops · 13 color zones · 32 cards**) with the Nile and Gezira and Roda islands.
  - **Casablanca**: a ring stitched from Casa Tramway T1, T2 and T4 (joined at Okba Ibn Nafii / Moulay Rachid, Abdelmoumen / Anoual and Derb Milan / Hay Tissir; drawn in each line's colour) + T3, T4 and T2 crossing inside, with T3 bending south through Sbata (**4 lines · 42 playable stations · 57 total stops · 12 color zones · 32 cards**) with the Atlantic coast and the port. Every tram interchange is a pair of differently named stops, merged into one cell.
  - **São Paulo**: a ring stitched from Linha 4-Amarela, Linha 9-Esmeralda, Linha 5-Lilás and Linha 1-Azul (joined at Luz, Pinheiros, Santo Amaro and Santa Cruz; drawn in each line's colour) + Linha 2-Verde, Linha 3-Vermelha, Linha 10-Turquesa and the Linha 17-Ouro monorail inside it (**8 lines · 41 playable stations · 52 total stops · 11 color zones · 32 cards**) with the Rio Pinheiros and the Rio Tamanduateí. Station names are the base names of the official map; naming-rights subtitles are left out.
  - **Sydney**: a ring stitched from Metro M1, T9 Northern, T3 Liverpool and T6 Bankstown (joined at Bankstown, Epping, Strathfield and Lidcombe; drawn in each line's colour) + the T2 Inner West, the L1 light rail round Pyrmont, the T1 North Shore over the Harbour Bridge and the F3 Parramatta River ferry (**5 lines · 48 playable stations · 82 total stops · 13 color zones · 32 cards**) with Port Jackson, Middle Harbour and Cockatoo Island. Barangaroo and Wynyard share one cell, where T1 and the ferry meet the ring.
- **Interactive 3D City Globe**: Natural Earth 110m 3D globe map selector with permission-free timezone & locale default city selection and multi-city roadmap (Taipei and more coming soon).
- **Rich Rule Presets & Custom Options**:
  - Presets: **Classic**, **Speed**, and **Hyper**
  - Customizable rules: Loop Direction (`CW` / `CCW`), Transfer Mode (`Forced` / `Choice` / `Random`), Dynamic Market Volatility (`0%` / `±20%` / `±40%`), Starting Cash, Build Rule (`Monopoly` / `Free`) & Per-Turn Build Limit, Settlement Interval, **Hostile Takeover**, and **1:1 Station Trade Negotiation**.
- **1–4P Local Hot-Seat, Option-Aware AI (4 Tiers) & 4-AI Spectate**: Toggle Human/AI on all 4 seats for single-device pass-and-play, challenge `Novice` / `Easy` / `Normal` / `Hard` AIs, or spectate 4-AI matches.
- **Online Multiplayer & External LLM Agent Support**: Create 6-character rooms over Ably Realtime (mixing human players, local AIs, and external LLM agents via [public/agent-help.md](./public/agent-help.md)).
- **Daily Challenge**: One shared game per UTC day — a rotating city, Speed-centred rules and a fixed seed and AI line-up — with a device record, streak, and a copyable result plus link so friends can play the same game.
- **Deterministic 3D Replays (`metro-marble-replay/v1`)**: Seeded PRNG replays with variable playback speed (`0.5×`–`4×`), scrubber, export/share, and tabbed Net Worth & OHLC Candlestick charts.
- **13-Language i18n**: Full support for **English, 한국어, 日本語, 简体中文, 繁體中文, Русский, Deutsch, हिन्दी, Español, ไทย, Français, العربية, Português** across UI, 3D station labels, cards, city-themed operator names, and in-game manual, with a mirrored right-to-left UI in Arabic.
- **Hybrid Web Audio Engine**: Three-act city scores (traditional → modern → finale) that follow the game, or a fixed traditional or modern piece by choice, with drop-in real-instrument audio file support and zero-latency procedural SFX for lobby and in-game events.

---

## 🏗️ Architecture

Metro Marble follows a **Hexagonal Architecture** (see [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)):

- `src/core/` — Pure, deterministic TypeScript game engine with **zero UI/IO dependencies** (`PlayerPort` / `PresentationPort` boundaries). Runs identically in browsers and Node.js Vitest simulations.
- `src/maps/` — Data-driven `CityMapSpec` city definitions (`seoul/`, `tokyo/`, `beijing/`, `moscow/`, `singapore/`, `london/`, `berlin/`, `delhi/`, `madrid/`, `newyork/`, `mexicocity/`, `bangkok/`, `paris/`, `riyadh/`, `cairo/`, `casablanca/`, `saopaulo/`, `sydney/` — each a `<city>Map.ts` + `<city>I18n.ts`).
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

- **Moscow river lines** (Moskva, Yauza), **London waterways** (River Thames, Regent's Canal), **Berlin waterways** (Spree, Landwehrkanal, Berlin-Spandau Ship Canal), the **Delhi river line** (Yamuna), the **Madrid river line** (Manzanares), the **New York water lines** (East River, Newtown Creek), the **Mexico City lakes** (Lago de Chapultepec, Lago Mayor), the **Bangkok river line** (Chao Phraya, with the Express Boat piers), the **Paris river** (the Seine, with the Île de la Cité, Île Saint-Louis and Île aux Cygnes), the **Riyadh station positions** (the Riyadh Metro line relations, checked against [Wikidata](https://www.wikidata.org/), CC0), the **Cairo river and station positions** (the Nile with Gezira and Roda islands, and the station nodes, checked against Wikidata), the **Casablanca coast and tram stops** (the Atlantic coastline with the port, and the stop positions of the Casa Tramway route relations), the **São Paulo rivers and station positions** (the Rio Pinheiros and Rio Tamanduateí centrelines and the stop nodes of Linhas 9, 10 and 17; Metrô station positions checked against Wikidata, CC0), the **Sydney harbour and station positions** (Port Jackson and Middle Harbour with Cockatoo Island, and the stop positions of the train, metro, light rail and ferry route relations) and **Singapore water geometry** (Singapore and Kallang rivers, Marina Reservoir, the southern coastline, Sentosa and Pulau Brani) and the **Tokyo Port shoreline** (canals, Tsukishima to Wakasu, Central Breakwater; fitted to the station layout) are derived from [OpenStreetMap](https://www.openstreetmap.org/copyright) data — © OpenStreetMap contributors, available under the [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The game shows this credit under the full map and in the manual whenever one of these maps is used.
- **Globe landmasses** come from [Natural Earth](https://www.naturalearthdata.com/) (public domain) via the `world-atlas` package (ISC).
- **Fonts**: Noto Sans family (SIL Open Font License), loaded from Google Fonts.
- Station names, line names and line colours refer to the real networks for orientation only. Metro Marble is an independent project and is not affiliated with or endorsed by any transit operator; player operator names are fictional.

---

## 💬 Feedback

Found a bug, a wrong translation or a station that does not match the real network? Use **Report a problem** in the game (top bar or the manual's Controls & Online tab) to open a [GitHub issue form](https://github.com/kimhono97/metro-marble/issues/new/choose) with your version, city, language and device filled in. Questions and ideas are welcome too, in any language.

---

## 📄 License

The source code is released under the MIT License — see [LICENSE](./LICENSE). Third-party data keeps its own licence (see Data & Credits above).
