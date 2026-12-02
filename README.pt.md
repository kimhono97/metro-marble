# 🚇 Metro Marble

[English](./README.md) | [한국어](./README.ko.md) | [日本語](./README.ja.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Русский](./README.ru.md) | [Deutsch](./README.de.md) | [हिन्दी](./README.hi.md) | [Español](./README.es.md) | [ไทย](./README.th.md) | [Français](./README.fr.md) | [العربية](./README.ar.md) | **Português**

Um **jogo de tabuleiro 3D de metrô sobre a geografia real das cidades**, feito com **TypeScript, React, Three.js (React Three Fiber) e Ably Realtime** e publicado como PWA instalável.

🌐 **Demo ao vivo**: https://metro-marble.vercel.app/

---

## ✨ Principais recursos

- **Tabuleiros 3D de metrô com geografia real (Seul · Tóquio · Pequim · Moscou · Singapura · Londres · Berlim · Délhi · Madri · Nova York · Cidade do México · Bangkok · Paris · Riad · Cairo · Casablanca · São Paulo · Sydney)**:
  - **Seul**: Linha 2 circular + 12 linhas internas (**13 linhas · 46 estações de baldeação jogáveis · 12 zonas de cor · 32 cartas**) com o rio Han e o córrego Saetgang.
  - **Tóquio**: linha circular JR Yamanote + 15 linhas do Tokyo Metro, Toei, Chuo-Sobu, Yurikamome e Rinkai (**16 linhas · 56 estações de baldeação jogáveis · 152 paradas no total · 15 zonas de cor · 32 cartas**) com o rio Sumida, a baía de Tóquio e 5 ilhas aterradas (Odaiba, Ariake, Toyosu, Tsukishima, Tennozu Isle).
  - **Pequim**: anel duplo da Linha 10 (externo) + Linha 2 (interno) + 10 linhas radiais e transversais (**12 linhas · 50 estações de baldeação jogáveis · 133 paradas no total · 14 zonas de cor · 32 cartas**) com o rio Tonghui e os lagos Beihai e Zhongnanhai.
  - **Moscou**: anel duplo do MCC (Linha 14, externo) + Koltsevaya (Linha 5, interno) + 9 linhas radiais (**11 linhas · 49 estações de baldeação jogáveis · 85 paradas no total · 14 zonas de cor · 32 cartas**) com os rios Moscou e Yauza.
  - **Singapura**: anel da Circle Line (fechado em 2026) com seu ramal para Dhoby Ghaut + linhas North–South, East–West, North East, Downtown e Thomson–East Coast (**6 linhas · 42 estações jogáveis · 100 paradas no total · 12 zonas de cor · 32 cartas**) com os rios Singapura e Kallang, a Marina Bay, o estreito de Singapura, Sentosa e Pulau Brani.
  - **Londres**: anel da Circle line + linhas Central, Bakerloo, Victoria, Northern (os dois ramais), Piccadilly, Jubilee, Elizabeth, Waterloo & City, District, DLR e Hammersmith & City (**12 linhas · 44 estações jogáveis · 97 paradas no total · 12 zonas de cor · 32 cartas**) com o rio Tâmisa e o Regent's Canal.
  - **Berlim**: anel da Ringbahn do S-Bahn + U1–U9, a Stadtbahn, o túnel norte–sul S1/S2 e a S15 (inaugurada em 2026) (**14 linhas · 47 estações jogáveis · 123 paradas no total · 13 zonas de cor · 32 cartas**) com o rio Spree, o Landwehrkanal e o canal de navegação Berlim-Spandau.
  - **Délhi**: anel da Linha Rosa (fechado em 2026) + linhas Amarela, Azul (com o ramal de Vaishali), Vermelha, Violeta e Verde (com o ramal de Kirti Nagar) e o Airport Express (**7 linhas · 46 estações jogáveis · 96 paradas no total · 13 zonas de cor · 32 cartas**) com o rio Yamuna.
  - **Madri**: anel da Línea 6 Circular + Linhas 1, 2, 3, 4, 5, 7, 9, 10 e o Ramal Ópera–Príncipe Pío (**10 linhas · 42 estações jogáveis · 73 paradas no total · 12 zonas de cor · 32 cartas**) com o rio Manzanares.
  - **Nova York**: um anel externo formado pelas linhas 7, G e A/C (cada uma desenhada na sua cor) + os troncos Lexington, Broadway, 6th Av, 7th Av, L e J/Z e a balsa do East River (**8 linhas · 44 estações jogáveis · 59 paradas no total · 12 zonas de cor · 32 cartas**) com o East River e o Newtown Creek.
  - **Cidade do México**: um anel externo formado pelas Linhas 7, 6, 5 e 9 do Metro (unidas em Tacubaya, El Rosario, Instituto del Petróleo e Pantitlán; cada uma desenhada na sua cor) + Linhas 1, 2, 3, 4, 8 e B (**7 linhas · 45 estações jogáveis · 81 paradas no total · 13 zonas de cor · 32 cartas**) com os lagos de Chapultepec (Lago de Chapultepec, Lago Mayor).
  - **Bangkok**: anel da Linha Azul do MRT (com o trecho Tha Phra–Bang Wa como linha à parte) + as linhas Sukhumvit e Silom do BTS, o Airport Rail Link e o barco expresso do Chao Phraya (**6 linhas · 45 estações jogáveis · 62 paradas no total · 13 zonas de cor · 32 cartas**) com o rio Chao Phraya.
  - **Paris**: um anel formado pelas Linhas 2 e 6 do Métro (unidas em Charles de Gaulle–Étoile e Nation; cada uma desenhada na sua cor) + Linhas 1, 3, 4, 5, 10 e 14 (**7 linhas · 46 estações jogáveis · 106 paradas no total · 13 zonas de cor · 32 cartas**) com o Sena, a Île de la Cité, a Île Saint-Louis e a Île aux Cygnes.
  - **Riad**: um anel formado pelas linhas Azul, Laranja e Roxa do Metrô de Riad (unidas em KAFD, Qasr Al Hokm e An Naseem; cada uma desenhada na sua cor) + as linhas Vermelha e Verde dentro dele (**3 linhas · 42 estações jogáveis · 51 paradas no total · 12 zonas de cor · 32 cartas**).
  - **Cairo**: dois anéis ligados pela Linha 3 do Metrô — o anel leste, formado pela Linha 3 (Estádio do Cairo → Heliópolis → Adly Mansour), pelo VLT (→ Badr → Cidade das Artes e da Cultura, na Nova Capital Administrativa) e pelo monotrilho do Nilo Leste (→ Novo Cairo → Nasr City → Estádio do Cairo), e o anel do Nilo, formado pelas Linhas 3, 1 e 2 (ambos desenhados na cor de cada linha) + a Linha 3 entre os dois anéis (Nasser → Attaba → Abbassia → Estádio do Cairo) e o BRT do Anel Viário, que atravessa o anel leste (Adly Mansour → One Ninety) (**4 linhas · 47 estações jogáveis · 64 paradas no total · 13 zonas de cor · 32 cartas**) com o Nilo e as ilhas de Gezira e Roda.
  - **Casablanca**: um anel formado pelas linhas T1, T2 e T4 do Casa Tramway (unidas em Okba Ibn Nafii / Moulay Rachid, Abdelmoumen / Anoual e Derb Milan / Hay Tissir; cada uma desenhada na sua cor) + T3, T4 e T2 cruzando o interior, com a T3 fazendo uma curva para o sul por Sbata (**4 linhas · 42 estações jogáveis · 57 paradas no total · 12 zonas de cor · 32 cartas**) com a costa atlântica e o porto. Cada baldeação do bonde é um par de paradas com nomes diferentes, reunidas em uma só casa.
  - **São Paulo**: um anel formado pela Linha 4-Amarela, Linha 9-Esmeralda, Linha 5-Lilás e Linha 1-Azul (unidas em Luz, Pinheiros, Santo Amaro e Santa Cruz; cada uma desenhada na sua cor) + a Linha 2-Verde, a Linha 3-Vermelha, a Linha 10-Turquesa e o monotrilho da Linha 17-Ouro dentro dele (**8 linhas · 41 estações jogáveis · 52 paradas no total · 11 zonas de cor · 32 cartas**) com o Rio Pinheiros e o Rio Tamanduateí. Os nomes das estações são os nomes-base do mapa oficial; os complementos de naming rights ficaram de fora.
  - **Sydney**: um anel formado pelo Metro M1, T9 Northern, T3 Liverpool e T6 Bankstown (unidas em Bankstown, Epping, Strathfield e Lidcombe; cada uma desenhada na sua cor) + a T2 Inner West, o VLT L1 em volta de Pyrmont, a T1 North Shore pela Harbour Bridge e a barca F3 do Rio Parramatta (**5 linhas · 48 estações jogáveis · 82 paradas no total · 13 zonas de cor · 32 cartas**) com Port Jackson, Middle Harbour e a Ilha Cockatoo. Barangaroo e Wynyard dividem uma casa, onde a T1 e a barca se juntam ao anel.
- **Globo 3D interativo de cidades**: seletor de mapas em um globo 3D com dados Natural Earth 110m, escolha automática da cidade mais próxima por GPS e roteiro com várias cidades (Taipé e outras em breve).
- **Predefinições de regras e opções personalizadas**:
  - Predefinições: **Clássico**, **Rápido** e **Hiper**
  - Regras configuráveis: sentido da linha circular (`Horário` / `Anti-horário`), baldeação (`Obrigatória` / `Escolha` / `Aleatória`), volatilidade do mercado (`0%` / `±20%` / `±40%`), caixa inicial, regra de construção (`Só com monopólio` / `Construção livre`) e limite de construções por vez, intervalo do repasse, **Aquisição hostil** e **negociação 1:1 de estações**.
- **1–4 jogadores no mesmo aparelho, IA atenta às opções (4 níveis) e modo espectador com 4 IAs**: alterne entre humano e IA em qualquer um dos 4 lugares para jogar passando o aparelho, desafie IAs `Iniciante` / `Fácil` / `Normal` / `Difícil` ou assista a partidas entre 4 IAs.
- **Multijogador on-line e suporte a agentes LLM externos**: crie salas com código de 6 caracteres pelo Ably Realtime (misturando jogadores humanos, IAs locais e agentes LLM externos via [public/agent-help.md](./public/agent-help.md)).
- **Desafio diário**: uma partida compartilhada por dia UTC — cidade em rodízio, regras baseadas no modo Rápido, semente e escalação de IAs fixas — com recorde no aparelho, sequência de dias e um resultado copiável com link para que os amigos joguem a mesma partida.
- **Replays 3D determinísticos (`metro-marble-replay/v1`)**: replays com PRNG de semente fixa, velocidade de reprodução ajustável (`0.5×`–`4×`), barra de navegação, exportação/compartilhamento e gráficos em abas de patrimônio líquido e candles OHLC.
- **i18n em 13 idiomas**: suporte completo a **English, 한국어, 日本語, 简体中文, 繁體中文, Русский, Deutsch, हिन्दी, Español, ไทย, Français, العربية, Português** na interface, nos rótulos 3D das estações, nas cartas, nos nomes de operadora inspirados em cada cidade e no manual do jogo, com a interface em árabe espelhada da direita para a esquerda.
- **Motor de áudio Web Audio híbrido**: trilhas de cada cidade em três atos (tradicional → moderno → final) que acompanham a partida, ou uma peça tradicional ou moderna fixa à escolha, com suporte a arquivos de áudio de instrumentos reais e efeitos sonoros procedurais sem latência para o lobby e os eventos do jogo.

---

## 🏗️ Arquitetura

O Metro Marble segue uma **arquitetura hexagonal** (veja [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)):

- `src/core/` — Motor de jogo em TypeScript puro e determinístico, **sem nenhuma dependência de UI/IO** (fronteiras `PlayerPort` / `PresentationPort`). Roda de forma idêntica no navegador e nas simulações do Vitest em Node.js.
- `src/maps/` — Definições de cidades `CityMapSpec` orientadas a dados (`seoul/`, `tokyo/`, `beijing/`, `moscow/`, `singapore/`, `london/`, `berlin/`, `delhi/`, `madrid/`, `newyork/`, `mexicocity/`, `bangkok/`, `paris/`, `riyadh/`, `cairo/`, `casablanca/`, `saopaulo/`, `sydney/` — cada uma com `<city>Map.ts` + `<city>I18n.ts`).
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

- Os **traçados dos rios de Moscou** (rio Moscou, Yauza), as **vias navegáveis de Londres** (rio Tâmisa, Regent's Canal), as **vias navegáveis de Berlim** (Spree, Landwehrkanal, canal de navegação Berlim-Spandau), o **traçado do rio de Délhi** (Yamuna), o **traçado do rio de Madri** (Manzanares), as **águas de Nova York** (East River, Newtown Creek), os **lagos da Cidade do México** (Lago de Chapultepec, Lago Mayor), o **traçado do rio de Bangkok** (Chao Phraya, com os píeres do barco expresso), o **rio de Paris** (o Sena, com a Île de la Cité, a Île Saint-Louis e a Île aux Cygnes), as **posições das estações de Riad** (as relações das linhas do Metrô de Riad, conferidas com o [Wikidata](https://www.wikidata.org/), CC0), o **rio e as posições das estações do Cairo** (o Nilo com as ilhas de Gezira e Roda, e os nós das estações, conferidos com o Wikidata), a **costa e as paradas de bonde de Casablanca** (o litoral atlântico com o porto, e as posições das paradas das relações de rotas do Casa Tramway), os **rios e as posições das estações de São Paulo** (os eixos do Rio Pinheiros e do Rio Tamanduateí e os nós das paradas das Linhas 9, 10 e 17; posições das estações do Metrô conferidas com o Wikidata, CC0), o **porto e as estações de Sydney** (Port Jackson e Middle Harbour com a Ilha Cockatoo, e as estações das relações de rotas de trem, metrô, VLT e barcas), a **geometria das águas de Singapura** (rios Singapura e Kallang, reservatório de Marina, litoral sul, Sentosa e Pulau Brani) e a **linha costeira do Porto de Tóquio** (canais, de Tsukishima a Wakasu, Quebra-mar Central; ajustada à disposição das estações) derivam de dados do [OpenStreetMap](https://www.openstreetmap.org/copyright) — © OpenStreetMap contributors, disponíveis sob a [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). O jogo mostra este crédito abaixo do mapa completo e no manual sempre que um desses mapas é usado.
- Os **continentes do globo** vêm do [Natural Earth](https://www.naturalearthdata.com/) (domínio público) por meio do pacote `world-atlas` (ISC).
- **Fontes**: família Noto Sans (SIL Open Font License), carregada do Google Fonts.
- Os nomes de estações, os nomes e as cores das linhas remetem às redes reais apenas para orientação. O Metro Marble é um projeto independente, sem vínculo com nenhuma operadora de transporte nem endosso delas; os nomes das operadoras dos jogadores são fictícios.

---

## 💬 Feedback

Encontrou um bug, uma tradução estranha ou uma estação que não bate com a rede real? Use **Relatar um problema** no jogo (barra superior ou aba Controles e on-line do manual) para abrir um [formulário de issue do GitHub](https://github.com/kimhono97/metro-marble/issues/new/choose) com a versão, a cidade, o idioma e o aparelho já preenchidos. Perguntas e ideias também são bem-vindas, em qualquer idioma.

---

## 📄 Licença

O código-fonte é distribuído sob a Licença MIT — veja [LICENSE](./LICENSE). Os dados de terceiros mantêm suas próprias licenças (veja Dados e créditos acima).
