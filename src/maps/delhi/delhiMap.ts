import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  DELHI_BGM_ACT_STYLES,
  DELHI_CARD_I18N,
  DELHI_LINE_I18N,
  DELHI_MAP_I18N,
  DELHI_OPERATOR_NAMES,
  DELHI_STATION_I18N,
  DELHI_WATER_I18N,
  DELHI_ZONE_I18N,
} from './delhiI18n';

/**
 * Delhi — the Pink Line (Line 7) ring, closed on 8 March 2026 when the Majlis Park – Maujpur
 * section opened, with the Yellow, Blue (and its Vaishali branch), Red, Violet, Green (and its
 * Kirti Nagar branch) lines and the Airport Express inside it.
 *
 * Every non-loop line ends on the ring or at an interchange (the engine has no dead-end
 * turnback), and every inner line already runs ring-to-ring or ring-to-interchange. The Pink
 * Line's three-station Shiv Vihar spur is a dead end and stays off the board, as does everything
 * outside the ring (the Magenta, Grey, Aqua and Golden lines, Namo Bharat). The Vaishali branch is
 * drawn only to Karkarduma: its next stop, Anand Vihar, is the neighbouring ring station. Soorghat
 * (between Sonia Vihar and Jagatpur – Wazirabad) is built but not yet open, so it is not a stop;
 * Seva Teerth is the former Udyog Bhawan (renamed 14 February 2026) and Shree Ram Mandir the
 * former Mayur Vihar Pocket 1.
 *
 * Coordinates: Wikidata P625 (CC0). The Airport Express's Dhaula Kuan is joined to the ring's
 * Durgabai Deshmukh South Campus by a footbridge and shares its cell, which keeps the ring stop's
 * coordinates. Omitted stops (dots) record their real lat/lng; on the board they are drawn on the
 * straight interpolation between kept cells, like every other city map.
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  majlis_park: { name: '마즐리스 파크', fullName: '마즐리스 파크', lat: 28.7242, lng: 77.1820 }, // Majlis Park
  azadpur: { name: '아자드푸르', fullName: '아자드푸르', lat: 28.7073, lng: 77.1800 }, // Azadpur
  netaji_subhash_place: { name: '네타지 수바시 플레이스', fullName: '네타지 수바시 플레이스', lat: 28.6959, lng: 77.1525 }, // Netaji Subhash Place
  punjabi_bagh_west: { name: '펀자비 바그 웨스트', fullName: '펀자비 바그 웨스트', lat: 28.6728, lng: 77.1393 }, // Punjabi Bagh West
  rajouri_garden: { name: '라자우리 가든', fullName: '라자우리 가든', lat: 28.6490, lng: 77.1226 }, // Rajouri Garden
  mayapuri: { name: '마야푸리', fullName: '마야푸리', lat: 28.6371, lng: 77.1297 }, // Mayapuri
  delhi_cantonment: { name: '델리 칸토먼트', fullName: '델리 칸토먼트', lat: 28.6087, lng: 77.1404 }, // Delhi Cantonment
  durgabai_deshmukh_south_campus: { name: '사우스 캠퍼스', fullName: '두르가바이 데시무크 사우스 캠퍼스·다울라 쿠안', lat: 28.5894, lng: 77.1695 }, // Durgabai Deshmukh South Campus / Dhaula Kuan
  bhikaji_cama_place: { name: '비카지 카마 플레이스', fullName: '비카지 카마 플레이스', lat: 28.5702, lng: 77.1879 }, // Bhikaji Cama Place
  sarojini_nagar: { name: '사로지니 나가르', fullName: '사로지니 나가르', lat: 28.5758, lng: 77.1986 }, // Sarojini Nagar
  dilli_haat_ina: { name: '딜리 하트–INA', fullName: '딜리 하트–INA', lat: 28.5752, lng: 77.2073 }, // Dilli Haat – INA
  south_extension: { name: '사우스 익스텐션', fullName: '사우스 익스텐션', lat: 28.5686, lng: 77.2203 }, // South Extension
  lajpat_nagar: { name: '라지파트 나가르', fullName: '라지파트 나가르', lat: 28.5706, lng: 77.2365 }, // Lajpat Nagar
  ashram: { name: '아슈람', fullName: '아슈람', lat: 28.5722, lng: 77.2585 }, // Ashram
  sarai_kale_khan_nizamuddin: { name: '니자무딘', fullName: '사라이 칼레 칸–니자무딘', lat: 28.5894, lng: 77.2571 }, // Sarai Kale Khan – Nizamuddin
  mayur_vihar_i: { name: '마유르 비하르-I', fullName: '마유르 비하르-I', lat: 28.6041, lng: 77.2895 }, // Mayur Vihar-I
  trilokpuri_sanjay_lake: { name: '트릴록푸리', fullName: '트릴록푸리–산자이 호수', lat: 28.6137, lng: 77.3088 }, // Trilokpuri – Sanjay Lake
  ip_extension: { name: 'IP 익스텐션', fullName: 'IP 익스텐션', lat: 28.6319, lng: 77.3109 }, // IP Extension
  anand_vihar: { name: '아난드 비하르', fullName: '아난드 비하르', lat: 28.6469, lng: 77.3159 }, // Anand Vihar
  karkarduma: { name: '카르카르두마', fullName: '카르카르두마', lat: 28.6485, lng: 77.3056 }, // Karkarduma
  krishna_nagar: { name: '크리슈나 나가르', fullName: '크리슈나 나가르', lat: 28.6579, lng: 77.2903 }, // Krishna Nagar
  welcome: { name: '웰컴', fullName: '웰컴', lat: 28.6720, lng: 77.2779 }, // Welcome
  maujpur_babarpur: { name: '마우즈푸르', fullName: '마우즈푸르–바바르푸르', lat: 28.6921, lng: 77.2796 }, // Maujpur – Babarpur
  bhajanpura: { name: '바잔푸라', fullName: '바잔푸라', lat: 28.7036, lng: 77.2626 }, // Bhajanpura
  nanaksar_sonia_vihar: { name: '소니아 비하르', fullName: '나낙사르 소니아 비하르', lat: 28.7087, lng: 77.2425 }, // Nanaksar Sonia Vihar
  jagatpur_wazirabad: { name: '와지라바드', fullName: '자가트푸르–와지라바드', lat: 28.7211, lng: 77.2240 }, // Jagatpur – Wazirabad
  burari: { name: '부라리', fullName: '부라리', lat: 28.7300, lng: 77.1996 }, // Burari
  kashmere_gate: { name: '카슈미르 게이트', fullName: '카슈미르 게이트', lat: 28.6675, lng: 77.2280 }, // Kashmere Gate
  new_delhi: { name: '뉴델리', fullName: '뉴델리역', lat: 28.6422, lng: 77.2215 }, // New Delhi Railway Station
  rajiv_chowk: { name: '라지브 초크', fullName: '라지브 초크(코넛 플레이스)', lat: 28.6328, lng: 77.2196 }, // Rajiv Chowk (Connaught Place)
  central_secretariat: { name: '중앙청사', fullName: '센트럴 세크리테리엇(중앙청사)', lat: 28.6150, lng: 77.2118 }, // Central Secretariat
  mandi_house: { name: '만디 하우스', fullName: '만디 하우스', lat: 28.6258, lng: 77.2347 }, // Mandi House
  inderlok: { name: '인데르로크', fullName: '인데르로크', lat: 28.6734, lng: 77.1703 }, // Inderlok
  kirti_nagar: { name: '키르티 나가르', fullName: '키르티 나가르', lat: 28.6551, lng: 77.1515 }, // Kirti Nagar
  ashok_park_main: { name: '아쇼크 파크 메인', fullName: '아쇼크 파크 메인', lat: 28.6716, lng: 77.1550 }, // Ashok Park Main
  yamuna_bank: { name: '야무나 뱅크', fullName: '야무나 뱅크', lat: 28.6233, lng: 77.2679 }, // Yamuna Bank
  lal_qila: { name: '랄 킬라', fullName: '랄 킬라(붉은 요새)', lat: 28.6567, lng: 77.2367 }, // Lal Qila (Red Fort)
  akshardham: { name: '악샤르담', fullName: '악샤르담', lat: 28.6179, lng: 77.2794 }, // Akshardham
  chandni_chowk: { name: '찬드니 초크', fullName: '찬드니 초크', lat: 28.6578, lng: 77.2302 }, // Chandni Chowk
  karol_bagh: { name: '카롤 바그', fullName: '카롤 바그', lat: 28.6439, lng: 77.1885 }, // Karol Bagh
  khan_market: { name: '칸 마켓', fullName: '칸 마켓', lat: 28.6025, lng: 77.2279 }, // Khan Market
  ito: { name: 'ITO', fullName: 'ITO', lat: 28.6294, lng: 77.2413 }, // ITO
  vishwa_vidyalaya: { name: '비슈와 비디얄라야', fullName: '비슈와 비디얄라야(델리 대학교)', lat: 28.6948, lng: 77.2146 }, // Vishwa Vidyalaya (University of Delhi)
  laxmi_nagar: { name: '락슈미 나가르', fullName: '락슈미 나가르', lat: 28.6306, lng: 77.2776 }, // Laxmi Nagar
  shastri_park: { name: '샤스트리 파크', fullName: '샤스트리 파크', lat: 28.6682, lng: 77.2501 }, // Shastri Park
  patel_nagar: { name: '파텔 나가르', fullName: '파텔 나가르', lat: 28.6450, lng: 77.1693 }, // Patel Nagar
};

/** Omitted intermediate stops (dots) with their real coordinates */
const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  shalimar_bagh: { name: '샬리마르 바그', lat: 28.7018, lng: 77.1652 }, // Shalimar Bagh
  shakurpur: { name: '샤쿠르푸르', lat: 28.6858, lng: 77.1496 }, // Shakurpur
  esi_basaidarapur: { name: 'ESI–바사이다라푸르', lat: 28.6583, lng: 77.1274 }, // ESI – Basaidarapur
  naraina_vihar: { name: '나라이나 비하르', lat: 28.6241, lng: 77.1365 }, // Naraina Vihar
  sir_m_vishweshwaraiah_moti_bagh: { name: '모티 바그', lat: 28.5785, lng: 77.1757 }, // Moti Bagh
  vinobapuri: { name: '비노바푸리', lat: 28.5659, lng: 77.2505 }, // Vinobapuri
  shree_ram_mandir_mayur_vihar: { name: '슈리 람 만디르', lat: 28.6058, lng: 77.2987 }, // Shree Ram Mandir
  vinod_nagar_east: { name: '비노드 나가르 이스트', lat: 28.6200, lng: 77.3053 }, // Vinod Nagar East
  vinod_nagar: { name: '비노드 나가르', lat: 28.6250, lng: 77.3046 }, // Vinod Nagar
  karkarduma_court: { name: '카르카르두마 코트', lat: 28.6537, lng: 77.2958 }, // Karkarduma Court
  east_azad_nagar: { name: '이스트 아자드 나가르', lat: 28.6647, lng: 77.2850 }, // East Azad Nagar
  jaffrabad: { name: '자프라바드', lat: 28.6828, lng: 77.2747 }, // Jaffrabad
  yamuna_vihar: { name: '야무나 비하르', lat: 28.7024, lng: 77.2773 }, // Yamuna Vihar
  khajuri_khas: { name: '카주리 카스', lat: 28.7052, lng: 77.2545 }, // Khajuri Khas
  jharoda_majra: { name: '자로다 마즈라', lat: 28.7250, lng: 77.2137 }, // Jharoda Majra
  model_town: { name: '모델 타운', lat: 28.7028, lng: 77.1939 }, // Model Town
  gtb_nagar: { name: 'GTB 나가르', lat: 28.6982, lng: 77.2070 }, // GTB Nagar
  vidhan_sabha: { name: '비단 사바', lat: 28.6879, lng: 77.2218 }, // Vidhan Sabha
  civil_lines: { name: '시빌 라인스', lat: 28.6769, lng: 77.2250 }, // Civil Lines
  chawri_bazar: { name: '차우리 바자르', lat: 28.6496, lng: 77.2262 }, // Chawri Bazar
  patel_chowk: { name: '파텔 초크', lat: 28.6232, lng: 77.2118 }, // Patel Chowk
  seva_teerth: { name: '세바 티르트', lat: 28.6111, lng: 77.2120 }, // Seva Teerth
  lok_kalyan_marg: { name: '록 칼리안 마르그', lat: 28.5977, lng: 77.2112 }, // Lok Kalyan Marg
  jor_bagh: { name: '조르 바그', lat: 28.5861, lng: 77.2120 }, // Jor Bagh
  ramesh_nagar: { name: '라메시 나가르', lat: 28.6530, lng: 77.1315 }, // Ramesh Nagar
  moti_nagar: { name: '모티 나가르', lat: 28.6581, lng: 77.1426 }, // Moti Nagar
  shadipur: { name: '샤디푸르', lat: 28.6517, lng: 77.1582 }, // Shadipur
  rajendra_place: { name: '라젠드라 플레이스', lat: 28.6422, lng: 77.1783 }, // Rajendra Place
  jhandewalan: { name: '잔데왈란', lat: 28.6444, lng: 77.1998 }, // Jhandewalan
  ramakrishna_ashram_marg: { name: '라마크리슈나 아슈람 마르그', lat: 28.6393, lng: 77.2085 }, // Ramakrishna Ashram Marg
  barakhamba_road: { name: '바라캄바 로드', lat: 28.6300, lng: 77.2245 }, // Barakhamba Road
  supreme_court: { name: '대법원', lat: 28.6235, lng: 77.2425 }, // Supreme Court
  indraprastha: { name: '인드라프라스타', lat: 28.6205, lng: 77.2500 }, // Indraprastha
  nirman_vihar: { name: '니르만 비하르', lat: 28.6365, lng: 77.2868 }, // Nirman Vihar
  preet_vihar: { name: '프리트 비하르', lat: 28.6415, lng: 77.2951 }, // Preet Vihar
  keshav_puram: { name: '케샤브 푸람', lat: 28.6889, lng: 77.1618 }, // Keshav Puram
  kanhaiya_nagar: { name: '칸하이야 나가르', lat: 28.6824, lng: 77.1648 }, // Kanhaiya Nagar
  shastri_nagar: { name: '샤스트리 나가르', lat: 28.6701, lng: 77.1818 }, // Shastri Nagar
  pratap_nagar: { name: '프라타프 나가르', lat: 28.6667, lng: 77.1988 }, // Pratap Nagar
  pulbangash: { name: '풀방가시', lat: 28.6663, lng: 77.2070 }, // Pulbangash
  tis_hazari: { name: '티스 하자리', lat: 28.6672, lng: 77.2165 }, // Tis Hazari
  seelampur: { name: '실람푸르', lat: 28.6698, lng: 77.2667 }, // Seelampur
  jama_masjid: { name: '자마 마스지드', lat: 28.6502, lng: 77.2376 }, // Jama Masjid
  delhi_gate: { name: '델리 게이트', lat: 28.6401, lng: 77.2404 }, // Delhi Gate
  janpath: { name: '잔파트', lat: 28.6251, lng: 77.2192 }, // Janpath
  jawaharlal_nehru_stadium: { name: '자와할랄 네루 스타디움', lat: 28.5904, lng: 77.2330 }, // Jawaharlal Nehru Stadium
  jangpura: { name: '장푸라', lat: 28.5833, lng: 77.2397 }, // Jangpura
  punjabi_bagh: { name: '펀자비 바그', lat: 28.6729, lng: 77.1461 }, // Punjabi Bagh
  satguru_ram_singh_marg: { name: '사트구루 람 싱 마르그', lat: 28.6620, lng: 77.1576 }, // Satguru Ram Singh Marg
  shivaji_stadium: { name: '시바지 스타디움', lat: 28.6288, lng: 77.2114 }, // Shivaji Stadium
};

/**
 * Line colours: Wikidata P465 (Delhi Metro lines). Three official colours are replaced on the
 * dark board: the Pink Line's coral (#FF5872) reads as the Red Line (#FF2D16) where they meet at
 * Netaji Subhash Place and Welcome, so the ring uses a pinker #F06EAA close to DMRC's map pink;
 * the Blue Line's navy (#102694) and the Violet Line's deep purple (#553592) vanish on the board
 * and are lightened (#3A7BD5, #8E4FB8). Branches share their line's colour.
 */
const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'PINK',
    name: '핑크라인',
    color: '#F06EAA',
    isLoop: true,
    stations: [
      'majlis_park', 'azadpur', 'shalimar_bagh', 'netaji_subhash_place', 'shakurpur',
      'punjabi_bagh_west', 'esi_basaidarapur', 'rajouri_garden', 'mayapuri', 'naraina_vihar',
      'delhi_cantonment', 'durgabai_deshmukh_south_campus', 'sir_m_vishweshwaraiah_moti_bagh', 'bhikaji_cama_place', 'sarojini_nagar',
      'dilli_haat_ina', 'south_extension', 'lajpat_nagar', 'vinobapuri', 'ashram',
      'sarai_kale_khan_nizamuddin', 'mayur_vihar_i', 'shree_ram_mandir_mayur_vihar', 'trilokpuri_sanjay_lake', 'vinod_nagar_east',
      'vinod_nagar', 'ip_extension', 'anand_vihar', 'karkarduma', 'karkarduma_court',
      'krishna_nagar', 'east_azad_nagar', 'welcome', 'jaffrabad', 'maujpur_babarpur',
      'yamuna_vihar', 'bhajanpura', 'khajuri_khas', 'nanaksar_sonia_vihar', 'jagatpur_wazirabad',
      'jharoda_majra', 'burari',
    ],
  },
  {
    id: 'YELLOW',
    name: '옐로라인',
    color: '#FFEA3D',
    isLoop: false,
    stations: [
      'azadpur', 'model_town', 'gtb_nagar', 'vishwa_vidyalaya', 'vidhan_sabha',
      'civil_lines', 'kashmere_gate', 'chandni_chowk', 'chawri_bazar', 'new_delhi',
      'rajiv_chowk', 'patel_chowk', 'central_secretariat', 'seva_teerth', 'lok_kalyan_marg',
      'jor_bagh', 'dilli_haat_ina',
    ],
  },
  {
    id: 'BLUE',
    name: '블루라인',
    color: '#3A7BD5',
    isLoop: false,
    stations: [
      'rajouri_garden', 'ramesh_nagar', 'moti_nagar', 'kirti_nagar', 'shadipur',
      'patel_nagar', 'rajendra_place', 'karol_bagh', 'jhandewalan', 'ramakrishna_ashram_marg',
      'rajiv_chowk', 'barakhamba_road', 'mandi_house', 'supreme_court', 'indraprastha',
      'yamuna_bank', 'akshardham', 'mayur_vihar_i',
    ],
  },
  {
    id: 'BLUE_V',
    name: '블루라인 (바이샬리 지선)',
    color: '#3A7BD5',
    isLoop: false,
    stations: ['yamuna_bank', 'laxmi_nagar', 'nirman_vihar', 'preet_vihar', 'karkarduma'],
  },
  {
    id: 'RED',
    name: '레드라인',
    color: '#FF2D16',
    isLoop: false,
    stations: [
      'netaji_subhash_place', 'keshav_puram', 'kanhaiya_nagar', 'inderlok', 'shastri_nagar',
      'pratap_nagar', 'pulbangash', 'tis_hazari', 'kashmere_gate', 'shastri_park',
      'seelampur', 'welcome',
    ],
  },
  {
    id: 'VIOLET',
    name: '바이올렛라인',
    color: '#8E4FB8',
    isLoop: false,
    stations: [
      'kashmere_gate', 'lal_qila', 'jama_masjid', 'delhi_gate', 'ito',
      'mandi_house', 'janpath', 'central_secretariat', 'khan_market', 'jawaharlal_nehru_stadium',
      'jangpura', 'lajpat_nagar',
    ],
  },
  {
    id: 'GREEN',
    name: '그린라인',
    color: '#00AA4F',
    isLoop: false,
    stations: ['inderlok', 'ashok_park_main', 'punjabi_bagh', 'punjabi_bagh_west'],
  },
  {
    id: 'GREEN_K',
    name: '그린라인 (키르티 나가르 지선)',
    color: '#00AA4F',
    isLoop: false,
    stations: ['kirti_nagar', 'satguru_ram_singh_marg', 'ashok_park_main'],
  },
  {
    id: 'AIRPORT',
    name: '공항 익스프레스',
    color: '#FF7D23',
    isLoop: false,
    stations: ['new_delhi', 'shivaji_stadium', 'durgabai_deshmukh_south_campus'],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '부라리·와지라바드', color: '#8B5A2B', stations: ['burari', 'jagatpur_wazirabad', 'majlis_park'] },
  { id: 'B', name: '야무나 파르 북부', color: '#5BA4CF', stations: ['nanaksar_sonia_vihar', 'bhajanpura', 'maujpur_babarpur'] },
  { id: 'C', name: '샤흐다라', color: '#E06D94', stations: ['shastri_park', 'welcome', 'krishna_nagar'] },
  { id: 'D', name: '락슈미 나가르', color: '#F08C2E', stations: ['karkarduma', 'ip_extension', 'laxmi_nagar'] },
  { id: 'E', name: '마유르 비하르', color: '#D94343', stations: ['trilokpuri_sanjay_lake', 'mayur_vihar_i', 'yamuna_bank'] },
  { id: 'F', name: '노스 캠퍼스', color: '#E8C53A', stations: ['netaji_subhash_place', 'azadpur', 'vishwa_vidyalaya'] },
  { id: 'G', name: '펀자비 바그', color: '#3FA36C', stations: ['punjabi_bagh_west', 'ashok_park_main', 'inderlok'] },
  { id: 'H', name: '웨스트 델리', color: '#8E5AD1', stations: ['mayapuri', 'delhi_cantonment', 'rajouri_garden'] },
  { id: 'I', name: '카롤 바그', color: '#2F8F9D', stations: ['kirti_nagar', 'patel_nagar', 'karol_bagh'] },
  {
    id: 'J',
    name: '다울라 쿠안·RK 푸람',
    color: '#4A7BD0',
    stations: ['durgabai_deshmukh_south_campus', 'bhikaji_cama_place', 'sarojini_nagar', 'dilli_haat_ina'],
  },
  { id: 'K', name: '올드 델리', color: '#C2577A', stations: ['ito', 'chandni_chowk', 'mandi_house'] },
  { id: 'L', name: '사우스 델리', color: '#3949AB', stations: ['ashram', 'lajpat_nagar', 'south_extension'] },
  { id: 'M', name: '러티언스·코넛 플레이스', color: '#1E2A78', stations: ['khan_market', 'central_secretariat', 'rajiv_chowk'] },
];

/**
 * Deed ladder: Berlin's thirteen-zone ladder (one four-station zone, J). Every developed rent
 * starts at 80% of the base ladder because twelve zones have three stations, so monopolies
 * complete early. The two dear ring zones J and L sit on the busiest stretch of the ring in
 * Hyper (counter-clockwise with choice transfers: 3.3 stops per station against Seoul's top
 * zones' 1.5–1.9), so their developed rents are a further 65%; E, F, K and M are at 80%.
 * Tuned by scripts/balance-benchmark.ts: Hyper bankruptcy 18.4% → 4.3–5.1% (four seeds).
 */
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  burari: { kind: 'street', groupId: 'A', price: 60, rent: [1, 5, 15, 50, 90, 140], houseCost: 50 },
  jagatpur_wazirabad: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 30, 80, 145, 205], houseCost: 50 },
  majlis_park: { kind: 'street', groupId: 'A', price: 70, rent: [3, 10, 35, 110, 190, 260], houseCost: 50 },
  // Zone B
  nanaksar_sonia_vihar: { kind: 'street', groupId: 'B', price: 90, rent: [4, 15, 45, 140, 210, 295], houseCost: 50 },
  bhajanpura: { kind: 'street', groupId: 'B', price: 100, rent: [4, 15, 50, 150, 225, 310], houseCost: 50 },
  maujpur_babarpur: { kind: 'street', groupId: 'B', price: 100, rent: [4, 15, 50, 150, 225, 310], houseCost: 50 },
  // Zone C
  shastri_park: { kind: 'street', groupId: 'C', price: 110, rent: [6, 25, 70, 205, 305, 415], houseCost: 50 },
  welcome: { kind: 'street', groupId: 'C', price: 120, rent: [7, 30, 75, 225, 335, 440], houseCost: 50 },
  krishna_nagar: { kind: 'street', groupId: 'C', price: 130, rent: [8, 30, 95, 290, 410, 505], houseCost: 50 },
  // Zone D
  karkarduma: { kind: 'street', groupId: 'D', price: 130, rent: [12, 50, 145, 430, 610, 735], houseCost: 100 },
  ip_extension: { kind: 'street', groupId: 'D', price: 140, rent: [13, 50, 155, 470, 650, 780], houseCost: 100 },
  laxmi_nagar: { kind: 'street', groupId: 'D', price: 140, rent: [13, 50, 155, 470, 650, 780], houseCost: 100 },
  // Zone E
  trilokpuri_sanjay_lake: { kind: 'street', groupId: 'E', price: 150, rent: [13, 40, 120, 360, 505, 620], houseCost: 100 },
  mayur_vihar_i: { kind: 'street', groupId: 'E', price: 160, rent: [14, 45, 135, 385, 535, 690], houseCost: 100 },
  yamuna_bank: { kind: 'street', groupId: 'E', price: 170, rent: [16, 50, 150, 410, 560, 710], houseCost: 100 },
  // Zone F
  netaji_subhash_place: { kind: 'street', groupId: 'F', price: 180, rent: [18, 55, 170, 455, 625, 790], houseCost: 100 },
  azadpur: { kind: 'street', groupId: 'F', price: 180, rent: [18, 55, 170, 455, 625, 790], houseCost: 100 },
  vishwa_vidyalaya: { kind: 'street', groupId: 'F', price: 190, rent: [20, 65, 170, 470, 635, 805], houseCost: 100 },
  // Zone G
  punjabi_bagh_west: { kind: 'street', groupId: 'G', price: 200, rent: [26, 105, 280, 760, 1015, 1270], houseCost: 150 },
  ashok_park_main: { kind: 'street', groupId: 'G', price: 210, rent: [27, 110, 300, 830, 1075, 1310], houseCost: 150 },
  inderlok: { kind: 'street', groupId: 'G', price: 220, rent: [29, 115, 320, 895, 1120, 1345], houseCost: 150 },
  // Zone H
  mayapuri: { kind: 'street', groupId: 'H', price: 220, rent: [26, 105, 290, 785, 1040, 1290], houseCost: 150 },
  delhi_cantonment: { kind: 'street', groupId: 'H', price: 230, rent: [28, 110, 310, 850, 1095, 1330], houseCost: 150 },
  rajouri_garden: { kind: 'street', groupId: 'H', price: 240, rent: [30, 120, 335, 905, 1135, 1360], houseCost: 150 },
  // Zone I
  kirti_nagar: { kind: 'street', groupId: 'I', price: 250, rent: [34, 135, 395, 985, 1210, 1430], houseCost: 150 },
  patel_nagar: { kind: 'street', groupId: 'I', price: 260, rent: [35, 140, 425, 1025, 1250, 1470], houseCost: 150 },
  karol_bagh: { kind: 'street', groupId: 'I', price: 260, rent: [35, 140, 430, 1035, 1260, 1485], houseCost: 150 },
  // Zone J (four stations)
  durgabai_deshmukh_south_campus: { kind: 'street', groupId: 'J', price: 280, rent: [38, 100, 290, 700, 860, 1015], houseCost: 200 },
  bhikaji_cama_place: { kind: 'street', groupId: 'J', price: 280, rent: [38, 100, 290, 700, 860, 1015], houseCost: 200 },
  sarojini_nagar: { kind: 'street', groupId: 'J', price: 290, rent: [40, 105, 305, 730, 885, 1040], houseCost: 200 },
  dilli_haat_ina: { kind: 'street', groupId: 'J', price: 300, rent: [42, 110, 325, 750, 915, 1060], houseCost: 200 },
  // Zone K
  ito: { kind: 'street', groupId: 'K', price: 300, rent: [42, 135, 400, 920, 1130, 1305], houseCost: 200 },
  chandni_chowk: { kind: 'street', groupId: 'K', price: 310, rent: [43, 150, 440, 990, 1190, 1390], houseCost: 200 },
  mandi_house: { kind: 'street', groupId: 'K', price: 330, rent: [48, 160, 470, 1050, 1255, 1460], houseCost: 200 },
  // Zone L
  ashram: { kind: 'street', groupId: 'L', price: 330, rent: [48, 130, 385, 850, 1020, 1185], houseCost: 200 },
  lajpat_nagar: { kind: 'street', groupId: 'L', price: 340, rent: [52, 135, 395, 885, 1055, 1220], houseCost: 200 },
  south_extension: { kind: 'street', groupId: 'L', price: 350, rent: [56, 145, 415, 925, 1100, 1280], houseCost: 200 },
  // Zone M
  khan_market: { kind: 'street', groupId: 'M', price: 360, rent: [60, 180, 530, 1200, 1430, 1665], houseCost: 200 },
  central_secretariat: { kind: 'street', groupId: 'M', price: 380, rent: [66, 190, 550, 1255, 1500, 1750], houseCost: 200 },
  rajiv_chowk: { kind: 'street', groupId: 'M', price: 400, rent: [80, 205, 615, 1430, 1740, 2050], houseCost: 200 },

  // 4 interchange hubs — Delhi's long-distance gateways: Kashmere Gate ISBT, New Delhi railway
  // station, Anand Vihar (ISBT and railway terminal) and Sarai Kale Khan – Nizamuddin (ISBT,
  // Hazrat Nizamuddin railway station and Namo Bharat)
  kashmere_gate: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  new_delhi: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  anand_vihar: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  sarai_kale_khan_nizamuddin: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },

  // 2 landmarks
  lal_qila: { kind: 'landmark', price: 150, rent: [4, 10] }, // Red Fort
  akshardham: { kind: 'landmark', price: 150, rent: [4, 10] }, // Akshardham temple
};

/** Effects mirror the Berlin / London / Singapore / Moscow deck 1:1 so card economics never skew the balance comparison */
const CARDS: CardSpec[] = [
  { id: 'd-news-1', deck: 'news', title: '디왈리 심야 연장 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'd-news-2', deck: 'news', title: '독립기념일 붉은 요새 연설', text: '랄 킬라로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'lal_qila' } },
  { id: 'd-news-3', deck: 'news', title: '악샤르담 분수 쇼', text: '악샤르담으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'akshardham' } },
  { id: 'd-news-4', deck: 'news', title: '몬순 폭우로 선로 침수', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'd-news-5', deck: 'news', title: '겨울 스모그로 서행 운전', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'd-news-6', deck: 'news', title: '홀리 축제', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10억', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'd-news-7', deck: 'news', title: '크리켓 리그 광고 계약', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'd-news-8', deck: 'news', title: '승강장 안전 캠페인 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'd-news-9', deck: 'news', title: '도로 공사로 셔틀버스 우회', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'd-news-10', deck: 'news', title: '폭염 경보로 운행 중단', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'd-news-11', deck: 'news', title: '몬순 대비 배수 공사', text: '시설 1단계마다 25억, 복합역사마다 100억을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'd-news-12', deck: 'news', title: '뉴델리역 신규 열차 개통', text: '뉴델리로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'new_delhi' } },
  { id: 'd-news-13', deck: 'news', title: '공화국의 날 퍼레이드', text: '중앙청사로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'central_secretariat' } },
  { id: 'd-news-14', deck: 'news', title: '야무나 강변 정비 보조금', text: '150억을 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'd-news-15', deck: 'news', title: '수도권 교통 협의회 의장 선출', text: '다른 운영사에 50억씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'd-news-16', deck: 'news', title: '토큰 미반납 과태료', text: '15억을 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'd-notice-1', deck: 'notice', title: '운임 체계 개편 승인', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'd-notice-2', deck: 'notice', title: '교통카드 정산 환급', text: '200억을 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'd-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'd-notice-4', deck: 'notice', title: '역사 상업 지분 매각', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'd-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'd-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'd-notice-7', deck: 'notice', title: '관광 패스 수익 배분', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'd-notice-8', deck: 'notice', title: '대기질 개선 환급', text: '20억을 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'd-notice-9', deck: 'notice', title: '핑크라인 링 완성 기념일', text: '다른 운영사들에게서 10억씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'd-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'd-notice-11', deck: 'notice', title: '문화재 인근 역사 보존 공사', text: '100억을 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'd-notice-12', deck: 'notice', title: '기관사 양성 교육', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'd-notice-13', deck: 'notice', title: '심야 운행 자문료', text: '25억을 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'd-notice-14', deck: 'notice', title: '배리어프리 개보수 명령', text: '시설 1단계마다 40억, 복합역사마다 115억을 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'd-notice-15', deck: 'notice', title: '아름다운 역 평가 2위', text: '10억을 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'd-notice-16', deck: 'notice', title: '교통 기금 반환', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = 28.648;
const CENTER_LNG = 77.219;
/** cos(28.65°) ≈ 0.8776: longitude degrees are scaled down so the ring keeps its real shape */
const SCALE_Z = 236;
const SCALE_X = SCALE_Z * 0.8776;

function projectGeo(lat: number, lng: number): [number, number] {
  return [(lng - CENTER_LNG) * SCALE_X, -(lat - CENTER_LAT) * SCALE_Z];
}

function relaxCellPositions(
  positions: Record<string, [number, number]>,
  minDist = 2.75,
  iterations = 110
): void {
  const keys = Object.keys(positions);
  const orig: Record<string, [number, number]> = {};
  for (const k of keys) orig[k] = [...positions[k]];

  for (let iter = 0; iter < iterations; iter++) {
    for (let i = 0; i < keys.length; i++) {
      for (let j = i + 1; j < keys.length; j++) {
        const a = positions[keys[i]];
        const b = positions[keys[j]];
        const dx = b[0] - a[0];
        const dz = b[1] - a[1];
        const dist = Math.hypot(dx, dz) || 0.001;
        if (dist < minDist) {
          const push = (minDist - dist) * 0.48;
          const nx = dx / dist;
          const nz = dz / dist;
          a[0] -= nx * push;
          a[1] -= nz * push;
          b[0] += nx * push;
          b[1] += nz * push;
        }
      }
    }
    if (iter < iterations - 25) {
      for (const k of keys) {
        positions[k][0] += (orig[k][0] - positions[k][0]) * 0.025;
        positions[k][1] += (orig[k][1] - positions[k][1]) * 0.025;
      }
    }
  }
}

/**
 * Yamuna centreline simplified (Douglas–Peucker, 0.0006°) from OpenStreetMap waterway ways
 * 24943999 and 24944222 (© OpenStreetMap contributors, ODbL): from Wazirabad past the
 * Signature Bridge, Kashmere Gate and the Yamuna Bank floodplain to Okhla.
 */
const YAMUNA_GEO: [number, number][] = [
  [28.7572, 77.2291],
  [28.7521, 77.2259],
  [28.7482, 77.2255],
  [28.7324, 77.234],
  [28.7227, 77.2418],
  [28.7199, 77.2407],
  [28.7109, 77.2317],
  [28.7087, 77.2313],
  [28.7046, 77.2324],
  [28.6979, 77.2296],
  [28.6845, 77.2312],
  [28.6704, 77.2353],
  [28.6681, 77.2363],
  [28.6641, 77.2404],
  [28.6608, 77.2549],
  [28.6592, 77.2583],
  [28.6552, 77.2613],
  [28.6469, 77.264],
  [28.6438, 77.2639],
  [28.6378, 77.2617],
  [28.6287, 77.2546],
  [28.6255, 77.2539],
  [28.6069, 77.2574],
  [28.6023, 77.2599],
  [28.594, 77.2696],
  [28.5813, 77.2885],
  [28.5629, 77.3001],
  [28.5552, 77.3089],
  [28.5475, 77.3139],
];
const YAMUNA_WORLD = YAMUNA_GEO.map(([lat, lng]) => projectGeo(lat, lng));
const YAMUNA_WIDTH = 1.0;
const RIVERS: { pts: [number, number][]; width: number }[] = [{ pts: YAMUNA_WORLD, width: YAMUNA_WIDTH }];

function pointToSegmentDist(
  px: number,
  pz: number,
  ax: number,
  az: number,
  bx: number,
  bz: number
): { dist: number; cx: number; cz: number } {
  const dx = bx - ax;
  const dz = bz - az;
  const lenSq = dx * dx + dz * dz || 1e-6;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
  const cx = ax + t * dx;
  const cz = az + t * dz;
  return { dist: Math.hypot(px - cx, pz - cz), cx, cz };
}

/** Push a node off every river ribbon (clearance = river width × factor) */
function pushOffRivers(x: number, z: number, factor: number): [number, number] {
  let px = x;
  let pz = z;
  for (let pass = 0; pass < 6; pass++) {
    let moved = false;
    for (const river of RIVERS) {
      const minClearance = river.width * factor;
      let bestDist = Infinity;
      let bestCx = px;
      let bestCz = pz;
      for (let i = 0; i < river.pts.length - 1; i++) {
        const [ax, az] = river.pts[i];
        const [bx, bz] = river.pts[i + 1];
        const res = pointToSegmentDist(px, pz, ax, az, bx, bz);
        if (res.dist < bestDist) {
          bestDist = res.dist;
          bestCx = res.cx;
          bestCz = res.cz;
        }
      }
      if (bestDist < minClearance) {
        const vx = px - bestCx;
        const vz = pz - bestCz;
        const len = Math.hypot(vx, vz);
        const nx = len > 1e-4 ? vx / len : 0;
        const nz = len > 1e-4 ? vz / len : -1;
        const push = minClearance - bestDist + 0.15;
        px += nx * push;
        pz += nz * push;
        moved = true;
      }
    }
    if (!moved) break;
  }
  return [px, pz];
}

/**
 * Gameplay readability allowance (world units, applied last to the final x/z): dots ≤ 1.0,
 * cells ≤ 0.5. Render-only — topology and gameplay are untouched. Re-solve if CELL_GEO,
 * LINES_RAW, the projection, the river or relaxation change; `tests/core.test.ts` checks every
 * Delhi node stays clear.
 */
export const DELHI_READABILITY_NUDGES: Record<string, [number, number]> = {
  // Green Line: Punjabi Bagh sat halfway between the Punjabi Bagh West and Ashok Park Main cells
  // (3.25 apart), so both cell labels covered its name. Ashok Park Main moves east towards
  // Inderlok and the dot rises above the cell labels, which hang below their markers.
  ashok_park_main: [0.45, 0],
  punjabi_bagh: [0, -0.9],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(DELHI_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) throw new Error(`Delhi readability nudge for unknown station: ${id}`);
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildDelhiStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    const [rx, rz] = pushOffRivers(cellCoords[id][0], cellCoords[id][1], 0.72);
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: DELHI_STATION_I18N[id],
      lat: info.lat,
      lng: info.lng,
      x: Number(rx.toFixed(3)),
      z: Number(rz.toFixed(3)),
      isCell: true,
      deed: DEEDS[id],
    };
  }

  for (const line of LINES_RAW) {
    const seq = line.stations;
    const len = seq.length;
    const keptIndices: number[] = [];
    for (let i = 0; i < len; i++) {
      if (CELL_GEO[seq[i]]) keptIndices.push(i);
    }

    const segmentCount = line.isLoop ? keptIndices.length : keptIndices.length - 1;
    for (let s = 0; s < segmentCount; s++) {
      const i0 = keptIndices[s];
      const i1 = keptIndices[(s + 1) % keptIndices.length];
      const st0 = stations[seq[i0]];
      const st1 = stations[seq[i1]];
      const stepSpan = i1 > i0 ? i1 - i0 : len - i0 + i1;
      for (let k = 1; k < stepSpan; k++) {
        const idx = (i0 + k) % len;
        const stId = seq[idx];
        if (stations[stId]) continue;
        const dot = DOT_GEO[stId];
        if (!dot) throw new Error(`Delhi dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        const rawX = st0.x + (st1.x - st0.x) * t;
        const rawZ = st0.z + (st1.z - st0.z) * t;
        const [cx, cz] = pushOffRivers(rawX, rawZ, 0.68);
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: DELHI_STATION_I18N[stId],
          lat: dot.lat,
          lng: dot.lng,
          x: Number(cx.toFixed(3)),
          z: Number(cz.toFixed(3)),
          isCell: false,
        };
      }
    }
  }

  applyReadabilityNudges(stations);
  return stations;
}

export const DELHI_MAP: CityMapSpec = {
  id: 'delhi',
  name: '델리',
  subtitle: '핑크라인 링 + 6개 노선 · 46개 역',
  currencyUnit: '억',
  currency: { code: 'INR', symbol: '₹', unitValue: 6_000_000 },
  nativeLocale: 'hi',
  i18n: DELHI_MAP_I18N,
  operatorNames: DELHI_OPERATOR_NAMES,
  geoCenter: { lat: 28.6139, lng: 77.209 },
  // Joins the daily challenge rotation on the first UTC day after the v0.8.0 deploy, so the
  // challenges of earlier dates keep their seven-city schedule (set at release time)
  dailySince: '2026-12-01',
  bgm: {
    theme: 'delhi',
    // Three-act score (P-009): in-game acts follow the music style in the audio settings
    acts: { A: 'delhiA', B: 'delhiB', C: 'delhiC' },
    actStyles: DELHI_BGM_ACT_STYLES,
  },
  loopLineId: 'PINK',
  lines: LINES_RAW.map((l) => ({ ...l, i18n: DELHI_LINE_I18N[l.id] })),
  stations: buildDelhiStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: DELHI_ZONE_I18N[z.id] })),
  // HQ scan (all 25 ordinary ring stations, then candidate sets on seeds 1–3, docs/qa): six spread round
  // the ring whose largest deviation from 25% stays at or below Seoul's in every scenario
  hqCandidates: ['nanaksar_sonia_vihar', 'mayapuri', 'bhikaji_cama_place', 'south_extension', 'ip_extension', 'krishna_nagar'],
  waterways: [
    {
      id: 'yamuna',
      name: '야무나강',
      i18n: DELHI_WATER_I18N['yamuna'],
      points: YAMUNA_WORLD,
      width: YAMUNA_WIDTH,
    },
  ],
  // The Yamuna centreline is simplified from OpenStreetMap (see YAMUNA_GEO).
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  cards: CARDS.map((c) => ({ ...c, i18n: DELHI_CARD_I18N[c.id] })),
};
