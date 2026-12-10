# 🚇 Metro Marble

[English](./README.md) | [한국어](./README.ko.md) | [日本語](./README.ja.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Русский](./README.ru.md) | [Deutsch](./README.de.md) | [हिन्दी](./README.hi.md) | [Español](./README.es.md) | [ไทย](./README.th.md) | **Français** | [العربية](./README.ar.md) | [Português](./README.pt.md) | [Italiano](./README.it.md)

Un **jeu de plateau de métro en 3D sur une géographie réelle**, gratuit et non commercial, jouable directement dans votre navigateur — lancez les dés, parcourez de vraies boucles et correspondances dans **21 villes sur 6 continents**, achetez des stations et développez votre réseau, sans installation, sans compte et sans publicité.

Réalisé avec **TypeScript, React, Three.js (React Three Fiber) et Ably Realtime**, déployé sous forme de PWA installable.

- 🌐 **Démo en ligne** : https://metro-marble.vercel.app/
- 🎬 **Bande-annonce (28 s)** : [English](https://github.com/user-attachments/assets/ee486033-1c1d-46ea-993f-5eb2a49b32f5) · [한국어](https://github.com/user-attachments/assets/0fca0ecc-a00b-4d92-879f-a9bb740d3d5f) · [日本語](https://github.com/user-attachments/assets/23403cc0-cf7f-4e14-a1f8-2b9bc82ec134) ([Version v0.14.2](https://github.com/kimhono97/metro-marble/releases/tag/v0.14.2))

https://github.com/user-attachments/assets/ee486033-1c1d-46ea-993f-5eb2a49b32f5

---

## ✨ Fonctionnalités principales

- **21 plateaux de métro 3D sur une géographie réelle à travers 6 continents** : coordonnées réelles, boucles, branches, pôles de correspondance, cours d'eau et îles, monuments 3D miniatures et éclairage dynamique en trois actes (**Jour → Crépuscule → Nuit**).
- **Globe 3D interactif des villes** : sélecteur de carte sur un globe 3D Natural Earth 110m, choix automatique de la ville par défaut selon le fuseau horaire et la langue (sans aucune autorisation requise) et feuille de route multi-villes (Kuala Lumpur et d'autres bientôt).
- **Musiques en trois actes et jingles d'arrivée** : moteur audio Web Audio hybride avec partitions propres à chaque ville en trois actes (traditionnel → moderne → finale), jingles d'arrivée en station, prise en charge d'enregistrements de vrais instruments et effets sonores procéduraux sans latence.
- **Préréglages de règles et options détaillées** : **Classique**, **Rapide** et **Hyper**, plus personnalisation du sens de circulation (`Horaire` / `Antihoraire`), de la correspondance (`Forcée` / `Au choix` / `Aléatoire`), de la volatilité du marché (`0 %` / `±20 %` / `±40 %`), des fonds de départ, de la règle de construction (`Monopole requis` / `Libre`) et limite par tour, de l'intervalle de règlement, de l'**OPA hostile** et de la **négociation d'échange de stations en 1 contre 1**.
- **1 à 4 joueurs en local (tour par tour), multijoueur en ligne et agents LLM externes** : combinez joueurs humains, IA locales attentives aux options sur 4 niveaux (`Novice` / `Facile` / `Normal` / `Difficile`, plus spectateur 4 IA), salles en ligne à code de 6 caractères via Ably Realtime et agents LLM externes via [public/agent-help.md](./public/agent-help.md).
- **Défi du jour** : une partie commune par jour UTC — ville en rotation, règles centrées sur le mode Rapide, graine et composition d'IA fixes — avec record sur l'appareil, série de jours consécutifs et lien à copier pour partager.
- **Replays 3D déterministes (`metro-marble-replay/v1`)** : replays à graine PRNG avec vitesse `0.5×`–`4×`, barre de défilement, saut aux moments clés, export/partage et graphiques à onglets du patrimoine net et en chandeliers (OHLC).
- **i18n en 14 langues** : prise en charge complète de **English, 한국어, 日本語, 简体中文, 繁體中文, Русский, Deutsch, हिन्दी, Español, ไทย, Français, العربية, Português, Italiano** pour l'interface, les étiquettes 3D des stations, les cartes, les noms d'exploitants locaux et le manuel intégré, avec interface en miroir de droite à gauche (RTL) en arabe.

<details>
<summary><strong>🗺️ Les 21 villes en un coup d'œil (cliquer pour développer)</strong></summary>

| Ville | Boucle et lignes principales | Échelle (lignes · jouables) | Cours d'eau et géographie |
|---|---|---|---|
| **Séoul** | Ligne circulaire 2 + 12 lignes intérieures | 13 lignes · 46 stations | Fleuve Han · Saetgang |
| **Tokyo** | JR Yamanote + Metro, Toei, Yurikamome, Rinkai | 16 lignes · 56 *(152 arrêts)* | Sumida · Baie de Tokyo · 5 îles |
| **Pékin** | Double boucle lignes 10 (ext.) & 2 (int.) + 10 lignes | 12 lignes · 50 *(133 arrêts)* | Rivière Tonghui · Lacs Beihai & Zhongnanhai |
| **Moscou** | Double boucle MCC (ext.) & Koltsevaïa (int.) + 9 lignes | 11 lignes · 49 *(85 arrêts)* | Moskova & Iaouza |
| **Singapour** | Ligne Circle (2026) + NSL, EWL, NEL, DTL, TEL | 6 lignes · 42 *(100 arrêts)* | Rivières Singapour/Kallang · Marina Bay · Sentosa |
| **Londres** | Ligne Circle + 11 lignes (Central, Elizabeth, DLR, etc.) | 12 lignes · 44 *(97 arrêts)* | Tamise · Regent's Canal |
| **Berlin** | Ringbahn du S-Bahn + U1–U9, Stadtbahn, S15 (2026) | 14 lignes · 47 *(123 arrêts)* | Spree · Landwehrkanal & canal Berlin-Spandau |
| **Delhi** | Anneau ligne rose (2026) + Jaune, Bleue, Rouge, Airport Exp. | 7 lignes · 46 *(96 arrêts)* | Yamuna |
| **Madrid** | Ligne 6 circulaire + Lignes 1–5, 7, 9, 10 & Ramal | 10 lignes · 42 *(73 arrêts)* | Manzanares |
| **New York** | Anneau assemblé 7 / G / A·C + axes Manhattan & Ferry | 8 lignes · 44 *(59 arrêts)* | East River · Newtown Creek |
| **Mexico** | Anneau assemblé lignes 7·6·5·9 + Lignes 1, 2, 3, 4, 8, B | 7 lignes · 45 *(81 arrêts)* | Lacs de Chapultepec |
| **Bangkok** | Boucle ligne bleue MRT + BTS Sukhumvit/Silom, ARL & bateau | 6 lignes · 45 *(62 arrêts)* | Chao Phraya |
| **Paris** | Boucle assemblée Métro 2·6 + Lignes 1, 3, 4, 5, 10, 14 | 7 lignes · 46 *(106 arrêts)* | Seine · Île de la Cité / Saint-Louis / Cygnes |
| **Riyad** | Anneau assemblé Bleue·Orange·Violette + Rouge & Verte | 3 lignes · 42 *(51 arrêts)* | — |
| **Le Caire** | Anneau est (L. 3 + LRT + Monorail) & anneau du Nil + BRT | 4 lignes · 47 *(64 arrêts)* | Nil · Îles de Gezira & de Roda |
| **Casablanca** | Anneau assemblé Casa Tramway T1·T2·T4 + T2, T3, T4 | 4 lignes · 42 *(57 arrêts)* | Côte atlantique & port |
| **São Paulo** | Anneau assemblé Linhas 4·9·5·1 + Linhas 2, 3, 10 & 17 | 8 lignes · 41 *(52 arrêts)* | Rio Pinheiros & Rio Tamanduateí |
| **Sydney** | Anneau assemblé M1·T9·T3·T6 + T1, T2, L1 & Ferry F3 | 5 lignes · 48 *(82 arrêts)* | Port Jackson · Middle Harbour · Cockatoo Island |
| **Santiago** | Boucle L1·L4·L4A·L2 + L2N, L3, L5, L6 | 6 lignes · 42 *(64 arrêts)* | Río Mapocho |
| **Taipei** | Boucle Y·A·O·G + BL, R, G, BR | 7 lignes · 44 *(67 arrêts)* | Rivières Tamsui, Xindian et Keelung |
| **Milan** | Boucle des trams 9 · 10 + métro M1, M2, M3 et M4 | 5 lignes · 42 *(66 arrêts)* | Darsena · Naviglio Grande et Naviglio Pavese |

*Chaque ville comprend 11 à 15 zones de couleur et 32 cartes événements ; les nombres entre parenthèses incluent les arrêts intermédiaires omis (points).*

</details>

---

## 🏗️ Architecture

Metro Marble suit une **architecture hexagonale** (voir [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)) :

- `src/core/` — Moteur de jeu TypeScript pur et déterministe, **sans aucune dépendance UI/IO** (frontières `PlayerPort` / `PresentationPort`). S'exécute à l'identique dans le navigateur et dans les simulations Vitest sous Node.js.
- `src/maps/` — Définitions de villes `CityMapSpec` pilotées par les données (`seoul/`, `tokyo/`, `beijing/`, `moscow/`, `singapore/`, `london/`, `berlin/`, `delhi/`, `madrid/`, `newyork/`, `mexicocity/`, `bangkok/`, `paris/`, `riyadh/`, `cairo/`, `casablanca/`, `saopaulo/`, `sydney/`, `santiago/`, `taipei/`, `milan/` — chacune avec un `<city>Map.ts` + un `<city>I18n.ts`).
- `src/ai/` — `LocalAiAdapter`, qui implémente `PlayerPort`.
- `src/multiplayer/` — Salles hôte/invité Ably Realtime et `RemotePlayerAdapter`.
- `src/ui/` — Scène 3D React Three Fiber, accueil avec globe 3D, HUD adaptatif mobile/tablette/ordinateur, fenêtres d'échange, de graphiques et de manuel.
- `src/audio/` — Moteur hybride de musique et d'effets sonores Web Audio.

---

## 🚀 Démarrage rapide

```bash
npm install
npm run dev       # Serveur de développement local sur http://localhost:5173
```

Les modes solo et spectateur 4 IA fonctionnent immédiatement, sans aucune clé d'API.

### Facultatif : multijoueur en ligne (Ably)
Pour héberger ou rejoindre des salles en ligne en local, créez un fichier `.env.local` (ne le commitez jamais) :

```env
ABLY_API_KEY=your_ably_api_key_here
```

Les clients navigateur s'authentifient via `/api/ably-token` (`api/ably-token.ts` sur Vercel, middleware de développement Vite en local), si bien que `ABLY_API_KEY` n'arrive jamais dans les bundles client.

---

## 🧪 Commandes de vérification

```bash
npm test          # Vitest : tests unitaires, cours d'eau, replays et invariants sur 10 parties en auto-jeu
npm run build     # Vérification TypeScript stricte + build de production Vite
npm run bridge    # Passerelle HTTP locale pour agents (:5174), pour tester des agents externes
```

---

## 🗺️ Données et crédits

| Données | Source | Licence |
|---|---|---|
| Cours d'eau, littoraux et nœuds de stations | [OpenStreetMap](https://www.openstreetmap.org/copyright) (© OpenStreetMap contributors) · [Wikidata](https://www.wikidata.org/) | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) · CC0 |
| Terres émergées du globe 3D | [Natural Earth](https://www.naturalearthdata.com/) (`world-atlas`) | Domaine public · ISC |
| Polices | Famille Noto Sans (Google Fonts) | SIL Open Font License |

<details>
<summary>Détails des attributions OpenStreetMap et Wikidata par ville</summary>

Les tracés des rivières de Moscou (Moskova, Iaouza), les voies d'eau de Londres (Tamise, Regent's Canal), les voies d'eau de Berlin (Spree, Landwehrkanal, canal de navigation Berlin-Spandau), le tracé de la Yamuna à Delhi, le tracé du Manzanares à Madrid, les voies d'eau de New York (East River, Newtown Creek), les lacs de Mexico (lac de Chapultepec, Grand lac), le tracé du fleuve à Bangkok (Chao Phraya, avec les embarcadères du bateau express), le tracé du fleuve à Paris (la Seine, avec l'île de la Cité, l'île Saint-Louis et l'île aux Cygnes), les positions des stations de Riyad (relations des lignes du métro de Riyad, vérifiées avec Wikidata), le tracé du Nil et les positions des stations du Caire (le Nil avec les îles de Gezira et de Roda, et les nœuds des stations, vérifiés avec Wikidata), la côte et les arrêts de tramway de Casablanca (le littoral atlantique avec le port, et les arrêts des relations de lignes du tramway de Casablanca), les rivières et positions des stations de São Paulo (les axes du Rio Pinheiros et du Rio Tamanduateí et les nœuds d'arrêt des Linhas 9, 10 et 17 ; positions des stations du Metrô vérifiées avec Wikidata), le port et les stations de Sydney (Port Jackson et Middle Harbour avec Cockatoo Island, et les stations des relations de lignes de trains, de métro, de train léger et de ferry), la rivière de Santiago (Mapocho), les rivières de Taipei (Tamsui, Xindian, Keelung et Dahan), les canaux et les stations de Milan (Darsena, Naviglio Grande et Naviglio Pavese, et les stations des relations des tramways 9/10 et du métro M1–M4), la géométrie des eaux de Singapour (rivières Singapour et Kallang, réservoir de Marina, littoral sud, Sentosa et Pulau Brani) et le littoral du port de Tokyo (canaux, de Tsukishima à Wakasu, brise-lames central ; ajusté à la disposition des stations) sont issus des données d'OpenStreetMap. Le jeu affiche également ce crédit sous la carte 2D complète et dans le manuel chaque fois que l'une de ces cartes est utilisée.

</details>

*Les noms de stations, les noms de lignes et les couleurs de lignes renvoient aux réseaux réels à titre de repère uniquement. Metro Marble est un projet indépendant, ni affilié à un exploitant de transport ni approuvé par l'un d'eux ; les noms d'exploitants des joueurs sont fictifs.*

---

## 💬 Retours

Un bug, une traduction maladroite ou une station qui ne correspond pas au vrai réseau ? **Signaler un problème** dans le jeu (barre du haut ou onglet « Commandes et en ligne » du manuel) ouvre un [formulaire de ticket GitHub](https://github.com/kimhono97/metro-marble/issues/new/choose) avec la version, la ville, la langue et l’appareil déjà renseignés. Les questions et les idées sont aussi les bienvenues, dans n’importe quelle langue.

---

## 📄 Licence

Le code source est publié sous licence MIT — voir [LICENSE](./LICENSE). Les données tierces conservent leur propre licence (voir Données et crédits ci-dessus).
