# 🚇 Metro Marble

[English](./README.md) | [한국어](./README.ko.md) | [日本語](./README.ja.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Русский](./README.ru.md) | [Deutsch](./README.de.md) | [हिन्दी](./README.hi.md) | [Español](./README.es.md) | [ไทย](./README.th.md) | **Français** | [العربية](./README.ar.md) | [Português](./README.pt.md)

Un **jeu de plateau de métro en 3D sur une géographie réelle**, réalisé avec **TypeScript, React, Three.js (React Three Fiber) et Ably Realtime**, et déployé sous forme de PWA installable.

🌐 **Démo en ligne** : https://metro-marble.vercel.app/

---

## ✨ Fonctionnalités principales

- **Plateaux de métro 3D sur une géographie réelle (Séoul · Tokyo · Pékin · Moscou · Singapour · Londres · Berlin · Delhi · Madrid · New York · Mexico · Bangkok · Paris · Riyad · Le Caire · Casablanca · São Paulo · Sydney)** :
  - **Séoul** : ligne circulaire 2 + 12 lignes intérieures (**13 lignes · 46 stations de correspondance jouables · 12 zones de couleur · 32 cartes**), avec le fleuve Han et le Saetgang.
  - **Tokyo** : ligne circulaire JR Yamanote + 15 lignes Metro, Toei, Chuo-Sobu, Yurikamome et Rinkai (**16 lignes · 56 stations de correspondance jouables · 152 arrêts au total · 15 zones de couleur · 32 cartes**), avec la Sumida, la baie de Tokyo et 5 îles artificielles (Odaiba, Ariake, Toyosu, Tsukishima, Tennozu Isle).
  - **Pékin** : double boucle de la ligne 10 (extérieure) et de la ligne 2 (intérieure) + 10 lignes radiales et transversales (**12 lignes · 50 stations de correspondance jouables · 133 arrêts au total · 14 zones de couleur · 32 cartes**), avec la rivière Tonghui et les lacs Beihai et Zhongnanhai.
  - **Moscou** : double boucle du MCC (ligne 14, extérieure) et de la Koltsevaïa (ligne 5, intérieure) + 9 lignes radiales (**11 lignes · 49 stations de correspondance jouables · 85 arrêts au total · 14 zones de couleur · 32 cartes**), avec la Moskova et la Iaouza.
  - **Singapour** : boucle de la ligne Circle (bouclée en 2026) et son antenne de Dhoby Ghaut + lignes Nord–Sud, Est–Ouest, Nord-Est, Downtown et Thomson–East Coast (**6 lignes · 42 stations jouables · 100 arrêts au total · 12 zones de couleur · 32 cartes**), avec les rivières Singapour et Kallang, Marina Bay, le détroit de Singapour, Sentosa et Pulau Brani.
  - **Londres** : boucle de la ligne Circle + lignes Central, Bakerloo, Victoria, Northern (deux branches), Piccadilly, Jubilee, Elizabeth, Waterloo & City, District, DLR et Hammersmith & City (**12 lignes · 44 stations jouables · 97 arrêts au total · 12 zones de couleur · 32 cartes**), avec la Tamise et le Regent's Canal.
  - **Berlin** : boucle de la Ringbahn du S-Bahn + U1 à U9, la Stadtbahn, le tunnel nord–sud S1/S2 et la S15 (ouverte en 2026) (**14 lignes · 47 stations jouables · 123 arrêts au total · 13 zones de couleur · 32 cartes**), avec la Spree, le Landwehrkanal et le canal de navigation Berlin-Spandau.
  - **Delhi** : anneau de la ligne rose (bouclé en 2026) + lignes jaune, bleue (avec sa branche de Vaishali), rouge, violette et verte (avec sa branche de Kirti Nagar) et l'Airport Express (**7 lignes · 46 stations jouables · 96 arrêts au total · 13 zones de couleur · 32 cartes**), avec la Yamuna.
  - **Madrid** : boucle de la ligne 6 circulaire + lignes 1, 2, 3, 4, 5, 7, 9, 10 et le Ramal Ópera–Príncipe Pío (**10 lignes · 42 stations jouables · 73 arrêts au total · 12 zones de couleur · 32 cartes**), avec le Manzanares.
  - **New York** : anneau extérieur formé des lignes 7, G et A/C (chacune dessinée dans sa couleur) + les axes Lexington, Broadway, 6th Av, 7th Av, L et J/Z et le ferry de l'East River (**8 lignes · 44 stations jouables · 59 arrêts au total · 12 zones de couleur · 32 cartes**), avec l'East River et Newtown Creek.
  - **Mexico** : anneau extérieur formé des lignes 7, 6, 5 et 9 du métro (raccordées à Tacubaya, El Rosario, Instituto del Petróleo et Pantitlán ; chacune dessinée dans sa couleur) + lignes 1, 2, 3, 4, 8 et B (**7 lignes · 45 stations jouables · 81 arrêts au total · 13 zones de couleur · 32 cartes**), avec les lacs de Chapultepec (lac de Chapultepec, Grand lac).
  - **Bangkok** : boucle de la ligne bleue du MRT (son tronçon Tha Phra–Bang Wa formant une ligne à part) + lignes Sukhumvit et Silom du BTS, l'Airport Rail Link et le bateau express du Chao Phraya (**6 lignes · 45 stations jouables · 62 arrêts au total · 13 zones de couleur · 32 cartes**), avec le Chao Phraya.
  - **Paris** : boucle formée des lignes 2 et 6 du métro (raccordées à Charles de Gaulle–Étoile et à Nation ; chacune dessinée dans sa couleur) + lignes 1, 3, 4, 5, 10 et 14 (**7 lignes · 46 stations jouables · 106 arrêts au total · 13 zones de couleur · 32 cartes**), avec la Seine, l'île de la Cité, l'île Saint-Louis et l'île aux Cygnes.
  - **Riyad** : anneau formé des lignes bleue, orange et violette du métro de Riyad (raccordées à KAFD, Qasr Al Hokm et An Naseem ; chacune dessinée dans sa couleur) + les lignes rouge et verte à l'intérieur (**3 lignes · 42 stations jouables · 51 arrêts au total · 12 zones de couleur · 32 cartes**).
  - **Le Caire** : deux anneaux reliés par la ligne 3 du métro — l'anneau est, formé de la ligne 3 (Stade du Caire → Héliopolis → Adly Mansour), du LRT (→ Badr → Cité des arts et de la culture dans la Nouvelle capitale administrative) et du monorail du Nil oriental (→ Nouveau Caire → Nasr City → Stade du Caire), et l'anneau du Nil, formé des lignes 3, 1 et 2 (tous deux dessinés dans la couleur de chaque ligne) + la ligne 3 entre les deux anneaux (Nasser → Attaba → Abbassia → Stade du Caire) et le BRT du périphérique, qui traverse l'anneau est (Adly Mansour → One Ninety) (**4 lignes · 47 stations jouables · 64 arrêts au total · 13 zones de couleur · 32 cartes**), avec le Nil et les îles de Gezira et de Roda.
  - **Casablanca** : anneau formé des lignes T1, T2 et T4 du tramway de Casablanca (raccordées à Okba Ibn Nafii / Moulay Rachid, Abdelmoumen / Anoual et Derb Milan / Hay Tissir ; chacune dessinée dans sa couleur) + T3, T4 et T2 qui le traversent, T3 s'incurvant vers le sud par Sbata (**4 lignes · 42 stations jouables · 57 arrêts au total · 12 zones de couleur · 32 cartes**), avec la côte atlantique et le port. Chaque correspondance du tramway est une paire d'arrêts aux noms différents, réunie en une seule case.
  - **São Paulo** : anneau formé des lignes Linha 4-Amarela, Linha 9-Esmeralda, Linha 5-Lilás et Linha 1-Azul (raccordées à Luz, Pinheiros, Santo Amaro et Santa Cruz ; chacune dessinée dans sa couleur) + la Linha 2-Verde, la Linha 3-Vermelha, la Linha 10-Turquesa et le monorail de la Linha 17-Ouro à l'intérieur (**8 lignes · 41 stations jouables · 52 arrêts au total · 11 zones de couleur · 32 cartes**), avec le Rio Pinheiros et le Rio Tamanduateí. Les noms de stations sont les noms de base du plan officiel ; les sous-titres issus des droits de dénomination sont omis.
  - **Sydney** : anneau formé de Metro M1, T9 Northern, T3 Liverpool et T6 Bankstown (raccordées à Bankstown, Epping, Strathfield et Lidcombe ; chacune dessinée dans sa couleur) + T2 Inner West, le train léger L1 autour de Pyrmont, T1 North Shore par le Harbour Bridge et le ferry F3 sur la Parramatta River (**5 lignes · 48 stations jouables · 82 arrêts au total · 13 zones de couleur · 32 cartes**), avec Port Jackson, Middle Harbour et Cockatoo Island. Barangaroo et Wynyard partagent une case, où T1 et le ferry rejoignent l'anneau.
- **Globe 3D interactif des villes** : choix de la carte sur un globe 3D Natural Earth 110m, sélection automatique de la ville la plus proche par GPS et feuille de route multi-villes (Taipei et d'autres bientôt).
- **Préréglages de règles et options détaillées** :
  - Préréglages : **Classique**, **Rapide** et **Hyper**
  - Règles personnalisables : sens de circulation (`Horaire` / `Antihoraire`), correspondance (`Forcée` / `Au choix` / `Aléatoire`), volatilité du marché (`0 %` / `±20 %` / `±40 %`), fonds de départ, construction (`Monopole requis` / `Libre`) et limite de constructions par tour, intervalle de règlement, **OPA hostile** et **négociation d'échange de stations en tête-à-tête**.
- **1 à 4 joueurs à tour de rôle sur un même appareil, IA attentive aux options (4 niveaux) et spectateur 4 IA** : passez chacun des 4 sièges en humain ou en IA pour jouer à plusieurs sur un seul appareil, affrontez des IA `Novice` / `Facile` / `Normal` / `Difficile`, ou regardez des parties entre 4 IA.
- **Multijoueur en ligne et agents LLM externes** : créez des salles en ligne à code de 6 caractères via Ably Realtime (en mêlant joueurs humains, IA locales et agents LLM externes grâce à [public/agent-help.md](./public/agent-help.md)).
- **Défi du jour** : une partie commune par jour UTC — une ville qui change chaque jour, des règles centrées sur le mode Rapide, une graine et une composition d'IA fixes — avec un record sur l'appareil, une série de jours consécutifs, et un résultat à copier avec un lien pour que vos amis jouent la même partie.
- **Replays 3D déterministes (`metro-marble-replay/v1`)** : replays à graine PRNG avec vitesse de lecture réglable (`0.5×`–`4×`), barre de défilement, export et partage, et graphiques à onglets du patrimoine net et en chandeliers (OHLC).
- **i18n en 13 langues** : prise en charge complète de **English, 한국어, 日本語, 简体中文, 繁體中文, Русский, Deutsch, हिन्दी, Español, ไทย, Français, العربية, Português** pour l'interface, les étiquettes 3D des stations, les cartes, les noms d'exploitants propres à chaque ville et le manuel intégré ; en arabe, l'interface est mise en miroir et se lit de droite à gauche.
- **Moteur audio Web Audio hybride** : partitions en trois actes pour chaque ville (traditionnel → moderne → finale) qui suivent la partie, ou un morceau traditionnel ou moderne fixe au choix, avec prise en charge de vrais enregistrements d'instruments à déposer et des effets sonores procéduraux sans latence pour l'accueil et la partie.

---

## 🏗️ Architecture

Metro Marble suit une **architecture hexagonale** (voir [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)) :

- `src/core/` — Moteur de jeu TypeScript pur et déterministe, **sans aucune dépendance UI/IO** (frontières `PlayerPort` / `PresentationPort`). S'exécute à l'identique dans le navigateur et dans les simulations Vitest sous Node.js.
- `src/maps/` — Définitions de villes `CityMapSpec` pilotées par les données (`seoul/`, `tokyo/`, `beijing/`, `moscow/`, `singapore/`, `london/`, `berlin/`, `delhi/`, `madrid/`, `newyork/`, `mexicocity/`, `bangkok/`, `paris/`, `riyadh/`, `cairo/`, `casablanca/`, `saopaulo/`, `sydney/` — chacune avec un `<city>Map.ts` + un `<city>I18n.ts`).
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

- Les **tracés des rivières de Moscou** (Moskova, Iaouza), les **voies d'eau de Londres** (Tamise, Regent's Canal), les **voies d'eau de Berlin** (Spree, Landwehrkanal, canal de navigation Berlin-Spandau), le **tracé de la Yamuna à Delhi**, le **tracé du Manzanares à Madrid**, les **voies d'eau de New York** (East River, Newtown Creek), les **lacs de Mexico** (lac de Chapultepec, Grand lac), le **tracé du fleuve à Bangkok** (Chao Phraya, avec les embarcadères du bateau express), le **tracé du fleuve à Paris** (la Seine, avec l'île de la Cité, l'île Saint-Louis et l'île aux Cygnes), les **positions des stations de Riyad** (relations des lignes du métro de Riyad, vérifiées avec [Wikidata](https://www.wikidata.org/), CC0), le **tracé du Nil et les positions des stations du Caire** (le Nil avec les îles de Gezira et de Roda, et les nœuds des stations, vérifiés avec Wikidata), la **côte et les arrêts de tramway de Casablanca** (le littoral atlantique avec le port, et les arrêts des relations de lignes du tramway de Casablanca), les **rivières et positions des stations de São Paulo** (les axes du Rio Pinheiros et du Rio Tamanduateí et les nœuds d'arrêt des Linhas 9, 10 et 17 ; positions des stations du Metrô vérifiées avec Wikidata, CC0), le **port et les stations de Sydney** (Port Jackson et Middle Harbour avec Cockatoo Island, et les stations des relations de lignes de trains, de métro, de train léger et de ferry), la **géométrie des eaux de Singapour** (rivières Singapour et Kallang, réservoir de Marina, littoral sud, Sentosa et Pulau Brani) et le **littoral du port de Tokyo** (canaux, de Tsukishima à Wakasu, brise-lames central ; ajusté à la disposition des stations) sont issus des données d'[OpenStreetMap](https://www.openstreetmap.org/copyright) — © OpenStreetMap contributors, disponibles sous licence [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Le jeu affiche ce crédit sous la carte complète et dans le manuel chaque fois que l'une de ces cartes est utilisée.
- Les **terres émergées du globe** proviennent de [Natural Earth](https://www.naturalearthdata.com/) (domaine public) via le paquet `world-atlas` (ISC).
- **Polices** : famille Noto Sans (SIL Open Font License), chargée depuis Google Fonts.
- Les noms de stations, les noms de lignes et les couleurs de lignes renvoient aux réseaux réels à titre de repère uniquement. Metro Marble est un projet indépendant, ni affilié à un exploitant de transport ni approuvé par l'un d'eux ; les noms d'exploitants des joueurs sont fictifs.

---

## 💬 Retours

Un bug, une traduction maladroite ou une station qui ne correspond pas au vrai réseau ? **Signaler un problème** dans le jeu (barre du haut ou onglet « Commandes et en ligne » du manuel) ouvre un [formulaire de ticket GitHub](https://github.com/kimhono97/metro-marble/issues/new/choose) avec la version, la ville, la langue et l’appareil déjà renseignés. Les questions et les idées sont aussi les bienvenues, dans n’importe quelle langue.

---

## 📄 Licence

Le code source est publié sous licence MIT — voir [LICENSE](./LICENSE). Les données tierces conservent leur propre licence (voir Données et crédits ci-dessus).
