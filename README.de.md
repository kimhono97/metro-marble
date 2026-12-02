# 🚇 Metro Marble

[English](./README.md) | [한국어](./README.ko.md) | [日本語](./README.ja.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Русский](./README.ru.md) | **Deutsch** | [हिन्दी](./README.hi.md) | [Español](./README.es.md) | [ไทย](./README.th.md) | [Français](./README.fr.md) | [العربية](./README.ar.md) | [Português](./README.pt.md)

Ein **3D-U-Bahn-Brettspiel auf realer Stadtgeografie**, entwickelt mit **TypeScript, React, Three.js (React Three Fiber) und Ably Realtime** und als installierbare PWA bereitgestellt.

🌐 **Live-Demo**: https://metro-marble.vercel.app/

---

## ✨ Hauptfunktionen

- **3D-U-Bahn-Spielbretter auf realer Geografie (Seoul · Tokio · Peking · Moskau · Singapur · London · Berlin · Delhi · Madrid · New York · Mexiko-Stadt · Bangkok · Paris · Riad · Kairo · Casablanca · São Paulo · Sydney)**:
  - **Seoul**: Ringlinie 2 + 12 innere Linien (**13 Linien · 46 spielbare Umsteigebahnhöfe · 12 Farbzonen · 32 Karten**) mit Han-Fluss und Saetgang.
  - **Tokio**: JR-Yamanote-Ringlinie + 15 Linien von Tokyo Metro, Toei, Chuo-Sobu, Yurikamome und Rinkai (**16 Linien · 56 spielbare Umsteigebahnhöfe · 152 Halte insgesamt · 15 Farbzonen · 32 Karten**) mit Sumida-Fluss, Bucht von Tokio und 5 aufgeschütteten Inseln (Odaiba, Ariake, Toyosu, Tsukishima, Tennozu Isle).
  - **Peking**: Doppelring aus Linie 10 (außen) und Linie 2 (innen) + 10 Radial- und Querlinien (**12 Linien · 50 spielbare Umsteigebahnhöfe · 133 Halte insgesamt · 14 Farbzonen · 32 Karten**) mit Tonghui-Fluss sowie den Seen Beihai und Zhongnanhai.
  - **Moskau**: Doppelring aus MZK (Linie 14, außen) und Kolzewaja (Linie 5, innen) + 9 Radiallinien (**11 Linien · 49 spielbare Umsteigebahnhöfe · 85 Halte insgesamt · 14 Farbzonen · 32 Karten**) mit Moskwa und Jausa.
  - **Singapur**: Ringlinie Circle Line (2026 geschlossen) mit Zweig nach Dhoby Ghaut + North–South, East–West, North East, Downtown und Thomson–East Coast Line (**6 Linien · 42 spielbare Stationen · 100 Halte insgesamt · 12 Farbzonen · 32 Karten**) mit Singapore River und Kallang River, Marina Bay, der Straße von Singapur, Sentosa und Pulau Brani.
  - **London**: Ringlinie Circle line + Central, Bakerloo, Victoria, Northern (beide Zweige), Piccadilly, Jubilee, Elizabeth, Waterloo & City, District, DLR und Hammersmith & City line (**12 Linien · 44 spielbare Stationen · 97 Halte insgesamt · 12 Farbzonen · 32 Karten**) mit Themse und Regent's Canal.
  - **Berlin**: S-Bahn-Ringbahn + U1–U9, Stadtbahn, Nord-Süd-Tunnel der S1/S2 und S15 (eröffnet 2026) (**14 Linien · 47 spielbare Stationen · 123 Halte insgesamt · 13 Farbzonen · 32 Karten**) mit Spree, Landwehrkanal und Berlin-Spandauer Schifffahrtskanal.
  - **Delhi**: Ring der Pinken Linie (2026 geschlossen) + Gelbe, Blaue (mit Zweig nach Vaishali), Rote, Violette und Grüne Linie (mit Zweig nach Kirti Nagar) sowie Airport Express (**7 Linien · 46 spielbare Stationen · 96 Halte insgesamt · 13 Farbzonen · 32 Karten**) mit der Yamuna.
  - **Madrid**: Ringlinie Línea 6 Circular + Linien 1, 2, 3, 4, 5, 7, 9, 10 und der Ramal Ópera–Príncipe Pío (**10 Linien · 42 spielbare Stationen · 73 Halte insgesamt · 12 Farbzonen · 32 Karten**) mit dem Manzanares.
  - **New York**: Außenring aus den Linien 7, G und A/C (jede in ihrer Linienfarbe gezeichnet) + Stammstrecken Lexington, Broadway, 6th Av, 7th Av, L und J/Z sowie die East-River-Fähre (**8 Linien · 44 spielbare Stationen · 59 Halte insgesamt · 12 Farbzonen · 32 Karten**) mit dem East River und dem Newtown Creek.
  - **Mexiko-Stadt**: Außenring aus den Metro-Linien 7, 6, 5 und 9 (verknüpft in Tacubaya, El Rosario, Instituto del Petróleo und Pantitlán; jede in ihrer Linienfarbe gezeichnet) + Linien 1, 2, 3, 4, 8 und B (**7 Linien · 45 spielbare Stationen · 81 Halte insgesamt · 13 Farbzonen · 32 Karten**) mit den Chapultepec-Seen (Lago de Chapultepec, Lago Mayor).
  - **Bangkok**: Ring der MRT Blauen Linie (der Abschnitt Tha Phra–Bang Wa als eigene Linie) + BTS Sukhumvit- und Silom-Linie, Airport Rail Link und Chao-Phraya-Expressboot (**6 Linien · 45 spielbare Stationen · 62 Halte insgesamt · 13 Farbzonen · 32 Karten**) mit dem Chao Phraya.
  - **Paris**: Ring aus den Métro-Linien 2 und 6 (verknüpft in Charles de Gaulle–Étoile und Nation; jede in ihrer Linienfarbe gezeichnet) + Linien 1, 3, 4, 5, 10 und 14 (**7 Linien · 46 spielbare Stationen · 106 Halte insgesamt · 13 Farbzonen · 32 Karten**) mit der Seine, der Île de la Cité, der Île Saint-Louis und der Île aux Cygnes.
  - **Riad**: Ring aus den Linien Blau, Orange und Violett der Metro Riad (verknüpft in KAFD, Qasr Al Hokm und An Naseem; jede in ihrer Linienfarbe gezeichnet) + Rote und Grüne Linie im Inneren (**3 Linien · 42 spielbare Stationen · 51 Halte insgesamt · 12 Farbzonen · 32 Karten**).
  - **Kairo**: zwei Ringe, verbunden durch die Metro-Linie 3 – der Ostring aus Linie 3 (Stadion Kairo → Heliopolis → Adly Mansour), der Stadtbahn (LRT; → Badr → Kunst- und Kulturstadt in der Neuen Verwaltungshauptstadt) und der Ostnil-Einschienenbahn (→ Neu-Kairo → Nasr City → Stadion Kairo) sowie der Nilring aus den Linien 3, 1 und 2 (beide in den Linienfarben gezeichnet) + Linie 3 zwischen den Ringen (Nasser → Attaba → Abbassia → Stadion Kairo) und die Ringstraßen-BRT quer durch den Ostring (Adly Mansour → One Ninety) (**4 Linien · 47 spielbare Stationen · 64 Halte insgesamt · 13 Farbzonen · 32 Karten**) mit dem Nil und den Inseln Gezira und Roda.
  - **Casablanca**: Ring aus den Straßenbahnlinien T1, T2 und T4 der Casa Tramway (verknüpft in Okba Ibn Nafii / Moulay Rachid, Abdelmoumen / Anoual und Derb Milan / Hay Tissir; jede in ihrer Linienfarbe gezeichnet) + T3, T4 und T2 quer durch das Innere, T3 mit einem Bogen nach Süden durch Sbata (**4 Linien · 42 spielbare Stationen · 57 Halte insgesamt · 12 Farbzonen · 32 Karten**) mit der Atlantikküste und dem Hafen. Jeder Straßenbahn-Umstieg ist ein Paar unterschiedlich benannter Haltestellen, zu einem Feld zusammengefasst.
  - **São Paulo**: Ring aus Linha 4-Amarela, Linha 9-Esmeralda, Linha 5-Lilás und Linha 1-Azul (verknüpft in Luz, Pinheiros, Santo Amaro und Santa Cruz; jede in ihrer Linienfarbe gezeichnet) + Linha 2-Verde, Linha 3-Vermelha, Linha 10-Turquesa und die Einschienenbahn Linha 17-Ouro im Inneren (**8 Linien · 41 spielbare Stationen · 52 Halte insgesamt · 11 Farbzonen · 32 Karten**) mit dem Rio Pinheiros und dem Rio Tamanduateí. Die Stationsnamen sind die Grundnamen des offiziellen Netzplans; Namenszusätze aus Namensrechten sind weggelassen.
  - **Sydney**: Ring aus Metro M1, T9 Northern, T3 Liverpool und T6 Bankstown (verknüpft in Bankstown, Epping, Strathfield und Lidcombe; jede in ihrer Linienfarbe gezeichnet) + T2 Inner West, die Stadtbahn L1 um Pyrmont, T1 North Shore über die Harbour Bridge und die Fähre F3 auf dem Parramatta River (**5 Linien · 48 spielbare Stationen · 82 Halte insgesamt · 13 Farbzonen · 32 Karten**) mit Port Jackson, Middle Harbour und Cockatoo Island. Barangaroo und Wynyard teilen sich ein Feld, an dem T1 und die Fähre auf den Ring treffen.
- **Interaktiver 3D-Städteglobus**: Kartenauswahl auf einem 3D-Globus aus Natural-Earth-110m-Daten mit automatischer Auswahl der nächstgelegenen Stadt per GPS und Roadmap für weitere Städte (Taipeh und weitere folgen).
- **Umfangreiche Regel-Presets & eigene Optionen**:
  - Presets: **Klassisch**, **Schnell** und **Hyper**
  - Anpassbare Regeln: Ringrichtung (`Uhrzeigersinn` / `Gegenläufig`), Umstiegsmodus (`Pflicht` / `Wahl` / `Zufall`), Marktschwankung (`0%` / `±20%` / `±40%`), Startkapital, Bauregel (`Nur Monopol` / `Freier Bau`) & Baulimit pro Zug, Abrechnungsintervall, **Feindliche Übernahme** und **1:1-Stationstausch-Verhandlungen**.
- **Lokales Hot-Seat-Spiel für 1–4 Personen, regelbewusste KI (4 Stufen) & Zuschauen bei 4 KIs**: Mensch oder KI für alle 4 Plätze umschaltbar, um reihum an einem Gerät zu spielen; KI-Gegner der Stufen `Anfänger` / `Leicht` / `Normal` / `Schwer` herausfordern oder einer Partie mit 4 KIs zuschauen.
- **Online-Mehrspieler & Unterstützung externer LLM-Agenten**: Räume mit 6-stelligem Code über Ably Realtime erstellen (Menschen, lokale KIs und externe LLM-Agenten gemeinsam, siehe [public/agent-help.md](./public/agent-help.md)).
- **Tagesaufgabe**: Eine gemeinsame Partie pro UTC-Tag – wechselnde Stadt, Regeln auf Basis von „Schnell“, fester Seed und feste KI-Besetzung – mit Bestwert auf dem Gerät, Serie und kopierbarem Ergebnis samt Link, damit Freunde dieselbe Partie spielen können.
- **Deterministische 3D-Replays (`metro-marble-replay/v1`)**: Replays mit Seed-basiertem PRNG, variabler Wiedergabegeschwindigkeit (`0.5×`–`4×`), Zeitleiste, Export/Teilen sowie Gesamtwert- und OHLC-Kerzencharts in Tabs.
- **i18n in 13 Sprachen**: Vollständige Unterstützung für **English, 한국어, 日本語, 简体中文, 繁體中文, Русский, Deutsch, हिन्दी, Español, ไทย, Français, العربية, Português** – Benutzeroberfläche, 3D-Stationsbeschriftungen, Karten, stadtbezogene Betreibernamen und Spielanleitung; auf Arabisch ist die Oberfläche gespiegelt und läuft von rechts nach links.
- **Hybride Web-Audio-Engine**: Stadtmusik in drei Akten (traditionell → modern → Finale), die dem Spielverlauf folgt, oder wahlweise ein festes traditionelles oder modernes Stück; eigene Aufnahmen echter Instrumente lassen sich einbinden, prozedurale Soundeffekte für Lobby und Spiel klingen ohne Verzögerung.

---

## 🏗️ Architektur

Metro Marble folgt einer **hexagonalen Architektur** (siehe [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)):

- `src/core/` – Reine, deterministische TypeScript-Spiel-Engine **ohne UI-/IO-Abhängigkeiten** (Grenzen `PlayerPort` / `PresentationPort`). Läuft identisch im Browser und in Vitest-Simulationen unter Node.js.
- `src/maps/` – Datengetriebene `CityMapSpec`-Stadtdefinitionen (`seoul/`, `tokyo/`, `beijing/`, `moscow/`, `singapore/`, `london/`, `berlin/`, `delhi/`, `madrid/`, `newyork/`, `mexicocity/`, `bangkok/`, `paris/`, `riyadh/`, `cairo/`, `casablanca/`, `saopaulo/`, `sydney/` – jeweils `<city>Map.ts` + `<city>I18n.ts`).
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

- **Flussläufe in Moskau** (Moskwa, Jausa), **Gewässer in London** (Themse, Regent's Canal), **Gewässer in Berlin** (Spree, Landwehrkanal, Berlin-Spandauer Schifffahrtskanal), **Flusslauf in Delhi** (Yamuna), **Flusslauf in Madrid** (Manzanares), **Gewässer in New York** (East River, Newtown Creek), **Seen in Mexiko-Stadt** (Lago de Chapultepec, Lago Mayor), **Flusslauf in Bangkok** (Chao Phraya samt Anlegern des Expressboots), **Flusslauf in Paris** (Seine mit Île de la Cité, Île Saint-Louis und Île aux Cygnes), **Stationslagen in Riad** (Linienrelationen der Metro Riad, abgeglichen mit [Wikidata](https://www.wikidata.org/), CC0), **Flusslauf und Stationslagen in Kairo** (Nil mit den Inseln Gezira und Roda sowie die Stationsknoten, abgeglichen mit Wikidata), **Küste und Straßenbahnhalte in Casablanca** (Atlantikküste mit dem Hafen sowie die Haltepositionen aus den Linienrelationen der Casa Tramway), **Flussläufe und Stationslagen in São Paulo** (Mittellinien von Rio Pinheiros und Rio Tamanduateí sowie die Halteknoten der Linhas 9, 10 und 17; Lagen der Metrô-Stationen abgeglichen mit Wikidata, CC0), **Hafen und Stationen in Sydney** (Port Jackson und Middle Harbour mit Cockatoo Island sowie die Stationspositionen aus den Linienrelationen von Zügen, Metro, Stadtbahn und Fähren), **Gewässergeometrie in Singapur** (Singapore River und Kallang River, Marina Reservoir, südliche Küstenlinie, Sentosa und Pulau Brani) und die **Uferlinie des Hafens von Tokio** (Kanäle, Tsukishima bis Wakasu, Zentraler Wellenbrecher; an die Lage der Stationen angepasst) basieren auf Daten von [OpenStreetMap](https://www.openstreetmap.org/copyright) – © OpenStreetMap contributors, verfügbar unter der [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Das Spiel zeigt diese Quellenangabe unter der Gesamtkarte und in der Spielanleitung, sobald eine dieser Karten verwendet wird.
- **Landmassen des Globus** stammen von [Natural Earth](https://www.naturalearthdata.com/) (gemeinfrei) über das Paket `world-atlas` (ISC).
- **Schriften**: Noto-Sans-Familie (SIL Open Font License), geladen über Google Fonts.
- Stationsnamen, Liniennamen und Linienfarben verweisen nur zur Orientierung auf die realen Netze. Metro Marble ist ein unabhängiges Projekt und steht in keiner Verbindung zu einem Verkehrsbetreiber, noch wird es von einem solchen unterstützt; die Betreibernamen der Spielenden sind frei erfunden.

---

## 💬 Feedback

Einen Fehler, eine holprige Übersetzung oder eine Station gefunden, die nicht zum echten Netz passt? **Problem melden** im Spiel (obere Leiste oder Reiter „Steuerung & Online“ im Handbuch) öffnet ein [GitHub-Issue-Formular](https://github.com/kimhono97/metro-marble/issues/new/choose), in dem Version, Stadt, Sprache und Gerät schon eingetragen sind. Fragen und Ideen sind ebenso willkommen, in jeder Sprache.

---

## 📄 Lizenz

Der Quellcode steht unter der MIT-Lizenz – siehe [LICENSE](./LICENSE). Daten von Dritten behalten ihre eigene Lizenz (siehe Daten & Quellen oben).
