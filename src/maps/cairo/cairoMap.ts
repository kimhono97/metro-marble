import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  CAIRO_BGM_ACT_STYLES,
  CAIRO_CARD_I18N,
  CAIRO_LINE_I18N,
  CAIRO_MAP_I18N,
  CAIRO_OPERATOR_NAMES,
  CAIRO_SEGMENT_I18N,
  CAIRO_STATION_I18N,
  CAIRO_WATER_I18N,
  CAIRO_ZONE_I18N,
} from './cairoI18n';

/**
 * Cairo — two loops joined by Metro Line 3.
 *
 * The east loop (the main loop, where the HQs stand) is stitched from three systems at their
 * official interchanges: Line 3 from Cairo Stadium north through Heliopolis to Adly Mansour, the
 * LRT east to Badr and south to the Arts & Culture City in the New Administrative Capital, and the
 * East Nile Monorail (phase 2 opened 2026-06-27) back west through New Cairo and Nasr City to
 * Cairo Stadium. The Ring Road BRT crosses it from Adly Mansour to One Ninety, the monorail's Ring
 * Road station; its El-Mosher Tantawy stop stands on the Ring Road an 825 m walk away and is
 * merged into that cell under both names (interchange-complex rule).
 *
 * The Nile ring is the second loop, as in Moscow and Beijing: Line 2 (Al Shohadaa → Cairo
 * University), Line 3's Imbaba branch (Cairo University → Kit Kat → Nasser) and Line 1 (Nasser →
 * Al Shohadaa). Line 3 leaves it at Nasser through Attaba and Abbassia to Cairo Stadium. Line 1's
 * one-stop Sadat – Nasser chord is left off: under the clockwise forced right turn it would send
 * every stop at Nasser back into the ring, and the ring would have no way out. Line 4, the Line 3 main branch to Rod El Farag and the BRT's phase
 * 2 arc to Maadi are left off the board, as are every dead end beyond the loops.
 *
 * Coordinates: OpenStreetMap (ODbL) station nodes, checked against Wikidata (CC0), 2026-12-01; the
 * monorail's New Cairo names follow the opening list. A radial log projection around downtown
 * keeps the 5 km Nile ring and the 50 km reach to the New Capital on one board: bearings are true,
 * distances shrink outward.
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Nile ring — Line 3 (Imbaba branch)
  cairo_university: { name: '카이로 대학교', fullName: '카이로 대학교', lat: 30.02598, lng: 31.20119 },
  bulaq_el_dakrour: { name: '불라크 엘다크루르', fullName: '불라크 엘다크루르', lat: 30.03621, lng: 31.19646 },
  gamaat_el_dowal: { name: '가마아트 엘도왈', fullName: '가마아트 엘도왈(아랍연맹 거리)', lat: 30.05093, lng: 31.19976 },
  wadi_el_nil: { name: '와디 엘닐', fullName: '와디 엘닐', lat: 30.05845, lng: 31.20104 },
  tawfikia: { name: '타우피키야', fullName: '타우피키야', lat: 30.06531, lng: 31.20237 },
  kit_kat: { name: '킷캣', fullName: '킷캣', lat: 30.06679, lng: 31.21299 },
  safaa_hegazy: { name: '사파 헤가지', fullName: '사파 헤가지(자말렉)', lat: 30.0624, lng: 31.22252 },
  maspero: { name: '마스페로', fullName: '마스페로', lat: 30.0555, lng: 31.23222 },
  nasser: { name: '나세르', fullName: '가말 압델 나세르', lat: 30.05356, lng: 31.2388 },
  // Nile ring — Line 1
  orabi: { name: '오라비', fullName: '오라비', lat: 30.05738, lng: 31.2426 },
  al_shohadaa: { name: '알쇼하다', fullName: '알쇼하다(람세스역)', lat: 30.06185, lng: 31.24603 },
  // Nile ring — Line 2
  attaba: { name: '아타바', fullName: '아타바', lat: 30.05242, lng: 31.2469 },
  mohamed_naguib: { name: '무함마드 나기브', fullName: '무함마드 나기브', lat: 30.04541, lng: 31.24425 },
  sadat: { name: '사다트', fullName: '사다트(타흐리르 광장)', lat: 30.04435, lng: 31.2356 },
  opera: { name: '오페라', fullName: '오페라·카이로 타워', lat: 30.04205, lng: 31.22522 },
  dokki: { name: '도키', fullName: '도키', lat: 30.03824, lng: 31.212 },
  el_behoos: { name: '엘보후스', fullName: '엘보후스', lat: 30.03574, lng: 31.20023 },
  // Line 3 — Nasser to Cairo Stadium
  bab_el_shaaria: { name: '밥 엘샤리야', fullName: '밥 엘샤리야', lat: 30.054, lng: 31.256 },
  abbassia: { name: '아바시야', fullName: '아바시야', lat: 30.0697, lng: 31.2809 },
  fair_zone: { name: '박람회장', fullName: '카이로 국제박람회장', lat: 30.07332, lng: 31.30113 },
  // East loop — Line 3
  stadium: { name: '카이로 스타디움', fullName: '카이로 스타디움', lat: 30.07294, lng: 31.3174 },
  al_ahram: { name: '알아흐람', fullName: '알아흐람', lat: 30.09132, lng: 31.3265 },
  heliopolis_sq: { name: '헬리오폴리스', fullName: '헬리오폴리스 광장', lat: 30.10795, lng: 31.33818 },
  nadi_el_shams: { name: '나디 엘샴스', fullName: '나디 엘샴스', lat: 30.12231, lng: 31.34397 },
  hesham_barakat: { name: '히샴 바라카트', fullName: '히샴 바라카트', lat: 30.13108, lng: 31.37288 },
  omar_ibn_el_khattab: { name: '오마르 이븐 알하타브', fullName: '오마르 이븐 알하타브', lat: 30.14042, lng: 31.39413 },
  adly_mansour: { name: '아들리 만수르', fullName: '아들리 만수르 환승센터', lat: 30.14705, lng: 31.42144 },
  // East loop — LRT
  el_obour: { name: '엘오부르', fullName: '엘오부르', lat: 30.1629, lng: 31.4816 },
  future: { name: '무스타크발 시티', fullName: '무스타크발 시티', lat: 30.17304, lng: 31.55413 },
  el_shorouk: { name: '엘쇼루크', fullName: '엘쇼루크', lat: 30.17954, lng: 31.60581 },
  new_heliopolis: { name: '뉴 헬리오폴리스', fullName: '뉴 헬리오폴리스', lat: 30.18391, lng: 31.65266 },
  badr: { name: '바드르', fullName: '바드르', lat: 30.17512, lng: 31.71603 },
  el_robaiky: { name: '엘로바이키', fullName: '엘로바이키', lat: 30.1665, lng: 31.75254 },
  hadayek_al_assema: { name: '수도 정원', fullName: '수도 정원', lat: 30.13672, lng: 31.80681 },
  capital_airport: { name: '수도 공항', fullName: '수도 국제공항', lat: 30.07589, lng: 31.78245 },
  // LRT and monorail platforms of the Arts & Culture City, at their centroid
  arts_culture: { name: '예술문화도시', fullName: '예술문화도시', lat: 30.01086, lng: 31.72532 },
  // East loop — monorail (westbound)
  cbd: { name: '중앙업무지구', fullName: '중앙업무지구·아이코닉 타워', lat: 30.017308, lng: 31.689152 },
  r1: { name: 'R1 지구', fullName: 'R1 지구', lat: 30.01693, lng: 31.63099 },
  beit_al_watan: { name: '베이트 엘와탄', fullName: '베이트 엘와탄', lat: 30.02684, lng: 31.56059 },
  lotus: { name: '로터스', fullName: '로터스', lat: 30.01322, lng: 31.51952 },
  nargues: { name: '나르기스', fullName: '나르기스', lat: 30.02553, lng: 31.45995 },
  // The monorail's Ring Road station ("Ring Road – New Cairo" on the official monorail page, which
  // names a BRT connection there) with the BRT's El-Mosher Tantawy stop on the Ring Road, an 825 m
  // walk away, merged in under both names (interchange-complex rule; the stop is 1.74 km from the
  // monorail's own Marshal Tantawi station, too far to be its interchange)
  one_ninety: { name: '원 나인티', fullName: '원 나인티·BRT 탄타위 원수', lat: 30.0163, lng: 31.40897 },
  tantawi: { name: '탄타위 원수', fullName: '탄타위 원수', lat: 30.01916, lng: 31.3833 },
  ahmed_ismail: { name: '아흐메드 이스마일 원수', fullName: '아흐메드 이스마일 원수', lat: 30.04549, lng: 31.34642 },
  azhar_university: { name: '알아즈하르 대학교', fullName: '알아즈하르 대학교', lat: 30.05376, lng: 31.32479 },
  // Ring Road BRT
  suez_road: { name: '수에즈 로드', fullName: '수에즈 로드', lat: 30.0794467, lng: 31.4353499 },
  police_academy: { name: '경찰학교', fullName: '경찰학교', lat: 30.0552383, lng: 31.4122095 },
};

const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  // Line 3 — Nasser to Cairo Stadium
  el_geish: { name: '엘게이시', lat: 30.06189, lng: 31.26686 },
  abdou_pasha: { name: '압두 파샤', lat: 30.0648, lng: 31.2748 },
  // East loop — Line 3
  koleyet_el_banat: { name: '여자대학', lat: 30.08366, lng: 31.32882 },
  haroun: { name: '하룬', lat: 30.10111, lng: 31.33276 },
  alf_maskan: { name: '알프 마스칸', lat: 30.11807, lng: 31.33983 },
  el_nozha: { name: '엘노즈하', lat: 30.12823, lng: 31.36004 },
  qobaa: { name: '코바', lat: 30.13479, lng: 31.38386 },
  el_haykestep: { name: '엘헤익스텝', lat: 30.14377, lng: 31.4047 },
  // East loop — monorail
  r2: { name: 'R2 지구', lat: 30.01825, lng: 31.66333 },
  fattah_alim: { name: '파타흐 알알림 모스크', lat: 30.02472, lng: 31.59893 },
  golden_square: { name: '골든 스퀘어', lat: 30.027, lng: 31.53319 },
  investors: { name: '투자자 지구', lat: 30.02533, lng: 31.49066 },
  air_force_hospital: { name: '공군병원', lat: 30.01628, lng: 31.43377 },
  jehan_sadat: { name: '지한 사다트', lat: 30.03921, lng: 31.3555 },
  seventh_district: { name: '제7지구', lat: 30.04376, lng: 31.33101 },
  hesham_barakat_m: { name: '히샴 바라카트', lat: 30.06345, lng: 31.32187 },
  // Ring Road BRT (stop on the Ring Road beside the mall; position approximate)
  festival_city: { name: '카이로 페스티벌 시티', lat: 30.029, lng: 31.4035 },
};

const EAST_STATIONS = [
  // Line 3
  'stadium', 'koleyet_el_banat', 'al_ahram', 'haroun', 'heliopolis_sq', 'alf_maskan', 'nadi_el_shams', 'el_nozha',
  'hesham_barakat', 'qobaa', 'omar_ibn_el_khattab', 'el_haykestep', 'adly_mansour',
  // LRT
  'el_obour', 'future', 'el_shorouk', 'new_heliopolis', 'badr', 'el_robaiky', 'hadayek_al_assema', 'capital_airport',
  // Monorail
  'arts_culture', 'cbd', 'r2', 'r1', 'fattah_alim', 'beit_al_watan', 'golden_square', 'lotus', 'investors', 'nargues',
  'air_force_hospital', 'one_ninety', 'tantawi', 'jehan_sadat', 'ahmed_ismail', 'seventh_district', 'azhar_university',
  'hesham_barakat_m',
];

const NILE_STATIONS = [
  // Line 3 (Imbaba branch)
  'cairo_university', 'bulaq_el_dakrour', 'gamaat_el_dowal', 'wadi_el_nil', 'tawfikia', 'kit_kat', 'safaa_hegazy',
  'maspero', 'nasser',
  // Line 1
  'orabi', 'al_shohadaa',
  // Line 2
  'attaba', 'mohamed_naguib', 'sadat', 'opera', 'dokki', 'el_behoos',
];

// Metro colours as the NAT signs them. The LRT, monorail and BRT publish none (ISS-080): provisional
// values kept clear of the metro lines and of each other.
const LINE1_COLOR = '#E4002B';
const LINE2_COLOR = '#F7B500';
const LINE3_COLOR = '#00A651';
const LRT_COLOR = '#2E86C1';
const MONORAIL_COLOR = '#0E8C8C';
const BRT_COLOR = '#C2185B';

const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'EAST',
    name: '동부 순환 링(3호선·LRT·모노레일)',
    color: LINE3_COLOR,
    isLoop: true,
    stations: EAST_STATIONS,
    segments: [
      { id: 'east_l3', from: 'stadium', name: '3호선', color: LINE3_COLOR, mode: 'metro' },
      { id: 'east_lrt', from: 'adly_mansour', name: 'LRT', color: LRT_COLOR, mode: 'lrt' },
      { id: 'east_monorail', from: 'arts_culture', name: '동나일 모노레일', color: MONORAIL_COLOR, mode: 'monorail' },
    ],
  },
  {
    id: 'NILE',
    name: '나일 링(1·2·3호선)',
    color: LINE2_COLOR,
    isLoop: true,
    stations: NILE_STATIONS,
    mode: 'metro',
    segments: [
      { id: 'nile_l3', from: 'cairo_university', name: '3호선', color: LINE3_COLOR, mode: 'metro' },
      { id: 'nile_l1', from: 'nasser', name: '1호선', color: LINE1_COLOR, mode: 'metro' },
      { id: 'nile_l2', from: 'al_shohadaa', name: '2호선', color: LINE2_COLOR, mode: 'metro' },
    ],
  },
  {
    id: 'L3',
    name: '3호선',
    color: LINE3_COLOR,
    isLoop: false,
    mode: 'metro',
    stations: ['nasser', 'attaba', 'bab_el_shaaria', 'el_geish', 'abdou_pasha', 'abbassia', 'fair_zone', 'stadium'],
  },
  {
    id: 'BRT',
    name: '링로드 BRT',
    color: BRT_COLOR,
    isLoop: false,
    mode: 'brt',
    stations: ['adly_mansour', 'suez_road', 'police_academy', 'festival_city', 'one_ninety'],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '나스르 시티', color: '#8B5A2B', stations: ['tantawi', 'azhar_university', 'ahmed_ismail'] },
  { id: 'B', name: '헬리오폴리스', color: '#5BA4CF', stations: ['nadi_el_shams', 'al_ahram', 'heliopolis_sq'] },
  { id: 'C', name: '다운타운', color: '#E06D94', stations: ['orabi', 'mohamed_naguib', 'nasser', 'attaba'] },
  { id: 'D', name: '뉴 카이로', color: '#F08C2E', stations: ['nargues', 'beit_al_watan', 'lotus'] },
  { id: 'E', name: '기자·도키', color: '#D94343', stations: ['cairo_university', 'dokki', 'el_behoos'] },
  { id: 'F', name: '자말렉·임바바', color: '#E8C53A', stations: ['maspero', 'tawfikia', 'kit_kat', 'safaa_hegazy'] },
  { id: 'G', name: '모한데신', color: '#3FA36C', stations: ['bulaq_el_dakrour', 'gamaat_el_dowal', 'wadi_el_nil'] },
  { id: 'H', name: '엘노즈하·엘오부르', color: '#8E5AD1', stations: ['el_obour', 'hesham_barakat', 'omar_ibn_el_khattab'] },
  { id: 'I', name: '신행정수도', color: '#2F8F9D', stations: ['arts_culture', 'capital_airport', 'r1'] },
  { id: 'J', name: '엘쇼루크', color: '#4A7BD0', stations: ['new_heliopolis', 'future', 'el_shorouk'] },
  { id: 'K', name: '바드르', color: '#C2577A', stations: ['hadayek_al_assema', 'el_robaiky', 'badr'] },
  { id: 'L', name: '링로드', color: '#3949AB', stations: ['suez_road', 'police_academy', 'one_ninety'] },
  { id: 'M', name: '아바시야·밥 엘샤리야', color: '#1E2A78', stations: ['fair_zone', 'abbassia', 'bab_el_shaaria'] },
];

// Paris's thirteen-zone ladder, zones ordered by measured landing rate (stops per cell, 4 × medium,
// Classic / Speed / Hyper × 120 games, docs/qa): the busiest zones are the cheapest and the quietest
// the dearest, so a deed's expected return evens out. Nasr City, Heliopolis and downtown see 1.2–1.3×
// the mean; Line 3's Nasser – Stadium link (0.1–0.3×) and the BRT's Suez Road and Police Academy
// (≤ 0.1×), reached only by stopping at Cairo Stadium or Adly Mansour, are the top two zones.
// Downtown (C) and Zamalek · Imbaba (F) have four stations. Developed rents run above Paris's: facility
// levels 2–3 at 110% and 4–5 at 115%. At 100% the weak → medium AI step averaged 1.2 pp in Speed and
// 3.5–3.8 pp in Classic and Trade over four seeds; at 115% for levels 2–3 Speed and Hyper bankrupted
// 10% of operators (docs/qa).
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  tantawi: { kind: 'street', groupId: 'A', price: 60, rent: [2, 8, 24, 70, 167, 236], houseCost: 50 },
  azhar_university: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 29, 84, 184, 259], houseCost: 50 },
  ahmed_ismail: { kind: 'street', groupId: 'A', price: 70, rent: [3, 12, 33, 97, 213, 299], houseCost: 50 },
  // Zone B
  nadi_el_shams: { kind: 'street', groupId: 'B', price: 85, rent: [4, 15, 37, 114, 230, 322], houseCost: 50 },
  al_ahram: { kind: 'street', groupId: 'B', price: 90, rent: [4, 16, 41, 123, 247, 339], houseCost: 50 },
  heliopolis_sq: { kind: 'street', groupId: 'B', price: 100, rent: [5, 18, 46, 136, 265, 362], houseCost: 50 },
  // Zone C
  orabi: { kind: 'street', groupId: 'C', price: 110, rent: [6, 24, 59, 180, 351, 477], houseCost: 50 },
  mohamed_naguib: { kind: 'street', groupId: 'C', price: 120, rent: [7, 28, 67, 198, 385, 506], houseCost: 50 },
  nasser: { kind: 'street', groupId: 'C', price: 130, rent: [8, 32, 85, 251, 466, 581], houseCost: 50 },
  attaba: { kind: 'street', groupId: 'C', price: 130, rent: [8, 32, 85, 251, 466, 581], houseCost: 50 },
  // Zone D
  nargues: { kind: 'street', groupId: 'D', price: 130, rent: [10, 48, 127, 378, 696, 845], houseCost: 100 },
  beit_al_watan: { kind: 'street', groupId: 'D', price: 140, rent: [11, 52, 138, 409, 742, 897], houseCost: 100 },
  lotus: { kind: 'street', groupId: 'D', price: 140, rent: [11, 52, 138, 409, 742, 897], houseCost: 100 },
  // Zone E
  cairo_university: { kind: 'street', groupId: 'E', price: 150, rent: [12, 54, 136, 400, 725, 891], houseCost: 100 },
  dokki: { kind: 'street', groupId: 'E', price: 160, rent: [13, 58, 152, 422, 770, 989], houseCost: 100 },
  el_behoos: { kind: 'street', groupId: 'E', price: 170, rent: [14, 64, 162, 444, 805, 1023], houseCost: 100 },
  // Zone F
  maspero: { kind: 'street', groupId: 'F', price: 180, rent: [16, 72, 183, 502, 897, 1133], houseCost: 100 },
  tawfikia: { kind: 'street', groupId: 'F', price: 180, rent: [16, 72, 183, 502, 897, 1133], houseCost: 100 },
  kit_kat: { kind: 'street', groupId: 'F', price: 190, rent: [18, 80, 189, 519, 914, 1156], houseCost: 100 },
  safaa_hegazy: { kind: 'street', groupId: 'F', price: 190, rent: [18, 80, 189, 519, 914, 1156], houseCost: 100 },
  // Zone G
  bulaq_el_dakrour: { kind: 'street', groupId: 'G', price: 200, rent: [20, 96, 233, 634, 1104, 1380], houseCost: 150 },
  gamaat_el_dowal: { kind: 'street', groupId: 'G', price: 210, rent: [22, 104, 251, 678, 1179, 1472], houseCost: 150 },
  wadi_el_nil: { kind: 'street', groupId: 'G', price: 220, rent: [24, 112, 268, 730, 1242, 1518], houseCost: 150 },
  // Zone H
  el_obour: { kind: 'street', groupId: 'H', price: 220, rent: [22, 104, 255, 691, 1196, 1483], houseCost: 150 },
  hesham_barakat: { kind: 'street', groupId: 'H', price: 230, rent: [24, 112, 273, 744, 1259, 1529], houseCost: 150 },
  omar_ibn_el_khattab: { kind: 'street', groupId: 'H', price: 240, rent: [26, 120, 295, 796, 1305, 1564], houseCost: 150 },
  // Zone I
  arts_culture: { kind: 'street', groupId: 'I', price: 250, rent: [28, 136, 348, 867, 1392, 1644], houseCost: 150 },
  capital_airport: { kind: 'street', groupId: 'I', price: 260, rent: [30, 140, 370, 902, 1438, 1690], houseCost: 150 },
  r1: { kind: 'street', groupId: 'I', price: 260, rent: [30, 140, 374, 911, 1449, 1708], houseCost: 150 },
  // Zone J
  new_heliopolis: { kind: 'street', groupId: 'J', price: 280, rent: [32, 152, 394, 950, 1518, 1794], houseCost: 200 },
  future: { kind: 'street', groupId: 'J', price: 290, rent: [34, 160, 416, 986, 1564, 1840], houseCost: 200 },
  el_shorouk: { kind: 'street', groupId: 'J', price: 300, rent: [36, 168, 440, 1012, 1616, 1874], houseCost: 200 },
  // Zone K
  hadayek_al_assema: { kind: 'street', groupId: 'K', price: 310, rent: [38, 182, 480, 1078, 1696, 1984], houseCost: 200 },
  el_robaiky: { kind: 'street', groupId: 'K', price: 320, rent: [40, 190, 497, 1113, 1748, 2041], houseCost: 200 },
  badr: { kind: 'street', groupId: 'K', price: 330, rent: [42, 200, 519, 1153, 1805, 2099], houseCost: 200 },
  // Zone L
  suez_road: { kind: 'street', groupId: 'L', price: 340, rent: [44, 210, 537, 1188, 1851, 2151], houseCost: 200 },
  police_academy: { kind: 'street', groupId: 'L', price: 350, rent: [46, 216, 554, 1219, 1897, 2202], houseCost: 200 },
  one_ninety: { kind: 'street', groupId: 'L', price: 360, rent: [48, 222, 572, 1250, 1943, 2254], houseCost: 200 },
  // Zone M
  fair_zone: { kind: 'street', groupId: 'M', price: 370, rent: [52, 236, 607, 1377, 2156, 2519], houseCost: 200 },
  abbassia: { kind: 'street', groupId: 'M', price: 380, rent: [56, 244, 634, 1452, 2289, 2680], houseCost: 200 },
  bab_el_shaaria: { kind: 'street', groupId: 'M', price: 400, rent: [64, 256, 673, 1575, 2501, 2944], houseCost: 200 },

  // 4 Transfer Hubs
  sadat: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Lines 1 and 2 under Tahrir Square
  al_shohadaa: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Lines 1 and 2, Ramses railway station
  stadium: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Line 3 and the monorail, the loops' joint
  adly_mansour: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Line 3, LRT, BRT, Suez trains

  // 2 Landmarks
  opera: { kind: 'landmark', price: 150, rent: [4, 10] }, // Cairo Opera House and Cairo Tower on Gezira
  cbd: { kind: 'landmark', price: 150, rent: [4, 10] }, // Iconic Tower, Africa's tallest building
};

const CARDS: CardSpec[] = [
  { id: 'cai-news-1', deck: 'news', title: '라마단 밤 심야 연장 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'cai-news-2', deck: 'news', title: '카이로 오페라 하우스 갈라 공연', text: '오페라로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'opera' } },
  { id: 'cai-news-3', deck: 'news', title: '칸 엘칼릴리 라마단 야시장', text: '아타바로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'attaba' } },
  { id: 'cai-news-4', deck: 'news', title: '함신 모래바람으로 버스 운행 중단', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'cai-news-5', deck: 'news', title: '나일강 펠루카 축제로 다리 정체', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'cai-news-6', deck: 'news', title: '기자 피라미드 빛과 소리 쇼', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'cai-news-7', deck: 'news', title: '대이집트 박물관 광고 계약', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'cai-news-8', deck: 'news', title: '승강장 안전 캠페인 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'cai-news-9', deck: 'news', title: '낙타 대상 행렬로 도로 통제', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'cai-news-10', deck: 'news', title: '변전소 정전으로 운행 중단', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'cai-news-11', deck: 'news', title: '선로·승강장 모래 제거 작업', text: '시설 1단계마다 25, 복합역사마다 100을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'cai-news-12', deck: 'news', title: '람세스역 고속열차 개통', text: '알쇼하다로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'al_shohadaa' } },
  { id: 'cai-news-13', deck: 'news', title: '아이코닉 타워 전망대 개장', text: '중앙업무지구로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'cbd' } },
  { id: 'cai-news-14', deck: 'news', title: '신행정수도 이전 교통 기금', text: '150단위를 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'cai-news-15', deck: 'news', title: '아프리카 교통 협의회 의장 선출', text: '다른 운영사에 50씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'cai-news-16', deck: 'news', title: '열차 안 흡연 과태료', text: '15단위를 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'cai-notice-1', deck: 'notice', title: '통합 교통카드 정산', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'cai-notice-2', deck: 'notice', title: '교통카드 운임 환급', text: '200단위를 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'cai-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'cai-notice-4', deck: 'notice', title: '역사 상업 임대권 매각', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'cai-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'cai-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'cai-notice-7', deck: 'notice', title: '나일 크루즈 관광 수익 배분', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'cai-notice-8', deck: 'notice', title: '차량기지 태양광 전력 절감', text: '20단위를 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'cai-notice-9', deck: 'notice', title: '1987년 9월 27일 개통 기념일', text: '다른 운영사들에게서 10씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'cai-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'cai-notice-11', deck: 'notice', title: '이슬람 카이로 역사지구 복원 분담금', text: '100단위를 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'cai-notice-12', deck: 'notice', title: '모노레일 무인운전 관제사 교육', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'cai-notice-13', deck: 'notice', title: '심야 운행 자문료', text: '25단위를 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'cai-notice-14', deck: 'notice', title: '한여름 폭염 대비 냉방 정비', text: '시설 1단계마다 40, 복합역사마다 115를 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'cai-notice-15', deck: 'notice', title: '역사 건축 디자인상 2위', text: '10단위를 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'cai-notice-16', deck: 'notice', title: '교통 기금 반환', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
];

/**
 * Radial log projection around downtown: a station r km from the centre lands
 * `PROJECTION_A · ln(1 + r / PROJECTION_B)` world units out on its true bearing. Downtown keeps
 * about 3.7 units per km; the New Capital, 50 km out, about 0.2.
 */
const CENTER_LAT = 30.05;
const CENTER_LNG = 31.24;
const KM_PER_DEG_LAT = 110.57;
const KM_PER_DEG_LNG = 111.32 * Math.cos((CENTER_LAT * Math.PI) / 180);
const PROJECTION_A = 11;
const PROJECTION_B = 3;

function projectGeo(lat: number, lng: number): [number, number] {
  const dx = (lng - CENTER_LNG) * KM_PER_DEG_LNG;
  const dz = -(lat - CENTER_LAT) * KM_PER_DEG_LAT;
  const r = Math.hypot(dx, dz);
  if (r < 1e-9) return [0, 0];
  const scale = (PROJECTION_A * Math.log(1 + r / PROJECTION_B)) / r;
  return [dx * scale, dz * scale];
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
 * The Nile (lat, lng): the OpenStreetMap (ODbL) riverbank multipolygon (relation 2063663), both
 * banks clipped to latitudes 29.995–30.095 and simplified with Douglas–Peucker (0.00025°). Gezira
 * (Zamalek, way 42409050) and Roda (way 24763856) are its islands.
 */
const NILE_GEO: [number, number][] = [
  [29.99554, 31.21627], [29.9988, 31.21515], [30.0011, 31.21502], [30.00309, 31.21604], [30.0051, 31.21782],
  [30.00745, 31.21899], [30.00912, 31.21923], [30.0118, 31.21842], [30.01429, 31.21848], [30.01849, 31.21786],
  [30.02353, 31.21825], [30.02354, 31.21885], [30.02426, 31.21818], [30.02532, 31.21822], [30.02533, 31.21864],
  [30.02574, 31.21865], [30.02575, 31.21822], [30.02886, 31.21838], [30.03216, 31.21908], [30.03817, 31.22125],
  [30.04743, 31.21823], [30.06577, 31.21407], [30.06729, 31.21467], [30.0721, 31.2188], [30.07539, 31.22323],
  [30.07969, 31.22534], [30.08839, 31.22771], [30.09078, 31.22718], [30.09101, 31.2281], [30.09308, 31.22756],
  [30.09491, 31.22622], [30.09467, 31.23632], [30.08994, 31.23368], [30.08666, 31.23276], [30.08424, 31.23129],
  [30.08403, 31.23169], [30.08244, 31.23103], [30.08259, 31.2305], [30.08235, 31.231], [30.08164, 31.23033],
  [30.07915, 31.22963], [30.07387, 31.22699], [30.07243, 31.22698], [30.07204, 31.22618], [30.07178, 31.22647],
  [30.07099, 31.22619], [30.0711, 31.22653], [30.06897, 31.22628], [30.06511, 31.22674], [30.06396, 31.2264],
  [30.05962, 31.22755], [30.05925, 31.22736], [30.05941, 31.22761], [30.05622, 31.22836], [30.05143, 31.23048],
  [30.04827, 31.23116], [30.04201, 31.23123], [30.03621, 31.22873], [30.0307, 31.23055], [30.02736, 31.23092],
  [30.01476, 31.22825], [30.00612, 31.22566], [29.99955, 31.22762], [29.99557, 31.22788], [29.99542, 31.22964],
  [29.99502, 31.23002],
];
const GEZIRA_GEO: [number, number][] = [
  [30.0534, 31.22706], [30.05662, 31.22596], [30.05877, 31.22583], [30.06103, 31.2248], [30.06211, 31.22495],
  [30.06438, 31.22388], [30.06855, 31.2229], [30.07343, 31.22279], [30.07356, 31.22227], [30.06857, 31.21679],
  [30.06725, 31.21579], [30.06474, 31.21538], [30.04211, 31.22093], [30.03919, 31.22192], [30.03836, 31.22332],
  [30.03833, 31.22457], [30.03955, 31.22627], [30.04443, 31.22843], [30.04705, 31.22855],
];
const RODA_GEO: [number, number][] = [
  [30.02955, 31.2302], [30.03601, 31.22789], [30.03092, 31.22421], [30.02581, 31.22252], [30.01626, 31.22213],
  [30.01201, 31.22235], [30.01051, 31.22256], [30.00688, 31.22458], [30.00689, 31.22539], [30.01283, 31.22717],
  [30.02646, 31.23019],
];

const toBoard = (geo: [number, number][]): [number, number][] =>
  geo.map(([lat, lng]) => {
    const [x, z] = projectGeo(lat, lng);
    return [Number(x.toFixed(3)), Number(z.toFixed(3))];
  });
const WATER_BODIES: { id: string; name: string; polygon: [number, number][] }[] = [
  { id: 'nile', name: '나일강', polygon: toBoard(NILE_GEO) },
];
const ISLANDS: { id: string; name: string; polygon: [number, number][] }[] = [
  { id: 'gezira', name: '게지라섬(자말렉)', polygon: toBoard(GEZIRA_GEO) },
  { id: 'roda', name: '로다섬', polygon: toBoard(RODA_GEO) },
];

function pointInPolygon(x: number, z: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-12) + xi) inside = !inside;
  }
  return inside;
}

function nearestOnPolygons(x: number, z: number, polys: [number, number][][]): { dist: number; cx: number; cz: number } {
  let best = { dist: Infinity, cx: x, cz: z };
  for (const poly of polys) {
    for (let i = 0; i < poly.length; i++) {
      const [ax, az] = poly[i];
      const [bx, bz] = poly[(i + 1) % poly.length];
      const dx = bx - ax;
      const dz = bz - az;
      const lenSq = dx * dx + dz * dz || 1e-9;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / lenSq));
      const cx = ax + t * dx;
      const cz = az + t * dz;
      const dist = Math.hypot(x - cx, z - cz);
      if (dist < best.dist) best = { dist, cx, cz };
    }
  }
  return best;
}

const inNile = (x: number, z: number) =>
  WATER_BODIES.some((wb) => pointInPolygon(x, z, wb.polygon)) &&
  !ISLANDS.some((isl) => pointInPolygon(x, z, isl.polygon));

/**
 * Keep a station on dry land: a station in the river (and not on an island) steps across the
 * nearest bank to `margin` inland; one on land closer than `margin` to a bank steps back from it.
 * Island stations (Opera and Safaa Hegazy on Gezira) are left where they are.
 */
function keepOnLand(x: number, z: number, margin: number): [number, number] {
  if (ISLANDS.some((isl) => pointInPolygon(x, z, isl.polygon))) return [x, z];
  let px = x;
  let pz = z;
  for (let pass = 0; pass < 4; pass++) {
    const wet = inNile(px, pz);
    const shore = nearestOnPolygons(px, pz, WATER_BODIES.map((wb) => wb.polygon));
    if (!wet && shore.dist >= margin) break;
    let nx = px - shore.cx;
    let nz = pz - shore.cz;
    const len = Math.hypot(nx, nz) || 1;
    nx /= len;
    nz /= len;
    if (wet) {
      nx = -nx;
      nz = -nz;
    }
    px = shore.cx + nx * margin;
    pz = shore.cz + nz * margin;
  }
  return [px, pz];
}

/**
 * Render-only readability nudges (dots ≤ 1.0, cells ≤ 0.5 world units), applied last.
 */
export const CAIRO_READABILITY_NUDGES: Record<string, [number, number]> = {};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(CAIRO_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) continue;
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildCairoStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    const [rx, rz] = keepOnLand(cellCoords[id][0], cellCoords[id][1], 0.4);
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: CAIRO_STATION_I18N[id],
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
        if (!dot) throw new Error(`Cairo dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        const [cx, cz] = keepOnLand(st0.x + (st1.x - st0.x) * t, st0.z + (st1.z - st0.z) * t, 0.35);
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: CAIRO_STATION_I18N[stId],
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

export const CAIRO_MAP: CityMapSpec = {
  id: 'cairo',
  name: '카이로',
  subtitle: '동부 순환 링 + 나일 링 + 3호선·BRT · 47개 역',
  currencyUnit: '억',
  // 1 core unit = EGP 3,000,000 (about the dollar value of the other maps' units)
  currency: { code: 'EGP', symbol: 'E£', unitValue: 3_000_000 },
  nativeLocale: 'ar',
  i18n: CAIRO_MAP_I18N,
  operatorNames: CAIRO_OPERATOR_NAMES,
  geoCenter: { lat: 30.0444, lng: 31.2357 },
  bgm: {
    theme: 'cairo',
    acts: { A: 'cairoA', B: 'cairoB', C: 'cairoC' },
    actStyles: CAIRO_BGM_ACT_STYLES,
  },
  loopLineId: 'EAST',
  lines: LINES_RAW.map((l) => ({
    ...l,
    i18n: CAIRO_LINE_I18N[l.id],
    segments: l.segments?.map((s) => ({ ...s, i18n: CAIRO_SEGMENT_I18N[s.id] })),
  })),
  stations: buildCairoStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: CAIRO_ZONE_I18N[z.id] })),
  // HQ scan (all 22 east-loop streets, Classic / Speed / Hyper × 440 games × 2 seeds, then sets of six
  // with --hqs × 5 scenarios × 2 seeds, docs/qa): two on each system, spread round the loop. One
  // Ninety (34–60%), R1 (21–44%) and Hesham Barakat (31–45%) win too often and stay out; Badr ran
  // 30–41% in a set and gave way to New Heliopolis. Omar Ibn El Khattab still runs warm in Hyper (38–40%)
  hqCandidates: ['heliopolis_sq', 'omar_ibn_el_khattab', 'new_heliopolis', 'capital_airport', 'nargues', 'ahmed_ismail'],
  waterways: [],
  waterBodies: WATER_BODIES.map((wb) => ({ ...wb, i18n: CAIRO_WATER_I18N.nile })),
  islands: ISLANDS,
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  // Placeholder until the release that ships Cairo sets the first UTC day after it
  dailySince: '2099-01-01',
  cards: CARDS.map((c) => ({ ...c, i18n: CAIRO_CARD_I18N[c.id] })),
};
