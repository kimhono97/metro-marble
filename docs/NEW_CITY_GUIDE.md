# Adding a City Map — Working Guide

How to add a new city to Metro Marble, distilled from the Seoul → Berlin maps. AGENTS.md holds the
invariants; this guide holds the workflow, the design rules behind them, and what went wrong
before. Read AGENTS.md and docs/ARCHITECTURE.md first. Use the most recent map as the worked
example (Berlin: `src/maps/berlin/`, commits `b1614e7` → `4f2b4dd`, including a new locale).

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
| Loop | A single real line that runs as a closed loop (`isLoop`). The engine needs one. Rings stitched from several lines break the one-line / one-official-colour rule and have not been used (Rome was set aside for this). |
| Terminus rule | Every non-loop line must end on the loop or at an interchange — `MapGraph` has no dead-end turnback. Count the board **after** cutting dead-end branches. |
| Language cost | A city whose official language is not yet a locale adds one (§6). This is the largest single cost; include it in the comparison. |
| Water and terrain | Rivers, bays, islands; stations on floodplains or piers need care. |
| Data | Wikidata coverage, stations opening soon, renamed stations, unpublished line colours. |
| Density and width | Dot-per-cell ratio within the terminus-rule range; board half-width. |
| Readability work | How many interchanges crowd the centre. |
| Fun | Route choice inside the loop (number of crossing lines), landmarks, theme. |

Reference figures (dots per cell / board half-width x):

| Seoul | Tokyo | Beijing | Moscow | Singapore | London | Berlin | Delhi | Madrid |
|---|---|---|---|---|---|---|---|---|
| 1.61 / 19 | 1.71 / 17 | 1.66 / 18 | 0.73 / 19 | 1.38 / 29 | 1.20 / 29 | 1.62 / 22 | 1.09 / 20 | 0.74 / 15 |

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
  coordinates (Berlin: Messe Nord/ZOB absorbs the U2's Kaiserdamm).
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
- Before the map exists, prototype the same pipeline in a scratch script to size the board and
  count violations for the design.

## 6. Locales

Every new string, station, line, zone, card, operator name and globe entry exists in every active
locale (`tests/map-i18n.test.ts`). A city whose official language is not yet supported adds:

- the message catalog (`src/i18n/messages/<code>.ts`), `LocaleCode`, `AVAILABLE_LOCALES`, browser
  tag mapping, and the currency branch of `formatCurrency` (with a test);
- the manual (`MANUAL_CONTENT` in `GameManualModal.tsx`) and lobby fallback operator names;
- the new language in every existing map's i18n (stations, lines, zones, cards, operators,
  waterways, BGM act styles);
- `README.<code>.md` and the language links in every README.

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
- Record anything left open (e.g. ISS-050, Berlin's east–west HQ tilt) in docs/ISSUES.md.

## 8. Tests, build and QA

- `tests/core.test.ts`: a per-city block like Berlin's — counts, loop and HQs, termini are
  interchanges, no station in water, CW/CCW exhaustive walks, a 4-AI game with deterministic
  replay (and each ranking entry's `hqStationId`), whole-map readability.
- `tests/map-i18n.test.ts`: the city in the "localized in full" list, real brands, currency format
  for a new locale. `tests/bgm.test.ts` covers the acts once the map points at them.
- `npm test` and `npm run build`. The build must not warn: the app chunk is ~450 kB, `maps` ~530 kB
  and the manual loads on demand. Split, do not raise the limit (AGENTS.md §2.7).
- User-visible text includes `aria-label` and `title` (ISS-048 was a hardcoded manual button).
- QA, kept under `docs/qa/` and never committed:
  - `node scripts/qa-map-spots.mjs <dir> --map <id> --lang <code> <names…>` — take the "before"
    set before nudging, then the "after" set;
  - `node scripts/qa-capture.mjs <dir> --lang <code> --map <id>` — 390×844, 768×1024, 1280×800.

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
  in code comments and the map's `attributions`.
- **Background runs**: use the tool's background mode; a shell `&` dies with the shell.
- **Missing `tsx`**: if `node_modules/.bin` vanished (another session's worktree cleanup once wiped
  it), run `npm rebuild`. Never junction `node_modules` into a temporary worktree.
- **Line endings**: most files are CRLF in the working tree but stored as LF
  (`core.autocrlf=true`). When staging partial content with `git hash-object`, convert to LF first,
  and check `git diff --cached --stat` for whole-file diffs. Write non-ASCII edit scripts to a file
  and run them with `python -X utf8`; heredocs mangle non-ASCII text.

## 11. Candidate notes (as of 2026-11-28)

- **Madrid** (shipped with `es`): Línea 6 Circular loop + 9 lines (L1–L5, L7, L9, L10, R), 42 cells / 31 dots, Manzanares River; replaced Lisbon's `upcoming` pin on the 3D globe.
- **Delhi** (shipped in v0.8.0 with `hi`): Pink Line ring; Soorghat, the Golden Line and the
  Magenta Line's inner Phase 4 section are still to open (ISS-052).
- **Non-globe strong loop candidates** (already-covered countries — kept off the globe while prioritizing new countries, regions and languages first):
  - **Shanghai**: Line 4 loop + rich radial/cross network (`zh-CN` already supported).
  - **Osaka**: JR Osaka Loop Line + Osaka Metro grid (`ja` already supported).
- **Paris**: Lines 2 and 6 only form a ring together; 200+ nodes inside; Seine islands; needs `fr`;
  the French edition of the original board game uses Paris streets.
- **Taipei**: `zh-TW` exists, but the Circular Line's north and south sections are due 2029–2031.
- **Rome** (on hold, not on the globe): no single loop even with trams and FL rail — the tram arc
  (3 / 19) is open between Risorgimento and Trastevere, and the rail ring's north section is
  missing. A stitched A + B + FL3 ring would leave the historic centre empty.
- **No loop line** (kept off the globe): New York, San Francisco, Mexico City, São Paulo, Istanbul,
  Cairo, Dubai, Lisbon, Cape Town. Sydney's City Circle has six stations.
