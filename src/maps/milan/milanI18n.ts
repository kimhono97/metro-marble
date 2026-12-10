import { BgmAct, CardSpec, CityOperatorNames, LocaleCode, LocalizedText } from '../../core/types';
import type { MilanLocaleText, MilanMoneyUnits, MilanStationName } from './milanLocaleTypes';
import { MILAN_MONEY } from './milanMoney';
import { MILAN_LOCALE_EXTRA } from './milanI18nExtra';

/**
 * Milan texts, one table per locale (ko, en and it here; the other locales in milanI18nExtra.ts).
 * Station names follow ATM's signs; street-pair tram stops keep both streets in the full name.
 */

// Latin-script station names shared by en and it (Italian is the city's own language)
const LATIN_STATIONS: Record<string, MilanStationName> = {
  repubblica: ['Repubblica', 'Piazza della Repubblica'],
  vittorio_veneto: 'Viale Vittorio Veneto',
  porta_venezia: 'Porta Venezia',
  viale_piave: 'Viale Piave',
  tricolore: ['Tricolore', 'Piazza del Tricolore'],
  premuda: 'Viale Premuda',
  cinque_giornate: ['Cinque Giornate', 'Piazza Cinque Giornate'],
  monte_nero_spartaco: 'Monte Nero – Spartaco',
  monte_nero: ['Monte Nero', 'Viale Monte Nero – Via Bergamo'],
  pier_lombardo: 'Monte Nero – Pier Lombardo',
  porta_romana: 'Porta Romana',
  sabotino: 'Viale Sabotino',
  ripamonti: ['Ripamonti', 'Via Ripamonti – Viale Sabotino'],
  bligny: 'Viale Bligny',
  bocconi: ['Bocconi', 'Via Bocconi'],
  porta_lodovica: 'Porta Lodovica',
  col_di_lana: 'Viale Col di Lana',
  ventiquattro_maggio: ['Piazza 24 Maggio', 'Piazza XXIV Maggio'],
  vigevano_gorizia: ['Viale Gorizia', 'Via Vigevano – Viale Gorizia'],
  vigevano_corsico: 'Vigevano – Corsico',
  porta_genova: ['Porta Genova', 'Porta Genova FS'],
  cantore: 'Piazzale Cantore',
  solari: 'Coni Zugna – Solari',
  coni_zugna: ['Coni Zugna', 'Viale Coni Zugna'],
  aquileia: 'Piazzale Aquileia',
  de_meis: ['San Michele del Carso', 'Viale San Michele del Carso – Piazza De Meis'],
  baracca: 'Piazzale Baracca',
  conciliazione: 'Conciliazione',
  ariosto: 'Via Ariosto',
  quinto_alpini: ['Quinto Alpini', 'Largo Quinto Alpini'],
  pagano_canova: 'Pagano – Canova',
  arco_della_pace: 'Arco della Pace',
  sempione_canova: 'Sempione – Canova',
  sempione_villasanta: 'Sempione – Villasanta',
  sempione_procaccini: ['Sempione', 'Corso Sempione – Via Procaccini'],
  gramsci: 'Piazza Gramsci',
  procaccini_lomazzo: ['Procaccini', 'Via Procaccini – Via Lomazzo'],
  procaccini_nono: 'Procaccini – Nono',
  bramante: 'Monumentale – Bramante',
  monumentale: 'Monumentale',
  farini: 'Farini – Ferrari',
  garibaldi: ['Garibaldi', 'Porta Garibaldi'],
  rosales: 'Via Rosales',
  monte_grappa: 'Monte Grappa – Gioia',
  clotilde: ['Principessa Clotilde', 'Piazzale Principessa Clotilde'],
  monte_santo: 'Viale Monte Santo',
  palestro: 'Palestro',
  san_babila: 'San Babila',
  duomo: ['Duomo', 'Piazza del Duomo'],
  cordusio: 'Cordusio',
  cairoli: 'Cairoli Castello',
  cadorna: ['Cadorna', 'Cadorna FN'],
  centrale: ['Centrale', 'Milano Centrale'],
  gioia: 'Gioia',
  moscova: 'Moscova',
  lanza: 'Lanza',
  sant_ambrogio: "Sant'Ambrogio",
  sant_agostino: "Sant'Agostino",
  turati: 'Turati',
  montenapoleone: 'Montenapoleone',
  missori: 'Missori',
  crocetta: 'Crocetta',
  sforza_policlinico: 'Sforza-Policlinico',
  santa_sofia: 'Santa Sofia',
  vetra: 'Vetra',
  de_amicis: 'De Amicis',
};

const KO: MilanLocaleText = {
  map: { name: '밀라노', subtitle: '트램 9·10번 순환 링 + 지하철 M1–M4 · 42개 역', currencyUnit: '억' },
  bgm: { A: '스칼라 오페라 서곡', B: '밀라노 이탈로 디스코', C: '오페라 × 디스코 피날레' },
  operators: {
    defaultHuman: '롬바르디아 철도',
    defaultGuest: '나빌리 운수',
    aiPool: ['두오모 라인', '스포르차 철도', '브레라 트램웨이', '티치노 익스프레스', '마돈니나 메트로', '셈피오네 철도', '바스티오니 라인', '마르테사나 운수', '포강 평원 철도', '브리안차 익스프레스', '스칼라 모빌리티', '포르타 누오바 라인'],
  },
  lines: { RING: '트램 순환 링 (9·10번)', M1: 'M1 (빨강)', M2: 'M2 (초록)', M3: 'M3 (노랑)', M4: 'M4 (파랑)' },
  segments: { T9: '트램 9번', T10: '트램 10번' },
  zones: {
    A: '보코니', B: '나빌리', C: '몬테 네로', D: '마젠타', E: '셈피오네·사르피', F: '포르타 베네치아',
    G: '포르타 누오바', H: '산탐브로조', I: '티치네세', J: '폴리클리니코', K: '브레라', L: '콰드릴라테로',
  },
  water: { darsena: '다르세나', naviglio_grande: '나빌리오 그란데', naviglio_pavese: '나빌리오 파베세' },
  stations: {
    repubblica: ['레푸블리카', '레푸블리카 광장'],
    vittorio_veneto: '비토리오 베네토 대로',
    porta_venezia: '포르타 베네치아',
    viale_piave: '피아베 대로',
    tricolore: ['트리콜로레', '트리콜로레 광장'],
    premuda: '프레무다 대로',
    cinque_giornate: ['친퀘 조르나테', '친퀘 조르나테 광장'],
    monte_nero_spartaco: '몬테 네로·스파르타코',
    monte_nero: ['몬테 네로', '몬테 네로 대로·베르가모 거리'],
    pier_lombardo: '몬테 네로·피에르 롬바르도',
    porta_romana: '포르타 로마나',
    sabotino: '사보티노 대로',
    ripamonti: ['리파몬티', '리파몬티 거리·사보티노 대로'],
    bligny: '블리니 대로',
    bocconi: ['보코니', '보코니 거리'],
    porta_lodovica: '포르타 로도비카',
    col_di_lana: '콜 디 라나 대로',
    ventiquattro_maggio: ['24 마조 광장', '벤티콰트로 마조 광장'],
    vigevano_gorizia: ['고리치아 대로', '비제바노 거리·고리치아 대로'],
    vigevano_corsico: '비제바노·코르시코',
    porta_genova: ['포르타 제노바', '포르타 제노바역'],
    cantore: '칸토레 광장',
    solari: '코니 추냐·솔라리',
    coni_zugna: ['코니 추냐', '코니 추냐 대로'],
    aquileia: '아퀼레이아 광장',
    de_meis: ['산 미켈레 델 카르소', '산 미켈레 델 카르소 대로·데 메이스 광장'],
    baracca: '바라카 광장',
    conciliazione: '콘칠리아치오네',
    ariosto: '아리오스토 거리',
    quinto_alpini: ['퀸토 알피니', '퀸토 알피니 광장'],
    pagano_canova: '파가노·카노바',
    arco_della_pace: ['평화의 문', '아르코 델라 파체'],
    sempione_canova: '셈피오네·카노바',
    sempione_villasanta: '셈피오네·빌라산타',
    sempione_procaccini: ['셈피오네', '셈피오네 대로·프로카치니 거리'],
    gramsci: '그람시 광장',
    procaccini_lomazzo: ['프로카치니', '프로카치니 거리·로마초 거리'],
    procaccini_nono: '프로카치니·노노',
    bramante: '모누멘탈레·브라만테',
    monumentale: '모누멘탈레',
    farini: '파리니·페라리',
    garibaldi: ['가리발디', '포르타 가리발디역'],
    rosales: '로살레스 거리',
    monte_grappa: '몬테 그라파·조이아',
    clotilde: ['프린치페사 클로틸데', '프린치페사 클로틸데 광장'],
    monte_santo: '몬테 산토 대로',
    palestro: '팔레스트로',
    san_babila: '산 바빌라',
    duomo: ['두오모', '두오모 광장'],
    cordusio: '코르두시오',
    cairoli: '카이롤리 카스텔로',
    cadorna: ['카도르나', '카도르나 FN'],
    centrale: ['첸트랄레', '밀라노 첸트랄레역'],
    gioia: '조이아',
    moscova: '모스코바',
    lanza: '란차',
    sant_ambrogio: '산탐브로조',
    sant_agostino: '산타고스티노',
    turati: '투라티',
    montenapoleone: '몬테나폴레오네',
    missori: '미소리',
    crocetta: '크로체타',
    sforza_policlinico: '스포르차 폴리클리니코',
    santa_sofia: '산타 소피아',
    vetra: '베트라',
    de_amicis: '데 아미치스',
  },
  cardTitles: {
    'mi-news-1': '패션 위크 심야 운행',
    'mi-news-2': '포르타 누오바 스카이라인 축제',
    'mi-news-3': '나빌리오 골동품 시장',
    'mi-news-4': '파다나 평원 짙은 안개',
    'mi-news-5': '금요일 교통 파업 예고',
    'mi-news-6': '성 암브로시우스 축일 스칼라 개막 공연',
    'mi-news-7': '콰드릴라테로 부티크 임대 수익',
    'mi-news-8': '임시 운행 재개 허가',
    'mi-news-9': '트램 분기기 고장 회차',
    'mi-news-10': '트램 가공선 단선',
    'mi-news-11': '1928년형 클래식 트램 복원',
    'mi-news-12': '미개찰 승차권 과태료',
    'mi-news-13': '평화의 문 무료 콘서트',
    'mi-news-14': '첸트랄레행 고속열차 증편',
    'mi-news-15': '롬바르디아 교통 협의회 분담금',
    'mi-news-16': '동계 올림픽 유산 기금',
    'mi-notice-1': '통합 운임 정산',
    'mi-notice-2': '교통카드 정산 오류 환급',
    'mi-notice-3': '에스컬레이터 긴급 수리',
    'mi-notice-4': '역사 상가 임대 수익 정산',
    'mi-notice-5': '긴급 운행 재개 통지',
    'mi-notice-6': '안전 감독 시정 명령',
    'mi-notice-7': '마돈니나 더비 경기 공동 수송',
    'mi-notice-8': '친환경 전기 운행 세금 환급',
    'mi-notice-9': '지하철 개통 기념일 (1964년 11월 1일)',
    'mi-notice-10': '철도 보험 만기 수령',
    'mi-notice-11': '지하 환기 설비 전면 교체',
    'mi-notice-12': '기관사 안전 교육 비용',
    'mi-notice-13': '트리엔날레 역사 디자인 후원금',
    'mi-notice-14': '무장애 승강장 개선 명령',
    'mi-notice-15': '역사 디자인상 2위',
    'mi-notice-16': '대중교통 기금 반환',
  },
  effects: {
    settle: '운임 정산을 한 번 더 받는다',
    goto: (s) => `${s}(으)로 간다. 운영사가 있으면 사용료를 낸다`,
    hub: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배',
    landmark: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10 지불',
    free: '운행 재개권. 보관했다가 운행 정지 시 사용 가능',
    back: (n) => `지나온 경로로 ${n}역 뒤로 물러난다`,
    jail: '운행 정지',
    collect: (m) => `${m}을 받는다`,
    pay: (m) => `${m}을 낸다`,
    payEach: (m) => `다른 운영사들에게 ${m}씩 낸다`,
    collectEach: (m) => `다른 운영사들에게서 ${m}씩 받는다`,
    repairs: (a, b) => `시설 1단계당 ${a}, 종합역사당 ${b}을 낸다`,
  },
};

const EN: MilanLocaleText = {
  map: { name: 'Milan', subtitle: 'Tram 9 · 10 Ring + Metro M1–M4 · 42 Stations', currencyUnit: 'M' },
  bgm: { A: 'La Scala Overture', B: 'Milanese Italo Disco', C: 'Opera-Disco Finale' },
  operators: {
    defaultHuman: 'Lombardy Rail',
    defaultGuest: 'Navigli Transit',
    aiPool: ['Duomo Lines', 'Sforza Rail', 'Brera Tramways', 'Ticino Express', 'Madonnina Metro', 'Sempione Rail', 'Bastioni Lines', 'Martesana Transit', 'Po Valley Rail', 'Brianza Express', 'Scala Mobility', 'Porta Nuova Lines'],
  },
  lines: { RING: 'Tram Ring (9 · 10)', M1: 'M1 (Red)', M2: 'M2 (Green)', M3: 'M3 (Yellow)', M4: 'M4 (Blue)' },
  segments: { T9: 'Tram 9', T10: 'Tram 10' },
  zones: {
    A: 'Bocconi', B: 'Navigli', C: 'Monte Nero', D: 'Magenta', E: 'Sempione & Sarpi', F: 'Porta Venezia',
    G: 'Porta Nuova', H: "Sant'Ambrogio", I: 'Ticinese', J: 'Policlinico', K: 'Brera', L: 'Fashion Quadrilateral',
  },
  water: { darsena: 'Darsena', naviglio_grande: 'Naviglio Grande', naviglio_pavese: 'Naviglio Pavese' },
  stations: LATIN_STATIONS,
  cardTitles: {
    'mi-news-1': 'Fashion Week Late Service',
    'mi-news-2': 'Porta Nuova Skyline Festival',
    'mi-news-3': 'Naviglio Antiques Market',
    'mi-news-4': 'Thick Po Valley Fog',
    'mi-news-5': 'Friday Transport Strike Announced',
    'mi-news-6': "La Scala Opening Night on Sant'Ambrogio",
    'mi-news-7': 'Quadrilateral Boutique Rents',
    'mi-news-8': 'Temporary Service Resume Permit',
    'mi-news-9': 'Tram Switch Failure Turnback',
    'mi-news-10': 'Tram Overhead Wire Down',
    'mi-news-11': 'Restoring the 1928 Classic Trams',
    'mi-news-12': 'Fine for an Unvalidated Ticket',
    'mi-news-13': 'Free Concert at the Arco della Pace',
    'mi-news-14': 'Extra High-Speed Trains to Centrale',
    'mi-news-15': 'Lombardy Transport Council Levy',
    'mi-news-16': 'Winter Olympics Legacy Fund',
    'mi-notice-1': 'Integrated Fare Settlement',
    'mi-notice-2': 'Transit Card Billing Refund',
    'mi-notice-3': 'Emergency Escalator Repair',
    'mi-notice-4': 'Station Retail Rent Settlement',
    'mi-notice-5': 'Emergency Resume Notice',
    'mi-notice-6': 'Safety Inspection Order',
    'mi-notice-7': 'Derby della Madonnina Shuttles',
    'mi-notice-8': 'Green Electric Traction Tax Refund',
    'mi-notice-9': 'Metro Anniversary (1 November 1964)',
    'mi-notice-10': 'Rail Insurance Maturity',
    'mi-notice-11': 'Full Tunnel Ventilation Overhaul',
    'mi-notice-12': 'Driver Safety Training Costs',
    'mi-notice-13': 'Triennale Station Design Grant',
    'mi-notice-14': 'Accessibility Upgrade Order',
    'mi-notice-15': 'Station Design Award Runner-up',
    'mi-notice-16': 'Public Transit Fund Refund',
  },
  effects: {
    settle: 'Receive an extra fare settlement immediately.',
    goto: (s) => `Advance to ${s}. Pay rent if operated by another player.`,
    hub: 'Advance to the nearest Transfer Hub. Pay 2× rent if owned.',
    landmark: 'Advance to the nearest Landmark. If owned, pay dice sum × 10.',
    free: 'Service Resume Pass. Keep until needed to leave suspension.',
    back: (n) => `Move back ${n} stations along your recent trail.`,
    jail: 'Service Suspended.',
    collect: (m) => `Collect ${m}.`,
    pay: (m) => `Pay ${m}.`,
    payEach: (m) => `Pay ${m} to every other operator.`,
    collectEach: (m) => `Collect ${m} from every other operator.`,
    repairs: (a, b) => `Pay ${a} per facility level and ${b} per complex.`,
  },
};

const IT: MilanLocaleText = {
  map: { name: 'Milano', subtitle: 'Anello dei tram 9 · 10 + Metro M1–M4 · 42 stazioni', currencyUnit: 'mln' },
  bgm: { A: 'Ouverture alla Scala', B: 'Italo disco milanese', C: 'Finale opera-disco' },
  operators: {
    defaultHuman: 'Rete Lombarda',
    defaultGuest: 'Trasporti Navigli',
    aiPool: ['Linee del Duomo', 'Ferrovia Sforzesca', 'Tranvie di Brera', 'Espresso Ticino', 'Metro Madonnina', 'Ferrovia del Sempione', 'Linee dei Bastioni', 'Trasporti Martesana', 'Ferrovia Padana', 'Espresso Brianza', 'Mobilità Scala', 'Linee di Porta Nuova'],
  },
  lines: { RING: 'Anello tranviario (9 · 10)', M1: 'M1 (Rossa)', M2: 'M2 (Verde)', M3: 'M3 (Gialla)', M4: 'M4 (Blu)' },
  segments: { T9: 'Tram 9', T10: 'Tram 10' },
  zones: {
    A: 'Bocconi', B: 'Navigli', C: 'Monte Nero', D: 'Magenta', E: 'Sempione e Sarpi', F: 'Porta Venezia',
    G: 'Porta Nuova', H: "Sant'Ambrogio", I: 'Ticinese', J: 'Policlinico', K: 'Brera', L: 'Quadrilatero della Moda',
  },
  water: { darsena: 'Darsena', naviglio_grande: 'Naviglio Grande', naviglio_pavese: 'Naviglio Pavese' },
  stations: LATIN_STATIONS,
  cardTitles: {
    'mi-news-1': 'Servizio notturno per la Settimana della Moda',
    'mi-news-2': 'Festa dello skyline di Porta Nuova',
    'mi-news-3': "Mercatone dell'Antiquariato sul Naviglio",
    'mi-news-4': 'Nebbia fitta in Pianura Padana',
    'mi-news-5': 'Annunciato lo sciopero del venerdì',
    'mi-news-6': "Prima della Scala a Sant'Ambrogio",
    'mi-news-7': 'Affitti delle boutique del Quadrilatero',
    'mi-news-8': 'Permesso temporaneo di ripresa',
    'mi-news-9': 'Scambio tranviario guasto: si torna indietro',
    'mi-news-10': 'Linea aerea del tram interrotta',
    'mi-news-11': 'Restauro dei tram storici del 1928',
    'mi-news-12': 'Multa per biglietto non convalidato',
    'mi-news-13': "Concerto gratuito all'Arco della Pace",
    'mi-news-14': "Più treni ad alta velocità per Centrale",
    'mi-news-15': 'Quota al consiglio lombardo dei trasporti',
    'mi-news-16': "Fondo per l'eredità olimpica invernale",
    'mi-notice-1': 'Ripartizione della tariffa integrata',
    'mi-notice-2': 'Rimborso per errore sulla tessera',
    'mi-notice-3': 'Riparazione urgente delle scale mobili',
    'mi-notice-4': 'Affitti dei negozi in stazione',
    'mi-notice-5': 'Avviso urgente di ripresa del servizio',
    'mi-notice-6': "Ordine dell'ispettorato di sicurezza",
    'mi-notice-7': 'Navette per il derby della Madonnina',
    'mi-notice-8': 'Rimborso fiscale per la trazione elettrica',
    'mi-notice-9': 'Anniversario della metropolitana (1º novembre 1964)',
    'mi-notice-10': 'Scadenza della polizza ferroviaria',
    'mi-notice-11': 'Rifacimento della ventilazione in galleria',
    'mi-notice-12': 'Corso di sicurezza per i conducenti',
    'mi-notice-13': 'Contributo della Triennale al design delle stazioni',
    'mi-notice-14': "Ordine di adeguamento per l'accessibilità",
    'mi-notice-15': 'Secondo premio per il design delle stazioni',
    'mi-notice-16': 'Rimborso dal fondo del trasporto pubblico',
  },
  effects: {
    settle: 'Ricevi subito un incasso tariffario extra.',
    goto: (s) => `Vai a ${s}. Se ha un operatore, paga il canone d'uso.`,
    hub: "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso.",
    landmark: "Vai all'attrazione più vicina. Se ha un operatore, paga la somma dei dadi × 10.",
    free: 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.',
    back: (n) => `Torna indietro di ${n} stazioni lungo il percorso fatto.`,
    jail: 'Servizio sospeso.',
    collect: (m) => `Ricevi ${m}.`,
    pay: (m) => `Paga ${m}.`,
    payEach: (m) => `Paga ${m} a ciascun altro operatore.`,
    collectEach: (m) => `Ricevi ${m} da ciascun altro operatore.`,
    repairs: (a, b) => `Paga ${a} per livello di impianto e ${b} per complesso.`,
  },
};

const TEXTS: Record<LocaleCode, MilanLocaleText> = { ko: KO, en: EN, it: IT, ...MILAN_LOCALE_EXTRA };
const LOCALES = Object.keys(TEXTS) as LocaleCode[];

function perLocale<T>(pick: (t: MilanLocaleText) => T): LocalizedText<T> {
  const out: LocalizedText<T> = {};
  for (const loc of LOCALES) out[loc] = pick(TEXTS[loc]);
  return out;
}

function byId<K extends string>(ids: readonly K[], pick: (t: MilanLocaleText) => Record<K, string>) {
  return Object.fromEntries(ids.map((id) => [id, perLocale((t) => pick(t)[id])])) as Record<string, LocalizedText<string>>;
}

const stationEntry = (n: MilanStationName) => (typeof n === 'string' ? { name: n } : { name: n[0], fullName: n[1] });
const stationName = (loc: LocaleCode, id: string): string => {
  const n = TEXTS[loc].stations[id];
  if (n === undefined) throw new Error(`Milan station ${id} has no ${loc} name`);
  return typeof n === 'string' ? n : n[0];
};

export const MILAN_MAP_I18N = perLocale((t) => t.map);
export const MILAN_BGM_ACT_STYLES: LocalizedText<Record<BgmAct, string>> = perLocale((t) => t.bgm);
export const MILAN_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = perLocale((t) => t.operators);
export const MILAN_LINE_I18N = byId(['RING', 'M1', 'M2', 'M3', 'M4'] as const, (t) => t.lines);
export const MILAN_SEGMENT_I18N = byId(['T9', 'T10'] as const, (t) => t.segments);
export const MILAN_ZONE_I18N = byId(
  ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'] as const,
  (t) => t.zones
);
export const MILAN_WATER_I18N = byId(['darsena', 'naviglio_grande', 'naviglio_pavese'] as const, (t) => t.water);
export const MILAN_STATION_I18N: Record<string, LocalizedText<{ name: string; fullName?: string }>> =
  Object.fromEntries(
    Object.keys(KO.stations).map((id) => [
      id,
      perLocale((t) => {
        const n = t.stations[id];
        if (n === undefined) throw new Error(`Milan station ${id} is missing a name`);
        return stationEntry(n);
      }),
    ])
  );

/** Card title and text in every locale, the text built from the card's effect */
export function buildMilanCardI18n(card: Omit<CardSpec, 'i18n'>): LocalizedText<{ title: string; text: string }> {
  const out: LocalizedText<{ title: string; text: string }> = {};
  for (const loc of LOCALES) {
    const t = TEXTS[loc];
    const e = t.effects;
    const m = (u: number) => {
      const s = MILAN_MONEY[loc][u as MilanMoneyUnits];
      if (!s) throw new Error(`Milan card amount without a localized form: ${u}`);
      return s;
    };
    const eff = card.effect;
    let text: string;
    switch (eff.do) {
      case 'settle': text = e.settle; break;
      case 'goto': text = e.goto(stationName(loc, eff.to)); break;
      case 'nearest': text = eff.kind === 'hub' ? e.hub : e.landmark; break;
      case 'collect': text = e.collect(m(eff.amount)); break;
      case 'pay': text = e.pay(m(eff.amount)); break;
      case 'free_card': text = e.free; break;
      case 'back': text = e.back(eff.steps); break;
      case 'jail': text = e.jail; break;
      case 'repairs': text = e.repairs(m(eff.perLevel), m(eff.perComplex)); break;
      case 'pay_each': text = e.payEach(m(eff.amount)); break;
      case 'collect_each': text = e.collectEach(m(eff.amount)); break;
      default: throw new Error(`Milan card ${card.id}: unhandled effect`);
    }
    const title = t.cardTitles[card.id];
    if (!title) throw new Error(`Milan card ${card.id} has no ${loc} title`);
    out[loc] = { title, text };
  }
  return out;
}
