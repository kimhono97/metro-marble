import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  CASABLANCA_BGM_ACT_STYLES,
  CASABLANCA_CARD_I18N,
  CASABLANCA_LINE_I18N,
  CASABLANCA_MAP_I18N,
  CASABLANCA_OPERATOR_NAMES,
  CASABLANCA_SEGMENT_I18N,
  CASABLANCA_STATION_I18N,
  CASABLANCA_WATER_I18N,
  CASABLANCA_ZONE_I18N,
} from './casablancaI18n';

/**
 * Casablanca — a ring stitched from three Casa Tramway lines: T1 (Okba Ibn Nafii → Casa-Voyageurs →
 * Place Mohammed V → Abdelmoumen), T2 (Anoual → Derb Milan) and T4 (Hay Tissir → Moulay Rachid). The
 * ring is one loop for the engine and is drawn per segment in each line's colour (`segments`).
 *
 * No two tram lines share a stop: every interchange is a pair of nearby, differently named stops
 * joined by a short walk with a free transfer (the "C" correspondences of the official network map).
 * Each pair is one cell at the centroid of its two stops, named after the T1 stop where T1 is one of
 * the pair (Okba Ibn Nafii · Moulay Rachid, Ibn Tachfine · Mdakra, Ali Yaata · Carrières centrales,
 * Mohamed Diouri · Mohammed Smiha, Place Mohammed V · Parc de la Ligue Arabe, Abdelmoumen · Anoual),
 * else after the ring stop (Derb Sultan · Derb Tolba, Derb Milan · Hay Tissir, Driss El Harti ·
 * Idriss El Allam) and, off the ring, after the T3 stop (Place de la Victoire · Jaber Ibn Hayane).
 *
 * Inside the ring T3 runs Diouri → Victoire → Habous → Derb Sultan, T4 Place Mohammed V → Victoire →
 * Derb Milan and T2 Derb Milan → Ibn Tachfine. Outside it T2 goes on to Ali Yaata just east of T1
 * (Kissariat Hay Mohammadi) and T3 bends south through Sbata to Driss El Harti. Cut dead ends: T1 to
 * Sidi Moumen and Lissasfa, T2 to Aïn Diab and Sidi Bernoussi, T3 to Casa-Port and Hay Al Wahda, T4 to
 * Mohammed Erradi. The ONCF Al Bidaoui trains are not on the board.
 *
 * Names, Arabic script, colours and correspondences: the official casatramway.ma network map (2025).
 * Coordinates: OpenStreetMap (ODbL) stop positions of the eight T1–T4 route relations, 2026-12-01;
 * Driss El Harti / Idriss El Allam, missing from OSM, sit where the T3 and T4 tracks meet.
 */
const mid = (a: [number, number], b: [number, number]): { lat: number; lng: number } => ({
  lat: Number(((a[0] + b[0]) / 2).toFixed(6)),
  lng: Number(((a[1] + b[1]) / 2).toFixed(6)),
});

const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Ring — T1
  okba: { name: '오크바 이븐 나피', fullName: '오크바 이븐 나피 · 물레이 라시드', ...mid([33.572885, -7.532575], [33.571505, -7.53127]) },
  forces_aux: { name: '포르스 오질리에르', fullName: '포르스 오질리에르', lat: 33.574705, lng: -7.539456 },
  hay_raja: { name: '하이 라자', fullName: '하이 라자', lat: 33.576658, lng: -7.54849 },
  ibn_tachfine: { name: '이븐 타슈핀', fullName: '이븐 타슈핀 · 음다크라', ...mid([33.580818, -7.563404], [33.581225, -7.563428]) },
  hay_mohammadi: { name: '하이 모하마디', fullName: '하이 모하마디', lat: 33.585615, lng: -7.566776 },
  ali_yaata: { name: '알리 야타', fullName: '알리 야타 · 카리에르 상트랄', ...mid([33.591449, -7.569954], [33.592751, -7.564455]) },
  abattoirs: { name: '옛 도축장', fullName: '옛 도축장', lat: 33.590969, lng: -7.578584 },
  bahmad: { name: '바흐마드', fullName: '바흐마드', lat: 33.594797, lng: -7.586467 },
  casa_voyageurs: { name: '카사 부아야죄르', fullName: '카사 부아야죄르역', lat: 33.590338, lng: -7.591965 },
  al_yassir: { name: '알 야시르 광장', fullName: '알 야시르 광장', lat: 33.59292, lng: -7.596932 },
  diouri: { name: '모하메드 디우리', fullName: '모하메드 디우리 · 모하메드 스미하', ...mid([33.593705, -7.607768], [33.593173, -7.608719]) },
  marche_central: { name: '중앙시장', fullName: '중앙시장', lat: 33.594587, lng: -7.612634 },
  nations_unies: { name: '국제연합 광장', fullName: '국제연합 광장 · 구 메디나', lat: 33.595118, lng: -7.6181 },
  mohammed_v: { name: '모하메드 5세 광장', fullName: '모하메드 5세 광장 · 아랍연맹 공원', ...mid([33.589634, -7.619993], [33.588111, -7.622055]) },
  hassan_ii: { name: '하산 2세 대로', fullName: '하산 2세 대로', lat: 33.584121, lng: -7.623058 },
  hopitaux: { name: '병원가', fullName: '병원가', lat: 33.580012, lng: -7.624824 },
  abdelmoumen: { name: '압델무멘', fullName: '압델무멘 · 아누알', ...mid([33.570558, -7.625958], [33.569442, -7.624929]) },
  // Ring — T2
  hermitage: { name: '에르미타주', fullName: '에르미타주', lat: 33.569217, lng: -7.617906 },
  el_fida: { name: '엘 피다', fullName: '엘 피다', lat: 33.566508, lng: -7.607274 },
  sraghna: { name: '스라그나 광장', fullName: '스라그나 광장', lat: 33.569634, lng: -7.602163 },
  derb_sultan: { name: '데르브 술탄', fullName: '데르브 술탄 · 데르브 톨바', ...mid([33.572148, -7.595842], [33.571212, -7.596804]) },
  hay_el_farah: { name: '하이 엘 파라', fullName: '하이 엘 파라', lat: 33.571685, lng: -7.586359 },
  derb_milan: { name: '데르브 밀란', fullName: '데르브 밀란 · 하이 티시르', ...mid([33.571982, -7.580731], [33.572427, -7.580579]) },
  // Ring — T4
  chtaiba: { name: '슈타이바 공원', fullName: '슈타이바 공원', lat: 33.565322, lng: -7.570943 },
  assalama: { name: '하이 아살라마', fullName: '하이 아살라마', lat: 33.568046, lng: -7.558721 },
  bouziane: { name: '모하메드 부지안', fullName: '모하메드 부지안', lat: 33.563896, lng: -7.554553 },
  driss_el_harti: { name: '드리스 엘 하르티', fullName: '드리스 엘 하르티 · 이드리스 엘 알람', lat: 33.5609, lng: -7.552 },
  hay_el_falah: { name: '하이 엘 팔라', fullName: '하이 엘 팔라', lat: 33.563244, lng: -7.547967 },
  joudar: { name: '모하메드 주다르', fullName: '모하메드 주다르', lat: 33.568416, lng: -7.53626 },
  // T3 and T4 inside the ring
  victoire: { name: '빅투아르 광장', fullName: '빅투아르 광장 · 자베르 이븐 하얀', ...mid([33.588331, -7.608561], [33.588796, -7.607725]) },
  habous: { name: '하부스', fullName: '하부스(신 메디나)', lat: 33.578961, lng: -7.60071 },
  garage_allal: { name: '가라주 알랄', fullName: '가라주 알랄', lat: 33.576031, lng: -7.599128 },
  ifni: { name: '이프니', fullName: '이프니', lat: 33.584786, lng: -7.598131 },
  ain_borja: { name: '아인 보르자', fullName: '아인 보르자', lat: 33.580371, lng: -7.591882 },
  oulad_ziane: { name: '울라드 지안', fullName: '울라드 지안 버스터미널', lat: 33.57612, lng: -7.585876 },
  // T2 inside the ring
  cim_achouhada: { name: '아추하다 묘지', fullName: '아추하다 묘지', lat: 33.576598, lng: -7.574425 },
  hay_adil: { name: '하이 아딜', fullName: '하이 아딜', lat: 33.579262, lng: -7.568151 },
  // T3 outside the ring (Sbata)
  derb_chorfa: { name: '데르브 초르파', fullName: '데르브 초르파', lat: 33.566494, lng: -7.595586 },
  dar_touzani: { name: '다르 아투자니', fullName: '다르 아투자니', lat: 33.548916, lng: -7.586526 },
  bd_mohammed_vi: { name: '모하메드 6세 대로', fullName: '모하메드 6세 대로', lat: 33.543558, lng: -7.580817 },
  ennaciri: { name: '압데슬람 엔나시리', fullName: '압데슬람 엔나시리', lat: 33.548387, lng: -7.572641 },
  lalla_meriem: { name: '하이 랄라 메리엠', fullName: '하이 랄라 메리엠', lat: 33.55703, lng: -7.55841 },
};

const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  // Ring
  achouhada: { name: '아추하다', lat: 33.58852, lng: -7.567732 },
  grande_ceinture: { name: '그랑드 생튀르', lat: 33.590387, lng: -7.57376 },
  resistance: { name: '레지스탕스', lat: 33.593464, lng: -7.603158 },
  fac_medecine: { name: '의과대학', lat: 33.574921, lng: -7.625799 },
  deux_mars: { name: '3월 2일', lat: 33.569121, lng: -7.612701 },
  bd_nil: { name: '닐 대로', lat: 33.56656, lng: -7.564808 },
  ben_msick: { name: '벤 음시크 대학', lat: 33.566084, lng: -7.543033 },
  // T3 and T4 inside the ring
  zerktouni: { name: '모하메드 제르크투니', lat: 33.584943, lng: -7.605937 },
  mers_sultan: { name: '메르스 술탄', lat: 33.587857, lng: -7.617087 },
  gironde: { name: '라 지롱드', lat: 33.587779, lng: -7.601189 },
  // T2 outside the ring
  kissariat: { name: '키사리아트 하이 모하마디', lat: 33.587094, lng: -7.563576 },
  // T3 outside the ring
  doukkali: { name: '아부 슈아이브 두칼리', lat: 33.561775, lng: -7.594766 },
  afriquia: { name: '아프리키아', lat: 33.554969, lng: -7.592627 },
  six_novembre: { name: '11월 6일', lat: 33.546415, lng: -7.575984 },
  jardin_alesco: { name: '알레스코 공원', lat: 33.550705, lng: -7.568799 },
};

const RING_STATIONS = [
  // T1
  'okba', 'forces_aux', 'hay_raja', 'ibn_tachfine', 'hay_mohammadi', 'achouhada', 'ali_yaata', 'grande_ceinture',
  'abattoirs', 'bahmad', 'casa_voyageurs', 'al_yassir', 'resistance', 'diouri', 'marche_central', 'nations_unies',
  'mohammed_v', 'hassan_ii', 'hopitaux', 'fac_medecine', 'abdelmoumen',
  // T2
  'hermitage', 'deux_mars', 'el_fida', 'sraghna', 'derb_sultan', 'hay_el_farah', 'derb_milan',
  // T4
  'chtaiba', 'bd_nil', 'assalama', 'bouziane', 'driss_el_harti', 'hay_el_falah', 'ben_msick', 'joudar',
];

// Colours of the official casatramway.ma network map
const T1_COLOR = '#E18B3D';
const T2_COLOR = '#F2DE4B';
const T3_COLOR = '#A16375';
const T4_COLOR = '#6596BA';

const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'RING',
    name: '트램 순환 링(T1·T2·T4)',
    color: T1_COLOR,
    isLoop: true,
    mode: 'tram',
    stations: RING_STATIONS,
    segments: [
      { id: 't1', from: 'okba', name: '트램 T1', color: T1_COLOR },
      { id: 't2', from: 'abdelmoumen', name: '트램 T2', color: T2_COLOR },
      { id: 't4', from: 'derb_milan', name: '트램 T4', color: T4_COLOR },
    ],
  },
  {
    id: 'T3',
    name: '트램 T3',
    color: T3_COLOR,
    isLoop: false,
    mode: 'tram',
    stations: [
      'diouri', 'victoire', 'zerktouni', 'habous', 'garage_allal', 'derb_sultan', 'derb_chorfa', 'doukkali',
      'afriquia', 'dar_touzani', 'bd_mohammed_vi', 'six_novembre', 'ennaciri', 'jardin_alesco', 'lalla_meriem',
      'driss_el_harti',
    ],
  },
  {
    id: 'T4',
    name: '트램 T4',
    color: T4_COLOR,
    isLoop: false,
    mode: 'tram',
    stations: ['mohammed_v', 'mers_sultan', 'victoire', 'gironde', 'ifni', 'ain_borja', 'oulad_ziane', 'derb_milan'],
  },
  {
    id: 'T2',
    name: '트램 T2',
    color: T2_COLOR,
    isLoop: false,
    mode: 'tram',
    stations: ['derb_milan', 'cim_achouhada', 'hay_adil', 'ibn_tachfine', 'kissariat', 'ali_yaata'],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '물레이 라시드', color: '#8B5A2B', stations: ['forces_aux', 'joudar', 'hay_el_falah'] },
  { id: 'B', name: '벤 음시크', color: '#5BA4CF', stations: ['chtaiba', 'assalama', 'bouziane'] },
  { id: 'C', name: '하이 모하마디', color: '#E06D94', stations: ['ibn_tachfine', 'hay_mohammadi', 'ali_yaata'] },
  { id: 'D', name: '벨베데르', color: '#F08C2E', stations: ['abattoirs', 'bahmad', 'al_yassir'] },
  { id: 'E', name: '시디 오트만', color: '#D94343', stations: ['driss_el_harti', 'lalla_meriem', 'ennaciri'] },
  { id: 'F', name: '스바타', color: '#E8C53A', stations: ['derb_chorfa', 'dar_touzani', 'bd_mohammed_vi'] },
  { id: 'G', name: '도심', color: '#3FA36C', stations: ['diouri', 'marche_central', 'nations_unies'] },
  { id: 'H', name: '에르미타주', color: '#8E5AD1', stations: ['hassan_ii', 'hopitaux', 'hermitage'] },
  { id: 'I', name: '엘 피다', color: '#2F8F9D', stations: ['el_fida', 'sraghna', 'derb_sultan'] },
  { id: 'J', name: '하이 엘 파라', color: '#4A7BD0', stations: ['hay_el_farah', 'garage_allal', 'oulad_ziane'] },
  { id: 'K', name: '하이 아딜', color: '#C2577A', stations: ['hay_raja', 'hay_adil', 'cim_achouhada'] },
  { id: 'L', name: '메르스 술탄', color: '#1E2A78', stations: ['victoire', 'ifni', 'ain_borja'] },
];

// Riyadh's twelve-zone ladder (developed rents at 90%), with zones ordered by measured stops per cell
// (4 × medium AI, 200 games, docs/qa/casablanca-data): the cells right after a ring dot are landing
// magnets (Assalama, Joudar, Ali Yaata and the Abattoirs at 1.8–2.5× the mean in Classic and Speed)
// and sit in the cheap zones, while the crossing lines inside the ring see 0.1–0.3× (Victoire, Ifni,
// Aïn Borja, Hay Adil, Cimetière Achouhada) and carry the dearest ones, as on Riyadh's inner lines.
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  forces_aux: { kind: 'street', groupId: 'A', price: 60, rent: [2, 8, 24, 72, 130, 184], houseCost: 50 },
  joudar: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 30, 86, 144, 202], houseCost: 50 },
  hay_el_falah: { kind: 'street', groupId: 'A', price: 70, rent: [3, 12, 34, 100, 166, 234], houseCost: 50 },
  // Zone B
  chtaiba: { kind: 'street', groupId: 'B', price: 85, rent: [4, 15, 38, 116, 180, 252], houseCost: 50 },
  assalama: { kind: 'street', groupId: 'B', price: 90, rent: [4, 16, 42, 126, 194, 266], houseCost: 50 },
  bouziane: { kind: 'street', groupId: 'B', price: 100, rent: [5, 18, 48, 140, 208, 284], houseCost: 50 },
  // Zone C
  ibn_tachfine: { kind: 'street', groupId: 'C', price: 110, rent: [6, 24, 60, 184, 274, 374], houseCost: 50 },
  hay_mohammadi: { kind: 'street', groupId: 'C', price: 120, rent: [7, 28, 68, 202, 302, 396], houseCost: 50 },
  ali_yaata: { kind: 'street', groupId: 'C', price: 130, rent: [8, 32, 86, 256, 364, 454], houseCost: 50 },
  // Zone D
  abattoirs: { kind: 'street', groupId: 'D', price: 130, rent: [10, 48, 130, 388, 544, 662], houseCost: 100 },
  bahmad: { kind: 'street', groupId: 'D', price: 140, rent: [11, 52, 140, 418, 580, 702], houseCost: 100 },
  al_yassir: { kind: 'street', groupId: 'D', price: 140, rent: [11, 52, 140, 418, 580, 702], houseCost: 100 },
  // Zone E
  driss_el_harti: { kind: 'street', groupId: 'E', price: 150, rent: [12, 54, 140, 410, 568, 698], houseCost: 100 },
  lalla_meriem: { kind: 'street', groupId: 'E', price: 160, rent: [13, 58, 156, 432, 604, 774], houseCost: 100 },
  ennaciri: { kind: 'street', groupId: 'E', price: 170, rent: [14, 64, 166, 454, 630, 800], houseCost: 100 },
  // Zone F
  derb_chorfa: { kind: 'street', groupId: 'F', price: 180, rent: [16, 72, 186, 512, 702, 886], houseCost: 100 },
  dar_touzani: { kind: 'street', groupId: 'F', price: 180, rent: [16, 72, 186, 512, 702, 886], houseCost: 100 },
  bd_mohammed_vi: { kind: 'street', groupId: 'F', price: 190, rent: [18, 80, 194, 532, 716, 904], houseCost: 100 },
  // Zone G
  diouri: { kind: 'street', groupId: 'G', price: 200, rent: [20, 96, 238, 648, 864, 1080], houseCost: 150 },
  marche_central: { kind: 'street', groupId: 'G', price: 210, rent: [22, 104, 256, 692, 922, 1152], houseCost: 150 },
  nations_unies: { kind: 'street', groupId: 'G', price: 220, rent: [24, 112, 274, 748, 972, 1188], houseCost: 150 },
  // Zone H
  hassan_ii: { kind: 'street', groupId: 'H', price: 220, rent: [22, 104, 260, 706, 936, 1160], houseCost: 150 },
  hopitaux: { kind: 'street', groupId: 'H', price: 230, rent: [24, 112, 280, 760, 986, 1196], houseCost: 150 },
  hermitage: { kind: 'street', groupId: 'H', price: 240, rent: [26, 120, 302, 814, 1022, 1224], houseCost: 150 },
  // Zone I
  el_fida: { kind: 'street', groupId: 'I', price: 250, rent: [28, 136, 356, 886, 1088, 1288], houseCost: 150 },
  sraghna: { kind: 'street', groupId: 'I', price: 260, rent: [30, 140, 378, 922, 1124, 1324], houseCost: 150 },
  derb_sultan: { kind: 'street', groupId: 'I', price: 260, rent: [30, 140, 382, 932, 1134, 1336], houseCost: 150 },
  // Zone J
  hay_el_farah: { kind: 'street', groupId: 'J', price: 280, rent: [32, 152, 402, 972, 1188, 1404], houseCost: 200 },
  garage_allal: { kind: 'street', groupId: 'J', price: 290, rent: [34, 160, 426, 1008, 1224, 1440], houseCost: 200 },
  oulad_ziane: { kind: 'street', groupId: 'J', price: 300, rent: [36, 168, 450, 1036, 1264, 1468], houseCost: 200 },
  // Zone K
  hay_raja: { kind: 'street', groupId: 'K', price: 310, rent: [38, 182, 490, 1102, 1328, 1552], houseCost: 200 },
  hay_adil: { kind: 'street', groupId: 'K', price: 320, rent: [40, 190, 508, 1138, 1368, 1598], houseCost: 200 },
  cim_achouhada: { kind: 'street', groupId: 'K', price: 330, rent: [42, 200, 532, 1180, 1412, 1642], houseCost: 200 },
  // Zone L
  victoire: { kind: 'street', groupId: 'L', price: 370, rent: [52, 236, 620, 1408, 1688, 1972], houseCost: 200 },
  ifni: { kind: 'street', groupId: 'L', price: 380, rent: [56, 244, 648, 1484, 1792, 2096], houseCost: 200 },
  ain_borja: { kind: 'street', groupId: 'L', price: 400, rent: [64, 256, 688, 1612, 1958, 2304], houseCost: 200 },

  // 4 Transfer Hubs: the three joints of the ring and the railway station
  okba: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // T1 and T4 (Moulay Rachid)
  abdelmoumen: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // T1 and T2 (Anoual)
  derb_milan: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // T2 and T4 (Hay Tissir), both ways
  casa_voyageurs: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // the main ONCF station

  // 2 Landmarks
  mohammed_v: { kind: 'landmark', price: 150, rent: [4, 10] }, // Place Mohammed V and the Ligue Arabe park
  habous: { kind: 'landmark', price: 150, rent: [4, 10] }, // the Habous quarter (New Medina)
};

const CARDS: CardSpec[] = [
  { id: 'cas-news-1', deck: 'news', title: '재즈 축제 심야 연장 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'cas-news-2', deck: 'news', title: '하부스 수공예 시장 축제', text: '하부스로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'habous' } },
  { id: 'cas-news-3', deck: 'news', title: '구 메디나 성벽 복원 완료', text: '국제연합 광장으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'nations_unies' } },
  { id: 'cas-news-4', deck: 'news', title: '대서양 폭풍 경보로 버스 운행 중단', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'cas-news-5', deck: 'news', title: '겨울 폭우로 도로 침수', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'cas-news-6', deck: 'news', title: '하산 2세 모스크 야간 조명', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'cas-news-7', deck: 'news', title: '코르니슈 여름 축제 광고 계약', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'cas-news-8', deck: 'news', title: '승강장 안전 캠페인 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'cas-news-9', deck: 'news', title: '카사블랑카 마라톤 도로 통제로 우회', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'cas-news-10', deck: 'news', title: '변전소 정전으로 운행 중단', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'cas-news-11', deck: 'news', title: '바닷바람 염분 부식 선로 정비', text: '시설 1단계마다 25, 복합역사마다 100을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'cas-news-12', deck: 'news', title: '탕헤르행 고속열차 증편', text: '카사 부아야죄르로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'casa_voyageurs' } },
  { id: 'cas-news-13', deck: 'news', title: '아랍연맹 공원 야간 개장', text: '모하메드 5세 광장으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'mohammed_v' } },
  { id: 'cas-news-14', deck: 'news', title: '2030 월드컵 준비 교통 기금', text: '150단위를 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'cas-news-15', deck: 'news', title: '아프리카 도시교통 협의회 의장 선출', text: '다른 운영사에 50씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'cas-news-16', deck: 'news', title: '무임승차 과태료', text: '15단위를 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'cas-notice-1', deck: 'notice', title: '통합 교통카드 정산', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'cas-notice-2', deck: 'notice', title: '교통카드 운임 환급', text: '200단위를 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'cas-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'cas-notice-4', deck: 'notice', title: '정류장 상업 임대권 매각', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'cas-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'cas-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'cas-notice-7', deck: 'notice', title: '크루즈 관광 수익 배분', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'cas-notice-8', deck: 'notice', title: '차량기지 태양광 전력 절감', text: '20단위를 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'cas-notice-9', deck: 'notice', title: '2012년 12월 12일 개통 기념일', text: '다른 운영사들에게서 10씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'cas-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'cas-notice-11', deck: 'notice', title: '구 메디나 외관 복원 분담금', text: '100단위를 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'cas-notice-12', deck: 'notice', title: '트램 기관사 교육', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'cas-notice-13', deck: 'notice', title: '심야 운행 자문료', text: '25단위를 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'cas-notice-14', deck: 'notice', title: '대서양 해무 대비 신호 정비', text: '시설 1단계마다 40, 복합역사마다 115를 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'cas-notice-15', deck: 'notice', title: '정류장 디자인상 2위', text: '10단위를 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'cas-notice-16', deck: 'notice', title: '교통 기금 반환', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = 33.578;
const CENTER_LNG = -7.588;
const SCALE_Z = 420;
const SCALE_X = SCALE_Z * Math.cos((CENTER_LAT * Math.PI) / 180);

function projectGeo(lat: number, lng: number): [number, number] {
  return [(lng - CENTER_LNG) * SCALE_X, -(lat - CENTER_LAT) * SCALE_Z];
}

/**
 * The Atlantic shore, simplified (Douglas–Peucker 0.0006°) from the OpenStreetMap `natural=coastline`
 * (© OpenStreetMap contributors, ODbL) between Aïn Diab and Aïn Sebaâ, with the port's breakwaters and
 * basins, closed through the ocean to the north. The Hassan II Mosque's platform counts as land.
 */
const ATLANTIC_GEO: [number, number][] = [
  [33.6597, -7.4721], [33.6555, -7.4782], [33.6548, -7.4820], [33.6540, -7.4829], [33.6526, -7.4827],
  [33.6518, -7.4851], [33.6499, -7.4857], [33.6401, -7.5039], [33.6358, -7.5096], [33.6365, -7.5107],
  [33.6356, -7.5102], [33.6283, -7.5217], [33.6205, -7.5359], [33.6197, -7.5511], [33.6158, -7.5588],
  [33.6175, -7.5615], [33.6152, -7.5628], [33.6098, -7.5740], [33.6076, -7.5757], [33.6063, -7.5807],
  [33.6098, -7.5829], [33.6094, -7.5837], [33.6075, -7.5825], [33.6068, -7.5855], [33.6084, -7.5865],
  [33.6091, -7.5849], [33.6100, -7.5855], [33.6092, -7.5853], [33.6086, -7.5866], [33.6100, -7.5874],
  [33.6127, -7.5820], [33.6099, -7.5883], [33.6137, -7.5908], [33.6081, -7.5884], [33.6101, -7.5896],
  [33.6095, -7.5908], [33.6132, -7.5940], [33.6128, -7.5977], [33.6078, -7.5949], [33.6071, -7.5960],
  [33.6056, -7.5956], [33.6056, -7.5968], [33.6099, -7.5995], [33.6085, -7.6027], [33.6111, -7.6043],
  [33.6106, -7.6054], [33.6022, -7.6001], [33.6022, -7.6023], [33.6078, -7.6059], [33.6069, -7.6080],
  [33.6023, -7.6051], [33.6024, -7.6073], [33.6089, -7.6114], [33.6074, -7.6132], [33.6029, -7.6103],
  [33.6026, -7.6116], [33.6056, -7.6142], [33.6044, -7.6156], [33.6025, -7.6145], [33.6024, -7.6162],
  [33.6013, -7.6162], [33.6013, -7.6169], [33.6034, -7.6164], [33.6053, -7.6185], [33.6059, -7.6178],
  [33.6048, -7.6162], [33.6059, -7.6158], [33.6063, -7.6173], [33.6104, -7.6129], [33.6125, -7.6093],
  [33.6134, -7.6061], [33.6127, -7.6053], [33.6138, -7.6055], [33.6183, -7.5936], [33.6192, -7.5941],
  [33.6205, -7.5916], [33.6113, -7.6125], [33.6074, -7.6169], [33.6077, -7.6202], [33.6094, -7.6215],
  [33.6108, -7.6262], [33.6083, -7.6300], [33.6092, -7.6341], [33.6069, -7.6342], [33.6048, -7.6399],
  [33.6052, -7.6455], [33.6077, -7.6495], [33.6090, -7.6502], [33.6140, -7.6502], [33.6159, -7.6521],
  [33.6119, -7.6535], [33.6115, -7.6550], [33.6087, -7.6562], [33.6039, -7.6607], [33.5978, -7.6716],
  [33.5973, -7.6776], [33.5988, -7.6791], [33.5914, -7.6803], [33.5846, -7.6936], [33.5834, -7.6999],
  [33.7, -7.7],
  [33.7, -7.4721],
];
const ATLANTIC_WORLD: [number, number][] = ATLANTIC_GEO.map(([lat, lng]) => {
  const [x, z] = projectGeo(lat, lng);
  return [Number(x.toFixed(3)), Number(z.toFixed(3))];
});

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
 * Render-only readability nudges (dots ≤ 1.0, cells ≤ 0.5 world units), applied last. T2's
 * Kissariat Hay Mohammadi runs 300 m east of T1's Hay Mohammadi: its dot moves east off the T1 cell.
 * The cell nudges give the 2D map's long French labels room in every locale (tests/label-placement):
 * Marché Central next to Place des Nations Unies, the T1 east end, Abdelmoumen beside Hermitage.
 */
export const CASABLANCA_READABILITY_NUDGES: Record<string, [number, number]> = {
  kissariat: [0.35, 0],
  marche_central: [-0.19, -0.06],
  hay_raja: [-0.31, 0.14],
  joudar: [-0.07, 0.14],
  abdelmoumen: [0.08, -0.38],
  ibn_tachfine: [-0.14, 0.16],
  hermitage: [0.02, -0.01],
  forces_aux: [0.4, 0.29],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(CASABLANCA_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) continue;
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildCasablancaStations(): Record<string, StationSpec> {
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
      i18n: CASABLANCA_STATION_I18N[id],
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
        if (!dot) throw new Error(`Casablanca dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: CASABLANCA_STATION_I18N[stId],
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

export const CASABLANCA_MAP: CityMapSpec = {
  id: 'casablanca',
  name: '카사블랑카',
  subtitle: '트램 T1·T2·T4 순환 링 + T3 · 42개 역',
  currencyUnit: '억',
  // 1 core unit = MAD 500,000 (about the dollar value of the other maps' units)
  currency: { code: 'MAD', symbol: 'MAD', unitValue: 500_000 },
  nativeLocale: 'ar',
  i18n: CASABLANCA_MAP_I18N,
  operatorNames: CASABLANCA_OPERATOR_NAMES,
  geoCenter: { lat: 33.5731, lng: -7.5898 },
  bgm: {
    theme: 'casablanca',
    acts: { A: 'casablancaA', B: 'casablancaB', C: 'casablancaC' },
    actStyles: CASABLANCA_BGM_ACT_STYLES,
  },
  loopLineId: 'RING',
  lines: LINES_RAW.map((l) => ({
    ...l,
    i18n: CASABLANCA_LINE_I18N[l.id],
    segments: l.segments?.map((s) => ({ ...s, i18n: CASABLANCA_SEGMENT_I18N[s.id] })),
  })),
  stations: buildCasablancaStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: CASABLANCA_ZONE_I18N[z.id] })),
  // HQ scan (all 24 ring streets, Classic / Speed / Hyper × 2 seeds × 840 games, then sets A–D with
  // --hqs × 5 scenarios × 2 seeds × 600 games, docs/qa/casablanca-hq): two on T1 east and north, one
  // on T1 west, one on T2, two on T4. Hay Raja (38%), Ali Yaata and Derb Sultan (31%) run warm and the
  // landing magnets right after a ring dot (Ali Yaata, Assalama, Joudar, the Abattoirs) stay out
  hqCandidates: ['hay_mohammadi', 'al_yassir', 'hopitaux', 'sraghna', 'chtaiba', 'hay_el_falah'],
  waterways: [],
  waterBodies: [
    {
      id: 'atlantic',
      name: '대서양',
      i18n: CASABLANCA_WATER_I18N.atlantic,
      polygon: ATLANTIC_WORLD,
    },
  ],
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  // Placeholder: the first UTC day after the release, set when the push date is known
  dailySince: '2026-12-02',
  cards: CARDS.map((c) => ({ ...c, i18n: CASABLANCA_CARD_I18N[c.id] })),
};
