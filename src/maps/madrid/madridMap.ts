import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  MADRID_BGM_ACT_STYLES,
  MADRID_CARD_I18N,
  MADRID_LINE_I18N,
  MADRID_MAP_I18N,
  MADRID_OPERATOR_NAMES,
  MADRID_STATION_I18N,
  MADRID_WATER_I18N,
  MADRID_ZONE_I18N,
} from './madridI18n';

/**
 * Madrid — Línea 6 (Circular) loop with interior lines L1, L2, L3, L4, L5, L7, L9, L10 and the
 * historic Ramal (R) shuttle between Ópera and Príncipe Pío.
 *
 * Every non-loop line ends on Línea 6 or at an interior interchange (zero dead-end turnbacks).
 * Official underground transfer complexes are merged into one cell: Noviciado (L2) + Plaza de
 * España (L3/L10) → `plaza_de_espana`; Acacias (L5) + Embajadores (L3) → `embajadores`.
 * Coordinates: Wikidata P625 (CC0). Manzanares River centerline simplified from OpenStreetMap (ODbL).
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Línea 6 Circular (19 playable cells, clockwise from North)
  cuatro_caminos: { name: '콰트로 카미노스', fullName: '콰트로 카미노스', lat: 40.4470, lng: -3.7040 },
  nuevos_ministerios: { name: '누에보스 미니스테리오스', fullName: '누에보스 미니스테리오스', lat: 40.4461, lng: -3.6922 },
  avenida_de_america: { name: '아베니다 데 아메리카', fullName: '아베니다 데 아메리카', lat: 40.4386, lng: -3.6753 },
  diego_de_leon: { name: '디에고 데 레온', fullName: '디에고 데 레온', lat: 40.4348, lng: -3.6748 },
  manuel_becerra: { name: '마누엘 베세라', fullName: '마누엘 베세라', lat: 40.4279, lng: -3.6691 },
  sainz_de_baranda: { name: '사인스 데 바란다', fullName: '사인스 데 바란다', lat: 40.4151, lng: -3.6696 },
  conde_de_casal: { name: '콘데 데 카살', fullName: '콘데 데 카살', lat: 40.4069, lng: -3.6705 },
  pacifico: { name: '파시피코', fullName: '파시피코', lat: 40.4013, lng: -3.6751 },
  mendez_alvaro: { name: '멘데스 알바로', fullName: '멘데스 알바로', lat: 40.3956, lng: -3.6782 },
  legazpi: { name: '레가스피', fullName: '레가스피', lat: 40.3911, lng: -3.6950 },
  plaza_eliptica: { name: '플라사 엘립티카', fullName: '플라사 엘립티카', lat: 40.3854, lng: -3.7179 },
  oporto: { name: '오포르토', fullName: '오포르토', lat: 40.3885, lng: -3.7319 },
  laguna: { name: '라구나', fullName: '라구나', lat: 40.3992, lng: -3.7444 },
  alto_de_extremadura: { name: '알토 데 엑스트레마두라', fullName: '알토 데 엑스트레마두라', lat: 40.4101, lng: -3.7380 },
  principe_pio: { name: '프린시페 피오', fullName: '프린시페 피오', lat: 40.4214, lng: -3.7189 },
  arguelles: { name: '아르궤예스', fullName: '아르궤예스', lat: 40.4306, lng: -3.7163 },
  moncloa: { name: '몽클로아', fullName: '몽클로아', lat: 40.4349, lng: -3.7195 },
  ciudad_universitaria: { name: '시우다드 우니베르시타리아', fullName: '시우다드 우니베르시타리아', lat: 40.4436, lng: -3.7267 },
  guzman_el_bueno: { name: '구스만 엘 부에노', fullName: '구스만 엘 부에노', lat: 40.4463, lng: -3.7122 },

  // Interior Transfer & Anchor Cells (23 playable cells)
  canal: { name: '카날', fullName: '카날', lat: 40.4384, lng: -3.7043 },
  gregorio_maranon: { name: '그레고리오 마라뇬', fullName: '그레고리오 마라뇬', lat: 40.4383, lng: -3.6915 },
  san_bernardo: { name: '산 베르나르도', fullName: '산 베르나르도', lat: 40.4302, lng: -3.7058 },
  bilbao: { name: '빌바오', fullName: '빌바오', lat: 40.4291, lng: -3.7021 },
  alonso_martinez: { name: '알론소 마르티네스', fullName: '알론소 마르티네스', lat: 40.4275, lng: -3.6957 },
  tribunal: { name: '트리부날', fullName: '트리부날', lat: 40.4254, lng: -3.7010 },
  serrano: { name: '세라노', fullName: '세라노', lat: 40.4254, lng: -3.6866 },
  nunez_de_balboa: { name: '누녜스 데 발보아', fullName: '누녜스 데 발보아', lat: 40.4330, lng: -3.6797 },
  goya: { name: '고야', fullName: '고야', lat: 40.4244, lng: -3.6756 },
  principe_de_vergara: { name: '프린시페 데 베르가라', fullName: '프린시페 데 베르가라', lat: 40.4229, lng: -3.6801 },
  retiro: { name: '레티로', fullName: '레티로 공원', lat: 40.4207, lng: -3.6859 },
  plaza_de_espana: { name: '스페인 광장', fullName: '스페인 광장·노비시아도', lat: 40.4234, lng: -3.7112 },
  callao: { name: '카야오', fullName: '카야오', lat: 40.4201, lng: -3.7056 },
  gran_via: { name: '그란 비아', fullName: '그란 비아', lat: 40.4200, lng: -3.7017 },
  opera: { name: '오페라', fullName: '오페라·왕립극장', lat: 40.4181, lng: -3.7093 },
  sol: { name: '솔', fullName: '푸에르타 델 솔', lat: 40.4167, lng: -3.7033 },
  estacion_del_arte: { name: '에스타시온 델 아르테', fullName: '에스타시온 델 아르테', lat: 40.4089, lng: -3.6925 },
  atocha: { name: '아토차', fullName: '아토차 역', lat: 40.4066, lng: -3.6893 },
  la_latina: { name: '라 라티나', fullName: '라 라티나', lat: 40.4112, lng: -3.7085 },
  embajadores: { name: '엠바하도레스', fullName: '엠바하도레스·아카시아스', lat: 40.4046, lng: -3.7026 },
  delicias: { name: '델리시아스', fullName: '델리시아스', lat: 40.3984, lng: -3.6942 },
  piramides: { name: '피라미데스', fullName: '피라미데스', lat: 40.4025, lng: -3.7114 },
  marques_de_vadillo: { name: '마르케스 데 바디요', fullName: '마르케스 데 바디요', lat: 40.3975, lng: -3.7160 },
};

const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  republica_argentina: { name: '레푸블리카 아르헨티나', lat: 40.4449, lng: -3.6850 },
  odonnell: { name: '오도넬', lat: 40.4230, lng: -3.6689 },
  arganzuela_planetario: { name: '아르간수엘라·플라네타리오', lat: 40.3932, lng: -3.6886 },
  usera: { name: '우세라', lat: 40.3867, lng: -3.7069 },
  opanel: { name: '오파녤', lat: 40.3874, lng: -3.7231 },
  carpetana: { name: '카르페타나', lat: 40.3925, lng: -3.7414 },
  lucero: { name: '루세로', lat: 40.4051, lng: -3.7453 },
  puerta_del_angel: { name: '푸에르타 델 앙헬', lat: 40.4135, lng: -3.7272 },
  vicente_aleixandre: { name: '비센테 알레익산드레', lat: 40.4465, lng: -3.7193 },
  rios_rosas: { name: '리오스 로사스', lat: 40.4418, lng: -3.7016 },
  iglesia: { name: '이글레시아', lat: 40.4349, lng: -3.6987 },
  tirso_de_molina: { name: '티르소 데 몰리나', lat: 40.4123, lng: -3.7047 },
  anton_martin: { name: '안톤 마르틴', lat: 40.4121, lng: -3.6994 },
  menendez_pelayo: { name: '메넨데스 펠라요', lat: 40.4045, lng: -3.6806 },
  quevedo: { name: '케베도', lat: 40.4336, lng: -3.7047 },
  santo_domingo: { name: '산토 도밍고', lat: 40.4200, lng: -3.7081 },
  sevilla: { name: '세비야', lat: 40.4182, lng: -3.6982 },
  banco_de_espana: { name: '스페인 은행', lat: 40.4192, lng: -3.6950 },
  ventura_rodriguez: { name: '벤투라 로드리게스', lat: 40.4272, lng: -3.7138 },
  lavapies: { name: '라바피에스', lat: 40.4085, lng: -3.7008 },
  palos_de_la_frontera: { name: '팔로스 데 라 프론테라', lat: 40.4031, lng: -3.6942 },
  colon: { name: '콜론', lat: 40.4254, lng: -3.6910 },
  velazquez: { name: '벨라스케스', lat: 40.4250, lng: -3.6829 },
  lista: { name: '리스타', lat: 40.4292, lng: -3.6754 },
  ruben_dario: { name: '루벤 다리오', lat: 40.4333, lng: -3.6888 },
  chueca: { name: '추에카', lat: 40.4229, lng: -3.6976 },
  puerta_de_toledo: { name: '푸에르타 데 톨레도', lat: 40.4066, lng: -3.7113 },
  urgel: { name: '우르헬', lat: 40.3933, lng: -3.7236 },
  islas_filipinas: { name: '이슬라스 필리피나스', lat: 40.4390, lng: -3.7140 },
  alonso_cano: { name: '알론소 카노', lat: 40.4383, lng: -3.6992 },
  ibiza: { name: '이비사', lat: 40.4186, lng: -3.6786 },
};

const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'L6',
    name: '6호선(순환)',
    // Official Circular grey (#8E9296) lightened slightly for dark-board contrast
    color: '#94A3B8',
    isLoop: true,
    stations: [
      'cuatro_caminos', 'nuevos_ministerios', 'republica_argentina', 'avenida_de_america',
      'diego_de_leon', 'manuel_becerra', 'odonnell', 'sainz_de_baranda',
      'conde_de_casal', 'pacifico', 'mendez_alvaro', 'arganzuela_planetario',
      'legazpi', 'usera', 'plaza_eliptica', 'opanel', 'oporto',
      'carpetana', 'laguna', 'lucero', 'alto_de_extremadura', 'puerta_del_angel',
      'principe_pio', 'arguelles', 'moncloa', 'ciudad_universitaria',
      'vicente_aleixandre', 'guzman_el_bueno',
    ],
  },
  {
    id: 'L1',
    name: '1호선',
    color: '#2CA5E0',
    isLoop: false,
    stations: [
      'cuatro_caminos', 'rios_rosas', 'iglesia', 'bilbao', 'tribunal', 'gran_via', 'sol',
      'tirso_de_molina', 'anton_martin', 'estacion_del_arte', 'atocha', 'menendez_pelayo', 'pacifico',
    ],
  },
  {
    id: 'L2',
    name: '2호선',
    color: '#E51937',
    isLoop: false,
    stations: [
      'cuatro_caminos', 'canal', 'quevedo', 'san_bernardo', 'plaza_de_espana',
      'santo_domingo', 'opera', 'sol', 'sevilla', 'banco_de_espana',
      'retiro', 'principe_de_vergara', 'goya', 'manuel_becerra',
    ],
  },
  {
    id: 'L3',
    name: '3호선',
    color: '#FFCE00',
    isLoop: false,
    stations: [
      'moncloa', 'arguelles', 'ventura_rodriguez', 'plaza_de_espana', 'callao', 'sol',
      'lavapies', 'embajadores', 'palos_de_la_frontera', 'delicias', 'legazpi',
    ],
  },
  {
    id: 'L4',
    name: '4호선',
    color: '#9B5A2E',
    isLoop: false,
    stations: [
      'arguelles', 'san_bernardo', 'bilbao', 'alonso_martinez', 'colon', 'serrano',
      'velazquez', 'goya', 'lista', 'diego_de_leon', 'avenida_de_america',
    ],
  },
  {
    id: 'L5',
    name: '5호선',
    color: '#8CC63F',
    isLoop: false,
    stations: [
      'diego_de_leon', 'nunez_de_balboa', 'ruben_dario', 'alonso_martinez', 'chueca',
      'gran_via', 'callao', 'opera', 'la_latina', 'puerta_de_toledo', 'embajadores',
      'piramides', 'marques_de_vadillo', 'urgel', 'oporto',
    ],
  },
  {
    id: 'L7',
    name: '7호선',
    color: '#F38B00',
    isLoop: false,
    stations: [
      'guzman_el_bueno', 'islas_filipinas', 'canal', 'alonso_cano', 'gregorio_maranon', 'avenida_de_america',
    ],
  },
  {
    id: 'L9',
    name: '9호선',
    color: '#9B26B6',
    isLoop: false,
    stations: [
      'avenida_de_america', 'nunez_de_balboa', 'principe_de_vergara', 'ibiza', 'sainz_de_baranda',
    ],
  },
  {
    id: 'L10',
    name: '10호선',
    // Official navy (#003DA5) brightened for dark-board visibility
    color: '#2563EB',
    isLoop: false,
    stations: [
      'nuevos_ministerios', 'gregorio_maranon', 'alonso_martinez', 'tribunal', 'plaza_de_espana', 'principe_pio',
    ],
  },
  {
    id: 'R',
    name: '라말 셔틀',
    color: '#CBD5E1',
    isLoop: false,
    stations: ['opera', 'principe_pio'],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '카라반첼·오포르토', color: '#8B5A2B', stations: ['oporto', 'plaza_eliptica', 'laguna'] },
  { id: 'B', name: '라티나·엑스트레마두라', color: '#5BA4CF', stations: ['alto_de_extremadura', 'marques_de_vadillo', 'piramides'] },
  { id: 'C', name: '아르간수엘라·델리시아스', color: '#E06D94', stations: ['legazpi', 'delicias', 'mendez_alvaro'] },
  { id: 'D', name: '파시피코·사인스', color: '#F08C2E', stations: ['pacifico', 'conde_de_casal', 'sainz_de_baranda'] },
  { id: 'E', name: '몽클로아·대학도시', color: '#D94343', stations: ['ciudad_universitaria', 'moncloa', 'guzman_el_bueno'] },
  { id: 'F', name: '참베리·콰트로 카미노스', color: '#E8C53A', stations: ['cuatro_caminos', 'canal', 'san_bernardo'] },
  { id: 'G', name: '엠바하도레스·아토차', color: '#3FA36C', stations: ['embajadores', 'estacion_del_arte', 'atocha'] },
  { id: 'H', name: '아르궤예스·라 라티나', color: '#8E5AD1', stations: ['arguelles', 'plaza_de_espana', 'la_latina'] },
  { id: 'I', name: '말라사냐·빌바오', color: '#2F8F9D', stations: ['bilbao', 'tribunal', 'alonso_martinez'] },
  { id: 'J', name: '카스테야나·디에고 데 레온', color: '#4A7BD0', stations: ['gregorio_maranon', 'diego_de_leon', 'manuel_becerra'] },
  { id: 'K', name: '살라망카·고야', color: '#0EA5E9', stations: ['nunez_de_balboa', 'goya', 'principe_de_vergara'] },
  { id: 'L', name: '그란 비아·세라노', color: '#1E2A78', stations: ['callao', 'gran_via', 'serrano'] },
];

// All-three-station zones: developed rents start at ~80% to keep Hyper bankruptcy in check (NEW_CITY_GUIDE §7)
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  oporto: { kind: 'street', groupId: 'A', price: 60, rent: [2, 8, 28, 80, 145, 205], houseCost: 50 },
  plaza_eliptica: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 32, 95, 160, 225], houseCost: 50 },
  laguna: { kind: 'street', groupId: 'A', price: 70, rent: [3, 12, 38, 110, 185, 260], houseCost: 50 },
  // Zone B
  alto_de_extremadura: { kind: 'street', groupId: 'B', price: 85, rent: [4, 15, 42, 130, 200, 280], houseCost: 50 },
  marques_de_vadillo: { kind: 'street', groupId: 'B', price: 90, rent: [4, 16, 46, 140, 215, 295], houseCost: 50 },
  piramides: { kind: 'street', groupId: 'B', price: 100, rent: [5, 18, 52, 155, 230, 315], houseCost: 50 },
  // Zone C
  legazpi: { kind: 'street', groupId: 'C', price: 110, rent: [6, 24, 68, 205, 305, 415], houseCost: 50 },
  delicias: { kind: 'street', groupId: 'C', price: 120, rent: [7, 28, 76, 225, 335, 440], houseCost: 50 },
  mendez_alvaro: { kind: 'street', groupId: 'C', price: 130, rent: [8, 32, 96, 285, 405, 505], houseCost: 50 },
  // Zone D
  pacifico: { kind: 'street', groupId: 'D', price: 130, rent: [10, 48, 144, 430, 605, 735], houseCost: 100 },
  conde_de_casal: { kind: 'street', groupId: 'D', price: 140, rent: [11, 52, 156, 465, 645, 780], houseCost: 100 },
  sainz_de_baranda: { kind: 'street', groupId: 'D', price: 140, rent: [11, 52, 156, 465, 645, 780], houseCost: 100 },
  // Zone E
  ciudad_universitaria: { kind: 'street', groupId: 'E', price: 150, rent: [12, 54, 155, 455, 630, 775], houseCost: 100 },
  moncloa: { kind: 'street', groupId: 'E', price: 160, rent: [13, 58, 172, 480, 670, 860], houseCost: 100 },
  guzman_el_bueno: { kind: 'street', groupId: 'E', price: 170, rent: [14, 64, 184, 505, 700, 890], houseCost: 100 },
  // Zone F
  cuatro_caminos: { kind: 'street', groupId: 'F', price: 180, rent: [16, 72, 208, 570, 780, 985], houseCost: 100 },
  canal: { kind: 'street', groupId: 'F', price: 180, rent: [16, 72, 208, 570, 780, 985], houseCost: 100 },
  san_bernardo: { kind: 'street', groupId: 'F', price: 190, rent: [18, 80, 215, 590, 795, 1005], houseCost: 100 },
  // Zone G
  embajadores: { kind: 'street', groupId: 'G', price: 200, rent: [20, 96, 265, 720, 960, 1200], houseCost: 150 },
  estacion_del_arte: { kind: 'street', groupId: 'G', price: 210, rent: [22, 104, 285, 770, 1025, 1280], houseCost: 150 },
  atocha: { kind: 'street', groupId: 'G', price: 220, rent: [24, 112, 305, 830, 1080, 1320], houseCost: 150 },
  // Zone H
  arguelles: { kind: 'street', groupId: 'H', price: 220, rent: [22, 104, 290, 785, 1040, 1290], houseCost: 150 },
  plaza_de_espana: { kind: 'street', groupId: 'H', price: 230, rent: [24, 112, 310, 845, 1095, 1330], houseCost: 150 },
  la_latina: { kind: 'street', groupId: 'H', price: 240, rent: [26, 120, 335, 905, 1135, 1360], houseCost: 150 },
  // Zone I
  bilbao: { kind: 'street', groupId: 'I', price: 250, rent: [28, 136, 395, 985, 1210, 1430], houseCost: 150 },
  tribunal: { kind: 'street', groupId: 'I', price: 260, rent: [30, 140, 420, 1025, 1250, 1470], houseCost: 150 },
  alonso_martinez: { kind: 'street', groupId: 'I', price: 260, rent: [30, 140, 425, 1035, 1260, 1485], houseCost: 150 },
  // Zone J
  gregorio_maranon: { kind: 'street', groupId: 'J', price: 280, rent: [32, 152, 448, 1080, 1320, 1560], houseCost: 200 },
  diego_de_leon: { kind: 'street', groupId: 'J', price: 290, rent: [34, 160, 472, 1120, 1360, 1600], houseCost: 200 },
  manuel_becerra: { kind: 'street', groupId: 'J', price: 300, rent: [36, 168, 500, 1150, 1405, 1630], houseCost: 200 },
  // Zone K
  nunez_de_balboa: { kind: 'street', groupId: 'K', price: 320, rent: [40, 190, 565, 1265, 1520, 1775], houseCost: 200 },
  goya: { kind: 'street', groupId: 'K', price: 330, rent: [42, 200, 590, 1310, 1570, 1825], houseCost: 200 },
  principe_de_vergara: { kind: 'street', groupId: 'K', price: 340, rent: [44, 210, 610, 1350, 1610, 1870], houseCost: 200 },
  // Zone L
  callao: { kind: 'street', groupId: 'L', price: 350, rent: [46, 220, 645, 1425, 1695, 1970], houseCost: 200 },
  gran_via: { kind: 'street', groupId: 'L', price: 370, rent: [52, 236, 690, 1565, 1875, 2190], houseCost: 200 },
  serrano: { kind: 'street', groupId: 'L', price: 400, rent: [64, 256, 765, 1790, 2175, 2560], houseCost: 200 },

  // 4 Major Transfer Hubs
  sol: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  nuevos_ministerios: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  avenida_de_america: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  principe_pio: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },

  // 2 Landmarks
  retiro: { kind: 'landmark', price: 150, rent: [4, 10] },
  opera: { kind: 'landmark', price: 150, rent: [4, 10] },
};

const CARDS: CardSpec[] = [
  { id: 'es-news-1', deck: 'news', title: '산 이시드로 축제 특별 수송', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'es-news-2', deck: 'news', title: '아토차 고속철 특급 연계', text: '아토차로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'atocha' } },
  { id: 'es-news-3', deck: 'news', title: '라 라티나 일요 장터 인파', text: '라 라티나로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'la_latina' } },
  { id: 'es-news-4', deck: 'news', title: '6호선 순환 출근 대란', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'es-news-5', deck: 'news', title: '6호선 순환 퇴근 대란', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'es-news-6', deck: 'news', title: '레티로·왕립극장 문화의 밤', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'es-news-7', deck: 'news', title: '역사 디지털 사이니지 계약', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'es-news-8', deck: 'news', title: '정시 운행 최우수상', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'es-news-9', deck: 'news', title: '신호 조정 임시 회차', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'es-news-10', deck: 'news', title: '긴급 선로 점검', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'es-news-11', deck: 'news', title: '역사 냉방 설비 개보수', text: '시설 1단계마다 25, 복합역사마다 100을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'es-news-12', deck: 'news', title: '푸에르타 델 솔 새해 카운트다운', text: '솔로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'sol' } },
  { id: 'es-news-13', deck: 'news', title: '세라노 거리 쇼핑 시즌', text: '세라노로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'serrano' } },
  { id: 'es-news-14', deck: 'news', title: '역세권 친환경 보조금', text: '150단위를 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'es-news-15', deck: 'news', title: '이베리아 철도협의회 의장 선출', text: '다른 운영사에 50씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'es-news-16', deck: 'news', title: '과속 운행 과태료', text: '15단위를 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'es-notice-1', deck: 'notice', title: '운임 개편 승인', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'es-notice-2', deck: 'notice', title: '교통카드 정산 환급', text: '200단위를 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'es-notice-3', deck: 'notice', title: '정밀 안전 점검', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'es-notice-4', deck: 'notice', title: '역사 상업 지분 매각', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'es-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'es-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'es-notice-7', deck: 'notice', title: '관광 패스 수익 배분', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'es-notice-8', deck: 'notice', title: '지방세 환급', text: '20단위를 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'es-notice-9', deck: 'notice', title: '순환선 개통 기념일', text: '다른 운영사들에게서 10씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'es-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'es-notice-11', deck: 'notice', title: '스크린도어 설치 의무', text: '100단위를 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'es-notice-12', deck: 'notice', title: '기관사 양성 교육', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'es-notice-13', deck: 'notice', title: '고속철 연계 자문료', text: '25단위를 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'es-notice-14', deck: 'notice', title: '배리어프리 개보수 명령', text: '시설 1단계마다 40, 복합역사마다 115를 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'es-notice-15', deck: 'notice', title: '친절 역 평가 2위', text: '10단위를 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'es-notice-16', deck: 'notice', title: '공공기금 출자금 반환', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = 40.4162;
const CENTER_LNG = -3.7068;
const SCALE_Z = 520;
const SCALE_X = 396;

function projectGeo(lat: number, lng: number): [number, number] {
  return [(lng - CENTER_LNG) * SCALE_X, -(lat - CENTER_LAT) * SCALE_Z];
}

function relaxCellPositions(
  positions: Record<string, [number, number]>,
  minDist = 2.7,
  iterations = 120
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
 * Río Manzanares centerline simplified from OpenStreetMap (ODbL), flowing NW → SE through
 * western and southern Madrid (Príncipe Pío / Pirámides / Marqués de Vadillo / Legazpi).
 */
const MANZANARES_GEO: [number, number][] = [
  [40.4518, -3.7465],
  [40.4443, -3.7415],
  [40.4357, -3.7379],
  [40.4268, -3.7294],
  [40.4204, -3.7225],
  [40.4121, -3.7226],
  [40.4042, -3.7226],
  [40.4001, -3.7185],
  [40.3957, -3.7068],
  [40.3914, -3.7004],
  [40.3832, -3.6909],
  [40.3802, -3.6888],
];
const MANZANARES_WORLD: [number, number][] = MANZANARES_GEO.map(([lat, lng]) => projectGeo(lat, lng));
const MANZANARES_WIDTH = 0.85;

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

function pushOffRiver(x: number, z: number, minClearance: number): [number, number] {
  let px = x;
  let pz = z;
  for (let pass = 0; pass < 4; pass++) {
    let bestDist = Infinity;
    let bestCx = px;
    let bestCz = pz;
    for (let i = 0; i < MANZANARES_WORLD.length - 1; i++) {
      const [ax, az] = MANZANARES_WORLD[i];
      const [bx, bz] = MANZANARES_WORLD[i + 1];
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
      const nx = len > 1e-4 ? vx / len : 1;
      const nz = len > 1e-4 ? vz / len : 0;
      const push = minClearance - bestDist + 0.15;
      px += nx * push;
      pz += nz * push;
    } else {
      break;
    }
  }
  return [px, pz];
}

/** Render-only readability nudges (dots ≤ 1.0, cells ≤ 0.5 world units) */
export const MADRID_READABILITY_NUDGES: Record<string, [number, number]> = {
  velazquez: [-0.55, -0.15],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(MADRID_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) continue;
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildMadridStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    const [rx, rz] = pushOffRiver(cellCoords[id][0], cellCoords[id][1], MANZANARES_WIDTH * 0.72);
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: MADRID_STATION_I18N[id],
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
        if (!dot) throw new Error(`Madrid dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        const rawX = st0.x + (st1.x - st0.x) * t;
        const rawZ = st0.z + (st1.z - st0.z) * t;
        const [cx, cz] = pushOffRiver(rawX, rawZ, MANZANARES_WIDTH * 0.68);
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: MADRID_STATION_I18N[stId],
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

export const MADRID_MAP: CityMapSpec = {
  id: 'madrid',
  name: '마드리드',
  subtitle: '6호선 순환 + 9개 노선 · 42개 역',
  currencyUnit: '억',
  currency: { code: 'EUR', symbol: '€', unitValue: 60_000 },
  nativeLocale: 'es',
  i18n: MADRID_MAP_I18N,
  operatorNames: MADRID_OPERATOR_NAMES,
  geoCenter: { lat: 40.4168, lng: -3.7038 },
  bgm: {
    theme: 'madrid',
    acts: { A: 'madridA', B: 'madridB', C: 'madridC' },
    actStyles: MADRID_BGM_ACT_STYLES,
  },
  loopLineId: 'L6',
  lines: LINES_RAW.map((l) => ({ ...l, i18n: MADRID_LINE_I18N[l.id] })),
  stations: buildMadridStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: MADRID_ZONE_I18N[z.id] })),
  // HQ scan (all 16 ordinary L6 loop streets, then candidate sets A–D, docs/qa): six stations spread
  // round Línea 6 whose max |Δ25%| stays tight across Classic, Speed and Hyper
  hqCandidates: ['sainz_de_baranda', 'pacifico', 'legazpi', 'laguna', 'moncloa', 'ciudad_universitaria'],
  waterways: [
    {
      id: 'manzanares',
      name: '만사나레스 강',
      i18n: MADRID_WATER_I18N['manzanares'],
      points: MANZANARES_WORLD,
      width: MANZANARES_WIDTH,
    },
  ],
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  dailySince: '2026-11-29',
  cards: CARDS.map((c) => ({ ...c, i18n: MADRID_CARD_I18N[c.id] })),
};
