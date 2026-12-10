import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  TAIPEI_BGM_ACT_STYLES,
  TAIPEI_CARD_I18N,
  TAIPEI_LINE_I18N,
  TAIPEI_MAP_I18N,
  TAIPEI_OPERATOR_NAMES,
  TAIPEI_SEGMENT_I18N,
  TAIPEI_STATION_I18N,
  TAIPEI_WATER_I18N,
  TAIPEI_ZONE_I18N,
} from './taipeiI18n';

/**
 * Taipei — a ring stitched from four lines, closed at official interchanges: the Circular Line
 * (Dapinglin → New Taipei Industrial Park, its whole 14-station first stage), the Taoyuan Airport
 * MRT (New Taipei Industrial Park → Sanchong), the Zhonghe–Xinlu Line (Sanchong → Guting) and the
 * Songshan–Xindian Line (Guting → Dapinglin). The ring is one loop for the engine and is drawn per
 * segment in each line's colour (`segments`). The real Circular Line north, south and east
 * sections (about 2031–2034) would later replace this stitched ring.
 *
 * Inside the ring: the Bannan Line (Xinpu Minsheng → Ximen → Taipei Main Station → Zhongxiao
 * Xinsheng), the Tamsui–Xinyi Line (Minquan W. Rd. → Taipei Main Station → Chiang Kai-shek
 * Memorial Hall → Dongmen), the Songshan–Xindian Line (Guting → Ximen → Zhongshan → Songjiang
 * Nanjing), the Zhonghe branch (Guting → Jing'an), the Xinzhuang branch (Touqianzhuang → Sanchong)
 * and the Airport MRT link (Sanchong → Taipei Main Station).
 *
 * East of the ring the Bannan Line runs on to Nangang Exhibition Center and meets the Wenhu Line,
 * which loops back through Neihu and Songshan Airport to Nanjing Fuxing, Zhongxiao Fuxing and
 * Daan, where the Tamsui–Xinyi Line ends. Every non-loop line terminates at an interchange (zero
 * dead ends); the dead-end branches to Tamsui, Xiangshan (Taipei 101), Xindian, Luzhou, Huilong,
 * Dingpu, Taipei Zoo, Songshan and Taoyuan are left off the board.
 *
 * Interchange complexes: Xinpu (Bannan) and Xinpu Minsheng (Circular) are one cell at the
 * Circular Line stop; the Airport MRT's Taipei Main Station is merged into Taipei Main Station.
 *
 * Coordinates: Wikidata P625 (CC0), checked 2026-12-10. Line colours: Wikidata P465.
 * Rivers: simplified from OpenStreetMap (© OpenStreetMap contributors, ODbL).
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Ring — Circular Line (Yellow)
  dapinglin: { name: '다핑린', fullName: '다핑린', lat: 24.98294, lng: 121.54136 },
  xiulang_bridge: { name: '슈랑교', fullName: '슈랑교', lat: 24.99033, lng: 121.52499 },
  jingping: { name: '징핑', fullName: '징핑', lat: 24.99214, lng: 121.51609 },
  jingan: { name: '징안', fullName: '징안', lat: 24.99389, lng: 121.50472 },
  zhonghe: { name: '중허', fullName: '중허', lat: 25.00239, lng: 121.49621 },
  zhongyuan: { name: '중위안', fullName: '중위안', lat: 25.0082, lng: 121.48432 },
  banxin: { name: '반신', fullName: '반신', lat: 25.01452, lng: 121.47241 },
  banqiao: { name: '반차오', fullName: '반차오', lat: 25.01428, lng: 121.46367 },
  xinpu_minsheng: { name: '신푸민성', fullName: '신푸·신푸민성', lat: 25.02598, lng: 121.46673 },
  touqianzhuang: { name: '터우첸좡', fullName: '터우첸좡', lat: 25.03917, lng: 121.46056 },
  new_taipei_industrial_park: { name: '신베이 산업단지', fullName: '신베이 산업단지', lat: 25.06167, lng: 121.45861 },
  // Ring — Airport MRT (Purple)
  sanchong: { name: '싼충', fullName: '싼충', lat: 25.05583, lng: 121.48472 },
  // Ring — Zhonghe–Xinlu Line (Orange)
  cailiao: { name: '차이랴오', fullName: '차이랴오', lat: 25.06, lng: 121.49167 },
  taipei_bridge: { name: '타이베이교', fullName: '타이베이교', lat: 25.0628, lng: 121.4996 },
  daqiaotou: { name: '다차오터우', fullName: '다차오터우', lat: 25.06308, lng: 121.51358 },
  minquan_west_road: { name: '민취안시루', fullName: '민취안시루', lat: 25.06218, lng: 121.51969 },
  xingtian_temple: { name: '싱톈궁', fullName: '싱톈궁', lat: 25.05919, lng: 121.53317 },
  songjiang_nanjing: { name: '쑹장난징', fullName: '쑹장난징', lat: 25.052, lng: 121.53304 },
  zhongxiao_xinsheng: { name: '중샤오신성', fullName: '중샤오신성', lat: 25.04234, lng: 121.53291 },
  dongmen: { name: '둥먼', fullName: '둥먼', lat: 25.03389, lng: 121.52885 },
  guting: { name: '구팅', fullName: '구팅', lat: 25.02711, lng: 121.52222 },
  // Ring — Songshan–Xindian Line (Green)
  taipower_building: { name: '타이뎬다러우', fullName: '타이뎬다러우', lat: 25.02052, lng: 121.52832 },
  gongguan: { name: '궁관', fullName: '궁관', lat: 25.01477, lng: 121.53425 },
  wanlong: { name: '완룽', fullName: '완룽', lat: 25.00188, lng: 121.539 },
  jingmei: { name: '징메이', fullName: '징메이', lat: 24.99266, lng: 121.54062 },
  // Inside the ring
  taipei_main_station: { name: '타이베이역', fullName: '타이베이역', lat: 25.04633, lng: 121.51756 },
  longshan_temple: { name: '룽산쓰', fullName: '룽산쓰', lat: 25.03525, lng: 121.50042 },
  ximen: { name: '시먼', fullName: '시먼', lat: 25.04272, lng: 121.50858 },
  beimen: { name: '베이먼', fullName: '베이먼', lat: 25.04944, lng: 121.51036 },
  zhongshan: { name: '중산', fullName: '중산', lat: 25.0527, lng: 121.5204 },
  ntu_hospital: { name: '타이완대병원', fullName: '국립타이완대학병원', lat: 25.04214, lng: 121.51637 },
  chiang_kai_shek_memorial_hall: { name: '중정기념당', fullName: '중정기념당', lat: 25.0343, lng: 121.517 },
  // East of the ring
  daan: { name: '다안', fullName: '다안', lat: 25.03297, lng: 121.54361 },
  zhongxiao_fuxing: { name: '중샤오푸싱', fullName: '중샤오푸싱', lat: 25.04162, lng: 121.54378 },
  nanjing_fuxing: { name: '난징푸싱', fullName: '난징푸싱', lat: 25.05194, lng: 121.54404 },
  sun_yat_sen_memorial_hall: { name: '국부기념관', fullName: '국부기념관', lat: 25.0413, lng: 121.558 },
  taipei_city_hall: { name: '타이베이 시청', fullName: '타이베이 시청', lat: 25.04116, lng: 121.56598 },
  nangang: { name: '난강', fullName: '난강', lat: 25.05222, lng: 121.60639 },
  nangang_exhibition_center: { name: '난강전람관', fullName: '타이베이 난강전람관', lat: 25.05525, lng: 121.61755 },
  songshan_airport: { name: '쑹산공항', fullName: '쑹산공항', lat: 25.06307, lng: 121.5516 },
  dazhi: { name: '다즈', fullName: '다즈', lat: 25.0795, lng: 121.54691 },
  xihu: { name: '시후', fullName: '시후', lat: 25.08207, lng: 121.56696 },
  neihu: { name: '네이후', fullName: '네이후', lat: 25.08377, lng: 121.59464 },
  donghu: { name: '둥후', fullName: '둥후', lat: 25.06726, lng: 121.61149 },
};

const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  // Ring
  shisizhang: { name: '스쓰장', lat: 24.98453, lng: 121.5275 },
  qiaohe: { name: '차오허', lat: 25.00461, lng: 121.49024 },
  xingfu: { name: '싱푸', lat: 25.04986, lng: 121.46005 },
  zhongshan_elementary_school: { name: '중산초등학교', lat: 25.06269, lng: 121.52657 },
  // Inside the ring
  xianse_temple: { name: '셴써궁', lat: 25.04639, lng: 121.47167 },
  jiangzicui: { name: '장쯔추이', lat: 25.03006, lng: 121.47242 },
  shandao_temple: { name: '산다오쓰', lat: 25.04472, lng: 121.52365 },
  shuanglian: { name: '솽롄', lat: 25.05757, lng: 121.52073 },
  xiaonanmen: { name: '샤오난먼', lat: 25.03564, lng: 121.51079 },
  dingxi: { name: '딩시', lat: 25.01352, lng: 121.51542 },
  yongan_market: { name: '융안시장', lat: 25.00222, lng: 121.51056 },
  // East of the ring
  daan_park: { name: '다안삼림공원', lat: 25.03306, lng: 121.53528 },
  zhongxiao_dunhua: { name: '중샤오둔화', lat: 25.04155, lng: 121.55059 },
  yongchun: { name: '융춘', lat: 25.04087, lng: 121.57561 },
  houshanpi: { name: '허우산피', lat: 25.04486, lng: 121.58234 },
  kunyang: { name: '쿤양', lat: 25.05049, lng: 121.59328 },
  zhongshan_junior_high_school: { name: '중산중학교', lat: 25.06078, lng: 121.54419 },
  jiannan_road: { name: '젠난루', lat: 25.08486, lng: 121.55557 },
  gangqian: { name: '강첸', lat: 25.08009, lng: 121.57512 },
  wende: { name: '원더', lat: 25.0787, lng: 121.585 },
  dahu_park: { name: '다후공원', lat: 25.08353, lng: 121.60242 },
  huzhou: { name: '후저우', lat: 25.07282, lng: 121.60737 },
  nangang_software_park: { name: '난강소프트웨어파크', lat: 25.05993, lng: 121.61587 },
};

const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'RING',
    name: '타이베이 링 (Y·A·O·G)',
    color: '#FCDA01',
    isLoop: true,
    stations: [
      'dapinglin',
      'shisizhang',
      'xiulang_bridge',
      'jingping',
      'jingan',
      'zhonghe',
      'qiaohe',
      'zhongyuan',
      'banxin',
      'banqiao',
      'xinpu_minsheng',
      'touqianzhuang',
      'xingfu',
      'new_taipei_industrial_park',
      'sanchong',
      'cailiao',
      'taipei_bridge',
      'daqiaotou',
      'minquan_west_road',
      'zhongshan_elementary_school',
      'xingtian_temple',
      'songjiang_nanjing',
      'zhongxiao_xinsheng',
      'dongmen',
      'guting',
      'taipower_building',
      'gongguan',
      'wanlong',
      'jingmei',
    ],
    segments: [
      { id: 'SEG_Y', from: 'dapinglin', name: '환상선', color: '#FCDA01' },
      { id: 'SEG_A', from: 'new_taipei_industrial_park', name: '공항선', color: '#8E47AD' },
      { id: 'SEG_O', from: 'sanchong', name: '중허신루선', color: '#F8B61C' },
      { id: 'SEG_G', from: 'guting', name: '쑹산신뎬선', color: '#008659' },
    ],
  },
  {
    id: 'OXZ',
    name: '중허신루선 (신좡 지선)',
    color: '#F8B61C',
    isLoop: false,
    stations: ['touqianzhuang', 'xianse_temple', 'sanchong'],
  },
  {
    id: 'APT',
    name: '공항선',
    color: '#8E47AD',
    isLoop: false,
    stations: ['sanchong', 'taipei_main_station'],
  },
  {
    id: 'BL',
    name: '반난선',
    color: '#0070BD',
    isLoop: false,
    stations: [
      'xinpu_minsheng',
      'jiangzicui',
      'longshan_temple',
      'ximen',
      'taipei_main_station',
      'shandao_temple',
      'zhongxiao_xinsheng',
      'zhongxiao_fuxing',
      'zhongxiao_dunhua',
      'sun_yat_sen_memorial_hall',
      'taipei_city_hall',
      'yongchun',
      'houshanpi',
      'kunyang',
      'nangang',
      'nangang_exhibition_center',
    ],
  },
  {
    id: 'R',
    name: '단수이신이선',
    color: '#E3002C',
    isLoop: false,
    stations: [
      'minquan_west_road',
      'shuanglian',
      'zhongshan',
      'taipei_main_station',
      'ntu_hospital',
      'chiang_kai_shek_memorial_hall',
      'dongmen',
      'daan_park',
      'daan',
    ],
  },
  {
    id: 'G',
    name: '쑹산신뎬선',
    color: '#008659',
    isLoop: false,
    stations: [
      'guting',
      'chiang_kai_shek_memorial_hall',
      'xiaonanmen',
      'ximen',
      'beimen',
      'zhongshan',
      'songjiang_nanjing',
      'nanjing_fuxing',
    ],
  },
  {
    id: 'OS',
    name: '중허신루선 (중허 지선)',
    color: '#F8B61C',
    isLoop: false,
    stations: ['guting', 'dingxi', 'yongan_market', 'jingan'],
  },
  {
    id: 'BR',
    name: '원후선',
    color: '#C48C31',
    isLoop: false,
    stations: [
      'daan',
      'zhongxiao_fuxing',
      'nanjing_fuxing',
      'zhongshan_junior_high_school',
      'songshan_airport',
      'dazhi',
      'jiannan_road',
      'xihu',
      'gangqian',
      'wende',
      'neihu',
      'dahu_park',
      'huzhou',
      'donghu',
      'nangang_software_park',
      'nangang_exhibition_center',
    ],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '원산·신뎬', color: '#8D5524', stations: ['jingmei', 'wanlong', 'dapinglin'] },
  { id: 'B', name: '슈랑·징안', color: '#5DADE2', stations: ['xiulang_bridge', 'jingping', 'jingan'] },
  { id: 'C', name: '중허·반차오', color: '#C0392B', stations: ['zhonghe', 'zhongyuan', 'banxin'] },
  { id: 'D', name: '신좡·신푸', color: '#E67E22', stations: ['xinpu_minsheng', 'touqianzhuang', 'new_taipei_industrial_park'] },
  { id: 'E', name: '싼충', color: '#F1C40F', stations: ['sanchong', 'cailiao', 'taipei_bridge'] },
  { id: 'F', name: '다다오청·쑹장', color: '#27AE60', stations: ['daqiaotou', 'minquan_west_road', 'songjiang_nanjing'] },
  { id: 'G', name: '구팅·궁관', color: '#16A085', stations: ['dongmen', 'guting', 'taipower_building', 'gongguan'] },
  { id: 'H', name: '완화·시먼', color: '#2980B9', stations: ['longshan_temple', 'ximen', 'beimen'] },
  { id: 'I', name: '중산·청중', color: '#8E44AD', stations: ['zhongshan', 'ntu_hospital', 'zhongxiao_xinsheng'] },
  { id: 'J', name: '네이후', color: '#D35400', stations: ['dazhi', 'xihu', 'neihu', 'donghu'] },
  { id: 'K', name: '다안·푸싱', color: '#E91E63', stations: ['daan', 'zhongxiao_fuxing', 'nanjing_fuxing'] },
  { id: 'L', name: '신이·난강', color: '#3F51B5', stations: ['sun_yat_sen_memorial_hall', 'taipei_city_hall', 'nangang_exhibition_center'] },
];

// Developed rents start at 80% (NEW_CITY_GUIDE §7); levels 4–5 at 100% (as Paris) did not widen
// Takeover medium → strong and raised bankruptcy 3–5 pp (ISS-100)
const street = (groupId: string, price: number, baseRent: number, houseCost: number): DeedSpec => ({
  kind: 'street',
  groupId,
  price,
  houseCost,
  rent: [
    baseRent,
    Math.round(baseRent * 5 * 0.8),
    Math.round(baseRent * 15 * 0.8),
    Math.round(baseRent * 40 * 0.8),
    Math.round(baseRent * 60 * 0.8),
    Math.round(baseRent * 85 * 0.8),
  ],
});

const hub = (): DeedSpec => ({
  kind: 'hub',
  price: 200,
  rent: [25, 50, 100, 200],
});

const landmark = (): DeedSpec => ({
  kind: 'landmark',
  price: 150,
  rent: [4, 10],
});

const DEEDS: Record<string, DeedSpec> = {
  // Hubs (4): the three high-speed-rail stations and the city airport
  taipei_main_station: hub(),
  banqiao: hub(),
  nangang: hub(),
  songshan_airport: hub(),
  // Landmarks (2)
  xingtian_temple: landmark(),
  chiang_kai_shek_memorial_hall: landmark(),
  // Zone A
  jingmei: street('A', 60, 4, 50),
  wanlong: street('A', 60, 4, 50),
  dapinglin: street('A', 70, 5, 50),
  // Zone B
  xiulang_bridge: street('B', 80, 6, 50),
  jingping: street('B', 90, 6, 50),
  jingan: street('B', 100, 7, 50),
  // Zone C
  zhonghe: street('C', 110, 8, 60),
  zhongyuan: street('C', 120, 8, 60),
  banxin: street('C', 130, 9, 60),
  // Zone D
  xinpu_minsheng: street('D', 140, 10, 80),
  touqianzhuang: street('D', 150, 11, 80),
  new_taipei_industrial_park: street('D', 160, 12, 80),
  // Zone E
  sanchong: street('E', 170, 13, 100),
  cailiao: street('E', 180, 14, 100),
  taipei_bridge: street('E', 190, 15, 100),
  // Zone F
  daqiaotou: street('F', 200, 16, 100),
  minquan_west_road: street('F', 210, 17, 100),
  songjiang_nanjing: street('F', 220, 18, 100),
  // Zone G (four stations)
  dongmen: street('G', 230, 18, 120),
  guting: street('G', 230, 18, 120),
  taipower_building: street('G', 240, 20, 120),
  gongguan: street('G', 250, 21, 120),
  // Zone H
  longshan_temple: street('H', 260, 22, 140),
  ximen: street('H', 270, 23, 140),
  beimen: street('H', 280, 24, 140),
  // Zone I
  zhongshan: street('I', 290, 25, 150),
  ntu_hospital: street('I', 300, 26, 150),
  zhongxiao_xinsheng: street('I', 310, 27, 150),
  // Zone J (four stations)
  dazhi: street('J', 320, 28, 160),
  xihu: street('J', 320, 28, 160),
  neihu: street('J', 330, 29, 160),
  donghu: street('J', 340, 30, 160),
  // Zone K
  daan: street('K', 350, 32, 180),
  zhongxiao_fuxing: street('K', 360, 33, 180),
  nanjing_fuxing: street('K', 370, 34, 180),
  // Zone L
  sun_yat_sen_memorial_hall: street('L', 380, 35, 200),
  taipei_city_hall: street('L', 390, 38, 200),
  nangang_exhibition_center: street('L', 400, 42, 200),
};

const CARDS: CardSpec[] = [
  // News (16)
  { id: 'tp-news-1', deck: 'news', title: '원소절 등불 축제 심야 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'tp-news-2', deck: 'news', title: '춘절 귀성 인파', text: '타이베이역으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'taipei_main_station' } },
  { id: 'tp-news-3', deck: 'news', title: '시먼딩 주말 거리 공연', text: '시먼으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'ximen' } },
  { id: 'tp-news-4', deck: 'news', title: '태풍 경보 발령', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'tp-news-5', deck: 'news', title: '장마 전선 서행 운전', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'tp-news-6', deck: 'news', title: '사원 축제 행렬', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10 지불', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'tp-news-7', deck: 'news', title: '신이 상권 임대 수익', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'tp-news-8', deck: 'news', title: '임시 운행 재개 허가', text: '운행 재개권. 보관했다가 운행 정지 시 사용 가능', effect: { do: 'free_card' } },
  { id: 'tp-news-9', deck: 'news', title: '구팅 신호 점검 회차', text: '지나온 경로로 3역 뒤로 물러난다', effect: { do: 'back', steps: 3 } },
  { id: 'tp-news-10', deck: 'news', title: '선로 내진 긴급 점검', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'tp-news-11', deck: 'news', title: '전 역사 내진 보강 공사', text: '시설 1단계당 25억, 종합역사당 100억을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'tp-news-12', deck: 'news', title: '환승 통로 혼잡 과태료', text: '15억을 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'tp-news-13', deck: 'news', title: '다다오청 불꽃 축제 특송', text: '다차오터우로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'daqiaotou' } },
  { id: 'tp-news-14', deck: 'news', title: '반차오 크리스마스 축제', text: '반차오로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'banqiao' } },
  { id: 'tp-news-15', deck: 'news', title: '타이베이 도시철도 협의회 분담금', text: '다른 운영사들에게 50억씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'tp-news-16', deck: 'news', title: '회생 제동 에너지 절감 상금', text: '150억을 받는다', effect: { do: 'collect', amount: 150 } },
  // Notice (16)
  { id: 'tp-notice-1', deck: 'notice', title: '통근 정기권 보조금 정산', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'tp-notice-2', deck: 'notice', title: '교통카드 정산 오류 환급', text: '200억을 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'tp-notice-3', deck: 'notice', title: '에스컬레이터 긴급 수리', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'tp-notice-4', deck: 'notice', title: '역사 상가 임대 수익 정산', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'tp-notice-5', deck: 'notice', title: '긴급 운행 재개 통지', text: '운행 재개권. 보관했다가 운행 정지 시 사용 가능', effect: { do: 'free_card' } },
  { id: 'tp-notice-6', deck: 'notice', title: '안전 감독 시정 명령', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'tp-notice-7', deck: 'notice', title: '타이베이 마라톤 공동 수송', text: '다른 운영사들에게서 50억씩 받는다', effect: { do: 'collect_each', amount: 50 } },
  { id: 'tp-notice-8', deck: 'notice', title: '친환경 전기 운행 세금 환급', text: '20억을 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'tp-notice-9', deck: 'notice', title: '지하철 개통 기념일', text: '다른 운영사들에게서 10억씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'tp-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'tp-notice-11', deck: 'notice', title: '지하 환기 설비 전면 교체', text: '100억을 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'tp-notice-12', deck: 'notice', title: '기관사 안전 교육 비용', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'tp-notice-13', deck: 'notice', title: '역사 공공 미술 후원금', text: '25억을 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'tp-notice-14', deck: 'notice', title: '무장애 승강장 개선 명령', text: '시설 1단계당 40억, 종합역사당 115억을 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'tp-notice-15', deck: 'notice', title: '아름다운 역 평가 2위', text: '10억을 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'tp-notice-16', deck: 'notice', title: '대중교통 기금 반환', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
];

// Projection centred on the Taipei board
const CENTER_LAT = 25.035;
const CENTER_LNG = 121.535;
const SCALE = 300;
const COS_LAT = Math.cos((CENTER_LAT * Math.PI) / 180);

function projectGeo(lat: number, lng: number): [number, number] {
  return [(lng - CENTER_LNG) * COS_LAT * SCALE, -(lat - CENTER_LAT) * SCALE];
}

// River centrelines simplified from OpenStreetMap (© OpenStreetMap contributors, ODbL):
// waterway=river ways chained per river, clipped to the board, Douglas–Peucker 0.0006°.
const TAMSUI_GEO: [number, number][] = [
  [25.04434, 121.48859], [25.04602, 121.49299], [25.05399, 121.50264], [25.05711, 121.5051],
  [25.06991, 121.50743], [25.08261, 121.50421], [25.09173, 121.4959], [25.09739, 121.48782],
  [25.10327, 121.46598], [25.10574, 121.46226], [25.10802, 121.46105],
];
const XINDIAN_GEO: [number, number][] = [
  [24.95788, 121.53567], [24.96202, 121.53548], [24.96591, 121.53371], [24.97525, 121.523],
  [24.98115, 121.52053], [24.98411, 121.52182], [24.98856, 121.52848], [24.99343, 121.53187],
  [24.99947, 121.53088], [25.00411, 121.53363], [25.00752, 121.53203], [25.01207, 121.52539],
  [25.01925, 121.51993], [25.02153, 121.51442], [25.02101, 121.50834], [25.01175, 121.49979],
  [25.0103, 121.49746], [25.00977, 121.49404], [25.01103, 121.49163], [25.01608, 121.48875],
  [25.0252, 121.4884], [25.03491, 121.48327], [25.03965, 121.48428], [25.04434, 121.48859],
];
const KEELUNG_GEO: [number, number][] = [
  [25.07524, 121.64418], [25.07386, 121.64111], [25.0656, 121.6382], [25.06359, 121.63629],
  [25.06171, 121.63222], [25.05436, 121.62773], [25.05538, 121.62469], [25.06273, 121.61914],
  [25.06438, 121.61376], [25.05985, 121.60781], [25.05898, 121.5987], [25.06005, 121.59373],
  [25.0546, 121.58656], [25.05179, 121.57361], [25.05302, 121.57187], [25.0593, 121.57125],
  [25.06361, 121.56954], [25.06974, 121.57201], [25.07508, 121.5706], [25.07568, 121.56865],
  [25.07246, 121.56298], [25.07534, 121.55427], [25.07686, 121.52954], [25.07591, 121.52811],
  [25.07318, 121.5278], [25.07292, 121.52603], [25.07644, 121.52347], [25.07944, 121.51737],
  [25.08194, 121.51492], [25.09277, 121.51222], [25.09553, 121.50912], [25.09633, 121.50148],
  [25.09908, 121.49734], [25.10883, 121.49679],
];
const DAHAN_GEO: [number, number][] = [
  [24.96792, 121.41633], [24.96951, 121.42374], [24.97725, 121.4283], [24.98597, 121.43569],
  [25.00146, 121.43659], [25.00972, 121.43847], [25.03024, 121.45196], [25.03687, 121.46351],
  [25.04434, 121.48859],
];

const toWorld = (geo: [number, number][]): [number, number][] =>
  geo.map(([lat, lng]) => {
    const [x, z] = projectGeo(lat, lng);
    return [Number(x.toFixed(3)), Number(z.toFixed(3))];
  });

const RIVERS: { id: string; name: string; points: [number, number][]; width: number }[] = [
  { id: 'tamsui', name: '단수이강', points: toWorld(TAMSUI_GEO), width: 1.0 },
  { id: 'xindian', name: '신뎬강', points: toWorld(XINDIAN_GEO), width: 0.8 },
  { id: 'keelung', name: '지룽강', points: toWorld(KEELUNG_GEO), width: 0.7 },
  { id: 'dahan', name: '다한강', points: toWorld(DAHAN_GEO), width: 0.8 },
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
  const lenSq = dx * dx + dz * dz || 1e-9;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
  const cx = ax + t * dx;
  const cz = az + t * dz;
  return { dist: Math.hypot(px - cx, pz - cz), cx, cz };
}

/** Push a point off the nearest river ribbon until it clears `factor` × that river's width */
function pushOffRivers(x: number, z: number, factor: number): [number, number] {
  let px = x;
  let pz = z;
  for (let pass = 0; pass < 4; pass++) {
    let worst = { slack: Infinity, dist: 0, need: 0, cx: px, cz: pz };
    for (const river of RIVERS) {
      const need = river.width * factor;
      for (let i = 0; i < river.points.length - 1; i++) {
        const [ax, az] = river.points[i];
        const [bx, bz] = river.points[i + 1];
        const res = pointToSegmentDist(px, pz, ax, az, bx, bz);
        if (res.dist - need < worst.slack) {
          worst = { slack: res.dist - need, dist: res.dist, need, cx: res.cx, cz: res.cz };
        }
      }
    }
    if (worst.slack >= 0) break;
    const vx = px - worst.cx;
    const vz = pz - worst.cz;
    const len = Math.hypot(vx, vz);
    const nx = len > 1e-4 ? vx / len : 0;
    const nz = len > 1e-4 ? vz / len : 1;
    const push = worst.need - worst.dist + 0.15;
    px += nx * push;
    pz += nz * push;
  }
  return [px, pz];
}

function relaxCellPositions(
  positions: Record<string, [number, number]>,
  minDist = 2.75,
  iterations = 140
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
 * Render-only readability allowance (world units, applied last): dots ≤ 1.0, cells ≤ 0.5.
 * Exported for scripts/map-readability-check.ts and the Taipei block in tests/core.test.ts.
 */
export const TAIPEI_READABILITY_NUDGES: Record<string, [number, number]> = {
  // Beimen sits just south of the Airport MRT chord (Sanchong → Taipei Main): lift it north off the track
  beimen: [0.08, -0.32],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(TAIPEI_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) throw new Error(`Taipei readability nudge for unknown station: ${id}`);
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildTaipeiStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    const [rx, rz] = pushOffRivers(cellCoords[id][0], cellCoords[id][1], 0.85);
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: TAIPEI_STATION_I18N[id],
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
        if (!dot) throw new Error(`Taipei dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        const [dx, dz] = pushOffRivers(
          st0.x + (st1.x - st0.x) * t,
          st0.z + (st1.z - st0.z) * t,
          0.72
        );
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: TAIPEI_STATION_I18N[stId],
          lat: dot.lat,
          lng: dot.lng,
          x: Number(dx.toFixed(3)),
          z: Number(dz.toFixed(3)),
          isCell: false,
        };
      }
    }
  }

  applyReadabilityNudges(stations);
  return stations;
}

export const TAIPEI_MAP: CityMapSpec = {
  id: 'taipei',
  name: '타이베이',
  subtitle: 'Y·A·O·G 순환 링 + BL·R·G·BR · 44개 역',
  currencyUnit: '억',
  // 1 core unit = TWD 2,000,000 (display-only New Taiwan Dollar scaling)
  currency: { code: 'TWD', symbol: 'NT$', unitValue: 2_000_000 },
  nativeLocale: 'zh-TW',
  i18n: TAIPEI_MAP_I18N,
  operatorNames: TAIPEI_OPERATOR_NAMES,
  geoCenter: { lat: 25.033, lng: 121.5654 },
  bgm: {
    theme: 'taipei',
    acts: { A: 'taipeiA', B: 'taipeiB', C: 'taipeiC' },
    actStyles: TAIPEI_BGM_ACT_STYLES,
  },
  loopLineId: 'RING',
  lines: LINES_RAW.map((l) => ({
    ...l,
    i18n: TAIPEI_LINE_I18N[l.id],
    segments: l.segments?.map((s) => ({ ...s, i18n: TAIPEI_SEGMENT_I18N[s.id] })),
  })),
  stations: buildTaipeiStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: TAIPEI_ZONE_I18N[z.id] })),
  // Six ring streets spread round the loop, picked by scripts/hq-scan.ts (all 23 ring streets,
  // then four candidate sets compared): every pick stays within ±13 pp of 25% in all five presets
  hqCandidates: ['jingping', 'zhongyuan', 'xinpu_minsheng', 'daqiaotou', 'songjiang_nanjing', 'guting'],
  waterways: RIVERS.map((r) => ({
    id: r.id,
    name: r.name,
    i18n: TAIPEI_WATER_I18N[r.id],
    points: r.points,
    width: r.width,
  })),
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  dailySince: '2026-12-11',
  cards: CARDS.map((c) => ({ ...c, i18n: TAIPEI_CARD_I18N[c.id] })),
};
