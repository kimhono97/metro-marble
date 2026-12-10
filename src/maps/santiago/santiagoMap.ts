import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  SANTIAGO_BGM_ACT_STYLES,
  SANTIAGO_CARD_I18N,
  SANTIAGO_LINE_I18N,
  SANTIAGO_MAP_I18N,
  SANTIAGO_OPERATOR_NAMES,
  SANTIAGO_SEGMENT_I18N,
  SANTIAGO_STATION_I18N,
  SANTIAGO_WATER_I18N,
  SANTIAGO_ZONE_I18N,
} from './santiagoI18n';

/**
 * Santiago — a ring stitched from four Metro de Santiago lines, closed at official interchanges:
 * Línea 1 (Los Héroes → Tobalaba), Línea 4 (Tobalaba → Vicuña Mackenna), Línea 4A (Vicuña
 * Mackenna → La Cisterna) and Línea 2 (La Cisterna → Los Héroes). The ring is one loop for the
 * engine and is drawn per segment in each line's colour (`segments`).
 *
 * Inside and north of the ring: Línea 2 North (Los Héroes → Santa Ana → Puente Cal y Canto),
 * Línea 3 (Puente Cal y Canto → Plaza de Armas → Universidad de Chile → Irarrázaval → Ñuñoa →
 * Plaza Egaña), Línea 5 (Santa Ana → Plaza de Armas → Bellas Artes → Baquedano → Irarrázaval →
 * Ñuble → Vicente Valdés), the one-stop Línea 4 South connector (Vicuña Mackenna ↔ Vicente Valdés)
 * closing Línea 5 cleanly onto the ring, and Línea 6 (Franklin → Bío Bío → Ñuble → Estadio
 * Nacional → Ñuñoa → Inés de Suárez → Los Leones). Every non-loop line terminates at an official
 * interchange (zero dead ends).
 *
 * Official dark colours brightened slightly for legibility on the dark board:
 * - Línea 4: official #242A82 → #3B5BDB
 * - Línea 3: official #672612 → #B45309
 *
 * Coordinates: Wikidata P625 (CC0), checked 2026-12-10.
 * Río Mapocho centreline: simplified from OpenStreetMap (© OpenStreetMap contributors, ODbL).
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Ring — Línea 1 (Red)
  los_heroes: { name: '로스 에로에스', fullName: '로스 에로에스', lat: -33.44617, lng: -70.66044 },
  la_moneda: { name: '라 모네다', fullName: '라 모네다 궁전', lat: -33.44503, lng: -70.65567 },
  universidad_de_chile: { name: '칠레 대학교', fullName: '칠레 대학교', lat: -33.44375, lng: -70.65034 },
  universidad_catolica: { name: '카톨리카 대학교', fullName: '카톨리카 대학교', lat: -33.44022, lng: -70.64039 },
  baquedano: { name: '바케다노', fullName: '바케다노', lat: -33.4374, lng: -70.63489 },
  salvador: { name: '살바도르', fullName: '살바도르', lat: -33.43266, lng: -70.62609 },
  manuel_montt: { name: '마누엘 몬트', fullName: '마누엘 몬트', lat: -33.42857, lng: -70.61981 },
  los_leones: { name: '로스 레오네스', fullName: '로스 레오네스', lat: -33.42172, lng: -70.60967 },
  tobalaba: { name: '토발라바', fullName: '토발라바', lat: -33.41806, lng: -70.60167 },
  // Ring — Línea 4 (Blue)
  cristobal_colon: { name: '크리스토발 콜론', fullName: '크리스토발 콜론', lat: -33.42635, lng: -70.5911 },
  principe_de_gales: { name: '프린시페 데 갈레스', fullName: '프린시페 데 갈레스', lat: -33.43914, lng: -70.57311 },
  plaza_egana: { name: '플라사 에가냐', fullName: '플라사 에가냐', lat: -33.45341, lng: -70.57075 },
  grecia: { name: '그레시아', fullName: '그레시아', lat: -33.46916, lng: -70.57648 },
  quilin: { name: '킬린', fullName: '킬린', lat: -33.48792, lng: -70.58033 },
  macul: { name: '마쿨', fullName: '마쿨', lat: -33.50926, lng: -70.59007 },
  vicuna_mackenna: { name: '비쿠냐 마케나', fullName: '비쿠냐 마케나', lat: -33.51967, lng: -70.59617 },
  // Ring — Línea 4A (Sky Blue)
  santa_julia: { name: '산타 훌리아', fullName: '산타 훌리아', lat: -33.53119, lng: -70.6056 },
  santa_rosa: { name: '산타 로사', fullName: '산타 로사', lat: -33.54239, lng: -70.6342 },
  la_cisterna: { name: '라 시스테르나', fullName: '라 시스테르나', lat: -33.53738, lng: -70.6644 },
  // Ring — Línea 2 (Gold)
  lo_ovalle: { name: '로 오바예', fullName: '로 오바예', lat: -33.51733, lng: -70.65889 },
  departamental: { name: '데파르타멘탈', fullName: '데파르타멘탈', lat: -33.5024, lng: -70.6546 },
  san_miguel: { name: '산 미겔', fullName: '산 미겔', lat: -33.4888, lng: -70.6511 },
  franklin: { name: '프랭클린', fullName: '프랭클린', lat: -33.47658, lng: -70.64929 },
  parque_ohiggins: { name: '오히긴스 공원', fullName: '오히긴스 공원', lat: -33.46165, lng: -70.65677 },
  // Línea 2 North (Historic Center)
  santa_ana: { name: '산타 아나', fullName: '산타 아나', lat: -33.43815, lng: -70.65991 },
  puente_cal_y_canto: { name: '칼 이 칸토 다리', fullName: '푸엔테 칼 이 칸토', lat: -33.43309, lng: -70.65183 },
  // Línea 3 (Brown)
  plaza_de_armas: { name: '아르마스 광장', fullName: '플라사 데 아르마스', lat: -33.43741, lng: -70.6513 },
  matta: { name: '마타', fullName: '마타', lat: -33.45792, lng: -70.643 },
  irarrazaval: { name: '이라라사발', fullName: '이라라사발', lat: -33.45241, lng: -70.62899 },
  nunoa: { name: '뉴뇨아', fullName: '뉴뇨아', lat: -33.45417, lng: -70.60497 },
  chile_espana: { name: '칠레 에스파냐', fullName: '칠레 에스파냐', lat: -33.45528, lng: -70.5975 },
  // Línea 5 (Green)
  bellas_artes: { name: '벨라스 아르테스', fullName: '벨라스 아르테스', lat: -33.43658, lng: -70.64441 },
  santa_isabel: { name: '산타 이사벨', fullName: '산타 이사벨', lat: -33.44707, lng: -70.63045 },
  nuble: { name: '뉴블레', fullName: '뉴블레', lat: -33.46735, lng: -70.62474 },
  carlos_valdovinos: { name: '카를로스 발도비노스', fullName: '카를로스 발도비노스', lat: -33.48654, lng: -70.61913 },
  san_joaquin: { name: '산 호아킨', fullName: '산 호아킨', lat: -33.49922, lng: -70.61597 },
  pedrero: { name: '페드레로', fullName: '페드레로', lat: -33.50805, lng: -70.61237 },
  bellavista_de_la_florida: { name: '벨라비스타', fullName: '벨라비스타 데 라 플로리다', lat: -33.52047, lng: -70.59939 },
  vicente_valdes: { name: '비센테 발데스', fullName: '비센테 발데스', lat: -33.52651, lng: -70.59676 },
  // Línea 6 (Purple)
  bio_bio: { name: '비오비오', fullName: '비오비오', lat: -33.47647, lng: -70.64217 },
  estadio_nacional: { name: '국립경기장', fullName: '에스타디오 나시오날', lat: -33.46237, lng: -70.60621 },
  ines_de_suarez: { name: '이네스 데 수아레스', fullName: '이네스 데 수아레스', lat: -33.43872, lng: -70.60732 },
};

const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  // Ring L1
  santa_lucia: { name: '산타 루시아', lat: -33.44261, lng: -70.64511 },
  pedro_de_valdivia: { name: '페드로 데 발디비아', lat: -33.42542, lng: -70.61448 },
  // Ring L4
  francisco_bilbao: { name: '프란시스코 빌바오', lat: -33.43181, lng: -70.58476 },
  simon_bolivar: { name: '시몬 볼리바르', lat: -33.44589, lng: -70.57203 },
  los_orientales: { name: '로스 오리엔탈레스', lat: -33.46237, lng: -70.57375 },
  los_presidentes: { name: '로스 프레시덴테스', lat: -33.47993, lng: -70.57867 },
  las_torres: { name: '라스 토레스', lat: -33.49885, lng: -70.58634 },
  // Ring L4A
  la_granja: { name: '라 그랑하', lat: -33.54111, lng: -70.61611 },
  san_ramon: { name: '산 라몬', lat: -33.54117, lng: -70.64327 },
  // Ring L2
  el_parron: { name: '엘 파론', lat: -33.5265, lng: -70.6616 },
  ciudad_del_nino: { name: '시우다드 델 니뇨', lat: -33.5095, lng: -70.6566 },
  lo_vial: { name: '로 비알', lat: -33.4969, lng: -70.653 },
  el_llano: { name: '엘 야노', lat: -33.4827, lng: -70.6497 },
  rondizzoni: { name: '론디소니', lat: -33.46966, lng: -70.65634 },
  toesca: { name: '토에스카', lat: -33.45291, lng: -70.65858 },
  // L3
  parque_almagro: { name: '알마그로 공원', lat: -33.45169, lng: -70.65083 },
  monsenor_eyzaguirre: { name: '몬세뇨르 에이사기레', lat: -33.45342, lng: -70.614 },
  villa_frei: { name: '비야 프레이', lat: -33.45453, lng: -70.58008 },
  // L5
  parque_bustamante: { name: '부스타만테 공원', lat: -33.44277, lng: -70.6315 },
  rodrigo_de_araya: { name: '로드리고 데 아라야', lat: -33.47762, lng: -70.62229 },
  camino_agricola: { name: '카미노 아그리콜라', lat: -33.49189, lng: -70.61753 },
  mirador: { name: '미라도르', lat: -33.51342, lng: -70.60592 },
};

const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'RING',
    name: '순환 링 (1·4·4A·2호선)',
    color: '#E90012',
    isLoop: true,
    stations: [
      'los_heroes',
      'la_moneda',
      'universidad_de_chile',
      'santa_lucia',
      'universidad_catolica',
      'baquedano',
      'salvador',
      'manuel_montt',
      'pedro_de_valdivia',
      'los_leones',
      'tobalaba',
      'cristobal_colon',
      'francisco_bilbao',
      'principe_de_gales',
      'simon_bolivar',
      'plaza_egana',
      'los_orientales',
      'grecia',
      'los_presidentes',
      'quilin',
      'las_torres',
      'macul',
      'vicuna_mackenna',
      'santa_julia',
      'la_granja',
      'santa_rosa',
      'san_ramon',
      'la_cisterna',
      'el_parron',
      'lo_ovalle',
      'ciudad_del_nino',
      'departamental',
      'lo_vial',
      'san_miguel',
      'el_llano',
      'franklin',
      'rondizzoni',
      'parque_ohiggins',
      'toesca',
    ],
    segments: [
      { id: 'L1', from: 'los_heroes', name: '1호선', color: '#E90012' },
      { id: 'L4', from: 'tobalaba', name: '4호선', color: '#3B5BDB' },
      { id: 'L4A', from: 'vicuna_mackenna', name: '4A호선', color: '#0278C0' },
      { id: 'L2', from: 'la_cisterna', name: '2호선', color: '#FFAD00' },
    ],
  },
  {
    id: 'L2N',
    name: '2호선 (구도심)',
    color: '#FFAD00',
    isLoop: false,
    stations: ['los_heroes', 'santa_ana', 'puente_cal_y_canto'],
  },
  {
    id: 'L3',
    name: '3호선',
    color: '#B45309',
    isLoop: false,
    stations: [
      'puente_cal_y_canto',
      'plaza_de_armas',
      'universidad_de_chile',
      'parque_almagro',
      'matta',
      'irarrazaval',
      'monsenor_eyzaguirre',
      'nunoa',
      'chile_espana',
      'villa_frei',
      'plaza_egana',
    ],
  },
  {
    id: 'L5',
    name: '5호선',
    color: '#00A965',
    isLoop: false,
    stations: [
      'santa_ana',
      'plaza_de_armas',
      'bellas_artes',
      'baquedano',
      'parque_bustamante',
      'santa_isabel',
      'irarrazaval',
      'nuble',
      'rodrigo_de_araya',
      'carlos_valdovinos',
      'camino_agricola',
      'san_joaquin',
      'pedrero',
      'mirador',
      'bellavista_de_la_florida',
      'vicente_valdes',
    ],
  },
  {
    id: 'L4S',
    name: '4호선 (남부 연결)',
    color: '#3B5BDB',
    isLoop: false,
    stations: ['vicuna_mackenna', 'vicente_valdes'],
  },
  {
    id: 'L6',
    name: '6호선',
    color: '#943C93',
    isLoop: false,
    stations: [
      'franklin',
      'bio_bio',
      'nuble',
      'estadio_nacional',
      'nunoa',
      'ines_de_suarez',
      'los_leones',
    ],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '남부 외곽', color: '#8D5524', stations: ['santa_julia', 'santa_rosa', 'vicente_valdes'] },
  { id: 'B', name: '라 플로리다', color: '#5DADE2', stations: ['bellavista_de_la_florida', 'pedrero', 'san_joaquin'] },
  { id: 'C', name: '산 미겔', color: '#C0392B', stations: ['lo_ovalle', 'departamental', 'san_miguel'] },
  { id: 'D', name: '마쿨·킬린', color: '#E67E22', stations: ['macul', 'quilin', 'vicuna_mackenna'] },
  { id: 'E', name: '프랭클린·비오비오', color: '#F1C40F', stations: ['franklin', 'bio_bio', 'parque_ohiggins'] },
  { id: 'F', name: '산 호아킨·뉴블레', color: '#27AE60', stations: ['carlos_valdovinos', 'nuble', 'matta'] },
  { id: 'G', name: '라 레이나·에가냐', color: '#16A085', stations: ['grecia', 'plaza_egana', 'principe_de_gales'] },
  { id: 'H', name: '뉴뇨아', color: '#2980B9', stations: ['chile_espana', 'nunoa', 'irarrazaval'] },
  { id: 'I', name: '구도심 북부', color: '#8E44AD', stations: ['puente_cal_y_canto', 'santa_ana', 'plaza_de_armas'] },
  { id: 'J', name: '센트로·벨라스 아르테스', color: '#D35400', stations: ['bellas_artes', 'santa_isabel', 'los_heroes'] },
  { id: 'K', name: '프로비덴시아 중부', color: '#E91E63', stations: ['universidad_catolica', 'salvador', 'ines_de_suarez'] },
  { id: 'L', name: '프로비덴시아·라스 콘데스', color: '#3F51B5', stations: ['manuel_montt', 'los_leones', 'cristobal_colon'] },
];

// All-3-station zones start developed rents at 80% per NEW_CITY_GUIDE §7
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
  // Hubs (4)
  universidad_de_chile: hub(),
  baquedano: hub(),
  tobalaba: hub(),
  la_cisterna: hub(),
  // Landmarks (2)
  la_moneda: landmark(),
  estadio_nacional: landmark(),
  // Zone A
  santa_julia: street('A', 60, 4, 50),
  santa_rosa: street('A', 60, 4, 50),
  vicente_valdes: street('A', 70, 5, 50),
  // Zone B
  bellavista_de_la_florida: street('B', 80, 6, 50),
  pedrero: street('B', 90, 6, 50),
  san_joaquin: street('B', 100, 7, 50),
  // Zone C
  lo_ovalle: street('C', 110, 8, 60),
  departamental: street('C', 120, 8, 60),
  san_miguel: street('C', 130, 9, 60),
  // Zone D
  macul: street('D', 140, 10, 80),
  quilin: street('D', 150, 11, 80),
  vicuna_mackenna: street('D', 160, 12, 80),
  // Zone E
  franklin: street('E', 170, 13, 100),
  bio_bio: street('E', 180, 14, 100),
  parque_ohiggins: street('E', 190, 15, 100),
  // Zone F
  carlos_valdovinos: street('F', 200, 16, 100),
  nuble: street('F', 210, 17, 100),
  matta: street('F', 220, 18, 100),
  // Zone G
  grecia: street('G', 230, 18, 120),
  plaza_egana: street('G', 240, 20, 120),
  principe_de_gales: street('G', 250, 21, 120),
  // Zone H
  chile_espana: street('H', 260, 22, 140),
  nunoa: street('H', 270, 23, 140),
  irarrazaval: street('H', 280, 24, 140),
  // Zone I
  puente_cal_y_canto: street('I', 290, 25, 150),
  santa_ana: street('I', 300, 26, 150),
  plaza_de_armas: street('I', 310, 27, 150),
  // Zone J
  bellas_artes: street('J', 320, 28, 160),
  santa_isabel: street('J', 330, 29, 160),
  los_heroes: street('J', 340, 30, 160),
  // Zone K
  universidad_catolica: street('K', 350, 32, 180),
  salvador: street('K', 360, 33, 180),
  ines_de_suarez: street('K', 370, 34, 180),
  // Zone L
  manuel_montt: street('L', 380, 35, 200),
  los_leones: street('L', 390, 38, 200),
  cristobal_colon: street('L', 400, 42, 200),
};

const CARDS: CardSpec[] = [
  // News (16)
  { id: 'cl-news-1', deck: 'news', title: '피에스타스 파트리아스 심야 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'cl-news-2', deck: 'news', title: '코스타네라 센터 쇼핑 특가', text: '토발라바로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'tobalaba' } },
  { id: 'cl-news-3', deck: 'news', title: '프랭클린 주말 페르사 장터', text: '프랭클린으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'franklin' } },
  { id: 'cl-news-4', deck: 'news', title: '마포초강 겨울 폭우 경보', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'cl-news-5', deck: 'news', title: '안데스 기류 미세먼지 서행', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'cl-news-6', deck: 'news', title: '라 모네다 근위병 교대식', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10 지불', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'cl-news-7', deck: 'news', title: '프로비덴시아 상권 임대 수익', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'cl-news-8', deck: 'news', title: '임시 운행 재개 허가', text: '운행 재개권. 보관했다가 운행 정지 시 사용 가능', effect: { do: 'free_card' } },
  { id: 'cl-news-9', deck: 'news', title: '알라메다 신호 점검 회차', text: '지나온 경로로 3역 뒤로 물러난다', effect: { do: 'back', steps: 3 } },
  { id: 'cl-news-10', deck: 'news', title: '선로 내진 긴급 점검', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'cl-news-11', deck: 'news', title: '전 역사 내진 보강 공사', text: '시설 1단계당 25억, 종합역사당 100억을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'cl-news-12', deck: 'news', title: '환승 통로 혼잡 과태료', text: '15억을 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'cl-news-13', deck: 'news', title: '아르마스 광장 축제 특송', text: '아르마스 광장으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'plaza_de_armas' } },
  { id: 'cl-news-14', deck: 'news', title: '바케다노 광장 대형 행사', text: '바케다노로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'baquedano' } },
  { id: 'cl-news-15', deck: 'news', title: '산티아고 도시철도 협의회 분담금', text: '다른 운영사들에게 50억씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'cl-news-16', deck: 'news', title: '고무차륜 전동차 에너지 절감 상금', text: '150억을 받는다', effect: { do: 'collect', amount: 150 } },
  // Notice (16)
  { id: 'cl-notice-1', deck: 'notice', title: '수도권 교통 지원금 정산', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'cl-notice-2', deck: 'notice', title: '교통카드 정산 오류 환급', text: '200억을 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'cl-notice-3', deck: 'notice', title: '에스컬레이터 긴급 수리', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'cl-notice-4', deck: 'notice', title: '역사 상가 임대 수익 정산', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'cl-notice-5', deck: 'notice', title: '긴급 운행 재개 통지', text: '운행 재개권. 보관했다가 운행 정지 시 사용 가능', effect: { do: 'free_card' } },
  { id: 'cl-notice-6', deck: 'notice', title: '안전 감독 시정 명령', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'cl-notice-7', deck: 'notice', title: '산티아고 마라톤 공동 수송', text: '다른 운영사들에게서 50억씩 받는다', effect: { do: 'collect_each', amount: 50 } },
  { id: 'cl-notice-8', deck: 'notice', title: '친환경 전기 운행 세금 환급', text: '20억을 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'cl-notice-9', deck: 'notice', title: '지하철 개통 기념일', text: '다른 운영사들에게서 10억씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'cl-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'cl-notice-11', deck: 'notice', title: '지하 환기 설비 전면 교체', text: '100억을 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'cl-notice-12', deck: 'notice', title: '기관사 안전 교육 비용', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'cl-notice-13', deck: 'notice', title: '역사 벽화 문화 사업 후원금', text: '25억을 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'cl-notice-14', deck: 'notice', title: '무장애 승강장 개선 명령', text: '시설 1단계당 40억, 종합역사당 115억을 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'cl-notice-15', deck: 'notice', title: '아름다운 역 평가 2위', text: '10억을 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'cl-notice-16', deck: 'notice', title: '대중교통 기금 반환', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
];

// Projection centred on the Santiago board
const CENTER_LAT = -33.475;
const CENTER_LNG = -70.625;
const SCALE = 285;
const COS_LAT = Math.cos((CENTER_LAT * Math.PI) / 180);

function projectGeo(lat: number, lng: number): [number, number] {
  return [(lng - CENTER_LNG) * COS_LAT * SCALE, -(lat - CENTER_LAT) * SCALE];
}

// Río Mapocho centreline simplified from OpenStreetMap (© OpenStreetMap contributors, ODbL)
const MAPOCHO_GEO: [number, number][] = [
  [-33.36463, -70.51008],
  [-33.36832, -70.5175],
  [-33.37105, -70.52026],
  [-33.37183, -70.52435],
  [-33.37724, -70.53506],
  [-33.3774, -70.54067],
  [-33.37461, -70.54808],
  [-33.37804, -70.56988],
  [-33.38344, -70.59053],
  [-33.39098, -70.60022],
  [-33.39524, -70.60343],
  [-33.40425, -70.60349],
  [-33.41704, -70.60845],
  [-33.42095, -70.61328],
  [-33.42368, -70.62089],
  [-33.43187, -70.62642],
  [-33.43605, -70.63384],
  [-33.42987, -70.66167],
  [-33.4258, -70.67357],
  [-33.41848, -70.69058],
  [-33.41366, -70.69498],
  [-33.40793, -70.70472],
  [-33.40815, -70.7134],
  [-33.41347, -70.72697],
  [-33.41218, -70.73505],
  [-33.41247, -70.75986],
  [-33.41446, -70.76985],
];

const MAPOCHO_WORLD: [number, number][] = MAPOCHO_GEO.map(([lat, lng]) => {
  const [x, z] = projectGeo(lat, lng);
  return [Number(x.toFixed(3)), Number(z.toFixed(3))];
});
const MAPOCHO_WIDTH = 0.85;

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

function pushOffRiver(x: number, z: number, minClearance: number): [number, number] {
  let px = x;
  let pz = z;
  for (let pass = 0; pass < 4; pass++) {
    let bestDist = Infinity;
    let bestCx = px;
    let bestCz = pz;
    for (let i = 0; i < MAPOCHO_WORLD.length - 1; i++) {
      const [ax, az] = MAPOCHO_WORLD[i];
      const [bx, bz] = MAPOCHO_WORLD[i + 1];
      const res = pointToSegmentDist(px, pz, ax, az, bx, bz);
      if (res.dist < bestDist) {
        bestDist = res.dist;
        bestCx = res.cx;
        bestCz = res.cz;
      }
    }
    if (bestDist >= minClearance) break;
    const vx = px - bestCx;
    const vz = pz - bestCz;
    const len = Math.hypot(vx, vz);
    const nx = len > 1e-4 ? vx / len : 0;
    const nz = len > 1e-4 ? vz / len : 1;
    const push = minClearance - bestDist + 0.15;
    px += nx * push;
    pz += nz * push;
  }
  return [px, pz];
}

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
 * Prototype passed with 0 violations; kept exported for scripts/map-readability-check.ts.
 */
export const SANTIAGO_READABILITY_NUDGES: Record<string, [number, number]> = {};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(SANTIAGO_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) throw new Error(`Santiago readability nudge for unknown station: ${id}`);
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildSantiagoStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    const [rx, rz] = pushOffRiver(cellCoords[id][0], cellCoords[id][1], MAPOCHO_WIDTH * 0.85);
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: SANTIAGO_STATION_I18N[id],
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
        if (!dot) throw new Error(`Santiago dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        const [dx, dz] = pushOffRiver(
          st0.x + (st1.x - st0.x) * t,
          st0.z + (st1.z - st0.z) * t,
          MAPOCHO_WIDTH * 0.72
        );
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: SANTIAGO_STATION_I18N[stId],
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

export const SANTIAGO_MAP: CityMapSpec = {
  id: 'santiago',
  name: '산티아고',
  subtitle: '1·4·4A·2호선 순환 링 + 3·5·6호선 · 42개 역',
  currencyUnit: '억',
  // 1 core unit = CLP 50,000,000 (display-only Chilean Peso scaling)
  currency: { code: 'CLP', symbol: '$', unitValue: 50_000_000 },
  nativeLocale: 'es',
  i18n: SANTIAGO_MAP_I18N,
  operatorNames: SANTIAGO_OPERATOR_NAMES,
  geoCenter: { lat: -33.4489, lng: -70.6693 },
  bgm: {
    theme: 'santiago',
    acts: { A: 'santiagoA', B: 'santiagoB', C: 'santiagoC' },
    actStyles: SANTIAGO_BGM_ACT_STYLES,
  },
  loopLineId: 'RING',
  lines: LINES_RAW.map((l) => ({
    ...l,
    i18n: SANTIAGO_LINE_I18N[l.id],
    segments: l.segments?.map((s) => ({ ...s, i18n: SANTIAGO_SEGMENT_I18N[s.id] })),
  })),
  stations: buildSantiagoStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: SANTIAGO_ZONE_I18N[z.id] })),
  // HQ-scanned ring set (excludes Zone G CCW magnet; Classic 5.0%, Speed 16.7%, Hyper 9.2% max |Δ25%|)
  hqCandidates: ['universidad_catolica', 'manuel_montt', 'macul', 'santa_rosa', 'lo_ovalle', 'departamental'],
  waterways: [
    {
      id: 'mapocho',
      name: '마포초강',
      i18n: SANTIAGO_WATER_I18N['mapocho'],
      points: MAPOCHO_WORLD,
      width: MAPOCHO_WIDTH,
    },
  ],
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  dailySince: '2026-12-11',
  cards: CARDS.map((c) => ({ ...c, i18n: SANTIAGO_CARD_I18N[c.id] })),
};
