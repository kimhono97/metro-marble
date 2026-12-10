# City Candidates — Research Notes

Background research for future city maps, kept so the next design gate starts from facts rather
than a fresh search. [NEW_CITY_GUIDE.md](NEW_CITY_GUIDE.md) §2 holds the ring criteria and §11 the
one-line verdict per city; this file holds the station-level detail behind those verdicts.

Everything here was checked on the date given. Openings slip and stations get renamed, so re-check
before the design gate, and treat items marked **unconfirmed** as open questions.

---

## Sizing reference (shipped maps, 2026-12-01, v0.13.0)

| Map | Cells | Dots | Zones | Loop (cells / dots) |
|---|---|---|---|---|
| Seoul | 46 | 74 | 12 | 22 / 21 |
| Tokyo | 56 | 96 | 15 | 22 / 8 |
| Beijing | 50 | 83 | 14 | 21 / 24 + inner 12 / 6 |
| Moscow | 49 | 36 | 14 | 19 / 12 + inner 12 / 0 |
| Singapore | 42 | 58 | 12 | 19 / 11 |
| London | 44 | 53 | 12 | 18 / 9 |
| Berlin | 47 | 76 | 13 | 21 / 6 |
| Delhi | 46 | 50 | 13 | 27 / 15 |
| Madrid | 42 | 31 | 12 | 19 / 9 |
| New York | 44 | 15 | 12 | 25 / 3 |
| Mexico City | 45 | 36 | 13 | 26 / 11 |
| Bangkok | 45 | 17 | 13 | 24 / 8 |
| Paris | 46 | 60 | 13 | 25 / 24 |
| Riyadh | 42 | 9 | 12 | 27 / 8 |
| Cairo | 47 | 17 | 13 | 25 / 14 + Nile ring 17 / 0 |
| Casablanca | 42 | 15 | 12 | 29 / 7 |

What a board needs, read from this table:

- **Cells: 42 or more.** 12–15 zones of three or four stations plus 4 hubs and 2 landmarks.
- **Dots are the density knob.** Any omitted stop can be promoted to a cell (or a cell demoted),
  so cells and dots trade freely — but only within the stops that exist. A network with fewer than
  about 45 usable stops cannot reach 42 cells and still keep dots for movement (Copenhagen, ~35).
- **Loop length in steps (cells + dots): 27 or more** on every primary loop so far (London 27,
  Madrid 28, New York 28, Tokyo 30, Bangkok 32, Riyadh 35, Casablanca 36, Mexico City 37, Cairo 39, Paris 49). Short loops (Moscow and Beijing inner: 12–18, Cairo's Nile ring: 17) only work as a second loop.
  A ring shorter than that crowds the six HQs and makes laps very short.
- **Promotion cannot add stops on a chord.** A crossing line with no stop between two ring
  stations stays a single step whatever we promote.
- **Spacing still applies** to promoted dots: cell–dot 1.15 and dot–dot 0.95 world units (§5).
  Promoting stops that sit close together trades a density problem for a readability one.

---

## Riyadh — shipped in v0.12.0 (research checked 2026-11-30)

Riyadh Metro, six lines, fully operating since 2025-01-05. National Museum opened 2025-01-14,
Ministry of Finance 2024-12-29, Qasr Al Hokm 2025-02-26, Railway and Jarir District 2025-04,
Western Station 2026-05-15.

**Lines (interchanges in bold)**
- Blue L1 (25): SABB, Dr Sulaiman Al Habib, **KAFD**, Al Murooj, King Fahad District, King Fahad
  District 2, **STC**, Al Wurud 2, Al Urubah, Alinma Bank, Bank Albilad, King Fahad Library,
  Ministry of Interior, Al Murabba, Passport Dept, **National Museum**, Al Bat'ha, **Qasr Al
  Hokm**, Al Owd, Skirinah, Manfouhah, Al Iman Hospital, Transportation Center, Al Aziziah, Ad Dar
  Al Baida.
- Red L2 (15): King Saud University, King Salman Oasis, KACST, At Takhassusi, **STC**, Al Wurud,
  King Abdulaziz Rd, **Ministry of Education**, An Nuzhah, Riyadh Exhibition Center, Khalid Bin
  Alwaleed Rd, **Al Hamra**, Al Khaleej, City Centre Ishbiliyah, King Fahad Stadium.
- Orange L3 (22): Jeddah Rd, Tuwaiq, Ad Douh, Western Station, Aishah bint Abi Bakr St, Dhahrat Al
  Badiah, Sultanah, Al Jarradiyah, Courts Complex, **Qasr Al Hokm**, Al Hilla, Al Margab, As
  Salhiyah, First Industrial City, Railway, Al Malaz, Jarir District, Al Rajhi Grand Mosque, Harun
  Ar Rashid Rd, **An Naseem**, Hassan Bin Thabit St, Khashm Al An.
- Yellow L4 (9): **KAFD**, **Ar Rabi**, **Uthman Bin Affan Rd**, **SABIC**, PNU, Governmental
  Complex, Airport T5, T3-4, T1-2.
- Green L5 (12): **Ministry of Education**, Salahaddin, As Sulimaniyah, Ad Dhabab, Abu Dhabi Square,
  Officers Club, GOSI, Al Wizarat, Ministry of Defense, MEW&A, Ministry of Finance, **National
  Museum**.
- Purple L6 (11): **KAFD**, **Ar Rabi**, **Uthman Bin Affan Rd**, **SABIC**, Granada, Al Yarmuk,
  **Al Hamra**, Al Andalus, Khurais Rd, As Salam, **An Naseem**.

**Best ring — 35 stops, three official interchanges**
Blue KAFD → Al Murooj → King Fahad District → King Fahad District 2 → STC → … → National Museum →
Al Bat'ha → Qasr Al Hokm; Orange → Al Hilla … Harun Ar Rashid Rd → An Naseem (10); Purple → As
Salam → Khurais Rd → Al Andalus → Al Hamra → Al Yarmuk → Granada → SABIC → Uthman Bin Affan Rd →
Ar Rabi (9) → KAFD.

- Inside: Red STC → Al Hamra (6 stops: Al Wurud … Khalid Bin Alwaleed Rd); Green Ministry of
  Education → National Museum (10 stops).
- Geometry checked with OSM / Wikipedia coordinates: KAFD 24.768/46.643, Qasr Al Hokm 24.629/46.716,
  An Naseem 24.700/46.828, Al Hamra 24.776/46.776; Ministry of Education 24.741/46.696 and Riyadh
  Exhibition Center 24.755/46.727 fall inside.
- Board ≈ 51 stops (35 + 6 + 10) after cutting Blue north (2) and south (7), Red west (4) and east
  (3), Orange west (9) and east (2), and Yellow beyond SABIC (5, to the airport).
- Alternative 32-stop ring: Blue STC–Qasr Al Hokm + Orange + Purple An Naseem–Al Hamra + Red Al
  Hamra–STC; Green crosses it, Purple's north arc and Blue KAFD–STC stay as lines. Also ≈ 51.
- Rejected: Red + Green + Blue (23 stops, nothing inside); Blue + Red + Purple north (17, nothing
  inside).

**Notes and risks**
- Colours blue, red, orange, yellow, green, purple; official hex values **unconfirmed**.
- Yellow and Purple share ~9 km of track KAFD–SABIC: draw Purple once (shared-track rule, §4).
- Sponsor names (STC, formerly Olaya; SABB — possibly renamed SAB, **unconfirmed**; Alinma; Albilad;
  SABIC; Dr Sulaiman Al Habib) can change. Spellings vary (Hokm / Hukm, Fahad / Fahd).
- Terrain: no permanent water; Wadi Hanifa (west, on the cut Orange section) and Wadi Al Batha
  (central) are dry. Landmarks: KAFD, Masmak / Qasr Al Hokm, National Museum and Murabba, King Fahad
  National Library, Al Rajhi Grand Mosque, Kingdom Centre (near Al Urubah, **unconfirmed**).
- Later: Red extension to Diriyah (contract 2026-01, roughly 2032), Line 7 Diriyah–Qiddiya (no
  date), Expo 2030 station on Yellow. All off the ring.
- Needs Arabic (RTL), shared with Cairo, Dubai and Casablanca.

Sources: [Riyadh Metro](https://en.wikipedia.org/wiki/Riyadh_Metro),
[Line 3](https://en.wikipedia.org/wiki/Line_3_(Riyadh_Metro)),
[Line 5](https://en.wikipedia.org/wiki/Line_5_(Riyadh_Metro)),
[Line 6](https://en.wikipedia.org/wiki/Line_6_(Riyadh_Metro)),
[National Museum station](https://en.wikipedia.org/wiki/National_Museum_metro_station),
[UrbanRail.net](https://urbanrail.net/as/riyadh/riyadh.htm),
[Argaam 1](https://www.argaam.com/en/article/articledetail/id/1782152),
[Argaam 2](https://www.argaam.com/en/article/articledetail/id/1793063),
[Railway Gazette](https://www.railwaygazette.com/metro/riyadh-metro-red-and-green-lines-open-to-passengers/68016.article),
[Gulf News — Orange Line stations](https://gulfnews.com/world/gulf/saudi/saudi-arabia-riyadh-metro-expands-orange-line-with-two-new-stations-1.500099596),
[AGBI — Diriyah extension](https://www.agbi.com/infrastructure/2026/01/saudi-arabia-signs-contracts-for-riyadh-metro-extension-to-diriyah/).

---

## Cairo — shipped in v0.13.0 (research checked 2026-11-30, confirmed 2026-12-01)

**Running today:** Metro Lines 1–3 (the Line 3 Cairo University branch Kit Kat → Tawfikia → Wadi El
Nil → Gamaat El Dowal → Bulaq El Dakrour → Cairo University opened 2024-05-15; Cairo University is
a Line 2/3 interchange by a stairway path); the LRT Adly Mansour → El Obour → Future → El Shorouk
→ New Heliopolis → Badr → (Knowledge City | El Robaiky → Hadayek al-Assema → Capital Airport → Arts
& Culture City); the East Nile Monorail (phase 1 opened 2026-05-06, phase 2 to Cairo Stadium opened
2026-06-27), 22 stations, meeting Line 3 at Cairo Stadium and the LRT at Arts & Culture City; the
Ring Road BRT, phase 1 from Adly Mansour to Police Academy, with its El-Mosher Tantawy stop in
service before phase 2 (2026-09-26). Not usable: West Nile Monorail (no date), Heliopolis tram
(closed 2019), Line 4 (not open); Nile river buses and ENR suburban lines were not checked.

**Main ring — 17 stops, all joints official interchanges**
Line 2 Cairo University → El Behoos → Dokki → Opera → Sadat → Mohamed Naguib → Attaba → Al
Shohadaa; Line 1 → Orabi → Gamal Abdel Nasser; Line 3 → Maspero → Safaa Hegazy → Kit Kat →
Tawfikia → Wadi El Nil → Gamaat El Dowal → Bulaq El Dakrour → Cairo University.

- Inside: Line 1 Sadat ↔ Gamal Abdel Nasser and Line 3 Attaba ↔ Gamal Abdel Nasser — one hop each.
- Second (eastern) loop: Line 3 Attaba → Cairo Stadium (6), Cairo Stadium → Adly Mansour (13), LRT
  Adly Mansour → Arts & Culture City (10), Monorail Arts & Culture City → Cairo Stadium (19). About
  39 stops; of the rail lines nothing crosses it.
- Board ≈ 61 stops after cutting the LRT Knowledge City branch, the Monorail beyond Arts & Culture
  City to Justice City, and the outer tails of Lines 1–3 (Rod El Farag included).
- Sizing (see the reference table): a 17-step main ring is shorter than any primary loop shipped
  (27+), so the 39-stop eastern loop is the primary loop and the Nile ring the second.

**As built**
- East loop (main, 39 stops: 25 cells + 14 dots) + Nile ring (17 cells) + Line 3 Nasser → Attaba →
  Abbassia → Cairo Stadium between them + the Ring Road BRT Adly Mansour → Suez Road → Police
  Academy → Cairo Festival City → One Ninety across the east loop; 47 cells / 17 dots, 13 zones,
  64 stops. The BRT is the only line crossing the main loop (an exception to the crossing-line
  rule, approved 2026-12-01; ISS-079).
- Line 1's Sadat – Nasser chord is left off: under the clockwise forced right turn it sent every
  stop at Nasser back into the Nile ring, and 24 departure states never returned to the main loop.
- The BRT's El-Mosher Tantawy stop is on the Ring Road 1.74 km from the monorail's Marshal Tantawi
  station and 825 m from One Ninety. The official monorail page puts One Ninety at "Ring Road – New
  Cairo" with a BRT connection, so the stop is merged into the One Ninety cell under both names
  (approved 2026-12-01).
- New Cairo monorail names follow the opening list (Youm7, 2026-05-24); OSM keeps planning names.
  Wikidata duplicates the LRT coordinates of El Shorouk, New Heliopolis and Badr; OSM's are used.
- Metro colours as the NAT signs them; the LRT, monorail and BRT publish none, so their colours are
  provisional (ISS-080). Station data still to recheck: ISS-081.
- Later: Line 4 phase 1 (Hadayek al-Ashgar – Pyramids – Fustat, 17 stations) due 2028 would add a
  crossing line west of the Nile; the BRT's phase 2 arc to Maadi is off the board.
- No new locale: `ar` (RTL) exists since v0.12.0.

Sources: [Cairo University station](https://en.wikipedia.org/wiki/Cairo_University_station),
[Railway Gazette — Line 3 phase 3C](https://www.railwaygazette.com/metros/cairo-metro-line-3-phase-3c-opens/66547.article),
[Cairo Monorail](https://en.wikipedia.org/wiki/Cairo_Monorail),
[Ahram](https://english.ahram.org.eg/News/567420.aspx),
[Egyptian Streets — Monorail phase 2](https://egyptianstreets.com/2026/06/26/egypt-to-launch-second-phase-of-east-nile-monorail-on-saturday/),
[Cairo Governorate — Monorail](https://cairo.gov.eg/en/governorate-services/transportation-services/monorail/),
[Cairo LRT](https://en.wikipedia.org/wiki/Cairo_Light_Rail_Transit),
[Trams in Cairo](https://en.wikipedia.org/wiki/Trams_in_Cairo),
[Daily News Egypt — Line 4 2028](https://www.dailynewsegypt.com/?p=847920).

---

## Casablanca — shipped in v0.13.0, trams only (research checked 2026-11-30, confirmed 2026-12-01)

Casa Tramway T1–T4; T3 and T4 since 2024-09-23. No two lines share track (since 2019 the Aïn Diab
branch is T2 only). Every interchange is a pair of nearby, differently named stops joined by a
short walk with a free transfer — merge each pair into one cell (interchange-complex rule, §4).

**Lines (interchange partner in brackets)**
- T1 (36–37 stops): Sidi Moumen … Attacharouk, **Okba Ibnou Nafia** [T4 Moulay Rachid], Forces
  Auxiliaires, Hay Raja, **Ibn Tachfine** [T2 Mdakra], Hay Mohammadi, Achouhada, Ali Yata, Grande
  Ceinture, Anciens Abattoirs, Bahmad, Casa-Voyageurs (ONCF), Place Al Yassir, La Résistance,
  **Mohammed Diouri** [T3 Mohammed Smiha], Marché Central, Place des Nations-Unies, **Place
  Mohammed V** [T4 Parc de la Ligue Arabe], Av. Hassan II, Les Hôpitaux, Faculté de Médecine,
  **Abdelmoumen** [T2 Anoual], Bachkou, Mekka, Gare de l'Oasis … Lissasfa.
- T2 (33): Aïn Diab … Anfa Park, Anfa Clubs … Derb Ghalef, **Anoual**, Hermitage, 2 Mars, El Fida,
  Place Sraghna, **Derb Sultan** [T3 Derb Tolba], Hay Farah, **Derb Milan** [T4 Hay Tissir],
  Cimetière Achouhada, Hay Adil, **Mdakra**, Kissariat Hay Mohammadi, Carrières Centrales … Sidi
  Bernoussi.
- T3 (20): Casa-Port (ONCF), **Mohammed Smiha**, **Place de la Victoire** [T4 Jaber Ibn Hayane],
  Mohammed Zerktouni, Habous, Garage Allal, **Derb Tolba**, Derb Chorfa, Abou Chouaib Doukkali,
  Afriquia, Dar Attouzani, Bd Mohammed VI, 6 Novembre, Abdessalam Ennaciri, Jardin Alesco, Hay Lalla
  Meriem, **Idriss El Allam** [T4 Idriss El Harti], Abdelkader Essahraoui, 10 Mars, Hay Al Wahda.
- T4 (19): **Parc de la Ligue Arabe**, Mers Sultan, **Jaber Ibn Hayane**, La Gironde, Ifni, Aïn
  Borja, Gare Ouled Ziane, **Hay Tissir**, Jardin Chtaiba, Bd du Nil, Hay Assalama, Mohammed
  Bouziane, **Idriss El Harti**, Hay El Falah, Faculté Ben M'Sick, Mohammed Joudar, **Moulay
  Rachid**, Zone Industrielle, Mohammed Erradi.
- A tenth interchange, T1 Ali Yata – T2 Carrières Centrales, is an official correspondence on
  the casatramway.ma network map. The T3–T4 correspondence Idriss El Allam – Driss El Harti
  exists too (T4 between Mohammed Bouziane and Hay El Falah).

**Best ring — 36 stops (T1 + T2 + T4)**
T1 Okba/Moulay Rachid → … → Abdelmoumen (21); T2 Hermitage → … → Derb Milan/Hay Tissir (7); T4
Jardin Chtaiba → … → Mohammed Joudar (8) → Okba.

- Inside: T3 Smiha → Victoire → Zerktouni → Habous → Garage Allal → Derb Tolba; T4 Ligue Arabe →
  Mers Sultan → Victoire → Gironde → Ifni → Aïn Borja → Ouled Ziane → Hay Tissir; T2 Derb Milan →
  Cimetière Achouhada → Hay Adil → Mdakra.
- Outer arc: T3 Derb Tolba → Idriss El Allam (9). Board ≈ 56 stops.
- Alternative 27-stop ring (T1 Ibn Tachfine → Abdelmoumen + T2 Hermitage → Hay Adil) with T3 and T4
  crossing inside; also ≈ 56 stops.
- Cut as dead ends: T1 to Sidi Moumen and Lissasfa, T2 to Aïn Diab and Sidi Bernoussi, T3 to
  Casa-Port and Hay Al Wahda, T4 to Mohammed Erradi.
- The ONCF Al Bidaoui trains (Casa-Port – Casa-Voyageurs – L'Oasis) are left off the board.
- Built as this ring: 36 ring stops (29 cells + 7 dots), T3 inside and on its outer arc, T4 and
  T2 inside (T2 goes on just outside to Ali Yaata); 42 cells / 15 dots, 12 zones, 57 stops. Each
  interchange pair is one cell at the centroid of its two stops.

**Notes and risks**
- Chord sides checked with the OSM stop positions of the eight route relations (OSM API
  `relation/<id>/full.json`; Overpass was at capacity): T3, T4 and T2 cross inside, T2 Mdakra →
  Carrières Centrales runs just outside, and T3 Derb Tolba → Idriss El Allam is an outer arc to
  the south. OSM lacks Driss El Harti / Idriss El Allam (placed where the T3 and T4 tracks meet)
  and names T4's east end "Attacharouk" where the official map has Zone industrielle.
- Line colours from the official network map PDF (a vector file; colours read from its
  drawings): T1 #E18B3D, T2 #F2DE4B, T3 #A16375, T4 #6596BA.
- Cimetière Achouhada (T2) is open. Anfa Park opens 2026-12-01 (casatramway.ma notice), on the
  cut branch.
- Landmarks on the board: Place Mohammed V and Parc de la Ligue Arabe, Marché Central, Place des
  Nations-Unies by the Old Medina, Casa-Voyageurs, Habous (New Medina). The Hassan II Mosque has no
  stop (a T4 extension is only under study) and the Corniche is on the cut T2 branch.
- Spelling variants: Driss / Idriss El Harti, Oqba / Okba, Ali Yaata / Ali Yata. The board uses the
  official network map's names and Arabic script (Okba Ibn Nafii, Ali Yaata, Driss El Harti;
  native review in ISS-083).
- No new locale: native names in `ar` as signed, French names in `fr` (both since v0.12.0).

Sources: [Tramway de Casablanca](https://fr.wikipedia.org/wiki/Tramway_de_Casablanca),
[Ligne 1](https://fr.wikipedia.org/wiki/Ligne_1_du_tramway_de_Casablanca),
[Ligne 2](https://fr.wikipedia.org/wiki/Ligne_2_du_tramway_de_Casablanca),
[Ligne 3](https://fr.wikipedia.org/wiki/Ligne_3_du_tramway_de_Casablanca),
[Ligne 4](https://fr.wikipedia.org/wiki/Ligne_4_du_tramway_de_Casablanca),
[Casablanca Tramway (en)](https://en.wikipedia.org/wiki/Casablanca_Tramway),
[Al Bidaoui](https://fr.wikipedia.org/wiki/Al_Bidaoui),
[casatramway.ma — lines](https://www.casatramway.ma/se-deplacer/lignes-et-horaires),
[casatramway.ma — network map](https://www.casatramway.ma/se-deplacer/carte-reseau),
[mapa-metro](https://mapa-metro.com/en/morocco/casablanca/casatramway-casablanca-map.htm).

---

## São Paulo — selected 2026-12-02 (research checked 2026-12-02)

The ring in the earlier note (L2 Tamanduateí → Paulista, L4 → Luz, L10 Luz → Brás → Tamanduateí) has
only 16 stops — a possible second loop, not a primary one. Line 10 already runs Palmeiras-Barra
Funda – Luz – Brás – Juventus-Mooca – Ipiranga – Tamanduateí (Bom Retiro is planned, not open).

**Best ring — 35 stops (L4 + L9 + L5 + L1), every joint an official interchange (\*)**
- L4 Amarela: Luz\* → República → Higienópolis-Mackenzie → Paulista\* (free passage to L2
  Consolação) → Oscar Freire → Fradique Coutinho → Faria Lima → Pinheiros\* (8)
- L9 Esmeralda: Hebraica-Rebouças → Cidade Jardim → Vila Olímpia → Berrini → Morumbi-Claro →
  Granja Julieta → João Dias (open since 2021-11) → Santo Amaro\* (8)
- L5 Lilás: Largo Treze → Adolfo Pinheiro → Alto da Boa Vista → Borba Gato → Brooklin → Campo
  Belo → Eucaliptos → Moema → AACD-Servidor → Hospital São Paulo → Santa Cruz\* (11)
- L1 Azul: Vila Mariana → Ana Rosa → Paraíso → Vergueiro → São Joaquim → Japão-Liberdade → Sé →
  São Bento → Luz (8)

**Inside and around**
- Crossing inside: L2 Paulista/Consolação → Trianon-Masp → Brigadeiro → Paraíso; L3 República →
  Anhangabaú → Sé (whether Anhangabaú falls inside is **unconfirmed**); L17 Ouro monorail Morumbi →
  Chucri Zaidan → Vila Cordeiro → Campo Belo (opened 2026-03-31; Washington Luís 2026-06-30).
- East (an east second loop): L3 Sé → Pedro II → Brás; L10 Brás → Juventus-Mooca → Ipiranga →
  Tamanduateí; L2 Tamanduateí → Sacomã → Alto do Ipiranga → Santos-Imigrantes → Chácara Klabin →
  Ana Rosa; L5 Santa Cruz → Chácara Klabin. L10 Luz – Brás is a direct chord.
- North-west: L3 República → Santa Cecília → Marechal Deodoro → Palmeiras-Barra Funda, L10 Barra
  Funda → Luz.
- Board ≈ 52 usable stops; few dots (about 0.2 per cell, like Riyadh).
- Cut as dead ends: L1 north of Luz and south of Santa Cruz, L2 Clínicas – Vila Madalena and Vila
  Prudente with all of L15, L3 east of Brás, L4 west of Pinheiros, L5 west of Santo Amaro, L9
  beyond Pinheiros and Santo Amaro, L10 into the ABC, L17 beyond Campo Belo (Congonhas airport is a
  dead end), and L6, L7, L8, L11, L12, L13.
- A five-line ring (L4 + L9 + L5 + L2 + L10, ~39 stops, L1, L2 and L3 all inside) breaks the 2–4
  line rule.

**Notes and risks**
- The centre's north tip (Luz, República, São Bento, Sé, Anhangabaú, Liberdade within ~1.5 km) is
  a narrow wedge that needs readability nudges. L1 and L2 share Paraíso and Ana Rosa.
- Water: L9 runs along the Rio Pinheiros for its whole ring section (bank and waterway clearance
  **unconfirmed**); the Tamanduateí along L10; the Tietê just north of Luz and Barra Funda;
  Ibirapuera Park and lake inside the ring with no station.
- Colours: Azul, Verde, Vermelha, Amarela, Lilás, Esmeralda, Turquesa, Ouro; hex values
  **unconfirmed** — take them from the official network map.
- Names: sponsor names (Morumbi-Claro, Saúde-Ultrafarma) and operator rebrands (ViaQuatro is now
  Motiva Linha 4; L5 is Motiva Linha 5). L17 ran limited hours at first.
- **As built (2026-12-02)**: Anhangabaú falls inside the ring; the L9 ring stretch
  crosses the Rio Pinheiros twice and every station clears it. Brigadeiro and Chucri Zaidan are
  dots (see NEW_CITY_GUIDE §5, short branches), leaving 41 cells, 11 dots and 11 zones. Linha 17
  is run by the Metrô itself, not Motiva. Colours were read from the official network map's
  legend: Azul #0053A0, Verde #008061, Vermelha #EF4035, Amarela #FFD400, Lilás #784E9F,
  Esmeralda #00A88E, Turquesa #007C8E, Ouro #927F57.
- Opening soon: L6 Laranja João Paulo I – Perdizes opened 2026-07-02, Brasilândia and Itaberaba due
  by the end of 2026, Perdizes – São Joaquim during 2027 (an inside chord from Higienópolis-Mackenzie
  to São Joaquim); L2 to Penha late 2028 or early 2029; L17's west arm paused.
- Landmarks: Avenida Paulista and MASP, Sé cathedral, Luz (Pinacoteca, Museu da Língua Portuguesa),
  Liberdade, Theatro Municipal and Vale do Anhangabaú, Faria Lima and Berrini, the Ponte Estaiada,
  Ibirapuera, the Museu do Ipiranga.
- Needs a new `pt` (pt-BR) locale, shared with a future Lisbon.

Sources: [Line 9 (CPTM)](https://en.wikipedia.org/wiki/Line_9_(CPTM)),
[Line 5](https://en.wikipedia.org/wiki/Line_5_(São_Paulo_Metro)),
[Line 10 (CPTM)](https://en.wikipedia.org/wiki/Line_10_(CPTM)),
[Paulista station](https://en.wikipedia.org/wiki/Paulista_(São_Paulo_Metro)),
[Linha 17](https://pt.wikipedia.org/wiki/Linha_17_do_Metrô_de_São_Paulo),
[L17 opening](https://diariodotransporte.com.br/2026/03/30/linha-17-ouro-de-monotrilho-sera-entregue-a-populacao-da-capital-paulista-nesta-terca-feira-31/),
[L17 Washington Luís](https://diariodotransporte.com.br/2026/06/30/linha-17-ouro-tem-horario-de-operacao-ampliado-em-duas-horas-estacao-washington-luis-e-inaugurada-nesta-terca-30-com-12-anos-de-atraso/amp/),
[L6 opening](https://diariodotransporte.com.br/2026/06/29/linha-6-laranja-estreia-em-sao-paulo-com-estacao-mais-profunda-da-america-latina/),
[L6 delays](https://diariodotransporte.com.br/2026/11/02/estacoes-brasilandia-e-itaberaba-hospital-vila-penteado-da-linha-6-laranja-tem-entregas-adiadas-para-fim-de-2026/),
[L2 to Penha](https://diariodotransporte.com.br/2026/10/16/extensao-da-linha-2-verde-ate-penha-deve-comecar-a-receber-passageiros-entre-final-de-2028-e-inicio-de-2029-informa-tarcisio-de-freitas/),
[L10 to Barra Funda](https://www.dgabc.com.br/Noticia/4253790/linha-10-turquesa-da-cptm-passa-a-ter-a-barra-funda-como-terminal-nesta-quinta-28).
Official Metrô, CPTM and Motiva pages could not be opened; re-check them before the design gate.

---

## Sydney — built 2026-12-02 (research checked 2026-12-02)

Built as `src/maps/sydney/`: the ring below, stitched at Lidcombe rather than Regents Park (T6
from Lidcombe keeps Berala on the ring), with T2, L1, T1 to Barangaroo · Wynyard and the F3 ferry
instead of F4. See NEW_CITY_GUIDE.md §11.

The ring in the earlier note (Metro Chatswood → Central + T1 North Shore) has only about 15–17
stops. Since Metro M1 reached Bankstown (opened 2026-10-30; the 2026 TfNSW timetable summary says
"second half of 2026") a much larger ring closes. M1 now runs Tallawong – Epping – Chatswood – CBD –
Sydenham – Bankstown.

**Best ring — 38 stops (M1 + T9 + T3 + T6), every joint an official interchange (\*)**
- M1: Bankstown\* → Punchbowl → Wiley Park → Lakemba → Belmore → Campsie → Canterbury → Hurlstone
  Park → Dulwich Hill → Marrickville → Sydenham → Waterloo → Central → Gadigal → Martin Place →
  Barangaroo → Victoria Cross → Crows Nest → Chatswood → North Ryde → Macquarie Park → Macquarie
  University → Epping\*
- T9: Eastwood → Denistone → West Ryde → Meadowbank → Rhodes → Concord West → North Strathfield →
  Strathfield\*
- T3: Homebush → Flemington → Lidcombe → Berala → Regents Park\*
- T6: Birrong → Yagoona → Bankstown

**Inside and around**
- Crossing inside: T2 Inner West Strathfield → Burwood … Newtown → Macdonaldtown (dot) → Redfern →
  Central (10); L1 light rail Central → Capitol Square … Pyrmont Bay, The Star, Glebe, Rozelle Bay,
  Lilyfield, Leichhardt North … Dulwich Grove → Dulwich Hill (21); T1 North Shore Chatswood →
  Artarmon … North Sydney → Milsons Point → Wynyard → Town Hall → Central (8, a parallel chord that
  weaves either side of M1); F4 ferry Circular Quay → Milsons Point → McMahons Point → Balmain East
  → Barangaroo → Pyrmont Bay.
- Optional east side: City Circle (Circular Quay, St James, Museum), L2/L3 on George St, the T8
  airport arc Central → Green Square → Mascot → Domestic → International → Wolli Creek → Tempe →
  Sydenham, a Hornsby second loop (T1 north + T9 north, ~15 stops).
- Board ≈ 92 usable stops — trimming, not filling, is the work.
- Cut as dead ends: T4 beyond Martin Place, the L2 Randwick and L3 Kingsford arms, T7 Olympic Park,
  F3 Parramatta River ferry, outer tails of T1, T3, T4, T8, T9; L4 Westmead – Carlingford (opened
  2024-12-20) is off the board.
- Fallback 29-stop ring: M1 Chatswood → Epping, T9 → Strathfield, T2 → Central, M1 → Chatswood.

**Notes and risks**
- **T6 after the M1 opening is unconfirmed.** Bankstown's new interchange (opened 2026-03-22) has a
  Sydney Trains entrance for T6, which suggests it stays; without T6 the ring breaks.
- CBD crowding: Gadigal – Town Hall (~250 m), Wynyard – Barangaroo – Martin Place, M1 and T1
  weaving on the North Shore.
- Ferry joints at Barangaroo and Milsons Point are **unconfirmed** as official transfers (only F4
  uses them, not the ring).
- Erskineville and St Peters may move fully to T4 from 2026-11-15 (**unconfirmed**).
- Water: the harbour (M1 under it west of the bridge, T1 over the Harbour Bridge), the Parramatta
  River inside the ring (T9 crosses at Meadowbank – Rhodes), the Lane Cove River, Darling Harbour,
  Rozelle and Blackwattle Bays, the Cooks River, Cockatoo Island. The ring spans about 16 × 13 km.
- Colours (Wikipedia modules, not yet checked against TfNSW): M1 #168388, T1 #F99D1C, T2 #0098CD,
  T3 #F37021, T4 #005AA3, T6 #7D3F21, T8 #00954C, T9 #D11F2F, L1 #BE1622, L2 #DD1E25, L3 #781140.
- Landmarks: Harbour Bridge, Opera House and Circular Quay, Barangaroo, Darling Harbour, The Star,
  the Fish Market, QVB, Chinatown, Newtown, Martin Place, Lakemba, the airport. Hubs: Central,
  Strathfield, Chatswood, Epping or Bankstown.
- No new locale (`en`).

Sources: [M1](https://en.wikipedia.org/wiki/Metro_North_West_%26_Bankstown_Line),
[City & Southwest](https://en.wikipedia.org/wiki/Sydney_Metro_City_%26_Southwest),
[T2](https://en.wikipedia.org/wiki/Leppington_%26_Inner_West_Line),
[T6](https://en.wikipedia.org/wiki/Lidcombe_%26_Bankstown_Line),
[TfNSW — T6 reopens](https://www.transport.nsw.gov.au/news-and-events/media-releases/t6-lidcombe-bankstown-line-reopens-for-train-services-from-30-june),
[Bankstown interchange](https://www.sydneymetro.info/article/bankstowns-new-transport-hub-now-open),
[2026 timetable changes](https://transportnsw.info/document/9002/2026-train-timetable-changes-summary.pdf),
[L1](https://en.wikipedia.org/wiki/Inner_West_Light_Rail),
[F4](https://en.wikipedia.org/wiki/Pyrmont_Bay_ferry_services),
[Parramatta Light Rail](https://en.wikipedia.org/wiki/Parramatta_Light_Rail),
colours: [Sydney Trains](https://en.wikipedia.org/wiki/Module:Adjacent_stations/Sydney_Trains),
[Sydney Metro](https://en.wikipedia.org/wiki/Module:Adjacent_stations/Sydney_Metro),
[Sydney Light Rail](https://en.wikipedia.org/wiki/Module:Adjacent_stations/Sydney_Light_Rail).

---

## Taipei — built 2026-12-10 (research checked 2026-12-10)

Built as `src/maps/taipei/` (no new locale: `zh-TW` exists). See NEW_CITY_GUIDE.md §11.

The Circular Line opened only its first stage (Y07 Dapinglin – Y20 New Taipei Industrial Park, 14
stations); the north and south sections are due about 2031 and the east section 2032–2034, and the
Wanda Line's first phase (end of 2027) is not open. Of the stitched rings that obey the 2–4 line
rule, the longest closes through four official interchanges:

**Ring — 29 stops (Circular + Airport MRT + Zhonghe–Xinlu + Songshan–Xindian), every joint an
official interchange (\*)**
- Circular: Dapinglin\* → Shisizhang → Xiulang Bridge → Jingping → Jing'an → Zhonghe → Qiaohe →
  Zhongyuan → Banxin → Banqiao → Xinpu Minsheng → Touqianzhuang → Xingfu → New Taipei Industrial
  Park\*
- Airport MRT: → Sanchong\*
- Zhonghe–Xinlu (Luzhou branch → trunk): → Cailiao → Taipei Bridge → Daqiaotou → Minquan W. Rd. →
  Zhongshan Elementary School → Xingtian Temple → Songjiang Nanjing → Zhongxiao Xinsheng → Dongmen →
  Guting\*
- Songshan–Xindian: → Taipower Building → Gongguan → Wanlong → Jingmei → Dapinglin

Inside: Bannan (Xinpu Minsheng ↔ Xinpu, an official out-of-station transfer merged into one cell →
Ximen → Taipei Main Station → Zhongxiao Xinsheng), Tamsui–Xinyi (Minquan W. Rd. → Taipei Main →
Dongmen), Songshan–Xindian (Guting → Ximen → Zhongshan → Songjiang Nanjing), the Zhonghe branch
(Guting → Jing'an), the Xinzhuang branch (Touqianzhuang → Sanchong) and the Airport MRT link
(Sanchong → Taipei Main; its Taipei Main Station is merged into Taipei Main Station). East of the
ring Bannan runs on to Nangang Exhibition Center and the Wenhu Line loops back through Neihu and
Songshan Airport to Daan, where Tamsui–Xinyi ends. 44 cells / 23 dots (67 stops).

Rejected rings: Circular + Orange + Green only (28, the Sanchong joint misses), a 31–32 stop ring
that leaves Taipei Main outside, a six-line ring (51 stops, breaks the 2–4 rule) and a second east
loop (nothing crosses inside it).

Risks: the real Circular Line north, south and east sections (2031–2034) would replace the stitched
ring; Wikidata's Circular codes were off by one around Banqiao (BL07 is Y16 Banqiao, Y17 Xinpu
Minsheng, Y18 Touqianzhuang, Y19 Xingfu, Y20 New Taipei Industrial Park); Xinzhuang Fuduxin is an
Airport MRT stop only.

Sources: station coordinates and names from Wikidata (P625, P465 line colours), rivers from
OpenStreetMap (ODbL),
[Taipei Circular](https://www.bnext.com.tw/article/65327/mrt-taipei-circle-line-south-north).

## Milan — built 2026-12-10 (research checked 2026-12-10)

Built as `src/maps/milan/` with a new `it` locale. See NEW_CITY_GUIDE.md §11.

The screening note had the two trams joined at Centrale and Porta Genova. They really share track
between Piazza XXIV Maggio and Porta Genova and from Viale Monte Santo towards Centrale, so the ring
joins at **Piazza XXIV Maggio** and **Viale Monte Santo**; Centrale stays off the ring and M2 and M3
both end there, each turning onto the other.

**Ring — 46 stops (tram 9 + tram 10), 22 cells + 24 dots**
- Tram 9 (Spanish walls, south-east): Repubblica → Vittorio Veneto → Porta Venezia → Piave →
  Tricolore → Premuda → Cinque Giornate → Monte Nero (Spartaco, Bergamo, Pier Lombardo) → Porta
  Romana → Sabotino → Ripamonti → Bligny → Bocconi → Porta Lodovica → Col di Lana → Piazza XXIV
  Maggio.
- Tram 10 (west and north): Viale Gorizia → Vigevano/Corsico → Porta Genova → Cantore → Coni Zugna
  (Solari) → Aquileia → San Michele del Carso / De Meis → Baracca → Conciliazione → Ariosto → Quinto
  Alpini → Pagano/Canova → Arco della Pace → Sempione (Canova, Villasanta, Procaccini) → Gramsci →
  Procaccini/Lomazzo → Procaccini/Nono → Bramante → Monumentale → Farini → Garibaldi → Rosales →
  Monte Grappa → Principessa Clotilde → Viale Monte Santo.
- Tram stops are street pairs 250–300 m apart; most became dots and each cell takes the leading
  street or place name.

**Inside**
- M1 Porta Venezia → Palestro → San Babila → Duomo → Cordusio → Cairoli → Cadorna → Conciliazione;
  M2 Centrale → Gioia → Garibaldi → Moscova → Lanza → Cadorna → Sant'Ambrogio → Sant'Agostino →
  Porta Genova; M3 Centrale → Repubblica → Turati → Montenapoleone → Duomo → Missori → Crocetta →
  Porta Romana; M4 Tricolore → San Babila → Sforza-Policlinico → Santa Sofia → Vetra → De Amicis →
  Sant'Ambrogio → Coni Zugna.
- Left off: M5 (its Garibaldi – Monumentale chord runs beside the ring), the tram 9/10 tails to
  Centrale, the Passante and S-lines.

**Notes and risks**
- Tram 10 is diverted 2026-12-03 → 2027-03-30 for works; the map keeps the regular route.
- All ATM trams are #F38230; tram 10 takes a provisional ochre (#B7791F) so the two ring segments
  read apart. M4's official #1F3E6D is too dark on the board and is drawn #3B6FC9.
- Water: the Darsena basin and the Naviglio Grande / Pavese (OSM); Piazza XXIV Maggio and Viale
  Gorizia sit on the Darsena's south quay and are nudged off its edge (render only).
- Traffic: Coni Zugna (M4 terminus right after two ring dots) collects 3.3× the mean stops in
  Classic and won 49–58% as an HQ, so it is a hub instead of San Babila; the inner M4 and M3 cells
  see 0.2–0.5×. Prices follow traffic, not the zone letters.
- Landmarks: Duomo, Castello Sforzesco (Cairoli), Scala, the Navigli, Porta Nuova / Bosco
  Verticale, Arco della Pace, the Monumentale. Hubs: Centrale, Garibaldi, Cadorna, Coni Zugna.

Sources: route relations in OpenStreetMap (tram 9 rel 929849, tram 10 rel 5637210, M1 919277, M2
919291, M3 919312, M4 14937463; Darsena way 345030396, Naviglio Grande 146524627, Naviglio Pavese
297207165), colours from Wikidata P465,
[Trams in Milan](https://en.wikipedia.org/wiki/Trams_in_Milan),
[Milan Metro](https://en.wikipedia.org/wiki/Milan_Metro),
[Milan tram 9](https://transitapp.com/en/region/milano/atm-milano/tram-9),
[Milan tram 10](https://transitapp.com/en/region/milano/atm-milano/tram-10).

---

## Istanbul — viable, not selected (research checked 2026-12-02)

The ring in the earlier note (M2 Yenikapı → Taksim, F1, ferry to Üsküdar, Marmaray back) has about
8 stops and shares M2's track with any larger ring, so it is not even a second loop. Marmaray has no
stop in service between Yenikapı and Sirkeci.

**Best ring — 32 stops, European side (M2 + M7 + M3 + Marmaray)**
- M2: Yenikapı\* → Vezneciler → Haliç → Şişhane → Taksim → Osmanbey → Şişli-Mecidiyeköy\*
- M7: Çağlayan … Kâzım Karabekir → Yenimahalle → Karadeniz Mahallesi → … → Mahmutbey\* (14)
- M3: Yenimahalle → Kirazlı … İncirli → Özgürlük Meydanı\* (= Marmaray Bakırköy, one merged cell)
- Marmaray: Yenimahalle → Zeytinburnu → Kazlıçeşme → Yenikapı
- Crossing inside (~54 stops): M1A Yenikapı → İncirli (11), M1B Otogar → Kirazlı (4), T5 along the
  Golden Horn Haliç/Küçükpazar → Alibeyköy (10), T4 Topkapı → Karadeniz Mahallesi/KİPTAŞ (13), T1
  Aksaray → Zeytinburnu → Bağcılar (16). Outer pocket: T1 Aksaray → Sultanahmet → Sirkeci →
  Eminönü → Karaköy → Kabataş + F1 to Taksim (11). Board ≈ 97 stops.
- The Asian ring (Marmaray + M8 + M5, ~30 stops) is not viable: only M4 and the Metrobüs cross it.

**Why not now**
- Haliç station stands on the Golden Horn bridge — it breaks the station-outside-waterways test.
- Repeated names (Yenimahalle on M3, M7 and Marmaray; Kâzım Karabekir; two Göztepes).
- No official hex colours found; the T4 – M7 joint (KİPTAŞ Venezia or Karadeniz) is unclear; two
  walking transfers (Bağcılar, Laleli – Vezneciler) may not be official.
- The Bosphorus stays outside the ring. Needs a new `tr` locale.
- Opening soon: M12 2026-12-19, M7 Kabataş – Yıldız (Dec 2026 or 2028, sources disagree), M14 Apr
  2027.

Sources: [Istanbul Metro](https://en.wikipedia.org/wiki/Istanbul_Metro),
[M2](https://en.wikipedia.org/wiki/M2_(Istanbul_Metro)), [M3](https://en.wikipedia.org/wiki/M3_(Istanbul_Metro)),
[M7](https://en.wikipedia.org/wiki/M7_(Istanbul_Metro)), [T4](https://en.wikipedia.org/wiki/T4_(Istanbul_Tram)),
[T5](https://en.wikipedia.org/wiki/T5_(Istanbul_Tram)), [Marmaray](https://en.wikipedia.org/wiki/Marmaray),
[M12 date](https://www.cnbce.com/haberler/istanbulun-yeni-metro-hattinda-sona-dogru-acilis-icin-tarih-verildi-h40658).

---

## San Francisco — borderline (research checked 2026-12-02)

Running: F Market & Wharves, the Powell–Hyde, Powell–Mason and California cable cars, the Central
Subway (T). E Embarcadero has been suspended since 2020-03-17. The 2026 budget threatened historic
service; Prop H and the regional measure (2026-11-03) avert the cuts for now.

- Best ring — 44 stops: Powell–Hyde Powell & Market → Powell & California (C) → Jackson & Mason
  (PM) → … → Hyde & Beach, a ~250 m walk to F Jones & Beach, then F along the waterfront (Pier 39,
  Ferry Building) and Market Street back to 5th. Inside: Powell–Mason (11, needs a ~3-block walk at
  Taylor & Bay) and California (8). Muni Metro T + N form a small second loop south of Market.
  Board ≈ 58–69 stops.
- Why borderline: every ring that reaches the waterfront closes on a 2–3 block street walk with no
  fare transfer (cable car tickets carry no transfers), and the board is about 2.5 × 2 km with stops
  one block apart. Cable car colours are not published. `en`.

Sources: SFMTA [F](https://www.sfmta.com/routes/f-market-wharves),
[Powell–Hyde](https://www.sfmta.com/routes/powell-hyde-cable-car),
[Powell–Mason](https://www.sfmta.com/routes/powell-mason-cable-car),
[California](https://www.sfmta.com/routes/california-cable-car),
[budget](https://www.sfmta.com/projects/sfmta-budget-planning-fy-2026-27-and-fy-2027-28),
[E Embarcadero](https://en.wikipedia.org/wiki/E_Embarcadero).

---

## Off-globe screening (checked 2026-12-02)

A quick screen of cities not yet on the globe, to see which could follow São Paulo and Sydney.
Stop counts are approximate steps along the ring from line pages — re-count before a design gate.
"Covered country" cities (Melbourne, Hong Kong, Monterrey, Hamburg, …) are left off by the
new-countries-first policy.

| City | Best ring (≈ stops) | Crossing inside | ≈ Usable | Locale | Verdict |
|---|---|---|---|---|---|
| **Santiago** | L1 Los Héroes → Tobalaba, L4 → Vicuña Mackenna, L4A → La Cisterna, L2 → Los Héroes (39) | L3, L5, L6 | 70+ | `es` | Viable now |
| **Kuala Lumpur** | MRT Putrajaya Kwasa Damansara → Titiwangsa → TRX, MRT Kajang TRX → Pasar Seni → Kwasa Damansara (35) | Kelana Jaya, Ampang, Monorail, KTM | ~60 | + `ms` | Viable now |
| **Milan** | Tram 9 + 10 around the Bastioni, joined at Piazza XXIV Maggio and Viale Monte Santo (46) | M1, M2, M3, M4 | 66 | + `it` | Shipped (see the Milan section) |
| Toronto | L5 Eglinton Cedarvale → Kennedy, L2 → St George, L1 → Cedarvale (39); L5 opened 2026-02-08 | L1 Yonge only (4 stops); downtown U as a second loop | ~57 | `en` | Viable, weak inside |
| Vienna | U4 Hütteldorf → Karlsplatz → Heiligenstadt + S45 → Hütteldorf (27) | U6, U3, U2, U1, Ring trams | ~50 | `de` | Viable, at the 27 floor |
| Helsinki | Metro Keilaniemi → Itäkeskus + Jokeri light rail 15 (46) | commuter rail via Pasila, trams | ~55 | + `fi` | Viable, suburban inside |
| Manila | LRT-1 + MRT-3 + LRT-2 (26) | Pasig River ferry | ~32 | `en` | After North Avenue Common Station (Q1 2028) |
| Montréal | Orange U + Blue (25) | Green | ~35–40 | `fr` | Too few stops |
| Budapest | trams 4/6 + 61 (24) | M1–M4 | ~55 | + `hu` | Short loop |
| Tehran | L1 + L2 + L6 + L7 (32) | unclear | large | + `fa` (RTL) | L6 south still being built |
| Jakarta | KRL Cikarang loop (15) | Bogor line | ~35 | + `id` | Loop too short |
| Stockholm | Green + Tvärbanan (25) | Red, Blue | ~35–40 | + `sv` | Short, water inside |

Not viable now: Buenos Aires (best ring ~17; Line F 2031), Vancouver (~22, nothing inside), Lima
(Line 2 ~2028, no ring), Bogotá (one line, 2028), Panama City, Rio de Janeiro, Medellín, Caracas;
Brussels (loop 18), Amsterdam, Oslo (13), Bucharest, Prague, Warsaw, Athens, Kyiv; Lisbon (21 after
Q1 2027), Porto (Ruby 2028), Naples (loop ~2030+); Tashkent (Circle line unfinished), Tel Aviv
(Purple 2028, Green ~2029), Ho Chi Minh City, Hanoi, Baku, Almaty, Doha, Lagos, Gautrain, Algiers,
Auckland (CRL opened 2026-09-13; ring ~15).

Later: Kuala Lumpur's real MRT3 Circle Line (~31 stations, ~2030) could replace the stitched ring;
Manila's LRT-1 + MRT-3 ring (~32) after 2028.

Notes per viable city:
- **Santiago**: joints all official; inner interchanges at Irarrázaval, Ñuñoa, Ñuble; L1 west + L5
  west can form a second loop; the Mapocho, Santa Lucía and San Cristóbal hills; La Moneda,
  Costanera Center, Estadio Nacional. Risk: dense central interchanges. L7 is due late 2028.
- **Kuala Lumpur**: the west lobe is suburban; the Klang–Gombak confluence; Petronas Towers,
  Merdeka 118, Batu Caves. LRT3 Shah Alam opened 2026-06-29 (outside the ring).
- **Milan**: a two-line tram ring, many closely spaced stops with street-pair names — cell choice
  and spacing are the work; Duomo, Castello, Scala, Navigli, Porta Nuova. M4 complete since 2024-10.
- **Toronto**: only one line crosses the main ring (Cairo's ISS-079 weakness); streetcars cross the
  downtown U; Lake Ontario and the Don Valley. Check that every L5 stop is in regular service.
- **Vienna**: leans on an S-Bahn segment (S45); the Danube Canal and Wien River on the edge;
  Stephansdom, Hofburg, Schönbrunn.

Sources: [Metro de Santiago](https://es.wikipedia.org/wiki/Metro_de_Santiago),
[L7 late 2028](https://www.cnnchile.com/pais/linea-7-de-metro-alcanza-40-de-avance-y-se-estima-que-abrira-a-fines-de-2028/),
[TTC Line 5 start](https://www.ttc.ca/news/2026/February/TTC-to-begin-phased-start-to-service-on-Line-5-Eglinton),
[KL Circle Line](https://en.wikipedia.org/wiki/Circle_Line_(Kuala_Lumpur)),
[LRT3 opening](https://paultan.org/2026/06/28/lrt3-shah-alam-line-officially-launched-by-pm-opens-to-public-6am-tomorrow-free-rides-till-july-31/),
[Trams in Milan](https://en.wikipedia.org/wiki/Trams_in_Milan),
[Milan tram 9](https://transitapp.com/en/region/milano/atm-milano/tram-9),
[Milan tram 10](https://transitapp.com/en/region/milano/atm-milano/tram-10),
[Vienna S45](https://de.wikipedia.org/wiki/S-Bahn-Linie_S45_(Wien)),
[Helsinki line 15](https://en.wikipedia.org/wiki/Helsinki_light_rail_line_15),
[Manila Common Station](https://mb.com.ph/2026/07/30/after-years-of-delays-common-station-gets-new-partial-2028-opening-target),
[Lisbon Linha Circular](https://www.sabado.pt/portugal/detalhe/abertura-da-linha-circular-do-metro-de-lisboa-no-primeiro-trimestre-de-2027),
[Auckland CRL](https://at.govt.nz/about-us/news-events/media-centre/2026-media-releases/all-aboard-what-you-need-to-know-about-city-rail-link-opening-13-september).

---

## Covered-country screening (checked 2026-12-02)

The same quick screen for cities in countries that already have a map, ignoring the
new-countries-first policy for comparison. Stop counts are approximate (re-count before a design
gate); "same as …" notes how the board would differ from the shipped map of that country.

| City | Best ring (≈ stops) | Crossing inside | ≈ Usable | Locale | Verdict |
|---|---|---|---|---|---|
| **Chongqing** | Loop line, real (33) | L1, monorails L2/L3, L6, L9, L10 | 70+ | `zh-CN` | Viable now |
| **Nagoya** | Meijō Line, real (28) | Higashiyama, Tsurumai, Sakura-dōri, JR Chūō, Meitetsu Seto | ~65 | `ja` | Viable now |
| **Lyon** | Tram T1 + T6, joined at Debourg and La Doua–Gaston Berger (44); T6 Nord opened 2026-02-14 | Metro A, B, D; T2, T3, T4 | 90+ | `fr` | Viable now |
| Wuhan | L12, real (37); closed 2026-10-29 | L1–L8 and more | 80+ | `zh-CN` | Viable; map data may lag |
| Hong Kong | Island → TKO → Kwun Tong → Tsuen Wan → Tung Chung (28) | Tsuen Wan, East Rail, Tuen Ma, Star Ferry | ~45–50 | `zh-TW` | Viable, tight; dense Kowloon |
| Chengdu | L7, real (31) | L1–L6, L8, L9 | 70+ | `zh-CN` | Viable now |
| Guangzhou | L11, real (31–32); opened 2024-12-28 | L1–L8, APM | 70+ | `zh-CN` | Viable now |
| Barcelona | L1 Pl. de Sants → La Sagrera, L5 → Vall d'Hebron, L3 → Diagonal, L5 → Pl. de Sants (30) | L5, L2, L4, central L3, FGC | 100+ | + `ca` | Viable now |
| Osaka | JR ring Osaka → Tennōji → Kyūhōji → Shin-Osaka → Osaka (27) | Loop east half, six Metro lines, Keihan, Kintetsu | 100+ | `ja` | Viable, at the 27 floor; densest inside |
| Mumbai | Line 1 + Central + Aqua + Western (37) | Aqua | 80+ | + `mr` | Viable; ring passes Dadar twice |
| Busan | Line 2 + Line 3 (38) | Line 1 (3 stops) | ~52 | `ko` | Weak now; better after Sasang–Hadan (2027) |
| Hamburg | U1 + S1 + U3 south (27); U3 alone 23 | U1, U2, U3 north, S-Bahn | ~70 | `de` | Viable, at the 27 floor |
| Portland | Streetcar A/B Loop, real (~30) | MAX Blue/Red, Yellow/Orange | ~55–60 | `en` | Viable; tiny board (3 × 2.5 km) |
| Taipei | Circular → Airport → Orange → Green (29) | Blue, Red, Green, Brown | 67 | `zh-TW` | Built 2026-12-10; real loop 2031+ |
| Kaohsiung | Circular light rail, real (38) | Red, Orange | ~55 | `zh-TW` | Viable (tram loop) |
| Xi'an | L8, real (37) | L1–L6, L9 | 70+ | `zh-CN` | Viable; too much like Beijing |
| Zhengzhou | L5, real (32) | L1–L4 | ~60 | `zh-CN` | Viable; plain theme |
| Shenzhen | L5 + L2 (60) | L1, L3, L4, L7, L9–L14 | 100+ | `zh-CN` | Viable; heavy trimming |
| Shanghai | L4, real (26) | L1, L2, L7–L10, L12–L14 | 100+ | `zh-CN` | One stop under the 27 floor |
| Cologne | Stadtbahn 13 + 4 + 18 (26–28) | 1/7, 3/4/5, 9, 12/15, 16 | ~70 | `de` | Borderline; re-count |
| Melbourne | City Circle tram 35, real (~27) | CBD trams, City Loop, Metro Tunnel | ~70 | `en` | Tiny board, one-way loop |
| Guadalajara | Mi Macro Periférico BRT + L1 (45) | L3 | 60–80 | `es` | Only with a BRT ring segment |
| Washington DC | Purple + Orange + Red (41) | Red, Green | ~65 | `en` | After the Purple Line (late 2027–2028) |
| Incheon | Incheon L2 + AREX + Incheon L1 + Suin + Seoul L1 (43) | L1, L7, Incheon L2 | ~60 | `ko` | Viable; overlaps Seoul |
| Kolkata | Blue + Green + Orange (30) | Sealdah South line | ~45 | + `bn` | After the Orange gap (Dec 2026 / Jan 2027) |
| Bengaluru | Purple + Green + Yellow + Blue (35) | Pink | ~55 | + `kn` | After Blue and Pink (2027) |
| Los Angeles, Philadelphia | E + K + C + A (29); MFL + NHSL + rail (43) | thin | ~42–50 | `en` | Borderline |

Not viable: Glasgow (real loop of 15), Newcastle (loop with an empty inside), Saint Petersburg,
Manchester, Birmingham, Liverpool, Munich, Frankfurt, Stuttgart, Marseille, Lille, Toulouse,
Bordeaux, Strasbourg, Montpellier (loop 18), Valencia, Bilbao, Seville, Kazan, Novosibirsk; Chennai
(24), Hyderabad, Kyoto, Sapporo, Fukuoka, Yokohama, Daegu, Daejeon (tram loop ~2030), Gwangju,
Jeddah, Alexandria, Rabat–Salé; Taichung, Hangzhou, Nanjing, Tianjin; Chicago, Boston, Seattle,
Dallas, San Diego, Denver, Monterrey, Rio de Janeiro, Brasília, Porto Alegre, Recife, Fortaleza,
Perth, Brisbane, Adelaide.

Notes on the strongest:
- **Chongqing**: the Loop line crosses the Jialing and Yangtze on its own bridges; the confluence at
  Chaotianmen is inside; steep hills; the L2/L3 monorails fit the monorail track style; Hongyadong,
  Jiefangbei, Liziba. The most unlike Beijing.
- **Nagoya**: every crossing line meets the loop twice (Higashiyama at Sakae and Motoyama, Tsurumai
  at Kamimaezu and Yagoto, Sakura-dōri at Hisaya-ōdōri and Aratama-bashi); Nagoya Castle, Atsuta
  Jingū, Ōsu Kannon, the Hori River. A compact real subway loop, unlike Tokyo's JR loop.
- **Lyon**: a real tram ring; the Rhône–Saône confluence, Fourvière, Bellecour, Part-Dieu,
  Confluence. A two-river, tram-heavy board unlike Paris. Part-Dieu and close tram stops need
  readability work.
- **Wuhan**: L12 (37 stations, 59.9 km) encloses Wuchang, Hankou and Hanyang, the Yangtze, the Han
  and lakes; the Yellow Crane Tower.
- **Hong Kong**: Victoria Harbour inside the ring, crossed by three lines; official names are English
  and traditional Chinese, so `zh-TW` script with Hong Kong characters fits without a Cantonese
  locale.
- **Barcelona**: official names are Catalan, so the city-native rule calls for `ca`. The L9/L10
  central section opens from late 2027 to about 2030.

Sources: [Chongqing Loop line](https://en.wikipedia.org/wiki/Loop_line_(Chongqing_Rail_Transit)),
[Wuhan L12](https://www.news.cn/20261029/8d146a00d86f4b519ac745c6194c7d5c/c.html),
[Guangzhou L11](https://www.stdaily.com/web/gdxw/2024-12/28/content_280116.html),
[Shanghai L4](https://en.wikipedia.org/wiki/Line_4_(Shanghai_Metro)),
[Taipei Circular](https://www.bnext.com.tw/article/65327/mrt-taipei-circle-line-south-north),
[Meijō Line](https://en.wikipedia.org/wiki/Meij%C5%8D_Line),
[Osaka Higashi Line](https://en.wikipedia.org/wiki/Osaka_Higashi_Line),
[Mumbai 2B/9](https://theprint.in/india/mumbai-metro-lines-9-and-2b-open-for-commuters/2899298),
[Sasang–Hadan Line](https://en.wikipedia.org/wiki/Sasang%E2%80%93Hadan_Line),
[Lyon T6](https://fr.wikipedia.org/wiki/Ligne_6_du_tramway_de_Lyon),
[Hamburg U3](https://de.wikipedia.org/wiki/U-Bahn-Linie_3_(Hamburg)),
[Barcelona L9](https://en.wikipedia.org/wiki/Barcelona_Metro_line_9),
[Portland A/B Loop](https://en.wikipedia.org/wiki/A_and_B_Loop),
[Purple Line](https://marylandmatters.org/2026/10/05/purple-line-opening-date-is-dynamic-mta-official-tells-montgomery-county-panel/),
[Melbourne City Circle](https://en.wikipedia.org/wiki/City_Circle_tram).

---

## Dubai — pin removed 2026-12-02 (checked 2026-11-30, re-checked with all modes 2026-12-02)

**Running today:** Metro Red and Green (meeting at Union and BurJuman), Dubai Tram (Red at Sobha
Realty and DMCC, Palm Monorail at Palm Jumeirah), RTA marine routes: FR1 Al Ghubaiba ↔ Dubai Canal
(about 2 round trips a day, tourist fare), FR2 Dubai Canal ↔ Bluewaters ↔ Dubai Marina Mall, FR5
Al Ghubaiba ↔ Sharjah, Creek abras CR1–CR7, CR9 Festival City ↔ Creek Harbour, CR11 Al Jaddaf ↔
Creek Harbour, BM2 Al Jaddaf ↔ Festival City, DC3 Al Jaddaf ↔ d3 (weekends), DC2 Al Wajeha ↔
Marasi ↔ Business Bay ↔ Godolphin ↔ Sheikh Zayed Road.

- Red + Green alone: an ~8-stop ring at the Creek mouth — too small.
- Red (BurJuman → Business Bay) + canal water bus + Green does **not** close: DC2 does not reach Al
  Jaddaf or d3, and whether Al Wajeha is d3 is **unconfirmed**.
- Best ring today (~24 stops): Green Al Ghubaiba → Al Ras → Gold Souq → Baniyas Square → Union; Red
  Union → BurJuman → … → Burj Khalifa/Dubai Mall → Business Bay → … → Sobha Realty; Tram Dubai Marina
  → Dubai Marina Mall; Ferry FR2 → Bluewaters → Dubai Canal, FR1 → Al Ghubaiba. Inside: only the
  Green chord Al Ghubaiba → Al Fahidi → BurJuman (abra CR5 by walking links).
- Why it fails: two joints are street walks without an official transfer (Marina Mall marine
  station ↔ tram stop; Al Ghubaiba marine station ↔ Metro), and FR1 sails about twice a day.
- After 2029-09-09: Blue Line Route 1 Creek (Green) → Dubai Creek Harbour → Ras Al Khor →
  International City → Academic City (10 stations) and Route 2 Centrepoint (Red) → Mirdif → Al
  Warqa → International City (4) close a Blue + Red + Green ring around the Creek.
- Needs Arabic (RTL).

**Re-check with every RTA mode (2026-12-02)** — from RTA's marine flyer dated November 2026, whose
"Integration" table lists the metro or tram station within 500 m of each marine station.
- The two weak joints above are now RTA-listed: Al Ghubaiba marine ↔ Al Ghubaiba metro, and Dubai
  Marina Mall South marine ↔ Dubai Marina Mall / JLT tram and DMCC metro.
- Still tourist ferries: FR1 leaves Al Ghubaiba at 13:00 and 18:00 and Dubai Canal at 14:25 and
  19:25; FR2 runs twice a day each way; AED 25–35 with separate tickets.
- Best ring stays 24 stops (Green Al Ghubaiba → Union, Red → BurJuman … Business Bay … Sobha Realty
  → DMCC, tram → Dubai Marina Mall, FR2 → Bluewaters → Dubai Canal, FR1 → Al Ghubaiba). Inside: the
  Green chord via Sharaf DG and the Creek abras (CR1 Bur Dubai ↔ Deira Old Souq 06:00–24:00, CR2 24
  hours, CR4/CR5 from Al Fahidi), plus tourist canal abras. Board ≈ 32–35 stops.
- An abra hop (Union → Baniyas marine → Al Seef → Al Fahidi marine → Sharaf DG → BurJuman) would make
  26–28, but the only listed Al Seef – Al Fahidi route, CR7, is on hold.
- Not usable: DC2 does not reach Al Jaddaf and DC3 is on hold; water buses no longer serve the
  Creek; FR4 turns off Atlantis without a stop, so tram → Palm Monorail → FR4 does not close; no
  BRT; Etihad Rail's Al Yalayis (opened 2026-09-30) is one intercity stop.
- Blue Line: still 2029-09-09, no earlier phase; tunnelling phase 1 finished 2026-07. Counted
  directly, Red Centrepoint → BurJuman + Green → Creek + Blue Route 1 → International City → Route 2
  → Centrepoint is only ~19 stops (~24 through Green's Deira loop) — re-count before reinstating
  the pin.
- Red Line names differ between sources (Wikipedia: Garmin, Al Fardan Exchange; the flyer:
  ONPASSIVE, Al Khail).

Sources: [RTA timetables](https://rta.ae/links/timetables/en/timetables.html),
[RTA marine flyer (Nov 2026)](https://www.rta.ae/links/marine/rta-marine-flyer-en.pdf),
[The National — Blue Line tunnelling](https://www.thenationalnews.com/news/uae/2026/07/09/first-phase-of-tunnelling-complete-on-dubai-metro-blue-line/),
[RTA marine](https://rta.ae/wps/portal/rta/ae/public-transport/marine/about-marine),
[Transit — FR1](https://transitapp.com/en/region/dubai/rta/ferry-fr1),
[Dubai Media Office 2024-10](https://mediaoffice.ae/en/news/2024/october/24-10/rta-resumes-marine-transport-service-at-water),
[Dubai Media Office 2024-07](https://mediaoffice.ae/en/news/2024/july/29-07/rta-develops-two-marine-transport-lines),
[Gulf News — Blue Line guide](https://gulfnews.com/living-in-uae/transport/dubai-metro-blue-line-guide-routes-stations-key-features-and-opening-date-1.500157446),
[Gulf Business — Blue Line Sept 2029](https://gulfbusiness.com/?p=301599).
