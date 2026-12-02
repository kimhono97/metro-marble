# 🚇 Metro Marble

[English](./README.md) | [한국어](./README.ko.md) | [日本語](./README.ja.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Русский](./README.ru.md) | [Deutsch](./README.de.md) | [हिन्दी](./README.hi.md) | **Español** | [ไทย](./README.th.md) | [Français](./README.fr.md) | [العربية](./README.ar.md) | [Português](./README.pt.md)

Un **juego de mesa 3D de metro sobre la geografía real de grandes ciudades**, construido con **TypeScript, React, Three.js (React Three Fiber) y Ably Realtime**, y publicado como PWA instalable.

🌐 **Demo en vivo**: https://metro-marble.vercel.app/

---

## ✨ Características principales

- **Tableros 3D de metro con geografía real (Seúl · Tokio · Pekín · Moscú · Singapur · Londres · Berlín · Delhi · Madrid · Nueva York · Ciudad de México · Bangkok · París · Riad · El Cairo · Casablanca · São Paulo · Sídney)**:
  - **Seúl**: Línea 2 circular + 12 líneas interiores (**13 líneas · 46 estaciones de transbordo jugables · 12 zonas de color · 32 cartas**) con el río Han y el arroyo Saetgang.
  - **Tokio**: Línea circular JR Yamanote + 15 líneas de Metro, Toei, Chuo-Sobu, Yurikamome y Rinkai (**16 líneas · 56 estaciones de transbordo jugables · 152 paradas en total · 15 zonas de color · 32 cartas**) con el río Sumida, la bahía de Tokio y 5 islas ganadas al mar (Odaiba, Ariake, Toyosu, Tsukishima y Tennozu Isle).
  - **Pekín**: Doble anillo con la Línea 10 (exterior) y la Línea 2 (interior) + 10 líneas radiales y transversales (**12 líneas · 50 estaciones de transbordo jugables · 133 paradas en total · 14 zonas de color · 32 cartas**) con el río Tonghui y los lagos Beihai y Zhongnanhai.
  - **Moscú**: Doble anillo con el MCC (Línea 14, exterior) y Koltsevaya (Línea 5, interior) + 9 líneas radiales (**11 líneas · 49 estaciones de transbordo jugables · 85 paradas en total · 14 zonas de color · 32 cartas**) con los ríos Moscova y Yauza.
  - **Singapur**: Línea Circle circular (cerrada en 2026) con su ramal de Dhoby Ghaut + líneas Norte-Sur, Este-Oeste, Noreste, Downtown y Thomson–Costa Este (**6 líneas · 42 estaciones jugables · 100 paradas en total · 12 zonas de color · 32 cartas**) con los ríos Singapur y Kallang, Marina Bay, el estrecho de Singapur, Sentosa y Pulau Brani.
  - **Londres**: Línea Circle circular + líneas Central, Bakerloo, Victoria, Northern (ambos ramales), Piccadilly, Jubilee, Elizabeth, Waterloo & City, District, DLR y Hammersmith & City (**12 líneas · 44 estaciones jugables · 97 paradas en total · 12 zonas de color · 32 cartas**) con el río Támesis y Regent's Canal.
  - **Berlín**: Anillo S-Bahn Ringbahn + U1–U9, Stadtbahn, túnel norte-sur S1/S2 y S15 (inaugurada en 2026) (**14 líneas · 47 estaciones jugables · 123 paradas en total · 13 zonas de color · 32 cartas**) con el río Spree, el Landwehrkanal y el canal de navegación Berlín-Spandau.
  - **Delhi**: Anillo de la Línea Rosa (cerrado en 2026) + líneas Amarilla, Azul (con ramal Vaishali), Roja, Violeta y Verde (con ramal Kirti Nagar) y Expreso Aeropuerto (**7 líneas · 46 estaciones jugables · 96 paradas en total · 13 zonas de color · 32 cartas**) con el río Yamuna.
  - **Madrid**: Línea 6 Circular + Líneas 1, 2, 3, 4, 5, 7, 9, 10 y Ramal Ópera–Príncipe Pío (**10 líneas · 42 estaciones jugables · 73 paradas en total · 12 zonas de color · 32 cartas**) con el río Manzanares.
  - **Nueva York**: anillo exterior formado por las líneas 7, G y A/C (cada una con su propio color) + troncales Lexington, Broadway, 6th Av, 7th Av, L y J/Z y el ferry del East River (**8 líneas · 44 estaciones jugables · 59 paradas en total · 12 zonas de color · 32 cartas**) con el East River y Newtown Creek.
  - **Ciudad de México**: anillo exterior formado por las Líneas 7, 6, 5 y 9 del Metro (unidas en Tacubaya, El Rosario, Instituto del Petróleo y Pantitlán; cada una con su propio color) + Líneas 1, 2, 3, 4, 8 y B (**7 líneas · 45 estaciones jugables · 81 paradas en total · 13 zonas de color · 32 cartas**) con los lagos de Chapultepec (Lago de Chapultepec, Lago Mayor).
  - **Bangkok**: anillo de la Línea Azul del MRT (con su tramo Tha Phra–Bang Wa como línea aparte) + líneas Sukhumvit y Silom del BTS, el Airport Rail Link y el Barco Exprés del Chao Phraya (**6 líneas · 45 estaciones jugables · 62 paradas en total · 13 zonas de color · 32 cartas**) con el río Chao Phraya.
  - **París**: anillo formado por las Líneas 2 y 6 del Metro (unidas en Charles de Gaulle–Étoile y Nation; cada una con su propio color) + Líneas 1, 3, 4, 5, 10 y 14 (**7 líneas · 46 estaciones jugables · 106 paradas en total · 13 zonas de color · 32 cartas**) con el Sena y la Île de la Cité, la Île Saint-Louis y la Île aux Cygnes.
  - **Riad**: anillo formado por las Líneas Azul, Naranja y Morada del Metro de Riad (unidas en KAFD, Qasr Al Hokm y An Naseem; cada una con su propio color) + Líneas Roja y Verde en su interior (**3 líneas · 42 estaciones jugables · 51 paradas en total · 12 zonas de color · 32 cartas**).
  - **El Cairo**: dos anillos unidos por la Línea 3 del Metro — el Anillo Este, formado por la Línea 3 (Estadio de El Cairo → Heliópolis → Adly Mansour), el LRT (→ Badr → Ciudad de las Artes y la Cultura en la Nueva Capital Administrativa) y el Monorraíl del Este del Nilo (→ Nuevo Cairo → Nasr City → Estadio de El Cairo), y el Anillo del Nilo, formado por las Líneas 3, 1 y 2 (ambos con el color de cada línea) + la Línea 3 entre los dos anillos (Nasser → Attaba → Abbassia → Estadio de El Cairo) y el BRT de la Circunvalación, que cruza el Anillo Este (Adly Mansour → One Ninety) (**4 líneas · 47 estaciones jugables · 64 paradas en total · 13 zonas de color · 32 cartas**) con el Nilo y las islas de Gezira y Roda.
  - **Casablanca**: anillo formado por las líneas T1, T2 y T4 del Tranvía de Casablanca (unidas en Okba Ibn Nafii / Moulay Rachid, Abdelmoumen / Anoual y Derb Milan / Hay Tissir; cada una con su propio color) + T3, T4 y T2 cruzando su interior, con la T3 curvándose al sur por Sbata (**4 líneas · 42 estaciones jugables · 57 paradas en total · 12 zonas de color · 32 cartas**) con la costa atlántica y el puerto. Cada correspondencia de tranvía es un par de paradas con nombres distintos, unidas en una sola casilla.
  - **São Paulo**: anillo formado por la Linha 4-Amarela, la Linha 9-Esmeralda, la Linha 5-Lilás y la Linha 1-Azul (unidas en Luz, Pinheiros, Santo Amaro y Santa Cruz; cada una con su propio color) + la Linha 2-Verde, la Linha 3-Vermelha, la Linha 10-Turquesa y el monorraíl de la Linha 17-Ouro en su interior (**8 líneas · 41 estaciones jugables · 52 paradas en total · 11 zonas de color · 32 cartas**) con el río Pinheiros y el río Tamanduateí. Los nombres de las estaciones son los nombres base del plano oficial; se omiten los subtítulos de derechos de denominación.
  - **Sídney**: anillo formado por Metro M1, T9 Northern, T3 Liverpool y T6 Bankstown (unidas en Bankstown, Epping, Strathfield y Lidcombe; cada una con su propio color) + T2 Inner West, el tren ligero L1 alrededor de Pyrmont, T1 North Shore sobre el Harbour Bridge y el ferry F3 del río Parramatta (**5 líneas · 48 estaciones jugables · 82 paradas en total · 13 zonas de color · 32 cartas**) con Port Jackson, Middle Harbour y Cockatoo Island. Barangaroo y Wynyard comparten una casilla, donde la T1 y el ferry se unen al anillo.
- **Globo terráqueo 3D interactivo**: Selector de mapas 3D basado en Natural Earth 110m con selección automática de la ciudad más cercana por GPS y hoja de ruta de próximas ciudades (Taipéi y más próximamente).
- **Preajustes de reglas y opciones personalizadas**:
  - Preajustes: **Clásico**, **Rápido** e **Híper**
  - Reglas configurables: sentido del anillo (`Horario` / `Antihorario`), modo de transbordo (`Obligatorio` / `Elección` / `Aleatorio`), volatilidad del mercado (`0%` / `±20%` / `±40%`), efectivo inicial, regla de construcción (`Solo monopolio` / `Construcción libre`) y límite por turno, intervalo de liquidación, **adquisición hostil** y **negociación de intercambio de estaciones 1:1**.
- **Multijugador local 1–4J (hot-seat), IA adaptable a reglas (4 niveles) y modo espectador 4-IA**: Cambia libremente entre humano e IA en los 4 asientos para jugar por turnos en un mismo dispositivo, desafía a las IA `Novato` / `Fácil` / `Normal` / `Difícil` o observa partidas de 4 IA.
- **Multijugador en línea y soporte para agentes LLM externos**: Crea salas con códigos de 6 caracteres sobre Ably Realtime combinando jugadores humanos, IA locales y agentes LLM externos mediante [public/agent-help.md](./public/agent-help.md).
- **Desafío diario**: Una partida compartida cada día UTC — ciudad rotativa, reglas basadas en Rápido, semilla y alineación de IA fijas — con récord en el dispositivo, racha y resultado copiable con enlace para que tus amigos jueguen la misma partida.
- **Repeticiones 3D deterministas (`metro-marble-replay/v1`)**: Repeticiones basadas en PRNG con semilla, velocidad ajustable (`0.5×`–`4×`), barra de progreso, exportación/compartición y gráficos en pestañas de valor neto y velas OHLC.
- **Internacionalización en 13 idiomas**: Soporte completo para **English, 한국어, 日本語, 简体中文, 繁體中文, Русский, Deutsch, हिन्दी, Español, ไทย, Français, العربية y Português** en la interfaz, etiquetas 3D de estaciones, cartas, nombres de operadores por ciudad y manual integrado, con la interfaz en árabe reflejada de derecha a izquierda.
- **Motor híbrido Web Audio**: Bandas sonoras urbanas en tres actos (tradicional → moderna → final) que siguen el ritmo de la partida, o una pieza tradicional o moderna fija a elección, con soporte para archivos de instrumentos reales y efectos de sonido procedimentales sin latencia.

---

## 🏗️ Arquitectura

Metro Marble sigue una **arquitectura hexagonal** (consulta [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)):

- `src/core/` — Motor de juego determinista en TypeScript puro **sin dependencias de UI ni E/S** (puertos `PlayerPort` / `PresentationPort`). Se ejecuta de forma idéntica en el navegador y en simulaciones Vitest de Node.js.
- `src/maps/` — Definiciones de ciudades basadas en datos `CityMapSpec` (`seoul/`, `tokyo/`, `beijing/`, `moscow/`, `singapore/`, `london/`, `berlin/`, `delhi/`, `madrid/`, `newyork/`, `mexicocity/`, `bangkok/`, `paris/`, `riyadh/`, `cairo/`, `casablanca/`, `saopaulo/`, `sydney/` — cada una con `<city>Map.ts` + `<city>I18n.ts`).
- `src/ai/` — `LocalAiAdapter`, implementación de `PlayerPort`.
- `src/multiplayer/` — Salas host/invitado en Ably Realtime y `RemotePlayerAdapter`.
- `src/ui/` — Escena 3D con React Three Fiber, sala de espera con globo 3D, HUD adaptable para móvil/tableta/escritorio y modales de intercambio, gráficos y manual.
- `src/audio/` — Motor híbrido Web Audio para música de fondo y efectos.

---

## 🚀 Inicio rápido

```bash
npm install
npm run dev       # Servidor local en http://localhost:5173
```

El modo individual y el modo espectador 4-IA funcionan de inmediato sin claves de API.

### Opcional: Multijugador en línea (Ably)
Para crear o unirte a salas en línea en local, crea un archivo `.env.local` (nunca lo subas a Git):

```env
ABLY_API_KEY=your_ably_api_key_here
```

Los clientes del navegador se autentican mediante `/api/ably-token` (`api/ably-token.ts` en Vercel, middleware de desarrollo de Vite en local) para que `ABLY_API_KEY` nunca llegue a los paquetes del cliente.

---

## 🧪 Comandos de verificación

```bash
npm test          # Pruebas unitarias Vitest, ríos, repeticiones e invariantes de 10 partidas
npm run build     # Comprobación estricta de TypeScript + compilación de producción Vite
npm run bridge    # Puente HTTP local para agentes (:5174)
```

---

## 🗺️ Datos y créditos

- Los **cauces fluviales de Moscú** (Moscova, Yauza), **vías fluviales de Londres** (Támesis, Regent's Canal), **vías fluviales de Berlín** (Spree, Landwehrkanal, canal de navegación Berlín-Spandau), el **cauce de Delhi** (Yamuna), el **cauce de Madrid** (río Manzanares), los **cauces de Nueva York** (East River, Newtown Creek), los **lagos de Ciudad de México** (Lago de Chapultepec, Lago Mayor), el **cauce de Bangkok** (río Chao Phraya y muelles del barco exprés), el **cauce de París** (el Sena, con la Île de la Cité, la Île Saint-Louis y la Île aux Cygnes), la **ubicación de las estaciones de Riad** (relaciones de las líneas del Metro de Riad, cotejadas con [Wikidata](https://www.wikidata.org/), CC0), el **cauce y la ubicación de las estaciones de El Cairo** (el Nilo con las islas de Gezira y Roda, y los nodos de las estaciones, cotejados con Wikidata), la **costa y las paradas de tranvía de Casablanca** (la costa atlántica con el puerto y las paradas de las relaciones de rutas del Tranvía de Casablanca), el **puerto y las estaciones de Sídney** (Port Jackson y Middle Harbour con Cockatoo Island, y las estaciones de las relaciones de rutas de trenes, metro, tren ligero y ferris), los **ríos y las posiciones de estaciones de São Paulo** (los ejes de los ríos Pinheiros y Tamanduateí y los nodos de parada de las Linhas 9, 10 y 17; las posiciones de las estaciones del Metrô, cotejadas con Wikidata, CC0), la **geometría acuática de Singapur** (ríos Singapur y Kallang, embalse Marina, costa sur, Sentosa y Pulau Brani) y la **línea costera del puerto de Tokio** (canales, de Tsukishima a Wakasu y rompeolas central, ajustados a la disposición de estaciones) proceden de datos de [OpenStreetMap](https://www.openstreetmap.org/copyright) — © OpenStreetMap contributors, bajo licencia [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). El juego muestra este crédito bajo el mapa completo y en el manual siempre que se usa uno de estos mapas.
- Las **masas terrestres del globo** proceden de [Natural Earth](https://www.naturalearthdata.com/) (dominio público) mediante el paquete `world-atlas` (ISC).
- **Fuentes**: familia Noto Sans (SIL Open Font License), cargada desde Google Fonts.
- Los nombres de estaciones, líneas y colores de línea remiten a las redes reales solo a modo orientativo. Metro Marble es un proyecto independiente sin afiliación ni respaldo de ningún operador de transporte; los nombres de los operadores de los jugadores son ficticios.

---

## 💬 Comentarios

¿Has encontrado un error, una traducción extraña o una estación que no coincide con la red real? **Informar de un problema** en el juego (barra superior o pestaña «Controles y en línea» del manual) abre un [formulario de incidencia de GitHub](https://github.com/kimhono97/metro-marble/issues/new/choose) con la versión, la ciudad, el idioma y el dispositivo ya rellenados. Las preguntas e ideas también son bienvenidas, en cualquier idioma.

---

## 📄 Licencia

El código fuente se publica bajo la licencia MIT — consulta [LICENSE](./LICENSE). Los datos de terceros conservan su propia licencia (ver Datos y créditos arriba).
