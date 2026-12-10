# 🚇 Metro Marble

[English](./README.md) | [한국어](./README.ko.md) | [日本語](./README.ja.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Русский](./README.ru.md) | **Deutsch** | [हिन्दी](./README.hi.md) | [Español](./README.es.md) | [ไทย](./README.th.md) | [Français](./README.fr.md) | [العربية](./README.ar.md) | [Português](./README.pt.md) | [Italiano](./README.it.md)

Ein kostenloses, nicht-kommerzielles **3D-U-Bahn-Brettspiel auf realer Geografie**, direkt im Browser spielbar — würfeln, echte Ring- und Umsteigelinien in **21 Städten auf 6 Kontinenten** befahren, Stationen kaufen und das eigene Netz ausbauen — ohne Installation, ohne Anmeldung und ohne Werbung.

Entwickelt mit **TypeScript, React, Three.js (React Three Fiber) und Ably Realtime**, bereitgestellt als installierbare PWA.

- 🌐 **Live-Demo**: https://metro-marble.vercel.app/
- 🎬 **Trailer (28 s)**: [English](https://github.com/user-attachments/assets/ee486033-1c1d-46ea-993f-5eb2a49b32f5) · [한국어](https://github.com/user-attachments/assets/0fca0ecc-a00b-4d92-879f-a9bb740d3d5f) · [日本語](https://github.com/user-attachments/assets/23403cc0-cf7f-4e14-a1f8-2b9bc82ec134) ([Release v0.14.2](https://github.com/kimhono97/metro-marble/releases/tag/v0.14.2))

https://github.com/user-attachments/assets/ee486033-1c1d-46ea-993f-5eb2a49b32f5

---

## ✨ Hauptfunktionen

- **21 3D-U-Bahn-Spielbretter auf realer Geografie auf 6 Kontinenten**: Echte Koordinaten, Ringlinien, Zweige, Umsteigeknoten, Gewässer & Inseln, 3D-Miniatur-Wahrzeichen sowie dynamische Drei-Akte-Beleuchtung (**Tag → Abenddämmerung → Nacht**).
- **Interaktiver 3D-Städteglobus**: Kartenauswahl auf einem 3D-Globus aus Natural-Earth-110m-Daten mit berechtigungsfreier Standardstadt-Auswahl nach Zeitzone & Sprache und Roadmap für weitere Städte (Kuala Lumpur und weitere folgen).
- **Drei-Akte-Stadtmusik & Einfahrts-Jingles**: Hybride Web-Audio-Engine mit stadtspezifischen Drei-Akte-Kompositionen (traditionell → modern → Finale), Stations-Einfahrts-Jingles, Unterstützung für eigene Aufnahmen echter Instrumente und latenzfreien prozeduralen Soundeffekten.
- **Umfangreiche Regel-Presets & eigene Optionen**: **Klassisch**, **Schnell** und **Hyper** sowie anpassbare Ringrichtung (`Uhrzeigersinn` / `Gegenläufig`), Umstiegsmodus (`Pflicht` / `Wahl` / `Zufall`), Marktschwankung (`0%` / `±20%` / `±40%`), Startkapital, Bauregel (`Nur Monopol` / `Freier Bau`) & Baulimit pro Zug, Abrechnungsintervall, **Feindliche Übernahme** und **1:1-Stationstausch-Verhandlungen**.
- **Lokales Hot-Seat-Spiel (1–4P), Online-Mehrspieler & externe LLM-Agenten**: Menschen, regelbewusste lokale KI in 4 Stufen (`Anfänger` / `Leicht` / `Normal` / `Schwer`, plus 4-KI-Zuschauermodus), Online-Räume mit 6-stelligem Code über Ably Realtime und externe LLM-Agenten via [public/agent-help.md](./public/agent-help.md) frei kombinierbar.
- **Tagesaufgabe**: Eine gemeinsame Partie pro UTC-Tag — wechselnde Stadt, Regeln auf Basis von „Schnell“, fester Seed und feste KI-Besetzung — mit Bestwert auf dem Gerät, Serie und kopierbarem Link zum Teilen.
- **Deterministische 3D-Replays (`metro-marble-replay/v1`)**: Seed-basierte PRNG-Replays mit `0.5×`–`4×` Geschwindigkeit, Zeitleiste, Sprung zu Highlight-Zügen, Export/Teilen sowie Gesamtwert- und OHLC-Kerzencharts in Tabs.
- **i18n in 14 Sprachen**: Vollständige Unterstützung für **English, 한국어, 日本語, 简体中文, 繁體中文, Русский, Deutsch, हिन्दी, Español, ไทย, Français, العربية, Português, Italiano** für Oberfläche, 3D-Stationsbeschriftungen, Karten, stadtbezogene Betreibernamen und Spielanleitung, inklusive gespiegelter RTL-Oberfläche auf Arabisch.

<details>
<summary><strong>🗺️ Alle 21 Städte auf einen Blick (zum Aufklappen klicken)</strong></summary>

| Stadt | Ring & Kernlinien | Umfang (Linien · Spielbar) | Gewässer & Geografie |
|---|---|---|---|
| **Seoul** | Ringlinie 2 + 12 innere Linien | 13 Linien · 46 Stationen | Han-Fluss · Saetgang |
| **Tokio** | JR Yamanote + Metro, Toei, Yurikamome, Rinkai | 16 Linien · 56 *(152 Halte)* | Sumida-Fluss · Bucht von Tokio · 5 Inseln |
| **Peking** | Doppelring Linie 10 (außen) & 2 (innen) + 10 Linien | 12 Linien · 50 *(133 Halte)* | Tonghui-Fluss · Beihai & Zhongnanhai |
| **Moskau** | Doppelring MZK (außen) & Kolzewaja (innen) + 9 Linien | 11 Linien · 49 *(85 Halte)* | Moskwa & Jausa |
| **Singapur** | Circle Line (2026) + NSL, EWL, NEL, DTL, TEL | 6 Linien · 42 *(100 Halte)* | Singapore/Kallang River · Marina Bay · Sentosa |
| **London** | Circle line + 11 Linien (Central, Elizabeth, DLR u. a.) | 12 Linien · 44 *(97 Halte)* | Themse · Regent's Canal |
| **Berlin** | S-Bahn-Ringbahn + U1–U9, Stadtbahn, S15 (2026) | 14 Linien · 47 *(123 Halte)* | Spree · Landwehr- & Spandauer Kanal |
| **Delhi** | Ring der Pinken Linie (2026) + Gelb, Blau, Rot, Airport Exp. | 7 Linien · 46 *(96 Halte)* | Yamuna |
| **Madrid** | Línea 6 Circular + Linien 1–5, 7, 9, 10 & Ramal | 10 Linien · 42 *(73 Halte)* | Manzanares |
| **New York** | Verknüpfter Ring 7 / G / A·C + Manhattan-Stammstrecken & Fähre | 8 Linien · 44 *(59 Halte)* | East River · Newtown Creek |
| **Mexiko-Stadt** | Verknüpfter Ring Linien 7·6·5·9 + Linien 1, 2, 3, 4, 8, B | 7 Linien · 45 *(81 Halte)* | Chapultepec-Seen |
| **Bangkok** | MRT Blaue Linie (Ring) + BTS Sukhumvit/Silom, ARL & Boot | 6 Linien · 45 *(62 Halte)* | Chao Phraya |
| **Paris** | Verknüpfter Ring Métro 2·6 + Linien 1, 3, 4, 5, 10, 14 | 7 Linien · 46 *(106 Halte)* | Seine · Île de la Cité / Saint-Louis / Cygnes |
| **Riad** | Verknüpfter Ring Blau·Orange·Violett + Rot & Grün | 3 Linien · 42 *(51 Halte)* | — |
| **Kairo** | Ostring (L. 3 + LRT + Monorail) & Nilring + BRT | 4 Linien · 47 *(64 Halte)* | Nil · Inseln Gezira & Roda |
| **Casablanca** | Verknüpfter Ring Casa Tramway T1·T2·T4 + T2, T3, T4 | 4 Linien · 42 *(57 Halte)* | Atlantikküste & Hafen |
| **São Paulo** | Verknüpfter Ring Linhas 4·9·5·1 + Linhas 2, 3, 10 & 17 | 8 Linien · 41 *(52 Halte)* | Rio Pinheiros & Rio Tamanduateí |
| **Sydney** | Verknüpfter Ring M1·T9·T3·T6 + T1, T2, L1 & Fähre F3 | 5 Linien · 48 *(82 Halte)* | Port Jackson · Middle Harbour · Cockatoo Island |
| **Santiago** | Ring L1·L4·L4A·L2 + L2N, L3, L5, L6 | 6 Linien · 42 *(64 Halte)* | Mapocho |
| **Taipeh** | Verknüpfter Ring Y·A·O·G + BL, R, G, BR | 7 Linien · 44 *(67 Halte)* | Tamsui, Xindian & Keelung |
| **Mailand** | Ring der Tramlinien 9 · 10 + Metro M1, M2, M3, M4 | 5 Linien · 42 *(66 Halte)* | Darsena · Naviglio Grande & Naviglio Pavese |

*Jede Stadt umfasst 11–15 Farbzonen und 32 Ereigniskarten; Zahlen in Klammern schließen ausgelassene Zwischenhalte (Punkte) ein.*

</details>

---

## 🏗️ Architektur

Metro Marble folgt einer **hexagonalen Architektur** (siehe [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)):

- `src/core/` – Reine, deterministische TypeScript-Spiel-Engine **ohne UI-/IO-Abhängigkeiten** (Grenzen `PlayerPort` / `PresentationPort`). Läuft identisch im Browser und in Vitest-Simulationen unter Node.js.
- `src/maps/` – Datengetriebene `CityMapSpec`-Stadtdefinitionen (`seoul/`, `tokyo/`, `beijing/`, `moscow/`, `singapore/`, `london/`, `berlin/`, `delhi/`, `madrid/`, `newyork/`, `mexicocity/`, `bangkok/`, `paris/`, `riyadh/`, `cairo/`, `casablanca/`, `saopaulo/`, `sydney/`, `santiago/`, `taipei/`, `milan/` – jeweils `<city>Map.ts` + `<city>I18n.ts`).
- `src/ai/` – `LocalAiAdapter` als Implementierung von `PlayerPort`.
- `src/multiplayer/` – Host- und Gasträume über Ably Realtime & `RemotePlayerAdapter`.
- `src/ui/` – 3D-Szene mit React Three Fiber, 3D-Globus-Lobby, responsives HUD für Smartphone/Tablet/Desktop, Dialoge für Tausch, Charts und Spielanleitung.
- `src/audio/` – Hybride Web-Audio-Engine für Hintergrundmusik und Soundeffekte.

---

## 🚀 Schnellstart

```bash
npm install
npm run dev       # Local dev server on http://localhost:5173
```

Einzelspiel und Zuschauen bei 4 KIs funktionieren sofort, ganz ohne API-Schlüssel.

### Optional: Online-Mehrspieler (Ably)
Um Online-Räume lokal zu erstellen oder ihnen beizutreten, wird eine Datei `.env.local` angelegt (niemals committen):

```env
ABLY_API_KEY=your_ably_api_key_here
```

Browser-Clients authentifizieren sich über `/api/ably-token` (`api/ably-token.ts` auf Vercel, lokal über die Vite-Dev-Middleware), sodass `ABLY_API_KEY` nie in die Client-Bundles gelangt.

---

## 🧪 Prüfbefehle

```bash
npm test          # Vitest unit, waterway, replay, and 10-game self-play invariants
npm run build     # Strict TypeScript check + Vite production build
npm run bridge    # Local HTTP Agent Bridge (:5174) for external agent testing
```

---

## 🗺️ Daten & Quellen

| Daten | Quelle | Lizenz |
|---|---|---|
| Gewässer, Küstenlinien & Stationsknoten | [OpenStreetMap](https://www.openstreetmap.org/copyright) (© OpenStreetMap contributors) · [Wikidata](https://www.wikidata.org/) | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) · CC0 |
| Landmassen des 3D-Globus | [Natural Earth](https://www.naturalearthdata.com/) (`world-atlas`) | Gemeinfrei · ISC |
| Schriften | Noto-Sans-Familie (Google Fonts) | SIL Open Font License |

<details>
<summary>OpenStreetMap- & Wikidata-Quellenangaben nach Stadt</summary>

Flussläufe in Moskau (Moskwa, Jausa), Gewässer in London (Themse, Regent's Canal), Gewässer in Berlin (Spree, Landwehrkanal, Berlin-Spandauer Schifffahrtskanal), Flusslauf in Delhi (Yamuna), Flusslauf in Madrid (Manzanares), Gewässer in New York (East River, Newtown Creek), Seen in Mexiko-Stadt (Lago de Chapultepec, Lago Mayor), Flusslauf in Bangkok (Chao Phraya samt Anlegern des Expressboots), Flusslauf in Paris (Seine mit Île de la Cité, Île Saint-Louis und Île aux Cygnes), Stationslagen in Riad (Linienrelationen der Metro Riad, abgeglichen mit Wikidata), Flusslauf und Stationslagen in Kairo (Nil mit den Inseln Gezira und Roda sowie die Stationsknoten, abgeglichen mit Wikidata), Küste und Straßenbahnhalte in Casablanca (Atlantikküste mit dem Hafen sowie die Haltepositionen aus den Linienrelationen der Casa Tramway), Flussläufe und Stationslagen in São Paulo (Mittellinien von Rio Pinheiros und Rio Tamanduateí sowie die Halteknoten der Linhas 9, 10 und 17; Lagen der Metrô-Stationen abgeglichen mit Wikidata), Hafen und Stationen in Sydney (Port Jackson und Middle Harbour mit Cockatoo Island sowie die Stationspositionen aus den Linienrelationen von Zügen, Metro, Stadtbahn und Fähren), Flusslauf in Santiago (Río Mapocho), Flussläufe in Taipeh (Tamsui, Xindian, Keelung und Dahan), Kanäle und Stationen in Mailand (Darsena, Naviglio Grande und Naviglio Pavese sowie die Stationspositionen aus den Relationen der Straßenbahnlinien 9/10 und der Metro M1–M4), Gewässergeometrie in Singapur (Singapore River und Kallang River, Marina Reservoir, südliche Küstenlinie, Sentosa und Pulau Brani) und die Uferlinie des Hafens von Tokio (Kanäle, Tsukishima bis Wakasu, Zentraler Wellenbrecher; an die Lage der Stationen angepasst) basieren auf Daten von OpenStreetMap. Das Spiel zeigt diese Quellenangabe zudem unter der 2D-Gesamtkarte und in der Spielanleitung, sobald eine dieser Karten verwendet wird.

</details>

*Stationsnamen, Liniennamen und Linienfarben verweisen nur zur Orientierung auf die realen Netze. Metro Marble ist ein unabhängiges Projekt und steht in keiner Verbindung zu einem Verkehrsbetreiber, noch wird es von einem solchen unterstützt; die Betreibernamen der Spielenden sind frei erfunden.*

---

## 💬 Feedback

Einen Fehler, eine holprige Übersetzung oder eine Station gefunden, die nicht zum echten Netz passt? **Problem melden** im Spiel (obere Leiste oder Reiter „Steuerung & Online“ im Handbuch) öffnet ein [GitHub-Issue-Formular](https://github.com/kimhono97/metro-marble/issues/new/choose), in dem Version, Stadt, Sprache und Gerät schon eingetragen sind. Fragen und Ideen sind ebenso willkommen, in jeder Sprache.

---

## 📄 Lizenz

Der Quellcode steht unter der MIT-Lizenz – siehe [LICENSE](./LICENSE). Daten von Dritten behalten ihre eigene Lizenz (siehe Daten & Quellen oben).
