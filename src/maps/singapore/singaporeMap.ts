import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  SINGAPORE_CARD_I18N,
  SINGAPORE_LINE_I18N,
  SINGAPORE_MAP_I18N,
  SINGAPORE_OPERATOR_NAMES,
  SINGAPORE_BGM_ACT_STYLES,
  SINGAPORE_STATION_I18N,
  SINGAPORE_WATER_I18N,
  SINGAPORE_ZONE_I18N,
} from './singaporeI18n';

/**
 * Singapore — Circle Line loop (closed by Stage 6 in July 2026) with the Dhoby Ghaut spur and
 * five MRT lines (North–South, East–West, North East, Downtown, Thomson–East Coast).
 *
 * Every non-loop line has to end at a loop station or an interchange, so dead-end branches
 * (Punggol, Bukit Panjang, Jurong, Woodlands, Changi Airport) are left out. The east wedge
 * closes because the East–West and Downtown lines meet at Tampines and the Downtown and
 * Thomson–East Coast lines meet at Sungei Bedok (TEL Stage 5 / DTL 3e, December 2026).
 * Stations that had not opened yet (Bukit Brown, Mount Pleasant, Founders' Memorial) are
 * not on the board.
 *
 * Coordinates: Wikidata P625 (CC0), MRT station items. Sungei Bedok's Wikidata item repeats
 * Xilin's coordinates, so it uses the en.wikipedia infobox value (1°19′13″N 103°57′25″E).
 * Omitted stops (dots) record their real lat/lng; on the board they are drawn on the
 * straight interpolation between kept cells, like every other city map.
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Circle Line loop — 19 playable cells, clockwise from the north
  bishan: { name: '비샨', fullName: '비샨', lat: 1.3512, lng: 103.8485 },
  serangoon: { name: '세랑군', fullName: '세랑군', lat: 1.3499, lng: 103.8731 },
  tai_seng: { name: '타이셍', fullName: '타이셍', lat: 1.3358, lng: 103.8879 },
  macpherson: { name: '맥퍼슨', fullName: '맥퍼슨', lat: 1.3267, lng: 103.89 },
  paya_lebar: { name: '파야레바', fullName: '파야레바', lat: 1.3178, lng: 103.8924 },
  stadium: { name: '스타디움', fullName: '스타디움', lat: 1.3029, lng: 103.8753 },
  promenade: { name: '프로머나드', fullName: '프로머나드', lat: 1.2925, lng: 103.8608 },
  bayfront: { name: '베이프런트', fullName: '베이프런트', lat: 1.2825, lng: 103.8594 },
  marina_bay: { name: '마리나 베이', fullName: '마리나 베이', lat: 1.2753, lng: 103.8547 },
  keppel: { name: '케펠', fullName: '케펠', lat: 1.27, lng: 103.8304 },
  harbourfront: { name: '하버프런트', fullName: '하버프런트', lat: 1.2653, lng: 103.8222 },
  labrador_park: { name: '래브라도 파크', fullName: '래브라도 파크', lat: 1.2723, lng: 103.8029 },
  kent_ridge: { name: '켄트 리지', fullName: '켄트 리지', lat: 1.2934, lng: 103.7844 },
  one_north: { name: '원노스', fullName: '원노스', lat: 1.2993, lng: 103.7871 },
  buona_vista: { name: '부오나 비스타', fullName: '부오나 비스타', lat: 1.3068, lng: 103.7904 },
  holland_village: { name: '홀랜드 빌리지', fullName: '홀랜드 빌리지', lat: 1.3121, lng: 103.7962 },
  botanic_gardens: { name: '보타닉 가든스', fullName: '보타닉 가든스', lat: 1.3225, lng: 103.8154 },
  caldecott: { name: '콜드콧', fullName: '콜드콧', lat: 1.3378, lng: 103.8394 },
  marymount: { name: '메리마운트', fullName: '메리마운트', lat: 1.3491, lng: 103.8395 },

  // City interchanges and districts inside the loop
  dhoby_ghaut: { name: '도비갓', fullName: '도비갓', lat: 1.2992, lng: 103.8457 },
  city_hall: { name: '시티홀', fullName: '시티홀', lat: 1.2932, lng: 103.8522 },
  raffles_place: { name: '래플스 플레이스', fullName: '래플스 플레이스', lat: 1.2839, lng: 103.8514 },
  outram_park: { name: '아웃럼 파크', fullName: '아웃럼 파크', lat: 1.2806, lng: 103.84 },
  chinatown: { name: '차이나타운', fullName: '차이나타운', lat: 1.2849, lng: 103.844 },
  clarke_quay: { name: '클락 키', fullName: '클락 키', lat: 1.2884, lng: 103.8465 },
  tanjong_pagar: { name: '탄종파가', fullName: '탄종파가', lat: 1.2764, lng: 103.8457 },
  tiong_bahru: { name: '티옹바루', fullName: '티옹바루', lat: 1.2861, lng: 103.827 },
  little_india: { name: '리틀 인디아', fullName: '리틀 인디아', lat: 1.3067, lng: 103.8492 },
  farrer_park: { name: '패러 파크', fullName: '패러 파크', lat: 1.3123, lng: 103.854 },
  bugis: { name: '부기스', fullName: '부기스', lat: 1.3002, lng: 103.8561 },
  newton: { name: '뉴턴', fullName: '뉴턴', lat: 1.313, lng: 103.8384 },
  stevens: { name: '스티븐스', fullName: '스티븐스', lat: 1.3201, lng: 103.826 },
  novena: { name: '노베나', fullName: '노베나', lat: 1.3204, lng: 103.8437 },
  toa_payoh: { name: '토아파요', fullName: '토아파요', lat: 1.3328, lng: 103.8475 },
  orchard: { name: '오차드', fullName: '오차드', lat: 1.3031, lng: 103.8314 },
  somerset: { name: '서머싯', fullName: '서머싯', lat: 1.3005, lng: 103.839 },
  kallang: { name: '칼랑', fullName: '칼랑', lat: 1.3115, lng: 103.8714 },
  tanjong_rhu: { name: '탄종 루', fullName: '탄종 루', lat: 1.2971, lng: 103.8731 },
  gardens_by_the_bay: { name: '가든스 바이 더 베이', fullName: '가든스 바이 더 베이', lat: 1.2783, lng: 103.868 },

  // East wedge
  bedok: { name: '베독', fullName: '베독', lat: 1.324, lng: 103.93 },
  tampines: { name: '탬피니스', fullName: '탬피니스', lat: 1.3525, lng: 103.9453 },
  sungei_bedok: { name: '숭가이 베독', fullName: '숭가이 베독', lat: 1.3203, lng: 103.9569 },
};

/** Omitted intermediate stops (dots) with their real coordinates */
const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  lorong_chuan: { name: '로롱 추안', lat: 1.3517, lng: 103.8639 }, // Lorong Chuan
  bartley: { name: '바틀리', lat: 1.3425, lng: 103.88 }, // Bartley
  dakota: { name: '다코타', lat: 1.3083, lng: 103.8886 }, // Dakota
  mountbatten: { name: '마운트배튼', lat: 1.3063, lng: 103.8825 }, // Mountbatten
  nicoll_highway: { name: '니콜 하이웨이', lat: 1.2997, lng: 103.8636 }, // Nicoll Highway
  prince_edward_road: { name: '프린스 에드워드 로드', lat: 1.2733, lng: 103.8473 }, // Prince Edward Road
  cantonment: { name: '캔턴먼트', lat: 1.2728, lng: 103.8367 }, // Cantonment
  telok_blangah: { name: '텔록 블랑아', lat: 1.2706, lng: 103.8097 }, // Telok Blangah
  pasir_panjang: { name: '파시르 판장', lat: 1.2762, lng: 103.7914 }, // Pasir Panjang
  haw_par_villa: { name: '하우파 빌라', lat: 1.2828, lng: 103.7817 }, // Haw Par Villa
  farrer_road: { name: '패러 로드', lat: 1.3173, lng: 103.8074 }, // Farrer Road
  bras_basah: { name: '브라스 바사', lat: 1.2969, lng: 103.8506 }, // Bras Basah
  esplanade: { name: '에스플러네이드', lat: 1.2933, lng: 103.8556 }, // Esplanade
  braddell: { name: '브래들', lat: 1.3403, lng: 103.8467 }, // Braddell
  commonwealth: { name: '커먼웰스', lat: 1.3025, lng: 103.7982 }, // Commonwealth
  queenstown: { name: '퀸스타운', lat: 1.2944, lng: 103.8061 }, // Queenstown
  redhill: { name: '레드힐', lat: 1.2897, lng: 103.8167 }, // Redhill
  lavender: { name: '라벤더', lat: 1.3072, lng: 103.863 }, // Lavender
  aljunied: { name: '알주니드', lat: 1.3164, lng: 103.883 }, // Aljunied
  eunos: { name: '유노스', lat: 1.3197, lng: 103.9031 }, // Eunos
  kembangan: { name: '켐방안', lat: 1.3211, lng: 103.9133 }, // Kembangan
  tanah_merah: { name: '타나메라', lat: 1.3274, lng: 103.9463 }, // Tanah Merah
  simei: { name: '시메이', lat: 1.3434, lng: 103.9532 }, // Simei
  boon_keng: { name: '분켕', lat: 1.3202, lng: 103.862 }, // Boon Keng
  potong_pasir: { name: '포통 파시르', lat: 1.3312, lng: 103.8691 }, // Potong Pasir
  woodleigh: { name: '우들리', lat: 1.3392, lng: 103.8708 }, // Woodleigh
  rochor: { name: '로초르', lat: 1.3038, lng: 103.8526 }, // Rochor
  downtown: { name: '다운타운', lat: 1.2795, lng: 103.8529 }, // Downtown
  telok_ayer: { name: '텔록 아이어', lat: 1.2821, lng: 103.8485 }, // Telok Ayer
  fort_canning: { name: '포트 캐닝', lat: 1.2919, lng: 103.8452 }, // Fort Canning
  bencoolen: { name: '벤쿨렌', lat: 1.2989, lng: 103.8504 }, // Bencoolen
  jalan_besar: { name: '잘란 베사르', lat: 1.3058, lng: 103.8556 }, // Jalan Besar
  bendemeer: { name: '벤더미어', lat: 1.3139, lng: 103.8631 }, // Bendemeer
  geylang_bahru: { name: '게일랑 바루', lat: 1.3214, lng: 103.8719 }, // Geylang Bahru
  mattar: { name: '마타르', lat: 1.3269, lng: 103.8831 }, // Mattar
  ubi: { name: '우비', lat: 1.33, lng: 103.8992 }, // Ubi
  kaki_bukit: { name: '카키 부킷', lat: 1.335, lng: 103.9086 }, // Kaki Bukit
  bedok_north: { name: '베독 노스', lat: 1.3345, lng: 103.9183 }, // Bedok North
  bedok_reservoir: { name: '베독 리저버', lat: 1.3364, lng: 103.9331 }, // Bedok Reservoir
  tampines_west: { name: '탬피니스 웨스트', lat: 1.3458, lng: 103.9383 }, // Tampines West
  tampines_east: { name: '탬피니스 이스트', lat: 1.3561, lng: 103.9539 }, // Tampines East
  upper_changi: { name: '어퍼 창이', lat: 1.3425, lng: 103.9617 }, // Upper Changi
  expo: { name: '엑스포', lat: 1.3355, lng: 103.9618 }, // Expo
  xilin: { name: '실린', lat: 1.3289, lng: 103.9647 }, // Xilin
  napier: { name: '네이피어', lat: 1.3069, lng: 103.8191 }, // Napier
  orchard_boulevard: { name: '오차드 불러바드', lat: 1.3024, lng: 103.8251 }, // Orchard Boulevard
  great_world: { name: '그레이트 월드', lat: 1.295, lng: 103.8333 }, // Great World
  havelock: { name: '해블록', lat: 1.2878, lng: 103.8336 }, // Havelock
  maxwell: { name: '맥스웰', lat: 1.2803, lng: 103.844 }, // Maxwell
  shenton_way: { name: '셴턴 웨이', lat: 1.2775, lng: 103.8507 }, // Shenton Way
  marina_south: { name: '마리나 사우스', lat: 1.2741, lng: 103.8629 }, // Marina South
  katong_park: { name: '카통 파크', lat: 1.2978, lng: 103.8853 }, // Katong Park
  tanjong_katong: { name: '탄종 카통', lat: 1.2999, lng: 103.8973 }, // Tanjong Katong
  marine_parade: { name: '마린 퍼레이드', lat: 1.3027, lng: 103.9052 }, // Marine Parade
  marine_terrace: { name: '마린 테라스', lat: 1.306, lng: 103.9133 }, // Marine Terrace
  siglap: { name: '시글랍', lat: 1.3098, lng: 103.929 }, // Siglap
  bayshore: { name: '베이쇼어', lat: 1.3147, lng: 103.9437 }, // Bayshore
  bedok_south: { name: '베독 사우스', lat: 1.3166, lng: 103.9483 }, // Bedok South
};

/** Official line colours (Wikidata P465). The Dhoby Ghaut spur keeps the Circle Line orange. */
const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'CC',
    name: '서클선',
    color: '#FA9E0D',
    isLoop: true,
    stations: [
      'bishan', 'lorong_chuan', 'serangoon', 'bartley', 'tai_seng',
      'macpherson', 'paya_lebar', 'dakota', 'mountbatten', 'stadium',
      'nicoll_highway', 'promenade', 'bayfront', 'marina_bay', 'prince_edward_road',
      'cantonment', 'keppel', 'harbourfront', 'telok_blangah', 'labrador_park',
      'pasir_panjang', 'haw_par_villa', 'kent_ridge', 'one_north', 'buona_vista',
      'holland_village', 'farrer_road', 'botanic_gardens', 'caldecott', 'marymount',
    ],
  },
  {
    id: 'CE',
    name: '서클선(도비갓 지선)',
    color: '#FA9E0D',
    isLoop: false,
    stations: ['dhoby_ghaut', 'bras_basah', 'esplanade', 'promenade'],
  },
  {
    id: 'NS',
    name: '남북선',
    color: '#DC241F',
    isLoop: false,
    stations: [
      'bishan', 'braddell', 'toa_payoh', 'novena', 'newton', 'orchard',
      'somerset', 'dhoby_ghaut', 'city_hall', 'raffles_place', 'marina_bay',
    ],
  },
  {
    id: 'EW',
    name: '동서선',
    color: '#009530',
    isLoop: false,
    stations: [
      'buona_vista', 'commonwealth', 'queenstown', 'redhill', 'tiong_bahru',
      'outram_park', 'tanjong_pagar', 'raffles_place', 'city_hall', 'bugis',
      'lavender', 'kallang', 'aljunied', 'paya_lebar', 'eunos',
      'kembangan', 'bedok', 'tanah_merah', 'simei', 'tampines',
    ],
  },
  {
    id: 'NE',
    name: '북동선',
    color: '#9D00A4',
    isLoop: false,
    stations: [
      'harbourfront', 'outram_park', 'chinatown', 'clarke_quay', 'dhoby_ghaut',
      'little_india', 'farrer_park', 'boon_keng', 'potong_pasir', 'woodleigh', 'serangoon',
    ],
  },
  {
    id: 'DT',
    name: '다운타운선',
    color: '#005CBF',
    isLoop: false,
    stations: [
      'botanic_gardens', 'stevens', 'newton', 'little_india', 'rochor',
      'bugis', 'promenade', 'bayfront', 'downtown', 'telok_ayer',
      'chinatown', 'fort_canning', 'bencoolen', 'jalan_besar', 'bendemeer',
      'geylang_bahru', 'mattar', 'macpherson', 'ubi', 'kaki_bukit',
      'bedok_north', 'bedok_reservoir', 'tampines_west', 'tampines', 'tampines_east',
      'upper_changi', 'expo', 'xilin', 'sungei_bedok',
    ],
  },
  {
    id: 'TE',
    name: '톰슨-이스트코스트선',
    color: '#9D5B25',
    isLoop: false,
    stations: [
      'caldecott', 'stevens', 'napier', 'orchard_boulevard', 'orchard',
      'great_world', 'havelock', 'outram_park', 'maxwell', 'shenton_way',
      'marina_bay', 'marina_south', 'gardens_by_the_bay', 'tanjong_rhu', 'katong_park',
      'tanjong_katong', 'marine_parade', 'marine_terrace', 'siglap', 'bayshore',
      'bedok_south', 'sungei_bedok',
    ],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '탬피니스·베독', color: '#8B5A2B', stations: ['tampines', 'sungei_bedok', 'bedok'] },
  { id: 'B', name: '칼랑·게일랑', color: '#5BA4CF', stations: ['macpherson', 'kallang', 'tanjong_rhu'] },
  { id: 'C', name: '세랑군·파야레바', color: '#E06D94', stations: ['tai_seng', 'paya_lebar', 'serangoon'] },
  { id: 'D', name: '비샨·토아파요', color: '#F08C2E', stations: ['marymount', 'toa_payoh', 'bishan'] },
  { id: 'E', name: '서던 리지스·케펠', color: '#D94343', stations: ['labrador_park', 'kent_ridge', 'keppel'] },
  { id: 'F', name: '홀랜드·원노스', color: '#E8C53A', stations: ['one_north', 'buona_vista', 'holland_village'] },
  { id: 'G', name: '톰슨·노베나', color: '#3FA36C', stations: ['caldecott', 'stevens', 'novena'] },
  { id: 'H', name: '차이나타운·탄종파가', color: '#8E5AD1', stations: ['tiong_bahru', 'tanjong_pagar', 'chinatown'] },
  { id: 'I', name: '리틀 인디아·뉴턴', color: '#2F8F9D', stations: ['farrer_park', 'newton', 'little_india'] },
  { id: 'J', name: '오차드·탱글린', color: '#4A7BD0', stations: ['somerset', 'botanic_gardens', 'orchard'] },
  { id: 'K', name: '시빅 디스트릭트·부기스', color: '#3949AB', stations: ['bugis', 'promenade', 'city_hall'] },
  { id: 'L', name: '마리나 베이·래플스', color: '#1E2A78', stations: ['clarke_quay', 'raffles_place', 'bayfront'] },
];

/**
 * Deed ladder: prices follow Seoul's 3-station zones A–G, Moscow's H–J, Seoul's K (trimmed to 3)
 * and Moscow's top zone N as L. Tuned by scripts/balance-benchmark.ts (v1 → v2):
 * - all twelve zones have three stations, so monopolies complete early; every developed rent
 *   (1 facility and up) is scaled to 80% of the source ladder.
 * - the busiest Circle Line zones C (Serangoon · Paya Lebar) and E (Southern Ridges · Keppel)
 *   are softened a further 40%, the way Seoul softens its busy zones H and J.
 * - the top zones sit off the loop's busiest arc: Marina Bay is an interchange hub and L is
 *   Raffles Place · Bayfront · Clarke Quay.
 */
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  tampines: { kind: 'street', groupId: 'A', price: 60, rent: [1, 5, 15, 50, 90, 140], houseCost: 50 },
  sungei_bedok: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 30, 80, 145, 205], houseCost: 50 },
  bedok: { kind: 'street', groupId: 'A', price: 70, rent: [3, 10, 35, 110, 190, 260], houseCost: 50 },
  // Zone B
  macpherson: { kind: 'street', groupId: 'B', price: 90, rent: [4, 15, 45, 140, 210, 295], houseCost: 50 },
  kallang: { kind: 'street', groupId: 'B', price: 100, rent: [4, 15, 50, 150, 225, 310], houseCost: 50 },
  tanjong_rhu: { kind: 'street', groupId: 'B', price: 100, rent: [4, 15, 50, 150, 225, 310], houseCost: 50 },
  // Zone C
  tai_seng: { kind: 'street', groupId: 'C', price: 110, rent: [4, 15, 40, 120, 180, 250], houseCost: 50 },
  paya_lebar: { kind: 'street', groupId: 'C', price: 120, rent: [4, 15, 45, 135, 200, 265], houseCost: 50 },
  serangoon: { kind: 'street', groupId: 'C', price: 130, rent: [5, 20, 60, 175, 245, 300], houseCost: 50 },
  // Zone D
  marymount: { kind: 'street', groupId: 'D', price: 130, rent: [12, 50, 145, 430, 610, 735], houseCost: 100 },
  toa_payoh: { kind: 'street', groupId: 'D', price: 140, rent: [13, 50, 155, 470, 650, 780], houseCost: 100 },
  bishan: { kind: 'street', groupId: 'D', price: 140, rent: [13, 50, 155, 470, 650, 780], houseCost: 100 },
  // Zone E
  labrador_park: { kind: 'street', groupId: 'E', price: 150, rent: [8, 30, 90, 270, 375, 465], houseCost: 100 },
  kent_ridge: { kind: 'street', groupId: 'E', price: 160, rent: [8, 35, 105, 290, 405, 520], houseCost: 100 },
  keppel: { kind: 'street', groupId: 'E', price: 170, rent: [10, 40, 110, 305, 420, 535], houseCost: 100 },
  // Zone F
  one_north: { kind: 'street', groupId: 'F', price: 180, rent: [18, 70, 210, 570, 780, 990], houseCost: 100 },
  buona_vista: { kind: 'street', groupId: 'F', price: 180, rent: [18, 70, 210, 570, 780, 990], houseCost: 100 },
  holland_village: { kind: 'street', groupId: 'F', price: 190, rent: [20, 80, 210, 590, 795, 1005], houseCost: 100 },
  // Zone G
  caldecott: { kind: 'street', groupId: 'G', price: 200, rent: [26, 105, 280, 760, 1015, 1270], houseCost: 150 },
  stevens: { kind: 'street', groupId: 'G', price: 210, rent: [27, 110, 300, 830, 1075, 1310], houseCost: 150 },
  novena: { kind: 'street', groupId: 'G', price: 220, rent: [29, 115, 320, 895, 1120, 1345], houseCost: 150 },
  // Zone H
  tiong_bahru: { kind: 'street', groupId: 'H', price: 220, rent: [26, 105, 290, 785, 1040, 1290], houseCost: 150 },
  tanjong_pagar: { kind: 'street', groupId: 'H', price: 230, rent: [28, 110, 310, 850, 1095, 1330], houseCost: 150 },
  chinatown: { kind: 'street', groupId: 'H', price: 240, rent: [30, 120, 335, 905, 1135, 1360], houseCost: 150 },
  // Zone I
  farrer_park: { kind: 'street', groupId: 'I', price: 250, rent: [34, 135, 395, 985, 1210, 1430], houseCost: 150 },
  newton: { kind: 'street', groupId: 'I', price: 260, rent: [35, 140, 425, 1025, 1250, 1470], houseCost: 150 },
  little_india: { kind: 'street', groupId: 'I', price: 260, rent: [35, 140, 430, 1035, 1260, 1485], houseCost: 150 },
  // Zone J
  somerset: { kind: 'street', groupId: 'J', price: 280, rent: [38, 150, 450, 1080, 1320, 1560], houseCost: 200 },
  botanic_gardens: { kind: 'street', groupId: 'J', price: 290, rent: [40, 160, 470, 1120, 1360, 1600], houseCost: 200 },
  orchard: { kind: 'street', groupId: 'J', price: 300, rent: [42, 170, 500, 1150, 1410, 1630], houseCost: 200 },
  // Zone K
  bugis: { kind: 'street', groupId: 'K', price: 300, rent: [42, 170, 500, 1150, 1410, 1630], houseCost: 200 },
  promenade: { kind: 'street', groupId: 'K', price: 310, rent: [43, 185, 550, 1235, 1490, 1740], houseCost: 200 },
  city_hall: { kind: 'street', groupId: 'K', price: 330, rent: [48, 200, 590, 1310, 1570, 1825], houseCost: 200 },
  // Zone L
  clarke_quay: { kind: 'street', groupId: 'L', price: 350, rent: [56, 220, 640, 1425, 1695, 1970], houseCost: 200 },
  raffles_place: { kind: 'street', groupId: 'L', price: 370, rent: [66, 235, 690, 1570, 1875, 2190], houseCost: 200 },
  bayfront: { kind: 'street', groupId: 'L', price: 400, rent: [80, 255, 770, 1790, 2175, 2560], houseCost: 200 },

  // 4 interchange hubs: the three-line interchanges and the Sentosa / cruise gateway
  dhoby_ghaut: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  outram_park: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  harbourfront: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  marina_bay: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },

  // 2 landmarks
  stadium: { kind: 'landmark', price: 150, rent: [4, 10] },
  gardens_by_the_bay: { kind: 'landmark', price: 150, rent: [4, 10] },
};

/** Effects mirror the Moscow (and Beijing) deck 1:1 so card economics never skew the balance comparison */
const CARDS: CardSpec[] = [
  { id: 's-news-1', deck: 'news', title: '마리나 베이 카운트다운 연장 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 's-news-2', deck: 'news', title: '내셔널 데이 퍼레이드', text: '스타디움으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'stadium' } },
  { id: 's-news-3', deck: 'news', title: '가든 랩소디 빛 쇼', text: '가든스 바이 더 베이로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'gardens_by_the_bay' } },
  { id: 's-news-4', deck: 'news', title: '서클선 출근 대란', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 's-news-5', deck: 'news', title: '동서선 퇴근 대란', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 's-news-6', deck: 'news', title: 'F1 나이트 레이스 주말', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10억', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 's-news-7', deck: 'news', title: '교통카드 광고 계약', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 's-news-8', deck: 'news', title: '무인 운전 정시율 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 's-news-9', deck: 'news', title: '열대 스콜 서행 운전', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 's-news-10', deck: 'news', title: '낙뢰 경보 운행 중지', text: '운행 정지', effect: { do: 'jail' } },
  { id: 's-news-11', deck: 'news', title: '역사 냉방 설비 보강', text: '시설 1단계마다 25억, 복합역사마다 100억을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 's-news-12', deck: 'news', title: '크루즈 시즌 개막', text: '하버프런트로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'harbourfront' } },
  { id: 's-news-13', deck: 'news', title: '마리나 베이 샌즈 신작 쇼 개막', text: '베이프런트로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'bayfront' } },
  { id: 's-news-14', deck: 'news', title: '칼랑 강변 재개발 보조금', text: '150억을 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 's-news-15', deck: 'news', title: '육상교통 자문위원장 선출', text: '다른 운영사에 50억씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 's-news-16', deck: 'news', title: '열차 내 두리안 반입 과태료', text: '15억을 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 's-notice-1', deck: 'notice', title: '운임 체계 개편 승인', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 's-notice-2', deck: 'notice', title: '교통카드 정산 환급', text: '200억을 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 's-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 's-notice-4', deck: 'notice', title: '역사 상업 지분 매각', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 's-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 's-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 's-notice-7', deck: 'notice', title: '관광 패스 수익 배분', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 's-notice-8', deck: 'notice', title: '탄소세 환급', text: '20억을 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 's-notice-9', deck: 'notice', title: 'MRT 개통 기념일', text: '다른 운영사들에게서 10억씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 's-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 's-notice-11', deck: 'notice', title: '호커 센터 리모델링 분담금', text: '100억을 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 's-notice-12', deck: 'notice', title: '관제사 양성 교육', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 's-notice-13', deck: 'notice', title: 'RTS 링크 직결 운행 자문료', text: '25억을 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 's-notice-14', deck: 'notice', title: '배리어프리 개보수 명령', text: '시설 1단계마다 40억, 복합역사마다 115억을 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 's-notice-15', deck: 'notice', title: '깨끗한 역 평가 2위', text: '10억을 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 's-notice-16', deck: 'notice', title: '교통 기금 반환', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = 1.308;
const CENTER_LNG = 103.872;
/**
 * Near the equator a longitude degree is as long as a latitude degree, so both axes share a scale.
 * 330 (vs ~140–230 elsewhere) spreads the dense Civic District / CBD enough for readability; the
 * east wedge makes the board wider (x ≈ ±29) than the other maps.
 */
const SCALE_X = 330;
const SCALE_Z = 330;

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
 * Water geometry simplified (Douglas–Peucker, then hand-trimmed) from OpenStreetMap
 * (© OpenStreetMap contributors, ODbL): Singapore River and Kallang River waterway ways,
 * the Marina Reservoir multipolygon (Marina Bay + Kallang Basin, with the narrow Kallang
 * River finger left to the river ribbon), the mainland `natural=coastline` from Pasir Panjang
 * to Bedok, and the Sentosa / Pulau Brani coastlines.
 */
const SINGAPORE_RIVER_GEO: [number, number][] = [
  [1.2924, 103.8335],
  [1.2925, 103.8356],
  [1.2903, 103.8357],
  [1.2893, 103.8383],
  [1.2911, 103.8437],
  [1.2893, 103.845],
  [1.2897, 103.8483],
  [1.2862, 103.8513],
  [1.2881, 103.8544],
];
const KALLANG_RIVER_GEO: [number, number][] = [
  [1.3433, 103.8576],
  [1.3418, 103.858],
  [1.3366, 103.8643],
  [1.3333, 103.8648],
  [1.3293, 103.8638],
  [1.3246, 103.8672],
  [1.3184, 103.8676],
  [1.315, 103.8695],
  [1.313, 103.8689],
  [1.3107, 103.8704],
  [1.3078, 103.8701],
  [1.305, 103.868],
  [1.3042, 103.8686],
];
const MARINA_RESERVOIR_GEO: [number, number][] = [
  [1.2848, 103.8588],
  [1.2802, 103.8558],
  [1.281, 103.8546],
  [1.2822, 103.8546],
  [1.282, 103.853],
  [1.2849, 103.8536],
  [1.2869, 103.8548],
  [1.2889, 103.8545],
  [1.2888, 103.8573],
  [1.2876, 103.8588],
  [1.2877, 103.8602],
  [1.2887, 103.8602],
  [1.2888, 103.8647],
  [1.2976, 103.8641],
  [1.2993, 103.8649],
  [1.3013, 103.8675],
  [1.3031, 103.8676],
  [1.3041, 103.872],
  [1.3012, 103.8725],
  [1.2997, 103.8739],
  [1.2986, 103.8733],
  [1.2981, 103.8699],
  [1.2985, 103.8666],
  [1.2958, 103.866],
  [1.288, 103.869],
  [1.2822, 103.8737],
  [1.2805, 103.8715],
  [1.285, 103.8652],
  [1.2868, 103.8599],
  [1.2863, 103.8588],
];
/** Mainland southern coastline west → east, closed through the Singapore Strait */
const STRAIT_GEO: [number, number][] = [
  [1.29, 103.76],
  [1.2787, 103.7768],
  [1.2728, 103.7866],
  [1.2716, 103.7953],
  [1.2623, 103.8051],
  [1.2664, 103.8112],
  [1.262, 103.8244],
  [1.2674, 103.8321],
  [1.2676, 103.8394],
  [1.2655, 103.8443],
  [1.265, 103.8515],
  [1.269, 103.859],
  [1.2769, 103.8717],
  [1.2808, 103.8759],
  [1.2869, 103.8839],
  [1.2935, 103.8937],
  [1.2969, 103.9031],
  [1.3014, 103.9166],
  [1.3056, 103.9322],
  [1.3106, 103.9485],
  [1.3112, 103.9558],
  [1.3148, 103.9625],
  [1.3164, 103.9761],
  [1.23, 103.9761],
  [1.23, 103.76],
];
const SENTOSA_GEO: [number, number][] = [
  [1.2584, 103.823],
  [1.26, 103.8178],
  [1.2598, 103.8066],
  [1.2556, 103.8098],
  [1.2498, 103.8181],
  [1.2458, 103.8235],
  [1.2406, 103.8304],
  [1.2379, 103.8325],
  [1.2405, 103.8398],
  [1.2512, 103.8482],
  [1.2537, 103.8414],
  [1.2547, 103.8322],
  [1.2564, 103.8239],
];
const PULAU_BRANI_GEO: [number, number][] = [
  [1.2601, 103.8242],
  [1.2565, 103.8295],
  [1.2548, 103.8364],
  [1.2579, 103.8425],
  [1.2638, 103.8361],
  [1.2636, 103.8305],
];
const projectAll = (pts: [number, number][]): [number, number][] =>
  pts.map(([lat, lng]) => projectGeo(lat, lng));

const SINGAPORE_RIVER_WORLD = projectAll(SINGAPORE_RIVER_GEO);
const KALLANG_RIVER_WORLD = projectAll(KALLANG_RIVER_GEO);
const SINGAPORE_RIVER_WIDTH = 0.55;
const KALLANG_RIVER_WIDTH = 0.5;
const RIVERS: { pts: [number, number][]; width: number }[] = [
  { pts: SINGAPORE_RIVER_WORLD, width: SINGAPORE_RIVER_WIDTH },
  { pts: KALLANG_RIVER_WORLD, width: KALLANG_RIVER_WIDTH },
];
const MARINA_RESERVOIR_WORLD = projectAll(MARINA_RESERVOIR_GEO);
const STRAIT_WORLD = projectAll(STRAIT_GEO);
const WATER_BODIES: [number, number][][] = [MARINA_RESERVOIR_WORLD, STRAIT_WORLD];
const ISLANDS: { id: string; name: string; polygon: [number, number][] }[] = [
  { id: 'sentosa-island', name: 'Sentosa', polygon: projectAll(SENTOSA_GEO) },
  { id: 'pulau-brani-island', name: 'Pulau Brani', polygon: projectAll(PULAU_BRANI_GEO) },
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

function pointInPolygon(x: number, z: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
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
 * Move a node that the straight dot interpolation (or relaxation) dropped into Marina Bay,
 * the Kallang Basin or the strait back onto the nearest shore, `margin` world units inland.
 * Sentosa and Pulau Brani count as land.
 */
function pushOutOfWaterBodies(x: number, z: number, margin: number): [number, number] {
  let px = x;
  let pz = z;
  for (let pass = 0; pass < 4; pass++) {
    const body = WATER_BODIES.find(
      (poly) => pointInPolygon(px, pz, poly) && !ISLANDS.some((isl) => pointInPolygon(px, pz, isl.polygon))
    );
    let shoreDist = Infinity;
    let shoreX = px;
    let shoreZ = pz;
    for (const poly of WATER_BODIES) {
      for (let i = 0; i < poly.length; i++) {
        const [ax, az] = poly[i];
        const [bx, bz] = poly[(i + 1) % poly.length];
        const res = pointToSegmentDist(px, pz, ax, az, bx, bz);
        if (res.dist < shoreDist) {
          shoreDist = res.dist;
          shoreX = res.cx;
          shoreZ = res.cz;
        }
      }
    }
    if (!body && shoreDist >= margin) break;
    // Inland direction: away from the shore point when on land, towards and past it when in water
    let nx = px - shoreX;
    let nz = pz - shoreZ;
    const len = Math.hypot(nx, nz) || 1;
    nx /= len;
    nz /= len;
    if (body) {
      nx = -nx;
      nz = -nz;
    }
    px = shoreX + nx * margin;
    pz = shoreZ + nz * margin;
  }
  return [px, pz];
}

/**
 * Gameplay readability allowance (world units, applied last to the final x/z): dots ≤ 1.0,
 * cells ≤ 0.5. Render-only — topology and gameplay are untouched. Re-solve if CELL_GEO,
 * LINES_RAW, the projection or relaxation change; `tests/core.test.ts` checks every
 * Singapore node stays clear.
 */
export const SINGAPORE_READABILITY_NUDGES: Record<string, [number, number]> = {
  // Civic District: the Downtown Line's straight Chinatown → MacPherson run crosses the Dhoby Ghaut
  // spur right where Esplanade and Bencoolen are interpolated, and City Hall sits on that run
  esplanade: [0, 0.75],
  city_hall: [-0.28, -0.11],
  promenade: [-0.11, 0.28],
  // CBD / Tanjong Pagar: the Circle Line's Marina Bay → Keppel chord, the East–West Line and the
  // TEL's Maxwell / Shenton Way stops all funnel between Outram Park and Marina Bay
  marina_bay: [-0.49, 0.07],
  raffles_place: [-0.05, 0.09],
  telok_ayer: [-0.28, 0.28],
  outram_park: [0.05, 0.02],
  tanjong_pagar: [-0.24, -0.06],
  prince_edward_road: [0.39, 0.39],
  maxwell: [-0.1, -0.03],
  shenton_way: [0.05, 0],
  // Kallang sits next to the Downtown Line's Bendemeer → Geylang Bahru track
  kallang: [0.2, 0.03],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(SINGAPORE_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) throw new Error(`Singapore readability nudge for unknown station: ${id}`);
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildSingaporeStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    const [rx, rz] = pushOffRivers(cellCoords[id][0], cellCoords[id][1], 0.72);
    const [wx, wz] = pushOutOfWaterBodies(rx, rz, 0.6);
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: SINGAPORE_STATION_I18N[id],
      lat: info.lat,
      lng: info.lng,
      x: Number(wx.toFixed(3)),
      z: Number(wz.toFixed(3)),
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
        if (!dot) throw new Error(`Singapore dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        const rawX = st0.x + (st1.x - st0.x) * t;
        const rawZ = st0.z + (st1.z - st0.z) * t;
        const [rx, rz] = pushOffRivers(rawX, rawZ, 0.68);
        const [cx, cz] = pushOutOfWaterBodies(rx, rz, 0.45);
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: SINGAPORE_STATION_I18N[stId],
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

export const SINGAPORE_MAP: CityMapSpec = {
  id: 'singapore',
  name: '싱가포르',
  subtitle: '서클선 순환 + 5개 MRT 노선 · 42개 역',
  currencyUnit: '억',
  currency: { code: 'SGD', symbol: 'S$', unitValue: 100_000 },
  nativeLocale: 'en',
  i18n: SINGAPORE_MAP_I18N,
  operatorNames: SINGAPORE_OPERATOR_NAMES,
  geoCenter: { lat: 1.3, lng: 103.85 },
  bgm: {
    theme: 'singapore',
    // Three-act score (P-009); in-game act switching is still a development flag (?bgmflow)
    acts: { A: 'singaporeA', B: 'singaporeB', C: 'singaporeC' },
    actStyles: SINGAPORE_BGM_ACT_STYLES,
  },
  loopLineId: 'CC',
  lines: LINES_RAW.map((l) => ({ ...l, i18n: SINGAPORE_LINE_I18N[l.id] })),
  stations: buildSingaporeStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: SINGAPORE_ZONE_I18N[z.id] })),
  hqCandidates: ['serangoon', 'keppel', 'labrador_park', 'one_north', 'holland_village', 'marymount'],
  waterways: [
    {
      id: 'singapore-river',
      name: '싱가포르강',
      i18n: SINGAPORE_WATER_I18N['singapore-river'],
      points: SINGAPORE_RIVER_WORLD,
      width: SINGAPORE_RIVER_WIDTH,
    },
    {
      id: 'kallang-river',
      name: '칼랑강',
      i18n: SINGAPORE_WATER_I18N['kallang-river'],
      points: KALLANG_RIVER_WORLD,
      width: KALLANG_RIVER_WIDTH,
    },
  ],
  waterBodies: [
    {
      id: 'marina-reservoir',
      name: '마리나 저수지',
      i18n: SINGAPORE_WATER_I18N['marina-reservoir'],
      polygon: MARINA_RESERVOIR_WORLD,
    },
    {
      id: 'singapore-strait',
      name: '싱가포르 해협',
      i18n: SINGAPORE_WATER_I18N['singapore-strait'],
      polygon: STRAIT_WORLD,
    },
  ],
  islands: ISLANDS,
  // Rivers, Marina Reservoir, coastline and islands are simplified from OpenStreetMap (see SINGAPORE_RIVER_GEO).
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  cards: CARDS.map((c) => ({ ...c, i18n: SINGAPORE_CARD_I18N[c.id] })),
};
