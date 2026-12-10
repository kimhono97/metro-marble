# 🚇 Metro Marble

[English](./README.md) | [한국어](./README.ko.md) | [日本語](./README.ja.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Русский](./README.ru.md) | [Deutsch](./README.de.md) | [हिन्दी](./README.hi.md) | [Español](./README.es.md) | [ไทย](./README.th.md) | [Français](./README.fr.md) | [العربية](./README.ar.md) | [Português](./README.pt.md) | **Italiano**

Un **gioco da tavolo 3D sulla metropolitana ambientato su geografia reale**, gratuito e senza scopo di lucro, da giocare direttamente nel browser: lancia i dadi, percorri anelli e linee di interscambio reali in **21 città di 6 continenti**, compra stazioni e fai crescere la tua rete, senza installazioni, senza login e senza pubblicità.

Realizzato con **TypeScript, React, Three.js (React Three Fiber) e Ably Realtime** e distribuito come PWA installabile.

- 🌐 **Gioca ora**: https://metro-marble.vercel.app/
- 🎬 **Trailer (28 s)**: [English](https://github.com/user-attachments/assets/ee486033-1c1d-46ea-993f-5eb2a49b32f5) · [한국어](https://github.com/user-attachments/assets/0fca0ecc-a00b-4d92-879f-a9bb740d3d5f) · [日本語](https://github.com/user-attachments/assets/23403cc0-cf7f-4e14-a1f8-2b9bc82ec134) ([release v0.14.2](https://github.com/kimhono97/metro-marble/releases/tag/v0.14.2))

https://github.com/user-attachments/assets/ee486033-1c1d-46ea-993f-5eb2a49b32f5

---

## ✨ Funzionalità principali

- **21 tabelloni 3D della metropolitana su geografia reale in 6 continenti**: coordinate reali, linee circolari, diramazioni, nodi di interscambio, corsi d'acqua e isole, attrazioni 3D in miniatura e illuminazione dinamica in tre atti **Giorno → Tramonto → Notte**.
- **Globo 3D interattivo delle città**: selettore delle mappe su un globo 3D Natural Earth 110m, con scelta della città predefinita in base a fuso orario e lingua (senza chiedere alcun permesso) e una roadmap multi-città (Kuala Lumpur e altre in arrivo).
- **Musica in tre atti e segnali di arrivo per ogni città**: motore Web Audio ibrido con colonne sonore in tre atti dedicate a ogni città (tradizione → modernità → finale), segnali acustici di arrivo in stazione, supporto drop-in per registrazioni di strumenti reali ed effetti sonori procedurali a latenza zero.
- **Preset di regole e opzioni personalizzabili**: preset **Classica**, **Veloce** e **Iper**, più senso di marcia sull'anello (`CW` / `CCW`), modalità di interscambio (`Forced` / `Choice` / `Random`), volatilità dinamica del mercato (`0%` / `±20%` / `±40%`), contanti iniziali, regola di costruzione (`Monopoly` / `Free`) con limite di costruzioni per turno, intervallo dell'incasso, **Acquisizione ostile** e **scambio di stazioni 1:1 con trattativa**.
- **Hot-seat locale da 1 a 4 giocatori, multigiocatore online e agenti LLM esterni**: combina giocatori umani, IA locali su 4 livelli che tengono conto delle opzioni (`Novice` / `Easy` / `Normal` / `Hard`, oltre alla modalità spettatore con 4 IA), stanze online Ably Realtime con codice di 6 caratteri e agenti LLM esterni tramite [public/agent-help.md](./public/agent-help.md).
- **Sfida del giorno**: una partita condivisa per ogni giorno UTC, con una città che cambia ogni giorno, regole basate sulla modalità Veloce e seed e formazione di IA fissi, più record sul dispositivo, serie di giorni consecutivi e link di condivisione da copiare.
- **Replay 3D deterministici (`metro-marble-replay/v1`)**: replay basati su PRNG con seed, velocità da `0.5×` a `4×`, barra di avanzamento, salto ai turni salienti, esportazione/condivisione e grafici a schede del patrimonio netto e a candele OHLC.
- **i18n in 14 lingue**: supporto completo per **English, 한국어, 日本語, 简体中文, 繁體中文, Русский, Deutsch, हिन्दी, Español, ไทย, Français, العربية, Português, Italiano** nell'interfaccia, nelle etichette 3D delle stazioni, nelle carte, nei nomi degli operatori ispirati a ogni città e nel manuale di gioco, con interfaccia speculare da destra a sinistra in arabo.

<details>
<summary><strong>🗺️ Le 21 città in breve (clicca per espandere)</strong></summary>

| Città | Anello e linee principali | Dimensioni (linee · stazioni giocabili) | Corsi d'acqua e geografia |
|---|---|---|---|
| **Seul** | Linea 2 circolare + 12 linee interne | 13 linee · 46 stazioni | Fiume Han · Saetgang |
| **Tokyo** | JR Yamanote + Metro, Toei, Yurikamome, Rinkai | 16 linee · 56 *(152 fermate)* | Fiume Sumida · Baia di Tokyo · 5 isole |
| **Pechino** | Doppio anello linee 10 (esterno) e 2 (interno) + 10 linee | 12 linee · 50 *(133 fermate)* | Fiume Tonghui · Beihai e Zhongnanhai |
| **Mosca** | Doppio anello MCC (esterno) e Koltsevaya (interno) + 9 linee | 11 linee · 49 *(85 fermate)* | Fiumi Moscova e Jauza |
| **Singapore** | Circle Line (2026) + NSL, EWL, NEL, DTL, TEL | 6 linee · 42 *(100 fermate)* | Fiumi Singapore e Kallang · Marina Bay · Sentosa |
| **Londra** | Circle Line + 11 linee (Central, Elizabeth, DLR, ecc.) | 12 linee · 44 *(97 fermate)* | Tamigi · Regent's Canal |
| **Berlino** | Ringbahn della S-Bahn + U1–U9, Stadtbahn, S15 (2026) | 14 linee · 47 *(123 fermate)* | Sprea · Landwehrkanal e canale di Spandau |
| **Delhi** | Anello della Pink Line (2026) + Yellow, Blue, Red, Airport Exp. | 7 linee · 46 *(96 fermate)* | Fiume Yamuna |
| **Madrid** | Línea 6 Circular + linee 1–5, 7, 9, 10 e Ramal | 10 linee · 42 *(73 fermate)* | Fiume Manzanares |
| **New York** | Anello composto 7 / G / A·C + dorsali di Manhattan e traghetto | 8 linee · 44 *(59 fermate)* | East River · Newtown Creek |
| **Città del Messico** | Anello composto dalle linee 7·6·5·9 + linee 1, 2, 3, 4, 8, B | 7 linee · 45 *(81 fermate)* | Laghi di Chapultepec |
| **Bangkok** | Anello MRT Blue + BTS Sukhumvit/Silom, ARL e battello | 6 linee · 45 *(62 fermate)* | Fiume Chao Phraya |
| **Parigi** | Anello composto Métro 2·6 + linee 1, 3, 4, 5, 10, 14 | 7 linee · 46 *(106 fermate)* | Senna · Île de la Cité / Saint-Louis / Cygnes |
| **Riad** | Anello composto Blue·Orange·Purple + Red e Green | 3 linee · 42 *(51 fermate)* | — |
| **Il Cairo** | Anello est (Linea 3 + LRT + Monorotaia) e anello del Nilo + BRT | 4 linee · 47 *(64 fermate)* | Nilo · isole di Gezira e Roda |
| **Casablanca** | Anello composto Casa Tramway T1·T2·T4 + T2, T3, T4 | 4 linee · 42 *(57 fermate)* | Costa atlantica e porto |
| **San Paolo** | Anello composto linee 4·9·5·1 + linee 2, 3, 10 e 17 | 8 linee · 41 *(52 fermate)* | Fiumi Pinheiros e Tamanduateí |
| **Sydney** | Anello composto M1·T9·T3·T6 + T1, T2, L1 e traghetto F3 | 5 linee · 48 *(82 fermate)* | Port Jackson · Middle Harbour · Cockatoo Island |
| **Santiago** | Anello composto L1·L4·L4A·L2 + L2N, L3, L5, L6 | 6 linee · 42 *(64 fermate)* | Fiume Mapocho |
| **Taipei** | Anello composto Circolare · Aeroporto · Arancione · Verde (Y·A·O·G) + BL, R, G, BR | 7 linee · 44 *(67 fermate)* | Fiumi Tamsui, Xindian e Keelung |
| **Milano** | Anello dei tram 9 · 10 + Metro M1, M2, M3 e M4 | 5 linee · 42 *(66 fermate)* | Darsena · Naviglio Grande e Naviglio Pavese |

*Ogni città comprende da 11 a 15 zone di colore e 32 carte evento; i numeri tra parentesi includono le fermate intermedie omesse (punti).*

</details>

---

## 🏗️ Architettura

Metro Marble segue un'**architettura esagonale** (vedi [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)):

- `src/core/` — Motore di gioco in TypeScript puro e deterministico, **senza alcuna dipendenza da UI/IO** (confini `PlayerPort` / `PresentationPort`). Funziona in modo identico nel browser e nelle simulazioni Vitest su Node.js.
- `src/maps/` — Definizioni delle città `CityMapSpec` guidate dai dati (`seoul/`, `tokyo/`, `beijing/`, `moscow/`, `singapore/`, `london/`, `berlin/`, `delhi/`, `madrid/`, `newyork/`, `mexicocity/`, `bangkok/`, `paris/`, `riyadh/`, `cairo/`, `casablanca/`, `saopaulo/`, `sydney/`, `santiago/`, `taipei/`, `milan/` — ciascuna con `<city>Map.ts` + `<city>I18n.ts`).
- `src/ai/` — `LocalAiAdapter`, che implementa `PlayerPort`.
- `src/multiplayer/` — Stanze host/ospite su Ably Realtime e `RemotePlayerAdapter`.
- `src/ui/` — Scena 3D in React Three Fiber, lobby con globo 3D, HUD responsive per smartphone/tablet/desktop e finestre di scambio, grafici e manuale.
- `src/audio/` — Motore ibrido Web Audio per musica di sottofondo ed effetti sonori.

---

## 🚀 Avvio rapido

```bash
npm install
npm run dev       # Local dev server on http://localhost:5173
```

La partita singola e la modalità spettatore con 4 IA funzionano subito, senza alcuna chiave API.

### Facoltativo: multigiocatore online (Ably)
Per creare stanze online o entrarvi in locale, crea un file `.env.local` (non farne mai il commit):

```env
ABLY_API_KEY=your_ably_api_key_here
```

I client nel browser si autenticano tramite `/api/ably-token` (`api/ably-token.ts` su Vercel, middleware di sviluppo di Vite in locale), così `ABLY_API_KEY` non finisce mai nei bundle del client.

---

## 🧪 Comandi di verifica

```bash
npm test          # Vitest unit, waterway, replay, and 10-game self-play invariants
npm run build     # Strict TypeScript check + Vite production build
npm run bridge    # Local HTTP Agent Bridge (:5174) for external agent testing
```

---

## 🗺️ Dati e crediti

| Dati | Fonte | Licenza |
|---|---|---|
| Corsi d'acqua, coste e nodi delle stazioni | [OpenStreetMap](https://www.openstreetmap.org/copyright) (© OpenStreetMap contributors) · [Wikidata](https://www.wikidata.org/) | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) · CC0 |
| Terre emerse del globo 3D | [Natural Earth](https://www.naturalearthdata.com/) (`world-atlas`) | Pubblico dominio · ISC |
| Caratteri | Famiglia Noto Sans (Google Fonts) | SIL Open Font License |

<details>
<summary>Dettagli di attribuzione OpenStreetMap e Wikidata per città</summary>

Il tracciato dei fiumi di Mosca (Moscova, Jauza), i corsi d'acqua di Londra (Tamigi, Regent's Canal), i corsi d'acqua di Berlino (Sprea, Landwehrkanal, canale navigabile Berlino-Spandau), il tracciato del fiume di Delhi (Yamuna), il tracciato del fiume di Madrid (Manzanares), le acque di New York (East River, Newtown Creek), i laghi di Città del Messico (Lago de Chapultepec, Lago Mayor), il tracciato del fiume di Bangkok (Chao Phraya, con i pontili dell'Express Boat), il fiume di Parigi (Senna, Île de la Cité, Île Saint-Louis, Île aux Cygnes), le posizioni delle stazioni di Riad (relazioni delle linee della metropolitana di Riad, verificate con Wikidata), il fiume e le posizioni delle stazioni del Cairo (Nilo, isole di Gezira e Roda, verificate con Wikidata), la costa e le fermate del tram di Casablanca (costa atlantica, porto, relazioni del Casa Tramway), i fiumi e le posizioni delle stazioni di San Paolo (Rio Pinheiros, Rio Tamanduateí, nodi delle Linhas 9/10/17, posizioni del Metrô verificate con Wikidata), il porto e le posizioni delle stazioni di Sydney (Port Jackson, Middle Harbour, Cockatoo Island, relazioni di treno, metropolitana, metrotranvia e traghetti), il fiume di Santiago (Mapocho), i fiumi di Taipei (Tamsui, Xindian, Keelung, Dahan), i canali e le posizioni delle stazioni di Milano (Darsena, Naviglio Grande, Naviglio Pavese, relazioni dei tram 9/10 e della metropolitana M1–M4), la geometria delle acque di Singapore (fiumi Singapore e Kallang, Marina Reservoir, Sentosa, Pulau Brani) e la linea di costa del porto di Tokyo (canali, da Tsukishima a Wakasu, Central Breakwater) derivano da dati OpenStreetMap. Il gioco mostra questo credito anche sotto la mappa 2D completa e nel manuale ogni volta che si usa una di queste mappe.

</details>

*I nomi delle stazioni, i nomi e i colori delle linee si riferiscono alle reti reali solo a scopo di orientamento. Metro Marble è un progetto indipendente, non affiliato né approvato da alcun gestore di trasporto pubblico; i nomi degli operatori dei giocatori sono di fantasia.*

---

## 💬 Feedback

Hai trovato un bug, una traduzione sbagliata o una stazione che non corrisponde alla rete reale? Usa **Segnala un problema** nel gioco (barra superiore oppure scheda Comandi e online del manuale) per aprire un [modulo di issue su GitHub](https://github.com/kimhono97/metro-marble/issues/new/choose) con versione, città, lingua e dispositivo già compilati. Domande e idee sono benvenute, in qualsiasi lingua.

---

## 📄 Licenza

Il codice sorgente è rilasciato con licenza MIT: vedi [LICENSE](./LICENSE). I dati di terze parti mantengono la propria licenza (vedi Dati e crediti più sopra).
