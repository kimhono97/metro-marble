import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  NEWYORK_BGM_ACT_STYLES,
  NEWYORK_CARD_I18N,
  NEWYORK_LINE_I18N,
  NEWYORK_MAP_I18N,
  NEWYORK_OPERATOR_NAMES,
  NEWYORK_SEGMENT_I18N,
  NEWYORK_STATION_I18N,
  NEWYORK_WATER_I18N,
  NEWYORK_ZONE_I18N,
} from './newyorkI18n';

/**
 * New York — an outer ring stitched from three real lines (7 Flushing: Times Sq → Court Sq;
 * G Crosstown: Court Sq → Hoyt–Schermerhorn; A/C 8th Av: Hoyt–Schermerhorn → 42 St–Port
 * Authority, part of the Times Sq complex), closed at official MTA transfer complexes. The ring is
 * one loop for the engine and is drawn per segment in each line's colour (`segments`).
 *
 * Interior lines (Lexington 4/5/6, Broadway N/Q/R/W, 6th Av B/D/F/M, 7th Av 1/2/3, L, J/Z) and the
 * NYC Ferry East River route all end on the ring or at an interchange (no dead-end turnbacks).
 * MTA transfer complexes are merged into one cell; a ring cell keeps the ring stop's coordinates,
 * an interior complex sits at the centroid of its platforms. 34 St–Penn Station (A/C/E) and
 * (1/2/3) are separate MTA stations joined by the Penn Station concourse, merged here.
 *
 * Coordinates: MTA Subway Stations dataset (data.ny.gov). East River and Newtown Creek
 * centrelines simplified from OpenStreetMap (ODbL).
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  times_sq: { name: '타임스스퀘어', fullName: '타임스스퀘어–42번가·포트 어소리티', lat: 40.75548, lng: -73.98769 },
  fifth_av: { name: '5번 애비뉴', fullName: '5번 애비뉴·브라이언트 파크', lat: 40.75382, lng: -73.98196 },
  grand_central: { name: '그랜드센트럴', fullName: '그랜드센트럴–42번가', lat: 40.75143, lng: -73.97604 },
  vernon_jackson: { name: '버넌–잭슨', fullName: '버넌 블러바드–잭슨 애버뉴', lat: 40.74263, lng: -73.95358 },
  hunters_point: { name: '헌터스 포인트', fullName: '헌터스 포인트 애버뉴', lat: 40.74222, lng: -73.94892 },
  court_sq: { name: '코트 스퀘어', fullName: '코트 스퀘어', lat: 40.74702, lng: -73.94526 },
  greenpoint_av: { name: '그린포인트 애버뉴', fullName: '그린포인트 애버뉴', lat: 40.73135, lng: -73.95445 },
  nassau_av: { name: '나소 애버뉴', fullName: '나소 애버뉴', lat: 40.72463, lng: -73.95128 },
  metropolitan_av: { name: '메트로폴리탄 애버뉴', fullName: '메트로폴리탄 애버뉴·로리머 스트리트', lat: 40.71279, lng: -73.95142 },
  g_broadway: { name: '브로드웨이(G)', fullName: '브로드웨이(G)', lat: 40.70609, lng: -73.95031 },
  g_flushing_av: { name: '플러싱 애버뉴', fullName: '플러싱 애버뉴', lat: 40.70038, lng: -73.95023 },
  myrtle_willoughby: { name: '머틀–윌러비', fullName: '머틀–윌러비 애버뉴', lat: 40.69457, lng: -73.94905 },
  bedford_nostrand: { name: '베드퍼드–노스트랜드', fullName: '베드퍼드–노스트랜드 애버뉴', lat: 40.68963, lng: -73.95352 },
  clinton_washington: { name: '클린턴–워싱턴', fullName: '클린턴–워싱턴 애버뉴', lat: 40.68809, lng: -73.96684 },
  g_fulton_st: { name: '풀턴 스트리트(G)', fullName: '풀턴 스트리트(G)', lat: 40.68712, lng: -73.97537 },
  hoyt_schermerhorn: { name: '호이트–셔머혼', fullName: '호이트–셔머혼 스트리트', lat: 40.68848, lng: -73.98500 },
  jay_st: { name: '제이 스트리트', fullName: '제이 스트리트–메트로테크', lat: 40.69234, lng: -73.98734 },
  high_st: { name: '하이 스트리트', fullName: '하이 스트리트', lat: 40.69934, lng: -73.99053 },
  fulton_center: { name: '풀턴 센터', fullName: '풀턴 센터·월드트레이드센터', lat: 40.71020, lng: -74.00769 },
  chambers_st: { name: '챔버스 스트리트', fullName: '챔버스 스트리트·파크 플레이스·코틀랜트', lat: 40.71411, lng: -74.00858 },
  ac_canal_st: { name: '커낼 스트리트(A·C·E)', fullName: '커낼 스트리트(A·C·E)', lat: 40.72082, lng: -74.00523 },
  w4_st: { name: 'W 4번가', fullName: 'W 4번가–워싱턴 스퀘어', lat: 40.73234, lng: -74.00050 },
  ac_14_st: { name: '14번가–8번 애비뉴', fullName: '14번가–8번 애비뉴', lat: 40.74089, lng: -74.00169 },
  ac_23_st: { name: '23번가(C·E)', fullName: '23번가(C·E)', lat: 40.74591, lng: -73.99804 },
  penn_station: { name: '펜역', fullName: '34번가–펜역', lat: 40.75229, lng: -73.99339 },
  lex_33_st: { name: '33번가', fullName: '33번가', lat: 40.74608, lng: -73.98208 },
  lex_23_st: { name: '23번가–버룩 칼리지', fullName: '23번가–버룩 칼리지', lat: 40.73986, lng: -73.98660 },
  union_sq: { name: '유니언스퀘어', fullName: '14번가–유니언스퀘어', lat: 40.73473, lng: -73.99034 },
  astor_pl: { name: '애스터 플레이스', fullName: '애스터 플레이스', lat: 40.73005, lng: -73.99107 },
  bleecker_st: { name: '블리커 스트리트', fullName: '블리커 스트리트·브로드웨이–라파예트', lat: 40.72561, lng: -73.99543 },
  canal_st: { name: '커낼 스트리트', fullName: '커낼 스트리트', lat: 40.71880, lng: -74.00019 },
  brooklyn_bridge: { name: '브루클린 브리지', fullName: '브루클린 브리지–시티홀', lat: 40.71307, lng: -74.00413 },
  herald_sq: { name: '헤럴드 스퀘어', fullName: '34번가–헤럴드 스퀘어', lat: 40.74957, lng: -73.98795 },
  bwy_23_st: { name: '23번가–플랫아이언', fullName: '23번가–플랫아이언', lat: 40.74130, lng: -73.98934 },
  sixth_14_st: { name: '14번가–6번 애비뉴', fullName: '14번가·6번 애비뉴', lat: 40.73780, lng: -73.99773 },
  second_av: { name: '2번 애비뉴', fullName: '2번 애비뉴', lat: 40.72340, lng: -73.98994 },
  delancey_essex: { name: '딜런시–에식스', fullName: '딜런시 스트리트–에식스 스트리트', lat: 40.71861, lng: -73.98811 },
  east_broadway: { name: '이스트 브로드웨이', fullName: '이스트 브로드웨이', lat: 40.71372, lng: -73.99017 },
  york_st: { name: '요크 스트리트', fullName: '요크 스트리트', lat: 40.70140, lng: -73.98675 },
  seventh_23_st: { name: '23번가(1)', fullName: '23번가(1)', lat: 40.74408, lng: -73.99566 },
  first_av: { name: '1번 애비뉴', fullName: '1번 애비뉴', lat: 40.73095, lng: -73.98163 },
  bedford_av: { name: '베드퍼드 애버뉴', fullName: '베드퍼드 애버뉴', lat: 40.71730, lng: -73.95687 },
  ferry_greenpoint: { name: '그린포인트 선착장', fullName: '그린포인트 선착장', lat: 40.73160, lng: -73.96160 },
  ferry_s_williamsburg: { name: '사우스 윌리엄스버그 선착장', fullName: '사우스 윌리엄스버그 선착장', lat: 40.70940, lng: -73.96840 },
};

const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  g_21_st: { name: '21번가', lat: 40.74406, lng: -73.94972 },
  classon_av: { name: '클래슨 애버뉴', lat: 40.68887, lng: -73.96007 },
  ac_spring_st: { name: '스프링 스트리트(C·E)', lat: 40.72623, lng: -74.00374 },
  lex_28_st: { name: '28번가(6)', lat: 40.74307, lng: -73.98426 },
  lex_spring_st: { name: '스프링 스트리트(6)', lat: 40.72230, lng: -73.99714 },
  bwy_28_st: { name: '28번가(R·W)', lat: 40.74549, lng: -73.98869 },
  eighth_st_nyu: { name: '8번가–NYU', lat: 40.73033, lng: -73.99263 },
  prince_st: { name: '프린스 스트리트', lat: 40.72433, lng: -73.99770 },
  city_hall: { name: '시티홀(R·W)', lat: 40.71328, lng: -74.00698 },
  sixth_23_st: { name: '23번가(F·M)', lat: 40.74288, lng: -73.99282 },
  seventh_28_st: { name: '28번가(1)', lat: 40.74721, lng: -73.99336 },
  seventh_18_st: { name: '18번가', lat: 40.74104, lng: -73.99787 },
  third_av: { name: '3번 애비뉴', lat: 40.73285, lng: -73.98612 },
  bowery: { name: '바워리', lat: 40.72028, lng: -73.99392 },
  ferry_n_williamsburg: { name: '노스 윌리엄스버그 선착장', lat: 40.72130, lng: -73.96310 },
};

const RING_STATIONS = [
  // 7 Flushing
  'times_sq', 'fifth_av', 'grand_central', 'vernon_jackson', 'hunters_point', 'court_sq',
  // G Crosstown
  'g_21_st', 'greenpoint_av', 'nassau_av', 'metropolitan_av', 'g_broadway', 'g_flushing_av',
  'myrtle_willoughby', 'bedford_nostrand', 'classon_av', 'clinton_washington', 'g_fulton_st',
  'hoyt_schermerhorn',
  // A/C 8th Av – Fulton St
  'jay_st', 'high_st', 'fulton_center', 'chambers_st', 'ac_canal_st', 'ac_spring_st', 'w4_st',
  'ac_14_st', 'ac_23_st', 'penn_station',
];

const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'RING',
    name: '아우터 링(7·G·A/C)',
    // A/C blue (official #0039A6 lightened for the dark board); each segment keeps its line's colour
    color: '#2F6FD6',
    isLoop: true,
    stations: RING_STATIONS,
    segments: [
      { id: 'seg7', from: 'times_sq', name: '7 플러싱선', color: '#B933AD' },
      { id: 'segG', from: 'court_sq', name: 'G 크로스타운선', color: '#6CBE45' },
      { id: 'segAC', from: 'hoyt_schermerhorn', name: 'A·C 8번 애비뉴선', color: '#2F6FD6' },
    ],
  },
  {
    id: 'LEX',
    name: '4·5·6 렉싱턴 애비뉴선',
    color: '#00933C',
    isLoop: false,
    stations: [
      'grand_central', 'lex_33_st', 'lex_28_st', 'lex_23_st', 'union_sq', 'astor_pl', 'bleecker_st',
      'lex_spring_st', 'canal_st', 'brooklyn_bridge', 'fulton_center',
    ],
  },
  {
    id: 'BWY',
    name: 'N·Q·R·W 브로드웨이선',
    color: '#FCCC0A',
    isLoop: false,
    stations: [
      'times_sq', 'herald_sq', 'bwy_28_st', 'bwy_23_st', 'union_sq', 'eighth_st_nyu', 'prince_st',
      'canal_st', 'city_hall', 'chambers_st',
    ],
  },
  {
    id: 'SIXTH',
    name: 'B·D·F·M 6번 애비뉴선',
    color: '#FF6319',
    isLoop: false,
    stations: [
      'fifth_av', 'herald_sq', 'sixth_23_st', 'sixth_14_st', 'w4_st', 'bleecker_st', 'second_av',
      'delancey_essex', 'east_broadway', 'york_st', 'jay_st',
    ],
  },
  {
    id: 'SEVENTH',
    name: '1·2·3 7번 애비뉴선',
    color: '#EE352E',
    isLoop: false,
    stations: ['times_sq', 'penn_station', 'seventh_28_st', 'seventh_23_st', 'seventh_18_st', 'sixth_14_st'],
  },
  {
    id: 'L',
    name: 'L 14번가–카나시선',
    color: '#A7A9AC',
    isLoop: false,
    stations: ['ac_14_st', 'sixth_14_st', 'union_sq', 'third_av', 'first_av', 'bedford_av', 'metropolitan_av'],
  },
  {
    id: 'JZ',
    name: 'J·Z 나소 스트리트선',
    color: '#996633',
    isLoop: false,
    stations: ['delancey_essex', 'bowery', 'canal_st'],
  },
  {
    id: 'FERRY',
    name: '이스트강 페리',
    // Landings in the order of the all-stop East River Local (NYC Ferry, winter 2026), Manhattan
    // landings left off. NYC Ferry publishes no line colour for the route; a harbour cyan stands in
    // (ISS-062).
    color: '#38BDF8',
    isLoop: false,
    mode: 'ferry',
    stations: ['vernon_jackson', 'ferry_greenpoint', 'ferry_n_williamsburg', 'ferry_s_williamsburg', 'york_st'],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '베드퍼드–스타이베선트', color: '#8B5A2B', stations: ['g_flushing_av', 'myrtle_willoughby', 'bedford_nostrand'] },
  { id: 'B', name: '클린턴 힐·포트 그린', color: '#5BA4CF', stations: ['clinton_washington', 'g_fulton_st', 'hoyt_schermerhorn'] },
  { id: 'C', name: '그린포인트', color: '#E06D94', stations: ['greenpoint_av', 'nassau_av', 'ferry_greenpoint'] },
  { id: 'D', name: '롱아일랜드 시티', color: '#F08C2E', stations: ['vernon_jackson', 'hunters_point', 'court_sq'] },
  { id: 'E', name: '다운타운 브루클린·덤보', color: '#D94343', stations: ['jay_st', 'high_st', 'york_st'] },
  { id: 'F', name: '윌리엄스버그', color: '#E8C53A', stations: ['metropolitan_av', 'g_broadway', 'bedford_av', 'ferry_s_williamsburg'] },
  { id: 'G', name: '로어 이스트 사이드', color: '#3FA36C', stations: ['delancey_essex', 'east_broadway', 'second_av'] },
  { id: 'H', name: '이스트 빌리지', color: '#8E5AD1', stations: ['first_av', 'astor_pl', 'bleecker_st'] },
  { id: 'I', name: '차이나타운·트라이베카', color: '#2F8F9D', stations: ['canal_st', 'ac_canal_st', 'chambers_st'] },
  { id: 'J', name: '첼시·플랫아이언', color: '#4A7BD0', stations: ['ac_23_st', 'seventh_23_st', 'bwy_23_st'] },
  { id: 'K', name: '그리니치빌리지·유니언스퀘어', color: '#0EA5E9', stations: ['w4_st', 'ac_14_st', 'sixth_14_st', 'union_sq'] },
  { id: 'L', name: '미드타운·머리 힐', color: '#1E2A78', stations: ['fifth_av', 'lex_33_st', 'lex_23_st'] },
];

// Madrid's 12-zone ladder with developed rents at 75%: nearly every ring stop is a cell (0.34 dots
// per cell), so a train lands on owned stations far more often than on other boards — at Madrid's
// rents Speed and Hyper bankrupted ~12% of operators (others 0.1–4.7%). The four-station zones
// (F, K) sit a further ~20% below their three-station neighbours.
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  g_flushing_av: { kind: 'street', groupId: 'A', price: 60, rent: [2, 6, 21, 60, 109, 154], houseCost: 50 },
  myrtle_willoughby: { kind: 'street', groupId: 'A', price: 60, rent: [2, 8, 24, 71, 120, 169], houseCost: 50 },
  bedford_nostrand: { kind: 'street', groupId: 'A', price: 70, rent: [3, 9, 28, 82, 139, 195], houseCost: 50 },
  // Zone B
  clinton_washington: { kind: 'street', groupId: 'B', price: 85, rent: [4, 11, 32, 98, 150, 210], houseCost: 50 },
  g_fulton_st: { kind: 'street', groupId: 'B', price: 90, rent: [4, 12, 34, 105, 161, 221], houseCost: 50 },
  hoyt_schermerhorn: { kind: 'street', groupId: 'B', price: 100, rent: [5, 14, 39, 116, 172, 236], houseCost: 50 },
  // Zone C
  greenpoint_av: { kind: 'street', groupId: 'C', price: 110, rent: [6, 18, 51, 154, 229, 311], houseCost: 50 },
  nassau_av: { kind: 'street', groupId: 'C', price: 120, rent: [7, 21, 57, 169, 251, 330], houseCost: 50 },
  ferry_greenpoint: { kind: 'street', groupId: 'C', price: 130, rent: [8, 24, 72, 214, 304, 379], houseCost: 50 },
  // Zone D
  vernon_jackson: { kind: 'street', groupId: 'D', price: 130, rent: [10, 36, 108, 322, 454, 551], houseCost: 100 },
  hunters_point: { kind: 'street', groupId: 'D', price: 140, rent: [11, 39, 117, 349, 484, 585], houseCost: 100 },
  court_sq: { kind: 'street', groupId: 'D', price: 140, rent: [11, 39, 117, 349, 484, 585], houseCost: 100 },
  // Zone E
  jay_st: { kind: 'street', groupId: 'E', price: 150, rent: [12, 40, 116, 341, 472, 581], houseCost: 100 },
  high_st: { kind: 'street', groupId: 'E', price: 160, rent: [13, 44, 129, 360, 502, 645], houseCost: 100 },
  york_st: { kind: 'street', groupId: 'E', price: 170, rent: [14, 48, 138, 379, 525, 668], houseCost: 100 },
  // Zone F (four stations)
  metropolitan_av: { kind: 'street', groupId: 'F', price: 180, rent: [13, 44, 124, 342, 468, 591], houseCost: 100 },
  g_broadway: { kind: 'street', groupId: 'F', price: 180, rent: [13, 44, 124, 342, 468, 591], houseCost: 100 },
  bedford_av: { kind: 'street', groupId: 'F', price: 190, rent: [14, 48, 129, 354, 477, 603], houseCost: 100 },
  ferry_s_williamsburg: { kind: 'street', groupId: 'F', price: 190, rent: [14, 48, 129, 354, 477, 603], houseCost: 100 },
  // Zone G
  delancey_essex: { kind: 'street', groupId: 'G', price: 200, rent: [20, 72, 199, 540, 720, 900], houseCost: 150 },
  east_broadway: { kind: 'street', groupId: 'G', price: 210, rent: [22, 78, 214, 578, 769, 960], houseCost: 150 },
  second_av: { kind: 'street', groupId: 'G', price: 220, rent: [24, 84, 229, 622, 810, 990], houseCost: 150 },
  // Zone H
  first_av: { kind: 'street', groupId: 'H', price: 220, rent: [22, 78, 218, 589, 780, 968], houseCost: 150 },
  astor_pl: { kind: 'street', groupId: 'H', price: 230, rent: [24, 84, 232, 634, 821, 998], houseCost: 150 },
  bleecker_st: { kind: 'street', groupId: 'H', price: 240, rent: [26, 90, 251, 679, 851, 1020], houseCost: 150 },
  // Zone I
  canal_st: { kind: 'street', groupId: 'I', price: 250, rent: [28, 102, 296, 739, 908, 1072], houseCost: 150 },
  ac_canal_st: { kind: 'street', groupId: 'I', price: 260, rent: [30, 105, 315, 769, 938, 1102], houseCost: 150 },
  chambers_st: { kind: 'street', groupId: 'I', price: 260, rent: [30, 105, 319, 776, 945, 1114], houseCost: 150 },
  // Zone J
  ac_23_st: { kind: 'street', groupId: 'J', price: 280, rent: [32, 114, 336, 810, 990, 1170], houseCost: 200 },
  seventh_23_st: { kind: 'street', groupId: 'J', price: 290, rent: [34, 120, 354, 840, 1020, 1200], houseCost: 200 },
  bwy_23_st: { kind: 'street', groupId: 'J', price: 300, rent: [36, 126, 375, 862, 1054, 1222], houseCost: 200 },
  // Zone K (four stations)
  w4_st: { kind: 'street', groupId: 'K', price: 320, rent: [32, 114, 339, 759, 912, 1065], houseCost: 200 },
  ac_14_st: { kind: 'street', groupId: 'K', price: 320, rent: [32, 114, 339, 759, 912, 1065], houseCost: 200 },
  sixth_14_st: { kind: 'street', groupId: 'K', price: 330, rent: [34, 120, 354, 786, 942, 1095], houseCost: 200 },
  union_sq: { kind: 'street', groupId: 'K', price: 340, rent: [35, 126, 366, 810, 966, 1122], houseCost: 200 },
  // Zone L
  lex_23_st: { kind: 'street', groupId: 'L', price: 350, rent: [46, 165, 484, 1069, 1271, 1478], houseCost: 200 },
  lex_33_st: { kind: 'street', groupId: 'L', price: 370, rent: [52, 177, 518, 1174, 1406, 1642], houseCost: 200 },
  fifth_av: { kind: 'street', groupId: 'L', price: 400, rent: [64, 192, 574, 1342, 1631, 1920], houseCost: 200 },

  // 4 Major Transfer Hubs (long-distance terminals)
  times_sq: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Port Authority Bus Terminal
  grand_central: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Metro-North
  penn_station: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // LIRR · NJ Transit · Amtrak
  fulton_center: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // WTC PATH

  // 2 Landmarks
  herald_sq: { kind: 'landmark', price: 150, rent: [4, 10] }, // Empire State Building
  brooklyn_bridge: { kind: 'landmark', price: 150, rent: [4, 10] }, // Brooklyn Bridge
};

const CARDS: CardSpec[] = [
  { id: 'ny-news-1', deck: 'news', title: '새해 전야 밤샘 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'ny-news-2', deck: 'news', title: '브루클린 다리 걷기 축제', text: '브루클린 브리지로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'brooklyn_bridge' } },
  { id: 'ny-news-3', deck: 'news', title: '엠파이어 스테이트 빌딩 기념 조명', text: '헤럴드 스퀘어로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'herald_sq' } },
  { id: 'ny-news-4', deck: 'news', title: '노이스터 폭풍으로 선로 침수', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'ny-news-5', deck: 'news', title: '폭염으로 서행 운전', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'ny-news-6', deck: 'news', title: '추수감사절 퍼레이드', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'ny-news-7', deck: 'news', title: '브로드웨이 공연 광고 계약', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'ny-news-8', deck: 'news', title: '승강장 안전 캠페인 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'ny-news-9', deck: 'news', title: '주말 노선 변경 셔틀버스 우회', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'ny-news-10', deck: 'news', title: '신호 장애로 운행 중단', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'ny-news-11', deck: 'news', title: '허리케인 대비 침수 방벽 공사', text: '시설 1단계마다 25, 복합역사마다 100을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'ny-news-12', deck: 'news', title: '펜역 새 열차 홀 개장', text: '펜역으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'penn_station' } },
  { id: 'ny-news-13', deck: 'news', title: '6번 애비뉴 핼러윈 퍼레이드', text: 'W 4번가로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'w4_st' } },
  { id: 'ny-news-14', deck: 'news', title: '강변 재해 대비 보조금', text: '150단위를 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'ny-news-15', deck: 'news', title: '수도권 교통 협의회 의장 선출', text: '다른 운영사에 50씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'ny-news-16', deck: 'news', title: '무임승차 과태료', text: '15단위를 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'ny-notice-1', deck: 'notice', title: '운임 체계 개편 승인', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'ny-notice-2', deck: 'notice', title: '비접촉 결제 운임 환급', text: '200단위를 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'ny-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'ny-notice-4', deck: 'notice', title: '역사 상업 임대권 매각', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'ny-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'ny-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'ny-notice-7', deck: 'notice', title: '관광 패스 수익 배분', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'ny-notice-8', deck: 'notice', title: '에너지 절감 환급', text: '20단위를 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'ny-notice-9', deck: 'notice', title: '1904년 첫 지하철 개통 기념일', text: '다른 운영사들에게서 10씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'ny-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'ny-notice-11', deck: 'notice', title: '옛 시티홀역 보존 공사', text: '100단위를 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'ny-notice-12', deck: 'notice', title: '기관사 양성 교육', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'ny-notice-13', deck: 'notice', title: '심야 운행 자문료', text: '25단위를 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'ny-notice-14', deck: 'notice', title: '배리어프리(ADA) 개보수 명령', text: '시설 1단계마다 40, 복합역사마다 115를 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'ny-notice-15', deck: 'notice', title: '아름다운 역 평가 2위', text: '10단위를 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'ny-notice-16', deck: 'notice', title: '교통 기금 반환', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = 40.722;
const CENTER_LNG = -73.975;
const SCALE_Z = 500;
const SCALE_X = SCALE_Z * Math.cos((CENTER_LAT * Math.PI) / 180);

function projectGeo(lat: number, lng: number): [number, number] {
  return [(lng - CENTER_LNG) * SCALE_X, -(lat - CENTER_LAT) * SCALE_Z];
}

/** Ferry landings sit on the shore: they keep their projected position during relaxation */
const SHORE_CELLS = new Set(['ferry_greenpoint', 'ferry_s_williamsburg']);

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
          const fixedA = SHORE_CELLS.has(keys[i]);
          const fixedB = SHORE_CELLS.has(keys[j]);
          const push = (minDist - dist) * (fixedA || fixedB ? 0.96 : 0.48);
          const nx = dx / dist;
          const nz = dz / dist;
          if (!fixedA) {
            a[0] -= nx * push;
            a[1] -= nz * push;
          }
          if (!fixedB) {
            b[0] += nx * push;
            b[1] += nz * push;
          }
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
 * East River and Newtown Creek centrelines (lat, lng) from OpenStreetMap (ODbL): the East River is
 * the midline of the coastline gap sampled every 0.002° (Roosevelt Island's west channel north of
 * 42 St), Newtown Creek its waterway line up to the board edge; both simplified with
 * Douglas–Peucker (0.0006°).
 */
const EAST_RIVER_GEO: [number, number][] = [
  [40.758, -73.957], [40.75, -73.9638], [40.748, -73.9628], [40.742, -73.9668], [40.734, -73.9682],
  [40.728, -73.9663], [40.722, -73.9678], [40.712, -73.9726], [40.71, -73.9755], [40.7069, -73.992],
  [40.7015, -74.001], [40.6958, -74.007],
];
const NEWTOWN_CREEK_GEO: [number, number][] = [
  [40.73, -73.9377], [40.7355, -73.9418], [40.7364, -73.9435], [40.7394, -73.9552], [40.7346, -73.9669],
];

const WATER: { id: string; name: string; points: [number, number][]; width: number }[] = [
  { id: 'east_river', name: '이스트강', points: EAST_RIVER_GEO.map(([lat, lng]) => projectGeo(lat, lng)), width: 2.0 },
  { id: 'newtown_creek', name: '뉴타운 크리크', points: NEWTOWN_CREEK_GEO.map(([lat, lng]) => projectGeo(lat, lng)), width: 0.6 },
];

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

/** Push a point out of the nearest water ribbon until it clears `factor` × that ribbon's width */
function pushOffWater(x: number, z: number, factor: number): [number, number] {
  let px = x;
  let pz = z;
  for (let pass = 0; pass < 6; pass++) {
    let best = { gap: Infinity, dist: Infinity, cx: px, cz: pz, min: 0 };
    for (const w of WATER) {
      const min = w.width * factor;
      for (let i = 0; i < w.points.length - 1; i++) {
        const [ax, az] = w.points[i];
        const [bx, bz] = w.points[i + 1];
        const res = pointToSegmentDist(px, pz, ax, az, bx, bz);
        if (res.dist - min < best.gap) best = { gap: res.dist - min, dist: res.dist, cx: res.cx, cz: res.cz, min };
      }
    }
    if (best.gap >= 0) break;
    const vx = px - best.cx;
    const vz = pz - best.cz;
    const len = Math.hypot(vx, vz);
    const push = best.min - best.dist + 0.15;
    px += (len > 1e-4 ? vx / len : 0) * push;
    pz += (len > 1e-4 ? vz / len : -1) * push;
  }
  return [px, pz];
}

/**
 * Render-only readability nudges (dots ≤ 1.0, cells ≤ 0.5 world units). Broadway and Lexington run
 * side by side between Union Sq and Canal St, so the Broadway dots step west of the Lexington cells.
 */
export const NEWYORK_READABILITY_NUDGES: Record<string, [number, number]> = {
  eighth_st_nyu: [-0.9, 0.1],
  prince_st: [-0.98, -0.15],
  lex_spring_st: [0.35, 0.1],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(NEWYORK_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) continue;
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildNewYorkStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    const [rx, rz] = SHORE_CELLS.has(id) ? cellCoords[id] : pushOffWater(cellCoords[id][0], cellCoords[id][1], 0.72);
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: NEWYORK_STATION_I18N[id],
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
        if (!dot) throw new Error(`New York dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        const rawX = st0.x + (st1.x - st0.x) * t;
        const rawZ = st0.z + (st1.z - st0.z) * t;
        const [cx, cz] = pushOffWater(rawX, rawZ, 0.68);
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: NEWYORK_STATION_I18N[stId],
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

export const NEWYORK_MAP: CityMapSpec = {
  id: 'newyork',
  name: '뉴욕',
  subtitle: '7·G·A/C 아우터 링 + 6개 노선·페리 · 44개 역',
  currencyUnit: '억',
  currency: { code: 'USD', symbol: '$', unitValue: 60_000 },
  nativeLocale: 'en',
  i18n: NEWYORK_MAP_I18N,
  operatorNames: NEWYORK_OPERATOR_NAMES,
  geoCenter: { lat: 40.7128, lng: -74.006 },
  bgm: {
    theme: 'newyork',
    acts: { A: 'newyorkA', B: 'newyorkB', C: 'newyorkC' },
    actStyles: NEWYORK_BGM_ACT_STYLES,
  },
  loopLineId: 'RING',
  lines: LINES_RAW.map((l) => ({
    ...l,
    i18n: NEWYORK_LINE_I18N[l.id],
    segments: l.segments?.map((s) => ({ ...s, i18n: NEWYORK_SEGMENT_I18N[s.id] })),
  })),
  stations: buildNewYorkStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: NEWYORK_ZONE_I18N[z.id] })),
  // HQ scan (all 21 ordinary ring streets, then sets A–D at 75% rents, docs/qa): six stations spread
  // round the G and A/C segments whose win rates stay closest to 25% across Classic, Speed and Hyper.
  // The 7 segment has none: 5 Av (fifth_av, 36–43%) runs hot and Vernon–Jackson / Hunters Point cold
  hqCandidates: ['greenpoint_av', 'g_broadway', 'myrtle_willoughby', 'hoyt_schermerhorn', 'high_st', 'ac_23_st'],
  waterways: WATER.map((w) => ({ ...w, i18n: NEWYORK_WATER_I18N[w.id] })),
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  // First UTC day after the v0.10.0 release (pushed 2026-11-30)
  dailySince: '2026-12-01',
  cards: CARDS.map((c) => ({ ...c, i18n: NEWYORK_CARD_I18N[c.id] })),
};
