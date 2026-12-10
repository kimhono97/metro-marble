# 🚇 Metro Marble

[English](./README.md) | [한국어](./README.ko.md) | [日本語](./README.ja.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Русский](./README.ru.md) | [Deutsch](./README.de.md) | [हिन्दी](./README.hi.md) | **Español** | [ไทย](./README.th.md) | [Français](./README.fr.md) | [العربية](./README.ar.md) | [Português](./README.pt.md) | [Italiano](./README.it.md)

Un **juego de mesa 3D de metro sobre la geografía real** gratuito y sin fines comerciales que se juega directamente en el navegador: tira los dados, recorre anillos y líneas de transbordo reales en **21 ciudades de 6 continentes**, compra estaciones y haz crecer tu red sin descargas, sin registro y sin anuncios.

Construido con **TypeScript, React, Three.js (React Three Fiber) y Ably Realtime**, y publicado como PWA instalable.

- 🌐 **Jugar ahora**: https://metro-marble.vercel.app/
- 🎬 **Tráiler (28 s)**: [English](https://github.com/user-attachments/assets/ee486033-1c1d-46ea-993f-5eb2a49b32f5) · [한국어](https://github.com/user-attachments/assets/0fca0ecc-a00b-4d92-879f-a9bb740d3d5f) · [日本語](https://github.com/user-attachments/assets/23403cc0-cf7f-4e14-a1f8-2b9bc82ec134) ([Lanzamiento v0.14.2](https://github.com/kimhono97/metro-marble/releases/tag/v0.14.2))

https://github.com/user-attachments/assets/ee486033-1c1d-46ea-993f-5eb2a49b32f5

---

## ✨ Características principales

- **21 tableros 3D de metro con geografía real en 6 continentes**: Coordenadas reales, anillos, ramales, nodos de transbordo, ríos e islas, monumentos 3D en miniatura e iluminación dinámica en tres actos **Día → Atardecer → Noche**.
- **Globo terráqueo 3D interactivo**: Selector de mapas 3D basado en Natural Earth 110m con selección predeterminada de ciudad según la zona horaria y el idioma (sin permisos) y hoja de ruta de próximas ciudades (Kuala Lumpur y más próximamente).
- **Música urbana en tres actos y sintonías de llegada**: Motor híbrido Web Audio con bandas sonoras en tres actos por ciudad (tradicional → moderna → final), sintonías de llegada a estación, soporte para archivos de instrumentos reales y efectos de sonido procedimentales sin latencia.
- **Preajustes de reglas y opciones personalizadas**: Preajustes **Clásico**, **Rápido** e **Híper**, además de sentido del anillo (`Horario` / `Antihorario`), modo de transbordo (`Obligatorio` / `Elección` / `Aleatorio`), volatilidad del mercado (`0%` / `±20%` / `±40%`), efectivo inicial, regla de construcción (`Solo monopolio` / `Construcción libre`) y límite por turno, intervalo de liquidación, **adquisición hostil** y **negociación de intercambio de estaciones 1:1**.
- **Multijugador local 1–4J (hot-seat), en línea y agentes LLM externos**: Combina humanos, IA locales adaptables a reglas en 4 niveles (`Novato` / `Fácil` / `Normal` / `Difícil`, además del modo espectador 4-IA), salas en línea de 6 caracteres sobre Ably Realtime y agentes LLM externos mediante [public/agent-help.md](./public/agent-help.md).
- **Desafío diario**: Una partida compartida cada día UTC — ciudad rotativa, reglas basadas en Rápido, semilla y alineación de IA fijas — con récord en el dispositivo, racha y enlace copiable para compartir.
- **Repeticiones 3D deterministas (`metro-marble-replay/v1`)**: Repeticiones basadas en PRNG con semilla, velocidad `0.5×`–`4×`, barra de progreso, salto a turnos destacados, exportación/compartición y gráficos en pestañas de valor neto y velas OHLC.
- **Internacionalización en 14 idiomas**: Soporte completo para **English, 한국어, 日本語, 简体中文, 繁體中文, Русский, Deutsch, हिन्दी, Español, ไทย, Français, العربية, Português e Italiano** en la interfaz, etiquetas 3D de estaciones, cartas, nombres de operadores por ciudad y manual integrado, con la interfaz en árabe reflejada de derecha a izquierda.

<details>
<summary><strong>🗺️ Las 21 ciudades de un vistazo (haz clic para desplegar)</strong></summary>

| Ciudad | Anillo y líneas principales | Escala (Líneas · Jugables) | Ríos y geografía |
|---|---|---|---|
| **Seúl** | Línea 2 circular + 12 líneas interiores | 13 líneas · 46 estaciones | Río Han · Arroyo Saetgang |
| **Tokio** | JR Yamanote + Metro, Toei, Yurikamome, Rinkai | 16 líneas · 56 *(152 paradas)* | Río Sumida · Bahía de Tokio · 5 islas |
| **Pekín** | Doble anillo L10 (ext.) y L2 (int.) + 10 líneas | 12 líneas · 50 *(133 paradas)* | Río Tonghui · Lagos Beihai y Zhongnanhai |
| **Moscú** | Doble anillo MCC (ext.) y Koltsevaya (int.) + 9 líneas | 11 líneas · 49 *(85 paradas)* | Ríos Moscova y Yauza |
| **Singapur** | Línea Circle (2026) + NSL, EWL, NEL, DTL, TEL | 6 líneas · 42 *(100 paradas)* | Ríos Singapur y Kallang · Marina Bay · Sentosa |
| **Londres** | Línea Circle + 11 líneas (Central, Elizabeth, DLR, etc.) | 12 líneas · 44 *(97 paradas)* | Río Támesis · Regent's Canal |
| **Berlín** | S-Bahn Ringbahn + U1–U9, Stadtbahn, S15 (2026) | 14 líneas · 47 *(123 paradas)* | Río Spree · Landwehrkanal · Canal Berlín-Spandau |
| **Delhi** | Anillo Línea Rosa (2026) + Amarilla, Azul, Roja, Expreso Aeropuerto | 7 líneas · 46 *(96 paradas)* | Río Yamuna |
| **Madrid** | Línea 6 Circular + Líneas 1–5, 7, 9, 10 y Ramal | 10 líneas · 42 *(73 paradas)* | Río Manzanares |
| **Nueva York** | Anillo 7 / G / A·C + troncales de Manhattan y ferry | 8 líneas · 44 *(59 paradas)* | East River · Newtown Creek |
| **Ciudad de México** | Anillo Líneas 7·6·5·9 + Líneas 1, 2, 3, 4, 8, B | 7 líneas · 45 *(81 paradas)* | Lagos de Chapultepec |
| **Bangkok** | Anillo MRT Línea Azul + BTS Sukhumvit/Silom, ARL y barco | 6 líneas · 45 *(62 paradas)* | Río Chao Phraya |
| **París** | Anillo Metro 2·6 + Líneas 1, 3, 4, 5, 10, 14 | 7 líneas · 46 *(106 paradas)* | Sena · Île de la Cité / Saint-Louis / aux Cygnes |
| **Riad** | Anillo Azul·Naranja·Morada + Roja y Verde | 3 líneas · 42 *(51 paradas)* | — |
| **El Cairo** | Línea 3 + LRT + Monorraíl (anillo este) y anillo del Nilo + BRT | 4 líneas · 47 *(64 paradas)* | Nilo · Islas Gezira y Roda |
| **Casablanca** | Anillo Tranvía T1·T2·T4 + T2, T3, T4 | 4 líneas · 42 *(57 paradas)* | Costa atlántica y puerto |
| **São Paulo** | Anillo Líneas 4·9·5·1 + Líneas 2, 3, 10 y 17 | 8 líneas · 41 *(52 paradas)* | Ríos Pinheiros y Tamanduateí |
| **Sídney** | Anillo M1·T9·T3·T6 + T1, T2, L1 y ferry F3 | 5 líneas · 48 *(82 paradas)* | Port Jackson · Middle Harbour · Cockatoo Island |
| **Santiago** | Anillo L1·L4·L4A·L2 + L2N, L3, L5, L6 | 6 líneas · 42 *(64 paradas)* | Río Mapocho |
| **Taipéi** | Anillo Y·A·O·G + BL, R, G, BR | 7 líneas · 44 *(67 paradas)* | Ríos Tamsui, Xindian y Keelung |
| **Milán** | Anillo del tranvía 9 · 10 + Metro M1, M2, M3 y M4 | 5 líneas · 42 *(66 paradas)* | Darsena · Naviglio Grande y Naviglio Pavese |

*Todas las ciudades incluyen entre 11 y 15 zonas de color y 32 cartas de evento; los números entre paréntesis incluyen las paradas intermedias omitidas (puntos).*

</details>

---

## 🏗️ Arquitectura

Metro Marble sigue una **arquitectura hexagonal** (consulta [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)):

- `src/core/` — Motor de juego determinista en TypeScript puro **sin dependencias de UI ni E/S** (puertos `PlayerPort` / `PresentationPort`). Se ejecuta de forma idéntica en el navegador y en simulaciones Vitest de Node.js.
- `src/maps/` — Definiciones de ciudades basadas en datos `CityMapSpec` (`seoul/`, `tokyo/`, `beijing/`, `moscow/`, `singapore/`, `london/`, `berlin/`, `delhi/`, `madrid/`, `newyork/`, `mexicocity/`, `bangkok/`, `paris/`, `riyadh/`, `cairo/`, `casablanca/`, `saopaulo/`, `sydney/`, `santiago/`, `taipei/`, `milan/` — cada una con `<city>Map.ts` + `<city>I18n.ts`).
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

| Datos | Fuente | Licencia |
|---|---|---|
| Cauces, costas y nodos de estaciones | [OpenStreetMap](https://www.openstreetmap.org/copyright) (© OpenStreetMap contributors) · [Wikidata](https://www.wikidata.org/) | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) · CC0 |
| Masas terrestres del globo 3D | [Natural Earth](https://www.naturalearthdata.com/) (`world-atlas`) | Dominio público · ISC |
| Fuentes | Familia Noto Sans (Google Fonts) | SIL Open Font License |

<details>
<summary>Detalles de atribución de OpenStreetMap y Wikidata por ciudad</summary>

Los cauces fluviales de Moscú (Moscova, Yauza), vías fluviales de Londres (Támesis, Regent's Canal), vías fluviales de Berlín (Spree, Landwehrkanal, canal de navegación Berlín-Spandau), el cauce de Delhi (Yamuna), el cauce de Madrid (río Manzanares), los cauces de Nueva York (East River, Newtown Creek), los lagos de Ciudad de México (Lago de Chapultepec, Lago Mayor), el cauce de Bangkok (río Chao Phraya y muelles del barco exprés), el cauce de París (el Sena, con la Île de la Cité, la Île Saint-Louis y la Île aux Cygnes), la ubicación de las estaciones de Riad (relaciones de las líneas del Metro de Riad, cotejadas con Wikidata), el cauce y la ubicación de las estaciones de El Cairo (el Nilo con las islas de Gezira y Roda, y los nodos de las estaciones, cotejados con Wikidata), la costa y las paradas de tranvía de Casablanca (la costa atlántica con el puerto y las paradas de las relaciones de rutas del Tranvía de Casablanca), los ríos y las posiciones de estaciones de São Paulo (los ejes de los ríos Pinheiros y Tamanduateí y los nodos de parada de las Linhas 9, 10 y 17; las posiciones de las estaciones del Metrô, cotejadas con Wikidata), el puerto y las estaciones de Sídney (Port Jackson y Middle Harbour con Cockatoo Island, y las estaciones de las relaciones de rutas de trenes, metro, tren ligero y ferris), el río de Santiago (Mapocho), los ríos de Taipéi (Tamsui, Xindian, Keelung y Dahan), los canales y las estaciones de Milán (Darsena, Naviglio Grande y Naviglio Pavese, y las estaciones de las relaciones de los tranvías 9/10 y del metro M1–M4), la geometría acuática de Singapur (ríos Singapur y Kallang, embalse Marina, costa sur, Sentosa y Pulau Brani) y la línea costera del puerto de Tokio (canales, de Tsukishima a Wakasu y rompeolas central, ajustados a la disposición de estaciones) proceden de datos de OpenStreetMap. El juego muestra este crédito bajo el mapa completo 2D y en el manual siempre que se usa uno de estos mapas.

</details>

*Los nombres de estaciones, líneas y colores de línea remiten a las redes reales solo a modo orientativo. Metro Marble es un proyecto independiente sin afiliación ni respaldo de ningún operador de transporte; los nombres de los operadores de los jugadores son ficticios.*

---

## 💬 Comentarios

¿Has encontrado un error, una traducción extraña o una estación que no coincide con la red real? **Informar de un problema** en el juego (barra superior o pestaña «Controles y en línea» del manual) abre un [formulario de incidencia de GitHub](https://github.com/kimhono97/metro-marble/issues/new/choose) con la versión, la ciudad, el idioma y el dispositivo ya rellenados. Las preguntas e ideas también son bienvenidas, en cualquier idioma.

---

## 📄 Licencia

El código fuente se publica bajo la licencia MIT — consulta [LICENSE](./LICENSE). Los datos de terceros conservan su propia licencia (ver Datos y créditos arriba).
