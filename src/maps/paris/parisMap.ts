import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  PARIS_BGM_ACT_STYLES,
  PARIS_CARD_I18N,
  PARIS_LINE_I18N,
  PARIS_MAP_I18N,
  PARIS_OPERATOR_NAMES,
  PARIS_SEGMENT_I18N,
  PARIS_STATION_I18N,
  PARIS_WATER_I18N,
  PARIS_ZONE_I18N,
} from './parisI18n';

/**
 * Paris — a ring stitched from two real Métro lines that meet only at Charles de Gaulle–Étoile and
 * Nation: Line 2 (Étoile → Nation along the northern boulevards; the Victor Hugo – Porte Dauphine
 * stub beyond Étoile is a dead end and is left off) and Line 6 (Nation → Étoile along the southern
 * boulevards, crossing the Seine at Bercy and at Bir-Hakeim). 49 ring stops, one loop for the
 * engine, drawn per segment in each line's colour (`segments`).
 *
 * Crossing lines, each ending on the ring or at an interchange: Line 1 (Étoile → Nation), Line 3
 * (Villiers → Père Lachaise), Line 4 (Barbès → Montparnasse; its Vavin – Raspail – Denfert stretch
 * runs beside Line 6 and is cut), Line 5 (Stalingrad → Place d'Italie), Line 10 (La Motte-Picquet →
 * Gare d'Austerlitz, its real terminus) and Line 14 (Saint-Lazare → Bercy). The closed ghost
 * stations Arsenal (Line 5) and Croix-Rouge (Line 10) are not stops.
 *
 * The board is built from the Métro network and our own deeds and cards. The French edition of the
 * original board game uses Paris streets and four main-line stations as its railways; none of its
 * colour groups is reproduced here, and its four railway stations (Montparnasse, Lyon, Nord,
 * Saint-Lazare) are ordinary streets — the hubs are Châtelet, Gare de l'Est, Gare d'Austerlitz and
 * Charles de Gaulle–Étoile.
 *
 * Coordinates: Wikidata (CC0), checked 2026-12-01 (no renames since Europe – Simone Veil, 2018; the
 * 2022–2024 extensions of Lines 4, 11 and 14 are all outside the ring). Seine riverbank and islands
 * simplified from OpenStreetMap (ODbL).
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Ring — Line 2
  etoile: { name: '에투알', fullName: '샤를 드골–에투알', lat: 48.874408, lng: 2.295763 },
  courcelles: { name: '쿠르셀', fullName: '쿠르셀', lat: 48.879167, lng: 2.304167 },
  villiers: { name: '빌리에', fullName: '빌리에', lat: 48.88111, lng: 2.31472 },
  place_de_clichy: { name: '플라스 드 클리시', fullName: '플라스 드 클리시', lat: 48.883889, lng: 2.3275 },
  pigalle: { name: '피갈', fullName: '피갈', lat: 48.882222, lng: 2.3375 },
  anvers: { name: '앙베르', fullName: '앙베르(사크레쾨르)', lat: 48.88278, lng: 2.34472 },
  barbes: { name: '바르베스', fullName: '바르베스–로슈슈아르', lat: 48.883621, lng: 2.349737 },
  stalingrad: { name: '스탈린그라드', fullName: '스탈린그라드', lat: 48.884295, lng: 2.365967 },
  colonel_fabien: { name: '콜로넬 파비앵', fullName: '콜로넬 파비앵', lat: 48.87795, lng: 2.370265 },
  belleville: { name: '벨빌', fullName: '벨빌', lat: 48.87222, lng: 2.37778 },
  menilmontant: { name: '메닐몽탕', fullName: '메닐몽탕', lat: 48.866211, lng: 2.383626 },
  pere_lachaise: { name: '페르 라셰즈', fullName: '페르 라셰즈', lat: 48.86306, lng: 2.3875 },
  alexandre_dumas: { name: '알렉상드르 뒤마', fullName: '알렉상드르 뒤마', lat: 48.85583, lng: 2.39472 },
  nation: { name: '나시옹', fullName: '나시옹', lat: 48.84827, lng: 2.39583 },
  // Ring — Line 6
  daumesnil: { name: '도메닐', fullName: '도메닐', lat: 48.83961, lng: 2.3958 },
  bercy: { name: '베르시', fullName: '베르시', lat: 48.83972, lng: 2.38028 },
  quai_de_la_gare: { name: '케 드 라 가르', fullName: '케 드 라 가르', lat: 48.83694, lng: 2.37306 },
  place_d_italie: { name: '플라스 디탈리', fullName: '플라스 디탈리', lat: 48.83139, lng: 2.35556 },
  corvisart: { name: '코르비자르', fullName: '코르비자르', lat: 48.829866, lng: 2.350505 },
  denfert_rochereau: { name: '당페르로슈로', fullName: '당페르로슈로', lat: 48.833592, lng: 2.331893 },
  montparnasse: { name: '몽파르나스', fullName: '몽파르나스–비앵브뉘', lat: 48.843043, lng: 2.322635 },
  pasteur: { name: '파스퇴르', fullName: '파스퇴르', lat: 48.842778, lng: 2.312778 },
  la_motte_picquet: { name: '라 모트피케', fullName: '라 모트피케–그르넬', lat: 48.84898, lng: 2.2982 },
  bir_hakeim: { name: '비르아켐', fullName: '비르아켐(에펠탑)', lat: 48.85388, lng: 2.28939 },
  trocadero: { name: '트로카데로', fullName: '트로카데로', lat: 48.863301, lng: 2.287061 },
  // Line 1
  champs_elysees_clemenceau: { name: '샹젤리제', fullName: '샹젤리제–클레망소', lat: 48.86741, lng: 2.31396 },
  concorde: { name: '콩코르드', fullName: '콩코르드', lat: 48.866183, lng: 2.3233 },
  palais_royal: { name: '루브르', fullName: '팔레 루아얄–루브르 박물관', lat: 48.86285, lng: 2.33582 },
  chatelet: { name: '샤틀레', fullName: '샤틀레(샤틀레–레알)', lat: 48.85852, lng: 2.34712 },
  hotel_de_ville: { name: '오텔 드 빌', fullName: '오텔 드 빌(파리 시청)', lat: 48.85759, lng: 2.35159 },
  bastille: { name: '바스티유', fullName: '바스티유', lat: 48.85284, lng: 2.36918 },
  gare_de_lyon: { name: '리옹역', fullName: '리옹역', lat: 48.844705, lng: 2.374066 },
  // Line 3
  saint_lazare: { name: '생라자르', fullName: '생라자르', lat: 48.875556, lng: 2.326111 },
  opera: { name: '오페라', fullName: '오페라', lat: 48.87083, lng: 2.33222 },
  reaumur_sebastopol: { name: '레오뮈르', fullName: '레오뮈르–세바스토폴', lat: 48.86631, lng: 2.35204 },
  republique: { name: '레퓌블리크', fullName: '레퓌블리크', lat: 48.8675, lng: 2.36333 },
  // Line 4
  gare_du_nord: { name: '북역', fullName: '파리 북역', lat: 48.87997, lng: 2.3547 },
  gare_de_l_est: { name: '동역', fullName: '파리 동역', lat: 48.87606, lng: 2.35792 },
  cite: { name: '시테', fullName: '시테(노트르담 대성당)', lat: 48.85529, lng: 2.34755 },
  saint_michel: { name: '생미셸', fullName: '생미셸', lat: 48.85329, lng: 2.34347 },
  odeon: { name: '오데옹', fullName: '오데옹', lat: 48.85225, lng: 2.33856 },
  saint_germain_des_pres: { name: '생제르맹데프레', fullName: '생제르맹데프레', lat: 48.85361, lng: 2.33372 },
  // Line 5
  oberkampf: { name: '오베르캉프', fullName: '오베르캉프', lat: 48.86444, lng: 2.36889 },
  gare_d_austerlitz: { name: '오스테를리츠역', fullName: '오스테를리츠역', lat: 48.8425, lng: 2.36472 },
  // Line 10
  sevres_babylone: { name: '세브르–바빌론', fullName: '세브르–바빌론', lat: 48.851389, lng: 2.326667 },
  // Line 14
  madeleine: { name: '마들렌', fullName: '마들렌', lat: 48.869722, lng: 2.324444 },
};

const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  // Ring — Line 2
  ternes: { name: '테른', lat: 48.877778, lng: 2.298611 },
  monceau: { name: '몽소', lat: 48.88, lng: 2.308333 },
  rome: { name: '롬', lat: 48.8825, lng: 2.32194 },
  blanche: { name: '블랑슈', lat: 48.88361, lng: 2.33361 },
  la_chapelle: { name: '라 샤펠', lat: 48.88444, lng: 2.36 },
  jaures: { name: '조레스', lat: 48.88278, lng: 2.37083 },
  couronnes: { name: '쿠론', lat: 48.869274, lng: 2.380155 },
  philippe_auguste: { name: '필리프 오귀스트', lat: 48.858265, lng: 2.390277 },
  avron: { name: '아브롱', lat: 48.85148, lng: 2.39818 },
  // Ring — Line 6
  picpus: { name: '픽퓌스', lat: 48.84508, lng: 2.4011 },
  bel_air: { name: '벨에르', lat: 48.84135, lng: 2.40093 },
  dugommier: { name: '뒤고미에', lat: 48.83905, lng: 2.389964 },
  chevaleret: { name: '슈발르레', lat: 48.83495, lng: 2.36806 },
  nationale: { name: '나시오날', lat: 48.83306, lng: 2.3625 },
  glaciere: { name: '글라시에르', lat: 48.83113, lng: 2.34348 },
  saint_jacques: { name: '생자크', lat: 48.83278, lng: 2.33694 },
  raspail: { name: '라스파유', lat: 48.838964, lng: 2.330583 },
  edgar_quinet: { name: '에드가 키네', lat: 48.84028, lng: 2.32667 },
  sevres_lecourbe: { name: '세브르–르쿠르브', lat: 48.84556, lng: 2.30944 },
  cambronne: { name: '캉브론', lat: 48.84751, lng: 2.30295 },
  dupleix: { name: '뒤플렉스', lat: 48.850392, lng: 2.293611 },
  passy: { name: '파시', lat: 48.857445, lng: 2.285779 },
  boissiere: { name: '부아시에르', lat: 48.866944, lng: 2.29 },
  kleber: { name: '클레베르', lat: 48.87083, lng: 2.29306 },
  // Line 1
  george_v: { name: '조르주 생크', lat: 48.87198, lng: 2.30046 },
  franklin_roosevelt: { name: '프랭클린 D. 루스벨트', lat: 48.86931, lng: 2.30831 },
  tuileries: { name: '튈르리', lat: 48.8645, lng: 2.33031 },
  louvre_rivoli: { name: '루브르–리볼리', lat: 48.86054, lng: 2.341 },
  saint_paul: { name: '생폴', lat: 48.85514, lng: 2.36065 },
  reuilly_diderot: { name: '뢰이–디드로', lat: 48.84724, lng: 2.38612 },
  // Line 3
  europe: { name: '외로프–시몬 베유', lat: 48.87889, lng: 2.3225 },
  havre_caumartin: { name: '아브르–코마르탱', lat: 48.87368, lng: 2.32732 },
  quatre_septembre: { name: '카트르 셉탕브르', lat: 48.86972, lng: 2.33667 },
  bourse: { name: '부르스', lat: 48.86885, lng: 2.34137 },
  sentier: { name: '상티에', lat: 48.86757, lng: 2.34639 },
  arts_et_metiers: { name: '아르 에 메티에', lat: 48.86528, lng: 2.35694 },
  temple: { name: '탕플', lat: 48.86649, lng: 2.36059 },
  parmentier: { name: '파르망티에', lat: 48.86528, lng: 2.37444 },
  rue_saint_maur: { name: '뤼 생모르', lat: 48.86433, lng: 2.37948 },
  // Line 4
  chateau_d_eau: { name: '샤토 도', lat: 48.87259, lng: 2.35547 },
  strasbourg_saint_denis: { name: '스트라스부르–생드니', lat: 48.8692, lng: 2.3541 },
  etienne_marcel: { name: '에티엔 마르셀', lat: 48.86349, lng: 2.34867 },
  les_halles: { name: '레알', lat: 48.86219, lng: 2.34584 },
  saint_sulpice: { name: '생쉴피스', lat: 48.8508, lng: 2.33087 },
  saint_placide: { name: '생플라시드', lat: 48.84681, lng: 2.32696 },
  // Line 5
  jacques_bonsergent: { name: '자크 봉세르장', lat: 48.87111, lng: 2.36056 },
  richard_lenoir: { name: '리샤르 르누아르', lat: 48.85972, lng: 2.37194 },
  breguet_sabin: { name: '브레게–사뱅', lat: 48.85675, lng: 2.37054 },
  quai_de_la_rapee: { name: '케 드 라 라페', lat: 48.84639, lng: 2.36556 },
  saint_marcel: { name: '생마르셀', lat: 48.83778, lng: 2.36028 },
  campo_formio: { name: '캄포포르미오', lat: 48.835, lng: 2.35806 },
  // Line 10
  segur: { name: '세귀르', lat: 48.84701, lng: 2.30749 },
  duroc: { name: '뒤로크', lat: 48.84694, lng: 2.31639 },
  vaneau: { name: '바노', lat: 48.84889, lng: 2.32139 },
  mabillon: { name: '마비용', lat: 48.85278, lng: 2.33528 },
  cluny_la_sorbonne: { name: '클뤼니–라 소르본', lat: 48.85105, lng: 2.34427 },
  maubert_mutualite: { name: '모베르–뮈튀알리테', lat: 48.85019, lng: 2.34811 },
  cardinal_lemoine: { name: '카르디날 르무안', lat: 48.84662, lng: 2.35165 },
  jussieu: { name: '쥐시외', lat: 48.84605, lng: 2.35574 },
  // Line 14
  pyramides: { name: '피라미드', lat: 48.865833, lng: 2.334722 },
};

const RING_STATIONS = [
  // Line 2
  'etoile', 'ternes', 'courcelles', 'monceau', 'villiers', 'rome', 'place_de_clichy', 'blanche', 'pigalle',
  'anvers', 'barbes', 'la_chapelle', 'stalingrad', 'jaures', 'colonel_fabien', 'belleville', 'couronnes',
  'menilmontant', 'pere_lachaise', 'philippe_auguste', 'alexandre_dumas', 'avron', 'nation',
  // Line 6
  'picpus', 'bel_air', 'daumesnil', 'dugommier', 'bercy', 'quai_de_la_gare', 'chevaleret', 'nationale',
  'place_d_italie', 'corvisart', 'glaciere', 'saint_jacques', 'denfert_rochereau', 'raspail', 'edgar_quinet',
  'montparnasse', 'pasteur', 'sevres_lecourbe', 'cambronne', 'la_motte_picquet', 'dupleix', 'bir_hakeim',
  'passy', 'trocadero', 'boissiere', 'kleber',
];

// RATP line colours; the dark ones are lightened for the dark board (official value in the comment)
const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'RING',
    name: '순환 링(2·6호선)',
    color: '#3D78DC',
    isLoop: true,
    stations: RING_STATIONS,
    segments: [
      // Line 2's official #003CA6 is lightened for the dark board
      { id: 'seg2', from: 'etoile', name: '2호선', color: '#3D78DC' },
      { id: 'seg6', from: 'nation', name: '6호선', color: '#6ECA97' },
    ],
  },
  {
    id: 'M1',
    name: '1호선',
    color: '#FFCD00',
    isLoop: false,
    stations: [
      'etoile', 'george_v', 'franklin_roosevelt', 'champs_elysees_clemenceau', 'concorde', 'tuileries',
      'palais_royal', 'louvre_rivoli', 'chatelet', 'hotel_de_ville', 'saint_paul', 'bastille', 'gare_de_lyon',
      'reuilly_diderot', 'nation',
    ],
  },
  {
    id: 'M3',
    name: '3호선',
    // Official #837902 lightened for the dark board
    color: '#A89A1E',
    isLoop: false,
    stations: [
      'villiers', 'europe', 'saint_lazare', 'havre_caumartin', 'opera', 'quatre_septembre', 'bourse', 'sentier',
      'reaumur_sebastopol', 'arts_et_metiers', 'temple', 'republique', 'parmentier', 'rue_saint_maur',
      'pere_lachaise',
    ],
  },
  {
    id: 'M4',
    name: '4호선',
    color: '#CF009E',
    isLoop: false,
    stations: [
      'barbes', 'gare_du_nord', 'gare_de_l_est', 'chateau_d_eau', 'strasbourg_saint_denis', 'reaumur_sebastopol',
      'etienne_marcel', 'les_halles', 'chatelet', 'cite', 'saint_michel', 'odeon', 'saint_germain_des_pres',
      'saint_sulpice', 'saint_placide', 'montparnasse',
    ],
  },
  {
    id: 'M5',
    name: '5호선',
    color: '#FF7E2E',
    isLoop: false,
    stations: [
      'stalingrad', 'gare_du_nord', 'gare_de_l_est', 'jacques_bonsergent', 'republique', 'oberkampf',
      'richard_lenoir', 'breguet_sabin', 'bastille', 'quai_de_la_rapee', 'gare_d_austerlitz', 'saint_marcel',
      'campo_formio', 'place_d_italie',
    ],
  },
  {
    id: 'M10',
    name: '10호선',
    color: '#C9910D',
    isLoop: false,
    stations: [
      'la_motte_picquet', 'segur', 'duroc', 'vaneau', 'sevres_babylone', 'mabillon', 'odeon',
      'cluny_la_sorbonne', 'maubert_mutualite', 'cardinal_lemoine', 'jussieu', 'gare_d_austerlitz',
    ],
  },
  {
    id: 'M14',
    name: '14호선',
    // Official #62259D lightened for the dark board
    color: '#8E52CC',
    isLoop: false,
    stations: ['saint_lazare', 'madeleine', 'pyramides', 'chatelet', 'gare_de_lyon', 'bercy'],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '플라스 디탈리·리브 고슈', color: '#8B5A2B', stations: ['quai_de_la_gare', 'place_d_italie', 'corvisart'] },
  { id: 'B', name: '메닐몽탕·샤론', color: '#5BA4CF', stations: ['menilmontant', 'pere_lachaise', 'alexandre_dumas'] },
  { id: 'C', name: '벨빌·생마르탱 운하', color: '#E06D94', stations: ['stalingrad', 'colonel_fabien', 'belleville'] },
  { id: 'D', name: '나시옹·베르시', color: '#F08C2E', stations: ['nation', 'daumesnil', 'bercy'] },
  { id: 'E', name: '몽마르트르', color: '#D94343', stations: ['pigalle', 'anvers', 'barbes'] },
  { id: 'F', name: '북역·레퓌블리크', color: '#E8C53A', stations: ['gare_du_nord', 'republique', 'oberkampf'] },
  { id: 'G', name: '몽파르나스·당페르', color: '#3FA36C', stations: ['denfert_rochereau', 'montparnasse', 'pasteur'] },
  { id: 'H', name: '바티뇰·몽소', color: '#8E5AD1', stations: ['courcelles', 'villiers', 'place_de_clichy'] },
  { id: 'I', name: '마레·바스티유', color: '#2F8F9D', stations: ['hotel_de_ville', 'bastille', 'gare_de_lyon'] },
  { id: 'J', name: '샹젤리제·콩코르드', color: '#4A7BD0', stations: ['champs_elysees_clemenceau', 'concorde', 'madeleine'] },
  { id: 'K', name: '그르넬·트로카데로', color: '#C2577A', stations: ['la_motte_picquet', 'bir_hakeim', 'trocadero'] },
  { id: 'L', name: '오페라·그랑 불바르', color: '#3949AB', stations: ['saint_lazare', 'opera', 'reaumur_sebastopol'] },
  {
    id: 'M',
    name: '라탱 지구·생제르맹',
    color: '#1E2A78',
    stations: ['saint_michel', 'odeon', 'saint_germain_des_pres', 'sevres_babylone'],
  },
];

// Mexico City's thirteen-zone ladder (Madrid's plus one step) with the top zone of four stations
// (its first three keep Mexico City's top prices, the fourth sits just above them). Levels 2–3
// stay at 80% of Madrid's, as on Mexico City; levels 4–5 are back at 100%. Only the monopoly-rule
// presets build past level 3 (free building stops at 2 for medium AI and 3 for strong), and at
// 80% there the weak → medium step in Takeover averaged 3.4 pp over four seeds (5.6 pp at 100%),
// while raising levels 2–3 as well pushed Hyper bankruptcy to 8% and flattened its beginner →
// weak step (docs/qa).
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  quai_de_la_gare: { kind: 'street', groupId: 'A', price: 60, rent: [2, 8, 22, 64, 145, 205], houseCost: 50 },
  place_d_italie: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 26, 76, 160, 225], houseCost: 50 },
  corvisart: { kind: 'street', groupId: 'A', price: 70, rent: [3, 12, 30, 88, 185, 260], houseCost: 50 },
  // Zone B
  menilmontant: { kind: 'street', groupId: 'B', price: 85, rent: [4, 15, 34, 104, 200, 280], houseCost: 50 },
  pere_lachaise: { kind: 'street', groupId: 'B', price: 90, rent: [4, 16, 37, 112, 215, 295], houseCost: 50 },
  alexandre_dumas: { kind: 'street', groupId: 'B', price: 100, rent: [5, 18, 42, 124, 230, 315], houseCost: 50 },
  // Zone C
  stalingrad: { kind: 'street', groupId: 'C', price: 110, rent: [6, 24, 54, 164, 305, 415], houseCost: 50 },
  colonel_fabien: { kind: 'street', groupId: 'C', price: 120, rent: [7, 28, 61, 180, 335, 440], houseCost: 50 },
  belleville: { kind: 'street', groupId: 'C', price: 130, rent: [8, 32, 77, 228, 405, 505], houseCost: 50 },
  // Zone D
  nation: { kind: 'street', groupId: 'D', price: 130, rent: [10, 48, 115, 344, 605, 735], houseCost: 100 },
  daumesnil: { kind: 'street', groupId: 'D', price: 140, rent: [11, 52, 125, 372, 645, 780], houseCost: 100 },
  bercy: { kind: 'street', groupId: 'D', price: 140, rent: [11, 52, 125, 372, 645, 780], houseCost: 100 },
  // Zone E
  pigalle: { kind: 'street', groupId: 'E', price: 150, rent: [12, 54, 124, 364, 630, 775], houseCost: 100 },
  anvers: { kind: 'street', groupId: 'E', price: 160, rent: [13, 58, 138, 384, 670, 860], houseCost: 100 },
  barbes: { kind: 'street', groupId: 'E', price: 170, rent: [14, 64, 147, 404, 700, 890], houseCost: 100 },
  // Zone F
  gare_du_nord: { kind: 'street', groupId: 'F', price: 180, rent: [16, 72, 166, 456, 780, 985], houseCost: 100 },
  republique: { kind: 'street', groupId: 'F', price: 180, rent: [16, 72, 166, 456, 780, 985], houseCost: 100 },
  oberkampf: { kind: 'street', groupId: 'F', price: 190, rent: [18, 80, 172, 472, 795, 1005], houseCost: 100 },
  // Zone G
  denfert_rochereau: { kind: 'street', groupId: 'G', price: 200, rent: [20, 96, 212, 576, 960, 1200], houseCost: 150 },
  montparnasse: { kind: 'street', groupId: 'G', price: 210, rent: [22, 104, 228, 616, 1025, 1280], houseCost: 150 },
  pasteur: { kind: 'street', groupId: 'G', price: 220, rent: [24, 112, 244, 664, 1080, 1320], houseCost: 150 },
  // Zone H
  courcelles: { kind: 'street', groupId: 'H', price: 220, rent: [22, 104, 232, 628, 1040, 1290], houseCost: 150 },
  villiers: { kind: 'street', groupId: 'H', price: 230, rent: [24, 112, 248, 676, 1095, 1330], houseCost: 150 },
  place_de_clichy: { kind: 'street', groupId: 'H', price: 240, rent: [26, 120, 268, 724, 1135, 1360], houseCost: 150 },
  // Zone I
  hotel_de_ville: { kind: 'street', groupId: 'I', price: 250, rent: [28, 136, 316, 788, 1210, 1430], houseCost: 150 },
  bastille: { kind: 'street', groupId: 'I', price: 260, rent: [30, 140, 336, 820, 1250, 1470], houseCost: 150 },
  gare_de_lyon: { kind: 'street', groupId: 'I', price: 260, rent: [30, 140, 340, 828, 1260, 1485], houseCost: 150 },
  // Zone J
  champs_elysees_clemenceau: { kind: 'street', groupId: 'J', price: 280, rent: [32, 152, 358, 864, 1320, 1560], houseCost: 200 },
  concorde: { kind: 'street', groupId: 'J', price: 290, rent: [34, 160, 378, 896, 1360, 1600], houseCost: 200 },
  madeleine: { kind: 'street', groupId: 'J', price: 300, rent: [36, 168, 400, 920, 1405, 1630], houseCost: 200 },
  // Zone K
  la_motte_picquet: { kind: 'street', groupId: 'K', price: 310, rent: [38, 182, 436, 980, 1475, 1725], houseCost: 200 },
  bir_hakeim: { kind: 'street', groupId: 'K', price: 320, rent: [40, 190, 452, 1012, 1520, 1775], houseCost: 200 },
  trocadero: { kind: 'street', groupId: 'K', price: 330, rent: [42, 200, 472, 1048, 1570, 1825], houseCost: 200 },
  // Zone L
  saint_lazare: { kind: 'street', groupId: 'L', price: 340, rent: [44, 210, 488, 1080, 1610, 1870], houseCost: 200 },
  opera: { kind: 'street', groupId: 'L', price: 350, rent: [46, 216, 504, 1108, 1650, 1915], houseCost: 200 },
  reaumur_sebastopol: { kind: 'street', groupId: 'L', price: 360, rent: [48, 222, 520, 1136, 1690, 1960], houseCost: 200 },
  // Zone M (four stations)
  saint_michel: { kind: 'street', groupId: 'M', price: 370, rent: [52, 236, 552, 1252, 1875, 2190], houseCost: 200 },
  odeon: { kind: 'street', groupId: 'M', price: 380, rent: [56, 244, 576, 1320, 1990, 2330], houseCost: 200 },
  sevres_babylone: { kind: 'street', groupId: 'M', price: 380, rent: [56, 244, 576, 1320, 1990, 2330], houseCost: 200 },
  saint_germain_des_pres: { kind: 'street', groupId: 'M', price: 400, rent: [64, 256, 612, 1432, 2175, 2560], houseCost: 200 },

  // 4 Major Transfer Hubs
  chatelet: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // Châtelet–Les Halles, the RER hub
  gare_de_l_est: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // trains to the east
  gare_d_austerlitz: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // trains to the south-west
  etoile: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] }, // RER A, ring joint of Lines 2 and 6

  // 2 Landmarks
  palais_royal: { kind: 'landmark', price: 150, rent: [4, 10] }, // Musée du Louvre
  cite: { kind: 'landmark', price: 150, rent: [4, 10] }, // Notre-Dame de Paris
};

const CARDS: CardSpec[] = [
  { id: 'par-news-1', deck: 'news', title: '뉘 블랑슈 밤샘 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'par-news-2', deck: 'news', title: '노트르담 대성당 종소리 축제', text: '시테로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'cite' } },
  { id: 'par-news-3', deck: 'news', title: '루브르 박물관 야간 개장', text: '루브르로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'palais_royal' } },
  { id: 'par-news-4', deck: 'news', title: '센강 범람 경보', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'par-news-5', deck: 'news', title: '철도 파업으로 환승 인파 몰림', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'par-news-6', deck: 'news', title: '하지의 음악 축제', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'par-news-7', deck: 'news', title: '패션 위크 광고 계약', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'par-news-8', deck: 'news', title: '승강장 안전 캠페인 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'par-news-9', deck: 'news', title: '혁명기념일 퍼레이드로 우회', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'par-news-10', deck: 'news', title: '신호 장애로 운행 중단', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'par-news-11', deck: 'news', title: '오스만 시대 역사 보수 공사', text: '시설 1단계마다 25, 복합역사마다 100을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'par-news-12', deck: 'news', title: '동역발 야간열차 운행 재개', text: '동역으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'gare_de_l_est' } },
  { id: 'par-news-13', deck: 'news', title: '바스티유 광장 혁명기념일 무도회', text: '바스티유로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'bastille' } },
  { id: 'par-news-14', deck: 'news', title: '올림픽 유산 기금 지원', text: '150단위를 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'par-news-15', deck: 'news', title: '수도권 교통 협의회 의장 선출', text: '다른 운영사에 50씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'par-news-16', deck: 'news', title: '무임승차 과태료', text: '15단위를 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'par-notice-1', deck: 'notice', title: '통합 교통카드 정산', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'par-notice-2', deck: 'notice', title: '교통카드 운임 환급', text: '200단위를 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'par-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'par-notice-4', deck: 'notice', title: '역사 상업 임대권 매각', text: '50단위를 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'par-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'par-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'par-notice-7', deck: 'notice', title: '관광 성수기 수익 배분', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'par-notice-8', deck: 'notice', title: '에너지 절감 환급', text: '20단위를 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'par-notice-9', deck: 'notice', title: '1900년 첫 메트로 개통 기념일', text: '다른 운영사들에게서 10씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'par-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'par-notice-11', deck: 'notice', title: '아르누보 역 입구 복원 공사', text: '100단위를 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'par-notice-12', deck: 'notice', title: '기관사 양성 교육', text: '50단위를 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'par-notice-13', deck: 'notice', title: '심야 운행 자문료', text: '25단위를 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'par-notice-14', deck: 'notice', title: '고무바퀴 전동차 정비 명령', text: '시설 1단계마다 40, 복합역사마다 115를 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'par-notice-15', deck: 'notice', title: '흰 타일 역사 디자인 평가 2위', text: '10단위를 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'par-notice-16', deck: 'notice', title: '교통 기금 반환', text: '100단위를 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = 48.8585;
const CENTER_LNG = 2.3458;
const SCALE_Z = 600;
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
 * The Seine (lat, lng): outer rings of the OpenStreetMap (ODbL) riverbank multipolygons "La Seine"
 * (relations 2191006, west of the Pont d'Austerlitz, and 10837211, east of it), clipped to the board
 * and simplified with Douglas–Peucker (0.00012°). Their inner rings are the islands below.
 */
const SEINE_WEST_GEO: [number, number][] = [
  [48.84427, 2.272], [48.84905, 2.2766], [48.85737, 2.28798], [48.86013, 2.2912],
  [48.8615, 2.29321], [48.86159, 2.29311], [48.86211, 2.29377], [48.86276, 2.29523],
  [48.86336, 2.29744], [48.86405, 2.30121], [48.86411, 2.31157], [48.86436, 2.31869],
  [48.86023, 2.33144], [48.85927, 2.33603], [48.85824, 2.3425], [48.85576, 2.35094],
  [48.85429, 2.35416], [48.85196, 2.36051], [48.85153, 2.36089], [48.85058, 2.36093],
  [48.84944, 2.36133], [48.84877, 2.35938], [48.84912, 2.35885], [48.8511, 2.35286],
  [48.85183, 2.35006], [48.85313, 2.34707], [48.85396, 2.34423], [48.85479, 2.34251],
  [48.85624, 2.34081], [48.85767, 2.33807], [48.85948, 2.32991], [48.86077, 2.32662],
  [48.86319, 2.31813], [48.86291, 2.30039], [48.86271, 2.29886], [48.86165, 2.29579],
  [48.85901, 2.29178], [48.85739, 2.2898], [48.85575, 2.28901], [48.85501, 2.28845],
  [48.84591, 2.27564], [48.84205, 2.272],
];
const SEINE_EAST_GEO: [number, number][] = [
  [48.826, 2.3885], [48.82772, 2.38604], [48.82914, 2.38452], [48.83516, 2.37683],
  [48.83951, 2.37215], [48.84594, 2.36332], [48.84721, 2.36183], [48.84877, 2.35938],
  [48.84944, 2.36133], [48.84898, 2.36169], [48.84679, 2.36517], [48.84521, 2.36682],
  [48.84021, 2.37365], [48.83809, 2.37603], [48.83797, 2.37587], [48.826, 2.39099],
];
/** Islands: OpenStreetMap ways 55693529 (Île de la Cité), 55285318 (Île Saint-Louis), 164245439 (Île aux Cygnes) */
const ILE_DE_LA_CITE_GEO: [number, number][] = [
  [48.85161, 2.35263], [48.85212, 2.35242], [48.85325, 2.35222], [48.854, 2.35189],
  [48.85461, 2.3513], [48.85509, 2.35047], [48.85543, 2.34964], [48.85577, 2.34818],
  [48.85662, 2.34544], [48.8573, 2.34169], [48.85729, 2.34122], [48.85777, 2.3393],
  [48.85686, 2.34093], [48.85507, 2.34303], [48.85467, 2.34383], [48.8523, 2.34973],
];
const ILE_SAINT_LOUIS_GEO: [number, number][] = [
  [48.85377, 2.35303], [48.85368, 2.35296], [48.85267, 2.3532], [48.85223, 2.35354],
  [48.8521, 2.3535], [48.8516, 2.35391], [48.85123, 2.35526], [48.85126, 2.3554],
  [48.84998, 2.35917], [48.84946, 2.36038], [48.85027, 2.3601], [48.85108, 2.36021],
  [48.85151, 2.35981], [48.852, 2.35869], [48.85356, 2.354],
];
const ILE_AUX_CYGNES_GEO: [number, number][] = [
  [48.85581, 2.28766], [48.85048, 2.28007], [48.85016, 2.27963], [48.84997, 2.27953],
  [48.84994, 2.27979], [48.85057, 2.28077], [48.85564, 2.28787], [48.85579, 2.28796],
];

const toBoard = (geo: [number, number][]): [number, number][] => geo.map(([lat, lng]) => projectGeo(lat, lng));
const WATER_BODIES: { id: string; name: string; polygon: [number, number][] }[] = [
  { id: 'seine_west', name: '센강', polygon: toBoard(SEINE_WEST_GEO) },
  { id: 'seine_east', name: '센강', polygon: toBoard(SEINE_EAST_GEO) },
];
const ISLANDS: { id: string; name: string; polygon: [number, number][] }[] = [
  { id: 'ile_de_la_cite', name: '시테섬', polygon: toBoard(ILE_DE_LA_CITE_GEO) },
  { id: 'ile_saint_louis', name: '생루이섬', polygon: toBoard(ILE_SAINT_LOUIS_GEO) },
  { id: 'ile_aux_cygnes', name: '백조의 섬', polygon: toBoard(ILE_AUX_CYGNES_GEO) },
];

function pointInPolygon(x: number, z: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-12) + xi) inside = !inside;
  }
  return inside;
}

function nearestOnPolygons(x: number, z: number, polys: [number, number][][]): { dist: number; cx: number; cz: number } {
  let best = { dist: Infinity, cx: x, cz: z };
  for (const poly of polys) {
    for (let i = 0; i < poly.length; i++) {
      const [ax, az] = poly[i];
      const [bx, bz] = poly[(i + 1) % poly.length];
      const dx = bx - ax;
      const dz = bz - az;
      const lenSq = dx * dx + dz * dz || 1e-9;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / lenSq));
      const cx = ax + t * dx;
      const cz = az + t * dz;
      const dist = Math.hypot(x - cx, z - cz);
      if (dist < best.dist) best = { dist, cx, cz };
    }
  }
  return best;
}

const inSeine = (x: number, z: number) =>
  WATER_BODIES.some((wb) => pointInPolygon(x, z, wb.polygon)) &&
  !ISLANDS.some((isl) => pointInPolygon(x, z, isl.polygon));

/**
 * Keep a station on dry land: a station in the river (and not on an island) steps across the
 * nearest bank to `margin` inland; one on land closer than `margin` to a bank steps back from it.
 * Island stations (Cité) are left where they are.
 */
function keepOnLand(x: number, z: number, margin: number): [number, number] {
  if (ISLANDS.some((isl) => pointInPolygon(x, z, isl.polygon))) return [x, z];
  let px = x;
  let pz = z;
  for (let pass = 0; pass < 4; pass++) {
    const wet = inSeine(px, pz);
    const shore = nearestOnPolygons(px, pz, WATER_BODIES.map((wb) => wb.polygon));
    if (!wet && shore.dist >= margin) break;
    let nx = px - shore.cx;
    let nz = pz - shore.cz;
    const len = Math.hypot(nx, nz) || 1;
    nx /= len;
    nz /= len;
    if (wet) {
      nx = -nx;
      nz = -nz;
    }
    px = shore.cx + nx * margin;
    pz = shore.cz + nz * margin;
  }
  return [px, pz];
}

/**
 * Render-only readability nudges (dots ≤ 1.0, cells ≤ 0.5 world units), applied last. Pyramides,
 * halfway along Line 14's Madeleine – Châtelet hop, steps off Palais Royal; Quai de la Rapée steps
 * clear of Line 14's Châtelet – Gare de Lyon track.
 */
export const PARIS_READABILITY_NUDGES: Record<string, [number, number]> = {
  pyramides: [-0.1, -0.25],
  quai_de_la_rapee: [-0.09, 0.12],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(PARIS_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) continue;
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildParisStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    const [rx, rz] = keepOnLand(cellCoords[id][0], cellCoords[id][1], 0.4);
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: PARIS_STATION_I18N[id],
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
        if (!dot) throw new Error(`Paris dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        const [cx, cz] = keepOnLand(st0.x + (st1.x - st0.x) * t, st0.z + (st1.z - st0.z) * t, 0.35);
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: PARIS_STATION_I18N[stId],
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

export const PARIS_MAP: CityMapSpec = {
  id: 'paris',
  name: '파리',
  subtitle: '2·6호선 순환 링 + 6개 노선 · 46개 역',
  currencyUnit: '억',
  // 1 core unit = €60,000, as Madrid and Berlin
  currency: { code: 'EUR', symbol: '€', unitValue: 60_000 },
  nativeLocale: 'fr',
  i18n: PARIS_MAP_I18N,
  operatorNames: PARIS_OPERATOR_NAMES,
  geoCenter: { lat: 48.8566, lng: 2.3522 },
  bgm: {
    theme: 'paris',
    acts: { A: 'parisA', B: 'parisB', C: 'parisC' },
    actStyles: PARIS_BGM_ACT_STYLES,
  },
  loopLineId: 'RING',
  lines: LINES_RAW.map((l) => ({
    ...l,
    i18n: PARIS_LINE_I18N[l.id],
    segments: l.segments?.map((s) => ({ ...s, i18n: PARIS_SEGMENT_I18N[s.id] })),
  })),
  stations: buildParisStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: PARIS_ZONE_I18N[z.id] })),
  // HQ scan (all 24 ring streets, 80 games each, then six sets of six with --hqs on two seeds,
  // docs/qa): one HQ per stretch of the ring (Batignolles, La Villette, Ménilmontant, Butte-aux-
  // Cailles, Montparnasse, Grenelle). The south-west runs hot: Trocadéro (54% in Hyper), La
  // Motte-Picquet (47–52% among six) and Montparnasse (31–39%) are left out; Bir-Hakeim, the best
  // western candidate, still wins 33–42% (ISS-071)
  hqCandidates: ['villiers', 'stalingrad', 'menilmontant', 'corvisart', 'pasteur', 'bir_hakeim'],
  waterways: [],
  waterBodies: WATER_BODIES.map((wb) => ({ ...wb, i18n: PARIS_WATER_I18N.seine })),
  islands: ISLANDS,
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  // Placeholder: the release session sets the first UTC day after the push
  dailySince: '2099-01-01',
  cards: CARDS.map((c) => ({ ...c, i18n: PARIS_CARD_I18N[c.id] })),
};
