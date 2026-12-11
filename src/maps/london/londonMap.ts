import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  LONDON_BGM_ACT_STYLES,
  LONDON_CARD_I18N,
  LONDON_LINE_I18N,
  LONDON_MAP_I18N,
  LONDON_OPERATOR_NAMES,
  LONDON_STATION_I18N,
  LONDON_WATER_I18N,
  LONDON_ZONE_I18N,
} from './londonI18n';

/**
 * London — the Circle line loop (its closed ring; the Hammersmith branch is drawn as the
 * Hammersmith & City line) with Central, Bakerloo, Victoria, both Northern line branches,
 * Piccadilly, Jubilee, Elizabeth, Waterloo & City, District, DLR and Hammersmith & City lines.
 *
 * Only the Circle line is drawn where the District, Metropolitan and Hammersmith & City lines
 * share its tracks. Every non-loop line ends on the loop or at an interchange (the engine has
 * no dead-end turnback), so the board closes in the west at Hammersmith, in the south at
 * Kennington / Stockwell / Elephant & Castle, in the north at Camden Town and in the east at
 * Stratford, West Ham and Canary Wharf; outer branches (Wembley, Heathrow, Brixton, Greenwich…)
 * stay off the board.
 *
 * Coordinates: Wikidata P625 (CC0), London Underground / Elizabeth line / DLR station items.
 * Transfer complexes are merged into one cell; on the loop it keeps the Circle line stop
 * (Bank–Monument at Monument, Charing Cross at Embankment, both Edgware Road stations at the
 * Circle line one); Hammersmith's two stations meet at their midpoint. Omitted stops (dots)
 * record their real lat/lng; on the board they are drawn on the straight interpolation
 * between kept cells, like every other city map.
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  edgware_road: { name: '에지웨어 로드', fullName: '에지웨어 로드', lat: 51.5202, lng: -0.1703 }, // Edgware Road — Circle/District/H&C platforms; the Bakerloo station across Marylebone Road is merged
  baker_street: { name: '베이커 스트리트', fullName: '베이커 스트리트', lat: 51.5227, lng: -0.1567 }, // Baker Street
  great_portland_street: { name: '그레이트 포틀랜드 스트리트', fullName: '그레이트 포틀랜드 스트리트', lat: 51.5238, lng: -0.1438 }, // Great Portland Street
  kings_cross: { name: '킹스 크로스 세인트 판크라스', fullName: '킹스 크로스 세인트 판크라스', lat: 51.5302, lng: -0.1241 }, // King's Cross St Pancras
  farringdon: { name: '패링던', fullName: '패링던', lat: 51.5206, lng: -0.105 }, // Farringdon
  moorgate: { name: '무어게이트', fullName: '무어게이트', lat: 51.5186, lng: -0.0886 }, // Moorgate
  liverpool_street: { name: '리버풀 스트리트', fullName: '리버풀 스트리트', lat: 51.5186, lng: -0.0813 }, // Liverpool Street
  tower_hill: { name: '타워 힐', fullName: '타워 힐', lat: 51.51, lng: -0.076 }, // Tower Hill — Tower Gateway (DLR) is merged
  bank: { name: '뱅크', fullName: '뱅크', lat: 51.5107, lng: -0.0861 }, // Bank — Bank–Monument complex at the Monument (Circle) platforms
  blackfriars: { name: '블랙프라이어스', fullName: '블랙프라이어스', lat: 51.5114, lng: -0.1036 }, // Blackfriars
  embankment: { name: '엠뱅크먼트', fullName: '엠뱅크먼트', lat: 51.5072, lng: -0.1224 }, // Embankment — Charing Cross (Bakerloo/Northern) is merged
  westminster: { name: '웨스트민스터', fullName: '웨스트민스터', lat: 51.5011, lng: -0.1253 }, // Westminster
  victoria: { name: '빅토리아', fullName: '빅토리아', lat: 51.4966, lng: -0.1448 }, // Victoria
  sloane_square: { name: '슬론 스퀘어', fullName: '슬론 스퀘어', lat: 51.4925, lng: -0.1566 }, // Sloane Square
  south_kensington: { name: '사우스 켄싱턴', fullName: '사우스 켄싱턴', lat: 51.4941, lng: -0.1738 }, // South Kensington
  high_street_kensington: { name: '하이 스트리트 켄싱턴', fullName: '하이 스트리트 켄싱턴', lat: 51.5008, lng: -0.1925 }, // High Street Kensington
  notting_hill_gate: { name: '노팅 힐 게이트', fullName: '노팅 힐 게이트', lat: 51.509, lng: -0.197 }, // Notting Hill Gate
  paddington: { name: '패딩턴', fullName: '패딩턴', lat: 51.5173, lng: -0.1774 }, // Paddington — Praed Street (Circle/District/Bakerloo), Bishop's Road (H&C) and Elizabeth line platforms
  bond_street: { name: '본드 스트리트', fullName: '본드 스트리트', lat: 51.5144, lng: -0.1494 }, // Bond Street
  oxford_circus: { name: '옥스퍼드 서커스', fullName: '옥스퍼드 서커스', lat: 51.5153, lng: -0.1417 }, // Oxford Circus
  tottenham_court_road: { name: '토트넘 코트 로드', fullName: '토트넘 코트 로드', lat: 51.5161, lng: -0.1308 }, // Tottenham Court Road
  holborn: { name: '홀번', fullName: '홀번', lat: 51.5172, lng: -0.12 }, // Holborn
  mile_end: { name: '마일 엔드', fullName: '마일 엔드', lat: 51.525, lng: -0.033 }, // Mile End
  stratford: { name: '스트랫퍼드', fullName: '스트랫퍼드', lat: 51.5422, lng: -0.0033 }, // Stratford
  piccadilly_circus: { name: '피커딜리 서커스', fullName: '피커딜리 서커스', lat: 51.5097, lng: -0.1345 }, // Piccadilly Circus
  waterloo: { name: '워털루', fullName: '워털루', lat: 51.5025, lng: -0.113 }, // Waterloo
  elephant_and_castle: { name: '엘리펀트 앤드 캐슬', fullName: '엘리펀트 앤드 캐슬', lat: 51.4956, lng: -0.1006 }, // Elephant & Castle
  euston: { name: '유스턴', fullName: '유스턴', lat: 51.5284, lng: -0.1331 }, // Euston
  warren_street: { name: '워런 스트리트', fullName: '워런 스트리트', lat: 51.5247, lng: -0.1383 }, // Warren Street
  green_park: { name: '그린 파크', fullName: '그린 파크', lat: 51.5069, lng: -0.143 }, // Green Park
  stockwell: { name: '스톡웰', fullName: '스톡웰', lat: 51.4725, lng: -0.1222 }, // Stockwell
  camden_town: { name: '캠든 타운', fullName: '캠든 타운', lat: 51.5392, lng: -0.1425 }, // Camden Town
  leicester_square: { name: '레스터 스퀘어', fullName: '레스터 스퀘어', lat: 51.5114, lng: -0.1281 }, // Leicester Square
  kennington: { name: '케닝턴', fullName: '케닝턴', lat: 51.4886, lng: -0.1056 }, // Kennington
  london_bridge: { name: '런던 브리지', fullName: '런던 브리지', lat: 51.5056, lng: -0.0883 }, // London Bridge
  covent_garden: { name: '코벤트 가든', fullName: '코벤트 가든', lat: 51.5131, lng: -0.1244 }, // Covent Garden
  knightsbridge: { name: '나이츠브리지', fullName: '나이츠브리지', lat: 51.5017, lng: -0.1608 }, // Knightsbridge
  canary_wharf: { name: '카나리 워프', fullName: '카나리 워프', lat: 51.5051, lng: -0.0209 }, // Canary Wharf — Jubilee line station (Elizabeth and DLR platforms merged)
  north_greenwich: { name: '노스 그리니치', fullName: '노스 그리니치', lat: 51.5006, lng: 0.0036 }, // North Greenwich
  poplar: { name: '포플러', fullName: '포플러', lat: 51.5077, lng: -0.0172 }, // Poplar
  west_ham: { name: '웨스트 햄', fullName: '웨스트 햄', lat: 51.5286, lng: 0.0047 }, // West Ham
  whitechapel: { name: '화이트채플', fullName: '화이트채플', lat: 51.5194, lng: -0.0611 }, // Whitechapel
  ladbroke_grove: { name: '래드브로크 그로브', fullName: '래드브로크 그로브', lat: 51.5172, lng: -0.2106 }, // Ladbroke Grove
  hammersmith: { name: '해머스미스', fullName: '해머스미스', lat: 51.4935, lng: -0.2247 }, // Hammersmith — Hammersmith (H&C/Circle) and Hammersmith (District/Piccadilly), centroid
};

/** Omitted intermediate stops (dots) with their real coordinates */
const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  euston_square: { name: '유스턴 스퀘어', lat: 51.5258, lng: -0.1358 }, // Euston Square
  barbican: { name: '바비칸', lat: 51.5202, lng: -0.0977 }, // Barbican
  aldgate: { name: '올드게이트', lat: 51.514, lng: -0.076 }, // Aldgate
  cannon_street: { name: '캐넌 스트리트', lat: 51.5114, lng: -0.0904 }, // Cannon Street
  mansion_house: { name: '맨션 하우스', lat: 51.5122, lng: -0.0941 }, // Mansion House
  temple: { name: '템플', lat: 51.511, lng: -0.1143 }, // Temple
  st_jamess_park: { name: '세인트 제임스 파크', lat: 51.4994, lng: -0.1344 }, // St James's Park
  gloucester_road: { name: '글로스터 로드', lat: 51.4947, lng: -0.183 }, // Gloucester Road
  bayswater: { name: '베이스워터', lat: 51.512, lng: -0.188 }, // Bayswater
  queensway: { name: '퀸스웨이', lat: 51.5103, lng: -0.1875 }, // Queensway
  lancaster_gate: { name: '랭커스터 게이트', lat: 51.5117, lng: -0.1755 }, // Lancaster Gate
  marble_arch: { name: '마블 아치', lat: 51.5133, lng: -0.1583 }, // Marble Arch
  chancery_lane: { name: '챈서리 레인', lat: 51.5183, lng: -0.1111 }, // Chancery Lane
  st_pauls: { name: '세인트 폴스', lat: 51.5149, lng: -0.0975 }, // St Paul's
  bethnal_green: { name: '베스널 그린', lat: 51.5272, lng: -0.0556 }, // Bethnal Green
  marylebone: { name: '메릴본', lat: 51.5223, lng: -0.1634 }, // Marylebone
  regents_park: { name: '리젠츠 파크', lat: 51.5233, lng: -0.1467 }, // Regent's Park
  lambeth_north: { name: '램버스 노스', lat: 51.4989, lng: -0.1117 }, // Lambeth North
  pimlico: { name: '핌리코', lat: 51.4892, lng: -0.1336 }, // Pimlico
  vauxhall: { name: '복스홀', lat: 51.4858, lng: -0.1231 }, // Vauxhall
  mornington_crescent: { name: '모닝턴 크레센트', lat: 51.5343, lng: -0.1389 }, // Mornington Crescent
  goodge_street: { name: '구지 스트리트', lat: 51.5208, lng: -0.1344 }, // Goodge Street
  angel: { name: '에인절', lat: 51.5315, lng: -0.1049 }, // Angel
  old_street: { name: '올드 스트리트', lat: 51.5261, lng: -0.0878 }, // Old Street
  borough: { name: '버러', lat: 51.5011, lng: -0.0939 }, // Borough
  oval: { name: '오벌', lat: 51.4819, lng: -0.1125 }, // Oval
  russell_square: { name: '러셀 스퀘어', lat: 51.5231, lng: -0.1244 }, // Russell Square
  hyde_park_corner: { name: '하이드 파크 코너', lat: 51.5028, lng: -0.1528 }, // Hyde Park Corner
  southwark: { name: '서더크', lat: 51.5039, lng: -0.105 }, // Southwark
  bermondsey: { name: '버먼지', lat: 51.4981, lng: -0.0639 }, // Bermondsey
  canada_water: { name: '캐나다 워터', lat: 51.4983, lng: -0.05 }, // Canada Water
  canning_town: { name: '캐닝 타운', lat: 51.5139, lng: 0.0084 }, // Canning Town
  aldgate_east: { name: '올드게이트 이스트', lat: 51.5152, lng: -0.0722 }, // Aldgate East
  stepney_green: { name: '스테프니 그린', lat: 51.5219, lng: -0.0464 }, // Stepney Green
  bow_road: { name: '보 로드', lat: 51.5272, lng: -0.0247 }, // Bow Road
  bromley_by_bow: { name: '브롬리바이보', lat: 51.524, lng: -0.0113 }, // Bromley-by-Bow
  shadwell: { name: '섀드웰', lat: 51.5117, lng: -0.0562 }, // Shadwell
  limehouse: { name: '라임하우스', lat: 51.5124, lng: -0.0397 }, // Limehouse
  westferry: { name: '웨스트페리', lat: 51.5094, lng: -0.0267 }, // Westferry
  all_saints: { name: '올 세인츠', lat: 51.5108, lng: -0.013 }, // All Saints
  langdon_park: { name: '랭던 파크', lat: 51.515, lng: -0.014 }, // Langdon Park
  devons_road: { name: '데번스 로드', lat: 51.5222, lng: -0.0172 }, // Devons Road
  bow_church: { name: '보 처치', lat: 51.5274, lng: -0.0207 }, // Bow Church
  pudding_mill_lane: { name: '푸딩 밀 레인', lat: 51.5341, lng: -0.0138 }, // Pudding Mill Lane
  royal_oak: { name: '로열 오크', lat: 51.5192, lng: -0.1881 }, // Royal Oak
  westbourne_park: { name: '웨스트번 파크', lat: 51.5211, lng: -0.2011 }, // Westbourne Park
  latimer_road: { name: '래티머 로드', lat: 51.5139, lng: -0.2172 }, // Latimer Road
  wood_lane: { name: '우드 레인', lat: 51.5098, lng: -0.2242 }, // Wood Lane
  shepherds_bush_market: { name: '셰퍼즈 부시 마켓', lat: 51.5058, lng: -0.2264 }, // Shepherd's Bush Market
  goldhawk_road: { name: '골드호크 로드', lat: 51.502, lng: -0.227 }, // Goldhawk Road
  earls_court: { name: '얼스 코트', lat: 51.4919, lng: -0.1936 }, // Earl's Court
  west_kensington: { name: '웨스트 켄싱턴', lat: 51.4908, lng: -0.2064 }, // West Kensington
  barons_court: { name: '배런스 코트', lat: 51.4906, lng: -0.2136 }, // Barons Court
};

/**
 * Line colours: Wikidata P465. The Northern line's official black would vanish on the dark
 * board, so it is drawn in a light grey (like Moscow's MCC, whose official mark is white).
 * Both Northern branches and both District sections are separate board lines sharing a colour.
 */
const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'CIR',
    name: '서클선',
    color: '#FFCE00',
    isLoop: true,
    stations: [
      'edgware_road', 'baker_street', 'great_portland_street', 'euston_square', 'kings_cross',
      'farringdon', 'barbican', 'moorgate', 'liverpool_street', 'aldgate',
      'tower_hill', 'bank', 'cannon_street', 'mansion_house', 'blackfriars',
      'temple', 'embankment', 'westminster', 'st_jamess_park', 'victoria',
      'sloane_square', 'south_kensington', 'gloucester_road', 'high_street_kensington', 'notting_hill_gate',
      'bayswater', 'paddington',
    ],
  },
  {
    id: 'CEN',
    name: '센트럴선',
    color: '#DC241F',
    isLoop: false,
    stations: [
      'notting_hill_gate', 'queensway', 'lancaster_gate', 'marble_arch', 'bond_street',
      'oxford_circus', 'tottenham_court_road', 'holborn', 'chancery_lane', 'st_pauls',
      'bank', 'liverpool_street', 'bethnal_green', 'mile_end', 'stratford',
    ],
  },
  {
    id: 'BAK',
    name: '베이컬루선',
    color: '#894E25',
    isLoop: false,
    stations: [
      'edgware_road', 'marylebone', 'baker_street', 'regents_park', 'oxford_circus',
      'piccadilly_circus', 'embankment', 'waterloo', 'lambeth_north', 'elephant_and_castle',
    ],
  },
  {
    id: 'VIC',
    name: '빅토리아선',
    color: '#0098D8',
    isLoop: false,
    stations: [
      'kings_cross', 'euston', 'warren_street', 'oxford_circus', 'green_park',
      'victoria', 'pimlico', 'vauxhall', 'stockwell',
    ],
  },
  {
    id: 'NCX',
    name: '노던선(채링 크로스 지선)',
    color: '#D4D4D4',
    isLoop: false,
    stations: [
      'camden_town', 'mornington_crescent', 'euston', 'warren_street', 'goodge_street',
      'tottenham_court_road', 'leicester_square', 'embankment', 'waterloo', 'kennington',
    ],
  },
  {
    id: 'NBK',
    name: '노던선(뱅크 지선)',
    color: '#D4D4D4',
    isLoop: false,
    stations: [
      'camden_town', 'euston', 'kings_cross', 'angel', 'old_street',
      'moorgate', 'bank', 'london_bridge', 'borough', 'elephant_and_castle',
      'kennington', 'oval', 'stockwell',
    ],
  },
  {
    id: 'PIC',
    name: '피커딜리선',
    color: '#0019A8',
    isLoop: false,
    stations: [
      'kings_cross', 'russell_square', 'holborn', 'covent_garden', 'leicester_square',
      'piccadilly_circus', 'green_park', 'hyde_park_corner', 'knightsbridge', 'south_kensington',
    ],
  },
  {
    id: 'JUB',
    name: '주빌리선',
    color: '#A1A5A7',
    isLoop: false,
    stations: [
      'baker_street', 'bond_street', 'green_park', 'westminster', 'waterloo',
      'southwark', 'london_bridge', 'bermondsey', 'canada_water', 'canary_wharf',
      'north_greenwich', 'canning_town', 'west_ham', 'stratford',
    ],
  },
  {
    id: 'ELZ',
    name: '엘리자베스선',
    color: '#7157A5',
    isLoop: false,
    stations: [
      'paddington', 'bond_street', 'tottenham_court_road', 'farringdon', 'liverpool_street',
      'whitechapel', 'canary_wharf',
    ],
  },
  {
    id: 'WC',
    name: '워털루 앤드 시티선',
    color: '#93CEBA',
    isLoop: false,
    stations: ['waterloo', 'bank'],
  },
  {
    id: 'DIS',
    name: '디스트릭트선(동부)',
    color: '#007D32',
    isLoop: false,
    stations: [
      'tower_hill', 'aldgate_east', 'whitechapel', 'stepney_green', 'mile_end',
      'bow_road', 'bromley_by_bow', 'west_ham',
    ],
  },
  {
    id: 'DSW',
    name: '디스트릭트선(서부)',
    color: '#007D32',
    isLoop: false,
    stations: ['high_street_kensington', 'earls_court', 'west_kensington', 'barons_court', 'hammersmith'],
  },
  {
    id: 'DLR',
    name: 'DLR',
    color: '#00A4A7',
    isLoop: false,
    mode: 'lrt',
    stations: [
      'tower_hill', 'shadwell', 'limehouse', 'westferry', 'poplar',
      'all_saints', 'langdon_park', 'devons_road', 'bow_church', 'pudding_mill_lane',
      'stratford',
    ],
  },
  {
    id: 'HC',
    name: '해머스미스 앤드 시티선',
    color: '#F4A9BE',
    isLoop: false,
    stations: [
      'paddington', 'royal_oak', 'westbourne_park', 'ladbroke_grove', 'latimer_road',
      'wood_lane', 'shepherds_bush_market', 'goldhawk_road', 'hammersmith',
    ],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '스트랫퍼드·노스 그리니치', color: '#8B5A2B', stations: ['north_greenwich', 'west_ham', 'stratford'] },
  { id: 'B', name: '케닝턴·엘리펀트', color: '#5BA4CF', stations: ['stockwell', 'kennington', 'elephant_and_castle'] },
  { id: 'C', name: '이스트엔드·도클랜즈', color: '#E06D94', stations: ['mile_end', 'whitechapel', 'poplar', 'canary_wharf'] },
  { id: 'D', name: '노팅 힐·해머스미스', color: '#F08C2E', stations: ['hammersmith', 'ladbroke_grove', 'notting_hill_gate'] },
  { id: 'E', name: '캠든·유스턴', color: '#D94343', stations: ['camden_town', 'warren_street', 'euston'] },
  { id: 'F', name: '베이커 스트리트', color: '#E8C53A', stations: ['edgware_road', 'great_portland_street', 'baker_street'] },
  { id: 'G', name: '시티 북부', color: '#3FA36C', stations: ['farringdon', 'moorgate', 'liverpool_street'] },
  { id: 'H', name: '더 시티', color: '#8E5AD1', stations: ['blackfriars', 'holborn', 'bank'] },
  { id: 'I', name: '빅토리아·그린 파크', color: '#2F8F9D', stations: ['victoria', 'green_park', 'bond_street'] },
  { id: 'J', name: '켄싱턴·첼시', color: '#4A7BD0', stations: ['sloane_square', 'high_street_kensington', 'south_kensington', 'knightsbridge'] },
  { id: 'K', name: '코벤트 가든', color: '#3949AB', stations: ['embankment', 'leicester_square', 'covent_garden'] },
  { id: 'L', name: '소호·옥스퍼드 서커스', color: '#1E2A78', stations: ['tottenham_court_road', 'piccadilly_circus', 'oxford_circus'] },
];

/**
 * Deed ladder: Singapore's v2 price ladder (Seoul A–G, Moscow H–J, Seoul K, Moscow N) with every
 * developed rent at 80% — all twelve zones have three stations, so monopolies complete early.
 * Tuned by scripts/balance-benchmark.ts.
 */
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  north_greenwich: { kind: 'street', groupId: 'A', price: 60, rent: [1, 5, 15, 50, 90, 140], houseCost: 50 },
  west_ham: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 30, 80, 145, 205], houseCost: 50 },
  stratford: { kind: 'street', groupId: 'A', price: 70, rent: [3, 10, 35, 110, 190, 260], houseCost: 50 },
  // Zone B
  stockwell: { kind: 'street', groupId: 'B', price: 90, rent: [4, 15, 45, 140, 210, 295], houseCost: 50 },
  kennington: { kind: 'street', groupId: 'B', price: 100, rent: [4, 15, 50, 150, 225, 310], houseCost: 50 },
  elephant_and_castle: { kind: 'street', groupId: 'B', price: 100, rent: [4, 15, 50, 150, 225, 310], houseCost: 50 },
  // Zone C
  mile_end: { kind: 'street', groupId: 'C', price: 110, rent: [6, 25, 70, 205, 305, 415], houseCost: 50 },
  whitechapel: { kind: 'street', groupId: 'C', price: 120, rent: [7, 30, 75, 225, 335, 440], houseCost: 50 },
  poplar: { kind: 'street', groupId: 'C', price: 130, rent: [8, 30, 95, 290, 410, 505], houseCost: 50 },
  canary_wharf: { kind: 'street', groupId: 'C', price: 140, rent: [9, 32, 101, 307, 435, 535], houseCost: 50 },
  // Zone D
  hammersmith: { kind: 'street', groupId: 'D', price: 130, rent: [12, 50, 145, 430, 610, 735], houseCost: 100 },
  ladbroke_grove: { kind: 'street', groupId: 'D', price: 140, rent: [13, 50, 155, 470, 650, 780], houseCost: 100 },
  notting_hill_gate: { kind: 'street', groupId: 'D', price: 140, rent: [13, 50, 155, 470, 650, 780], houseCost: 100 },
  // Zone E
  camden_town: { kind: 'street', groupId: 'E', price: 150, rent: [13, 50, 150, 450, 630, 775], houseCost: 100 },
  warren_street: { kind: 'street', groupId: 'E', price: 160, rent: [14, 55, 170, 480, 670, 865], houseCost: 100 },
  euston: { kind: 'street', groupId: 'E', price: 170, rent: [16, 65, 185, 510, 700, 890], houseCost: 100 },
  // Zone F
  edgware_road: { kind: 'street', groupId: 'F', price: 180, rent: [18, 70, 210, 570, 780, 990], houseCost: 100 },
  great_portland_street: { kind: 'street', groupId: 'F', price: 180, rent: [18, 70, 210, 570, 780, 990], houseCost: 100 },
  baker_street: { kind: 'street', groupId: 'F', price: 190, rent: [20, 80, 210, 590, 795, 1005], houseCost: 100 },
  // Zone G
  farringdon: { kind: 'street', groupId: 'G', price: 200, rent: [26, 105, 280, 760, 1015, 1270], houseCost: 150 },
  moorgate: { kind: 'street', groupId: 'G', price: 210, rent: [27, 110, 300, 830, 1075, 1310], houseCost: 150 },
  liverpool_street: { kind: 'street', groupId: 'G', price: 220, rent: [29, 115, 320, 895, 1120, 1345], houseCost: 150 },
  // Zone H
  blackfriars: { kind: 'street', groupId: 'H', price: 220, rent: [26, 105, 290, 785, 1040, 1290], houseCost: 150 },
  holborn: { kind: 'street', groupId: 'H', price: 230, rent: [28, 110, 310, 850, 1095, 1330], houseCost: 150 },
  bank: { kind: 'street', groupId: 'H', price: 240, rent: [30, 120, 335, 905, 1135, 1360], houseCost: 150 },
  // Zone I
  victoria: { kind: 'street', groupId: 'I', price: 250, rent: [34, 135, 395, 985, 1210, 1430], houseCost: 150 },
  green_park: { kind: 'street', groupId: 'I', price: 260, rent: [35, 140, 425, 1025, 1250, 1470], houseCost: 150 },
  bond_street: { kind: 'street', groupId: 'I', price: 260, rent: [35, 140, 430, 1035, 1260, 1485], houseCost: 150 },
  // Zone J
  sloane_square: { kind: 'street', groupId: 'J', price: 280, rent: [38, 150, 450, 1080, 1320, 1560], houseCost: 200 },
  high_street_kensington: { kind: 'street', groupId: 'J', price: 290, rent: [40, 160, 470, 1120, 1360, 1600], houseCost: 200 },
  south_kensington: { kind: 'street', groupId: 'J', price: 300, rent: [42, 170, 500, 1150, 1410, 1630], houseCost: 200 },
  knightsbridge: { kind: 'street', groupId: 'J', price: 310, rent: [45, 180, 530, 1219, 1495, 1728], houseCost: 200 },
  // Zone K
  embankment: { kind: 'street', groupId: 'K', price: 300, rent: [42, 170, 500, 1150, 1410, 1630], houseCost: 200 },
  leicester_square: { kind: 'street', groupId: 'K', price: 310, rent: [43, 185, 550, 1235, 1490, 1740], houseCost: 200 },
  covent_garden: { kind: 'street', groupId: 'K', price: 330, rent: [48, 200, 590, 1310, 1570, 1825], houseCost: 200 },
  // Zone L
  tottenham_court_road: { kind: 'street', groupId: 'L', price: 350, rent: [56, 220, 640, 1425, 1695, 1970], houseCost: 200 },
  piccadilly_circus: { kind: 'street', groupId: 'L', price: 370, rent: [66, 235, 690, 1570, 1875, 2190], houseCost: 200 },
  oxford_circus: { kind: 'street', groupId: 'L', price: 400, rent: [80, 255, 770, 1790, 2175, 2560], houseCost: 200 },

  // 4 interchange hubs
  kings_cross: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  paddington: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  waterloo: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  london_bridge: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },

  // 2 landmarks
  westminster: { kind: 'landmark', price: 150, rent: [4, 10] },
  tower_hill: { kind: 'landmark', price: 150, rent: [4, 10] },
};

/** Effects mirror the Moscow / Singapore deck 1:1 so card economics never skew the balance comparison */
const CARDS: CardSpec[] = [
  { id: 'l-news-1', deck: 'news', title: '템스강 새해 불꽃놀이 심야 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'l-news-2', deck: 'news', title: '국회 개원식', text: '웨스트민스터로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'westminster' } },
  { id: 'l-news-3', deck: 'news', title: '왕관 보석 특별 전시', text: '타워 힐로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'tower_hill' } },
  { id: 'l-news-4', deck: 'news', title: '출근길 신호 장애', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'l-news-5', deck: 'news', title: '퇴근길 승강장 혼잡', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'l-news-6', deck: 'news', title: '템스강 여름 축제', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10억', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'l-news-7', deck: 'news', title: '교통카드 광고 계약', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'l-news-8', deck: 'news', title: '승강장 안전 캠페인 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'l-news-9', deck: 'news', title: '선로 낙엽 서행 운전', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'l-news-10', deck: 'news', title: '짙은 안개 운행 중지', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'l-news-11', deck: 'news', title: '빅토리아 시대 터널 보수', text: '시설 1단계마다 25억, 복합역사마다 100억을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'l-news-12', deck: 'news', title: '유로스타 증편', text: '킹스 크로스 세인트 판크라스로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'kings_cross' } },
  { id: 'l-news-13', deck: 'news', title: '크리스마스 조명 점등식', text: '옥스퍼드 서커스로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'oxford_circus' } },
  { id: 'l-news-14', deck: 'news', title: '킹스 크로스 재개발 보조금', text: '150억을 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'l-news-15', deck: 'news', title: '수도 교통위원회 의장 선출', text: '다른 운영사에 50억씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'l-news-16', deck: 'news', title: '에스컬레이터 왼쪽 서기 과태료', text: '15억을 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'l-notice-1', deck: 'notice', title: '운임 체계 개편 승인', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'l-notice-2', deck: 'notice', title: '교통카드 정산 환급', text: '200억을 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'l-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'l-notice-4', deck: 'notice', title: '역사 상업 지분 매각', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'l-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'l-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'l-notice-7', deck: 'notice', title: '관광 패스 수익 배분', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'l-notice-8', deck: 'notice', title: '저공해 구역 환급', text: '20억을 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'l-notice-9', deck: 'notice', title: '세계 최초 지하철 개통 기념일', text: '다른 운영사들에게서 10억씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'l-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'l-notice-11', deck: 'notice', title: '역사 타일 복원', text: '100억을 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'l-notice-12', deck: 'notice', title: '기관사 양성 교육', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'l-notice-13', deck: 'notice', title: '심야 운행 자문료', text: '25억을 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'l-notice-14', deck: 'notice', title: '배리어프리 개보수 명령', text: '시설 1단계마다 40억, 복합역사마다 115억을 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'l-notice-15', deck: 'notice', title: '아름다운 역 평가 2위', text: '10억을 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'l-notice-16', deck: 'notice', title: '교통 기금 반환', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = 51.512;
const CENTER_LNG = -0.11;
/** cos(51.51°) ≈ 0.6225: longitude degrees are scaled down so the Circle keeps its real shape */
const SCALE_Z = 410;
const SCALE_X = SCALE_Z * 0.6225;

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
 * Centrelines simplified (Douglas–Peucker) from OpenStreetMap waterway ways
 * (© OpenStreetMap contributors, ODbL): the River Thames from Chiswick past Westminster, the
 * City and round the Isle of Dogs to Woolwich Reach, and Regent's Canal from Little Venice
 * through Camden and King's Cross to Limehouse Basin.
 */
const THAMES_GEO: [number, number][] = [
  [51.487, -0.2882],
  [51.4834, -0.2785],
  [51.4728, -0.2694],
  [51.4708, -0.2598],
  [51.4748, -0.2519],
  [51.4829, -0.2501],
  [51.4855, -0.2478],
  [51.4892, -0.2405],
  [51.4895, -0.2334],
  [51.4856, -0.2273],
  [51.4761, -0.2252],
  [51.4697, -0.2185],
  [51.465, -0.2061],
  [51.4639, -0.1948],
  [51.4671, -0.1834],
  [51.4776, -0.1778],
  [51.4813, -0.1723],
  [51.4846, -0.1497],
  [51.4839, -0.1374],
  [51.486, -0.1293],
  [51.4912, -0.124],
  [51.5059, -0.1207],
  [51.5095, -0.1139],
  [51.5093, -0.096],
  [51.5017, -0.0604],
  [51.5084, -0.0439],
  [51.5081, -0.0361],
  [51.5041, -0.0297],
  [51.4947, -0.0301],
  [51.4901, -0.0278],
  [51.4846, -0.016],
  [51.4855, -0.0069],
  [51.4883, -0.0015],
  [51.4919, -0.0006],
  [51.5015, -0.005],
  [51.5065, 0.0005],
  [51.5055, 0.0076],
  [51.4965, 0.0219],
  [51.4969, 0.0371],
];
const REGENTS_CANAL_GEO: [number, number][] = [
  [51.5213, -0.1828],
  [51.5275, -0.1682],
  [51.5344, -0.1637],
  [51.5373, -0.152],
  [51.5401, -0.1495],
  [51.5418, -0.1432],
  [51.5408, -0.1367],
  [51.5347, -0.1263],
  [51.5355, -0.1226],
  [51.5326, -0.0981],
  [51.5375, -0.0845],
  [51.5356, -0.0626],
  [51.5341, -0.0594],
  [51.5352, -0.0541],
  [51.5312, -0.0431],
  [51.5239, -0.0367],
  [51.5189, -0.0361],
  [51.5164, -0.0337],
  [51.5116, -0.0368],
  [51.5113, -0.0352],
  [51.5085, -0.0382],
];
const THAMES_WORLD = THAMES_GEO.map(([lat, lng]) => projectGeo(lat, lng));
const REGENTS_CANAL_WORLD = REGENTS_CANAL_GEO.map(([lat, lng]) => projectGeo(lat, lng));
const THAMES_WIDTH = 1.15;
const REGENTS_CANAL_WIDTH = 0.42;
const RIVERS: { pts: [number, number][]; width: number }[] = [
  { pts: THAMES_WORLD, width: THAMES_WIDTH },
  { pts: REGENTS_CANAL_WORLD, width: REGENTS_CANAL_WIDTH },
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
 * LINES_RAW, the projection or relaxation change; `tests/core.test.ts` checks every
 * London node stays clear.
 */
export const LONDON_READABILITY_NUDGES: Record<string, [number, number]> = {
  // North side of the Circle: the Bakerloo's Marylebone dot and the Hammersmith & City run share
  // the Edgware Road → Baker Street arc, and Euston Square sits on the Victoria / Northern line
  // Euston → Warren Street track
  edgware_road: [0.19, 0.46],
  baker_street: [0.13, 0.22],
  euston: [0.5, 0],
  warren_street: [0.15, 0],
  // Camden Town: both Northern branches run to Euston, one via Mornington Crescent
  camden_town: [0.21, -0.28],
  old_street: [0.24, -0.32],
  // The Elizabeth line's Farringdon → Liverpool Street tunnel runs under Barbican and Moorgate
  farringdon: [0.39, -0.23],
  moorgate: [0.06, 0.14],
  tottenham_court_road: [0.08, 0.18],
  // West End: with Charing Cross merged into Embankment the Bakerloo runs straight from
  // Piccadilly Circus past Leicester Square
  embankment: [-0.25, 0.43],
  piccadilly_circus: [-0.19, 0.46],
  leicester_square: [0.05, 0],
  // East End: the DLR's Devons Road dot next to the District line's Bromley-by-Bow
  mile_end: [-0.09, -0.04],
  bromley_by_bow: [0.18, -0.08],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(LONDON_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) throw new Error(`London readability nudge for unknown station: ${id}`);
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildLondonStations(): Record<string, StationSpec> {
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
      i18n: LONDON_STATION_I18N[id],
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
        if (!dot) throw new Error(`London dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        const rawX = st0.x + (st1.x - st0.x) * t;
        const rawZ = st0.z + (st1.z - st0.z) * t;
        const [cx, cz] = pushOffRivers(rawX, rawZ, 0.68);
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: LONDON_STATION_I18N[stId],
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

export const LONDON_MAP: CityMapSpec = {
  id: 'london',
  name: '런던',
  subtitle: '서클선 순환 + 11개 노선 · 44개 역',
  currencyUnit: '억',
  currency: { code: 'GBP', symbol: '£', unitValue: 50_000 },
  nativeLocale: 'en',
  i18n: LONDON_MAP_I18N,
  operatorNames: LONDON_OPERATOR_NAMES,
  geoCenter: { lat: 51.5074, lng: -0.1278 },
  bgm: {
    theme: 'london',
    // Three-act score (P-009): in-game acts follow the music style in the audio settings
    acts: { A: 'londonA', B: 'londonB', C: 'londonC' },
    actStyles: LONDON_BGM_ACT_STYLES,
  },
  loopLineId: 'CIR',
  lines: LINES_RAW.map((l) => ({ ...l, i18n: LONDON_LINE_I18N[l.id] })),
  stations: buildLondonStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: LONDON_ZONE_I18N[z.id] })),
  hqCandidates: ['great_portland_street', 'farringdon', 'moorgate', 'blackfriars', 'sloane_square', 'notting_hill_gate'],
  waterways: [
    {
      id: 'thames',
      name: '템스강',
      i18n: LONDON_WATER_I18N['thames'],
      points: THAMES_WORLD,
      width: THAMES_WIDTH,
    },
    {
      id: 'regents-canal',
      name: '리젠트 운하',
      i18n: LONDON_WATER_I18N['regents-canal'],
      points: REGENTS_CANAL_WORLD,
      width: REGENTS_CANAL_WIDTH,
    },
  ],
  // The Thames and Regent's Canal centrelines are simplified from OpenStreetMap (see THAMES_GEO).
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
    // P-020 city life: station glow from TfL's annual station counts
    {
      text: 'Powered by TfL Open Data',
      url: 'https://tfl.gov.uk/info-for/open-data-users/',
      license: 'OGL v2.0',
    },
  ],
  cards: CARDS.map((c) => ({ ...c, i18n: LONDON_CARD_I18N[c.id] })),
};
