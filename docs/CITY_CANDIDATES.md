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

## Dubai — after the Blue Line (2029-09-09) (checked 2026-11-30)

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

Sources: [RTA timetables](https://rta.ae/links/timetables/en/timetables.html),
[RTA marine](https://rta.ae/wps/portal/rta/ae/public-transport/marine/about-marine),
[Transit — FR1](https://transitapp.com/en/region/dubai/rta/ferry-fr1),
[Dubai Media Office 2024-10](https://mediaoffice.ae/en/news/2024/october/24-10/rta-resumes-marine-transport-service-at-water),
[Dubai Media Office 2024-07](https://mediaoffice.ae/en/news/2024/july/29-07/rta-develops-two-marine-transport-lines),
[Gulf News — Blue Line guide](https://gulfnews.com/living-in-uae/transport/dubai-metro-blue-line-guide-routes-stations-key-features-and-opening-date-1.500157446),
[Gulf Business — Blue Line Sept 2029](https://gulfbusiness.com/?p=301599).
