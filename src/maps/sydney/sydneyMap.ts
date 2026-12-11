import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  SYDNEY_BGM_ACT_STYLES,
  SYDNEY_CARD_I18N,
  SYDNEY_LINE_I18N,
  SYDNEY_MAP_I18N,
  SYDNEY_OPERATOR_NAMES,
  SYDNEY_SEGMENT_I18N,
  SYDNEY_STATION_I18N,
  SYDNEY_WATER_I18N,
  SYDNEY_ZONE_I18N,
} from './sydneyI18n';

/**
 * Sydney — a ring stitched from four real lines, closed by Metro M1 reaching Bankstown on
 * 2026-10-30: M1 Bankstown → Sydenham → Central → under the harbour → Chatswood → Epping, T9
 * Northern Epping → Strathfield, T3 Liverpool Strathfield → Lidcombe and T6 Lidcombe & Bankstown
 * Lidcombe → Bankstown (the T6 shuttle kept running after the metro opened). The ring is one loop
 * for the engine and is drawn per segment in each line's colour (`segments`).
 *
 * Inside the ring: T2 Inner West Strathfield → Central, the L1 Dulwich Hill light rail Central →
 * Pyrmont → Glebe → Leichhardt → Dulwich Hill, T1 North Shore Chatswood → over the Harbour Bridge →
 * Wynyard, and the F3 Parramatta River ferry Barangaroo → Cockatoo Island → Meadowbank. Wynyard is a
 * walk through Wynyard Walk from Barangaroo; T1 ends on that cell. The F3 wharves at Barangaroo and
 * Meadowbank join their stations' cells. Cut: City Circle, T4, T8, the L2 / L3 arms, F4, and the
 * outer tails of every line. Erskineville and St Peters (moved to T4 on 2026-11-15) are not on the
 * board.
 *
 * Coordinates: OpenStreetMap (ODbL) station and wharf positions, 2026-12-02; the L1 Fish Market
 * stop is Bank Street since 2026. Line colours: Transport for NSW line colour list.
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Ring — Metro M1
  bankstown: { name: '뱅크스타운', fullName: '뱅크스타운', lat: -33.917728, lng: 151.03513 },
  punchbowl: { name: '펀치볼', fullName: '펀치볼', lat: -33.925413, lng: 151.055761 },
  lakemba: { name: '라켐바', fullName: '라켐바', lat: -33.920118, lng: 151.075865 },
  campsie: { name: '캠시', fullName: '캠시', lat: -33.910571, lng: 151.102651 },
  canterbury: { name: '캔터베리', fullName: '캔터베리', lat: -33.911988, lng: 151.118688 },
  dulwich_hill: { name: '덜위치 힐', fullName: '덜위치 힐', lat: -33.910658, lng: 151.140482 },
  marrickville: { name: '매릭빌', fullName: '매릭빌', lat: -33.913964, lng: 151.153618 },
  sydenham: { name: '시드넘', fullName: '시드넘', lat: -33.914743, lng: 151.166107 },
  waterloo: { name: '워털루', fullName: '워털루', lat: -33.897714, lng: 151.200324 },
  central: { name: '센트럴', fullName: '센트럴역', lat: -33.883881, lng: 151.205971 },
  gadigal: { name: '가디갈', fullName: '가디갈', lat: -33.873845, lng: 151.20863 },
  martin_place: { name: '마틴 플레이스', fullName: '마틴 플레이스', lat: -33.867278, lng: 151.211212 },
  barangaroo: { name: '바랑가루', fullName: '바랑가루 · 윈야드', lat: -33.859676, lng: 151.202543 },
  victoria_cross: { name: '빅토리아 크로스', fullName: '빅토리아 크로스', lat: -33.836203, lng: 151.20776 },
  crows_nest: { name: '크로우즈 네스트', fullName: '크로우즈 네스트', lat: -33.825738, lng: 151.199254 },
  chatswood: { name: '채스우드', fullName: '채스우드', lat: -33.797481, lng: 151.180939 },
  north_ryde: { name: '노스 라이드', fullName: '노스 라이드', lat: -33.794418, lng: 151.138074 },
  macquarie_uni: { name: '매쿼리 대학교', fullName: '매쿼리 대학교', lat: -33.777414, lng: 151.118198 },
  epping: { name: '에핑', fullName: '에핑', lat: -33.772863, lng: 151.08209 },
  // Ring — T9 Northern
  eastwood: { name: '이스트우드', fullName: '이스트우드', lat: -33.790128, lng: 151.082256 },
  west_ryde: { name: '웨스트 라이드', fullName: '웨스트 라이드', lat: -33.807037, lng: 151.09029 },
  meadowbank: { name: '메도뱅크', fullName: '메도뱅크', lat: -33.815914, lng: 151.0901 },
  rhodes: { name: '로즈', fullName: '로즈', lat: -33.830401, lng: 151.087061 },
  north_strathfield: { name: '노스 스트래스필드', fullName: '노스 스트래스필드', lat: -33.859024, lng: 151.088133 },
  strathfield: { name: '스트래스필드', fullName: '스트래스필드', lat: -33.871703, lng: 151.094233 },
  // Ring — T3 Liverpool and T6 Lidcombe & Bankstown
  flemington: { name: '플레밍턴', fullName: '플레밍턴', lat: -33.864877, lng: 151.069948 },
  lidcombe: { name: '리드컴', fullName: '리드컴', lat: -33.863815, lng: 151.045243 },
  regents_park: { name: '리전츠 파크', fullName: '리전츠 파크', lat: -33.882839, lng: 151.024278 },
  yagoona: { name: '야구나', fullName: '야구나', lat: -33.906749, lng: 151.024307 },
  // T2 Inner West
  burwood: { name: '버우드', fullName: '버우드', lat: -33.877144, lng: 151.104038 },
  ashfield: { name: '애시필드', fullName: '애시필드', lat: -33.887658, lng: 151.125818 },
  lewisham: { name: '루이셤', fullName: '루이셤', lat: -33.893369, lng: 151.147627 },
  newtown: { name: '뉴타운', fullName: '뉴타운', lat: -33.897918, lng: 151.179613 },
  redfern: { name: '레드펀', fullName: '레드펀', lat: -33.89229, lng: 151.198334 },
  // L1 Dulwich Hill light rail
  paddys_markets: { name: '패디스 마켓', fullName: '패디스 마켓', lat: -33.879318, lng: 151.202716 },
  the_star: { name: '더 스타', fullName: '더 스타', lat: -33.867661, lng: 151.195292 },
  glebe: { name: '글리브', fullName: '글리브', lat: -33.877208, lng: 151.187417 },
  rozelle_bay: { name: '로젤 베이', fullName: '로젤 베이', lat: -33.871865, lng: 151.17272 },
  leichhardt_north: { name: '라이카트 노스', fullName: '라이카트 노스', lat: -33.874985, lng: 151.154143 },
  marion: { name: '매리언', fullName: '매리언', lat: -33.883974, lng: 151.145122 },
  arlington: { name: '알링턴', fullName: '알링턴', lat: -33.901888, lng: 151.138103 },
  // T1 North Shore
  st_leonards: { name: '세인트 레너즈', fullName: '세인트 레너즈', lat: -33.822438, lng: 151.194193 },
  north_sydney: { name: '노스 시드니', fullName: '노스 시드니', lat: -33.841215, lng: 151.207464 },
  milsons_point: { name: '밀슨스 포인트', fullName: '밀슨스 포인트', lat: -33.845863, lng: 151.211791 },
  // F3 Parramatta River ferry (wharves)
  cockatoo_island: { name: '코카투 섬', fullName: '코카투 섬', lat: -33.8476, lng: 151.1722 },
  huntleys_point: { name: '헌틀리스 포인트', fullName: '헌틀리스 포인트', lat: -33.842211, lng: 151.141965 },
  abbotsford: { name: '애버츠퍼드', fullName: '애버츠퍼드', lat: -33.843624, lng: 151.12825 },
  kissing_point: { name: '키싱 포인트', fullName: '키싱 포인트', lat: -33.831808, lng: 151.101967 },
};

const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  // Ring
  wiley_park: { name: '와일리 파크', lat: -33.922955, lng: 151.067336 },
  belmore: { name: '벨모어', lat: -33.917196, lng: 151.08871 },
  hurlstone_park: { name: '헐스톤 파크', lat: -33.910592, lng: 151.131793 },
  macquarie_park: { name: '매쿼리 파크', lat: -33.785128, lng: 151.128285 },
  denistone: { name: '데니스턴', lat: -33.799849, lng: 151.087358 },
  concord_west: { name: '콩코드 웨스트', lat: -33.848403, lng: 151.085611 },
  homebush: { name: '홈부시', lat: -33.866812, lng: 151.086461 },
  berala: { name: '베랄라', lat: -33.871915, lng: 151.032294 },
  birrong: { name: '비롱', lat: -33.893315, lng: 151.02403 },
  // T2
  croydon: { name: '크로이던', lat: -33.88323, lng: 151.115596 },
  summer_hill: { name: '서머 힐', lat: -33.890459, lng: 151.138723 },
  petersham: { name: '피터셤', lat: -33.893911, lng: 151.155373 },
  stanmore: { name: '스탠모어', lat: -33.894513, lng: 151.163907 },
  macdonaldtown: { name: '맥도널드타운', lat: -33.896905, lng: 151.185892 },
  // L1
  capitol_square: { name: '캐피톨 스퀘어', lat: -33.879804, lng: 151.205671 },
  exhibition_centre: { name: '엑시비션 센터', lat: -33.877248, lng: 151.199653 },
  convention: { name: '컨벤션', lat: -33.872577, lng: 151.19807 },
  pyrmont_bay: { name: '피어몬트 베이', lat: -33.869426, lng: 151.197578 },
  john_street: { name: '존 스트리트 스퀘어', lat: -33.86743, lng: 151.192036 },
  bank_street: { name: '뱅크 스트리트', lat: -33.870937, lng: 151.192438 },
  wentworth_park: { name: '웬트워스 파크', lat: -33.874391, lng: 151.194041 },
  jubilee_park: { name: '주빌리 파크', lat: -33.875429, lng: 151.178722 },
  lilyfield: { name: '릴리필드', lat: -33.874167, lng: 151.165069 },
  hawthorne: { name: '호손', lat: -33.879569, lng: 151.147226 },
  taverners_hill: { name: '태버너스 힐', lat: -33.889165, lng: 151.145262 },
  lewisham_west: { name: '루이셤 웨스트', lat: -33.893838, lng: 151.143409 },
  waratah_mills: { name: '와라타 밀스', lat: -33.898794, lng: 151.140146 },
  dulwich_grove: { name: '덜위치 그로브', lat: -33.905032, lng: 151.139045 },
  // T1
  artarmon: { name: '아타몬', lat: -33.808856, lng: 151.185143 },
  wollstonecraft: { name: '울스턴크래프트', lat: -33.831713, lng: 151.191728 },
  waverton: { name: '웨이버턴', lat: -33.838092, lng: 151.197647 },
  // F3
  drummoyne: { name: '드러모인', lat: -33.845421, lng: 151.157204 },
  chiswick: { name: '치즈윅', lat: -33.845402, lng: 151.141852 },
  cabarita: { name: '카버리타', lat: -33.840666, lng: 151.116901 },
};

const RING_STATIONS = [
  // Metro M1
  'bankstown', 'punchbowl', 'wiley_park', 'lakemba', 'belmore', 'campsie', 'canterbury', 'hurlstone_park',
  'dulwich_hill', 'marrickville', 'sydenham', 'waterloo', 'central', 'gadigal', 'martin_place', 'barangaroo',
  'victoria_cross', 'crows_nest', 'chatswood', 'north_ryde', 'macquarie_park', 'macquarie_uni', 'epping',
  // T9 Northern
  'eastwood', 'denistone', 'west_ryde', 'meadowbank', 'rhodes', 'concord_west', 'north_strathfield', 'strathfield',
  // T3 Liverpool
  'homebush', 'flemington', 'lidcombe',
  // T6 Lidcombe & Bankstown
  'berala', 'regents_park', 'birrong', 'yagoona',
];

// Transport for NSW line colours
const M1_COLOR = '#168388';
const T1_COLOR = '#F99D1C';
const T2_COLOR = '#0098CD';
const T3_COLOR = '#F37021';
// T6's official brown (#7C3E21) sinks into the dark board; a lighter brown of the same hue stands in
const T6_COLOR = '#A65A32';
const T9_COLOR = '#D11F2F';
const L1_COLOR = '#BE1622';
const F3_COLOR = '#648C3C';

const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'RING',
    name: 'M1·T9·T3·T6 링',
    color: M1_COLOR,
    isLoop: true,
    stations: RING_STATIONS,
    segments: [
      { id: 'm1', from: 'bankstown', name: '메트로 M1', color: M1_COLOR },
      { id: 't9', from: 'epping', name: 'T9 노던선', color: T9_COLOR },
      { id: 't3', from: 'strathfield', name: 'T3 리버풀선', color: T3_COLOR },
      { id: 't6', from: 'lidcombe', name: 'T6 뱅크스타운선', color: T6_COLOR },
    ],
  },
  {
    id: 'T2',
    name: 'T2 이너 웨스트선',
    color: T2_COLOR,
    isLoop: false,
    stations: [
      'strathfield', 'burwood', 'croydon', 'ashfield', 'summer_hill', 'lewisham', 'petersham', 'stanmore', 'newtown',
      'macdonaldtown', 'redfern', 'central',
    ],
  },
  {
    id: 'L1',
    name: 'L1 경전철',
    color: L1_COLOR,
    isLoop: false,
    mode: 'lrt',
    stations: [
      'central', 'capitol_square', 'paddys_markets', 'exhibition_centre', 'convention', 'pyrmont_bay', 'the_star',
      'john_street', 'bank_street', 'wentworth_park', 'glebe', 'jubilee_park', 'rozelle_bay', 'lilyfield',
      'leichhardt_north', 'hawthorne', 'marion', 'taverners_hill', 'lewisham_west', 'waratah_mills', 'arlington',
      'dulwich_grove', 'dulwich_hill',
    ],
  },
  {
    id: 'T1',
    name: 'T1 노스 쇼어선',
    color: T1_COLOR,
    isLoop: false,
    stations: ['chatswood', 'artarmon', 'st_leonards', 'wollstonecraft', 'waverton', 'north_sydney', 'milsons_point', 'barangaroo'],
  },
  {
    id: 'F3',
    name: 'F3 파라마타 강 페리',
    color: F3_COLOR,
    isLoop: false,
    mode: 'ferry',
    stations: [
      'barangaroo', 'cockatoo_island', 'drummoyne', 'huntleys_point', 'chiswick', 'abbotsford', 'cabarita',
      'kissing_point', 'meadowbank',
    ],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '리드컴', color: '#8B5A2B', stations: ['yagoona', 'regents_park', 'lidcombe'] },
  { id: 'B', name: '캔터베리-뱅크스타운', color: '#5BA4CF', stations: ['punchbowl', 'lakemba', 'campsie'] },
  { id: 'C', name: '쿡스 강', color: '#E06D94', stations: ['canterbury', 'dulwich_hill', 'marrickville'] },
  { id: 'D', name: '콩코드', color: '#F08C2E', stations: ['flemington', 'north_strathfield', 'rhodes'] },
  { id: 'E', name: '라이드', color: '#D94343', stations: ['meadowbank', 'west_ryde', 'eastwood'] },
  { id: 'F', name: '매쿼리 파크', color: '#E8C53A', stations: ['epping', 'macquarie_uni', 'north_ryde'] },
  { id: 'G', name: '이너 웨스트', color: '#3FA36C', stations: ['burwood', 'ashfield', 'lewisham'] },
  { id: 'H', name: '사우스 시드니', color: '#8E5AD1', stations: ['sydenham', 'newtown', 'redfern', 'waterloo'] },
  { id: 'I', name: '라이카트', color: '#2F8F9D', stations: ['marion', 'arlington', 'leichhardt_north'] },
  { id: 'J', name: '파라마타 강', color: '#4A7BD0', stations: ['kissing_point', 'abbotsford', 'huntleys_point'] },
  { id: 'K', name: '노스 시드니', color: '#C2577A', stations: ['st_leonards', 'crows_nest', 'victoria_cross', 'north_sydney'] },
  { id: 'L', name: '시티', color: '#3949AB', stations: ['gadigal', 'martin_place', 'barangaroo'] },
  { id: 'M', name: '피어몬트·글리브', color: '#1E2A78', stations: ['rozelle_bay', 'glebe', 'paddys_markets', 'the_star'] },
];

// Paris's thirteen-zone ladder (levels 2–3 at 80%), with a fourth station in zones H, K and M.
// Provisional order: the ring's west and south are cheap, the quiet crossing lines (L1, F3) dear.
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  yagoona: { kind: 'street', groupId: 'A', price: 60, rent: [2, 8, 22, 64, 145, 205], houseCost: 50 },
  regents_park: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 26, 76, 160, 225], houseCost: 50 },
  lidcombe: { kind: 'street', groupId: 'A', price: 70, rent: [3, 12, 30, 88, 185, 260], houseCost: 50 },
  // Zone B
  punchbowl: { kind: 'street', groupId: 'B', price: 85, rent: [4, 15, 34, 104, 200, 280], houseCost: 50 },
  lakemba: { kind: 'street', groupId: 'B', price: 90, rent: [4, 16, 37, 112, 215, 295], houseCost: 50 },
  campsie: { kind: 'street', groupId: 'B', price: 100, rent: [5, 18, 42, 124, 230, 315], houseCost: 50 },
  // Zone C
  canterbury: { kind: 'street', groupId: 'C', price: 110, rent: [6, 24, 54, 164, 305, 415], houseCost: 50 },
  dulwich_hill: { kind: 'street', groupId: 'C', price: 120, rent: [7, 28, 61, 180, 335, 440], houseCost: 50 },
  marrickville: { kind: 'street', groupId: 'C', price: 130, rent: [8, 32, 77, 228, 405, 505], houseCost: 50 },
  // Zone D
  flemington: { kind: 'street', groupId: 'D', price: 130, rent: [10, 48, 115, 344, 605, 735], houseCost: 100 },
  north_strathfield: { kind: 'street', groupId: 'D', price: 140, rent: [11, 52, 125, 372, 645, 780], houseCost: 100 },
  rhodes: { kind: 'street', groupId: 'D', price: 140, rent: [11, 52, 125, 372, 645, 780], houseCost: 100 },
  // Zone E
  meadowbank: { kind: 'street', groupId: 'E', price: 150, rent: [12, 54, 124, 364, 630, 775], houseCost: 100 },
  west_ryde: { kind: 'street', groupId: 'E', price: 160, rent: [13, 58, 138, 384, 670, 860], houseCost: 100 },
  eastwood: { kind: 'street', groupId: 'E', price: 170, rent: [14, 64, 147, 404, 700, 890], houseCost: 100 },
  // Zone F
  epping: { kind: 'street', groupId: 'F', price: 180, rent: [16, 72, 166, 456, 780, 985], houseCost: 100 },
  macquarie_uni: { kind: 'street', groupId: 'F', price: 180, rent: [16, 72, 166, 456, 780, 985], houseCost: 100 },
  north_ryde: { kind: 'street', groupId: 'F', price: 190, rent: [18, 80, 172, 472, 795, 1005], houseCost: 100 },
  // Zone G
  burwood: { kind: 'street', groupId: 'G', price: 200, rent: [20, 96, 212, 576, 960, 1200], houseCost: 150 },
  ashfield: { kind: 'street', groupId: 'G', price: 210, rent: [22, 104, 228, 616, 1025, 1280], houseCost: 150 },
  lewisham: { kind: 'street', groupId: 'G', price: 220, rent: [24, 112, 244, 664, 1080, 1320], houseCost: 150 },
  // Zone H (four stations)
  sydenham: { kind: 'street', groupId: 'H', price: 210, rent: [20, 96, 214, 584, 970, 1220], houseCost: 150 },
  newtown: { kind: 'street', groupId: 'H', price: 220, rent: [22, 104, 232, 628, 1040, 1290], houseCost: 150 },
  redfern: { kind: 'street', groupId: 'H', price: 230, rent: [24, 112, 248, 676, 1095, 1330], houseCost: 150 },
  waterloo: { kind: 'street', groupId: 'H', price: 240, rent: [26, 120, 268, 724, 1135, 1360], houseCost: 150 },
  // Zone I
  marion: { kind: 'street', groupId: 'I', price: 250, rent: [28, 136, 316, 788, 1210, 1430], houseCost: 150 },
  arlington: { kind: 'street', groupId: 'I', price: 260, rent: [30, 140, 336, 820, 1250, 1470], houseCost: 150 },
  leichhardt_north: { kind: 'street', groupId: 'I', price: 260, rent: [30, 140, 340, 828, 1260, 1485], houseCost: 150 },
  // Zone J
  kissing_point: { kind: 'street', groupId: 'J', price: 280, rent: [32, 152, 358, 864, 1320, 1560], houseCost: 200 },
  abbotsford: { kind: 'street', groupId: 'J', price: 290, rent: [34, 160, 378, 896, 1360, 1600], houseCost: 200 },
  huntleys_point: { kind: 'street', groupId: 'J', price: 300, rent: [36, 168, 400, 920, 1405, 1630], houseCost: 200 },
  // Zone K (four stations)
  st_leonards: { kind: 'street', groupId: 'K', price: 300, rent: [36, 172, 412, 936, 1420, 1660], houseCost: 200 },
  crows_nest: { kind: 'street', groupId: 'K', price: 310, rent: [38, 182, 436, 980, 1475, 1725], houseCost: 200 },
  victoria_cross: { kind: 'street', groupId: 'K', price: 320, rent: [40, 190, 452, 1012, 1520, 1775], houseCost: 200 },
  north_sydney: { kind: 'street', groupId: 'K', price: 330, rent: [42, 200, 472, 1048, 1570, 1825], houseCost: 200 },
  // Zone L
  gadigal: { kind: 'street', groupId: 'L', price: 340, rent: [44, 210, 488, 1080, 1610, 1870], houseCost: 200 },
  martin_place: { kind: 'street', groupId: 'L', price: 350, rent: [46, 216, 504, 1108, 1650, 1915], houseCost: 200 },
  barangaroo: { kind: 'street', groupId: 'L', price: 360, rent: [48, 222, 520, 1136, 1690, 1960], houseCost: 200 },
  // Zone M (four stations)
  rozelle_bay: { kind: 'street', groupId: 'M', price: 370, rent: [52, 236, 552, 1252, 1875, 2190], houseCost: 200 },
  glebe: { kind: 'street', groupId: 'M', price: 380, rent: [56, 244, 576, 1320, 1990, 2330], houseCost: 200 },
  paddys_markets: { kind: 'street', groupId: 'M', price: 380, rent: [56, 244, 576, 1320, 1990, 2330], houseCost: 200 },
  the_star: { kind: 'street', groupId: 'M', price: 400, rent: [64, 256, 612, 1432, 2175, 2560], houseCost: 200 },

  // 4 Transfer Hubs
  central: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // M1, T2, L1 and the country trains
  strathfield: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // T9 / T3 ring joint and T2
  chatswood: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // M1 and T1 North Shore
  bankstown: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // M1 / T6 ring joint (2026-10-30)

  // 2 Landmarks
  milsons_point: { kind: 'landmark', price: 150, rent: [4, 10] }, // the Harbour Bridge's north end, Luna Park
  cockatoo_island: { kind: 'landmark', price: 150, rent: [4, 10] }, // the convict-era island (UNESCO)
};

const CARDS: CardSpec[] = [
  { id: 'syd-news-1', deck: 'news', title: '새해 전야 불꽃놀이 밤샘 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'syd-news-2', deck: 'news', title: '하버 빛 축제 개막', text: '밀슨스 포인트로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'milsons_point' } },
  { id: 'syd-news-3', deck: 'news', title: '뉴타운 거리 축제', text: '뉴타운으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'newtown' } },
  { id: 'syd-news-4', deck: 'news', title: '남풍 돌풍 경보로 버스 운행 중단', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'syd-news-5', deck: 'news', title: '여름 폭우로 쿡스 강 범람', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'syd-news-6', deck: 'news', title: '하버 크루즈 시즌 개막', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'syd-news-7', deck: 'news', title: '여름 축제 광고 계약', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'syd-news-8', deck: 'news', title: '승강장 틈새 안전 캠페인 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'syd-news-9', deck: 'news', title: '시티투서프 달리기 도로 통제로 우회', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'syd-news-10', deck: 'news', title: '산불 연기로 신호 장애', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'syd-news-11', deck: 'news', title: '폭염으로 휜 선로 정비', text: '시설 1단계마다 25, 복합역사마다 100을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'syd-news-12', deck: 'news', title: '멜버른행 야간 열차 증편', text: '센트럴로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'central' } },
  { id: 'syd-news-13', deck: 'news', title: '코카투 섬 비엔날레 개막', text: '코카투 섬으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'cockatoo_island' } },
  { id: 'syd-news-14', deck: 'news', title: '서부 신공항 연계 교통 기금', text: '150단위를 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'syd-news-15', deck: 'news', title: '아시아태평양 도시교통 협의회 의장 선출', text: '다른 운영사에 50씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'syd-news-16', deck: 'news', title: '무임승차 과태료', text: '15단위를 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'syd-notice-1', deck: 'notice', title: '통합 교통카드 정산', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'syd-notice-2', deck: 'notice', title: '교통카드 운임 환급', text: '200단위를 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'syd-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'syd-notice-4', deck: 'notice', title: '역사 상업 임대권 매각', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'syd-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'syd-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'syd-notice-7', deck: 'notice', title: '크루즈선 관광 수익 배분', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'syd-notice-8', deck: 'notice', title: '차량기지 태양광 전력 절감', text: '20단위를 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'syd-notice-9', deck: 'notice', title: '1855년 9월 26일 첫 철도 개통 기념일', text: '다른 운영사들에게서 10씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'syd-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'syd-notice-11', deck: 'notice', title: '사암 역사 외관 복원 분담금', text: '100단위를 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'syd-notice-12', deck: 'notice', title: '무인 운전 시스템 교육', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'syd-notice-13', deck: 'notice', title: '심야 운행 자문료', text: '25단위를 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'syd-notice-14', deck: 'notice', title: '하버브리지 선로 도장 정비', text: '시설 1단계마다 40, 복합역사마다 115를 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'syd-notice-15', deck: 'notice', title: '역사 디자인상 2위', text: '10단위를 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'syd-notice-16', deck: 'notice', title: '교통 기금 반환', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
];

/**
 * Projection: equirectangular at 2.3 world units per km around the ring's middle, with a gentle lens
 * (×1.3 at Town Hall, fading out over ~2.5 km) that gives the dense CBD and the L1 run through
 * Pyrmont room for their stops. The lens is monotonic, so no station changes side of another.
 */
const CENTER_LAT = -33.849;
const CENTER_LNG = 151.12;
const LENS_LAT = -33.873;
const LENS_LNG = 151.205;
const LENS_GAIN = 1.3;
const LENS_RADIUS_KM = 2.5;
const UNITS_PER_KM = 2.3;
const KM_PER_DEG_LAT = 110.95;
const KM_PER_DEG_LNG = 111.32 * Math.cos((CENTER_LAT * Math.PI) / 180);

function projectGeo(lat: number, lng: number): [number, number] {
  let ex = (lng - LENS_LNG) * KM_PER_DEG_LNG;
  let ez = -(lat - LENS_LAT) * KM_PER_DEG_LAT;
  const g = 1 + (LENS_GAIN - 1) * Math.exp(-((Math.hypot(ex, ez) / LENS_RADIUS_KM) ** 2));
  ex = ex * g + (LENS_LNG - CENTER_LNG) * KM_PER_DEG_LNG;
  ez = ez * g - (LENS_LAT - CENTER_LAT) * KM_PER_DEG_LAT;
  return [ex * UNITS_PER_KM, ez * UNITS_PER_KM];
}

/**
 * Port Jackson — the harbour, the Parramatta and Lane Cove rivers, Darling Harbour, Rozelle and
 * Blackwattle Bays, Iron Cove and Homebush Bay — from the OpenStreetMap multipolygon "Port Jackson"
 * (relation 15522136, © OpenStreetMap contributors, ODbL), clipped to the board and simplified
 * (Douglas–Peucker 0.0006°). Middle Harbour is a separate body. Islands are its inner rings.
 */
const PORT_JACKSON_GEO: [number, number][] = [
  [-33.8643, 151.24999], [-33.86772, 151.24847], [-33.86827, 151.24974], [-33.86996, 151.24993],
  [-33.87218, 151.24603], [-33.87345, 151.24607], [-33.8738, 151.24304], [-33.87259, 151.24099],
  [-33.86859, 151.2419], [-33.86644, 151.24016], [-33.86791, 151.23501], [-33.8732, 151.23468],
  [-33.87476, 151.23186], [-33.873, 151.23001], [-33.87128, 151.23176], [-33.86849, 151.22745],
  [-33.8668, 151.22879], [-33.8611, 151.22885], [-33.85931, 151.23088], [-33.85833, 151.22995],
  [-33.85783, 151.22834], [-33.86091, 151.22685], [-33.86319, 151.22759], [-33.86341, 151.22624],
  [-33.86202, 151.22545], [-33.86643, 151.22341], [-33.8689, 151.2217], [-33.86911, 151.22058],
  [-33.86595, 151.22242], [-33.8656, 151.22177], [-33.86874, 151.21988], [-33.86605, 151.21988],
  [-33.86242, 151.22293], [-33.85928, 151.22277], [-33.85932, 151.22164], [-33.86293, 151.21975],
  [-33.86321, 151.21793], [-33.8622, 151.21696], [-33.85993, 151.21718], [-33.85825, 151.2156],
  [-33.85658, 151.21595], [-33.85617, 151.21462], [-33.86101, 151.21252], [-33.86102, 151.2097],
  [-33.85687, 151.21057], [-33.85609, 151.20918], [-33.85549, 151.21063], [-33.85355, 151.20804],
  [-33.85533, 151.20735], [-33.85386, 151.20622], [-33.8558, 151.20634], [-33.85427, 151.20517],
  [-33.85601, 151.20591], [-33.8565, 151.20529], [-33.85464, 151.20452], [-33.8566, 151.20494],
  [-33.85515, 151.20355], [-33.85659, 151.20351], [-33.85525, 151.20265], [-33.8559, 151.20024],
  [-33.85852, 151.20026], [-33.85895, 151.20202], [-33.86006, 151.20035], [-33.86987, 151.20119],
  [-33.87046, 151.20238], [-33.87316, 151.20155], [-33.87341, 151.20032], [-33.87221, 151.19945],
  [-33.86847, 151.1992], [-33.86805, 151.1982], [-33.8656, 151.19897], [-33.86531, 151.19785],
  [-33.86779, 151.19718], [-33.86749, 151.19612], [-33.86389, 151.19752], [-33.86345, 151.19665],
  [-33.86542, 151.19444], [-33.86261, 151.19613], [-33.8625, 151.19521], [-33.86439, 151.19361],
  [-33.86237, 151.19407], [-33.8639, 151.19081], [-33.86539, 151.19163], [-33.86543, 151.19],
  [-33.86851, 151.18727], [-33.86846, 151.1862], [-33.87379, 151.19229], [-33.87382, 151.18994],
  [-33.87575, 151.18918], [-33.87343, 151.1883], [-33.873, 151.1861], [-33.87093, 151.1848],
  [-33.8723, 151.18297], [-33.87124, 151.18049], [-33.87279, 151.17721], [-33.87244, 151.17529],
  [-33.87123, 151.1735], [-33.86867, 151.18502], [-33.86368, 151.18751], [-33.86668, 151.17947],
  [-33.86374, 151.18176], [-33.86134, 151.18685], [-33.8606, 151.1924], [-33.86018, 151.19029],
  [-33.85872, 151.19077], [-33.85972, 151.19206], [-33.85976, 151.1965], [-33.85647, 151.19556],
  [-33.85427, 151.19356], [-33.85679, 151.18893], [-33.85369, 151.18457], [-33.85287, 151.18551],
  [-33.85328, 151.18826], [-33.85177, 151.19054], [-33.85181, 151.18795], [-33.84942, 151.18258],
  [-33.84831, 151.18244], [-33.84698, 151.18687], [-33.84599, 151.18537], [-33.84729, 151.18368],
  [-33.84776, 151.18078], [-33.85164, 151.17766], [-33.85297, 151.17508], [-33.85365, 151.17266],
  [-33.85279, 151.17138], [-33.85485, 151.1711], [-33.85507, 151.16865], [-33.85806, 151.16916],
  [-33.86014, 151.16358], [-33.86241, 151.16223], [-33.86212, 151.1596], [-33.86457, 151.15845],
  [-33.86624, 151.15322], [-33.8722, 151.15096], [-33.86986, 151.14823], [-33.87048, 151.14205],
  [-33.86967, 151.14109], [-33.86851, 151.14147], [-33.86577, 151.14972], [-33.86483, 151.14535],
  [-33.86334, 151.14452], [-33.86258, 151.14516], [-33.86215, 151.14949], [-33.85898, 151.15356],
  [-33.8594, 151.15662], [-33.8574, 151.157], [-33.85827, 151.16087], [-33.85533, 151.16475],
  [-33.84755, 151.15673], [-33.84568, 151.15706], [-33.84495, 151.15325], [-33.84206, 151.15401],
  [-33.8445, 151.14641], [-33.84353, 151.14443], [-33.84483, 151.14434], [-33.84587, 151.14576],
  [-33.84691, 151.14953], [-33.8502, 151.14775], [-33.85336, 151.1422], [-33.85209, 151.1404],
  [-33.84873, 151.14386], [-33.84588, 151.14227], [-33.84691, 151.13823], [-33.84929, 151.13607],
  [-33.8495, 151.1332], [-33.84885, 151.1321], [-33.84672, 151.13209], [-33.84508, 151.13019],
  [-33.84374, 151.13008], [-33.84397, 151.12737], [-33.84544, 151.1268], [-33.84709, 151.1232],
  [-33.84898, 151.12218], [-33.85067, 151.12575], [-33.85423, 151.12582], [-33.85615, 151.12734],
  [-33.86085, 151.12855], [-33.86476, 151.11904], [-33.86088, 151.11588], [-33.85927, 151.12073],
  [-33.85747, 151.12176], [-33.85665, 151.12078], [-33.85711, 151.11703], [-33.85404, 151.11382],
  [-33.85316, 151.11477], [-33.85297, 151.11968], [-33.85095, 151.11882], [-33.85111, 151.11608],
  [-33.84945, 151.1151], [-33.84717, 151.11807], [-33.84168, 151.1208], [-33.84149, 151.11633],
  [-33.84322, 151.11559], [-33.84358, 151.11444], [-33.83779, 151.11176], [-33.83869, 151.10959],
  [-33.83839, 151.10735], [-33.83445, 151.10421], [-33.83951, 151.10495], [-33.84172, 151.10425],
  [-33.84406, 151.10251], [-33.84413, 151.09965], [-33.8425, 151.09942], [-33.83816, 151.10243],
  [-33.83795, 151.09889], [-33.83926, 151.09467], [-33.83766, 151.09515], [-33.83603, 151.0991],
  [-33.83163, 151.09882], [-33.83043, 151.09678], [-33.83398, 151.09417], [-33.83449, 151.09275],
  [-33.83285, 151.09006], [-33.83158, 151.09049], [-33.83158, 151.0894], [-33.8295, 151.09022],
  [-33.82843, 151.09317], [-33.82731, 151.09301], [-33.82566, 151.09441], [-33.82365, 151.09245],
  [-33.82305, 151.08717], [-33.82729, 151.08354], [-33.83436, 151.08297], [-33.83461, 151.08363],
  [-33.83609, 151.08254], [-33.83944, 151.08237], [-33.84117, 151.08172], [-33.84135, 151.08135],
  [-33.84001, 151.08128], [-33.83971, 151.08209], [-33.83954, 151.08063], [-33.84103, 151.08051],
  [-33.83535, 151.08024], [-33.83453, 151.07839], [-33.83501, 151.07684], [-33.83377, 151.07707],
  [-33.83269, 151.07526], [-33.82221, 151.08411], [-33.82229, 151.07823], [-33.82022, 151.07444],
  [-33.8248, 151.06522], [-33.82474, 151.04921], [-33.82969, 151.04602], [-33.82985, 151.04272],
  [-33.83193, 151.03922], [-33.83224, 151.03811], [-33.83167, 151.03575], [-33.83519, 151.03034],
  [-33.83144, 151.03564], [-33.83201, 151.03837], [-33.82963, 151.04253], [-33.82921, 151.04594],
  [-33.82468, 151.04849], [-33.81913, 151.04459], [-33.81811, 151.04046], [-33.81962, 151.03629],
  [-33.81783, 151.02737], [-33.81687, 151.026], [-33.81509, 151.02586], [-33.81441, 151.02307],
  [-33.8162, 151.01769], [-33.81602, 151.01388], [-33.81077, 151.0044], [-33.8115, 151.00118],
  [-33.81099, 150.99719], [-33.80949, 150.99585], [-33.80862, 150.9959], [-33.80627, 150.99895],
  [-33.80441, 150.99927], [-33.80266, 150.9966], [-33.80025, 150.99568], [-33.79866, 150.99669],
  [-33.80136, 150.99624], [-33.80422, 150.99961], [-33.80654, 150.99908], [-33.80887, 150.99629],
  [-33.81075, 150.99737], [-33.81058, 151.00451], [-33.81577, 151.01459], [-33.81401, 151.02335],
  [-33.81455, 151.02668], [-33.81637, 151.02651], [-33.81741, 151.02744], [-33.81876, 151.03622],
  [-33.81757, 151.04306], [-33.81849, 151.04511], [-33.82345, 151.04978], [-33.82313, 151.06499],
  [-33.82169, 151.06723], [-33.81738, 151.06851], [-33.81644, 151.07038], [-33.81754, 151.07123],
  [-33.81745, 151.07242], [-33.81876, 151.07289], [-33.81917, 151.07402], [-33.81847, 151.07376],
  [-33.81837, 151.07456], [-33.81961, 151.07609], [-33.81857, 151.08346], [-33.82107, 151.08958],
  [-33.81961, 151.09283], [-33.82206, 151.09412], [-33.82464, 151.09987], [-33.82621, 151.09934],
  [-33.82705, 151.10094], [-33.83081, 151.10151], [-33.83021, 151.10354], [-33.83126, 151.10822],
  [-33.83555, 151.10863], [-33.83445, 151.11193], [-33.82995, 151.11075], [-33.82978, 151.11291],
  [-33.83234, 151.11395], [-33.8338, 151.11615], [-33.83514, 151.11483], [-33.83702, 151.11526],
  [-33.83686, 151.1172], [-33.83269, 151.11977], [-33.83515, 151.12123], [-33.83771, 151.11949],
  [-33.83863, 151.12254], [-33.84177, 151.1252], [-33.83857, 151.12629], [-33.84165, 151.12823],
  [-33.84045, 151.13089], [-33.84066, 151.13293], [-33.84484, 151.13384], [-33.84469, 151.13809],
  [-33.84407, 151.13873], [-33.84219, 151.13739], [-33.84149, 151.13963], [-33.84234, 151.14102],
  [-33.84009, 151.14368], [-33.8411, 151.14662], [-33.83939, 151.14878], [-33.83848, 151.14834],
  [-33.83653, 151.14015], [-33.83541, 151.14312], [-33.83686, 151.14473], [-33.83736, 151.14852],
  [-33.83759, 151.1518], [-33.8365, 151.15334], [-33.83829, 151.15363], [-33.83937, 151.15704],
  [-33.84284, 151.15856], [-33.8447, 151.16107], [-33.84458, 151.16199], [-33.84194, 151.16217],
  [-33.84364, 151.16801], [-33.84267, 151.16922], [-33.84303, 151.17423], [-33.84077, 151.17387],
  [-33.84077, 151.17107], [-33.84054, 151.17385], [-33.83849, 151.17381], [-33.83856, 151.17697],
  [-33.8362, 151.18028], [-33.83517, 151.17745], [-33.83931, 151.16966], [-33.83752, 151.16448],
  [-33.83773, 151.16239], [-33.83568, 151.16051], [-33.83407, 151.1618], [-33.83421, 151.15856],
  [-33.83239, 151.15687], [-33.8308, 151.15298], [-33.83186, 151.14892], [-33.82964, 151.14423],
  [-33.82702, 151.14253], [-33.82667, 151.14353], [-33.82526, 151.14355], [-33.82637, 151.14479],
  [-33.82549, 151.14699], [-33.82391, 151.14731], [-33.81997, 151.14686], [-33.8179, 151.14366],
  [-33.81783, 151.14272], [-33.81807, 151.14134], [-33.81801, 151.14099], [-33.81619, 151.14394],
  [-33.81206, 151.14116], [-33.80965, 151.14185], [-33.80774, 151.1411], [-33.80433, 151.14424],
  [-33.80199, 151.14249], [-33.7994, 151.14519], [-33.79867, 151.15244], [-33.80015, 151.15341],
  [-33.79995, 151.15611], [-33.80066, 151.15724], [-33.79902, 151.15882], [-33.79671, 151.15742],
  [-33.79146, 151.15625], [-33.79181, 151.15478], [-33.79064, 151.15237], [-33.79437, 151.1494],
  [-33.79433, 151.14814], [-33.79185, 151.14699], [-33.78818, 151.14683], [-33.78759, 151.14885],
  [-33.78587, 151.1467], [-33.78562, 151.14457], [-33.78346, 151.14435], [-33.7831, 151.14299],
  [-33.78261, 151.14276], [-33.78145, 151.14279], [-33.78131, 151.14262], [-33.78259, 151.14051],
  [-33.78261, 151.13979], [-33.78169, 151.13934], [-33.78022, 151.1392], [-33.77896, 151.1386],
  [-33.77863, 151.13888], [-33.77876, 151.13976], [-33.77661, 151.14007], [-33.77452, 151.1386],
  [-33.77653, 151.14023], [-33.77865, 151.14], [-33.77889, 151.13985], [-33.77907, 151.13873],
  [-33.78035, 151.13943], [-33.78232, 151.13973], [-33.78254, 151.14034], [-33.78148, 151.14158],
  [-33.78123, 151.14299], [-33.7828, 151.14298], [-33.78342, 151.14458], [-33.78555, 151.14513],
  [-33.78571, 151.14676], [-33.78744, 151.14907], [-33.78811, 151.14877], [-33.78849, 151.14729],
  [-33.79382, 151.14829], [-33.79426, 151.14893], [-33.79032, 151.15223], [-33.79135, 151.15464],
  [-33.791, 151.15624], [-33.79889, 151.15922], [-33.80101, 151.1572], [-33.80059, 151.15308],
  [-33.79902, 151.15219], [-33.79998, 151.1456], [-33.8021, 151.14312], [-33.80412, 151.14481],
  [-33.80551, 151.14468], [-33.80842, 151.14202], [-33.81261, 151.14271], [-33.81519, 151.14475],
  [-33.8171, 151.14505], [-33.81916, 151.14884], [-33.82483, 151.1497], [-33.82627, 151.14868],
  [-33.8274, 151.14597], [-33.82887, 151.14581], [-33.82939, 151.1497], [-33.82844, 151.15217],
  [-33.82374, 151.15071], [-33.82191, 151.1514], [-33.82165, 151.15252], [-33.82381, 151.15218],
  [-33.8265, 151.15428], [-33.82902, 151.15448], [-33.83022, 151.15905], [-33.82733, 151.1604],
  [-33.8287, 151.16446], [-33.82994, 151.16387], [-33.83029, 151.16142], [-33.8318, 151.1612],
  [-33.83254, 151.16371], [-33.83419, 151.16471], [-33.8342, 151.16738], [-33.83591, 151.16865],
  [-33.83408, 151.17339], [-33.83319, 151.17364], [-33.83098, 151.17045], [-33.82805, 151.17332],
  [-33.82843, 151.17515], [-33.8325, 151.17863], [-33.83244, 151.18025], [-33.83065, 151.17987],
  [-33.82953, 151.18162], [-33.83336, 151.18188], [-33.83599, 151.18437], [-33.84013, 151.17941],
  [-33.84226, 151.18112], [-33.84132, 151.18307], [-33.8424, 151.18406], [-33.8432, 151.18751],
  [-33.83886, 151.18501], [-33.83353, 151.18897], [-33.8404, 151.18794], [-33.84099, 151.18965],
  [-33.83783, 151.19014], [-33.83903, 151.19209], [-33.83738, 151.19255], [-33.8387, 151.19437],
  [-33.84767, 151.19302], [-33.84721, 151.19828], [-33.84466, 151.19491], [-33.8435, 151.19784],
  [-33.84138, 151.19811], [-33.84115, 151.19898], [-33.84214, 151.20022], [-33.84485, 151.20002],
  [-33.84781, 151.20311], [-33.84941, 151.20277], [-33.85049, 151.20356], [-33.84902, 151.20418],
  [-33.84888, 151.20623], [-33.84556, 151.20627], [-33.84414, 151.20791], [-33.84503, 151.20922],
  [-33.84856, 151.20976], [-33.85083, 151.21232], [-33.84967, 151.21323], [-33.84995, 151.21491],
  [-33.85275, 151.21883], [-33.84777, 151.2202], [-33.8452, 151.21536], [-33.84441, 151.2157],
  [-33.84505, 151.21863], [-33.84108, 151.2152], [-33.84047, 151.21611], [-33.84209, 151.21867],
  [-33.84246, 151.22147], [-33.84617, 151.2231], [-33.84658, 151.22479], [-33.83937, 151.22489],
  [-33.84478, 151.22718], [-33.84873, 151.23294], [-33.84683, 151.23123], [-33.84319, 151.22997],
  [-33.84079, 151.23037], [-33.83845, 151.22917], [-33.83769, 151.23199], [-33.83642, 151.23284],
  [-33.83813, 151.23288], [-33.83962, 151.23138], [-33.84365, 151.2328], [-33.84414, 151.23379],
  [-33.83976, 151.23634], [-33.83989, 151.23747], [-33.8449, 151.23687], [-33.84445, 151.23853],
  [-33.84577, 151.23937], [-33.84561, 151.24161], [-33.84681, 151.24383], [-33.85081, 151.24424],
  [-33.85369, 151.24584], [-33.85175, 151.24793], [-33.84997, 151.24694], [-33.84618, 151.24808],
  [-33.8455, 151.24669], [-33.84297, 151.24627], [-33.84365, 151.25],
];

const MIDDLE_HARBOUR_GEO: [number, number][] = [
  [-33.81548, 151.24992], [-33.81235, 151.24707], [-33.81029, 151.24714], [-33.80789, 151.24867],
  [-33.80333, 151.2459], [-33.8075, 151.2455], [-33.80973, 151.2443], [-33.80985, 151.24298],
  [-33.80812, 151.24117], [-33.80811, 151.23769], [-33.81084, 151.2365], [-33.81146, 151.23497],
  [-33.81539, 151.23929], [-33.81716, 151.23887], [-33.81626, 151.23761], [-33.81579, 151.23409],
  [-33.81679, 151.23332], [-33.81601, 151.2317], [-33.81728, 151.23058], [-33.81732, 151.229],
  [-33.82229, 151.22577], [-33.82138, 151.22401], [-33.81854, 151.22607], [-33.81901, 151.21953],
  [-33.81781, 151.21947], [-33.81638, 151.2244], [-33.81397, 151.22351], [-33.81548, 151.22682],
  [-33.81372, 151.22995], [-33.81364, 151.23221], [-33.81153, 151.23026], [-33.80719, 151.23226],
  [-33.80526, 151.22977], [-33.80498, 151.22525], [-33.80684, 151.22246], [-33.80661, 151.21931],
  [-33.80558, 151.218], [-33.80463, 151.22274], [-33.80284, 151.22162], [-33.80123, 151.22403],
  [-33.80258, 151.22583], [-33.80227, 151.23049], [-33.79861, 151.2306], [-33.79753, 151.22947],
  [-33.79564, 151.23076], [-33.7945, 151.22941], [-33.79653, 151.22728], [-33.79768, 151.22095],
  [-33.79698, 151.22005], [-33.79638, 151.22186], [-33.79417, 151.2228], [-33.79199, 151.21951],
  [-33.79272, 151.21757], [-33.79144, 151.21726], [-33.79043, 151.21968], [-33.79192, 151.22115],
  [-33.79339, 151.2256], [-33.79117, 151.22661], [-33.79158, 151.23113], [-33.79077, 151.23248],
  [-33.78979, 151.23303], [-33.78741, 151.23227], [-33.78638, 151.23042], [-33.78516, 151.23015],
  [-33.7864, 151.22232], [-33.78524, 151.22043], [-33.78553, 151.21771], [-33.78403, 151.213],
  [-33.77861, 151.21136], [-33.77858, 151.20721], [-33.77761, 151.20662], [-33.77711, 151.20745],
  [-33.77543, 151.20635], [-33.77346, 151.20292], [-33.77206, 151.20344], [-33.77012, 151.2024],
  [-33.76826, 151.19845], [-33.76244, 151.1984], [-33.76019, 151.19327], [-33.758, 151.19132],
  [-33.7616, 151.19894], [-33.76483, 151.20003], [-33.76737, 151.19962], [-33.76998, 151.20407],
  [-33.77232, 151.20427], [-33.77395, 151.20568], [-33.77549, 151.20815], [-33.77495, 151.20986],
  [-33.77649, 151.21209], [-33.78053, 151.21512], [-33.78195, 151.21441], [-33.78373, 151.2244],
  [-33.78263, 151.22565], [-33.78294, 151.22889], [-33.7774, 151.23073], [-33.7744, 151.22919],
  [-33.77442, 151.22825], [-33.77357, 151.22963], [-33.77193, 151.22966], [-33.77297, 151.23103],
  [-33.77629, 151.23172], [-33.77676, 151.23313], [-33.77758, 151.23224], [-33.78251, 151.23218],
  [-33.78429, 151.2332], [-33.78489, 151.23478], [-33.78844, 151.23662], [-33.79257, 151.23627],
  [-33.79408, 151.23483], [-33.79848, 151.23935], [-33.80286, 151.23485], [-33.80426, 151.23615],
  [-33.80406, 151.24225], [-33.80199, 151.24387], [-33.80156, 151.24902], [-33.80019, 151.25],
];

// island rep -33.8223, 151.1474 area 2.3e-06
const ISLAND_0_GEO: [number, number][] = [
  [-33.82426, 151.14806], [-33.82159, 151.14777], [-33.8212, 151.14766], [-33.82113, 151.14687],
  [-33.82025, 151.14708], [-33.82081, 151.14753], [-33.81997, 151.14688], [-33.82148, 151.14668],
  [-33.82145, 151.14708], [-33.82255, 151.14711],
];

// island rep -33.8203, 151.0681 area 8.7e-06
const ISLAND_1_GEO: [number, number][] = [
  [-33.81676, 151.06934], [-33.81914, 151.06749], [-33.82015, 151.0677], [-33.82191, 151.06708],
  [-33.82338, 151.06405], [-33.8233, 151.0601], [-33.82387, 151.06357], [-33.8225, 151.06694],
  [-33.82098, 151.06902], [-33.82013, 151.06827], [-33.81935, 151.06823], [-33.818, 151.06864],
  [-33.81716, 151.06963], [-33.81709, 151.07067], [-33.81762, 151.07095], [-33.81793, 151.07217],
  [-33.81876, 151.07287], [-33.81836, 151.07311], [-33.81746, 151.07241], [-33.81743, 151.07098],
  [-33.81689, 151.0712], [-33.81649, 151.07066],
];

// island rep -33.8199, 151.0777 area 2.4e-06
const ISLAND_2_GEO: [number, number][] = [
  [-33.81965, 151.07636], [-33.82005, 151.07618], [-33.82041, 151.0786], [-33.82021, 151.07933],
  [-33.81936, 151.07982],
];

// island rep -33.8193, 151.0854 area 2.6e-06
const ISLAND_3_GEO: [number, number][] = [
  [-33.81855, 151.08268], [-33.81899, 151.08045], [-33.81869, 151.083], [-33.81951, 151.08409],
  [-33.81899, 151.08476], [-33.81971, 151.08501], [-33.82008, 151.08646], [-33.81947, 151.08632],
  [-33.8188, 151.08494],
];

// island rep -33.8523, 151.1963 area 6.0e-06
const ISLAND_4_GEO: [number, number][] = [
  [-33.85137, 151.19888], [-33.85094, 151.1982], [-33.85114, 151.19632], [-33.85215, 151.19524],
  [-33.85362, 151.1948], [-33.85369, 151.19664], [-33.85223, 151.19744],
];

// island rep -33.8488, 151.1640 area 2.9e-06
const ISLAND_5_GEO: [number, number][] = [
  [-33.8484, 151.16447], [-33.84833, 151.16369], [-33.84861, 151.16397], [-33.84878, 151.16353],
  [-33.84836, 151.16278], [-33.8486, 151.16233], [-33.84993, 151.16416], [-33.84793, 151.16582],
  [-33.84769, 151.16534],
];

// island rep -33.8476, 151.1722 area 1.5e-05
const ISLAND_6_GEO: [number, number][] = [
  [-33.84655, 151.1694], [-33.84763, 151.16917], [-33.84756, 151.16979], [-33.8485, 151.16895],
  [-33.84831, 151.17155], [-33.84878, 151.16908], [-33.84939, 151.17093], [-33.84916, 151.17206],
  [-33.84878, 151.1721], [-33.84955, 151.17279], [-33.84928, 151.17373], [-33.84826, 151.17214],
  [-33.84892, 151.17446], [-33.84859, 151.17522], [-33.84597, 151.17369], [-33.84563, 151.17258],
];

const toBoard = (geo: [number, number][]): [number, number][] =>
  geo.map(([lat, lng]) => {
    const [x, z] = projectGeo(lat, lng);
    return [Number(x.toFixed(3)), Number(z.toFixed(3))];
  });

const WATER_BODIES: [number, number][][] = [toBoard(PORT_JACKSON_GEO), toBoard(MIDDLE_HARBOUR_GEO)];
const ISLANDS: { id: string; name?: string; polygon: [number, number][] }[] = [
  { id: 'cockatoo_island', name: '코카투 섬', polygon: toBoard(ISLAND_6_GEO) },
  { id: 'spectacle_island', name: '스펙터클 섬', polygon: toBoard(ISLAND_5_GEO) },
  { id: 'goat_island', name: '고트 섬', polygon: toBoard(ISLAND_4_GEO) },
  { id: 'islet_lane_cove', polygon: toBoard(ISLAND_0_GEO) },
  { id: 'islet_homebush_a', polygon: toBoard(ISLAND_1_GEO) },
  { id: 'islet_homebush_b', polygon: toBoard(ISLAND_2_GEO) },
  { id: 'islet_rhodes', polygon: toBoard(ISLAND_3_GEO) },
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

function closestOnSegment(
  px: number,
  pz: number,
  ax: number,
  az: number,
  bx: number,
  bz: number
): { dist: number; cx: number; cz: number } {
  const dx = bx - ax;
  const dz = bz - az;
  const l = dx * dx + dz * dz || 1e-9;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l));
  const cx = ax + t * dx;
  const cz = az + t * dz;
  return { dist: Math.hypot(px - cx, pz - cz), cx, cz };
}

const onIsland = (x: number, z: number): boolean => ISLANDS.some((isl) => pointInPolygon(x, z, isl.polygon));

/** Moves a point that lies in the water (and not on an island) onto the land, `margin` from the shore */
function pushOutOfWater(x: number, z: number, margin: number): [number, number] {
  let px = x;
  let pz = z;
  for (let pass = 0; pass < 4; pass++) {
    if (onIsland(px, pz)) break;
    const inWater = WATER_BODIES.some((poly) => pointInPolygon(px, pz, poly));
    let shoreDist = Infinity;
    let shoreX = px;
    let shoreZ = pz;
    for (const poly of WATER_BODIES) {
      for (let i = 0; i < poly.length; i++) {
        const [ax, az] = poly[i];
        const [bx, bz] = poly[(i + 1) % poly.length];
        const res = closestOnSegment(px, pz, ax, az, bx, bz);
        if (res.dist < shoreDist) {
          shoreDist = res.dist;
          shoreX = res.cx;
          shoreZ = res.cz;
        }
      }
    }
    if (!inWater && shoreDist >= margin) break;
    let nx = px - shoreX;
    let nz = pz - shoreZ;
    const len = Math.hypot(nx, nz) || 1;
    nx /= len;
    nz /= len;
    if (inWater) {
      nx = -nx;
      nz = -nz;
    }
    px = shoreX + nx * margin;
    pz = shoreZ + nz * margin;
  }
  return [px, pz];
}

/** Cells that keep their projected position in the relaxation: Cockatoo Island stays on its island */
const PINNED_CELLS = new Set(['cockatoo_island']);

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
          const aPinned = PINNED_CELLS.has(keys[i]);
          const bPinned = PINNED_CELLS.has(keys[j]);
          const share = aPinned || bPinned ? 0.96 : 0.48;
          const push = (minDist - dist) * share;
          const nx = dx / dist;
          const nz = dz / dist;
          if (!aPinned) {
            a[0] -= nx * push;
            a[1] -= nz * push;
          }
          if (!bPinned) {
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
 * Render-only readability nudges (dots ≤ 1.0, cells ≤ 0.5 world units), applied last, after the
 * push out of the water.
 */
export const SYDNEY_READABILITY_NUDGES: Record<string, [number, number]> = {
  // The L1 loop round Pyrmont: the run out to The Star and the run back to Glebe meet at a narrow
  // apex, three stops each way, so the two legs are spread apart and their stops evened out
  paddys_markets: [0.09, 0.08],
  exhibition_centre: [-0.43, 0.15],
  convention: [0.0, 0.04],
  pyrmont_bay: [0.26, -0.07],
  the_star: [0.12, -0.27],
  john_street: [0.08, 0.07],
  bank_street: [-0.4, -0.11],
  wentworth_park: [0.16, -0.05],
  glebe: [-0.04, 0.04],
  // L1 crosses the T2 line at Lewisham West: the stop steps off the T2 track and Summer Hill
  // makes room
  lewisham_west: [-0.07, 0.15],
  summer_hill: [0.12, -0.26],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(SYDNEY_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) continue;
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildSydneyStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);
  for (const id of Object.keys(cellCoords)) {
    cellCoords[id] = pushOutOfWater(cellCoords[id][0], cellCoords[id][1], 0.3);
  }

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    const [rx, rz] = cellCoords[id];
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: SYDNEY_STATION_I18N[id],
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
        if (!dot) throw new Error(`Sydney dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        const [px, pz] = pushOutOfWater(st0.x + (st1.x - st0.x) * t, st0.z + (st1.z - st0.z) * t, 0.25);
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: SYDNEY_STATION_I18N[stId],
          lat: dot.lat,
          lng: dot.lng,
          x: Number(px.toFixed(3)),
          z: Number(pz.toFixed(3)),
          isCell: false,
        };
      }
    }
  }

  applyReadabilityNudges(stations);
  return stations;
}

export const SYDNEY_MAP: CityMapSpec = {
  id: 'sydney',
  name: '시드니',
  subtitle: 'M1·T9·T3·T6 링 + T2·L1·T1·F3 · 48개 역',
  currencyUnit: '억',
  // 1 core unit = AUD 90,000 (about the dollar value of the other maps' units)
  currency: { code: 'AUD', symbol: 'A$', unitValue: 90_000 },
  nativeLocale: 'en',
  i18n: SYDNEY_MAP_I18N,
  operatorNames: SYDNEY_OPERATOR_NAMES,
  geoCenter: { lat: -33.8688, lng: 151.2093 },
  bgm: {
    theme: 'sydney',
    acts: { A: 'sydneyA', B: 'sydneyB', C: 'sydneyC' },
    actStyles: SYDNEY_BGM_ACT_STYLES,
  },
  loopLineId: 'RING',
  lines: LINES_RAW.map((l) => ({
    ...l,
    i18n: SYDNEY_LINE_I18N[l.id],
    segments: l.segments?.map((s) => ({ ...s, i18n: SYDNEY_SEGMENT_I18N[s.id] })),
  })),
  stations: buildSydneyStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: SYDNEY_ZONE_I18N[z.id] })),
  // Six ordinary ring streets spread round the ring, chosen by the HQ scan (all 25 ring streets,
  // then four six-station sets on seeds 1–3); this set was the most even. The North Shore slot
  // (Crows Nest, or Victoria Cross in its place) runs strong in Speed (ISS-091)
  hqCandidates: ['yagoona', 'campsie', 'waterloo', 'crows_nest', 'west_ryde', 'north_strathfield'],
  waterways: [],
  waterBodies: [
    { id: 'port_jackson', name: '포트 잭슨(시드니 항)', i18n: SYDNEY_WATER_I18N.port_jackson, polygon: WATER_BODIES[0] },
    { id: 'middle_harbour', name: '미들 하버', i18n: SYDNEY_WATER_I18N.middle_harbour, polygon: WATER_BODIES[1] },
  ],
  islands: ISLANDS,
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
    // P-020 city life: station glow from Opal station and wharf entries and exits
    {
      text: 'Transport for NSW · Station and Wharves Entries and Exits',
      url: 'https://opendata.transport.nsw.gov.au/',
      license: 'CC BY 4.0',
    },
  ],
  // Placeholder: the first UTC day after the release, set when the push date is known
  dailySince: '2026-12-03',
  cards: CARDS.map((c) => ({ ...c, i18n: SYDNEY_CARD_I18N[c.id] })),
};
