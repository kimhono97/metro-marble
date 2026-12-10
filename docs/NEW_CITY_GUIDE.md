# Adding a City Map — Working Guide

How to add a new city to Metro Marble, distilled from the Seoul → Berlin maps. AGENTS.md holds the
invariants; this guide holds the workflow, the design rules behind them, and what went wrong
before. Read AGENTS.md and docs/ARCHITECTURE.md first. Use the most recent map as the worked
example (Berlin: `src/maps/berlin/`, commits `b1614e7` → `4f2b4dd`, including a new locale; New
York: `src/maps/newyork/` and Mexico City: `src/maps/mexicocity/`, stitched rings with no new
locale; Bangkok: `src/maps/bangkok/`, a self-crossing loop with a new locale; Paris: `src/maps/paris/` and
Riyadh: `src/maps/riyadh/`, stitched rings with new locales, Riyadh's right-to-left; Cairo:
`src/maps/cairo/`, two loops side by side on a radial log projection, and Casablanca:
`src/maps/casablanca/`, a stitched tram ring, both with no new locale).

---

## 1. Workflow and approval gates

Talk to the user in Korean. Stop for approval at each gate.

1. **Choose the city** (gate): compare 2–3 candidates from the globe's `upcoming` list
   (`src/ui/lobby/GameSetupScreen.tsx`) against §2 and recommend one. Check §10 for earlier notes.
2. **Design** (gate): show the design before writing the map — §3 lists what it contains.
3. **Build and verify**: map data, locales, BGM, tests, benchmark, QA (§4–§8).
4. **Docs and commits** (§9). Push only when the user says so.

Long experiments and side sessions report intermediate results at each milestone.

## 2. Candidate criteria

| Criterion | What to check |
|---|---|
| Loop | The engine needs one closed loop (`isLoop`). A single real loop line is best. Since 2026-11-30 a ring stitched from 2–4 real lines is allowed when every joint is a real interchange and lines cross the inside of the ring; trams, light rail, cable cars and ferries may serve as ring segments or crossing lines. Each segment keeps its own official colour. A ring whose inside nothing crosses is rejected (Rome). |
| Terminus rule | Every non-loop line must end on the loop or at an interchange — `MapGraph` has no dead-end turnback. Count the board **after** cutting dead-end branches. |
| Language cost | A city whose official language is not yet a locale adds one (§6). This is the largest single cost; include it in the comparison. |
| Water and terrain | Rivers, bays, islands; stations on floodplains or piers need care. |
| Data | Wikidata coverage, stations opening soon, renamed stations, unpublished line colours. |
| Density and width | Dot-per-cell ratio within the terminus-rule range; board half-width. |
| Readability work | How many interchanges crowd the centre. |
| Fun | Route choice inside the loop (number of crossing lines), landmarks, theme. |

Reference figures (dots per cell / board half-width x):

| Seoul | Tokyo | Beijing | Moscow | Singapore | London | Berlin | Delhi | Madrid | New York | Mexico City | Bangkok | Paris | Riyadh | Cairo | Casablanca |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1.61 / 19 | 1.71 / 17 | 1.66 / 18 | 0.73 / 19 | 1.38 / 29 | 1.20 / 29 | 1.62 / 22 | 1.09 / 20 | 0.74 / 15 | 0.34 / 13 | 0.80 / 21.5 | 0.38 / 23 | 1.30 / 21.5 | 0.21 / 18 | 0.36 / 21.8 | 0.36 / 16.5 |

Cities whose central stations are nearly all interchanges come out low; wedges outside the loop
add dots but widen the board.

## 3. Design contents (gate 2)

- Line ranges with the reason for each terminus; cells and dots; dot density.
- A prototype run (projection + relaxation + dot interpolation, §5) with board extent and the
  number of readability violations, and the nudges or structural cells expected.
- Zones (12–15, four-station zones allowed), 4 hubs, 2 landmarks, provisional HQs (fixed by scan).
- 32 cards (16 News, 16 Notice) whose effects mirror the existing decks 1:1.
- Data sources, line colours (with substitutes), BGM direction (base theme + three acts).
- Daily challenge: give the new map a `dailySince` date (the first UTC day after the release),
  so the city joins the rotation in a new era and earlier dates keep their games
  (`src/core/daily.ts`). `DAILY_CHALLENGE_VERSION` only changes when the rules mapping or seed
  formula changes. Set the final date when the push date is known.

## 4. Map data (`CityMapSpec`)

- Real lat/lng for every station, dots included; official line colours; `isLoop`; deeds;
  `geoCenter`; display-only `currency`; `nativeLocale`; `operatorNames`; `bgm` (theme, acts,
  actStyles); `waterways` / `waterBodies` / `islands`; `attributions`.
- **Interchange complexes** under different names become one cell with a representative name. The
  cell sits at the centroid of the merged platforms; on the loop it keeps the loop stop's
  coordinates (Berlin: Messe Nord/ZOB absorbs the U2's Kaiserdamm). On a tram network where no two
  lines share a stop, every interchange is such a pair (Casablanca: ten official correspondences,
  each one cell at the centroid of its two stops).
- **Shared track** is drawn once (London Circle, Berlin Stadtbahn S3/S5/S7/S9 and the U1/U3 trunk).
- **Dark official colours** that vanish on the board get a lighter substitute with a comment
  (London Northern line, Berlin U5 / S2). Pick a distinguishable colour when several official
  colours would clash on the same stretch. A colour nobody publishes gets a provisional value and
  an ISSUES entry (ISS-047, S15).
- **Fictional operators**: never a real brand; add the city's real operators to
  `REAL_OPERATOR_BRANDS` in `tests/map-i18n.test.ts`.
- **Distance from the original board game**: if the city has a famous edition, do not copy its
  colour groups, station sets or card wording (London kept Oxford Circus and Bond Street apart;
  Berlin's go-to-hub card points at Alexanderplatz, not the Hauptbahnhof).
- **Stitched ring**: keep it one `isLoop` line and list its real lines as render-only `segments`
  (`from` station, name, official colour); the scene, full map, inspector badges and route chips
  then draw and name each stretch separately (New York 7 · G · A/C, Mexico City 7 · 6 · 5 · 9,
  Casablanca tram T1 · T2 · T4, `src/ui/lineSegments.ts`). A line or segment can also carry a
  render-only `mode` (`TransitMode`; `metro` when absent, a segment overrides its line) that the
  2D and 3D boards and the route chips draw by kind; tag every tram, LRT, monorail, BRT and ferry
  line (Cairo, Casablanca, London DLR, the New York and Bangkok ferries). Game logic never reads it.
- **Self-crossing loop** (Bangkok's ρ-shaped Blue Line): only the closed loop is `isLoop`; the tail
  beyond the crossing station is a separate non-loop line ending there, so no engine change is
  needed. A river boat service can be a crossing line like any other (Bangkok's Chao Phraya boat).
- **River with inhabited islands** (Paris's Seine): water bodies + `islands` rather than a ribbon,
  so a station can stand on its island (Cité); the keep-on-land pass skips island stations.
- **Radial log projection** (Cairo): a station r km from downtown lands A·ln(1 + r/B) world units
  out on its true bearing (A = 11, B = 3 km), which keeps a dense 5 km core and a satellite city
  50 km out on one board. Water bodies and islands go through the same projection, so a
  non-linear projection needs no special handling.
- **Two loops side by side** (Cairo's east loop and Nile ring, joined by Line 3), not nested as in
  Beijing and Moscow, work for the engine: a line end enters the first loop in `lines` order
  that contains the station.
- **Movement traps** on a map with more than one loop: run a forced-turn reachability check over
  every (cell, line, direction) departure state. On Cairo a one-stop Line 1 chord Sadat – Nasser
  made the clockwise forced right turn at Nasser always point back into the Nile ring, and
  Attaba's right turn led to Nasser: 24 states could never return to the main loop. Dropping the
  chord fixed it (test in `tests/core.test.ts`). On a junction cell the forced turn always takes
  another line (the arrival line is excluded), so a stop at Cairo Stadium always leaves the east
  loop for Line 3 west, and a stop at One Ninety always takes the BRT.
- **City craft outside the map module** (tests enforce these): two decorative 3D landmarks in
  `CITY_LANDMARKS` with `LANDMARK_NAMES` in every locale (`src/ui/scene/CityLandmarks.tsx`, each
  ≥ 1.0 from a cell), a night accent in `CITY_NIGHT_ACCENT` (`sceneAtmosphere.ts`) distinct from
  the other cities, and an arrival chime in `cityChimes.ts`.
- Register the map in `src/maps/index.ts` and remove its pin from `upcoming`.

## 5. Geometry and readability

- Dots are drawn on the straight line between kept cells. Long spans with many dots, or real
  routes that bend, put dots on other stations, tracks or water.
- **Fix structurally first**: add an intermediate cell to bend the route (London Poplar and
  Ladbroke Grove, Berlin Spittelmarkt). Two lines running side by side between the same cells put
  their dots on the same spot — separate them with nudges (Berlin U1 / U2).
- **Then nudge**: a per-map `*_READABILITY_NUDGES` table applied last (dots ≤ 1.0, cells ≤ 0.5
  world units). Nudges run after the river push, so a nudge can move a dot into a canal (Berlin
  Anhalter Bahnhof) — re-run the water check after every nudge change.
- Dots that fall in a water body are pushed to the shore (`pushOutOfWaterBodies` in
  `singaporeMap.ts`).
- Check with `npx tsx scripts/map-readability-check.ts --map <id> --nudges <ID>_READABILITY_NUDGES`
  (`--pos id …` prints positions). It applies the per-city test thresholds to the whole map:
  dot–dot 0.95, cell–dot 1.15, foreign track 0.33 (dot) / 0.55 (cell), water, nudge limits. The
  Tokyo test only checks its nudged central nodes, so Tokyo reports older off-centre crowding.
- **Short branches**: a train enters a branch only by starting a move at its interchange, and a
  move is 2–12 steps, so a cell one stop into a branch is never a stop and a cell two stops in
  only on a roll of 2. São Paulo's Brigadeiro (Linha 2, three stops) and Chucri Zaidan (Linha 17)
  saw 0.01–0.05× the mean stops as cells and became dots. Keep branch cells three or more stops
  from both ends, or draw the stations as dots.
- Before the map exists, prototype the same pipeline in a scratch script to size the board and
  count violations for the design.
- 2D labels are a separate check: long French labels in Casablanca's dense tram centre overlapped
  in the 2D map in five locales; a random search over nudges of ≤ 0.5 per cell, scored by the
  label solver and the readability checks together, cleared them.

## 6. Locales

Every new string, station, line, zone, card, operator name and globe entry exists in every active
locale (`tests/map-i18n.test.ts`). A city whose official language is not yet supported adds:

- the message catalog (`src/i18n/messages/<code>.ts`), `LocaleCode`, `AVAILABLE_LOCALES`, browser
  tag mapping, and the currency branch of `formatCurrency` (with a test);
- the manual (`MANUAL_CONTENT` in `GameManualModal.tsx`) and lobby fallback operator names;
- the new language in every existing map's i18n (stations, lines, zones, cards, operators,
  waterways, BGM act styles);
- `README.<code>.md` and the language links in every README.
- for a locale added after maps exist, the other maps can take it through id-keyed tables
  (`src/maps/localeOverlay.ts`) instead of another positional slot — two locales added in parallel
  then merge without touching each other's lines (`ar` did this; `fr` took positional slots).
- **Right-to-left** (`ar`): `<html dir>` follows `isRtlLocale()`; mirror UI chrome with CSS
  logical properties, never the geographic views (3D, 2D full map, globe, charts) — their labels use
  per-label `unicode-bidi: plaintext` / SVG `direction="rtl"` with swapped `text-anchor`. No
  letter-spacing for Arabic; `Intl` tag `ar-u-nu-latn` (plain `ar-SA` gives Arabic-Indic digits and
  the Hijri calendar). Capture every screen before/after in an LTR locale too.

Before translating, fix a **glossary** and one **canonical text per card effect** and give both to
every translator; the Berlin round produced three German variants of the same card text that had
to be unified afterwards. Use the place names and terms the catalog uses (exonyms like Tokio,
Peking; local transliteration rules such as Duden for Russian).

## 7. Balance and AI gate

- Price order: do not put the top zone on a crowded loop segment (Singapore v1 reached 19.6% Hyper
  bankruptcy, Delhi v1 18.4% with its two dear ring zones; counting stops per zone in a Hyper self-play run
  shows which zones to soften). With all-three-station zones monopolies complete early — start developed rents at
  80% and lower them further for busy zones.
- **HQs**: scan every ordinary loop street, then pick six near a 25% win rate, spread round the
  loop. Very connected stations (five-line interchanges) get strong under choice transfers.
  - `npx tsx scripts/hq-scan.ts --map <id> --games <multiple of candidates>` (all loop streets),
    `--hqs a,b,…` to try a set; neither edits the map.
  - ~80 games per candidate carries about ±5 pp of noise; confirm a choice with seeds 1–3.
  - Six HQs interact: a station that scans near 25% among all candidates can win far more in the
    final six (Delhi's Punjabi Bagh West: 35% in the scan, 48–59% in Speed in two sets). Compare
    two or three candidate sets with `--hqs` before settling.
- **Benchmark** (always in the background; answer progress questions from
  `docs/qa/balance-progress.txt`):
  `npx tsx scripts/balance-benchmark.ts --maps seoul,beijing,moscow,singapore,london,berlin,<city> --games 200 --json docs/qa/balance-<city>-v1.json`
  Compare traffic CV, HQ fairness (max deviation), the AI ladder (monotonic, each step ≥ 5 pp) and
  bankruptcy against the other maps on the same seed.
- A single outlier (a ladder step, a bankruptcy rate) is re-run on seeds 1–3 and judged on the
  mean. Berlin dropped below 5 pp on a different step in each seed while every step averaged ≥ 9 pp.
- **Landing magnets** on low-dot boards: the cell right after a dot collects the stops of
  trains that would have stopped on the dot (Riyadh's King Fahad Library got 3.4–3.8× the mean
  stops in clockwise presets). Measure stops per cell before pricing; make the strongest magnets
  hubs or landmarks and keep them out of the top zones and the HQ candidates (Riyadh v1, top zone on
  the busy Blue north, had 28–31% Speed bankruptcy and one HQ at 48–77%). Crossing lines inside a
  stitched ring can be very quiet: Casablanca's inner tram lines see 0.1–0.3× the mean stops while
  the cells right after a ring dot see 1.8–2.5×; Cairo's Line 3 link sees 0.1–0.3× and its BRT ≤ 0.1×.
  Price accordingly: cheap magnets, dear quiet lines (as Riyadh).
- **Rent by level**: in free-build presets (Speed, Hyper) medium builds to level 2 and strong to
  level 3; under monopoly rules they build higher. Tuning level 4–5 rents moves Classic / Trade /
  Takeover without touching Speed / Hyper (Paris: levels 2–3 at 80%, 4–5 at 100%).
- Record anything left open (e.g. ISS-050, Berlin's east–west HQ tilt) in docs/ISSUES.md.

## 8. Tests, build and QA

- `tests/core.test.ts`: a per-city block like Berlin's — counts, loop and HQs, termini are
  interchanges, no station in water, CW/CCW exhaustive walks, a 4-AI game with deterministic
  replay (and each ranking entry's `hqStationId`), whole-map readability.
- `tests/map-i18n.test.ts`: the city in the "localized in full" list, real brands, currency format
  for a new locale. `tests/bgm.test.ts` covers the acts once the map points at them.
- `npm test` and `npm run build`. The build must not warn: the app chunk is ~610 kB, each city has its
  own `maps-<city>` chunk (50–95 kB) and the manual loads on demand. Split, do not raise the limit (AGENTS.md §2.7).
- User-visible text includes `aria-label` and `title` (ISS-048 was a hardcoded manual button).
- QA, kept under `docs/qa/` and never committed:
  - `node scripts/qa-map-spots.mjs <dir> --map <id> --lang <code> <names…>` — take the "before"
    set before nudging, then the "after" set;
  - `node scripts/qa-capture.mjs <dir> --lang <code> --map <id>` — 390×844, 768×1024, 1280×800.
  - Headless Chrome renders with SwiftShader, so the `auto` graphics preset resolves to low and
    hides the 3D landmarks. To see them, set localStorage `metro-marble-graphics-prefs-v1` to
    `{"preset":"high"}` in an init script.

## 9. Docs, commits and release

- Docs: ARCHITECTURE (map list, diagram, directory layout), the seven READMEs (map summary, OSM
  credit, roadmap example, language links), `public/agent-help.md` (map id table, money format,
  naming language), `scripts/agent-bridge.ts` `/help`, docs/ISSUES.md. Check other sessions'
  branches before taking the next ISS number — two sessions once both used ISS-047.
- Commits by logical unit, in this order when a locale is added: locale core + catalog + manual,
  existing maps' translations, BGM, the map itself, balance, perf / fixes, docs.
- Release (only when asked): `npm version X.Y.0 --no-git-tag-version`, add the tag to the AGENTS.md
  list, `chore(release)` commit, `git tag -a`, `git push origin main vX.Y.0`. A new city is a minor
  version.
- Merges requested by other sessions wait for the user's approval.

## 10. Data sourcing and environment notes

- **Wikidata** (CC0): query stations with `SERVICE wikibase:box` plus `P81` (connecting line) or
  `P16` (network); `P131*` timed out. Line colours from `P465`. Check renamed stations
  (Mohrenstraße → Anton-Wilhelm-Amo-Straße), stations opening soon (confirm the date), and
  duplicate-coordinate errors against Wikipedia (Singapore Sungei Bedok).
- **OpenStreetMap** (ODbL): fetch waterways with Overpass (back off and retry when busy), chain the
  ways, simplify with Douglas–Peucker (~0.0006°); locks can split a river into two chains. Credit
  in code comments and the map's `attributions`. For a relation's geometry (Chapultepec's lakes),
  query the relation itself with `out geom`; `out tags geom` on a bbox query returns relations
  without member geometry. When Overpass is overloaded, the OSM API (`nodes.json?nodes=` for a line
  relation's stop positions) and Wikidata SPARQL are reliable fallbacks (Riyadh), as is
  `relation/<id>/full.json`, which returns a route relation with all its stops (Casablanca).
  Cairo's BRT has no route relation in OSM; its stops are nodes tagged only `network=BRT` — use
  Overpass `out body` / `out geom`, not `out tags`, to get their coordinates.
- **Check names and positions across sources**: Wikidata duplicates the LRT coordinates of El
  Shorouk, New Heliopolis and Badr (use OSM); OSM keeps planning names for the New Cairo monorail
  stations (use the opening list); OSM lacks Casablanca's Driss El Harti / Idriss El Allam (placed
  where the T3 and T4 tracks meet) and names T4's east end "Attacharouk" where the official map
  has Zone industrielle. Wikidata SPARQL is rate-limited (about one request a minute).
- **Official network map PDFs** are often vector: read line colours from the drawings (PyMuPDF
  `get_drawings`) and names from a high-DPI render (Casablanca).
- **Background runs**: use the tool's background mode; a shell `&` dies with the shell.
- **Missing `tsx`**: if `node_modules/.bin` vanished (another session's worktree cleanup once wiped
  it), run `npm rebuild`. Never junction `node_modules` into a temporary worktree.
- **Line endings**: most files are CRLF in the working tree but stored as LF
  (`core.autocrlf=true`). When staging partial content with `git hash-object`, convert to LF first,
  and check `git diff --cached --stat` for whole-file diffs. Write non-ASCII edit scripts to a file
  and run them with `python -X utf8`; heredocs mangle non-ASCII text.

## 11. Candidate notes (as of 2026-12-02)

Every pin on the globe must have at least one ring that works under §2. The ring named for each
pin below is the evidence; re-check it before the design gate, and remove a pin whose ring stops
working. Station lists, interchanges, risks, sources and the sizing reference (cells, dots, loop
length of the shipped maps) are in [CITY_CANDIDATES.md](CITY_CANDIDATES.md).

**Shipped**
- **Taipei** (no new locale, `zh-TW`): Circular · Airport MRT · Zhonghe–Xinlu · Songshan–Xindian
  ring stitched at New Taipei Industrial Park, Sanchong, Guting and Dapinglin (29 ring stops: 25
  cells + 4 dots) + Bannan, Tamsui–Xinyi, Songshan–Xindian, the Zhonghe and Xinzhuang branches and
  the Airport MRT link inside, with Bannan and the Wenhu Line closing an east lobe at Nangang
  Exhibition Center and Daan; 44 cells / 23 dots, 12 zones (two of four), the Tamsui, Xindian,
  Keelung and Dahan rivers (OSM), Taipei 101 and Presidential Office Building 3D landmarks.
  Forced turns on this ring always point inward, so the east lobe and the centre are quiet (0.4–0.7×
  the mean stops) and sit in the dear zones; Xingtian Temple (the cell after a ring dot) is the
  landmark. The real Circular north, south and east sections (2031–2034) would replace the ring.
- **Milan** (+ `it`): tram 9 · 10 ring round the Bastioni, joined at Piazza XXIV Maggio and Viale
  Monte Santo (46 ring stops: 22 cells + 24 dots) + Metro M1, M2, M3 and M4 crossing inside, M2 and
  M3 both ending at Centrale off the ring; 42 cells / 24 dots, 12 zones, the Darsena basin and the
  Naviglio Grande / Pavese (OSM), Duomo and Bosco Verticale 3D landmarks. Street-pair tram stops
  250–300 m apart became dots; the cell takes the leading street. Zone prices follow measured stops
  (busy ring zones cheap, quiet inner Metro zones dear), not the zone letters. Coni Zugna, the M4
  terminus right after two ring dots, drew 3.3× the mean stops and won ~53% as an HQ: it became a
  hub (San Babila a street), which brought the 20-street HQ scan spread from 34 to 10 pp. HQs on
  Metro interchanges ran away under choice transfers (Repubblica 82% in Hyper), so the six HQs are
  plain ring streets. Open: tram 10 colour (ISS-096), Italian review (ISS-097), AI ladder gaps
  and Hyper HQs (ISS-098).
- **Santiago** (no new locale, `es`): L1 · L4 · L4A · L2 ring stitched at Los Héroes, Tobalaba,
  Vicuña Mackenna and La Cisterna (39 ring stops: 23 cells + 16 dots) + L2 North (historic centre),
  L3, L5, L4 South connector and L6 crossing inside; 42 cells / 22 dots, 12 zones, Río Mapocho
  (OSM), Costanera Center and Palacio de La Moneda 3D landmarks.
- **Cairo** (v0.13.0, no new locale): two loops side by side joined by Line 3. The east loop is the
  main loop (39 stops: 25 cells + 14 dots), stitched from Line 3 (Cairo Stadium → Heliopolis →
  Adly Mansour), the LRT (→ Badr → Arts & Culture City) and the East Nile Monorail (→ New Cairo →
  Nasr City → Cairo Stadium); the Nile ring (Lines 3, 1 and 2, 17 cells) is the second loop; Line 3
  Nasser → Attaba → Abbassia → Cairo Stadium joins them and the Ring Road BRT (Adly Mansour → One
  Ninety) crosses the east loop. 47 cells / 17 dots, 13 zones, the Nile with Gezira and Roda, a
  radial log projection. Line 1's Sadat – Nasser chord is left off (movement trap, §4). Settled
  before the build: monorail phase 2 opened 2026-06-27 (its Cairo Stadium interchange closes the
  east loop); the New Cairo monorail names follow the opening list (Youm7, 2026-05-24); BRT phase 1
  runs to Police Academy and its El-Mosher Tantawy stop was in service before phase 2
  (2026-09-26); Line 4 is not open. Open: one crossing line inside the main loop and few route
  choices (ISS-079), provisional LRT, monorail and BRT colours (ISS-080), station data (ISS-081).
- **Casablanca** (v0.13.0, no new locale): trams only. T1 · T2 · T4 ring stitched at Okba Ibn
  Nafii / Moulay Rachid, Abdelmoumen / Anoual and Derb Milan / Hay Tissir (36 ring stops: 29
  cells + 7 dots) + T3, T4 and T2 crossing inside (T2 goes on just outside to Ali Yaata, T3 bends
  south through Sbata to Driss El Harti); 42 cells / 15 dots, 12 zones, the Atlantic coast and the
  port as water. Every interchange is a pair of differently named stops merged into one cell.
  Settled before the build: the tenth interchange, Ali Yaata – Carrières centrales, is an official
  correspondence; Cimetière Achouhada is open; colours from the official network map (T1 #E18B3D,
  T2 #F2DE4B, T3 #A16375, T4 #6596BA); chord sides checked with OSM; the ONCF Al Bidaoui trains
  are left off. Open: Hyper ladder (ISS-082), native review of names (ISS-083).
- **Paris** (v0.12.0 with `fr`): Lines 2 + 6 ring stitched at Charles de Gaulle–Étoile and Nation
  (49 ring stops: 25 cells + 24 dots; Porte Dauphine stub cut) + Lines 1, 3, 4, 5, 10 and 14; 46
  cells / 60 dots, 13 zones, the Seine as two water bodies with three islands. Built from the Métro
  network, not the original game's French board: its four railway stations are ordinary streets
  here, hubs are Châtelet, Gare de l'Est, Gare d'Austerlitz and Étoile, and the Champs-Élysées is
  not the top zone. Open: Bir-Hakeim HQ (ISS-071), seed-2 ladder lows (ISS-073).
- **Riyadh** (v0.12.0 with `ar`, right-to-left): Blue · Orange · Purple ring stitched at KAFD, Qasr
  Al Hokm and An Naseem (35 ring stops: 27 cells + 8 dots) + the Red and Green lines; 42 cells / 9
  dots, 12 zones, no water. Open: station names and sponsor renames (ISS-074), ladder (ISS-075),
  native review of Arabic and RTL (ISS-076).
- **Bangkok** (v0.11.0 with `th`): MRT Blue Line loop (24 cells + 8 dots, crossing itself at Tha
  Phra) with the Tha Phra–Bang Wa tail as its own line + BTS Sukhumvit, BTS Silom, Airport Rail
  Link and the Chao Phraya Express Boat; 45 cells / 17 dots, Chao Phraya River. Dates in the Thai
  UI use the Buddhist era. Open: boat pier data (ISS-067), native review of Thai names (ISS-068),
  Hyper ladder (ISS-069).
- **Sydney** (no new locale; release tag set at merge): M1 · T9 · T3 · T6 ring stitched at
  Bankstown, Epping, Strathfield and Lidcombe (38 ring stops: 29 cells + 9 dots) + T2 Inner West,
  the L1 light rail round Pyrmont, T1 North Shore (Chatswood → Barangaroo · Wynyard) and the F3
  Parramatta River ferry (Barangaroo → Meadowbank, chosen over F4 because it joins two ring cells);
  48 cells / 34 dots. Port Jackson and Middle Harbour are the OSM `natural=water` multipolygon
  (relation 15522136, the coastline does not include the harbour), clipped and simplified with
  shapely; Cockatoo Island is a pinned cell on its inner ring. Pyrmont's L1 U-turn needed dot
  nudges on both legs. Speed favours the North Shore HQ slot (ISS-091).
- **Mexico City** (v0.11.0, no new locale): L7 · L6 · L5 · L9 ring stitched at Tacubaya, El
  Rosario, Instituto del Petróleo and Pantitlán (37 ring stops: 26 cells + 11 dots) + Lines 1, 2,
  3, 4, 8 and B (B ends at Guerrero; the Buenavista dead end is cut); 45 cells / 36 dots,
  Chapultepec lakes. Developed rents at 80% (ISS-064).
- **New York** (v0.10.0, no new locale): 7 · G · A/C ring stitched at Times Sq, Court Sq and
  Hoyt–Schermerhorn (28 ring stops) + Lexington, Broadway, 6th Av, 7th Av, L, J/Z and the East River
  ferry; 44 cells / 15 dots. Station-level notes in CITY_CANDIDATES.md and the design in the commit
  history.
- **Madrid** (v0.9.0 with `es`): Línea 6 Circular loop + 9 lines (L1–L5, L7, L9, L10, R), 42 cells /
  31 dots, Manzanares River; replaced Lisbon's `upcoming` pin on the 3D globe.
- **Delhi** (v0.8.0 with `hi`): Pink Line ring; Soorghat, the Golden Line and the Magenta Line's
  inner Phase 4 section are still to open (ISS-052).

**Selected for the next build (2026-12-02)**
- **São Paulo**: L4 · L9 · L5 · L1 ring stitched at Luz, Pinheiros, Santo Amaro and Santa Cruz (35
  stops) + L2, L3 and the L17 monorail crossing inside; the L3 · L10 · L2 east side forms a second
  loop; ≈ 52 stops, the Rio Pinheiros along L9. Needs `pt` (shared with a future Lisbon). The
  earlier L2 + L4 + L10 ring has only 16 stops.

**Globe pins: possible now** (since 2026-12-02 the `upcoming` pins are São Paulo, Sydney, Taipei,
Istanbul, Santiago, Kuala Lumpur and Milan; São Paulo, Sydney, Santiago, Taipei and Milan have shipped)
- **Istanbul**: M2 · M7 · M3 · Marmaray ring on the European side (32 stops) with M1, T1, T4 and
  T5 crossing inside (≈ 97 stops). Blocked on details, not size: Haliç station stands on the Golden
  Horn bridge (waterway test), repeated station names, no official colours, and the Bosphorus lies
  outside the ring. Needs `tr`. The earlier M2 + F1 + ferry + Marmaray ring has only ~8 stops.
- **Kuala Lumpur**: MRT Putrajaya + Kajang ring joined at Kwasa Damansara and TRX (~35) with Kelana
  Jaya, Ampang, the Monorail and KTM inside (~60 stops). Needs `ms`. The real MRT3 Circle Line
  (~2030) could replace it.

**Removed from the globe (2026-12-02)**
- **San Francisco**: Powell–Hyde cable car + F line ring (44 stops) with Powell–Mason and California
  inside, but both waterfront joints are 2–3 block walks with no fare transfer and the board is
  about 2.5 × 2 km.
- **Dubai**: no ring today even with every RTA mode (re-checked against RTA's November 2026 marine
  flyer): Green + Red + Tram + ferries FR2/FR1 make 24 stops on two twice-daily tourist ferries, and
  the board tops out near 35 stops. The Blue Line (2029-09-09) ring may itself count only 19–24
  stops — re-count it before bringing the pin back.

**Not on the globe: screened 2026-12-02** (table and notes in CITY_CANDIDATES.md)
- Viable with a weakness: Toronto (one crossing line), Vienna (ring at 27, S45 segment), Helsinki
  (suburban inside, needs `fi`).
- After an opening: Manila (Q1 2028), Kuala Lumpur's real Circle Line (~2030).

**Covered countries: screened 2026-12-02** (kept off by the new-countries-first policy; table in
CITY_CANDIDATES.md)
- Strongest: **Chongqing** (real 33-stop Loop line, two rivers, monorails), **Nagoya** (real 28-stop
  Meijō loop), **Lyon** (T1 + T6 tram ring, 44), then Wuhan (L12 loop, closed 2026-10-29), Hong Kong
  (28, harbour inside), Chengdu, Guangzhou, Barcelona (needs `ca`).
- At the 27 floor: Osaka, Hamburg. Shanghai's Line 4 loop has 26.

**Kept off the globe**
- **Copenhagen**: M3 Cityringen, a real 17-station loop; too few crossings inside (M1/M2, S-tog
  Boulevard line) for 12–15 zones. Needs `da`.
- **Kaohsiung**: Circular light rail, a real 38-station loop since 2024-01-01; Red and Orange MRT
  cross inside. `zh-TW` exists; a tram loop, and Taiwan's pin is Taipei.
- **Lisbon**: the Linha Circular (Rato–Estrela–Santos–Cais do Sodré link) is due Q1 2027; revisit
  after it opens. Needs `pt`.
- **Shanghai** (Line 4 loop, `zh-CN`) and **Osaka** (JR Osaka Loop Line, `ja`): strong loops in
  covered countries, kept off while new countries, regions and languages come first.
- **Rome** (on hold): no ring with lines crossing its inside even with trams and FL rail — the tram
  arc (3 / 19) is open between Risorgimento and Trastevere, the rail ring's north section is
  missing, and a stitched A + B + FL3 ring would leave the historic centre empty.
- **Cape Town** (pin removed 2026-11-30): no metro; the Metrorail Southern and Cape Flats lines may
  form a ring, but nothing crosses its inside except BRT buses — the Rome failure.
