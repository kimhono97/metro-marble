import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  TOKYO_CARD_I18N,
  TOKYO_LINE_I18N,
  TOKYO_MAP_I18N,
  TOKYO_OPERATOR_NAMES,
  TOKYO_BGM_ACT_STYLES,
  TOKYO_STATION_I18N,
  TOKYO_ZONE_I18N,
} from './tokyoI18n';

/**
 * Real-world latitude/longitude coordinates for 44 playable transfer stations
 * across JR Yamanote Loop + 10 interior Tokyo Metro / Toei / Chuo-Sobu lines.
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // JR Yamanote Loop (21 playable cells, clockwise)
  tokyo: { name: '도쿄', fullName: '도쿄', lat: 35.6812, lng: 139.7671 },
  yurakucho: { name: '유라쿠초', fullName: '유라쿠초', lat: 35.6751, lng: 139.7633 },
  shimbashi: { name: '신바시', fullName: '신바시', lat: 35.6664, lng: 139.7583 },
  hamamatsucho: { name: '하마마츠초', fullName: '하마마츠초', lat: 35.6556, lng: 139.7567 },
  tamachi: { name: '타마치', fullName: '타마치', lat: 35.6457, lng: 139.7476 },
  shinagawa: { name: '시나가와', fullName: '시나가와', lat: 35.6285, lng: 139.7388 },
  osaki: { name: '오사키', fullName: '오사키', lat: 35.6197, lng: 139.7285 },
  gotanda: { name: '고탄다', fullName: '고탄다', lat: 35.6264, lng: 139.7234 },
  meguro: { name: '메구로', fullName: '메구로', lat: 35.6340, lng: 139.7158 },
  ebisu: { name: '에비스', fullName: '에비스', lat: 35.6467, lng: 139.7101 },
  shibuya: { name: '시부야', fullName: '시부야', lat: 35.6580, lng: 139.7016 },
  harajuku: { name: '하라주쿠', fullName: '하라주쿠', lat: 35.6702, lng: 139.7027 },
  yoyogi: { name: '요요기', fullName: '요요기', lat: 35.6831, lng: 139.7020 },
  shinjuku: { name: '신주쿠', fullName: '신주쿠', lat: 35.6896, lng: 139.7006 },
  takadanobaba: { name: '타카다노바바', fullName: '타카다노바바', lat: 35.7123, lng: 139.7038 },
  ikebukuro: { name: '이케부쿠로', fullName: '이케부쿠로', lat: 35.7295, lng: 139.7109 },
  sugamo: { name: '스가모', fullName: '스가모', lat: 35.7335, lng: 139.7393 },
  komagome: { name: '코마고메', fullName: '코마고메', lat: 35.7365, lng: 139.7469 },
  nishinippori: { name: '니시닛포리', fullName: '니시닛포리', lat: 35.7321, lng: 139.7668 },
  ueno: { name: '우에노', fullName: '우에노', lat: 35.7141, lng: 139.7774 },
  akihabara: { name: '아키하바라', fullName: '아키하바라', lat: 35.6984, lng: 139.7731 },
  kanda: { name: '칸다', fullName: '칸다', lat: 35.6917, lng: 139.7709 },

  // Interior Transfer Stations (23 playable cells)
  omotesando: { name: '오모테산도', fullName: '오모테산도', lat: 35.6652, lng: 139.7123 },
  aoyama1: { name: '아오야마1초메', fullName: '아오야마1초메', lat: 35.6728, lng: 139.7241 },
  roppongi: { name: '롯폰기', fullName: '롯폰기', lat: 35.6628, lng: 139.7314 },
  azabujuban: { name: '아자부주반', fullName: '아자부주반', lat: 35.6547, lng: 139.7370 },
  akasakamitsuke: { name: '아카사카미츠케', fullName: '아카사카미츠케', lat: 35.6770, lng: 139.7370 },
  tameikesanno: { name: '타메이케산노', fullName: '타메이케산노', lat: 35.6736, lng: 139.7414 },
  nagatacho: { name: '나가타초', fullName: '나가타초', lat: 35.6787, lng: 139.7402 },
  kokkaigijidomae: { name: '국회의사당앞', fullName: '국회의사당앞', lat: 35.6748, lng: 139.7453 },
  kasumigaseki: { name: '카스미가세키', fullName: '카스미가세키', lat: 35.6739, lng: 139.7510 },
  hibiya: { name: '히비야', fullName: '히비야', lat: 35.6750, lng: 139.7596 },
  ginza: { name: '긴자', fullName: '긴자', lat: 35.6712, lng: 139.7650 },
  nihombashi: { name: '니혼바시', fullName: '니혼바시', lat: 35.6824, lng: 139.7736 },
  kayabacho: { name: '카야바초', fullName: '카야바초', lat: 35.6803, lng: 139.7800 },
  otemachi: { name: '오테마치', fullName: '오테마치', lat: 35.6848, lng: 139.7661 },
  shinjuku3: { name: '신주쿠3초메', fullName: '신주쿠3초메', lat: 35.6908, lng: 139.7047 },
  yotsuya: { name: '요츠야', fullName: '요츠야', lat: 35.6860, lng: 139.7302 },
  ichigaya: { name: '이치가야', fullName: '이치가야', lat: 35.6911, lng: 139.7356 },
  iidabashi: { name: '이이다바시', fullName: '이이다바시', lat: 35.7021, lng: 139.7450 },
  kudanshita: { name: '쿠단시타', fullName: '쿠단시타', lat: 35.6955, lng: 139.7513 },
  jimbocho: { name: '진보초', fullName: '진보초', lat: 35.6959, lng: 139.7576 },
  ochanomizu: { name: '오차노미즈', fullName: '오차노미즈', lat: 35.6998, lng: 139.7652 },
  hongo3: { name: '혼고3초메', fullName: '혼고3초메', lat: 35.7068, lng: 139.7600 },
  korakuen: { name: '코라쿠엔', fullName: '코라쿠엔', lat: 35.7077, lng: 139.7519 },

  // East Tokyo / Across Sumida River (7 playable transfer hubs)
  asakusa: { name: '아사쿠사', fullName: '아사쿠사', lat: 35.7118, lng: 139.7960 },
  oshiage: { name: '오시아게', fullName: '오시아게', lat: 35.7107, lng: 139.8145 },
  kinshicho: { name: '긴시초', fullName: '긴시초', lat: 35.6967, lng: 139.8141 },
  morishita: { name: '모리시타', fullName: '모리시타', lat: 35.6881, lng: 139.8005 },
  kiyosumishirakawa: { name: '기요스미시라카와', fullName: '기요스미시라카와', lat: 35.6808, lng: 139.8015 },
  monzennakacho: { name: '몬젠나카초', fullName: '몬젠나카초', lat: 35.6718, lng: 139.7975 },
  tsukishima: { name: '츠키시마', fullName: '츠키시마', lat: 35.6642, lng: 139.7848 },

  // Tokyo Bay Coastal Loop (Yurikamome & Rinkai)
  shiodome: { name: '시오도메', fullName: '시오도메', lat: 35.6626, lng: 139.7604 },
  toyosu: { name: '토요스', fullName: '토요스', lat: 35.6550, lng: 139.7960 },
  odaiba: { name: '오다이바', fullName: '오다이바', lat: 35.6278, lng: 139.7785 },
  ariake: { name: '아리아케', fullName: '아리아케', lat: 35.6345, lng: 139.7932 },
};

const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'JY',
    name: '야마노테선',
    color: '#80C241',
    isLoop: true,
    stations: [
      'tokyo', 'yurakucho', 'shimbashi', 'hamamatsucho', 'tamachi', 'takanawagw',
      'shinagawa', 'osaki', 'gotanda', 'meguro', 'ebisu', 'shibuya',
      'harajuku', 'yoyogi', 'shinjuku', 'shinokubo', 'takadanobaba', 'mejiro',
      'ikebukuro', 'otsuka', 'sugamo', 'komagome', 'tabata', 'nishinippori',
      'nippori', 'uguisudani', 'ueno', 'okachimachi', 'akihabara', 'kanda',
    ],
  },
  {
    id: 'G',
    name: '긴자선',
    color: '#FF9500',
    isLoop: false,
    stations: [
      'shibuya', 'omotesando', 'gaiemmae', 'aoyama1', 'akasakamitsuke', 'tameikesanno',
      'toranomon', 'shimbashi', 'ginza', 'kyobashi', 'nihombashi', 'mitsukoshimae',
      'kanda', 'suehirocho', 'uenohirokoji', 'ueno', 'inaricho', 'tawaramachi', 'asakusa',
    ],
  },
  {
    id: 'M',
    name: '마루노우치선',
    color: '#F62E36',
    isLoop: false,
    stations: [
      'shinjuku', 'shinjuku3', 'shinjukugyoemmae', 'yotsuya3', 'yotsuya', 'akasakamitsuke',
      'kokkaigijidomae', 'kasumigaseki', 'ginza', 'tokyo', 'otemachi', 'awajicho',
      'ochanomizu', 'hongo3', 'korakuen', 'myogadani', 'shinotsuka', 'ikebukuro',
    ],
  },
  {
    id: 'H',
    name: '히비야선',
    color: '#B5B5AC',
    isLoop: false,
    stations: [
      'ebisu', 'hiroo', 'roppongi', 'kamiyacho', 'toranomonhills', 'kasumigaseki',
      'hibiya', 'ginza', 'higashiginza', 'tsukiji', 'hatchobori', 'kayabacho',
      'ningyocho', 'kodemmacho', 'akihabara', 'nakaokachimachi', 'ueno',
    ],
  },
  {
    id: 'C',
    name: '치요다선',
    color: '#00BB85',
    isLoop: false,
    stations: [
      'harajuku', 'omotesando', 'nogizaka', 'akasaka', 'kokkaigijidomae', 'kasumigaseki',
      'hibiya', 'nijubashimae', 'otemachi', 'shinochanomizu', 'yushima', 'nezu',
      'sendagi', 'nishinippori',
    ],
  },
  {
    id: 'Z',
    name: '한조몬선',
    color: '#8F76D6',
    isLoop: false,
    stations: [
      'shibuya', 'omotesando', 'aoyama1', 'nagatacho', 'hanzomon', 'kudanshita',
      'jimbocho', 'otemachi', 'mitsukoshimae', 'suitengumae', 'kiyosumishirakawa',
      'sumiyoshi', 'kinshicho', 'oshiage',
    ],
  },
  {
    id: 'N',
    name: '남보쿠선',
    color: '#00AC9B',
    isLoop: false,
    stations: [
      'meguro', 'shirokanedai', 'shirokanetakanawa', 'azabujuban', 'roppongi1', 'tameikesanno',
      'nagatacho', 'yotsuya', 'ichigaya', 'iidabashi', 'korakuen', 'todaimae',
      'honkomagome', 'komagome',
    ],
  },
  {
    id: 'Y',
    name: '유라쿠초선',
    color: '#C1A470',
    isLoop: false,
    stations: [
      'ikebukuro', 'higashiikebukuro', 'gokokuji', 'edogawabashi', 'iidabashi',
      'ichigaya', 'kojimachi', 'nagatacho', 'sakuradamon', 'yurakucho',
      'ginza1', 'shintomicho', 'tsukishima', 'toyosu',
    ],
  },
  {
    id: 'T',
    name: '토자이선',
    color: '#009BBF',
    isLoop: false,
    stations: [
      'takadanobaba', 'waseda', 'kagurazaka', 'iidabashi', 'kudanshita',
      'takebashi', 'otemachi', 'nihombashi', 'kayabacho', 'monzennakacho',
    ],
  },
  {
    id: 'A',
    name: '아사쿠사선',
    color: '#E85298',
    isLoop: false,
    stations: [
      'gotanda', 'takanawadai', 'sengakuji', 'tamachi', 'hamamatsucho', 'shimbashi',
      'higashiginza', 'takaracho', 'nihombashi', 'ningyocho', 'higashinihombashi',
      'asakusabashi', 'kuramae', 'asakusa', 'honjoazumabashi', 'oshiage',
    ],
  },
  {
    id: 'Ew',
    name: '오에도선(서)',
    color: '#B6007A',
    isLoop: false,
    stations: [
      'hamamatsucho', 'akabanebashi', 'azabujuban', 'roppongi', 'aoyama1', 'kokuritsukyogijo',
      'yoyogi', 'shinjuku', 'higashishinjuku', 'wakamatsukawada', 'ushigomeyanagicho',
      'ushigomekagurazaka', 'iidabashi', 'korakuen', 'hongo3', 'ueno',
    ],
  },
  {
    id: 'Ee',
    name: '오에도선(동)',
    color: '#B6007A',
    isLoop: false,
    stations: [
      'hamamatsucho', 'shiodome', 'tsukijishijo', 'kachidoki', 'tsukishima',
      'monzennakacho', 'kiyosumishirakawa', 'morishita', 'ryogoku', 'kuramae',
      'shinokachimachi', 'ueno',
    ],
  },
  {
    id: 'I',
    name: '미타선',
    color: '#0079C2',
    isLoop: false,
    stations: [
      'meguro', 'shirokanedai', 'shirokanetakanawa', 'tamachi', 'shibakoen', 'onarimon',
      'uchisaiwaicho', 'hibiya', 'otemachi', 'jimbocho', 'suidobashi', 'korakuen',
      'hakusan', 'sengoku', 'sugamo',
    ],
  },
  {
    id: 'S',
    name: '신주쿠선',
    color: '#6CBB5A',
    isLoop: false,
    stations: [
      'shinjuku', 'shinjuku3', 'akebonobashi', 'ichigaya', 'kudanshita',
      'jimbocho', 'ogawamachi', 'akihabara', 'bakuroyokoyama', 'hamacho', 'morishita',
    ],
  },
  {
    id: 'JB',
    name: '주오·소부선',
    color: '#FFD400',
    isLoop: false,
    stations: [
      'shinjuku', 'yoyogi', 'sendagaya', 'shinanomachi', 'yotsuya',
      'ichigaya', 'iidabashi', 'suidobashi', 'ochanomizu', 'akihabara',
      'asakusabashi', 'ryogoku', 'kinshicho',
    ],
  },
  {
    id: 'U',
    name: '유리카모메',
    color: '#0099CC',
    isLoop: false,
    stations: [
      'shimbashi', 'shiodome', 'takeshiba', 'hinode', 'shibaurafuto',
      'odaiba', 'daiba', 'telecomcenter', 'aomi', 'tokyobigsight',
      'ariake', 'shijomae', 'shintoyosu', 'toyosu',
    ],
  },
  {
    id: 'R',
    name: '린카이선',
    color: '#00418E',
    isLoop: false,
    stations: ['osaki', 'oimachi', 'shinagawaseaside', 'tennozu', 'odaiba', 'ariake'],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '스가모·북부', color: '#8B5A2B', stations: ['komagome', 'sugamo', 'nishinippori'] },
  { id: 'B', name: '고탄다·메구로', color: '#5BA4CF', stations: ['osaki', 'gotanda', 'meguro', 'tamachi'] },
  { id: 'C', name: '분쿄·오차노미즈', color: '#E06D94', stations: ['hongo3', 'korakuen', 'ochanomizu'] },
  { id: 'D', name: '이이다바시·쿠단', color: '#F08C2E', stations: ['iidabashi', 'ichigaya', 'kudanshita'] },
  { id: 'E', name: '칸다·아키하바라', color: '#D94343', stations: ['jimbocho', 'kanda', 'akihabara'] },
  { id: 'F', name: '시나가와·베이', color: '#E8C53A', stations: ['hamamatsucho', 'shimbashi', 'shinagawa'] },
  { id: 'G', name: '요츠야·신주쿠동', color: '#3FA36C', stations: ['yoyogi', 'yotsuya', 'shinjuku3'] },
  { id: 'H', name: '하라주쿠·오모테산도', color: '#8E5AD1', stations: ['takadanobaba', 'ebisu', 'harajuku', 'omotesando'] },
  { id: 'I', name: '롯폰기·아자부', color: '#2F8F9D', stations: ['azabujuban', 'aoyama1', 'roppongi'] },
  { id: 'J', name: '아카사카·나가타초', color: '#4A7BD0', stations: ['tameikesanno', 'akasakamitsuke', 'nagatacho', 'kokkaigijidomae'] },
  { id: 'K', name: '마루노우치·히비야', color: '#3949AB', stations: ['kasumigaseki', 'yurakucho', 'hibiya'] },
  { id: 'L', name: '긴자·니혼바시', color: '#1E2A78', stations: ['kayabacho', 'nihombashi', 'ginza'] },
  { id: 'M', name: '스미다·몬젠', color: '#0EA5E9', stations: ['morishita', 'kiyosumishirakawa', 'monzennakacho', 'tsukishima'] },
  { id: 'N', name: '아사쿠사·스카이트리', color: '#EC4899', stations: ['kinshicho', 'asakusa', 'oshiage'] },
  { id: 'O', name: '오다이바·토요스', color: '#06B6D4', stations: ['shiodome', 'toyosu', 'ariake', 'odaiba'] },
];

const DEEDS: Record<string, DeedSpec> = {
  komagome: { kind: 'street', groupId: 'A', price: 60, rent: [1, 5, 20, 65, 110, 175], houseCost: 50 },
  sugamo: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 35, 100, 180, 255], houseCost: 50 },
  nishinippori: { kind: 'street', groupId: 'A', price: 70, rent: [3, 15, 45, 135, 235, 325], houseCost: 50 },
  osaki: { kind: 'street', groupId: 'B', price: 85, rent: [4, 18, 50, 160, 250, 350], houseCost: 50 },
  gotanda: { kind: 'street', groupId: 'B', price: 90, rent: [4, 20, 55, 175, 265, 370], houseCost: 50 },
  meguro: { kind: 'street', groupId: 'B', price: 100, rent: [4, 20, 65, 190, 280, 385], houseCost: 50 },
  tamachi: { kind: 'street', groupId: 'B', price: 100, rent: [4, 20, 65, 190, 280, 385], houseCost: 50 },
  hongo3: { kind: 'street', groupId: 'C', price: 110, rent: [6, 30, 85, 255, 380, 520], houseCost: 50 },
  korakuen: { kind: 'street', groupId: 'C', price: 120, rent: [7, 35, 95, 280, 420, 550], houseCost: 50 },
  ochanomizu: { kind: 'street', groupId: 'C', price: 130, rent: [8, 40, 120, 360, 510, 630], houseCost: 50 },
  iidabashi: { kind: 'street', groupId: 'D', price: 130, rent: [12, 60, 180, 540, 760, 920], houseCost: 100 },
  ichigaya: { kind: 'street', groupId: 'D', price: 140, rent: [13, 65, 195, 585, 810, 975], houseCost: 100 },
  kudanshita: { kind: 'street', groupId: 'D', price: 140, rent: [13, 65, 195, 585, 810, 975], houseCost: 100 },
  jimbocho: { kind: 'street', groupId: 'E', price: 150, rent: [13, 65, 190, 565, 785, 970], houseCost: 100 },
  kanda: { kind: 'street', groupId: 'E', price: 160, rent: [14, 70, 215, 600, 840, 1080], houseCost: 100 },
  akihabara: { kind: 'street', groupId: 'E', price: 170, rent: [16, 80, 230, 635, 875, 1115], houseCost: 100 },
  hamamatsucho: { kind: 'street', groupId: 'F', price: 180, rent: [18, 90, 260, 715, 975, 1235], houseCost: 100 },
  shimbashi: { kind: 'street', groupId: 'F', price: 180, rent: [18, 90, 260, 715, 975, 1235], houseCost: 100 },
  shinagawa: { kind: 'street', groupId: 'F', price: 190, rent: [20, 100, 265, 735, 995, 1255], houseCost: 100 },
  yoyogi: { kind: 'street', groupId: 'G', price: 200, rent: [26, 130, 350, 950, 1270, 1590], houseCost: 150 },
  yotsuya: { kind: 'street', groupId: 'G', price: 210, rent: [27, 135, 375, 1040, 1345, 1640], houseCost: 150 },
  shinjuku3: { kind: 'street', groupId: 'G', price: 220, rent: [29, 145, 400, 1120, 1400, 1680], houseCost: 150 },
  takadanobaba: { kind: 'street', groupId: 'H', price: 220, rent: [14, 70, 200, 560, 700, 840], houseCost: 150 },
  ebisu: { kind: 'street', groupId: 'H', price: 220, rent: [14, 70, 210, 570, 710, 850], houseCost: 150 },
  harajuku: { kind: 'street', groupId: 'H', price: 240, rent: [16, 80, 230, 590, 730, 870], houseCost: 150 },
  omotesando: { kind: 'street', groupId: 'H', price: 260, rent: [35, 175, 530, 1280, 1560, 1840], houseCost: 150 },
  azabujuban: { kind: 'street', groupId: 'I', price: 250, rent: [34, 170, 495, 1230, 1510, 1790], houseCost: 150 },
  aoyama1: { kind: 'street', groupId: 'I', price: 260, rent: [35, 175, 530, 1280, 1560, 1840], houseCost: 150 },
  roppongi: { kind: 'street', groupId: 'I', price: 260, rent: [35, 175, 535, 1295, 1575, 1855], houseCost: 150 },
  tameikesanno: { kind: 'street', groupId: 'J', price: 280, rent: [19, 95, 280, 670, 810, 950], houseCost: 200 },
  akasakamitsuke: { kind: 'street', groupId: 'J', price: 290, rent: [20, 100, 295, 690, 840, 980], houseCost: 200 },
  nagatacho: { kind: 'street', groupId: 'J', price: 300, rent: [21, 105, 310, 715, 875, 1015], houseCost: 200 },
  kokkaigijidomae: { kind: 'street', groupId: 'J', price: 300, rent: [42, 210, 625, 1440, 1760, 2040], houseCost: 200 },
  kasumigaseki: { kind: 'street', groupId: 'K', price: 310, rent: [43, 230, 690, 1545, 1865, 2175], houseCost: 200 },
  yurakucho: { kind: 'street', groupId: 'K', price: 330, rent: [48, 250, 735, 1640, 1960, 2280], houseCost: 200 },
  hibiya: { kind: 'street', groupId: 'K', price: 330, rent: [50, 260, 760, 1690, 2010, 2320], houseCost: 200 },
  kayabacho: { kind: 'street', groupId: 'L', price: 340, rent: [54, 270, 785, 1735, 2055, 2375], houseCost: 200 },
  nihombashi: { kind: 'street', groupId: 'L', price: 370, rent: [66, 295, 865, 1960, 2345, 2735], houseCost: 200 },
  ginza: { kind: 'street', groupId: 'L', price: 400, rent: [80, 320, 960, 2240, 2720, 3200], houseCost: 200 },
  morishita: { kind: 'street', groupId: 'M', price: 150, rent: [13, 65, 190, 565, 785, 970], houseCost: 100 },
  kiyosumishirakawa: { kind: 'street', groupId: 'M', price: 160, rent: [14, 70, 215, 600, 840, 1080], houseCost: 100 },
  monzennakacho: { kind: 'street', groupId: 'M', price: 170, rent: [16, 80, 230, 635, 875, 1115], houseCost: 100 },
  tsukishima: { kind: 'street', groupId: 'M', price: 180, rent: [18, 90, 260, 715, 975, 1235], houseCost: 100 },
  kinshicho: { kind: 'street', groupId: 'N', price: 190, rent: [20, 100, 280, 760, 1040, 1300], houseCost: 100 },
  asakusa: { kind: 'street', groupId: 'N', price: 210, rent: [24, 120, 340, 920, 1240, 1550], houseCost: 100 },
  oshiage: { kind: 'street', groupId: 'N', price: 220, rent: [26, 130, 370, 980, 1310, 1630], houseCost: 150 },
  shiodome: { kind: 'street', groupId: 'O', price: 180, rent: [18, 90, 260, 720, 980, 1240], houseCost: 100 },
  toyosu: { kind: 'street', groupId: 'O', price: 190, rent: [20, 100, 285, 780, 1060, 1320], houseCost: 100 },
  ariake: { kind: 'street', groupId: 'O', price: 200, rent: [22, 110, 310, 840, 1120, 1400], houseCost: 100 },
  odaiba: { kind: 'street', groupId: 'O', price: 220, rent: [26, 130, 360, 960, 1280, 1600], houseCost: 100 },

  // 4 Major Transfer Hubs
  tokyo: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  shinjuku: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  shibuya: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  ikebukuro: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },

  // 2 Landmarks
  ueno: { kind: 'landmark', price: 150, rent: [4, 10] },
  otemachi: { kind: 'landmark', price: 150, rent: [4, 10] },
};

const CARDS: CardSpec[] = [
  { id: 't-news-1', deck: 'news', title: '골든위크 특별 수송', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 't-news-2', deck: 'news', title: '오다이바 불꽃축제', text: '오다이바로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'odaiba' } },
  { id: 't-news-3', deck: 'news', title: '아사쿠사 산자마츠리', text: '아사쿠사로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'asakusa' } },
  { id: 't-news-4', deck: 'news', title: '야마노테 출근 대란', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 't-news-5', deck: 'news', title: '야마노테 출근 대란', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 't-news-6', deck: 'news', title: '우에노 벚꽃 만개', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10억', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 't-news-7', deck: 'news', title: '역사 디지털 사이니지 계약', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 't-news-8', deck: 'news', title: '정시 운행 최우수상', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 't-news-9', deck: 'news', title: '신호 점검 지연', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 't-news-10', deck: 'news', title: '긴급 선로 점검', text: '운행 정지', effect: { do: 'jail' } },
  { id: 't-news-11', deck: 'news', title: '내진 보강 공사', text: '시설 1단계마다 25억, 복합역사마다 100억을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 't-news-12', deck: 'news', title: '신칸센 연계 특급', text: '도쿄역으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'tokyo' } },
  { id: 't-news-13', deck: 'news', title: '긴자 쇼핑 특구 호황', text: '긴자로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'ginza' } },
  { id: 't-news-14', deck: 'news', title: '도심 재개발 보조금', text: '150억을 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 't-news-15', deck: 'news', title: '도쿄 철도협의회 의장 선출', text: '다른 운영사에 50억씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 't-news-16', deck: 'news', title: '과속 운행 과태료', text: '15억을 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 't-notice-1', deck: 'notice', title: '운임 개편 승인', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 't-notice-2', deck: 'notice', title: 'IC카드 정산 환급', text: '200억을 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 't-notice-3', deck: 'notice', title: '정밀 안전 점검', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 't-notice-4', deck: 'notice', title: '역세권 지분 매각', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 't-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 't-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 't-notice-7', deck: 'notice', title: '관광 패스 수익 배분', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 't-notice-8', deck: 'notice', title: '지방세 환급', text: '20억을 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 't-notice-9', deck: 'notice', title: '개통 기념일', text: '다른 운영사들에게서 10억씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 't-notice-10', deck: 'notice', title: '재해 보험 만기', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 't-notice-11', deck: 'notice', title: '홈도어 설치 의무', text: '100억을 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 't-notice-12', deck: 'notice', title: '기관사 양성 교육', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 't-notice-13', deck: 'notice', title: '해외 철도 자문료', text: '25억을 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 't-notice-14', deck: 'notice', title: '배리어프리 개보수 명령', text: '시설 1단계마다 40억, 복합역사마다 115억을 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 't-notice-15', deck: 'notice', title: '친절 역 평가 2위', text: '10억을 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 't-notice-16', deck: 'notice', title: '공공기금 출자금 반환', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = 35.682;
const CENTER_LNG = 139.754;
const SCALE_X = 290;
const SCALE_Z = 255;

function projectGeo(lat: number, lng: number): [number, number] {
  return [(lng - CENTER_LNG) * SCALE_X, -(lat - CENTER_LAT) * SCALE_Z];
}

function relaxCellPositions(
  positions: Record<string, [number, number]>,
  minDist = 2.65,
  iterations = 100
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
    // Gentle spring toward real geography early on, then release for clean zero-overlap finish
    if (iter < iterations - 25) {
      for (const k of keys) {
        positions[k][0] += (orig[k][0] - positions[k][0]) * 0.025;
        positions[k][1] += (orig[k][1] - positions[k][1]) * 0.025;
      }
    }
  }
}

/**
 * Sumida River (隅田川) flowing south into the mouth of Tokyo Bay (stops cleanly at bay shore).
 * Upstream it continues past Senju and Oku to the Iwabuchi sluice, where it leaves the Arakawa, and
 * follows the Arakawa off the north-west edge of the board so the river never ends mid-ground.
 */
const SUMIDA_RIVER_GEO: [number, number][] = [
  // Off the board: Arakawa upstream → Iwabuchi sluice → Oku → Senju Ohashi
  [35.850, 139.650],
  [35.830, 139.670],
  [35.805, 139.700],
  [35.787, 139.722],
  [35.776, 139.735],
  [35.763, 139.752],
  [35.752, 139.772],
  [35.744, 139.797],
  [35.740, 139.808],
  [35.722, 139.804],
  [35.710, 139.802],
  [35.698, 139.794],
  [35.686, 139.791],
  [35.674, 139.789],
  [35.662, 139.776],
];
const SUMIDA_WORLD: [number, number][] = SUMIDA_RIVER_GEO.map(([lat, lng]) => projectGeo(lat, lng));
const SUMIDA_WIDTH = 1.2;

/**
 * Tokyo Bay (東京湾) water body polygon — a hand-drawn approximation placed directly in world units.
 * Public map imagery was only looked at as a visual reference for the general outline; no
 * coordinates or geometry were extracted or traced from any map service.
 * - East of Toyosu and Ariake the station layout matches real geography, so the Koto reclaimed land
 *   (Shinonome, Tatsumi, Shinkiba, Wakasu) follows the real projected shore and stays land.
 * - The western waterfront (Takeshiba, Hinode, Shibaura) is fitted to the relaxed Yurikamome
 *   stations, which sit a few units east of their real positions, with the Shinagawa and Oi wharf
 *   piers and the Keihin canal instead of one straight shore.
 * - The polygon runs past the edge of the board to the south and east.
 */
const TOKYO_BAY_POLYGON: [number, number][] = [
  [1.0, 35.0],  // off the board, south-west
  [1.4, 26.0],  // Oi wharf, south
  [2.7, 23.0],  // Oi wharf, south-east corner
  [2.8, 19.0],  // Oi wharf, east quay
  [2.2, 18.2],  // Oi wharf, north-east corner
  [1.3, 17.8],  // Keihin canal mouth
  [1.5, 17.1],  // Shinagawa wharf, south-east
  [1.9, 16.6],  // Shinagawa wharf, east quay
  [1.8, 15.6],  // Shinagawa wharf, facing Tennozu Isle
  [1.6, 14.0],  // Shinagawa-Tennozu canal basin
  [3.2, 13.4],  // Konan / Shibaura south shore
  [4.8, 12.9],  // south cove beneath Shibaurafuto pier
  [6.7, 12.1],  // tip of Shibaura pier (Rainbow Bridge west approach)
  [5.8, 9.6],   // east edge of Hinode
  [4.6, 7.3],   // east edge of Takeshiba
  [5.4, 6.2],   // Hamarikyu / Tsukiji waterfront
  [6.4, 5.1],   // Sumida River mouth
  [7.8, 3.6],   // north canal above Tsukishima
  [10.8, 4.1],  // Etchujima
  [12.4, 4.5],  // Shiomi canal, north of Toyosu
  [13.8, 4.9],  // Shinonome canal, north end
  [14.4, 6.3],  // Shinonome canal (east of Toyosu)
  [14.3, 9.0],  // Shinonome canal
  [14.1, 11.0], // Shinonome canal (east of Ariake)
  [14.6, 12.3], // Shinonome, south tip
  [16.2, 11.6], // Tatsumi, south shore
  [17.3, 11.1], // Tatsumi, south tip
  [19.5, 11.3], // Shinkiba, south shore
  [22.0, 11.6], // Shinkiba, south-east
  [23.2, 12.4], // Wakasu, west shore
  [23.6, 15.0], // Wakasu, west shore
  [24.6, 18.0], // Wakasu, south tip
  [25.6, 17.8], // Wakasu, south tip
  [26.0, 14.0], // Wakasu, east shore
  [27.5, 12.0], // Arakawa mouth
  [31.0, 11.0], // Kasai Rinkai Park shore
  [45.0, 11.0], // off the board, east
  [45.0, 35.0], // off the board, south-east
];

/**
 * Imperial Palace moat (皇居の濠) as a stylised rounded rectangle drawn directly in world units.
 * The relaxed station positions leave a gap between Takebashi (north), Sakuradamon (south),
 * Nijubashimae (east) and Hanzomon (west); the ring sits inside it with clear water to every
 * station, so it is flatter east-west than the real palace grounds.
 */
function roundedRectRing(x0: number, z0: number, x1: number, z1: number, r: number): [number, number][] {
  const corners: Array<[number, number, number]> = [
    [x1 - r, z0 + r, -Math.PI / 2], // north-east
    [x1 - r, z1 - r, 0], // south-east
    [x0 + r, z1 - r, Math.PI / 2], // south-west
    [x0 + r, z0 + r, Math.PI], // north-west
  ];
  const pts: [number, number][] = [];
  for (const [cx, cz, start] of corners) {
    for (let k = 0; k <= 3; k++) {
      const a = start + (k / 3) * (Math.PI / 2);
      pts.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]);
    }
  }
  pts.push(pts[0]);
  return pts;
}
const PALACE_MOAT: [number, number][] = roundedRectRing(-2.3, -1.95, 0.9, -0.6, 0.4);
const PALACE_MOAT_WIDTH = 0.35;

/** Shinobazu Pond (不忍池) by Ueno, as a small ellipse */
const SHINOBAZU_POND: [number, number][] = Array.from({ length: 14 }, (_, k) => {
  const a = (2 * Math.PI * k) / 14;
  return projectGeo(35.712 + 0.0016 * Math.sin(a), 139.77 + 0.002 * Math.cos(a));
});

/**
 * Reclaimed islands in Tokyo Bay, hand-drawn in world units as simplified shapes that echo the
 * area's diagonal canal grid (same provenance as TOKYO_BAY_POLYGON above): Tsukishima / Kachidoki /
 * Harumi, Toyosu, Ariake, Odaiba / Aomi, Tennozu Isle and the Central Breakwater.
 */
const TOKYO_BAY_ISLANDS: Array<{ id: string; name: string; polygon: [number, number][] }> = [
  {
    // Tsukishima and Kachidoki at the Sumida mouth, Harumi reaching south to its wharf
    id: 'tsukishima-island',
    name: 'Tsukishima / Kachidoki / Harumi',
    polygon: [
      [6.4, 5.5],
      [7.4, 4.2],
      [9.4, 3.8],
      [10.1, 4.8],
      [9.7, 6.4],
      [9.0, 8.2],
      [8.1, 8.7],
      [7.3, 8.3],
      [7.0, 7.1],
      [6.9, 6.4],
    ],
  },
  {
    // Diagonal reclaimed block (Toyosu -> Shin-Toyosu -> Shijomae peninsula)
    id: 'toyosu-island',
    name: 'Toyosu',
    polygon: [
      [10.7, 6.2],
      [12.9, 5.7],
      [13.7, 7.6],
      [12.7, 10.9],
      [11.0, 10.8],
      [10.4, 9.3],
      [11.1, 7.9],
    ],
  },
  {
    // Ariake and Tokyo Big Sight, down to the south shore
    id: 'ariake-island',
    name: 'Ariake',
    polygon: [
      [10.22, 11.75],
      [12.2, 11.35],
      [13.4, 12.3],
      [13.2, 14.2],
      [11.6, 14.7],
      [10.3, 14.2],
      [10.22, 13.05],
    ],
  },
  {
    // Odaiba with its northern cove facing Rainbow Bridge, Aomi running south
    id: 'odaiba-island',
    name: 'Odaiba / Aomi',
    polygon: [
      [6.1, 13.4],
      [7.1, 13.1],
      [8.2, 12.6],
      [9.92, 11.95],
      [9.95, 13.55],
      [9.7, 15.6],
      [8.6, 16.9],
      [7.4, 17.0],
      [6.9, 15.8],
      [6.2, 14.4],
    ],
  },
  {
    // Compact Tennozu Isle quay in the Shinagawa basin
    id: 'tennozu-island',
    name: 'Tennozu Isle',
    polygon: [
      [2.2, 13.6],
      [4.3, 13.6],
      [4.4, 15.2],
      [2.2, 15.2],
    ],
  },
  {
    // Central Breakwater (中央防波堤) reclaimed land south of Odaiba and Ariake (approximate)
    id: 'central-breakwater-island',
    name: 'Central Breakwater',
    polygon: [
      [12.2, 16.6],
      [16.0, 16.1],
      [20.4, 16.7],
      [21.0, 19.4],
      [19.2, 22.4],
      [14.2, 22.6],
      [12.6, 20.2],
    ],
  },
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

function pushOffRiver(x: number, z: number, minClearance: number): [number, number] {
  let px = x;
  let pz = z;
  for (let pass = 0; pass < 4; pass++) {
    let bestDist = Infinity;
    let bestCx = px;
    let bestCz = pz;
    for (let i = 0; i < SUMIDA_WORLD.length - 1; i++) {
      const [ax, az] = SUMIDA_WORLD[i];
      const [bx, bz] = SUMIDA_WORLD[i + 1];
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
      const nx = len > 1e-4 ? vx / len : -1;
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

/**
 * Gameplay readability allowance (world units, applied last to the final x/z).
 *
 * Central Tokyo packs many lines into a few hundred metres, and the omitted stops (dots)
 * are interpolated straight between kept cells, so some of them land exactly on another
 * line's track or on top of each other (e.g. 御徒町 and 仲御徒町 shared one point).
 * These small offsets — at most 1.0 for dots and 0.5 for cells — separate the nodes,
 * their desktop labels and foreign tracks while keeping each station on the correct side
 * of its real neighbours. They only change rendering; topology and gameplay are untouched.
 *
 * Offsets were solved against the positions produced above (projection → relaxation →
 * river push → interpolation). Re-solve them if CELL_GEO, LINES_RAW or the relaxation
 * parameters change; `tests/core.test.ts` checks the cleared spots stay cleared.
 */
export const TOKYO_READABILITY_NUDGES: Record<string, [number, number]> = {
  // 京橋 (Ginza Line) / 宝町 (Asakusa Line): crossing knot of JY, Yurakucho, Ginza and Asakusa lines
  kyobashi: [0.53, -0.36],
  takaracho: [-0.96, 0.28],
  // 銀座: building sat on the Asakusa / Yamanote tracks
  ginza: [-0.19, -0.43],
  // 秋葉原 / 末広町
  akihabara: [0.12, -0.07],
  suehirocho: [-0.26, 0.28],
  // 御茶ノ水 / 新御茶ノ水 / 小川町 (小川町 sat on the 御茶ノ水 building)
  ochanomizu: [0.03, -0.32],
  shinochanomizu: [-0.3, -0.15],
  ogawamachi: [0.43, 0.79],
  // 仲御徒町 / 上野広小路 / 御徒町 (御徒町 and 仲御徒町 shared one point)
  nakaokachimachi: [-0.09, 0.16],
  uenohirokoji: [-0.8, 0.32],
  okachimachi: [0.76, -0.44],
  // 日比谷 / 桜田門 (+ 二重橋前, which sat on the Mita Line track)
  hibiya: [0.05, 0.02],
  sakuradamon: [0.19, -0.98],
  nijubashimae: [-0.31, -0.14],
  // 赤坂見附 / 赤坂
  akasakamitsuke: [-0.27, 0.03],
  akasaka: [0.7, 0.25],
  // 新宿三丁目 / 東新宿
  shinjuku3: [-0.01, 0.18],
  higashishinjuku: [0.02, -0.51],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(TOKYO_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) throw new Error(`Tokyo readability nudge for unknown station: ${id}`);
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildTokyoStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    const [rx, rz] = pushOffRiver(cellCoords[id][0], cellCoords[id][1], SUMIDA_WIDTH * 0.72);
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: TOKYO_STATION_I18N[id],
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
        if (!stations[stId]) {
          const t = k / stepSpan;
          const rawX = st0.x + (st1.x - st0.x) * t;
          const rawZ = st0.z + (st1.z - st0.z) * t;
          const [cx, cz] = pushOffRiver(rawX, rawZ, SUMIDA_WIDTH * 0.68);
          const dotI18n = TOKYO_STATION_I18N[stId];
          const koName = dotI18n?.ko?.name ?? stId;
          stations[stId] = {
            id: stId,
            name: koName,
            fullName: koName,
            i18n: dotI18n,
            lat: st0.lat + (st1.lat - st0.lat) * t,
            lng: st0.lng + (st1.lng - st0.lng) * t,
            x: Number(cx.toFixed(3)),
            z: Number(cz.toFixed(3)),
            isCell: false,
          };
        }
      }
    }
  }

  applyReadabilityNudges(stations);
  return stations;
}

export const TOKYO_MAP: CityMapSpec = {
  id: 'tokyo',
  name: '도쿄',
  subtitle: '야마노테선 + 도쿄 메트로·도에이·유리카모메 16개 노선 · 56개 환승역',
  currencyUnit: '억',
  currency: { code: 'JPY', symbol: '¥', unitValue: 10_000_000 },
  nativeLocale: 'ja',
  i18n: TOKYO_MAP_I18N,
  operatorNames: TOKYO_OPERATOR_NAMES,
  geoCenter: { lat: 35.6762, lng: 139.6503 },
  // Set url: '/audio/bgm-tokyo.mp3' once a real-instrument loop file is placed in public/audio/
  bgm: {
    theme: 'tokyo',
    // Three-act score (P-009); in-game act switching is still a development flag (?bgmflow)
    acts: { A: 'tokyoA', B: 'tokyoB', C: 'tokyoC' },
    actStyles: TOKYO_BGM_ACT_STYLES,
  },
  loopLineId: 'JY',
  lines: LINES_RAW.map((l) => ({ ...l, i18n: TOKYO_LINE_I18N[l.id] })),
  stations: buildTokyoStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: TOKYO_ZONE_I18N[z.id] })),
  hqCandidates: ['yurakucho', 'osaki', 'ebisu', 'takadanobaba', 'sugamo', 'kanda'],
  waterways: [
    {
      id: 'sumida-river',
      name: '스미다가와',
      i18n: {
        en: 'Sumida River',
        ja: '隅田川',
        'zh-CN': '隅田川',
        'zh-TW': '隅田川',
        ru: 'Река Сумида',
      },
      points: SUMIDA_WORLD,
      width: SUMIDA_WIDTH,
    },
    {
      id: 'imperial-palace-moat',
      name: '고쿄 해자',
      i18n: {
        en: 'Imperial Palace Moat',
        ja: '皇居の濠',
        'zh-CN': '皇居护城河',
        'zh-TW': '皇居護城河',
        ru: 'Ров Императорского дворца',
      },
      points: PALACE_MOAT,
      width: PALACE_MOAT_WIDTH,
      closed: true,
    },
  ],
  waterBodies: [
    {
      id: 'tokyo-bay',
      name: '도쿄만',
      i18n: {
        en: 'Tokyo Bay',
        ja: '東京湾',
        'zh-CN': '东京湾',
        'zh-TW': '東京灣',
        ru: 'Токийский залив',
      },
      polygon: TOKYO_BAY_POLYGON,
    },
    {
      id: 'shinobazu-pond',
      name: '시노바즈 연못',
      i18n: { en: 'Shinobazu Pond', ja: '不忍池', 'zh-CN': '不忍池', 'zh-TW': '不忍池', ru: 'Пруд Синобадзу' },
      polygon: SHINOBAZU_POND,
    },
  ],
  islands: TOKYO_BAY_ISLANDS,
  cards: CARDS.map((c) => ({ ...c, i18n: TOKYO_CARD_I18N[c.id] })),
};
