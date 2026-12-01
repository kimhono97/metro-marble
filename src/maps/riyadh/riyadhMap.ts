import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  RIYADH_BGM_ACT_STYLES,
  RIYADH_CARD_I18N,
  RIYADH_LINE_I18N,
  RIYADH_MAP_I18N,
  RIYADH_OPERATOR_NAMES,
  RIYADH_SEGMENT_I18N,
  RIYADH_STATION_I18N,
  RIYADH_ZONE_I18N,
} from './riyadhI18n';

/**
 * Riyadh — a ring stitched from three Riyadh Metro lines, closed at official interchanges: the Blue
 * Line (KAFD → Qasr Al Hokm), the Orange Line (Qasr Al Hokm → An Naseem) and the Purple Line (An
 * Naseem → KAFD). The ring is one loop for the engine and is drawn per segment in each line's colour
 * (`segments`). The Yellow Line shares the Purple track from KAFD to SABIC; that stretch is drawn
 * once, as its own segment (shared-track rule), and Yellow's airport branch beyond SABIC is a dead
 * end left off the board.
 *
 * Inside the ring the Red Line (STC → Ministry of Education → Al Hamra) and the Green Line (Ministry
 * of Education → National Museum) both end on the ring or at an interchange. Cut dead ends: Blue
 * north of KAFD and south of Qasr Al Hokm, Red west of STC and east of Al Hamra, Orange west of
 * Qasr Al Hokm and east of An Naseem.
 *
 * Station names follow the network's current names (checked 2026-12-01; ISS-074 tracks the 2026
 * naming-rights tender). The banks and SABIC, whose names are sponsor deals, are dots: they never
 * carry a deed or a card. There is no surface water: Wadi Al Batha and Wadi Hanifa are dry.
 *
 * Coordinates: OpenStreetMap (ODbL) station nodes of the six line relations, checked against
 * Wikidata (CC0), 2026-12-01.
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Ring — Blue Line
  kafd: { name: 'KAFD', fullName: '킹 압둘라 금융지구(KAFD)', lat: 24.767549, lng: 46.643025 },
  al_murooj: { name: '알무루즈', fullName: '알무루즈', lat: 24.754252, lng: 46.65458 },
  kfd2: { name: '킹 파흐드 지구 2', fullName: '킹 파흐드 지구 2', lat: 24.736322, lng: 46.663637 },
  stc: { name: 'STC', fullName: 'STC(옛 올라야)', lat: 24.726784, lng: 46.666735 },
  al_wurud_2: { name: '알우루드 2', fullName: '알우루드 2', lat: 24.721278, lng: 46.671268 },
  al_urubah: { name: '알우루바', fullName: '알우루바·킹덤 센터', lat: 24.713472, lng: 46.675144 },
  kf_library: { name: '킹 파흐드 도서관', fullName: '킹 파흐드 국립도서관', lat: 24.690206, lng: 46.686933 },
  moi: { name: '내무부', fullName: '내무부', lat: 24.674423, lng: 46.694903 },
  al_murabba: { name: '알무라바', fullName: '알무라바', lat: 24.664733, lng: 46.70236 },
  national_museum: { name: '국립박물관', fullName: '국립박물관·무라바 궁', lat: 24.645363, lng: 46.713146 },
  qasr_al_hokm: { name: '까스르 알후큼', fullName: '까스르 알후큼·마스막 요새', lat: 24.628686, lng: 46.716453 },
  // Ring — Orange Line
  al_hilla: { name: '알힐라', fullName: '알힐라', lat: 24.632218, lng: 46.721812 },
  as_salhiyah: { name: '앗살히야', fullName: '앗살히야', lat: 24.63773, lng: 46.732861 },
  railway: { name: '철도역', fullName: '리야드 철도역', lat: 24.649485, lng: 46.740735 },
  al_malaz: { name: '알말라즈', fullName: '알말라즈', lat: 24.660408, lng: 46.744573 },
  jarir: { name: '자리르 지구', fullName: '자리르 지구', lat: 24.673033, lng: 46.760415 },
  al_rajhi: { name: '알라지히 모스크', fullName: '알라지히 대모스크', lat: 24.680204, lng: 46.779493 },
  harun_ar_rashid: { name: '하룬 아르라시드로', fullName: '하룬 아르라시드로', lat: 24.686027, lng: 46.795991 },
  an_naseem: { name: '안나심', fullName: '안나심', lat: 24.700448, lng: 46.827533 },
  // Ring — Purple Line (Yellow shares its track from SABIC to KAFD)
  as_salam: { name: '앗살람', fullName: '앗살람', lat: 24.722758, lng: 46.811231 },
  khurais: { name: '쿠라이스로', fullName: '쿠라이스로', lat: 24.740756, lng: 46.79864 },
  al_andalus: { name: '알안달루스', fullName: '알안달루스', lat: 24.756741, lng: 46.790278 },
  al_hamra: { name: '알함라', fullName: '알함라', lat: 24.776359, lng: 46.776507 },
  al_yarmuk: { name: '알야르무크', fullName: '알야르무크', lat: 24.791321, lng: 46.766339 },
  granada: { name: '그라나다', fullName: '그라나다', lat: 24.78649, lng: 46.729158 },
  uthman: { name: '우스만 빈 아판로', fullName: '우스만 빈 아판로', lat: 24.801457, lng: 46.696032 },
  ar_rabi: { name: '아르라비', fullName: '아르라비', lat: 24.786347, lng: 46.660197 },
  // Red Line
  al_wurud: { name: '알우루드', fullName: '알우루드', lat: 24.733333, lng: 46.677243 },
  king_abdulaziz_rd: { name: '킹 압둘아지즈로', fullName: '킹 압둘아지즈로', lat: 24.736744, lng: 46.685327 },
  moe: { name: '교육부', fullName: '교육부', lat: 24.740548, lng: 46.695629 },
  an_nuzhah: { name: '안누즈하', fullName: '안누즈하', lat: 24.748161, lng: 46.712446 },
  exhibition: { name: '리야드 전시센터', fullName: '리야드 전시센터', lat: 24.754534, lng: 46.727116 },
  kbw: { name: '칼리드 빈 알왈리드로', fullName: '칼리드 빈 알왈리드로', lat: 24.767821, lng: 46.75938 },
  // Green Line
  salahaddin: { name: '살라후딘', fullName: '살라후딘', lat: 24.728522, lng: 46.700685 },
  sulimaniyah: { name: '앗술라이마니야', fullName: '앗술라이마니야', lat: 24.71288, lng: 46.700221 },
  abu_dhabi_sq: { name: '아부다비 광장', fullName: '아부다비 광장', lat: 24.70617, lng: 46.716253 },
  officers_club: { name: '장교 클럽', fullName: '장교 클럽', lat: 24.698282, lng: 46.717914 },
  gosi: { name: 'GOSI', fullName: '사회보험청(GOSI)', lat: 24.686753, lng: 46.718137 },
  al_wizarat: { name: '알위자라트', fullName: '알위자라트(부처 거리)', lat: 24.675379, lng: 46.718384 },
  mod: { name: '국방부', fullName: '국방부', lat: 24.667902, lng: 46.718234 },
  mewa: { name: '환경수자원농업부', fullName: '환경·수자원·농업부', lat: 24.65986, lng: 46.717701 },
  mof: { name: '재무부', fullName: '재무부', lat: 24.652648, lng: 46.716399 },
};

const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  // Ring — Blue Line
  kfd1: { name: '킹 파흐드 지구', lat: 24.744938, lng: 46.659235 },
  alinma: { name: '알인마 은행', lat: 24.703454, lng: 46.680213 },
  albilad: { name: '알빌라드 은행', lat: 24.696513, lng: 46.683726 },
  passport: { name: '여권청', lat: 24.659785, lng: 46.704251 },
  al_batha: { name: '알바트하', lat: 24.638309, lng: 46.714875 },
  // Ring — Orange Line
  al_margab: { name: '알마르가브', lat: 24.634477, lng: 46.726309 },
  first_industrial: { name: '제1산업도시', lat: 24.644712, lng: 46.739428 },
  // Ring — Purple and Yellow Lines
  sabic: { name: 'SABIC', lat: 24.807066, lng: 46.709295 },
  // Green Line
  ad_dhabab: { name: '앗다바브', lat: 24.709686, lng: 46.707763 },
};

const RING_STATIONS = [
  // Blue Line
  'kafd', 'al_murooj', 'kfd1', 'kfd2', 'stc', 'al_wurud_2', 'al_urubah', 'alinma', 'albilad', 'kf_library',
  'moi', 'al_murabba', 'passport', 'national_museum', 'al_batha', 'qasr_al_hokm',
  // Orange Line
  'al_hilla', 'al_margab', 'as_salhiyah', 'first_industrial', 'railway', 'al_malaz', 'jarir', 'al_rajhi',
  'harun_ar_rashid', 'an_naseem',
  // Purple Line (Yellow shares SABIC → KAFD)
  'as_salam', 'khurais', 'al_andalus', 'al_hamra', 'al_yarmuk', 'granada', 'sabic', 'uthman', 'ar_rabi',
];

const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'RING',
    name: '순환 링(블루·오렌지·퍼플)',
    // Blue Line; each segment keeps its own line's colour. No official hex values are published
    // (ISS-075): Wikipedia's network colours, Purple lightened from #984B9D for the dark board.
    color: '#00AEE6',
    isLoop: true,
    stations: RING_STATIONS,
    segments: [
      { id: 'blue', from: 'kafd', name: '블루선', color: '#00AEE6' },
      { id: 'orange', from: 'qasr_al_hokm', name: '오렌지선', color: '#F68D38' },
      { id: 'purple', from: 'an_naseem', name: '퍼플선', color: '#B062C2' },
      // KAFD–SABIC is shared with the Yellow Line and drawn once
      { id: 'purple_yellow', from: 'sabic', name: '퍼플·옐로선', color: '#B062C2' },
    ],
  },
  {
    id: 'L2',
    name: '레드선',
    color: '#EF3434',
    isLoop: false,
    stations: ['stc', 'al_wurud', 'king_abdulaziz_rd', 'moe', 'an_nuzhah', 'exhibition', 'kbw', 'al_hamra'],
  },
  {
    id: 'L5',
    name: '그린선',
    color: '#42B649',
    isLoop: false,
    stations: [
      'moe', 'salahaddin', 'sulimaniyah', 'ad_dhabab', 'abu_dhabi_sq', 'officers_club', 'gosi', 'al_wizarat',
      'mod', 'mewa', 'mof', 'national_museum',
    ],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '앗디라', color: '#8B5A2B', stations: ['al_murabba', 'al_hilla', 'as_salhiyah'] },
  { id: 'B', name: '킹 파흐드 지구', color: '#5BA4CF', stations: ['al_murooj', 'kfd2', 'stc'] },
  { id: 'C', name: '그라나다·아르라비', color: '#E06D94', stations: ['granada', 'uthman', 'ar_rabi'] },
  { id: 'D', name: '남부 부처 거리', color: '#F08C2E', stations: ['mod', 'mewa', 'mof'] },
  { id: 'E', name: '알위자라트', color: '#D94343', stations: ['officers_club', 'gosi', 'al_wizarat'] },
  { id: 'F', name: '올라야', color: '#E8C53A', stations: ['al_wurud_2', 'al_urubah', 'moi'] },
  { id: 'G', name: '알함라', color: '#3FA36C', stations: ['al_andalus', 'al_hamra', 'al_yarmuk'] },
  { id: 'H', name: '알말라즈', color: '#8E5AD1', stations: ['al_malaz', 'jarir', 'al_rajhi'] },
  { id: 'I', name: '앗라우다', color: '#2F8F9D', stations: ['harun_ar_rashid', 'as_salam', 'khurais'] },
  { id: 'J', name: '앗술라이마니야', color: '#4A7BD0', stations: ['salahaddin', 'sulimaniyah', 'abu_dhabi_sq'] },
  { id: 'K', name: '안누즈하', color: '#C2577A', stations: ['an_nuzhah', 'exhibition', 'kbw'] },
  { id: 'L', name: '알우루드', color: '#1E2A78', stations: ['al_wurud', 'king_abdulaziz_rd', 'moe'] },
];

// Madrid's twelve-zone ladder with developed rents (facility level 2 and up) at 90%. Riyadh's few dots
// make the cell right after a dot a landing magnet in the direction of travel (King Fahad Library
// 3.4–3.8× the mean stops in clockwise presets) while the inner Red and Green lines see 0.1–0.7×: the
// two strongest magnets are the landmarks, the busy Blue north is priced low and the quiet inner lines
// carry the top zones. With the top zone on the Blue north, Speed bankrupted 28–31% of operators. At
// 80% developed rents the weak → medium AI step closed in Trade (3.3 pp over four seeds); at 100%
// Speed bankruptcy rose to 5% and Hyper's beginner → weak step fell to 1.8 pp (docs/qa).
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  al_murabba: { kind: 'street', groupId: 'A', price: 60, rent: [2, 8, 24, 72, 130, 184], houseCost: 50 },
  al_hilla: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 30, 86, 144, 202], houseCost: 50 },
  as_salhiyah: { kind: 'street', groupId: 'A', price: 70, rent: [3, 12, 34, 100, 166, 234], houseCost: 50 },
  // Zone B
  al_murooj: { kind: 'street', groupId: 'B', price: 85, rent: [4, 15, 38, 116, 180, 252], houseCost: 50 },
  kfd2: { kind: 'street', groupId: 'B', price: 90, rent: [4, 16, 42, 126, 194, 266], houseCost: 50 },
  stc: { kind: 'street', groupId: 'B', price: 100, rent: [5, 18, 48, 140, 208, 284], houseCost: 50 },
  // Zone C
  granada: { kind: 'street', groupId: 'C', price: 110, rent: [6, 24, 60, 184, 274, 374], houseCost: 50 },
  uthman: { kind: 'street', groupId: 'C', price: 120, rent: [7, 28, 68, 202, 302, 396], houseCost: 50 },
  ar_rabi: { kind: 'street', groupId: 'C', price: 130, rent: [8, 32, 86, 256, 364, 454], houseCost: 50 },
  // Zone D
  mod: { kind: 'street', groupId: 'D', price: 130, rent: [10, 48, 130, 388, 544, 662], houseCost: 100 },
  mewa: { kind: 'street', groupId: 'D', price: 140, rent: [11, 52, 140, 418, 580, 702], houseCost: 100 },
  mof: { kind: 'street', groupId: 'D', price: 140, rent: [11, 52, 140, 418, 580, 702], houseCost: 100 },
  // Zone E
  officers_club: { kind: 'street', groupId: 'E', price: 150, rent: [12, 54, 140, 410, 568, 698], houseCost: 100 },
  gosi: { kind: 'street', groupId: 'E', price: 160, rent: [13, 58, 156, 432, 604, 774], houseCost: 100 },
  al_wizarat: { kind: 'street', groupId: 'E', price: 170, rent: [14, 64, 166, 454, 630, 800], houseCost: 100 },
  // Zone F
  al_wurud_2: { kind: 'street', groupId: 'F', price: 180, rent: [16, 72, 186, 512, 702, 886], houseCost: 100 },
  al_urubah: { kind: 'street', groupId: 'F', price: 180, rent: [16, 72, 186, 512, 702, 886], houseCost: 100 },
  moi: { kind: 'street', groupId: 'F', price: 190, rent: [18, 80, 194, 532, 716, 904], houseCost: 100 },
  // Zone G
  al_andalus: { kind: 'street', groupId: 'G', price: 200, rent: [20, 96, 238, 648, 864, 1080], houseCost: 150 },
  al_hamra: { kind: 'street', groupId: 'G', price: 210, rent: [22, 104, 256, 692, 922, 1152], houseCost: 150 },
  al_yarmuk: { kind: 'street', groupId: 'G', price: 220, rent: [24, 112, 274, 748, 972, 1188], houseCost: 150 },
  // Zone H
  al_malaz: { kind: 'street', groupId: 'H', price: 220, rent: [22, 104, 260, 706, 936, 1160], houseCost: 150 },
  jarir: { kind: 'street', groupId: 'H', price: 230, rent: [24, 112, 280, 760, 986, 1196], houseCost: 150 },
  al_rajhi: { kind: 'street', groupId: 'H', price: 240, rent: [26, 120, 302, 814, 1022, 1224], houseCost: 150 },
  // Zone I
  harun_ar_rashid: { kind: 'street', groupId: 'I', price: 250, rent: [28, 136, 356, 886, 1088, 1288], houseCost: 150 },
  as_salam: { kind: 'street', groupId: 'I', price: 260, rent: [30, 140, 378, 922, 1124, 1324], houseCost: 150 },
  khurais: { kind: 'street', groupId: 'I', price: 260, rent: [30, 140, 382, 932, 1134, 1336], houseCost: 150 },
  // Zone J
  salahaddin: { kind: 'street', groupId: 'J', price: 280, rent: [32, 152, 402, 972, 1188, 1404], houseCost: 200 },
  sulimaniyah: { kind: 'street', groupId: 'J', price: 290, rent: [34, 160, 426, 1008, 1224, 1440], houseCost: 200 },
  abu_dhabi_sq: { kind: 'street', groupId: 'J', price: 300, rent: [36, 168, 450, 1036, 1264, 1468], houseCost: 200 },
  // Zone K
  an_nuzhah: { kind: 'street', groupId: 'K', price: 310, rent: [38, 182, 490, 1102, 1328, 1552], houseCost: 200 },
  exhibition: { kind: 'street', groupId: 'K', price: 320, rent: [40, 190, 508, 1138, 1368, 1598], houseCost: 200 },
  kbw: { kind: 'street', groupId: 'K', price: 330, rent: [42, 200, 532, 1180, 1412, 1642], houseCost: 200 },
  // Zone L
  al_wurud: { kind: 'street', groupId: 'L', price: 370, rent: [52, 236, 620, 1408, 1688, 1972], houseCost: 200 },
  king_abdulaziz_rd: { kind: 'street', groupId: 'L', price: 380, rent: [56, 244, 648, 1484, 1792, 2096], houseCost: 200 },
  moe: { kind: 'street', groupId: 'L', price: 400, rent: [64, 256, 688, 1612, 1958, 2304], houseCost: 200 },

  // 4 Transfer Hubs: the three joints of the ring and the railway station
  kafd: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Blue, Purple and the Yellow airport line
  qasr_al_hokm: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Blue and Orange, the old city
  railway: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Riyadh station of the Dammam line
  an_naseem: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Orange and Purple

  // 2 Landmarks
  kf_library: { kind: 'landmark', price: 150, rent: [4, 10] }, // King Fahad National Library
  national_museum: { kind: 'landmark', price: 150, rent: [4, 10] }, // National Museum and Murabba Palace
};

const CARDS: CardSpec[] = [
  { id: 'rd-news-1', deck: 'news', title: '리야드 시즌 개막 심야 연장 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'rd-news-2', deck: 'news', title: '건국 기념일 국립박물관 특별전', text: '국립박물관으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'national_museum' } },
  { id: 'rd-news-3', deck: 'news', title: '킹덤 센터 스카이브리지 야간 개장', text: '알우루바로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'al_urubah' } },
  { id: 'rd-news-4', deck: 'news', title: '모래폭풍 경보로 버스 운행 중단', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'rd-news-5', deck: 'news', title: '겨울 폭우로 지하차도 침수', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'rd-news-6', deck: 'news', title: '누르 리야드 빛 축제', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'rd-news-7', deck: 'news', title: '디리야 전기차 레이스 광고 계약', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'rd-news-8', deck: 'news', title: '승강장 안전 캠페인 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'rd-news-9', deck: 'news', title: '리야드 마라톤 도로 통제로 우회', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'rd-news-10', deck: 'news', title: '변전소 정전으로 운행 중단', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'rd-news-11', deck: 'news', title: '선로·승강장 모래 제거 작업', text: '시설 1단계마다 25, 복합역사마다 100을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'rd-news-12', deck: 'news', title: '북부 철도 신규 열차 투입', text: '철도역으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'railway' } },
  { id: 'rd-news-13', deck: 'news', title: '킹 파흐드 국립도서관 야간 개관', text: '킹 파흐드 도서관으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'kf_library' } },
  { id: 'rd-news-14', deck: 'news', title: '엑스포 2030 준비 교통 기금', text: '150단위를 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'rd-news-15', deck: 'news', title: '걸프 교통 협의회 의장 선출', text: '다른 운영사에 50씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'rd-news-16', deck: 'news', title: '열차 안 음식 섭취 과태료', text: '15단위를 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'rd-notice-1', deck: 'notice', title: '통합 교통카드 정산', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'rd-notice-2', deck: 'notice', title: '교통카드 운임 환급', text: '200단위를 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'rd-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'rd-notice-4', deck: 'notice', title: '역사 상업 임대권 매각', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'rd-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'rd-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'rd-notice-7', deck: 'notice', title: '리야드 시즌 관광 수익 배분', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'rd-notice-8', deck: 'notice', title: '차량기지 태양광 전력 절감', text: '20단위를 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'rd-notice-9', deck: 'notice', title: '2024년 12월 1일 개통 기념일', text: '다른 운영사들에게서 10씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'rd-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'rd-notice-11', deck: 'notice', title: '앗디라 구시가 외관 복원 분담금', text: '100단위를 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'rd-notice-12', deck: 'notice', title: '무인운전 관제사 교육', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'rd-notice-13', deck: 'notice', title: '심야 운행 자문료', text: '25단위를 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'rd-notice-14', deck: 'notice', title: '한여름 50℃ 대비 냉방 정비', text: '시설 1단계마다 40, 복합역사마다 115를 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'rd-notice-15', deck: 'notice', title: '역사 건축 디자인상 2위', text: '10단위를 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'rd-notice-16', deck: 'notice', title: '교통 기금 반환', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = 24.715;
const CENTER_LNG = 46.735;
const SCALE_Z = 215;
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
 * Render-only readability nudges (dots ≤ 1.0, cells ≤ 0.5 world units). The relaxed layout passes
 * every spacing and track-clearance check as is, so the table is empty.
 */
export const RIYADH_READABILITY_NUDGES: Record<string, [number, number]> = {};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(RIYADH_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) continue;
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildRiyadhStations(): Record<string, StationSpec> {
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
      i18n: RIYADH_STATION_I18N[id],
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
        if (!dot) throw new Error(`Riyadh dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: RIYADH_STATION_I18N[stId],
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

export const RIYADH_MAP: CityMapSpec = {
  id: 'riyadh',
  name: '리야드',
  subtitle: '블루·오렌지·퍼플 순환 링 + 레드·그린선 · 42개 역',
  currencyUnit: '억',
  // 1 core unit = SAR 200,000 (about the dollar value of the other maps' units)
  currency: { code: 'SAR', symbol: 'SAR', unitValue: 200_000 },
  nativeLocale: 'ar',
  i18n: RIYADH_MAP_I18N,
  operatorNames: RIYADH_OPERATOR_NAMES,
  geoCenter: { lat: 24.7136, lng: 46.6753 },
  bgm: {
    theme: 'riyadh',
    acts: { A: 'riyadhA', B: 'riyadhB', C: 'riyadhC' },
    actStyles: RIYADH_BGM_ACT_STYLES,
  },
  loopLineId: 'RING',
  lines: LINES_RAW.map((l) => ({
    ...l,
    i18n: RIYADH_LINE_I18N[l.id],
    segments: l.segments?.map((s) => ({ ...s, i18n: RIYADH_SEGMENT_I18N[s.id] })),
  })),
  stations: buildRiyadhStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: RIYADH_ZONE_I18N[z.id] })),
  // HQ scan (all 21 ring streets, Classic / Speed / Hyper × 2 seeds × 840 games, then sets A–D with
  // --hqs × 5 scenarios × 2 seeds, docs/qa): six ring streets over all three segments, none of them
  // right after a dot. Al Urubah (Hyper 49%) and Uthman Bin Affan Rd (Classic / Trade 36–41% in a
  // set) are landing magnets and stay out; Ar Rabi still runs warm (31–34%)
  hqCandidates: ['kfd2', 'moi', 'al_hilla', 'jarir', 'al_hamra', 'ar_rabi'],
  waterways: [],
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  // Placeholder: the release session sets the first UTC day after the push
  dailySince: '2099-01-01',
  cards: CARDS.map((c) => ({ ...c, i18n: RIYADH_CARD_I18N[c.id] })),
};
