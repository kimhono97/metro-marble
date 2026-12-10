import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  BANGKOK_BGM_ACT_STYLES,
  BANGKOK_CARD_I18N,
  BANGKOK_LINE_I18N,
  BANGKOK_MAP_I18N,
  BANGKOK_OPERATOR_NAMES,
  BANGKOK_STATION_I18N,
  BANGKOK_WATER_I18N,
  BANGKOK_ZONE_I18N,
} from './bangkokI18n';

/**
 * Bangkok — the MRT Blue Line, a real single loop since 2020 (BL01 Tha Phra → … → BL32
 * Itsaraphap → Tha Phra, 32 stations). Its tail leaves the loop at Tha Phra, where the line
 * crosses itself, so the whole line is a ρ: the loop is the board's one `isLoop` line and the tail
 * Tha Phra–Bang Phai–Bang Wa is a separate line in the same blue, closed by BTS Silom at Bang Wa
 * (Phet Kasem 48–Lak Song is a dead end and stays off the board).
 *
 * Inside: BTS Sukhumvit (Mo Chit = Chatuchak Park → Asok = Sukhumvit), BTS Silom (Siam → Sala
 * Daeng = Si Lom → Saphan Taksin → Bang Wa; the one-stop National Stadium stub is cut), the
 * Airport Rail Link (Phaya Thai → Makkasan = Phetchaburi; the airport end is a dead end) and the
 * Chao Phraya Express Boat (Bang Pho pier = MRT Bang Pho → Sathorn pier = BTS Saphan Taksin), which
 * fills the railless old town with the Grand Palace, Wat Pho and Chinatown piers. Not yet open and
 * off the board: Purple Line south (2030), Orange Line east (2027–28).
 *
 * Interchange complexes are one cell (a loop cell keeps the loop stop's coordinates): Mo Chit,
 * Asok, Sala Daeng, Makkasan, BTS/ARL Phaya Thai, BTS/MRT Bang Wa, Bang Pho pier and Sathorn pier.
 *
 * Coordinates: Wikidata (CC0); piers and the Chao Phraya centreline: OpenStreetMap (ODbL).
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Blue Line loop (24 cells)
  tha_phra: { name: '타프라', fullName: '타프라', lat: 13.72938, lng: 100.47421 },
  fai_chai: { name: '파이차이', fullName: '파이차이', lat: 13.75556, lng: 100.46917 },
  bang_yi_khan: { name: '방이칸', fullName: '방이칸', lat: 13.77746, lng: 100.48533 },
  bang_phlat: { name: '방플랏', fullName: '방플랏', lat: 13.79248, lng: 100.50494 },
  bang_pho: { name: '방포', fullName: '방포·방포 선착장', lat: 13.80633, lng: 100.52104 },
  tao_poon: { name: '따오뿐', fullName: '따오뿐', lat: 13.80615, lng: 100.53082 },
  bang_sue: { name: '방쓰', fullName: '방쓰·끄룽텝 아피왓 중앙역', lat: 13.8024, lng: 100.541 },
  kamphaeng_phet: { name: '깜팽펫', fullName: '깜팽펫', lat: 13.7977, lng: 100.548 },
  chatuchak_park: { name: '짜뚜짝 공원', fullName: '짜뚜짝 공원·모칫', lat: 13.8027, lng: 100.554 },
  lat_phrao: { name: '랏프라오', fullName: '랏프라오', lat: 13.8064, lng: 100.573 },
  sutthisan: { name: '쑤티싼', fullName: '쑤티싼', lat: 13.79, lng: 100.574 },
  huai_khwang: { name: '후아이쾅', fullName: '후아이쾅', lat: 13.7786, lng: 100.574 },
  tcc: { name: '태국문화센터', fullName: '태국문화센터', lat: 13.7661, lng: 100.57 },
  phra_ram_9: { name: '프라람 9', fullName: '프라람 9', lat: 13.75722, lng: 100.56528 },
  phetchaburi: { name: '펫차부리', fullName: '펫차부리·막까산', lat: 13.7491, lng: 100.563 },
  sukhumvit: { name: '쑤쿰윗', fullName: '쑤쿰윗·아속', lat: 13.7376, lng: 100.561 },
  qsncc: { name: '씨리낏 컨벤션센터', fullName: '퀸 씨리낏 국립컨벤션센터', lat: 13.7231, lng: 100.56 },
  lumphini: { name: '룸피니', fullName: '룸피니', lat: 13.7256, lng: 100.546 },
  si_lom: { name: '씰롬', fullName: '씰롬·쌀라댕', lat: 13.72883, lng: 100.5378 },
  sam_yan: { name: '쌈얀', fullName: '쌈얀', lat: 13.7323, lng: 100.529 },
  hua_lamphong: { name: '후아람퐁', fullName: '후아람퐁', lat: 13.7373, lng: 100.518 },
  wat_mangkon: { name: '왓망꼰', fullName: '왓망꼰', lat: 13.742, lng: 100.51003 },
  sanam_chai: { name: '싸남차이', fullName: '싸남차이', lat: 13.74386, lng: 100.49468 },
  itsaraphap: { name: '잇싸라팝', fullName: '잇싸라팝', lat: 13.73833, lng: 100.48583 },
  // BTS Sukhumvit (6)
  ari: { name: '아리', fullName: '아리', lat: 13.7797, lng: 100.54464 },
  victory_monument: { name: '전승기념탑', fullName: '전승기념탑', lat: 13.76274, lng: 100.53709 },
  phaya_thai: { name: '파야타이', fullName: '파야타이', lat: 13.75694, lng: 100.53384 },
  siam: { name: '싸얌', fullName: '싸얌', lat: 13.74562, lng: 100.53423 },
  chit_lom: { name: '칫롬', fullName: '칫롬', lat: 13.74411, lng: 100.5431 },
  nana: { name: '나나', fullName: '나나', lat: 13.7406, lng: 100.5554 },
  // BTS Silom (8)
  ratchadamri: { name: '랏차담리', fullName: '랏차담리', lat: 13.73919, lng: 100.53941 },
  chong_nonsi: { name: '청논씨', fullName: '청논씨', lat: 13.72379, lng: 100.52944 },
  surasak: { name: '쑤라싹', fullName: '쑤라싹', lat: 13.7192, lng: 100.521 },
  saphan_taksin: { name: '싸판딱씬', fullName: '싸판딱씬·싸톤 선착장', lat: 13.71878, lng: 100.51411 },
  krung_thon_buri: { name: '끄룽톤부리', fullName: '끄룽톤부리', lat: 13.72093, lng: 100.50269 },
  wongwian_yai: { name: '웡위안야이', fullName: '웡위안야이', lat: 13.7211, lng: 100.495 },
  talat_phlu: { name: '딸랏플루', fullName: '딸랏플루', lat: 13.7142, lng: 100.477 },
  bang_wa: { name: '방와', fullName: '방와', lat: 13.72014, lng: 100.45703 },
  // Airport Rail Link (1)
  ratchaprarop: { name: '랏차쁘라롭', fullName: '랏차쁘라롭', lat: 13.7548, lng: 100.543 },
  // Chao Phraya Express Boat piers (6)
  thewet: { name: '테웻', fullName: '테웻 선착장', lat: 13.77204, lng: 100.5001 },
  phra_arthit: { name: '프라아팃', fullName: '프라아팃 선착장', lat: 13.76356, lng: 100.49404 },
  tha_chang: { name: '타창', fullName: '타창 선착장·왕궁', lat: 13.7527, lng: 100.48827 },
  tha_tien: { name: '타띠안', fullName: '타띠안 선착장', lat: 13.7457, lng: 100.4902 },
  ratchawong: { name: '랏차웡', fullName: '랏차웡 선착장', lat: 13.73836, lng: 100.50474 },
  si_phraya: { name: '씨프라야', fullName: '씨프라야 선착장', lat: 13.72842, lng: 100.51311 },
};

const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  charan_13: { name: '짜란 13', lat: 13.7401, lng: 100.47073 },
  bang_khun_non: { name: '방쿤논', lat: 13.76373, lng: 100.47367 },
  sirindhorn: { name: '씨린톤', lat: 13.78414, lng: 100.49375 },
  bang_o: { name: '방오', lat: 13.79922, lng: 100.51001 },
  phahon_yothin: { name: '파혼요틴', lat: 13.8129, lng: 100.562 },
  ratchadaphisek: { name: '랏차다피섹', lat: 13.7991, lng: 100.575 },
  khlong_toei: { name: '크렁떠이', lat: 13.7224, lng: 100.554 },
  sam_yot: { name: '쌈욧', lat: 13.74725, lng: 100.50133 },
  bang_phai: { name: '방파이', lat: 13.72453, lng: 100.46506 },
  saphan_khwai: { name: '싸판콰이', lat: 13.7938, lng: 100.54973 },
  sanam_pao: { name: '싸남빠오', lat: 13.77262, lng: 100.54209 },
  ratchathewi: { name: '랏차테위', lat: 13.75188, lng: 100.53158 },
  phloen_chit: { name: '플런칫', lat: 13.74308, lng: 100.54902 },
  saint_louis: { name: '세인트루이스', lat: 13.72106, lng: 100.52712 },
  pho_nimit: { name: '포니밋', lat: 13.71917, lng: 100.48592 },
  wutthakat: { name: '웃타깟', lat: 13.7123, lng: 100.471 },
  sang_hi: { name: '쌍히', lat: 13.78155, lng: 100.50109 },
};

const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'BL',
    name: 'MRT 블루라인',
    // Official #1964B7 lightened for the dark board
    color: '#2F7BD9',
    isLoop: true,
    stations: [
      'tha_phra', 'charan_13', 'fai_chai', 'bang_khun_non', 'bang_yi_khan', 'sirindhorn', 'bang_phlat', 'bang_o',
      'bang_pho', 'tao_poon', 'bang_sue', 'kamphaeng_phet', 'chatuchak_park', 'phahon_yothin', 'lat_phrao',
      'ratchadaphisek', 'sutthisan', 'huai_khwang', 'tcc', 'phra_ram_9', 'phetchaburi', 'sukhumvit', 'qsncc',
      'khlong_toei', 'lumphini', 'si_lom', 'sam_yan', 'hua_lamphong', 'wat_mangkon', 'sam_yot', 'sanam_chai',
      'itsaraphap',
    ],
  },
  {
    id: 'BLT',
    name: 'MRT 블루라인(타프라–방와)',
    color: '#2F7BD9',
    isLoop: false,
    stations: ['tha_phra', 'bang_phai', 'bang_wa'],
  },
  {
    id: 'SUK',
    name: 'BTS 쑤쿰윗선',
    color: '#77CC00',
    isLoop: false,
    stations: [
      'chatuchak_park', 'saphan_khwai', 'ari', 'sanam_pao', 'victory_monument', 'phaya_thai', 'ratchathewi',
      'siam', 'chit_lom', 'phloen_chit', 'nana', 'sukhumvit',
    ],
  },
  {
    id: 'SIL',
    name: 'BTS 씰롬선',
    // Official #246B5B (dark green) lightened so it stays apart from the board and the Sukhumvit lime
    color: '#1FA38A',
    isLoop: false,
    stations: [
      'siam', 'ratchadamri', 'si_lom', 'chong_nonsi', 'saint_louis', 'surasak', 'saphan_taksin',
      'krung_thon_buri', 'wongwian_yai', 'pho_nimit', 'talat_phlu', 'wutthakat', 'bang_wa',
    ],
  },
  {
    id: 'ARL',
    name: '공항철도',
    // Official #901030 (maroon) lightened for the dark board
    color: '#C2405A',
    isLoop: false,
    stations: ['phaya_thai', 'ratchaprarop', 'phetchaburi'],
  },
  {
    id: 'BOAT',
    name: '짜오프라야 익스프레스 보트',
    // Orange-flag piers per the operator's route map (2025-05-05); the midday yellow flag stops at
    // the same ones. The operator tells its services apart by flag colour only; the orange flag
    // stands in (ISS-067).
    color: '#F28C28',
    isLoop: false,
    mode: 'ferry',
    stations: ['bang_pho', 'sang_hi', 'thewet', 'phra_arthit', 'tha_chang', 'tha_tien', 'ratchawong', 'si_phraya', 'saphan_taksin'],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '방와·딸랏플루', color: '#8B5A2B', stations: ['bang_wa', 'talat_phlu', 'tha_phra'] },
  { id: 'B', name: '짜란싸닛웡', color: '#5BA4CF', stations: ['fai_chai', 'bang_yi_khan', 'bang_phlat'] },
  { id: 'C', name: '방쓰', color: '#E06D94', stations: ['bang_pho', 'tao_poon', 'kamphaeng_phet'] },
  { id: 'D', name: '톤부리 강변', color: '#F08C2E', stations: ['itsaraphap', 'krung_thon_buri', 'saphan_taksin'] },
  { id: 'E', name: '후아이쾅', color: '#D94343', stations: ['sutthisan', 'huai_khwang', 'tcc'] },
  { id: 'F', name: '짜뚜짝·아리', color: '#E8C53A', stations: ['chatuchak_park', 'lat_phrao', 'ari'] },
  { id: 'G', name: '야오와랏', color: '#3FA36C', stations: ['sanam_chai', 'wat_mangkon', 'ratchawong'] },
  { id: 'H', name: '라따나꼬신', color: '#8E5AD1', stations: ['thewet', 'phra_arthit', 'tha_tien'] },
  { id: 'I', name: '파야타이·프라람 9', color: '#2F8F9D', stations: ['phaya_thai', 'ratchaprarop', 'phra_ram_9'] },
  { id: 'J', name: '방락 강변', color: '#4A7BD0', stations: ['si_phraya', 'surasak', 'chong_nonsi'] },
  { id: 'K', name: '씰롬·룸피니', color: '#C2577A', stations: ['si_lom', 'sam_yan', 'lumphini'] },
  { id: 'L', name: '쑤쿰윗', color: '#3949AB', stations: ['sukhumvit', 'qsncc', 'nana'] },
  { id: 'M', name: '싸얌·랏차쁘라쏭', color: '#1E2A78', stations: ['siam', 'chit_lom', 'ratchadamri'] },
];

/**
 * Deed ladder: Delhi's thirteen-zone ladder (developed rents at 80%, its four-station J cut to
 * three stations). Nearly every loop stop is a cell (0.38 dots per cell), so trains land on the
 * dear zones about twice as often as on Seoul's (Speed / Hyper, 4 × medium AI: 2.2–4.4 stops per
 * station in F, G, K and L against Seoul's top zones' 1.1–2.0). Their developed rents are cut
 * further: F and K to 80%, L to 75%, G to 85%, E to 90%, C, D and J to 95%. The river-pier zone
 * H stays: the boat is a side branch and its piers see few stops.
 */
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  bang_wa: { kind: 'street', groupId: 'A', price: 60, rent: [1, 5, 15, 50, 90, 140], houseCost: 50 },
  talat_phlu: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 30, 80, 145, 205], houseCost: 50 },
  tha_phra: { kind: 'street', groupId: 'A', price: 70, rent: [3, 10, 35, 110, 190, 260], houseCost: 50 },
  // Zone B
  fai_chai: { kind: 'street', groupId: 'B', price: 90, rent: [4, 15, 45, 140, 210, 295], houseCost: 50 },
  bang_yi_khan: { kind: 'street', groupId: 'B', price: 100, rent: [4, 15, 50, 150, 225, 310], houseCost: 50 },
  bang_phlat: { kind: 'street', groupId: 'B', price: 100, rent: [4, 15, 50, 150, 225, 310], houseCost: 50 },
  // Zone C
  bang_pho: { kind: 'street', groupId: 'C', price: 110, rent: [6, 25, 65, 195, 290, 395], houseCost: 50 },
  tao_poon: { kind: 'street', groupId: 'C', price: 120, rent: [7, 30, 70, 215, 320, 420], houseCost: 50 },
  kamphaeng_phet: { kind: 'street', groupId: 'C', price: 130, rent: [8, 30, 90, 275, 390, 480], houseCost: 50 },
  // Zone D
  itsaraphap: { kind: 'street', groupId: 'D', price: 130, rent: [12, 50, 140, 410, 580, 700], houseCost: 100 },
  krung_thon_buri: { kind: 'street', groupId: 'D', price: 140, rent: [13, 50, 145, 445, 620, 740], houseCost: 100 },
  saphan_taksin: { kind: 'street', groupId: 'D', price: 140, rent: [13, 50, 145, 445, 620, 740], houseCost: 100 },
  // Zone E
  sutthisan: { kind: 'street', groupId: 'E', price: 150, rent: [13, 35, 110, 325, 455, 560], houseCost: 100 },
  huai_khwang: { kind: 'street', groupId: 'E', price: 160, rent: [14, 40, 120, 345, 480, 620], houseCost: 100 },
  tcc: { kind: 'street', groupId: 'E', price: 170, rent: [16, 45, 135, 370, 505, 640], houseCost: 100 },
  // Zone F
  chatuchak_park: { kind: 'street', groupId: 'F', price: 180, rent: [18, 45, 135, 365, 500, 630], houseCost: 100 },
  lat_phrao: { kind: 'street', groupId: 'F', price: 180, rent: [18, 45, 135, 365, 500, 630], houseCost: 100 },
  ari: { kind: 'street', groupId: 'F', price: 190, rent: [20, 50, 135, 375, 510, 645], houseCost: 100 },
  // Zone G
  sanam_chai: { kind: 'street', groupId: 'G', price: 200, rent: [26, 90, 240, 645, 865, 1080], houseCost: 150 },
  wat_mangkon: { kind: 'street', groupId: 'G', price: 210, rent: [27, 95, 255, 705, 915, 1115], houseCost: 150 },
  ratchawong: { kind: 'street', groupId: 'G', price: 220, rent: [29, 100, 270, 760, 950, 1145], houseCost: 150 },
  // Zone H
  thewet: { kind: 'street', groupId: 'H', price: 220, rent: [26, 105, 290, 785, 1040, 1290], houseCost: 150 },
  phra_arthit: { kind: 'street', groupId: 'H', price: 230, rent: [28, 110, 310, 850, 1095, 1330], houseCost: 150 },
  tha_tien: { kind: 'street', groupId: 'H', price: 240, rent: [30, 120, 335, 905, 1135, 1360], houseCost: 150 },
  // Zone I
  phaya_thai: { kind: 'street', groupId: 'I', price: 250, rent: [34, 135, 395, 985, 1210, 1430], houseCost: 150 },
  ratchaprarop: { kind: 'street', groupId: 'I', price: 260, rent: [35, 140, 425, 1025, 1250, 1470], houseCost: 150 },
  phra_ram_9: { kind: 'street', groupId: 'I', price: 260, rent: [35, 140, 430, 1035, 1260, 1485], houseCost: 150 },
  // Zone J
  si_phraya: { kind: 'street', groupId: 'J', price: 280, rent: [38, 115, 330, 800, 980, 1160], houseCost: 200 },
  surasak: { kind: 'street', groupId: 'J', price: 290, rent: [40, 120, 350, 830, 1010, 1185], houseCost: 200 },
  chong_nonsi: { kind: 'street', groupId: 'J', price: 300, rent: [42, 125, 370, 855, 1045, 1210], houseCost: 200 },
  // Zone K
  si_lom: { kind: 'street', groupId: 'K', price: 300, rent: [42, 110, 320, 735, 905, 1045], houseCost: 200 },
  sam_yan: { kind: 'street', groupId: 'K', price: 310, rent: [43, 120, 350, 790, 950, 1110], houseCost: 200 },
  lumphini: { kind: 'street', groupId: 'K', price: 330, rent: [48, 130, 375, 840, 1005, 1170], houseCost: 200 },
  // Zone L
  sukhumvit: { kind: 'street', groupId: 'L', price: 330, rent: [48, 100, 290, 640, 765, 890], houseCost: 200 },
  qsncc: { kind: 'street', groupId: 'L', price: 340, rent: [52, 100, 295, 665, 790, 915], houseCost: 200 },
  nana: { kind: 'street', groupId: 'L', price: 350, rent: [56, 110, 310, 695, 825, 960], houseCost: 200 },
  // Zone M
  siam: { kind: 'street', groupId: 'M', price: 360, rent: [60, 180, 530, 1200, 1430, 1665], houseCost: 200 },
  chit_lom: { kind: 'street', groupId: 'M', price: 380, rent: [66, 190, 550, 1255, 1500, 1750], houseCost: 200 },
  ratchadamri: { kind: 'street', groupId: 'M', price: 400, rent: [80, 205, 615, 1430, 1740, 2050], houseCost: 200 },

  // 4 transfer hubs — Bangkok's long-distance gateways
  bang_sue: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Krung Thep Aphiwat Central Terminal
  phetchaburi: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Makkasan, Airport Rail Link City Air Terminal
  hua_lamphong: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Bangkok (Hua Lamphong) railway station
  wongwian_yai: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Maeklong Railway terminus

  // 2 landmarks
  tha_chang: { kind: 'landmark', price: 150, rent: [4, 10] }, // Grand Palace and Wat Phra Kaew
  victory_monument: { kind: 'landmark', price: 150, rent: [4, 10] }, // Victory Monument
};

/** Effects mirror the New York / Delhi deck 1:1 so card economics never skew the balance comparison */
const CARDS: CardSpec[] = [
  { id: 'bkk-news-1', deck: 'news', title: '송끄란 연휴 특별 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'bkk-news-2', deck: 'news', title: '라따나꼬신 문화유산 축제', text: '타창으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'tha_chang' } },
  { id: 'bkk-news-3', deck: 'news', title: '전승기념탑 승합차 정류장 이전', text: '전승기념탑으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'victory_monument' } },
  { id: 'bkk-news-4', deck: 'news', title: '우기 집중호우로 선로 침수', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'bkk-news-5', deck: 'news', title: '초미세먼지 경보로 대중교통 증편', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'bkk-news-6', deck: 'news', title: '러이끄라통 등불 축제', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'bkk-news-7', deck: 'news', title: '짜뚜짝 주말시장 광고 계약', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'bkk-news-8', deck: 'news', title: '승강장 안전문 캠페인 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'bkk-news-9', deck: 'news', title: '도로 침수로 셔틀버스 우회', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'bkk-news-10', deck: 'news', title: '신호 장애로 운행 중단', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'bkk-news-11', deck: 'news', title: '우기 대비 배수 펌프 증설', text: '시설 1단계마다 25, 복합역사마다 100을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'bkk-news-12', deck: 'news', title: '끄룽텝 아피왓 장거리 열차 증편', text: '방쓰로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'bang_sue' } },
  { id: 'bkk-news-13', deck: 'news', title: '야오와랏 춘절 퍼레이드', text: '왓망꼰으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'wat_mangkon' } },
  { id: 'bkk-news-14', deck: 'news', title: '홍수 방재 보조금', text: '150단위를 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'bkk-news-15', deck: 'news', title: '수도권 교통 협의회 의장 선출', text: '다른 운영사에 50씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'bkk-news-16', deck: 'news', title: '무임승차 과태료', text: '15단위를 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'bkk-notice-1', deck: 'notice', title: '운임 체계 개편 승인', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'bkk-notice-2', deck: 'notice', title: '교통카드 통합 정산 환급', text: '200단위를 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'bkk-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'bkk-notice-4', deck: 'notice', title: '역사 상업 임대권 매각', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'bkk-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'bkk-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'bkk-notice-7', deck: 'notice', title: '관광 패스 수익 배분', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'bkk-notice-8', deck: 'notice', title: '에너지 절감 환급', text: '20단위를 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'bkk-notice-9', deck: 'notice', title: '1999년 스카이트레인 개통 기념일', text: '다른 운영사들에게서 10씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'bkk-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'bkk-notice-11', deck: 'notice', title: '후아람퐁역 보존 공사', text: '100단위를 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'bkk-notice-12', deck: 'notice', title: '기관사 양성 교육', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'bkk-notice-13', deck: 'notice', title: '심야 운행 자문료', text: '25단위를 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'bkk-notice-14', deck: 'notice', title: '전 역 엘리베이터 설치 명령', text: '시설 1단계마다 40, 복합역사마다 115를 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'bkk-notice-15', deck: 'notice', title: '아름다운 역 평가 2위', text: '10단위를 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'bkk-notice-16', deck: 'notice', title: '교통 기금 반환', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = 13.762;
const CENTER_LNG = 100.515;
const SCALE_Z = 400;
const SCALE_X = SCALE_Z * Math.cos((CENTER_LAT * Math.PI) / 180);

function projectGeo(lat: number, lng: number): [number, number] {
  return [(lng - CENTER_LNG) * SCALE_X, -(lat - CENTER_LAT) * SCALE_Z];
}

/** Piers sit on the river bank: they keep their projected position during relaxation */
const SHORE_CELLS = new Set(['thewet', 'phra_arthit', 'tha_chang', 'tha_tien', 'ratchawong', 'si_phraya']);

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
 * Chao Phraya centreline (lat, lng) from OpenStreetMap (ODbL): the river's waterway ways chained
 * from Nonthaburi to Bang Kho Laem, clipped to the board and simplified with Douglas–Peucker
 * (0.0006°).
 */
const CHAO_PHRAYA_GEO: [number, number][] = [
  [13.824, 100.5002], [13.8179, 100.5036], [13.8143, 100.5135], [13.8121, 100.5162], [13.8072, 100.5176],
  [13.8029, 100.5173], [13.7959, 100.5143], [13.7823, 100.503], [13.769, 100.4972], [13.7599, 100.4892],
  [13.7557, 100.4878], [13.7496, 100.4879], [13.745, 100.4899], [13.7405, 100.4941], [13.7354, 100.5092],
  [13.7299, 100.5121], [13.7224, 100.5126], [13.715, 100.5101], [13.7101, 100.5061], [13.7009, 100.4922],
];

const WATER: { id: string; name: string; points: [number, number][]; width: number }[] = [
  { id: 'chao_phraya', name: '짜오프라야강', points: CHAO_PHRAYA_GEO.map(([lat, lng]) => projectGeo(lat, lng)), width: 1.4 },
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
 * Render-only readability nudges (dots ≤ 1.0, cells ≤ 0.5 world units). The boat leg Tha Tien →
 * Ratchawong passes just south of Sanam Chai, so the cell steps clear of that track.
 */
export const BANGKOK_READABILITY_NUDGES: Record<string, [number, number]> = {
  sanam_chai: [0, 0.45],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(BANGKOK_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) continue;
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildBangkokStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    // Piers too: they keep their bank position in relaxation, then step inland off the ribbon
    const [rx, rz] = pushOffWater(cellCoords[id][0], cellCoords[id][1], 0.72);
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: BANGKOK_STATION_I18N[id],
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
        if (!dot) throw new Error(`Bangkok dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        const rawX = st0.x + (st1.x - st0.x) * t;
        const rawZ = st0.z + (st1.z - st0.z) * t;
        const [cx, cz] = pushOffWater(rawX, rawZ, 0.68);
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: BANGKOK_STATION_I18N[stId],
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

export const BANGKOK_MAP: CityMapSpec = {
  id: 'bangkok',
  name: '방콕',
  subtitle: 'MRT 블루라인 순환 + BTS·공항철도·수상버스 · 45개 역',
  currencyUnit: '억',
  // 1 core unit ≈ New York's $60,000
  currency: { code: 'THB', symbol: '฿', unitValue: 2_000_000 },
  nativeLocale: 'th',
  i18n: BANGKOK_MAP_I18N,
  operatorNames: BANGKOK_OPERATOR_NAMES,
  geoCenter: { lat: 13.7563, lng: 100.5018 },
  bgm: {
    theme: 'bangkok',
    acts: { A: 'bangkokA', B: 'bangkokB', C: 'bangkokC' },
    actStyles: BANGKOK_BGM_ACT_STYLES,
  },
  loopLineId: 'BL',
  lines: LINES_RAW.map((l) => ({ ...l, i18n: BANGKOK_LINE_I18N[l.id] })),
  stations: buildBangkokStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: BANGKOK_ZONE_I18N[z.id] })),
  // HQ scan (all 21 ordinary loop streets, 80 games each, then sets of six at the final rents,
  // docs/qa): six stations spread round the loop whose win rates stay closest to 25% across the
  // five scenarios. Lumphini (53% in Speed), Wat Mangkon (55% in Hyper) and Tha Phra, the tail
  // junction (6% in Hyper), are left out
  hqCandidates: ['bang_yi_khan', 'kamphaeng_phet', 'huai_khwang', 'sukhumvit', 'si_lom', 'itsaraphap'],
  waterways: WATER.map((w) => ({ ...w, i18n: BANGKOK_WATER_I18N[w.id] })),
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  // First UTC day after the v0.11.0 release (pushed 2026-12-01)
  dailySince: '2026-12-02',
  cards: CARDS.map((c) => ({ ...c, i18n: BANGKOK_CARD_I18N[c.id] })),
};
