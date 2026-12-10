# 🚇 Metro Marble

[English](./README.md) | [한국어](./README.ko.md) | [日本語](./README.ja.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Русский](./README.ru.md) | [Deutsch](./README.de.md) | [हिन्दी](./README.hi.md) | [Español](./README.es.md) | [ไทย](./README.th.md) | [Français](./README.fr.md) | [العربية](./README.ar.md) | **Português** | [Italiano](./README.it.md)

Um **jogo de tabuleiro 3D de metrô sobre a geografia real** gratuito e sem fins comerciais, jogável direto no navegador — jogue os dados, percorra anéis e linhas de baldeação reais em **21 cidades de 6 continentes**, compre estações e expanda sua rede sem instalação, sem login e sem anúncios.

Feito com **TypeScript, React, Three.js (React Three Fiber) e Ably Realtime** e publicado como PWA instalável.

- 🌐 **Jogar agora**: https://metro-marble.vercel.app/
- 🎬 **Trailer (28s)**: [English](https://github.com/user-attachments/assets/ee486033-1c1d-46ea-993f-5eb2a49b32f5) · [한국어](https://github.com/user-attachments/assets/0fca0ecc-a00b-4d92-879f-a9bb740d3d5f) · [日本語](https://github.com/user-attachments/assets/23403cc0-cf7f-4e14-a1f8-2b9bc82ec134) ([Lançamento v0.14.2](https://github.com/kimhono97/metro-marble/releases/tag/v0.14.2))

https://github.com/user-attachments/assets/ee486033-1c1d-46ea-993f-5eb2a49b32f5

---

## ✨ Principais recursos

- **21 tabuleiros 3D de metrô com geografia real em 6 continentes**: Coordenadas reais, anéis, ramais, polos de baldeação, rios e ilhas, marcos 3D em miniatura e iluminação dinâmica em três atos **Dia → Entardecer → Noite**.
- **Globo 3D interativo de cidades**: Seletor de mapas em um globo 3D com dados Natural Earth 110m, seleção padrão de cidade por fuso horário e idioma (sem pedir permissões) e roteiro com novas cidades (Kuala Lumpur e outras em breve).
- **Trilhas urbanas em três atos e sinos de chegada**: Motor híbrido Web Audio com trilhas próprias de cada cidade em três atos (tradicional → moderno → final), sinos de chegada às estações, suporte a arquivos de áudio de instrumentos reais e efeitos sonoros procedurais sem latência.
- **Predefinições de regras e opções personalizadas**: Predefinições **Clássico**, **Rápido** e **Hiper**, além de sentido da linha circular (`Horário` / `Anti-horário`), baldeação (`Obrigatória` / `Escolha` / `Aleatória`), volatilidade do mercado (`0%` / `±20%` / `±40%`), caixa inicial, regra de construção (`Só com monopólio` / `Construção livre`) e limite por vez, intervalo do repasse, **Aquisição hostil** e **negociação 1:1 de estações**.
- **1–4 jogadores locais (hot-seat), multijogador on-line e agentes LLM externos**: Misture humanos, IAs locais atentas às opções em 4 níveis (`Iniciante` / `Fácil` / `Normal` / `Difícil`, além do modo espectador com 4 IAs), salas on-line de 6 caracteres via Ably Realtime e agentes LLM externos por meio de [public/agent-help.md](./public/agent-help.md).
- **Desafio diário**: Uma partida compartilhada por dia UTC — cidade em rodízio, regras baseadas no modo Rápido, semente e escalação de IAs fixas — com recorde no aparelho, sequência de dias e link copiável para compartilhar.
- **Replays 3D determinísticos (`metro-marble-replay/v1`)**: Replays com PRNG de semente fixa, velocidade `0.5×`–`4×`, barra de navegação, salto para turnos de destaque, exportação/compartilhamento e gráficos em abas de patrimônio líquido e candles OHLC.
- **i18n em 14 idiomas**: Suporte completo a **English, 한국어, 日本語, 简体中文, 繁體中文, Русский, Deutsch, हिन्दी, Español, ไทย, Français, العربية, Português, Italiano** na interface, nos rótulos 3D das estações, nas cartas, nos nomes de operadora inspirados em cada cidade e no manual do jogo, com a interface em árabe espelhada da direita para a esquerda.

<details>
<summary><strong>🗺️ As 21 cidades em resumo (clique para expandir)</strong></summary>

| Cidade | Anel e linhas principais | Escala (Linhas · Jogáveis) | Águas e geografia |
|---|---|---|---|
| **Seul** | Linha 2 circular + 12 linhas internas | 13 linhas · 46 estações | Rio Han · Córrego Saetgang |
| **Tóquio** | JR Yamanote + Metro, Toei, Yurikamome, Rinkai | 16 linhas · 56 *(152 paradas)* | Rio Sumida · Baía de Tóquio · 5 ilhas |
| **Pequim** | Anel duplo L10 (ext.) e L2 (int.) + 10 linhas | 12 linhas · 50 *(133 paradas)* | Rio Tonghui · Lagos Beihai e Zhongnanhai |
| **Moscou** | Anel duplo MCC (ext.) e Koltsevaya (int.) + 9 linhas | 11 linhas · 49 *(85 paradas)* | Rios Moscou e Yauza |
| **Singapura** | Circle Line (2026) + NSL, EWL, NEL, DTL, TEL | 6 linhas · 42 *(100 paradas)* | Rios Singapura e Kallang · Marina Bay · Sentosa |
| **Londres** | Circle line + 11 linhas (Central, Elizabeth, DLR etc.) | 12 linhas · 44 *(97 paradas)* | Rio Tâmisa · Regent's Canal |
| **Berlim** | S-Bahn Ringbahn + U1–U9, Stadtbahn, S15 (2026) | 14 linhas · 47 *(123 paradas)* | Rio Spree · Landwehrkanal · Canal Berlim-Spandau |
| **Délhi** | Anel Linha Rosa (2026) + Amarela, Azul, Vermelha, Airport Exp. | 7 linhas · 46 *(96 paradas)* | Rio Yamuna |
| **Madri** | Línea 6 Circular + Linhas 1–5, 7, 9, 10 e Ramal | 10 linhas · 42 *(73 paradas)* | Rio Manzanares |
| **Nova York** | Anel 7 / G / A·C + troncos de Manhattan e balsa | 8 linhas · 44 *(59 paradas)* | East River · Newtown Creek |
| **Cidade do México** | Anel Linhas 7·6·5·9 + Linhas 1, 2, 3, 4, 8, B | 7 linhas · 45 *(81 paradas)* | Lagos de Chapultepec |
| **Bangkok** | Anel MRT Linha Azul + BTS Sukhumvit/Silom, ARL e barco | 6 linhas · 45 *(62 paradas)* | Rio Chao Phraya |
| **Paris** | Anel Métro 2·6 + Linhas 1, 3, 4, 5, 10, 14 | 7 linhas · 46 *(106 paradas)* | Sena · Île de la Cité / Saint-Louis / aux Cygnes |
| **Riad** | Anel Azul·Laranja·Roxa + Vermelha e Verde | 3 linhas · 42 *(51 paradas)* | — |
| **Cairo** | Linha 3 + VLT + Monotrilho (anel leste) e anel do Nilo + BRT | 4 linhas · 47 *(64 paradas)* | Nilo · Ilhas Gezira e Roda |
| **Casablanca** | Anel Casa Tramway T1·T2·T4 + T2, T3, T4 | 4 linhas · 42 *(57 paradas)* | Costa atlântica e porto |
| **São Paulo** | Anel Linhas 4·9·5·1 + Linhas 2, 3, 10 e 17 | 8 linhas · 41 *(52 paradas)* | Rios Pinheiros e Tamanduateí |
| **Sydney** | Anel M1·T9·T3·T6 + T1, T2, L1 e barca F3 | 5 linhas · 48 *(82 paradas)* | Port Jackson · Middle Harbour · Ilha Cockatoo |
| **Santiago** | Anel L1·L4·L4A·L2 + L2N, L3, L5, L6 | 6 linhas · 42 *(64 paradas)* | Rio Mapocho |
| **Taipé** | Anel Y·A·O·G + BL, R, G, BR | 7 linhas · 44 *(67 paradas)* | Rios Tamsui, Xindian e Keelung |
| **Milão** | Anel dos bondes 9 · 10 + Metrô M1, M2, M3 e M4 | 5 linhas · 42 *(66 paradas)* | Darsena · Naviglio Grande e Naviglio Pavese |

*Todas as cidades incluem de 11 a 15 zonas de cor e 32 cartas de evento; os números entre parênteses incluem as paradas intermediárias omitidas (pontos).*

</details>

---

## 🏗️ Arquitetura

O Metro Marble segue uma **arquitetura hexagonal** (veja [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)):

- `src/core/` — Motor de jogo em TypeScript puro e determinístico, **sem nenhuma dependência de UI/IO** (fronteiras `PlayerPort` / `PresentationPort`). Roda de forma idêntica no navegador e nas simulações do Vitest em Node.js.
- `src/maps/` — Definições de cidades `CityMapSpec` orientadas a dados (`seoul/`, `tokyo/`, `beijing/`, `moscow/`, `singapore/`, `london/`, `berlin/`, `delhi/`, `madrid/`, `newyork/`, `mexicocity/`, `bangkok/`, `paris/`, `riyadh/`, `cairo/`, `casablanca/`, `saopaulo/`, `sydney/`, `santiago/`, `taipei/`, `milan/` — cada uma com `<city>Map.ts` + `<city>I18n.ts`).
- `src/ai/` — `LocalAiAdapter`, que implementa `PlayerPort`.
- `src/multiplayer/` — Salas de anfitrião/convidado no Ably Realtime e `RemotePlayerAdapter`.
- `src/ui/` — Cena 3D em React Three Fiber, lobby com globo 3D, HUD responsivo para celular/tablet/desktop e janelas de negociação, gráficos e manual.
- `src/audio/` — Motor híbrido de BGM e efeitos sonoros em Web Audio.

---

## 🚀 Início rápido

```bash
npm install
npm run dev       # Local dev server on http://localhost:5173
```

O modo solo e o modo espectador com 4 IAs funcionam de imediato, sem nenhuma chave de API.

### Opcional: multijogador on-line (Ably)
Para criar salas on-line ou entrar nelas localmente, crie um arquivo `.env.local` (nunca faça commit dele):

```env
ABLY_API_KEY=your_ably_api_key_here
```

Os clientes no navegador se autenticam via `/api/ably-token` (`api/ably-token.ts` na Vercel, middleware de desenvolvimento do Vite localmente), de modo que a `ABLY_API_KEY` nunca chega aos bundles do cliente.

---

## 🧪 Comandos de verificação

```bash
npm test          # Vitest unit, waterway, replay, and 10-game self-play invariants
npm run build     # Strict TypeScript check + Vite production build
npm run bridge    # Local HTTP Agent Bridge (:5174) for external agent testing
```

---

## 🗺️ Dados e créditos

| Dados | Fonte | Licença |
|---|---|---|
| Águas, litorais e nós de estações | [OpenStreetMap](https://www.openstreetmap.org/copyright) (© OpenStreetMap contributors) · [Wikidata](https://www.wikidata.org/) | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) · CC0 |
| Continentes do globo 3D | [Natural Earth](https://www.naturalearthdata.com/) (`world-atlas`) | Domínio público · ISC |
| Fontes | Família Noto Sans (Google Fonts) | SIL Open Font License |

<details>
<summary>Detalhes de atribuição do OpenStreetMap e Wikidata por cidade</summary>

Os traçados dos rios de Moscou (rio Moscou, Yauza), as vias navegáveis de Londres (rio Tâmisa, Regent's Canal), as vias navegáveis de Berlim (Spree, Landwehrkanal, canal de navegação Berlim-Spandau), o traçado do rio de Délhi (Yamuna), o traçado do rio de Madri (Manzanares), as águas de Nova York (East River, Newtown Creek), os lagos da Cidade do México (Lago de Chapultepec, Lago Mayor), o traçado do rio de Bangkok (Chao Phraya, com os píeres do barco expresso), o rio de Paris (o Sena, com a Île de la Cité, a Île Saint-Louis e a Île aux Cygnes), as posições das estações de Riad (as relações das linhas do Metrô de Riad, conferidas com o Wikidata), o rio e as posições das estações do Cairo (o Nilo com as ilhas de Gezira e Roda, e os nós das estações, conferidos com o Wikidata), a costa e as paradas de bonde de Casablanca (o litoral atlântico com o porto, e as posições das paradas das relações de rotas do Casa Tramway), os rios e as posições das estações de São Paulo (os eixos do Rio Pinheiros e do Rio Tamanduateí e os nós das paradas das Linhas 9, 10 e 17; posições das estações do Metrô conferidas com o Wikidata), o porto e as estações de Sydney (Port Jackson e Middle Harbour com a Ilha Cockatoo, e as estações das relações de rotas de trem, metrô, VLT e barcas), o rio de Santiago (Mapocho), os rios de Taipé (Tamsui, Xindian, Keelung e Dahan), os canais e as estações de Milão (Darsena, Naviglio Grande e Naviglio Pavese, e as estações das relações dos bondes 9/10 e do metrô M1–M4), a geometria das águas de Singapura (rios Singapura e Kallang, reservatório de Marina, litoral sul, Sentosa e Pulau Brani) e a linha costeira do Porto de Tóquio (canais, de Tsukishima a Wakasu, Quebra-mar Central; ajustada à disposição das estações) derivam de dados do OpenStreetMap. O jogo mostra este crédito abaixo do mapa completo 2D e no manual sempre que um desses mapas é usado.

</details>

*Os nomes de estações, os nomes e as cores das linhas remetem às redes reais apenas para orientação. O Metro Marble é um projeto independente, sem vínculo com nenhuma operadora de transporte nem endosso delas; os nomes das operadoras dos jogadores são fictícios.*

---

## 💬 Feedback

Encontrou um bug, uma tradução estranha ou uma estação que não bate com a rede real? Use **Relatar um problema** no jogo (barra superior ou aba Controles e on-line do manual) para abrir um [formulário de issue do GitHub](https://github.com/kimhono97/metro-marble/issues/new/choose) com a versão, a cidade, o idioma e o aparelho já preenchidos. Perguntas e ideias também são bem-vindas, em qualquer idioma.

---

## 📄 Licença

O código-fonte é distribuído sob a Licença MIT — veja [LICENSE](./LICENSE). Os dados de terceiros mantêm suas próprias licenças (veja Dados e créditos acima).
