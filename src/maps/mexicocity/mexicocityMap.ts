import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  MEXICOCITY_BGM_ACT_STYLES,
  MEXICOCITY_CARD_I18N,
  MEXICOCITY_LINE_I18N,
  MEXICOCITY_MAP_I18N,
  MEXICOCITY_OPERATOR_NAMES,
  MEXICOCITY_SEGMENT_I18N,
  MEXICOCITY_STATION_I18N,
  MEXICOCITY_WATER_I18N,
  MEXICOCITY_ZONE_I18N,
} from './mexicocityI18n';

/**
 * Mexico City — a ring stitched from four real Metro lines, closed at official STC transfer
 * stations: Line 7 (Tacubaya → El Rosario), Line 6 (El Rosario → Instituto del Petróleo), Line 5
 * (Instituto del Petróleo → Pantitlán) and Line 9 (Pantitlán → Tacubaya). The ring is one loop for
 * the engine and is drawn per segment in each line's colour (`segments`).
 *
 * Interior lines (1, 2, 3, 4, 8 and B) all end on the ring or at an interchange: Line 8 stops at
 * Garibaldi/Lagunilla (Line B) and Line B at Guerrero (Line 3) — its Buenavista terminus beyond
 * Guerrero is a dead end and is left off the board. Every station keeps its own coordinates; no
 * transfer complex merges stations under different names.
 *
 * Coordinates: Wikidata (CC0), checked 2026-12-01 against current station names (no renames since
 * Zócalo/Tenochtitlan, 2021). Chapultepec lakes simplified from OpenStreetMap (ODbL).
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Ring — Line 7
  tacubaya: { name: '타쿠바야', fullName: '타쿠바야', lat: 19.403439, lng: -99.187102 },
  auditorio: { name: '아우디토리오', fullName: '아우디토리오', lat: 19.425498, lng: -99.191995 },
  polanco: { name: '폴랑코', fullName: '폴랑코', lat: 19.433511, lng: -99.191029 },
  san_joaquin: { name: '산 호아킨', fullName: '산 호아킨', lat: 19.445793, lng: -99.191823 },
  tacuba: { name: '타쿠바', fullName: '타쿠바', lat: 19.459349, lng: -99.189205 },
  refineria: { name: '레피네리아', fullName: '레피네리아', lat: 19.469951, lng: -99.190578 },
  aquiles_serdan: { name: '아킬레스 세르단', fullName: '아킬레스 세르단', lat: 19.490423, lng: -99.19487 },
  el_rosario: { name: '엘 로사리오', fullName: '엘 로사리오', lat: 19.504541, lng: -99.20002 },
  // Ring — Line 6
  uam_azcapotzalco: { name: 'UAM-아스카포찰코', fullName: 'UAM-아스카포찰코', lat: 19.49089, lng: -99.18629 },
  ferreria: { name: '페레리아', fullName: '페레리아/아레나 시우다드 데 멕시코', lat: 19.490746, lng: -99.173841 },
  vallejo: { name: '바예호', fullName: '바예호', lat: 19.48977, lng: -99.15612 },
  instituto_petroleo: { name: '석유연구소', fullName: '인스티투토 델 페트롤레오', lat: 19.489573, lng: -99.14526 },
  // Ring — Line 5
  autobuses_norte: { name: '북부 버스터미널', fullName: '아우토부세스 델 노르테', lat: 19.478973, lng: -99.140668 },
  la_raza: { name: '라 라사', fullName: '라 라사', lat: 19.470153, lng: -99.136891 },
  misterios: { name: '미스테리오스', fullName: '미스테리오스', lat: 19.463315, lng: -99.130797 },
  consulado: { name: '콘술라도', fullName: '콘술라도', lat: 19.457893, lng: -99.113932 },
  eduardo_molina: { name: '에두아르도 몰리나', fullName: '에두아르도 몰리나', lat: 19.451378, lng: -99.105434 },
  oceania: { name: '오세아니아', fullName: '오세아니아', lat: 19.445672, lng: -99.087238 },
  terminal_aerea: { name: '공항 터미널', fullName: '테르미날 아에레아(공항 1터미널)', lat: 19.433734, lng: -99.087667 },
  pantitlan: { name: '판티틀란', fullName: '판티틀란', lat: 19.414905, lng: -99.073458 },
  // Ring — Line 9
  ciudad_deportiva: { name: '시우다드 데포르티바', fullName: '시우다드 데포르티바', lat: 19.408357, lng: -99.091229 },
  mixiuhca: { name: '미시우카', fullName: '미시우카', lat: 19.408478, lng: -99.112902 },
  jamaica: { name: '하마이카', fullName: '하마이카', lat: 19.409004, lng: -99.122171 },
  chabacano: { name: '차바카노', fullName: '차바카노', lat: 19.409167, lng: -99.135556 },
  centro_medico: { name: '센트로 메디코', fullName: '센트로 메디코', lat: 19.406637, lng: -99.155753 },
  chilpancingo: { name: '칠판싱고', fullName: '칠판싱고', lat: 19.4059, lng: -99.1686 },
  // Line 1
  chapultepec: { name: '차풀테펙', fullName: '차풀테펙', lat: 19.420833, lng: -99.176111 },
  insurgentes: { name: '인수르헨테스', fullName: '인수르헨테스', lat: 19.423292, lng: -99.163177 },
  balderas: { name: '발데라스', fullName: '발데라스', lat: 19.42744, lng: -99.149036 },
  salto_del_agua: { name: '살토 델 아과', fullName: '살토 델 아과', lat: 19.426813, lng: -99.142213 },
  pino_suarez: { name: '피노 수아레스', fullName: '피노 수아레스', lat: 19.425336, lng: -99.132943 },
  candelaria: { name: '칸델라리아', fullName: '칸델라리아', lat: 19.428837, lng: -99.119511 },
  san_lazaro: { name: '산 라사로', fullName: '산 라사로·동부 버스터미널(TAPO)', lat: 19.430213, lng: -99.114833 },
  gomez_farias: { name: '고메스 파리아스', fullName: '고메스 파리아스', lat: 19.416472, lng: -99.09035 },
  // Line 2
  normal: { name: '노르말', fullName: '노르말', lat: 19.4444, lng: -99.1674 },
  revolucion: { name: '레볼루시온', fullName: '레볼루시온', lat: 19.4392, lng: -99.154347 },
  hidalgo: { name: '이달고', fullName: '이달고', lat: 19.437295, lng: -99.147105 },
  bellas_artes: { name: '베야스 아르테스', fullName: '베야스 아르테스', lat: 19.436243, lng: -99.141955 },
  zocalo: { name: '소칼로', fullName: '소칼로/테노치티틀란', lat: 19.433248, lng: -99.1329 },
  // Line 3
  tlatelolco: { name: '틀라텔롤코', fullName: '틀라텔롤코', lat: 19.454979, lng: -99.142814 },
  guerrero: { name: '게레로', fullName: '게레로', lat: 19.445146, lng: -99.145389 },
  hospital_general: { name: '오스피탈 헤네랄', fullName: '오스피탈 헤네랄', lat: 19.413578, lng: -99.153886 },
  // Line 4
  morelos: { name: '모렐로스', fullName: '모렐로스', lat: 19.438974, lng: -99.118266 },
  // Line 8 · Line B
  garibaldi: { name: '가리발디', fullName: '가리발디/라구니야', lat: 19.444458, lng: -99.139724 },
  tepito: { name: '테피토', fullName: '테피토', lat: 19.442495, lng: -99.12333 },
};

const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  // Ring
  constituyentes: { name: '콘스티투옌테스', lat: 19.411858, lng: -99.191265 },
  camarones: { name: '카마로네스', lat: 19.479135, lng: -99.190063 },
  tezozomoc: { name: '테소소목', lat: 19.495116, lng: -99.196286 },
  norte_45: { name: '노르테 45', lat: 19.488683, lng: -99.162769 },
  valle_gomez: { name: '바예 고메스', lat: 19.458742, lng: -99.119296 },
  aragon: { name: '아라곤', lat: 19.451236, lng: -99.095886 },
  hangares: { name: '앙가레스', lat: 19.424142, lng: -99.087496 },
  puebla: { name: '푸에블라', lat: 19.407142, lng: -99.082432 },
  velodromo: { name: '벨로드로모', lat: 19.408478, lng: -99.103074 },
  lazaro_cardenas: { name: '라사로 카르데나스', lat: 19.40696, lng: -99.144874 },
  patriotismo: { name: '파트리오티스모', lat: 19.4062, lng: -99.1789 },
  // Line 1
  juanacatlan: { name: '후아나카틀란', lat: 19.41289, lng: -99.182167 },
  sevilla: { name: '세비야', lat: 19.421916, lng: -99.17058 },
  cuauhtemoc: { name: '쿠아우테목', lat: 19.425862, lng: -99.154701 },
  isabel_la_catolica: { name: '이사벨 라 카톨리카', lat: 19.426732, lng: -99.137685 },
  merced: { name: '메르세드', lat: 19.425558, lng: -99.124639 },
  moctezuma: { name: '목테수마', lat: 19.427218, lng: -99.110305 },
  balbuena: { name: '발부에나', lat: 19.423056, lng: -99.102222 },
  blvd_puerto_aereo: { name: '불레바르 푸에르토 아에레오', lat: 19.41967, lng: -99.09595 },
  zaragoza: { name: '사라고사', lat: 19.412344, lng: -99.08241 },
  // Line 2
  cuitlahuac: { name: '쿠이틀라우악', lat: 19.457448, lng: -99.182038 },
  popotla: { name: '포포틀라', lat: 19.452147, lng: -99.1747 },
  colegio_militar: { name: '콜레히오 밀리타르', lat: 19.449354, lng: -99.172254 },
  san_cosme: { name: '산 코스메', lat: 19.441706, lng: -99.161096 },
  allende: { name: '아옌데', lat: 19.435514, lng: -99.137406 },
  san_antonio_abad: { name: '산 안토니오 아바드', lat: 19.416111, lng: -99.134167 },
  // Line 3
  juarez: { name: '후아레스', lat: 19.433167, lng: -99.147792 },
  ninos_heroes: { name: '니뇨스 에로에스', lat: 19.419508, lng: -99.150581 },
  // Line 4
  canal_del_norte: { name: '카날 델 노르테', lat: 19.449112, lng: -99.116507 },
  fray_servando: { name: '프라이 세르반도', lat: 19.421633, lng: -99.120541 },
  // Line 8
  san_juan_de_letran: { name: '산 후안 데 레트란', lat: 19.431305, lng: -99.141569 },
  doctores: { name: '독토레스', lat: 19.421612, lng: -99.143372 },
  obrera: { name: '오브레라', lat: 19.413558, lng: -99.144187 },
  // Line B
  lagunilla: { name: '라구니야', lat: 19.443386, lng: -99.131334 },
  ricardo_flores_magon: { name: '리카르도 플로레스 마곤', lat: 19.436567, lng: -99.103675 },
  romero_rubio: { name: '로메로 루비오', lat: 19.440735, lng: -99.094362 },
};

const RING_STATIONS = [
  // Line 7
  'tacubaya', 'constituyentes', 'auditorio', 'polanco', 'san_joaquin', 'tacuba', 'refineria',
  'camarones', 'aquiles_serdan', 'el_rosario',
  // Line 6
  'tezozomoc', 'uam_azcapotzalco', 'ferreria', 'norte_45', 'vallejo', 'instituto_petroleo',
  // Line 5
  'autobuses_norte', 'la_raza', 'misterios', 'valle_gomez', 'consulado', 'eduardo_molina', 'aragon',
  'oceania', 'terminal_aerea', 'hangares', 'pantitlan',
  // Line 9
  'puebla', 'ciudad_deportiva', 'velodromo', 'mixiuhca', 'jamaica', 'chabacano', 'lazaro_cardenas',
  'centro_medico', 'chilpancingo', 'patriotismo',
];

const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'RING',
    name: '순환 링(7·6·5·9호선)',
    // Line 5 yellow; each segment keeps its own line's colour
    color: '#FDC100',
    isLoop: true,
    stations: RING_STATIONS,
    segments: [
      { id: 'seg7', from: 'tacubaya', name: '7호선', color: '#E46724' },
      { id: 'seg6', from: 'el_rosario', name: '6호선', color: '#CC0033' },
      { id: 'seg5', from: 'instituto_petroleo', name: '5호선', color: '#FDC100' },
      // Line 9's official brown (#5C2C2A) disappears on the dark board; a lighter brown stands in
      { id: 'seg9', from: 'pantitlan', name: '9호선', color: '#A0644E' },
    ],
  },
  {
    id: 'L1',
    name: '1호선',
    color: '#E86495',
    isLoop: false,
    stations: [
      'tacubaya', 'juanacatlan', 'chapultepec', 'sevilla', 'insurgentes', 'cuauhtemoc', 'balderas',
      'salto_del_agua', 'isabel_la_catolica', 'pino_suarez', 'merced', 'candelaria', 'san_lazaro',
      'moctezuma', 'balbuena', 'blvd_puerto_aereo', 'gomez_farias', 'zaragoza', 'pantitlan',
    ],
  },
  {
    id: 'L2',
    name: '2호선',
    // Official #0164A8 lightened for the dark board
    color: '#2F7BD6',
    isLoop: false,
    stations: [
      'tacuba', 'cuitlahuac', 'popotla', 'colegio_militar', 'normal', 'san_cosme', 'revolucion',
      'hidalgo', 'bellas_artes', 'allende', 'zocalo', 'pino_suarez', 'san_antonio_abad', 'chabacano',
    ],
  },
  {
    id: 'L3',
    name: '3호선',
    color: '#AE9D27',
    isLoop: false,
    stations: [
      'la_raza', 'tlatelolco', 'guerrero', 'hidalgo', 'juarez', 'balderas', 'ninos_heroes',
      'hospital_general', 'centro_medico',
    ],
  },
  {
    id: 'L4',
    name: '4호선',
    color: '#6FB6AE',
    isLoop: false,
    stations: ['consulado', 'canal_del_norte', 'morelos', 'candelaria', 'fray_servando', 'jamaica'],
  },
  {
    id: 'L8',
    name: '8호선',
    color: '#009C6D',
    isLoop: false,
    stations: ['garibaldi', 'bellas_artes', 'san_juan_de_letran', 'salto_del_agua', 'doctores', 'obrera', 'chabacano'],
  },
  {
    id: 'LB',
    name: 'B선',
    color: '#B9BAB5',
    isLoop: false,
    stations: [
      'guerrero', 'garibaldi', 'lagunilla', 'tepito', 'morelos', 'san_lazaro', 'ricardo_flores_magon',
      'romero_rubio', 'oceania',
    ],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '인두스트리알 바예호', color: '#8B5A2B', stations: ['ferreria', 'vallejo', 'instituto_petroleo'] },
  { id: 'B', name: '아스카포찰코', color: '#5BA4CF', stations: ['aquiles_serdan', 'uam_azcapotzalco', 'el_rosario'] },
  { id: 'C', name: '리오 콘술라도', color: '#E06D94', stations: ['misterios', 'eduardo_molina', 'consulado'] },
  { id: 'D', name: '판티틀란·푸에르토 아에레오', color: '#F08C2E', stations: ['gomez_farias', 'oceania', 'pantitlan'] },
  { id: 'E', name: '막달레나 미시우카', color: '#D94343', stations: ['ciudad_deportiva', 'mixiuhca', 'jamaica'] },
  { id: 'F', name: '테피토·라 메르세드', color: '#E8C53A', stations: ['morelos', 'candelaria', 'tepito'] },
  { id: 'G', name: '타쿠바·포포틀라', color: '#3FA36C', stations: ['refineria', 'normal', 'tacuba'] },
  { id: 'H', name: '틀라텔롤코·라 라사', color: '#8E5AD1', stations: ['la_raza', 'guerrero', 'tlatelolco'] },
  { id: 'I', name: '독토레스·오브레라', color: '#2F8F9D', stations: ['chabacano', 'hospital_general', 'salto_del_agua'] },
  { id: 'J', name: '로마·콘데사', color: '#4A7BD0', stations: ['chilpancingo', 'centro_medico', 'insurgentes'] },
  { id: 'K', name: '폴랑코', color: '#C2577A', stations: ['san_joaquin', 'auditorio', 'polanco'] },
  { id: 'L', name: '레포르마·알라메다', color: '#3949AB', stations: ['revolucion', 'balderas', 'hidalgo'] },
  { id: 'M', name: '센트로 이스토리코', color: '#1E2A78', stations: ['garibaldi', 'pino_suarez', 'bellas_artes'] },
];

// Madrid's ladder (0.74 dots per cell, close to this board's 0.80) with one more step between its
// K and L for the thirteenth zone, developed rents (facility level 2 and up) at 80% of Madrid's: the
// 37-step ring pays the fare settlement less often and the thirteenth zone adds rent, so at Madrid's
// rents Hyper bankrupted 13–17% of operators (Madrid ~4–5%); at 80% about 4%.
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  ferreria: { kind: 'street', groupId: 'A', price: 60, rent: [2, 8, 22, 64, 116, 164], houseCost: 50 },
  vallejo: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 26, 76, 128, 180], houseCost: 50 },
  instituto_petroleo: { kind: 'street', groupId: 'A', price: 70, rent: [3, 12, 30, 88, 148, 208], houseCost: 50 },
  // Zone B
  aquiles_serdan: { kind: 'street', groupId: 'B', price: 85, rent: [4, 15, 34, 104, 160, 224], houseCost: 50 },
  uam_azcapotzalco: { kind: 'street', groupId: 'B', price: 90, rent: [4, 16, 37, 112, 172, 236], houseCost: 50 },
  el_rosario: { kind: 'street', groupId: 'B', price: 100, rent: [5, 18, 42, 124, 184, 252], houseCost: 50 },
  // Zone C
  misterios: { kind: 'street', groupId: 'C', price: 110, rent: [6, 24, 54, 164, 244, 332], houseCost: 50 },
  eduardo_molina: { kind: 'street', groupId: 'C', price: 120, rent: [7, 28, 61, 180, 268, 352], houseCost: 50 },
  consulado: { kind: 'street', groupId: 'C', price: 130, rent: [8, 32, 77, 228, 324, 404], houseCost: 50 },
  // Zone D
  gomez_farias: { kind: 'street', groupId: 'D', price: 130, rent: [10, 48, 115, 344, 484, 588], houseCost: 100 },
  oceania: { kind: 'street', groupId: 'D', price: 140, rent: [11, 52, 125, 372, 516, 624], houseCost: 100 },
  pantitlan: { kind: 'street', groupId: 'D', price: 140, rent: [11, 52, 125, 372, 516, 624], houseCost: 100 },
  // Zone E
  ciudad_deportiva: { kind: 'street', groupId: 'E', price: 150, rent: [12, 54, 124, 364, 504, 620], houseCost: 100 },
  mixiuhca: { kind: 'street', groupId: 'E', price: 160, rent: [13, 58, 138, 384, 536, 688], houseCost: 100 },
  jamaica: { kind: 'street', groupId: 'E', price: 170, rent: [14, 64, 147, 404, 560, 712], houseCost: 100 },
  // Zone F
  morelos: { kind: 'street', groupId: 'F', price: 180, rent: [16, 72, 166, 456, 624, 788], houseCost: 100 },
  candelaria: { kind: 'street', groupId: 'F', price: 180, rent: [16, 72, 166, 456, 624, 788], houseCost: 100 },
  tepito: { kind: 'street', groupId: 'F', price: 190, rent: [18, 80, 172, 472, 636, 804], houseCost: 100 },
  // Zone G
  refineria: { kind: 'street', groupId: 'G', price: 200, rent: [20, 96, 212, 576, 768, 960], houseCost: 150 },
  normal: { kind: 'street', groupId: 'G', price: 210, rent: [22, 104, 228, 616, 820, 1024], houseCost: 150 },
  tacuba: { kind: 'street', groupId: 'G', price: 220, rent: [24, 112, 244, 664, 864, 1056], houseCost: 150 },
  // Zone H
  la_raza: { kind: 'street', groupId: 'H', price: 220, rent: [22, 104, 232, 628, 832, 1032], houseCost: 150 },
  guerrero: { kind: 'street', groupId: 'H', price: 230, rent: [24, 112, 248, 676, 876, 1064], houseCost: 150 },
  tlatelolco: { kind: 'street', groupId: 'H', price: 240, rent: [26, 120, 268, 724, 908, 1088], houseCost: 150 },
  // Zone I
  chabacano: { kind: 'street', groupId: 'I', price: 250, rent: [28, 136, 316, 788, 968, 1144], houseCost: 150 },
  hospital_general: { kind: 'street', groupId: 'I', price: 260, rent: [30, 140, 336, 820, 1000, 1176], houseCost: 150 },
  salto_del_agua: { kind: 'street', groupId: 'I', price: 260, rent: [30, 140, 340, 828, 1008, 1188], houseCost: 150 },
  // Zone J
  chilpancingo: { kind: 'street', groupId: 'J', price: 280, rent: [32, 152, 358, 864, 1056, 1248], houseCost: 200 },
  centro_medico: { kind: 'street', groupId: 'J', price: 290, rent: [34, 160, 378, 896, 1088, 1280], houseCost: 200 },
  insurgentes: { kind: 'street', groupId: 'J', price: 300, rent: [36, 168, 400, 920, 1124, 1304], houseCost: 200 },
  // Zone K
  san_joaquin: { kind: 'street', groupId: 'K', price: 310, rent: [38, 182, 436, 980, 1180, 1380], houseCost: 200 },
  auditorio: { kind: 'street', groupId: 'K', price: 320, rent: [40, 190, 452, 1012, 1216, 1420], houseCost: 200 },
  polanco: { kind: 'street', groupId: 'K', price: 330, rent: [42, 200, 472, 1048, 1256, 1460], houseCost: 200 },
  // Zone L
  revolucion: { kind: 'street', groupId: 'L', price: 340, rent: [44, 210, 488, 1080, 1288, 1496], houseCost: 200 },
  balderas: { kind: 'street', groupId: 'L', price: 350, rent: [46, 216, 504, 1108, 1320, 1532], houseCost: 200 },
  hidalgo: { kind: 'street', groupId: 'L', price: 360, rent: [48, 222, 520, 1136, 1352, 1568], houseCost: 200 },
  // Zone M
  garibaldi: { kind: 'street', groupId: 'M', price: 370, rent: [52, 236, 552, 1252, 1500, 1752], houseCost: 200 },
  pino_suarez: { kind: 'street', groupId: 'M', price: 380, rent: [56, 244, 576, 1320, 1592, 1864], houseCost: 200 },
  bellas_artes: { kind: 'street', groupId: 'M', price: 400, rent: [64, 256, 612, 1432, 1740, 2048], houseCost: 200 },

  // 4 Major Transfer Hubs (long-distance terminals)
  autobuses_norte: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Terminal Central del Norte
  terminal_aerea: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // AICM Terminal 1
  san_lazaro: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // TAPO eastern bus terminal
  tacubaya: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // CETRAM Tacubaya, western buses

  // 2 Landmarks
  zocalo: { kind: 'landmark', price: 150, rent: [4, 10] }, // Plaza de la Constitución, Templo Mayor
  chapultepec: { kind: 'landmark', price: 150, rent: [4, 10] }, // Bosque and Castillo de Chapultepec
};

const CARDS: CardSpec[] = [
  { id: 'mx-news-1', deck: 'news', title: '월드컵 개막전 심야 연장 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'mx-news-2', deck: 'news', title: '독립기념일 전야 엘 그리토', text: '소칼로로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'zocalo' } },
  { id: 'mx-news-3', deck: 'news', title: '차풀테펙 성 야간 개방', text: '차풀테펙으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'chapultepec' } },
  { id: 'mx-news-4', deck: 'news', title: '우기 폭우로 선로 침수', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'mx-news-5', deck: 'news', title: '전국 지진 대피 훈련', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'mx-news-6', deck: 'news', title: '망자의 날 퍼레이드', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'mx-news-7', deck: 'news', title: '루차 리브레 광고 계약', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'mx-news-8', deck: 'news', title: '승강장 안전 캠페인 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'mx-news-9', deck: 'news', title: '레포르마 대로 행진으로 우회', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'mx-news-10', deck: 'news', title: '전력 공급 장애로 운행 중단', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'mx-news-11', deck: 'news', title: '지반 침하 보수 공사', text: '시설 1단계마다 25, 복합역사마다 100을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'mx-news-12', deck: 'news', title: '공항 신규 노선 취항', text: '공항 터미널로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'terminal_aerea' } },
  { id: 'mx-news-13', deck: 'news', title: '가리발디 광장 마리아치 축제', text: '가리발디로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'garibaldi' } },
  { id: 'mx-news-14', deck: 'news', title: '내진 보강 보조금', text: '150단위를 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'mx-news-15', deck: 'news', title: '수도권 교통 협의회 의장 선출', text: '다른 운영사에 50씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'mx-news-16', deck: 'news', title: '승차 질서 위반 과태료', text: '15단위를 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'mx-notice-1', deck: 'notice', title: '통합 교통카드 정산', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'mx-notice-2', deck: 'notice', title: '교통카드 운임 환급', text: '200단위를 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'mx-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'mx-notice-4', deck: 'notice', title: '역사 상업 임대권 매각', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'mx-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'mx-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'mx-notice-7', deck: 'notice', title: '월드컵 관광 수익 배분', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'mx-notice-8', deck: 'notice', title: '에너지 절감 환급', text: '20단위를 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'mx-notice-9', deck: 'notice', title: '1969년 첫 메트로 개통 기념일', text: '다른 운영사들에게서 10씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'mx-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'mx-notice-11', deck: 'notice', title: '피노 수아레스역 에에카틀 신전 보존 공사', text: '100단위를 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'mx-notice-12', deck: 'notice', title: '기관사 양성 교육', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'mx-notice-13', deck: 'notice', title: '심야 운행 자문료', text: '25단위를 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'mx-notice-14', deck: 'notice', title: '고무바퀴 전동차 정비 명령', text: '시설 1단계마다 40, 복합역사마다 115를 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'mx-notice-15', deck: 'notice', title: '역 픽토그램 디자인 평가 2위', text: '10단위를 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'mx-notice-16', deck: 'notice', title: '교통 기금 반환', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = 19.445;
const CENTER_LNG = -99.137;
const SCALE_Z = 360;
const SCALE_X = SCALE_Z * Math.cos((CENTER_LAT * Math.PI) / 180);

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
 * Chapultepec lakes (lat, lng): outer rings of OpenStreetMap (ODbL) multipolygons "Lago de
 * Chapultepec" (first section, relation 14453733) and "Lago Mayor de Chapultepec" (second section,
 * relation 2070280, outside the ring), simplified with Douglas–Peucker (0.00006°); islands omitted.
 * The city has no open river on the board: Río de la Piedad and Río Consulado run in culverts
 * under Viaducto and Circuito Interior.
 */
const LAGO_CHAPULTEPEC_GEO: [number, number][] = [
  [19.42162, -99.18497], [19.42169, -99.18451], [19.42184, -99.18433], [19.42205, -99.18431],
  [19.4221, -99.18442], [19.42247, -99.18451], [19.42313, -99.18446], [19.42359, -99.18478],
  [19.42411, -99.18485], [19.42454, -99.18629], [19.42461, -99.1869], [19.42453, -99.18719],
  [19.42434, -99.18718], [19.42386, -99.18665], [19.42378, -99.18675], [19.42256, -99.18567],
  [19.42175, -99.18536],
];
const LAGO_MAYOR_GEO: [number, number][] = [
  [19.41753, -99.19977], [19.41799, -99.2001], [19.41875, -99.20011], [19.41933, -99.20056],
  [19.41957, -99.20053], [19.41982, -99.20033], [19.42, -99.1998], [19.41992, -99.19957],
  [19.41943, -99.19931], [19.41899, -99.19964], [19.41876, -99.19967], [19.41855, -99.19929],
  [19.4187, -99.19875], [19.41865, -99.19862], [19.41725, -99.19777], [19.41678, -99.19782],
  [19.41636, -99.19811], [19.41625, -99.19846], [19.41611, -99.19842], [19.41602, -99.19909],
  [19.41627, -99.19945], [19.41694, -99.19963], [19.41724, -99.19945], [19.41723, -99.19953],
];

/**
 * Render-only readability nudges (dots ≤ 1.0, cells ≤ 0.5 world units). The relaxed layout passes
 * every spacing and track-clearance check as is, so the table is empty.
 */
export const MEXICOCITY_READABILITY_NUDGES: Record<string, [number, number]> = {};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(MEXICOCITY_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) continue;
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildMexicoCityStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    const [rx, rz] = cellCoords[id];
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: MEXICOCITY_STATION_I18N[id],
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
        if (!dot) throw new Error(`Mexico City dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: MEXICOCITY_STATION_I18N[stId],
          lat: dot.lat,
          lng: dot.lng,
          x: Number((st0.x + (st1.x - st0.x) * t).toFixed(3)),
          z: Number((st0.z + (st1.z - st0.z) * t).toFixed(3)),
          isCell: false,
        };
      }
    }
  }

  applyReadabilityNudges(stations);
  return stations;
}

export const MEXICOCITY_MAP: CityMapSpec = {
  id: 'mexicocity',
  name: '멕시코시티',
  subtitle: '7·6·5·9호선 순환 링 + 6개 노선 · 45개 역',
  currencyUnit: '억',
  currency: { code: 'MXN', symbol: 'MX$', unitValue: 1_000_000 },
  nativeLocale: 'es',
  i18n: MEXICOCITY_MAP_I18N,
  operatorNames: MEXICOCITY_OPERATOR_NAMES,
  geoCenter: { lat: 19.4326, lng: -99.1332 },
  bgm: {
    theme: 'mexicocity',
    acts: { A: 'mexicocityA', B: 'mexicocityB', C: 'mexicocityC' },
    actStyles: MEXICOCITY_BGM_ACT_STYLES,
  },
  loopLineId: 'RING',
  lines: LINES_RAW.map((l) => ({
    ...l,
    i18n: MEXICOCITY_LINE_I18N[l.id],
    segments: l.segments?.map((s) => ({ ...s, i18n: MEXICOCITY_SEGMENT_I18N[s.id] })),
  })),
  stations: buildMexicoCityStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: MEXICOCITY_ZONE_I18N[z.id] })),
  // HQ scan (all 23 ring streets at 80% rents, then sets A–H with --hqs, docs/qa): six ring streets
  // over all four segments. HQs in Polanco's zone (Polanco, San Joaquín) scan fine alone but win
  // about half the Hyper games among six. Swapping Oceanía for Eduardo Molina evens the HQ win rates
  // further but flattens the weak → medium AI step (Speed 1, Trade 3, Takeover 2 pp over two seeds,
  // against 6, 11 and 7 pp with Oceanía), so Oceanía stays; it runs hot in Speed (~35–40%)
  hqCandidates: ['tacuba', 'el_rosario', 'instituto_petroleo', 'misterios', 'oceania', 'jamaica'],
  waterways: [],
  waterBodies: [
    {
      id: 'lago_chapultepec',
      name: '차풀테펙 호수',
      i18n: MEXICOCITY_WATER_I18N.lago_chapultepec,
      polygon: LAGO_CHAPULTEPEC_GEO.map(([lat, lng]) => projectGeo(lat, lng)),
    },
    {
      id: 'lago_mayor',
      name: '차풀테펙 대호수',
      i18n: MEXICOCITY_WATER_I18N.lago_mayor,
      polygon: LAGO_MAYOR_GEO.map(([lat, lng]) => projectGeo(lat, lng)),
    },
  ],
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  // First UTC day after the v0.11.0 release (pushed 2026-12-01)
  dailySince: '2026-12-02',
  cards: CARDS.map((c) => ({ ...c, i18n: MEXICOCITY_CARD_I18N[c.id] })),
};
