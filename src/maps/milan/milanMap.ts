import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  MILAN_BGM_ACT_STYLES,
  MILAN_LINE_I18N,
  MILAN_MAP_I18N,
  MILAN_OPERATOR_NAMES,
  MILAN_SEGMENT_I18N,
  MILAN_STATION_I18N,
  MILAN_WATER_I18N,
  MILAN_ZONE_I18N,
  buildMilanCardI18n,
} from './milanI18n';

/**
 * Milan — a tram ring round the old city: ATM tram 9 (Repubblica → Porta Venezia → Porta Romana →
 * Piazza XXIV Maggio, along the Spanish walls) and tram 10 (Piazza XXIV Maggio → Porta Genova →
 * Conciliazione → Arco della Pace → Monumentale → Garibaldi → Viale Monte Santo). The two lines
 * really share track between Piazza XXIV Maggio and Porta Genova and from Viale Monte Santo to
 * Centrale; the ring is one loop for the engine, drawn per segment (`segments`). Centrale itself
 * is off the ring: Metro M2 and M3 both end there, each turning onto the other.
 *
 * Inside the ring the four Metropolitana lines cross: M1 (Porta Venezia → Duomo → Cadorna →
 * Conciliazione), M2 (Centrale → Garibaldi → Cadorna → Sant'Ambrogio → Porta Genova), M3
 * (Centrale → Repubblica → Duomo → Porta Romana) and M4 (Tricolore → San Babila → Sant'Ambrogio →
 * Coni Zugna), with interchanges at Duomo, San Babila, Cadorna and Sant'Ambrogio. M5's one-stop
 * Garibaldi – Monumentale chord beside the ring is left off. Every non-loop line ends on the ring
 * or at Centrale (zero dead ends).
 *
 * Tram stops are named as street pairs and lie 250–300 m apart; most become dots and each cell
 * takes the leading street or place name (full name in `fullName`).
 *
 * Colours (Wikidata P465): M1 #EE2E24, M2 #5D9732, M3 #FDB813; M4 official #1F3E6D is too dark on
 * the board → #3B6FC9. Every ATM tram line is #F38230: tram 9 keeps it and tram 10 takes a
 * provisional ochre #B7791F so the two ring segments can be told apart (docs/ISSUES.md).
 *
 * Coordinates: OpenStreetMap route relations (tram 9 rel 929849, tram 10 rel 5637210, M1–M4),
 * checked 2026-12-10. Darsena basin and the Naviglio Grande / Naviglio Pavese centrelines:
 * simplified from OpenStreetMap (© OpenStreetMap contributors, ODbL).
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Ring — tram 9 (Repubblica → Piazza XXIV Maggio)
  repubblica: { name: '레푸블리카', fullName: '레푸블리카 광장', lat: 45.47805, lng: 9.19765 },
  porta_venezia: { name: '포르타 베네치아', fullName: '포르타 베네치아', lat: 45.47418, lng: 9.20603 },
  tricolore: { name: '트리콜로레', fullName: '트리콜로레 광장', lat: 45.46826, lng: 9.20695 },
  cinque_giornate: { name: '친퀘 조르나테', fullName: '친퀘 조르나테 광장', lat: 45.4628, lng: 9.20754 },
  monte_nero: { name: '몬테 네로', fullName: '몬테 네로 대로·베르가모 거리', lat: 45.45754, lng: 9.20554 },
  porta_romana: { name: '포르타 로마나', fullName: '포르타 로마나', lat: 45.45148, lng: 9.2025 },
  ripamonti: { name: '리파몬티', fullName: '리파몬티 거리·사보티노 대로', lat: 45.45095, lng: 9.19713 },
  bocconi: { name: '보코니', fullName: '보코니 거리', lat: 45.45095, lng: 9.19071 },
  porta_lodovica: { name: '포르타 로도비카', fullName: '포르타 로도비카', lat: 45.45175, lng: 9.18709 },
  ventiquattro_maggio: { name: '24 마조 광장', fullName: '벤티콰트로 마조 광장', lat: 45.45238, lng: 9.17968 },
  // Ring — tram 10 (Piazza XXIV Maggio → Viale Monte Santo)
  vigevano_gorizia: { name: '고리치아 대로', fullName: '비제바노 거리·고리치아 대로', lat: 45.45266, lng: 9.17629 },
  porta_genova: { name: '포르타 제노바', fullName: '포르타 제노바역', lat: 45.45321, lng: 9.17067 },
  coni_zugna: { name: '코니 추냐', fullName: '코니 추냐 대로', lat: 45.45939, lng: 9.16602 },
  de_meis: { name: '산 미켈레 델 카르소', fullName: '산 미켈레 델 카르소 대로·데 메이스 광장', lat: 45.46338, lng: 9.16404 },
  conciliazione: { name: '콘칠리아치오네', fullName: '콘칠리아치오네', lat: 45.46735, lng: 9.16524 },
  quinto_alpini: { name: '퀸토 알피니', fullName: '퀸토 알피니 광장', lat: 45.47213, lng: 9.167 },
  arco_della_pace: { name: '평화의 문', fullName: '아르코 델라 파체', lat: 45.47697, lng: 9.17077 },
  sempione_procaccini: { name: '셈피오네', fullName: '셈피오네 대로·프로카치니 거리', lat: 45.4802, lng: 9.16602 },
  procaccini_lomazzo: { name: '프로카치니', fullName: '프로카치니 거리·로마초 거리', lat: 45.4833, lng: 9.17011 },
  monumentale: { name: '모누멘탈레', fullName: '모누멘탈레', lat: 45.48451, lng: 9.18041 },
  garibaldi: { name: '가리발디', fullName: '포르타 가리발디역', lat: 45.48358, lng: 9.18678 },
  clotilde: { name: '프린치페사 클로틸데', fullName: '프린치페사 클로틸데 광장', lat: 45.48024, lng: 9.19279 },
  // M1 (Red)
  palestro: { name: '팔레스트로', fullName: '팔레스트로', lat: 45.47164, lng: 9.20212 },
  san_babila: { name: '산 바빌라', fullName: '산 바빌라', lat: 45.46633, lng: 9.19767 },
  duomo: { name: '두오모', fullName: '두오모 광장', lat: 45.46417, lng: 9.189 },
  cordusio: { name: '코르두시오', fullName: '코르두시오', lat: 45.46557, lng: 9.18624 },
  cairoli: { name: '카이롤리 카스텔로', fullName: '카이롤리 카스텔로', lat: 45.46872, lng: 9.18174 },
  cadorna: { name: '카도르나', fullName: '카도르나 FN', lat: 45.4682, lng: 9.1768 },
  // M2 (Green)
  centrale: { name: '첸트랄레', fullName: '밀라노 첸트랄레역', lat: 45.48466, lng: 9.2029 },
  gioia: { name: '조이아', fullName: '조이아', lat: 45.4849, lng: 9.19486 },
  moscova: { name: '모스코바', fullName: '모스코바', lat: 45.47709, lng: 9.18436 },
  lanza: { name: '란차', fullName: '란차', lat: 45.47182, lng: 9.18229 },
  sant_ambrogio: { name: '산탐브로조', fullName: '산탐브로조', lat: 45.46192, lng: 9.17288 },
  sant_agostino: { name: '산타고스티노', fullName: '산타고스티노', lat: 45.45862, lng: 9.16981 },
  // M3 (Yellow)
  turati: { name: '투라티', fullName: '투라티', lat: 45.47462, lng: 9.19478 },
  montenapoleone: { name: '몬테나폴레오네', fullName: '몬테나폴레오네', lat: 45.47006, lng: 9.19283 },
  missori: { name: '미소리', fullName: '미소리', lat: 45.45987, lng: 9.18948 },
  crocetta: { name: '크로체타', fullName: '크로체타', lat: 45.45647, lng: 9.19526 },
  // M4 (Blue)
  sforza_policlinico: { name: '스포르차 폴리클리니코', fullName: '스포르차 폴리클리니코', lat: 45.45871, lng: 9.19463 },
  santa_sofia: { name: '산타 소피아', fullName: '산타 소피아', lat: 45.45627, lng: 9.18857 },
  vetra: { name: '베트라', fullName: '베트라', lat: 45.45714, lng: 9.18248 },
  de_amicis: { name: '데 아미치스', fullName: '데 아미치스', lat: 45.45903, lng: 9.17727 },
};

const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  // Ring — tram 9
  vittorio_veneto: { name: '비토리오 베네토 대로', lat: 45.47679, lng: 9.20032 },
  viale_piave: { name: '피아베 대로', lat: 45.4722, lng: 9.20657 },
  premuda: { name: '프레무다 대로', lat: 45.46548, lng: 9.20722 },
  monte_nero_spartaco: { name: '몬테 네로·스파르타코', lat: 45.45994, lng: 9.20731 },
  pier_lombardo: { name: '몬테 네로·피에르 롬바르도', lat: 45.45526, lng: 9.20428 },
  sabotino: { name: '사보티노 대로', lat: 45.45095, lng: 9.20046 },
  bligny: { name: '블리니 대로', lat: 45.45095, lng: 9.19443 },
  col_di_lana: { name: '콜 디 라나 대로', lat: 45.45211, lng: 9.18332 },
  // Ring — tram 10
  vigevano_corsico: { name: '비제바노·코르시코', lat: 45.453, lng: 9.17349 },
  cantore: { name: '칸토레 광장', lat: 45.45493, lng: 9.1722 },
  solari: { name: '코니 추냐·솔라리', lat: 45.45742, lng: 9.16902 },
  aquileia: { name: '아퀼레이아 광장', lat: 45.46123, lng: 9.16324 },
  baracca: { name: '바라카 광장', lat: 45.4656, lng: 9.1647 },
  ariosto: { name: '아리오스토 거리', lat: 45.46918, lng: 9.16579 },
  pagano_canova: { name: '파가노·카노바', lat: 45.47354, lng: 9.16916 },
  sempione_canova: { name: '셈피오네·카노바', lat: 45.47826, lng: 9.16857 },
  sempione_villasanta: { name: '셈피오네·빌라산타', lat: 45.47912, lng: 9.16743 },
  gramsci: { name: '그람시 광장', lat: 45.48173, lng: 9.16771 },
  procaccini_nono: { name: '프로카치니·노노', lat: 45.484, lng: 9.17645 },
  bramante: { name: '모누멘탈레·브라만테', lat: 45.48421, lng: 9.17849 },
  farini: { name: '파리니·페라리', lat: 45.48562, lng: 9.18279 },
  rosales: { name: '로살레스 거리', lat: 45.48114, lng: 9.18829 },
  monte_grappa: { name: '몬테 그라파·조이아', lat: 45.48072, lng: 9.19004 },
  monte_santo: { name: '몬테 산토 대로', lat: 45.47966, lng: 9.19428 },
};

const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'RING',
    name: '트램 순환 링 (9·10번)',
    color: '#F38230',
    isLoop: true,
    mode: 'tram',
    stations: [
      'repubblica',
      'vittorio_veneto',
      'porta_venezia',
      'viale_piave',
      'tricolore',
      'premuda',
      'cinque_giornate',
      'monte_nero_spartaco',
      'monte_nero',
      'pier_lombardo',
      'porta_romana',
      'sabotino',
      'ripamonti',
      'bligny',
      'bocconi',
      'porta_lodovica',
      'col_di_lana',
      'ventiquattro_maggio',
      'vigevano_gorizia',
      'vigevano_corsico',
      'porta_genova',
      'cantore',
      'solari',
      'coni_zugna',
      'aquileia',
      'de_meis',
      'baracca',
      'conciliazione',
      'ariosto',
      'quinto_alpini',
      'pagano_canova',
      'arco_della_pace',
      'sempione_canova',
      'sempione_villasanta',
      'sempione_procaccini',
      'gramsci',
      'procaccini_lomazzo',
      'procaccini_nono',
      'bramante',
      'monumentale',
      'farini',
      'garibaldi',
      'rosales',
      'monte_grappa',
      'clotilde',
      'monte_santo',
    ],
    segments: [
      { id: 'T9', from: 'repubblica', name: '트램 9번', color: '#F38230', mode: 'tram' },
      { id: 'T10', from: 'vigevano_gorizia', name: '트램 10번', color: '#B7791F', mode: 'tram' },
    ],
  },
  {
    id: 'M1',
    name: 'M1 (빨강)',
    color: '#EE2E24',
    isLoop: false,
    stations: ['porta_venezia', 'palestro', 'san_babila', 'duomo', 'cordusio', 'cairoli', 'cadorna', 'conciliazione'],
  },
  {
    id: 'M2',
    name: 'M2 (초록)',
    color: '#5D9732',
    isLoop: false,
    stations: [
      'centrale',
      'gioia',
      'garibaldi',
      'moscova',
      'lanza',
      'cadorna',
      'sant_ambrogio',
      'sant_agostino',
      'porta_genova',
    ],
  },
  {
    id: 'M3',
    name: 'M3 (노랑)',
    color: '#FDB813',
    isLoop: false,
    stations: ['centrale', 'repubblica', 'turati', 'montenapoleone', 'duomo', 'missori', 'crocetta', 'porta_romana'],
  },
  {
    id: 'M4',
    name: 'M4 (파랑)',
    color: '#3B6FC9',
    isLoop: false,
    stations: [
      'tricolore',
      'san_babila',
      'sforza_policlinico',
      'santa_sofia',
      'vetra',
      'de_amicis',
      'sant_ambrogio',
      'coni_zugna',
    ],
  },
];

// Listed in price order (see DEEDS); the colours run from brown (cheapest) to indigo (dearest)
const ZONES: ZoneSpec[] = [
  { id: 'C', name: '몬테 네로', color: '#8D5524', stations: ['cinque_giornate', 'monte_nero', 'porta_romana'] },
  { id: 'D', name: '마젠타', color: '#5DADE2', stations: ['de_meis', 'conciliazione', 'quinto_alpini'] },
  { id: 'A', name: '보코니', color: '#C0392B', stations: ['ripamonti', 'bocconi', 'porta_lodovica'] },
  { id: 'E', name: '셈피오네·사르피', color: '#E67E22', stations: ['arco_della_pace', 'sempione_procaccini', 'procaccini_lomazzo'] },
  { id: 'B', name: '나빌리', color: '#F1C40F', stations: ['ventiquattro_maggio', 'vigevano_gorizia', 'porta_genova'] },
  { id: 'G', name: '포르타 누오바', color: '#27AE60', stations: ['gioia', 'clotilde', 'repubblica'] },
  { id: 'F', name: '포르타 베네치아', color: '#16A085', stations: ['porta_venezia', 'palestro', 'tricolore'] },
  { id: 'K', name: '브레라', color: '#2980B9', stations: ['monumentale', 'moscova', 'lanza'] },
  { id: 'J', name: '폴리클리니코', color: '#8E44AD', stations: ['san_babila', 'sforza_policlinico', 'crocetta'] },
  { id: 'H', name: '산탐브로조', color: '#D35400', stations: ['sant_ambrogio', 'sant_agostino', 'de_amicis'] },
  { id: 'I', name: '티치네세', color: '#E91E63', stations: ['vetra', 'santa_sofia', 'missori'] },
  { id: 'L', name: '콰드릴라테로', color: '#3F51B5', stations: ['turati', 'montenapoleone', 'cordusio'] },
];

// All-3-station zones start developed rents at 80% per NEW_CITY_GUIDE §7; levels 4–5 (reached
// under Classic's monopoly build) at HIGH_LEVEL_RENT, which moves Classic without touching Speed/Hyper
const HIGH_LEVEL_RENT = 0.65;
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
    Math.round(baseRent * 60 * HIGH_LEVEL_RENT),
    Math.round(baseRent * 85 * HIGH_LEVEL_RENT),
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
  // Hubs (4)
  // Coni Zugna (M4 terminus right after two ring dots) is the board's strongest landing magnet
  // (3.3× the mean stops, a 53% HQ), so it is a hub rather than a street (NEW_CITY_GUIDE §7)
  centrale: hub(),
  garibaldi: hub(),
  cadorna: hub(),
  coni_zugna: hub(),
  // Landmarks (2)
  duomo: landmark(),
  cairoli: landmark(),
  // Prices follow measured traffic, not the zone letters: the busy ring zones are cheap and the
  // quiet inner Metro zones dear (stops per cell in self-play, docs/NEW_CITY_GUIDE.md §7)
  // Zone C (busiest)
  cinque_giornate: street('C', 60, 4, 50),
  monte_nero: street('C', 60, 4, 50),
  porta_romana: street('C', 70, 5, 50),
  // Zone D
  de_meis: street('D', 80, 6, 50),
  conciliazione: street('D', 90, 6, 50),
  quinto_alpini: street('D', 100, 7, 50),
  // Zone A
  ripamonti: street('A', 110, 8, 60),
  bocconi: street('A', 120, 8, 60),
  porta_lodovica: street('A', 130, 9, 60),
  // Zone E
  sempione_procaccini: street('E', 140, 10, 80),
  arco_della_pace: street('E', 150, 11, 80),
  procaccini_lomazzo: street('E', 160, 12, 80),
  // Zone B
  porta_genova: street('B', 170, 13, 100),
  ventiquattro_maggio: street('B', 180, 14, 100),
  vigevano_gorizia: street('B', 190, 15, 100),
  // Zone G
  clotilde: street('G', 200, 16, 100),
  repubblica: street('G', 210, 17, 100),
  gioia: street('G', 220, 18, 100),
  // Zone F
  tricolore: street('F', 230, 18, 120),
  porta_venezia: street('F', 240, 20, 120),
  palestro: street('F', 250, 21, 120),
  // Zone K
  monumentale: street('K', 260, 22, 140),
  lanza: street('K', 270, 23, 140),
  moscova: street('K', 280, 24, 140),
  // Zone J
  san_babila: street('J', 290, 25, 150),
  sforza_policlinico: street('J', 300, 26, 150),
  crocetta: street('J', 310, 27, 150),
  // Zone H
  sant_ambrogio: street('H', 320, 28, 160),
  sant_agostino: street('H', 330, 29, 160),
  de_amicis: street('H', 340, 30, 160),
  // Zone I
  santa_sofia: street('I', 350, 32, 180),
  vetra: street('I', 360, 33, 180),
  missori: street('I', 370, 34, 180),
  // Zone L (quietest)
  turati: street('L', 380, 35, 200),
  cordusio: street('L', 390, 38, 200),
  montenapoleone: street('L', 400, 42, 200),
};

/** Base (Korean) card data; titles and texts in every locale come from milanI18n.ts */
const CARDS_RAW: Omit<CardSpec, 'i18n'>[] = [
  // News (16)
  { id: 'mi-news-1', deck: 'news', title: '패션 위크 심야 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'mi-news-2', deck: 'news', title: '포르타 누오바 스카이라인 축제', text: '가리발디로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'garibaldi' } },
  { id: 'mi-news-3', deck: 'news', title: '나빌리오 골동품 시장', text: '24 마조 광장으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'ventiquattro_maggio' } },
  { id: 'mi-news-4', deck: 'news', title: '파다니아 평원 짙은 안개', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'mi-news-5', deck: 'news', title: '금요일 교통 파업 예고', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'mi-news-6', deck: 'news', title: '스칼라 극장 성 암브로시우스 축일 개막 공연', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10 지불', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'mi-news-7', deck: 'news', title: '콰드릴라테로 부티크 임대 수익', text: '€300만을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'mi-news-8', deck: 'news', title: '임시 운행 재개 허가', text: '운행 재개권. 보관했다가 운행 정지 시 사용 가능', effect: { do: 'free_card' } },
  { id: 'mi-news-9', deck: 'news', title: '트램 분기기 고장 회차', text: '지나온 경로로 3역 뒤로 물러난다', effect: { do: 'back', steps: 3 } },
  { id: 'mi-news-10', deck: 'news', title: '트램 가공선 단선', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'mi-news-11', deck: 'news', title: '1928년형 클래식 트램 복원', text: '시설 1단계당 €150만, 종합역사당 €600만을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'mi-news-12', deck: 'news', title: '미개찰 승차권 과태료', text: '€90만을 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'mi-news-13', deck: 'news', title: '평화의 문 광장 무료 콘서트', text: '평화의 문으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'arco_della_pace' } },
  { id: 'mi-news-14', deck: 'news', title: '고속열차 프레차로사 증편', text: '첸트랄레로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'centrale' } },
  { id: 'mi-news-15', deck: 'news', title: '롬바르디아 교통 협의회 분담금', text: '다른 운영사들에게 €300만씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'mi-news-16', deck: 'news', title: '동계 올림픽 유산 기금', text: '€900만을 받는다', effect: { do: 'collect', amount: 150 } },
  // Notice (16)
  { id: 'mi-notice-1', deck: 'notice', title: '통합 운임 정산', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'mi-notice-2', deck: 'notice', title: '교통카드 정산 오류 환급', text: '€1,200만을 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'mi-notice-3', deck: 'notice', title: '에스컬레이터 긴급 수리', text: '€300만을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'mi-notice-4', deck: 'notice', title: '역사 상가 임대 수익 정산', text: '€300만을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'mi-notice-5', deck: 'notice', title: '긴급 운행 재개 통지', text: '운행 재개권. 보관했다가 운행 정지 시 사용 가능', effect: { do: 'free_card' } },
  { id: 'mi-notice-6', deck: 'notice', title: '안전 감독 시정 명령', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'mi-notice-7', deck: 'notice', title: '마돈니나 더비 경기 공동 수송', text: '다른 운영사들에게서 €300만씩 받는다', effect: { do: 'collect_each', amount: 50 } },
  { id: 'mi-notice-8', deck: 'notice', title: '친환경 전기 운행 세금 환급', text: '€120만을 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'mi-notice-9', deck: 'notice', title: '지하철 개통 기념일 (1964년 11월 1일)', text: '다른 운영사들에게서 €60만씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'mi-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '€600만을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'mi-notice-11', deck: 'notice', title: '지하 환기 설비 전면 교체', text: '€600만을 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'mi-notice-12', deck: 'notice', title: '기관사 안전 교육 비용', text: '€300만을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'mi-notice-13', deck: 'notice', title: '트리엔날레 역사 디자인 후원금', text: '€150만을 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'mi-notice-14', deck: 'notice', title: '무장애 승강장 개선 명령', text: '시설 1단계당 €240만, 종합역사당 €690만을 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'mi-notice-15', deck: 'notice', title: '역사 디자인상 2위', text: '€60만을 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'mi-notice-16', deck: 'notice', title: '대중교통 기금 반환', text: '€600만을 받는다', effect: { do: 'collect', amount: 100 } },
];

// Projection centred on the Milan board (1 world unit ≈ 106 m north–south)
const CENTER_LAT = 45.4675;
const CENTER_LNG = 9.1865;
const SCALE = 1050;
const COS_LAT = Math.cos((CENTER_LAT * Math.PI) / 180);

function projectGeo(lat: number, lng: number): [number, number] {
  return [(lng - CENTER_LNG) * COS_LAT * SCALE, -(lat - CENTER_LAT) * SCALE];
}

const toWorld = (pts: [number, number][]): [number, number][] =>
  pts.map(([lat, lng]) => {
    const [x, z] = projectGeo(lat, lng);
    return [Number(x.toFixed(3)), Number(z.toFixed(3))];
  });

// Darsena basin outline, simplified from OpenStreetMap way 345030396 (© OpenStreetMap contributors, ODbL)
const DARSENA_GEO: [number, number][] = [
  [45.45411, 9.17472],
  [45.45429, 9.17458],
  [45.45492, 9.17372],
  [45.45498, 9.17382],
  [45.45477, 9.17436],
  [45.45389, 9.17567],
  [45.45386, 9.17577],
  [45.4539, 9.17584],
  [45.45384, 9.17592],
  [45.45376, 9.17587],
  [45.45272, 9.17711],
  [45.45271, 9.17812],
  [45.45263, 9.17834],
  [45.45256, 9.17899],
  [45.4526, 9.17976],
  [45.45258, 9.17986],
  [45.45248, 9.17983],
  [45.45251, 9.17962],
  [45.45236, 9.17807],
  [45.45241, 9.178],
  [45.45242, 9.17693],
  [45.45251, 9.1769],
  [45.45263, 9.17657],
  [45.45266, 9.17661],
  [45.45349, 9.17527],
  [45.454, 9.17482],
  [45.45396, 9.17472],
  [45.45399, 9.1747],
  [45.45405, 9.17478],
  [45.45411, 9.17472],
];
// Naviglio Grande and Naviglio Pavese centrelines, simplified from OpenStreetMap ways 146524627 / 297207165
const NAVIGLIO_GRANDE_GEO: [number, number][] = [
  [45.44827, 9.15806],
  [45.45218, 9.17677],
  [45.45257, 9.17709],
];
const NAVIGLIO_PAVESE_GEO: [number, number][] = [
  [45.45229, 9.1781],
  [45.44288, 9.17589],
];

const NAVIGLIO_WIDTH = 0.45;

function relaxCellPositions(coords: Record<string, [number, number]>): void {
  const ids = Object.keys(coords);
  const minDist = 3.2;
  for (let iter = 0; iter < 400; iter++) {
    let maxMove = 0;
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const a = coords[ids[i]];
        const b = coords[ids[j]];
        const dx = b[0] - a[0];
        const dz = b[1] - a[1];
        const dist = Math.hypot(dx, dz) || 1e-4;
        if (dist < minDist) {
          const push = (minDist - dist) * 0.35;
          const nx = dx / dist;
          const nz = dz / dist;
          a[0] -= nx * push;
          a[1] -= nz * push;
          b[0] += nx * push;
          b[1] += nz * push;
          if (push > maxMove) maxMove = push;
        }
      }
    }
    if (maxMove < 1e-3) break;
  }
}

/**
 * Render-only readability allowance (world units, applied last): dots ≤ 1.0, cells ≤ 0.5.
 * Kept exported for scripts/map-readability-check.ts.
 */
export const MILAN_READABILITY_NUDGES: Record<string, [number, number]> = {
  // Piazza XXIV Maggio and Viale Gorizia sit on the Darsena's south quay: step them off the basin edge
  ventiquattro_maggio: [0, 0.35],
  vigevano_gorizia: [0, 0.3],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(MILAN_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) throw new Error(`Milan readability nudge for unknown station: ${id}`);
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildMilanStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: MILAN_STATION_I18N[id],
      lat: info.lat,
      lng: info.lng,
      x: Number(cellCoords[id][0].toFixed(3)),
      z: Number(cellCoords[id][1].toFixed(3)),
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
        if (!dot) throw new Error(`Milan dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: MILAN_STATION_I18N[stId],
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

export const MILAN_MAP: CityMapSpec = {
  id: 'milan',
  name: '밀라노',
  subtitle: '트램 9·10번 순환 링 + 지하철 M1–M4 · 42개 역',
  currencyUnit: '억',
  // 1 core unit = EUR 60,000 (display-only, as the other euro maps)
  currency: { code: 'EUR', symbol: '€', unitValue: 60_000 },
  nativeLocale: 'it',
  i18n: MILAN_MAP_I18N,
  operatorNames: MILAN_OPERATOR_NAMES,
  geoCenter: { lat: 45.4642, lng: 9.19 },
  bgm: {
    theme: 'milan',
    acts: { A: 'milanA', B: 'milanB', C: 'milanC' },
    actStyles: MILAN_BGM_ACT_STYLES,
  },
  loopLineId: 'RING',
  lines: LINES_RAW.map((l) => ({
    ...l,
    i18n: MILAN_LINE_I18N[l.id],
    segments: l.segments?.map((s) => ({ ...s, i18n: MILAN_SEGMENT_I18N[s.id] })),
  })),
  stations: buildMilanStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: MILAN_ZONE_I18N[z.id] })),
  // Plain ring streets only: under choice transfers an HQ on a Metro interchange runs away
  // (Repubblica 82%, Porta Venezia 47–56% in Hyper). Chosen from a 20-street scan and six sets.
  hqCandidates: ['monte_nero', 'bocconi', 'vigevano_gorizia', 'quinto_alpini', 'procaccini_lomazzo', 'clotilde'],
  waterways: [
    {
      id: 'naviglio_grande',
      name: '나빌리오 그란데',
      i18n: MILAN_WATER_I18N['naviglio_grande'],
      points: toWorld(NAVIGLIO_GRANDE_GEO),
      width: NAVIGLIO_WIDTH,
    },
    {
      id: 'naviglio_pavese',
      name: '나빌리오 파베세',
      i18n: MILAN_WATER_I18N['naviglio_pavese'],
      points: toWorld(NAVIGLIO_PAVESE_GEO),
      width: NAVIGLIO_WIDTH,
    },
  ],
  waterBodies: [
    {
      id: 'darsena',
      name: '다르세나',
      i18n: MILAN_WATER_I18N['darsena'],
      polygon: toWorld(DARSENA_GEO),
    },
  ],
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  // Provisional, so earlier daily challenges keep their games; the release sets the final date
  dailySince: '2026-12-12',
  cards: CARDS_RAW.map((c) => ({ ...c, i18n: buildMilanCardI18n(c) })),
};
