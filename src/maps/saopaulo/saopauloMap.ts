import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  SAOPAULO_BGM_ACT_STYLES,
  SAOPAULO_CARD_I18N,
  SAOPAULO_LINE_I18N,
  SAOPAULO_MAP_I18N,
  SAOPAULO_OPERATOR_NAMES,
  SAOPAULO_SEGMENT_I18N,
  SAOPAULO_STATION_I18N,
  SAOPAULO_WATER_I18N,
  SAOPAULO_ZONE_I18N,
} from './saopauloI18n';

/**
 * São Paulo — a ring stitched from four lines, closed at official interchanges: Linha 4-Amarela
 * (Luz → Pinheiros), Linha 9-Esmeralda (Pinheiros → Santo Amaro, along the Rio Pinheiros), Linha
 * 5-Lilás (Santo Amaro → Santa Cruz) and Linha 1-Azul (Santa Cruz → Luz). The ring is one loop for
 * the engine and is drawn per segment in each line's colour (`segments`).
 *
 * Inside the ring Linha 2-Verde crosses from Paulista to Paraíso (Consolação, joined to Paulista by
 * a free passage, is part of the Paulista cell), Linha 3-Vermelha runs República → Anhangabaú → Sé,
 * and the Linha 17-Ouro monorail runs Morumbi → Campo Belo. East and north-west of the ring, Linha
 * 3 (Palmeiras-Barra Funda → República, Sé → Brás), Linha 10-Turquesa (Barra Funda → Luz → Brás →
 * Tamanduateí) and Linha 2 again (Ana Rosa → Tamanduateí) close a second circuit through Brás and
 * Ipiranga. Linha 2 is two lines here because its Paraíso – Ana Rosa stretch runs beside Linha 1 and
 * is drawn once, by the ring. Every line ends on the ring or at an interchange.
 *
 * Cut dead ends: Linha 1 north of Luz and south of Santa Cruz, Linha 2 west of Consolação and
 * beyond Tamanduateí, Linha 3 east of Brás, Linha 4 west of Pinheiros, Linha 5 west of Santo Amaro
 * and its one-stop Santa Cruz – Chácara Klabin end, Linha 9 beyond Pinheiros and Santo Amaro,
 * Linha 10 into the ABC, Linha 17 beyond Campo Belo, and Linhas 6, 7, 8, 11, 12, 13 and 15.
 *
 * Station names are the base names of the official network map (Metrô, July 2026); naming-rights
 * subtitles (Faria Lima – Pagbank, Berrini – Casas Bahia, Morumbi – Claro, Vergueiro – Sebrae,
 * Adolfo Pinheiro – Unisa) never carry a name, a deed or a card.
 *
 * Coordinates: Wikidata (CC0) for the Metrô lines, OpenStreetMap (ODbL) stop nodes for Linhas 9, 10
 * and 17 and the Rio Pinheiros / Tamanduateí centrelines, checked 2026-12-02.
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Ring — Linha 4-Amarela
  luz: { name: '루스', fullName: '루스', lat: -23.537629, lng: -46.63361 },
  republica: { name: '헤푸블리카', fullName: '헤푸블리카', lat: -23.544081, lng: -46.642799 },
  higienopolis: { name: '이지에노폴리스', fullName: '이지에노폴리스-마켄지', lat: -23.549139, lng: -46.652306 },
  paulista: { name: '파울리스타', fullName: '파울리스타·콘솔라상', lat: -23.555278, lng: -46.661944 },
  oscar_freire: { name: '오스카르 프레이리', fullName: '오스카르 프레이리', lat: -23.560865, lng: -46.672098 },
  faria_lima: { name: '파리아 리마', fullName: '파리아 리마', lat: -23.56677, lng: -46.693826 },
  // Linha 4 and Linha 9 platforms side by side
  pinheiros: { name: '피녜이루스', fullName: '피녜이루스', lat: -23.56732, lng: -46.70236 },
  // Ring — Linha 9-Esmeralda
  cidade_jardim: { name: '시다지 자르징', fullName: '시다지 자르징', lat: -23.585227, lng: -46.691241 },
  vila_olimpia: { name: '빌라 올림피아', fullName: '빌라 올림피아', lat: -23.593801, lng: -46.692827 },
  berrini: { name: '베히니', fullName: '베히니', lat: -23.605107, lng: -46.696994 },
  morumbi: { name: '모룸비', fullName: '모룸비', lat: -23.621989, lng: -46.702042 },
  joao_dias: { name: '주앙 지아스', fullName: '주앙 지아스', lat: -23.640416, lng: -46.723983 },
  // The Linha 9 stop on the east bank (the Linha 5 platform stands over the river)
  santo_amaro: { name: '산투 아마루', fullName: '산투 아마루', lat: -23.656729, lng: -46.718692 },
  // Ring — Linha 5-Lilás
  largo_treze: { name: '라르구 트레지', fullName: '라르구 트레지', lat: -23.654524, lng: -46.710343 },
  alto_boa_vista: { name: '아우투 다 보아 비스타', fullName: '아우투 다 보아 비스타', lat: -23.641944, lng: -46.699722 },
  borba_gato: { name: '보르바 가투', fullName: '보르바 가투', lat: -23.63346, lng: -46.69288 },
  campo_belo: { name: '캄푸 벨루', fullName: '캄푸 벨루', lat: -23.61881, lng: -46.68251 },
  eucaliptos: { name: '에우칼립투스', fullName: '에우칼립투스', lat: -23.60979, lng: -46.66861 },
  moema: { name: '모에마', fullName: '모에마', lat: -23.603611, lng: -46.661944 },
  hospital_sp: { name: '상파울루 병원', fullName: '상파울루 병원', lat: -23.59838, lng: -46.64559 },
  santa_cruz: { name: '산타 크루스', fullName: '산타 크루스', lat: -23.599162, lng: -46.636681 },
  // Ring — Linha 1-Azul
  vila_mariana: { name: '빌라 마리아나', fullName: '빌라 마리아나', lat: -23.589431, lng: -46.634667 },
  ana_rosa: { name: '아나 호자', fullName: '아나 호자', lat: -23.58125, lng: -46.63847 },
  paraiso: { name: '파라이주', fullName: '파라이주', lat: -23.574903, lng: -46.640595 },
  sao_joaquim: { name: '상 조아킹', fullName: '상 조아킹', lat: -23.561892, lng: -46.638653 },
  liberdade: { name: '리베르다지', fullName: '자팡-리베르다지', lat: -23.554772, lng: -46.635654 },
  se: { name: '세', fullName: '세 대성당', lat: -23.55059, lng: -46.633522 },
  // Linha 2-Verde inside the ring
  trianon: { name: '트리아농-MASP', fullName: '트리아농-MASP', lat: -23.562549, lng: -46.655127 },
  // Linha 2-Verde east
  chacara_klabin: { name: '샤카라 클라빙', fullName: '샤카라 클라빙', lat: -23.59262, lng: -46.63061 },
  santos_imigrantes: { name: '산투스-이미그란치스', fullName: '산투스-이미그란치스', lat: -23.595935, lng: -46.620741 },
  alto_ipiranga: { name: '아우투 두 이피랑가', fullName: '아우투 두 이피랑가', lat: -23.602237, lng: -46.612486 },
  sacoma: { name: '사코망', fullName: '사코망', lat: -23.601282, lng: -46.602555 },
  // Linha 2 and Linha 10 platforms side by side
  tamanduatei: { name: '타만두아테이', fullName: '타만두아테이', lat: -23.5927, lng: -46.58948 },
  // Linha 3-Vermelha
  barra_funda: { name: '바하 푼다', fullName: '파우메이라스-바하 푼다', lat: -23.525505, lng: -46.667358 },
  marechal: { name: '마레샬 데오도루', fullName: '마레샬 데오도루', lat: -23.533862, lng: -46.655814 },
  santa_cecilia: { name: '산타 세실리아', fullName: '산타 세실리아', lat: -23.538711, lng: -46.649644 },
  anhangabau: { name: '안냥가바우', fullName: '안냥가바우', lat: -23.547769, lng: -46.639324 },
  pedro_ii: { name: '페드루 2세', fullName: '페드루 2세', lat: -23.549699, lng: -46.625982 },
  // Linha 3 (Metrô) and Linha 10 (CPTM) stations, at their centroid
  bras: { name: '브라스', fullName: '브라스', lat: -23.546008, lng: -46.616321 },
  // Linha 10-Turquesa
  juventus_mooca: { name: '주벤투스-모오카', fullName: '주벤투스-모오카', lat: -23.558012, lng: -46.608157 },
  ipiranga: { name: '이피랑가', fullName: '이피랑가', lat: -23.582486, lng: -46.596628 },
};

const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  // Ring
  fradique: { name: '프라지키 코치뉴', lat: -23.566111, lng: -46.684167 },
  hebraica: { name: '에브라이카-헤보사스', lat: -23.574055, lng: -46.698196 },
  granja_julieta: { name: '그랑자 줄리에타', lat: -23.628112, lng: -46.712606 },
  adolfo_pinheiro: { name: '아돌푸 피녜이루', lat: -23.650194, lng: -46.704 },
  brooklin: { name: '브루클린', lat: -23.627111, lng: -46.688306 },
  aacd: { name: 'AACD-세르비도르', lat: -23.59782, lng: -46.65237 },
  vergueiro: { name: '베르게이루', lat: -23.568958, lng: -46.63986 },
  sao_bento: { name: '상 벤투', lat: -23.543914, lng: -46.633806 },
  // Linha 2-Verde: a cell two stops from either end is only reached on a roll of 2
  brigadeiro: { name: '브리가데이루', lat: -23.568098, lng: -46.648035 },
  // Linha 17-Ouro (no cell between its ring ends, for the same reason)
  chucri_zaidan: { name: '슈크리 자이당', lat: -23.61408, lng: -46.695277 },
  vila_cordeiro: { name: '빌라 코르데이루', lat: -23.615697, lng: -46.68838 },
};

const RING_STATIONS = [
  // Linha 4-Amarela
  'luz', 'republica', 'higienopolis', 'paulista', 'oscar_freire', 'fradique', 'faria_lima', 'pinheiros',
  // Linha 9-Esmeralda
  'hebraica', 'cidade_jardim', 'vila_olimpia', 'berrini', 'morumbi', 'granja_julieta', 'joao_dias', 'santo_amaro',
  // Linha 5-Lilás
  'largo_treze', 'adolfo_pinheiro', 'alto_boa_vista', 'borba_gato', 'brooklin', 'campo_belo', 'eucaliptos',
  'moema', 'aacd', 'hospital_sp', 'santa_cruz',
  // Linha 1-Azul
  'vila_mariana', 'ana_rosa', 'paraiso', 'vergueiro', 'sao_joaquim', 'liberdade', 'se', 'sao_bento',
];

// Official colours: the line legend of the Metrô network map (July 2026)
const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'RING',
    name: '순환 링(4·9·5·1호선)',
    color: '#FFD400',
    isLoop: true,
    stations: RING_STATIONS,
    segments: [
      { id: 'l4', from: 'luz', name: '4호선 아마렐라', color: '#FFD400' },
      { id: 'l9', from: 'pinheiros', name: '9호선 이스메랄다', color: '#00A88E' },
      { id: 'l5', from: 'santo_amaro', name: '5호선 릴라스', color: '#784E9F' },
      { id: 'l1', from: 'santa_cruz', name: '1호선 아줄', color: '#0053A0' },
    ],
  },
  {
    id: 'L2',
    name: '2호선 베르지',
    color: '#008061',
    isLoop: false,
    stations: ['paulista', 'trianon', 'brigadeiro', 'paraiso'],
  },
  {
    id: 'L2E',
    name: '2호선 베르지',
    color: '#008061',
    isLoop: false,
    stations: ['ana_rosa', 'chacara_klabin', 'santos_imigrantes', 'alto_ipiranga', 'sacoma', 'tamanduatei'],
  },
  {
    id: 'L3',
    name: '3호선 베르멜랴',
    color: '#EF4035',
    isLoop: false,
    stations: ['barra_funda', 'marechal', 'santa_cecilia', 'republica', 'anhangabau', 'se', 'pedro_ii', 'bras'],
  },
  {
    id: 'L10',
    name: '10호선 투르케자',
    color: '#007C8E',
    isLoop: false,
    stations: ['barra_funda', 'luz', 'bras', 'juventus_mooca', 'ipiranga', 'tamanduatei'],
  },
  {
    id: 'L17',
    name: '17호선 오루',
    color: '#927F57',
    isLoop: false,
    mode: 'monorail',
    stations: ['morumbi', 'chucri_zaidan', 'vila_cordeiro', 'campo_belo'],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '모오카·이피랑가', color: '#8B5A2B', stations: ['juventus_mooca', 'ipiranga', 'tamanduatei'] },
  { id: 'B', name: '사코망', color: '#5BA4CF', stations: ['sacoma', 'alto_ipiranga', 'santos_imigrantes'] },
  { id: 'C', name: '바하 푼다', color: '#E06D94', stations: ['barra_funda', 'marechal', 'santa_cecilia'] },
  { id: 'D', name: '센트루', color: '#F08C2E', stations: ['republica', 'anhangabau', 'pedro_ii'] },
  { id: 'E', name: '리베르다지', color: '#D94343', stations: ['liberdade', 'sao_joaquim', 'paraiso'] },
  { id: 'F', name: '산투 아마루', color: '#E8C53A', stations: ['morumbi', 'joao_dias', 'largo_treze', 'alto_boa_vista'] },
  { id: 'G', name: '브루클린·캄푸 벨루', color: '#3FA36C', stations: ['borba_gato', 'campo_belo', 'eucaliptos'] },
  { id: 'H', name: '모에마', color: '#8E5AD1', stations: ['moema', 'hospital_sp', 'santa_cruz'] },
  { id: 'I', name: '빌라 마리아나', color: '#2F8F9D', stations: ['ana_rosa', 'vila_mariana', 'chacara_klabin'] },
  { id: 'K', name: '이지에노폴리스·파울리스타', color: '#C2577A', stations: ['higienopolis', 'paulista', 'oscar_freire'] },
  { id: 'L', name: '파리아 리마·베히니', color: '#1E2A78', stations: ['faria_lima', 'cidade_jardim', 'vila_olimpia', 'berrini'] },
];

// Riyadh's zone ladder in eleven zones, F and L holding four stations; developed rents at 80% for
// levels 1-3 and 90% for levels 4-5 (Speed and Hyper bankruptcy).
// Within a zone the landing magnets (the cell right after a dot) are the cheapest deeds and the
// quiet cells the dearest; the top zone L sits on a quiet Linha 9 stretch.
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  juventus_mooca: { kind: 'street', groupId: 'A', price: 60, rent: [2, 8, 22, 64, 130, 184], houseCost: 50 },
  ipiranga: { kind: 'street', groupId: 'A', price: 60, rent: [2, 8, 26, 76, 144, 202], houseCost: 50 },
  tamanduatei: { kind: 'street', groupId: 'A', price: 70, rent: [3, 10, 30, 88, 166, 234], houseCost: 50 },
  // Zone B
  sacoma: { kind: 'street', groupId: 'B', price: 85, rent: [4, 14, 34, 104, 180, 252], houseCost: 50 },
  alto_ipiranga: { kind: 'street', groupId: 'B', price: 90, rent: [4, 14, 38, 112, 194, 266], houseCost: 50 },
  santos_imigrantes: { kind: 'street', groupId: 'B', price: 100, rent: [5, 16, 42, 124, 208, 284], houseCost: 50 },
  // Zone C
  barra_funda: { kind: 'street', groupId: 'C', price: 110, rent: [6, 22, 54, 164, 274, 374], houseCost: 50 },
  marechal: { kind: 'street', groupId: 'C', price: 120, rent: [7, 24, 60, 180, 302, 396], houseCost: 50 },
  santa_cecilia: { kind: 'street', groupId: 'C', price: 130, rent: [8, 28, 76, 228, 364, 454], houseCost: 50 },
  // Zone D
  republica: { kind: 'street', groupId: 'D', price: 130, rent: [10, 42, 116, 346, 544, 662], houseCost: 100 },
  anhangabau: { kind: 'street', groupId: 'D', price: 140, rent: [11, 46, 124, 372, 580, 702], houseCost: 100 },
  pedro_ii: { kind: 'street', groupId: 'D', price: 140, rent: [11, 46, 124, 372, 580, 702], houseCost: 100 },
  // Zone E
  sao_joaquim: { kind: 'street', groupId: 'E', price: 150, rent: [12, 48, 124, 364, 568, 698], houseCost: 100 },
  liberdade: { kind: 'street', groupId: 'E', price: 160, rent: [13, 52, 138, 384, 604, 774], houseCost: 100 },
  paraiso: { kind: 'street', groupId: 'E', price: 170, rent: [14, 56, 148, 404, 630, 800], houseCost: 100 },
  // Zone F (four stations)
  morumbi: { kind: 'street', groupId: 'F', price: 170, rent: [14, 56, 152, 418, 650, 820], houseCost: 100 },
  joao_dias: { kind: 'street', groupId: 'F', price: 180, rent: [16, 64, 166, 456, 702, 886], houseCost: 100 },
  largo_treze: { kind: 'street', groupId: 'F', price: 180, rent: [16, 64, 166, 456, 702, 886], houseCost: 100 },
  alto_boa_vista: { kind: 'street', groupId: 'F', price: 190, rent: [18, 72, 172, 474, 716, 904], houseCost: 100 },
  // Zone G
  campo_belo: { kind: 'street', groupId: 'G', price: 200, rent: [20, 86, 212, 576, 864, 1080], houseCost: 150 },
  borba_gato: { kind: 'street', groupId: 'G', price: 210, rent: [22, 92, 228, 616, 922, 1152], houseCost: 150 },
  eucaliptos: { kind: 'street', groupId: 'G', price: 220, rent: [24, 100, 244, 666, 972, 1188], houseCost: 150 },
  // Zone H
  hospital_sp: { kind: 'street', groupId: 'H', price: 220, rent: [22, 92, 232, 628, 936, 1160], houseCost: 150 },
  moema: { kind: 'street', groupId: 'H', price: 230, rent: [24, 100, 250, 676, 986, 1196], houseCost: 150 },
  santa_cruz: { kind: 'street', groupId: 'H', price: 240, rent: [26, 106, 268, 724, 1022, 1224], houseCost: 150 },
  // Zone I
  ana_rosa: { kind: 'street', groupId: 'I', price: 250, rent: [28, 122, 316, 788, 1088, 1288], houseCost: 150 },
  vila_mariana: { kind: 'street', groupId: 'I', price: 260, rent: [30, 124, 336, 820, 1124, 1324], houseCost: 150 },
  chacara_klabin: { kind: 'street', groupId: 'I', price: 260, rent: [30, 124, 340, 830, 1134, 1336], houseCost: 150 },
  // Zone K
  higienopolis: { kind: 'street', groupId: 'K', price: 290, rent: [34, 142, 380, 898, 1224, 1440], houseCost: 200 },
  paulista: { kind: 'street', groupId: 'K', price: 300, rent: [36, 150, 400, 922, 1264, 1468], houseCost: 200 },
  oscar_freire: { kind: 'street', groupId: 'K', price: 310, rent: [38, 162, 436, 980, 1328, 1552], houseCost: 200 },
  // Zone L
  faria_lima: { kind: 'street', groupId: 'L', price: 350, rent: [46, 190, 504, 1130, 1524, 1780], houseCost: 200 },
  cidade_jardim: { kind: 'street', groupId: 'L', price: 360, rent: [48, 198, 524, 1174, 1580, 1844], houseCost: 200 },
  vila_olimpia: { kind: 'street', groupId: 'L', price: 380, rent: [56, 218, 576, 1320, 1792, 2096], houseCost: 200 },
  berrini: { kind: 'street', groupId: 'L', price: 400, rent: [64, 228, 612, 1434, 1958, 2304], houseCost: 200 },

  // 4 Transfer Hubs: three joints of the ring and the eastern rail hub
  luz: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Linhas 1, 4 and 10 (and the CPTM north lines)
  pinheiros: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Linhas 4 and 9
  santo_amaro: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Linhas 5 and 9
  bras: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Linhas 3 and 10 (and the CPTM east lines)

  // 2 Landmarks
  se: { kind: 'landmark', price: 150, rent: [4, 10] }, // Sé Cathedral and the Marco Zero
  trianon: { kind: 'landmark', price: 150, rent: [4, 10] }, // MASP on Avenida Paulista
};

// Effects mirror the other decks 1:1 (the Riyadh deck, card for card)
const CARDS: CardSpec[] = [
  { id: 'sp-news-1', deck: 'news', title: '비라다 쿨투라우 24시간 연장 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'sp-news-2', deck: 'news', title: '도시 기념일 세 광장 기념 행사', text: '세로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'se' } },
  { id: 'sp-news-3', deck: 'news', title: '리베르다지 칠석 축제', text: '리베르다지로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'liberdade' } },
  { id: 'sp-news-4', deck: 'news', title: '여름 폭우로 강변 고속도로 침수', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'sp-news-5', deck: 'news', title: '시내버스 파업으로 환승역 혼잡', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'sp-news-6', deck: 'news', title: '일요일 차 없는 파울리스타 대로', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'sp-news-7', deck: 'news', title: '패션 위크 역사 광고 계약', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'sp-news-8', deck: 'news', title: '승강장 안전 캠페인 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'sp-news-9', deck: 'news', title: '섣달그믐 상 시우베스트리 달리기 도로 통제', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'sp-news-10', deck: 'news', title: '변전소 정전으로 운행 중단', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'sp-news-11', deck: 'news', title: '우기 대비 선로 배수로 정비', text: '시설 1단계마다 25, 복합역사마다 100을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'sp-news-12', deck: 'news', title: '포르투갈어 박물관 새 전시 개막', text: '루스로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'luz' } },
  { id: 'sp-news-13', deck: 'news', title: 'MASP 특별전 개막', text: '트리아농-MASP로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'trianon' } },
  { id: 'sp-news-14', deck: 'news', title: '도시철도 확장 국고 지원', text: '150단위를 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'sp-news-15', deck: 'news', title: '중남미 지하철 협의회 의장국', text: '다른 운영사에 50씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'sp-news-16', deck: 'news', title: '열차 안 스피커 음악 과태료', text: '15단위를 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'sp-notice-1', deck: 'notice', title: '통합 교통카드 정산', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'sp-notice-2', deck: 'notice', title: '교통카드 운임 환급', text: '200단위를 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'sp-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'sp-notice-4', deck: 'notice', title: '역사 상업 임대권 매각', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'sp-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'sp-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'sp-notice-7', deck: 'notice', title: '카니발 관광 수익 배분', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'sp-notice-8', deck: 'notice', title: '차량기지 태양광 전력 절감', text: '20단위를 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'sp-notice-9', deck: 'notice', title: '1974년 9월 14일 지하철 개통 기념일', text: '다른 운영사들에게서 10씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'sp-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'sp-notice-11', deck: 'notice', title: '센트루 역사지구 외관 복원 분담금', text: '100단위를 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'sp-notice-12', deck: 'notice', title: '모노레일 기관사 교육', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'sp-notice-13', deck: 'notice', title: '심야 운행 자문료', text: '25단위를 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'sp-notice-14', deck: 'notice', title: '여름 폭우 대비 역사 방수 공사', text: '시설 1단계마다 40, 복합역사마다 115를 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'sp-notice-15', deck: 'notice', title: '역사 건축 디자인상 2위', text: '10단위를 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'sp-notice-16', deck: 'notice', title: '교통 기금 반환', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = -23.585;
const CENTER_LNG = -46.655;
const SCALE_Z = 300;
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
 * Rio Pinheiros centreline, simplified (Douglas–Peucker, ~0.0006°) from OpenStreetMap (ODbL),
 * flowing north from its source at the Jurubatuba / Guarapiranga confluence by Santo Amaro, past
 * Morumbi, Berrini and Pinheiros. Linha 9 runs on its bank and crosses it twice.
 */
const PINHEIROS_GEO: [number, number][] = [
  [-23.6771, -46.7032],
  [-23.6651, -46.7103],
  [-23.6596, -46.7155],
  [-23.6566, -46.7198],
  [-23.6492, -46.7257],
  [-23.6452, -46.7264],
  [-23.6424, -46.7257],
  [-23.6266, -46.712],
  [-23.6228, -46.704],
  [-23.6206, -46.7016],
  [-23.6065, -46.6981],
  [-23.5866, -46.6915],
  [-23.5768, -46.6966],
  [-23.5709, -46.702],
  [-23.5634, -46.7049],
  [-23.5611, -46.7067],
  [-23.5494, -46.7301],
  [-23.5454, -46.7349],
];

/**
 * Rio Tamanduateí centreline (OpenStreetMap, ODbL), the canalised river flowing north past
 * Tamanduateí, Ipiranga and Juventus-Mooca along Linha 10, then by Pedro II and the old centre.
 */
const TAMANDUATEI_GEO: [number, number][] = [
  [-23.6099, -46.5611],
  [-23.601, -46.575],
  [-23.5991, -46.5799],
  [-23.5879, -46.59],
  [-23.5881, -46.5952],
  [-23.5864, -46.5983],
  [-23.5842, -46.5996],
  [-23.5795, -46.5996],
  [-23.5736, -46.6038],
  [-23.5708, -46.6045],
  [-23.5682, -46.6088],
  [-23.5595, -46.6141],
  [-23.556, -46.6228],
  [-23.5532, -46.6256],
  [-23.5449, -46.6291],
  [-23.5336, -46.6252],
  [-23.5281, -46.6278],
];

const RIVERS: { id: string; name: string; points: [number, number][]; width: number }[] = [
  { id: 'pinheiros', name: '피녜이루스 강', points: PINHEIROS_GEO.map(([lat, lng]) => projectGeo(lat, lng)), width: 0.7 },
  { id: 'tamanduatei', name: '타만두아테이 강', points: TAMANDUATEI_GEO.map(([lat, lng]) => projectGeo(lat, lng)), width: 0.45 },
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

/** Moves a point off every river ribbon to `factor` × the ribbon width from its centreline */
function pushOffRivers(x: number, z: number, factor: number): [number, number] {
  let px = x;
  let pz = z;
  for (let pass = 0; pass < 4; pass++) {
    let moved = false;
    for (const river of RIVERS) {
      const clearance = river.width * factor;
      let bestDist = Infinity;
      let bestCx = px;
      let bestCz = pz;
      for (let i = 0; i < river.points.length - 1; i++) {
        const [ax, az] = river.points[i];
        const [bx, bz] = river.points[i + 1];
        const res = pointToSegmentDist(px, pz, ax, az, bx, bz);
        if (res.dist < bestDist) {
          bestDist = res.dist;
          bestCx = res.cx;
          bestCz = res.cz;
        }
      }
      if (bestDist < clearance) {
        const vx = px - bestCx;
        const vz = pz - bestCz;
        const len = Math.hypot(vx, vz);
        const nx = len > 1e-4 ? vx / len : 1;
        const nz = len > 1e-4 ? vz / len : 0;
        const push = clearance - bestDist + 0.15;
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
 * Render-only readability nudges (dots ≤ 1.0, cells ≤ 0.5 world units). The relaxed layout passes
 * every spacing and track-clearance check as is, so the table is empty.
 */
export const SAOPAULO_READABILITY_NUDGES: Record<string, [number, number]> = {};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(SAOPAULO_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) continue;
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildSaoPauloStations(): Record<string, StationSpec> {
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
      i18n: SAOPAULO_STATION_I18N[id],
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
        if (!dot) throw new Error(`São Paulo dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        const [dx, dz] = pushOffRivers(st0.x + (st1.x - st0.x) * t, st0.z + (st1.z - st0.z) * t, 0.68);
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: SAOPAULO_STATION_I18N[stId],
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

export const SAOPAULO_MAP: CityMapSpec = {
  id: 'saopaulo',
  name: '상파울루',
  subtitle: '4·9·5·1호선 순환 링 + 2·3·10·17호선 · 41개 역',
  currencyUnit: '억',
  // 1 core unit = R$ 300,000 (about the dollar value of the other maps' units)
  currency: { code: 'BRL', symbol: 'R$', unitValue: 300_000 },
  nativeLocale: 'pt',
  i18n: SAOPAULO_MAP_I18N,
  operatorNames: SAOPAULO_OPERATOR_NAMES,
  geoCenter: { lat: -23.5505, lng: -46.6333 },
  bgm: {
    theme: 'saopaulo',
    acts: { A: 'saopauloA', B: 'saopauloB', C: 'saopauloC' },
    actStyles: SAOPAULO_BGM_ACT_STYLES,
  },
  loopLineId: 'RING',
  lines: LINES_RAW.map((l) => ({
    ...l,
    i18n: SAOPAULO_LINE_I18N[l.id],
    segments: l.segments?.map((s) => ({ ...s, i18n: SAOPAULO_SEGMENT_I18N[s.id] })),
  })),
  stations: buildSaoPauloStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: SAOPAULO_ZONE_I18N[z.id] })),
  // From the HQ scan of all 23 ring streets and three six-station sets: one or two per ring line
  hqCandidates: ['oscar_freire', 'vila_olimpia', 'borba_gato', 'moema', 'paraiso', 'liberdade'],
  waterways: RIVERS.map((r) => ({
    id: r.id,
    name: r.name,
    i18n: SAOPAULO_WATER_I18N[r.id],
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
  // Placeholder: MM Main sets the first UTC day after the v0.14.0 push
  dailySince: '2026-12-03',
  cards: CARDS.map((c) => ({ ...c, i18n: SAOPAULO_CARD_I18N[c.id] })),
};
