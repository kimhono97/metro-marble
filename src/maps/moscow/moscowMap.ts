import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  MOSCOW_CARD_I18N,
  MOSCOW_LINE_I18N,
  MOSCOW_MAP_I18N,
  MOSCOW_OPERATOR_NAMES,
  MOSCOW_BGM_ACT_STYLES,
  MOSCOW_STATION_I18N,
  MOSCOW_WATER_I18N,
  MOSCOW_ZONE_I18N,
} from './moscowI18n';

/**
 * Moscow — MCC (Line 14, outer loop) + Line 5 Koltsevaya (inner loop) double loop
 * with 9 radial lines (1, 2, 3, 4, 6, 7, 8, 9, 10).
 *
 * Coordinates: Wikidata P625 (CC0), Moscow Metro / MCC passenger-station items.
 * Transfer complexes whose platforms carry different names are merged into one cell
 * placed at the centroid of the merged platforms (MCC cells keep the MCC stop).
 * Omitted stops (dots) record their real lat/lng; on the board they are drawn on the
 * straight interpolation between kept cells, like every other city map.
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // MCC (Line 14) outer loop — 19 playable cells, clockwise from the north
  okruzhnaya: { name: '오크루주나야', fullName: '오크루주나야', lat: 55.8490, lng: 37.5712 },
  vladykino: { name: '블라디키노', fullName: '블라디키노', lat: 55.8474, lng: 37.5926 },
  botanichesky_sad: { name: '보타니체스키 사트', fullName: '보타니체스키 사트', lat: 55.8455, lng: 37.6398 },
  bulvar_rokossovskogo: { name: '불바르 로코솝스코보', fullName: '불바르 로코솝스코보', lat: 55.8172, lng: 37.7370 },
  lokomotiv: { name: '로코모티프', fullName: '로코모티프', lat: 55.8037, lng: 37.7461 },
  izmaylovo: { name: '이즈마일로보', fullName: '이즈마일로보', lat: 55.7897, lng: 37.7433 },
  shosse_entuziastov: { name: '쇼세 엔투지아스토프', fullName: '쇼세 엔투지아스토프', lat: 55.7589, lng: 37.7463 },
  nizhegorodskaya: { name: '니제고로츠카야', fullName: '니제고로츠카야', lat: 55.7323, lng: 37.7283 },
  dubrovka: { name: '두브롭카', fullName: '두브롭카', lat: 55.7128, lng: 37.6779 },
  avtozavodskaya: { name: '아프토자봇스카야', fullName: '아프토자봇스카야', lat: 55.7066, lng: 37.6637 },
  zil: { name: 'ZIL', fullName: 'ZIL', lat: 55.6979, lng: 37.6478 },
  verkhnie_kotly: { name: '베르흐니예 코틀리', fullName: '베르흐니예 코틀리', lat: 55.6902, lng: 37.6194 },
  ploshchad_gagarina: { name: '플로샤디 가가리나', fullName: '플로샤디 가가리나', lat: 55.7073, lng: 37.5855 },
  luzhniki: { name: '루즈니키', fullName: '루즈니키', lat: 55.7203, lng: 37.5631 },
  delovoy_tsentr: { name: '델로보이 첸트르', fullName: '델로보이 첸트르', lat: 55.7500, lng: 37.5411 }, // Filyovskaya platform (MCC stop has no separate Wikidata item)
  shelepikha: { name: '셸레피하', fullName: '셸레피하', lat: 55.7574, lng: 37.5255 },
  khoroshyovo: { name: '호로쇼보', fullName: '호로쇼보', lat: 55.7772, lng: 37.5072 },
  streshnevo: { name: '스트레시네보', fullName: '스트레시네보', lat: 55.8136, lng: 37.4869 },
  baltiyskaya: { name: '발티스카야', fullName: '발티스카야', lat: 55.8258, lng: 37.4961 },

  // Line 5 Koltsevaya inner loop — all 12 stations, clockwise from the north-west
  belorusskaya: { name: '벨로루스카야', fullName: '벨로루스카야', lat: 55.7765, lng: 37.5837 },
  novoslobodskaya: { name: '노보슬로보츠카야', fullName: '노보슬로보츠카야', lat: 55.7795, lng: 37.6012 },
  prospekt_mira: { name: '프로스펙트 미라', fullName: '프로스펙트 미라', lat: 55.7796, lng: 37.6336 },
  komsomolskaya: { name: '콤소몰스카야', fullName: '콤소몰스카야', lat: 55.7765, lng: 37.6562 },
  kurskaya: { name: '쿠르스카야', fullName: '쿠르스카야', lat: 55.7585, lng: 37.6603 },
  taganskaya: { name: '타간스카야', fullName: '타간스카야', lat: 55.7417, lng: 37.6556 },
  paveletskaya: { name: '파벨레츠카야', fullName: '파벨레츠카야', lat: 55.7318, lng: 37.6376 },
  dobryninskaya: { name: '도브리닌스카야', fullName: '도브리닌스카야', lat: 55.7290, lng: 37.6225 },
  oktyabrskaya: { name: '옥탸브르스카야', fullName: '옥탸브르스카야', lat: 55.7293, lng: 37.6112 },
  park_kultury: { name: '파르크 쿨투리', fullName: '파르크 쿨투리', lat: 55.7355, lng: 37.5921 },
  kievskaya: { name: '키옙스카야', fullName: '키옙스카야', lat: 55.7436, lng: 37.5665 },
  krasnopresnenskaya: { name: '크라스노프레스넨스카야', fullName: '크라스노프레스넨스카야', lat: 55.7602, lng: 37.5772 },

  // Centre transfer complexes (centroid of the merged platforms)
  teatralnaya: { name: '테아트랄나야', fullName: '테아트랄나야', lat: 55.7575, lng: 37.6183 }, // Театральная + Охотный Ряд + Площадь Революции
  biblioteka: { name: '레닌 도서관', fullName: '레닌 도서관', lat: 55.7519, lng: 37.6084 }, // Библиотека имени Ленина + Арбатская + Боровицкая + Александровский сад
  kitay_gorod: { name: '키타이고로드', fullName: '키타이고로드', lat: 55.7556, lng: 37.6325 },
  kuznetsky_most: { name: '쿠즈네츠키 모스트', fullName: '쿠즈네츠키 모스트', lat: 55.7599, lng: 37.6265 }, // Кузнецкий мост + Лубянка
  pushkinskaya: { name: '푸시킨스카야', fullName: '푸시킨스카야', lat: 55.7651, lng: 37.6071 }, // Пушкинская + Тверская + Чеховская
  chistye_prudy: { name: '치스티예 프루디', fullName: '치스티예 프루디', lat: 55.7657, lng: 37.6376 }, // Чистые пруды + Тургеневская + Сретенский бульвар
  tretyakovskaya: { name: '트레티야콥스카야', fullName: '트레티야콥스카야', lat: 55.7410, lng: 37.6283 }, // Третьяковская + Новокузнецкая
  tsvetnoy_bulvar: { name: '츠베트노이 불바르', fullName: '츠베트노이 불바르', lat: 55.7700, lng: 37.6187 }, // Цветной бульвар + Трубная

  // Middle belt between the two rings
  ploshchad_ilyicha: { name: '플로샤디 일리차', fullName: '플로샤디 일리차', lat: 55.7465, lng: 37.6827 }, // Площадь Ильича + Римская
  proletarskaya: { name: '프롤레타르스카야', fullName: '프롤레타르스카야', lat: 55.7321, lng: 37.6658 }, // Пролетарская + Крестьянская застава
  petrovsko_razumovskaya: { name: '페트롭스코-라주몹스카야', fullName: '페트롭스코-라주몹스카야', lat: 55.8369, lng: 37.5744 },
  vdnkh: { name: 'VDNKh', fullName: 'VDNKh', lat: 55.8223, lng: 37.6415 },
  sokolniki: { name: '소콜니키', fullName: '소콜니키', lat: 55.7888, lng: 37.6802 },
  savyolovskaya: { name: '사뵬롭스카야', fullName: '사뵬롭스카야', lat: 55.7936, lng: 37.5875 },
  dinamo: { name: '디나모', fullName: '디나모', lat: 55.7897, lng: 37.5581 },
  elektrozavodskaya: { name: '엘렉트로자봇스카야', fullName: '엘렉트로자봇스카야', lat: 55.7819, lng: 37.7045 },
  tulskaya: { name: '툴스카야', fullName: '툴스카야', lat: 55.7086, lng: 37.6225 },
  frunzenskaya: { name: '프룬젠스카야', fullName: '프룬젠스카야', lat: 55.7267, lng: 37.5786 },
};

/** Omitted intermediate stops (dots) with their real coordinates */
const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  rostokino: { name: '로스토키노', lat: 55.8393, lng: 37.6684 }, // Ростокино
  belokamennaya: { name: '벨로카멘나야', lat: 55.8298, lng: 37.7018 }, // Белокаменная
  sokolinaya_gora: { name: '소콜리나야 고라', lat: 55.7714, lng: 37.745 }, // Соколиная Гора
  andronovka: { name: '안드로놉카', lat: 55.7469, lng: 37.7375 }, // Андроновка
  novokhokhlovskaya: { name: '노보호흘롭스카야', lat: 55.7242, lng: 37.7171 }, // Новохохловская
  ugreshskaya: { name: '우그레시스카야', lat: 55.7185, lng: 37.6976 }, // Угрешская
  krymskaya: { name: '크림스카야', lat: 55.6901, lng: 37.6049 }, // Крымская
  kutuzovskaya: { name: '쿠투좁스카야', lat: 55.7387, lng: 37.5348 }, // Кутузовская
  zorge: { name: '조르게', lat: 55.7878, lng: 37.5044 }, // Зорге
  panfilovskaya: { name: '판필롭스카야', lat: 55.7992, lng: 37.4989 }, // Панфиловская
  koptevo: { name: '콥테보', lat: 55.8396, lng: 37.5201 }, // Коптево
  likhobory: { name: '리호보리', lat: 55.8472, lng: 37.5514 }, // Лихоборы
  preobrazhenskaya_ploshchad: { name: '프레오브라젠스카야 플로샤디', lat: 55.7963, lng: 37.7151 }, // Преображенская площадь
  krasnoselskaya: { name: '크라스노셀스카야', lat: 55.78, lng: 37.666 }, // Красносельская
  krasnye_vorota: { name: '크라스니예 보로타', lat: 55.7686, lng: 37.65 }, // Красные ворота
  kropotkinskaya: { name: '크로폿킨스카야', lat: 55.7453, lng: 37.6037 }, // Кропоткинская
  sokol: { name: '소콜', lat: 55.8056, lng: 37.5151 }, // Сокол
  aeroport: { name: '아에로포르트', lat: 55.8, lng: 37.5322 }, // Аэропорт
  mayakovskaya: { name: '마야콥스카야', lat: 55.769, lng: 37.597 }, // Маяковская
  semyonovskaya: { name: '세묘놉스카야', lat: 55.7832, lng: 37.7207 }, // Семёновская
  baumanskaya: { name: '바우만스카야', lat: 55.7724, lng: 37.679 }, // Бауманская
  smolenskaya: { name: '스몰렌스카야', lat: 55.7476, lng: 37.5829 }, // Смоленская
  alekseyevskaya: { name: '알렉세옙스카야', lat: 55.8078, lng: 37.6386 }, // Алексеевская
  rizhskaya: { name: '리시스카야', lat: 55.7925, lng: 37.6362 }, // Рижская
  sukharevskaya: { name: '수하렙스카야', lat: 55.7731, lng: 37.6328 }, // Сухаревская
  shabolovskaya: { name: '샤볼롭스카야', lat: 55.7186, lng: 37.6078 }, // Шаболовская
  begovaya: { name: '베고바야', lat: 55.7736, lng: 37.5471 }, // Беговая
  ulitsa_1905_goda: { name: '울리차 1905 고다', lat: 55.7652, lng: 37.5609 }, // Улица 1905 года
  aviamotornaya: { name: '아비아모토르나야', lat: 55.7519, lng: 37.7194 }, // Авиамоторная
  timiryazevskaya: { name: '티미랴젭스카야', lat: 55.8181, lng: 37.5767 }, // Тимирязевская
  dmitrovskaya: { name: '드미트롭스카야', lat: 55.8064, lng: 37.5817 }, // Дмитровская
  polyanka: { name: '폴랸카', lat: 55.7378, lng: 37.6183 }, // Полянка
  fonvizinskaya: { name: '폰비진스카야', lat: 55.8228, lng: 37.5881 }, // Фонвизинская
  butyrskaya: { name: '부티르스카야', lat: 55.8133, lng: 37.6028 }, // Бутырская
  maryina_roshcha: { name: '마리이나 로시차', lat: 55.7935, lng: 37.6162 }, // Марьина Роща
  dostoyevskaya: { name: '도스토옙스카야', lat: 55.7817, lng: 37.6139 }, // Достоевская
};

/** Official line colours (Wikidata P465). MCC's official mark is a white line with a red
 * outline; the single-colour track renderer draws it in a pink-red that stays distinct
 * from Line 1's red. */
const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'mcc',
    name: 'MCC(14호선)',
    color: '#F2708F',
    isLoop: true,
    stations: [
      'okruzhnaya', 'vladykino', 'botanichesky_sad', 'rostokino', 'belokamennaya',
      'bulvar_rokossovskogo', 'lokomotiv', 'izmaylovo', 'sokolinaya_gora', 'shosse_entuziastov',
      'andronovka', 'nizhegorodskaya', 'novokhokhlovskaya', 'ugreshskaya', 'dubrovka',
      'avtozavodskaya', 'zil', 'verkhnie_kotly', 'krymskaya', 'ploshchad_gagarina',
      'luzhniki', 'kutuzovskaya', 'delovoy_tsentr', 'shelepikha', 'khoroshyovo',
      'zorge', 'panfilovskaya', 'streshnevo', 'baltiyskaya', 'koptevo',
      'likhobory',
    ],
  },
  {
    id: '5',
    name: '5호선(콜체바야)',
    color: '#85412E',
    isLoop: true,
    stations: [
      'belorusskaya', 'novoslobodskaya', 'prospekt_mira', 'komsomolskaya', 'kurskaya',
      'taganskaya', 'paveletskaya', 'dobryninskaya', 'oktyabrskaya', 'park_kultury',
      'kievskaya', 'krasnopresnenskaya',
    ],
  },
  {
    id: '1',
    name: '1호선(소콜니체스카야)',
    color: '#D92B2C',
    isLoop: false,
    stations: [
      'lokomotiv', 'preobrazhenskaya_ploshchad', 'sokolniki', 'krasnoselskaya', 'komsomolskaya',
      'krasnye_vorota', 'chistye_prudy', 'kuznetsky_most', 'teatralnaya', 'biblioteka',
      'kropotkinskaya', 'park_kultury', 'frunzenskaya', 'luzhniki',
    ],
  },
  {
    id: '2',
    name: '2호선(자모스크보레츠카야)',
    color: '#4DBE52',
    isLoop: false,
    stations: [
      'baltiyskaya', 'sokol', 'aeroport', 'dinamo', 'belorusskaya',
      'mayakovskaya', 'pushkinskaya', 'teatralnaya', 'tretyakovskaya', 'paveletskaya',
      'avtozavodskaya',
    ],
  },
  {
    id: '3',
    name: '3호선(아르바츠코-포크롭스카야)',
    color: '#2C75C4',
    isLoop: false,
    stations: [
      'izmaylovo', 'semyonovskaya', 'elektrozavodskaya', 'baumanskaya', 'kurskaya',
      'teatralnaya', 'biblioteka', 'smolenskaya', 'kievskaya',
    ],
  },
  {
    id: '4',
    name: '4호선(필룝스카야)',
    color: '#00BFFF',
    isLoop: false,
    stations: ['kievskaya', 'delovoy_tsentr'],
  },
  {
    id: '6',
    name: '6호선(칼루시스코-리시스카야)',
    color: '#F07025',
    isLoop: false,
    stations: [
      'botanichesky_sad', 'vdnkh', 'alekseyevskaya', 'rizhskaya', 'prospekt_mira',
      'sukharevskaya', 'chistye_prudy', 'kitay_gorod', 'tretyakovskaya', 'oktyabrskaya',
      'shabolovskaya', 'ploshchad_gagarina',
    ],
  },
  {
    id: '7',
    name: '7호선(타간스코-크라스노프레스넨스카야)',
    color: '#89339E',
    isLoop: false,
    stations: [
      'khoroshyovo', 'begovaya', 'ulitsa_1905_goda', 'krasnopresnenskaya', 'pushkinskaya',
      'kuznetsky_most', 'kitay_gorod', 'taganskaya', 'proletarskaya',
    ],
  },
  {
    id: '8',
    name: '8호선(칼리닌스카야)',
    color: '#FBC81E',
    isLoop: false,
    stations: ['tretyakovskaya', 'taganskaya', 'ploshchad_ilyicha', 'aviamotornaya', 'shosse_entuziastov'],
  },
  {
    id: '9',
    name: '9호선(세르푸홉스코-티미랴젭스카야)',
    color: '#9F9F9F',
    isLoop: false,
    stations: [
      'vladykino', 'petrovsko_razumovskaya', 'timiryazevskaya', 'dmitrovskaya', 'savyolovskaya',
      'novoslobodskaya', 'tsvetnoy_bulvar', 'pushkinskaya', 'biblioteka', 'polyanka',
      'dobryninskaya', 'tulskaya', 'verkhnie_kotly',
    ],
  },
  {
    id: '10',
    name: '10호선(류블린스코-드미트롭스카야)',
    color: '#A8D92D',
    isLoop: false,
    stations: [
      'okruzhnaya', 'petrovsko_razumovskaya', 'fonvizinskaya', 'butyrskaya', 'maryina_roshcha',
      'dostoyevskaya', 'tsvetnoy_bulvar', 'chistye_prudy', 'kurskaya', 'ploshchad_ilyicha',
      'proletarskaya', 'dubrovka',
    ],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: 'ZIL·아프토자보드', color: '#8B5A2B', stations: ['dubrovka', 'avtozavodskaya', 'zil'] },
  { id: 'B', name: '이즈마일로보·니제고로드', color: '#5BA4CF', stations: ['izmaylovo', 'shosse_entuziastov', 'nizhegorodskaya'] },
  { id: 'C', name: '로코모티프·소콜니키', color: '#E06D94', stations: ['bulvar_rokossovskogo', 'lokomotiv', 'sokolniki'] },
  { id: 'D', name: '남부·툴스카야', color: '#F08C2E', stations: ['verkhnie_kotly', 'tulskaya', 'dobryninskaya'] },
  { id: 'E', name: '보타니체스키 사트·블라디키노', color: '#D94343', stations: ['botanichesky_sad', 'vladykino', 'okruzhnaya', 'petrovsko_razumovskaya'] },
  { id: 'F', name: '발티스카야·호로쇼보', color: '#E8C53A', stations: ['baltiyskaya', 'streshnevo', 'khoroshyovo'] },
  { id: 'G', name: '레포르토보·타간카 동부', color: '#3FA36C', stations: ['elektrozavodskaya', 'ploshchad_ilyicha', 'proletarskaya'] },
  { id: 'H', name: '사뵬롭스카야·디나모', color: '#8E5AD1', stations: ['savyolovskaya', 'dinamo', 'novoslobodskaya'] },
  { id: 'I', name: '하모브니키', color: '#2F8F9D', stations: ['ploshchad_gagarina', 'frunzenskaya', 'park_kultury'] },
  { id: 'J', name: '자모스크보레치예', color: '#4A7BD0', stations: ['oktyabrskaya', 'paveletskaya', 'taganskaya'] },
  { id: 'K', name: '모스크바 시티·프레스냐', color: '#0EA5E9', stations: ['shelepikha', 'delovoy_tsentr', 'krasnopresnenskaya'] },
  { id: 'L', name: '미라·츠베트노이', color: '#EC4899', stations: ['prospekt_mira', 'tsvetnoy_bulvar', 'chistye_prudy'] },
  { id: 'M', name: '키타이고로드', color: '#3949AB', stations: ['kitay_gorod', 'tretyakovskaya', 'kuznetsky_most'] },
  { id: 'N', name: '크렘린·트베르스카야', color: '#1E2A78', stations: ['pushkinskaya', 'biblioteka', 'teatralnaya'] },
];

/**
 * Deed ladder starts from Beijing's validated 14-zone ladder (same zone order, with
 * Beijing's 4-station Zone B trimmed to 3) and is tuned by scripts/balance-benchmark.ts.
 */
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  dubrovka: { kind: 'street', groupId: 'A', price: 60, rent: [1, 5, 20, 65, 110, 175], houseCost: 50 },
  avtozavodskaya: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 35, 100, 180, 255], houseCost: 50 },
  zil: { kind: 'street', groupId: 'A', price: 70, rent: [3, 15, 45, 135, 235, 325], houseCost: 50 },
  // Zone B
  izmaylovo: { kind: 'street', groupId: 'B', price: 80, rent: [3, 16, 45, 145, 230, 325], houseCost: 50 },
  shosse_entuziastov: { kind: 'street', groupId: 'B', price: 85, rent: [4, 18, 50, 160, 250, 350], houseCost: 50 },
  nizhegorodskaya: { kind: 'street', groupId: 'B', price: 90, rent: [4, 20, 55, 175, 265, 370], houseCost: 50 },
  // Zone C
  bulvar_rokossovskogo: { kind: 'street', groupId: 'C', price: 110, rent: [6, 30, 85, 255, 380, 520], houseCost: 50 },
  lokomotiv: { kind: 'street', groupId: 'C', price: 120, rent: [7, 35, 95, 280, 420, 550], houseCost: 50 },
  sokolniki: { kind: 'street', groupId: 'C', price: 130, rent: [8, 40, 120, 360, 510, 630], houseCost: 50 },
  // Zone D
  verkhnie_kotly: { kind: 'street', groupId: 'D', price: 130, rent: [12, 60, 180, 540, 760, 920], houseCost: 100 },
  tulskaya: { kind: 'street', groupId: 'D', price: 140, rent: [13, 65, 195, 585, 810, 975], houseCost: 100 },
  dobryninskaya: { kind: 'street', groupId: 'D', price: 140, rent: [13, 65, 195, 585, 810, 975], houseCost: 100 },
  // Zone E (4-station zone)
  botanichesky_sad: { kind: 'street', groupId: 'E', price: 145, rent: [12, 60, 145, 430, 610, 750], houseCost: 150 },
  vladykino: { kind: 'street', groupId: 'E', price: 150, rent: [13, 65, 150, 450, 630, 775], houseCost: 150 },
  okruzhnaya: { kind: 'street', groupId: 'E', price: 160, rent: [14, 70, 170, 480, 670, 865], houseCost: 150 },
  petrovsko_razumovskaya: { kind: 'street', groupId: 'E', price: 170, rent: [16, 80, 185, 510, 700, 890], houseCost: 150 },
  // Zone F
  baltiyskaya: { kind: 'street', groupId: 'F', price: 180, rent: [18, 90, 210, 570, 780, 990], houseCost: 150 },
  streshnevo: { kind: 'street', groupId: 'F', price: 180, rent: [18, 90, 210, 570, 780, 990], houseCost: 150 },
  khoroshyovo: { kind: 'street', groupId: 'F', price: 190, rent: [20, 100, 210, 590, 795, 1005], houseCost: 150 },
  // Zone G
  elektrozavodskaya: { kind: 'street', groupId: 'G', price: 200, rent: [24, 120, 330, 900, 1200, 1500], houseCost: 150 },
  ploshchad_ilyicha: { kind: 'street', groupId: 'G', price: 210, rent: [26, 130, 355, 960, 1280, 1600], houseCost: 150 },
  proletarskaya: { kind: 'street', groupId: 'G', price: 220, rent: [28, 140, 380, 1040, 1350, 1650], houseCost: 150 },
  // Zone H
  savyolovskaya: { kind: 'street', groupId: 'H', price: 220, rent: [26, 130, 360, 980, 1300, 1610], houseCost: 150 },
  dinamo: { kind: 'street', groupId: 'H', price: 230, rent: [28, 140, 390, 1060, 1370, 1660], houseCost: 150 },
  novoslobodskaya: { kind: 'street', groupId: 'H', price: 240, rent: [30, 150, 420, 1130, 1420, 1700], houseCost: 150 },
  // Zone I
  ploshchad_gagarina: { kind: 'street', groupId: 'I', price: 250, rent: [34, 170, 495, 1230, 1510, 1790], houseCost: 150 },
  frunzenskaya: { kind: 'street', groupId: 'I', price: 260, rent: [35, 175, 530, 1280, 1560, 1840], houseCost: 150 },
  park_kultury: { kind: 'street', groupId: 'I', price: 260, rent: [35, 175, 535, 1295, 1575, 1855], houseCost: 150 },
  // Zone J
  oktyabrskaya: { kind: 'street', groupId: 'J', price: 280, rent: [38, 190, 560, 1350, 1650, 1950], houseCost: 200 },
  paveletskaya: { kind: 'street', groupId: 'J', price: 290, rent: [40, 200, 590, 1400, 1700, 2000], houseCost: 200 },
  taganskaya: { kind: 'street', groupId: 'J', price: 300, rent: [42, 210, 625, 1440, 1760, 2040], houseCost: 200 },
  // Zone K
  shelepikha: { kind: 'street', groupId: 'K', price: 300, rent: [42, 210, 625, 1440, 1760, 2040], houseCost: 200 },
  delovoy_tsentr: { kind: 'street', groupId: 'K', price: 310, rent: [44, 225, 670, 1510, 1830, 2140], houseCost: 200 },
  krasnopresnenskaya: { kind: 'street', groupId: 'K', price: 320, rent: [46, 240, 710, 1580, 1900, 2220], houseCost: 200 },
  // Zone L
  prospekt_mira: { kind: 'street', groupId: 'L', price: 310, rent: [43, 230, 690, 1545, 1865, 2175], houseCost: 200 },
  tsvetnoy_bulvar: { kind: 'street', groupId: 'L', price: 320, rent: [46, 240, 715, 1600, 1920, 2240], houseCost: 200 },
  chistye_prudy: { kind: 'street', groupId: 'L', price: 330, rent: [48, 250, 735, 1640, 1960, 2280], houseCost: 200 },
  // Zone M
  kitay_gorod: { kind: 'street', groupId: 'M', price: 330, rent: [50, 260, 760, 1690, 2010, 2320], houseCost: 200 },
  tretyakovskaya: { kind: 'street', groupId: 'M', price: 350, rent: [56, 275, 810, 1800, 2150, 2500], houseCost: 200 },
  kuznetsky_most: { kind: 'street', groupId: 'M', price: 360, rent: [60, 285, 840, 1880, 2250, 2620], houseCost: 200 },
  // Zone N
  pushkinskaya: { kind: 'street', groupId: 'N', price: 350, rent: [56, 275, 800, 1780, 2120, 2460], houseCost: 200 },
  biblioteka: { kind: 'street', groupId: 'N', price: 370, rent: [66, 295, 865, 1960, 2345, 2735], houseCost: 200 },
  teatralnaya: { kind: 'street', groupId: 'N', price: 400, rent: [80, 320, 960, 2240, 2720, 3200], houseCost: 200 },

  // 4 railway-terminal hubs on the Koltsevaya
  komsomolskaya: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  kurskaya: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  kievskaya: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  belorusskaya: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },

  // 2 landmarks
  luzhniki: { kind: 'landmark', price: 150, rent: [4, 10] },
  vdnkh: { kind: 'landmark', price: 150, rent: [4, 10] },
};

/** Effects mirror the Beijing deck 1:1 so card economics never skew the balance comparison */
const CARDS: CardSpec[] = [
  { id: 'm-news-1', deck: 'news', title: '새해 전야 밤샘 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'm-news-2', deck: 'news', title: '루즈니키 컵 결승전', text: '루즈니키로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'luzhniki' } },
  { id: 'm-news-3', deck: 'news', title: 'VDNKh 박람회 개막', text: 'VDNKh로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'vdnkh' } },
  { id: 'm-news-4', deck: 'news', title: '이중 환상선 출근 대란', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'm-news-5', deck: 'news', title: '이중 환상선 퇴근 대란', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'm-news-6', deck: 'news', title: '모스크바 도시의 날', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10억', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'm-news-7', deck: 'news', title: '교통카드 광고 계약', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'm-news-8', deck: 'news', title: '90초 배차 달성 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'm-news-9', deck: 'news', title: '선로 결빙 임시 회차', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'm-news-10', deck: 'news', title: '폭설 긴급 제설', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'm-news-11', deck: 'news', title: '동절기 난방 설비 보강', text: '시설 1단계마다 25억, 복합역사마다 100억을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'm-news-12', deck: 'news', title: '세 역 광장 귀성 행렬', text: '콤소몰스카야로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'komsomolskaya' } },
  { id: 'm-news-13', deck: 'news', title: '볼쇼이 극장 시즌 개막', text: '테아트랄나야로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'teatralnaya' } },
  { id: 'm-news-14', deck: 'news', title: 'ZIL 부지 재개발 보조금', text: '150억을 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'm-news-15', deck: 'news', title: '수도 교통협의회 의장 선출', text: '다른 운영사에 50억씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'm-news-16', deck: 'news', title: '과속 운행 과태료', text: '15억을 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'm-notice-1', deck: 'notice', title: '운임 체계 개편 승인', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'm-notice-2', deck: 'notice', title: '교통카드 정산 환급', text: '200억을 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'm-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'm-notice-4', deck: 'notice', title: '역사 상업 지분 매각', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'm-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'm-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'm-notice-7', deck: 'notice', title: '관광 패스 수익 배분', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'm-notice-8', deck: 'notice', title: '친환경 교통 세금 환급', text: '20억을 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'm-notice-9', deck: 'notice', title: '메트로 개통 기념일', text: '다른 운영사들에게서 10억씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'm-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'm-notice-11', deck: 'notice', title: '역사 샹들리에 복원', text: '100억을 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'm-notice-12', deck: 'notice', title: '기관사 양성 교육', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'm-notice-13', deck: 'notice', title: 'MCD 직결 운행 자문료', text: '25억을 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'm-notice-14', deck: 'notice', title: '배리어프리 개보수 명령', text: '시설 1단계마다 40억, 복합역사마다 115억을 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'm-notice-15', deck: 'notice', title: '아름다운 역 평가 2위', text: '10억을 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'm-notice-16', deck: 'notice', title: '교통 기금 반환', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = 55.765;
const CENTER_LNG = 37.625;
/** cos(55.76°) ≈ 0.563: longitude degrees are scaled down so the rings keep their real shape */
const SCALE_X = 140;
const SCALE_Z = 230;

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
 * River centrelines simplified (Douglas–Peucker) from OpenStreetMap waterway ways
 * (© OpenStreetMap contributors, ODbL). Moskva: from Shelepikha through the Luzhniki
 * bend, past the Kremlin and ZIL to the Kolomenskoye bend. Yauza: lower course from
 * Rostokino to its mouth below Taganka.
 */
const MOSKVA_RIVER_GEO: [number, number][] = [
  [55.7674, 37.4921],
  [55.7581, 37.5145],
  [55.7446, 37.528],
  [55.7455, 37.5404],
  [55.7531, 37.5602],
  [55.7515, 37.573],
  [55.7447, 37.5739],
  [55.7386, 37.5683],
  [55.724, 37.5419],
  [55.7176, 37.5419],
  [55.7123, 37.5485],
  [55.7103, 37.561],
  [55.7142, 37.5776],
  [55.7381, 37.6067],
  [55.7465, 37.6117],
  [55.749, 37.6312],
  [55.745, 37.6413],
  [55.7233, 37.6577],
  [55.7168, 37.6486],
  [55.7084, 37.6487],
  [55.7061, 37.6289],
  [55.6867, 37.6316],
  [55.6867, 37.6696],
  [55.6954, 37.6948],
  [55.6933, 37.7076],
  [55.6885, 37.7121],
];
const YAUZA_RIVER_GEO: [number, number][] = [
  [55.8324, 37.6552],
  [55.8286, 37.6544],
  [55.8263, 37.6662],
  [55.8191, 37.6775],
  [55.8171, 37.6876],
  [55.8109, 37.6948],
  [55.8099, 37.7],
  [55.8059, 37.7019],
  [55.7999, 37.6987],
  [55.793, 37.7055],
  [55.7868, 37.6987],
  [55.7773, 37.7026],
  [55.7678, 37.689],
  [55.7603, 37.6842],
  [55.7588, 37.6713],
  [55.7534, 37.6731],
  [55.7503, 37.6702],
  [55.7481, 37.6663],
  [55.7505, 37.6577],
  [55.7466, 37.6393],
];
const MOSKVA_WORLD = MOSKVA_RIVER_GEO.map(([lat, lng]) => projectGeo(lat, lng));
const YAUZA_WORLD = YAUZA_RIVER_GEO.map(([lat, lng]) => projectGeo(lat, lng));
const MOSKVA_WIDTH = 1.1;
const YAUZA_WIDTH = 0.6;
const RIVERS: { pts: [number, number][]; width: number }[] = [
  { pts: MOSKVA_WORLD, width: MOSKVA_WIDTH },
  { pts: YAUZA_WORLD, width: YAUZA_WIDTH },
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
 * Moscow node stays clear.
 */
export const MOSCOW_READABILITY_NUDGES: Record<string, [number, number]> = {
  // Тимирязевская (Line 9) and Фонвизинская (Line 10) are interpolated side by side north of
  // Петровско-Разумовская; moving Тимирязевская west-south keeps it on its real side of the pair
  timiryazevskaya: [-0.29, 0.34],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(MOSCOW_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) throw new Error(`Moscow readability nudge for unknown station: ${id}`);
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildMoscowStations(): Record<string, StationSpec> {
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
      i18n: MOSCOW_STATION_I18N[id],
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
        if (!dot) throw new Error(`Moscow dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        const rawX = st0.x + (st1.x - st0.x) * t;
        const rawZ = st0.z + (st1.z - st0.z) * t;
        const [cx, cz] = pushOffRivers(rawX, rawZ, 0.68);
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: MOSCOW_STATION_I18N[stId],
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

export const MOSCOW_MAP: CityMapSpec = {
  id: 'moscow',
  name: '모스크바',
  subtitle: 'MCC·5호선 이중 순환선 + 9개 방사선 · 49개 환승역',
  currencyUnit: '억',
  currency: { code: 'RUB', symbol: '₽', unitValue: 5_000_000 },
  nativeLocale: 'ru',
  i18n: MOSCOW_MAP_I18N,
  operatorNames: MOSCOW_OPERATOR_NAMES,
  geoCenter: { lat: 55.752, lng: 37.6175 },
  bgm: {
    theme: 'moscow',
    // Three-act score (P-009); in-game act switching is still a development flag (?bgmflow)
    acts: { A: 'moscowA', B: 'moscowB', C: 'moscowC' },
    actStyles: MOSCOW_BGM_ACT_STYLES,
  },
  loopLineId: 'mcc',
  lines: LINES_RAW.map((l) => ({ ...l, i18n: MOSCOW_LINE_I18N[l.id] })),
  stations: buildMoscowStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: MOSCOW_ZONE_I18N[z.id] })),
  hqCandidates: [
    'botanichesky_sad',
    'izmaylovo',
    'nizhegorodskaya',
    'verkhnie_kotly',
    'delovoy_tsentr',
    'streshnevo',
  ],
  waterways: [
    {
      id: 'moskva-river',
      name: '모스크바강',
      i18n: MOSCOW_WATER_I18N['moskva-river'],
      points: MOSKVA_WORLD,
      width: MOSKVA_WIDTH,
    },
    {
      id: 'yauza-river',
      name: '야우자강',
      i18n: MOSCOW_WATER_I18N['yauza-river'],
      points: YAUZA_WORLD,
      width: YAUZA_WIDTH,
    },
  ],
  // Moskva / Yauza centrelines are simplified from OpenStreetMap ways (see MOSKVA_WORLD).
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  cards: CARDS.map((c) => ({ ...c, i18n: MOSCOW_CARD_I18N[c.id] })),
};
