import { BgmAct, CityOperatorNames, LocaleCode, LocalizedText } from '../../core/types';
import { addLocaleCards, addLocaleStationNames, addLocaleText } from '../localeOverlay';

/** Every locale of the Riyadh map, in the order the positional helpers below take them */
const LOCALES = ['ko', 'en', 'ja', 'zh-CN', 'zh-TW', 'ru', 'de', 'hi', 'es', 'th', 'fr', 'ar'] as const satisfies readonly LocaleCode[];

/** One string per locale, in `LOCALES` order (ko … ar) */
type L12 = [string, string, string, string, string, string, string, string, string, string, string, string];

export const RIYADH_MAP_I18N: LocalizedText<{
  name: string;
  subtitle: string;
  currencyUnit?: string;
}> = {
  ko: { name: '리야드', subtitle: '블루·오렌지·퍼플 순환 링 + 레드·그린선 · 42개 역', currencyUnit: '억' },
  en: { name: 'Riyadh', subtitle: 'Blue · Orange · Purple Ring + Red & Green Lines · 42 Stations', currencyUnit: 'M' },
  ja: { name: 'リヤド', subtitle: 'ブルー・オレンジ・パープルライン環状リング + レッド・グリーンライン · 42駅', currencyUnit: '億' },
  'zh-CN': { name: '利雅得', subtitle: '蓝线·橙线·紫线环线 + 红线·绿线 · 42座车站', currencyUnit: '亿' },
  'zh-TW': { name: '利雅德', subtitle: '藍線·橙線·紫線環線 + 紅線·綠線 · 42座車站', currencyUnit: '億' },
  ru: { name: 'Эр-Рияд', subtitle: 'Кольцо из Синей, Оранжевой и Фиолетовой линий + Красная и Зелёная · 42 станции', currencyUnit: 'млн' },
  de: { name: 'Riad', subtitle: 'Ring Blau · Orange · Violett + Rote & Grüne Linie · 42 Stationen', currencyUnit: 'Mio.' },
  hi: { name: 'रियाद', subtitle: 'ब्लू · ऑरेंज · पर्पल रिंग + रेड और ग्रीन लाइन · 42 स्टेशन', currencyUnit: 'करोड़' },
  es: { name: 'Riad', subtitle: 'Anillo de las Líneas Azul · Naranja · Morada + Líneas Roja y Verde · 42 estaciones', currencyUnit: 'M' },
  th: { name: 'ริยาด', subtitle: 'วงแหวนสายสีน้ำเงิน · สีส้ม · สีม่วง + สายสีแดงและสีเขียว · 42 สถานี', currencyUnit: 'ล้าน' },
  fr: { name: 'Riyad', subtitle: 'Anneau des lignes bleue · orange · violette + lignes rouge et verte · 42 stations', currencyUnit: 'M' },
  ar: { name: 'الرياض', subtitle: 'حلقة المسارات الأزرق والبرتقالي والبنفسجي + المساران الأحمر والأخضر · 42 محطة', currencyUnit: 'مليون' },
  pt: { name: 'Riad', subtitle: 'Anel das Linhas Azul · Laranja · Roxa + Linhas Vermelha e Verde · 42 estações', currencyUnit: 'mi' },
  it: { name: 'Riad', subtitle: 'Anello delle linee Blu · Arancione · Viola + linee Rossa e Verde · 42 stazioni', currencyUnit: 'mln' },
};

// Strictly fictional operators (never Riyadh Metro / قطار الرياض, RCRC, RPT, CAMCO, SAPTCO, RATP,
// FLOW, Alstom, Darb / درب, Riyadh Bus)
export const RIYADH_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = {
  ko: {
    defaultHuman: '나즈드레일',
    defaultGuest: '팰컨트랜짓',
    aiPool: [
      '팰컨트랜짓', '오아시스메트로', '와디익스프레스', '팜라인',
      '투와이크철도', '디리야전철', '듄모빌리티', '사프란선',
      '사막스라소니급행', '대추야자레일', '사막장미선', '사두운수',
    ],
  },
  en: {
    defaultHuman: 'Najd Rail',
    defaultGuest: 'Falcon Transit',
    aiPool: [
      'Falcon Transit', 'Oasis Metro', 'Wadi Express', 'Palm Line',
      'Tuwaiq Railway', 'Diriyah Electric', 'Dune Mobility', 'Saffron Line',
      'Desert Lynx Express', 'Date Palm Rail', 'Desert Rose Line', 'Sadu Transit',
    ],
  },
  ja: {
    defaultHuman: 'ナジュド鉄道',
    defaultGuest: 'ファルコン交通',
    aiPool: [
      'ファルコン交通', 'オアシスメトロ', 'ワディ急行', 'パーム線',
      'トゥワイク鉄道', 'ディルイーヤ電鉄', 'デューン運輸', 'サフラン線',
      'カラカル急行', 'デーツ鉄道', '砂漠のバラ線', 'サドゥ交通',
    ],
  },
  'zh-CN': {
    defaultHuman: '内志铁路',
    defaultGuest: '猎鹰捷运',
    aiPool: [
      '猎鹰捷运', '绿洲地铁', '旱谷快线', '棕榈线',
      '图韦克铁道', '德拉伊耶电铁', '沙丘运输', '藏红花线',
      '沙漠猞猁快线', '椰枣铁路', '沙漠玫瑰线', '萨杜捷运',
    ],
  },
  'zh-TW': {
    defaultHuman: '內志鐵路',
    defaultGuest: '獵鷹捷運',
    aiPool: [
      '獵鷹捷運', '綠洲地鐵', '旱谷快線', '棕櫚線',
      '圖韋克鐵道', '德拉伊耶電鐵', '沙丘運輸', '番紅花線',
      '沙漠猞猁快線', '椰棗鐵路', '沙漠玫瑰線', '薩杜捷運',
    ],
  },
  ru: {
    defaultHuman: 'Неджд Рейл',
    defaultGuest: 'Фалькон Транзит',
    aiPool: [
      'Фалькон Транзит', 'Оазис Метро', 'Вади Экспресс', 'Палм Лайн',
      'Тувайк Рейлвей', 'Дирия Электро', 'Дюна Транс', 'Шафран Лайн',
      'Каракал Экспресс', 'Финик Рейл', 'Дезерт Роуз Лайн', 'Саду Транзит',
    ],
  },
  de: {
    defaultHuman: 'Nadschd-Bahn',
    defaultGuest: 'Falcon Transit',
    aiPool: [
      'Falcon Transit', 'Oasen-Metro', 'Wadi Express', 'Palmen-Linie',
      'Tuwaiq-Bahn', 'Diriyah Elektrisch', 'Dünen Verkehr', 'Safran-Linie',
      'Wüstenluchs Express', 'Dattelpalmen-Bahn', 'Wüstenrosen-Linie', 'Sadu Transit',
    ],
  },
  hi: {
    defaultHuman: 'नज्द रेल',
    defaultGuest: 'फ़ाल्कन ट्रांज़िट',
    aiPool: [
      'फ़ाल्कन ट्रांज़िट', 'ओएसिस मेट्रो', 'वादी एक्सप्रेस', 'पाम लाइन',
      'तुवैक़ रेलवे', 'दिरिया इलेक्ट्रिक', 'ड्यून परिवहन', 'केसर लाइन',
      'डेज़र्ट लिंक्स एक्सप्रेस', 'खजूर रेल', 'डेज़र्ट रोज़ लाइन', 'सदू ट्रांज़िट',
    ],
  },
  es: {
    defaultHuman: 'Ferrocarril Najd',
    defaultGuest: 'Halcón Tránsito',
    aiPool: [
      'Halcón Tránsito', 'Metro Oasis', 'Wadi Expreso', 'Línea Palmera',
      'Ferrocarril Tuwaiq', 'Diriyah Eléctrico', 'Duna Movilidad', 'Línea Azafrán',
      'Lince del Desierto Expreso', 'Ferrocarril Dátil', 'Línea Rosa del Desierto', 'Sadu Tránsito',
    ],
  },
  th: {
    defaultHuman: 'นัจด์เรล',
    defaultGuest: 'ฟัลคอนทรานซิต',
    aiPool: [
      'ฟัลคอนทรานซิต', 'โอเอซิสเมโทร', 'วาดีเอ็กซ์เพรส', 'ปาล์มไลน์',
      'ตุวัยก์เรลเวย์', 'ดิริยาห์อิเล็กทริก', 'ดูนโมบิลิตี', 'แซฟฟรอนไลน์',
      'เดเซิร์ตลิงซ์เอ็กซ์เพรส', 'เดตปาล์มเรล', 'เดเซิร์ตโรสไลน์', 'ซาดูทรานซิต',
    ],
  },
  fr: {
    defaultHuman: 'Rail du Najd',
    defaultGuest: 'Faucon Transit',
    aiPool: [
      'Faucon Transit', 'Métro Oasis', 'Wadi Express', 'Ligne des Palmiers',
      'Chemins de fer du Tuwaiq', 'Diriyah Électrique', 'Dunes Mobilité', 'Ligne Safran',
      'Caracal Express', 'Rail des Dattiers', 'Ligne Rose des sables', 'Sadu Transit',
    ],
  },
  ar: {
    defaultHuman: 'سكك نجد',
    defaultGuest: 'الصقر للنقل',
    aiPool: [
      'الصقر للنقل', 'مترو الواحة', 'قطار الوادي السريع', 'خط النخيل',
      'سكة طويق', 'كهرباء الدرعية', 'الكثبان للتنقل', 'خط الزعفران',
      'الوشق السريع', 'سكك التمور', 'خط وردة الصحراء', 'السدو للنقل',
    ],
  },
  pt: {
    defaultHuman: 'Ferrovia Najd',
    defaultGuest: 'Falcão Transportes',
    aiPool: [
      'Falcão Transportes', 'Metrô Oásis', 'Wadi Expresso', 'Linha Palmeira',
      'Ferrovia Tuwaiq', 'Diriyah Elétrica', 'Duna Mobilidade', 'Linha Açafrão',
      'Lince do Deserto Expresso', 'Ferrovia Tâmara', 'Linha Rosa do Deserto', 'Sadu Transportes',
    ],
  },
  it: {
    defaultHuman: 'Ferrovia del Najd',
    defaultGuest: 'Falco Trasporti',
    aiPool: [
      'Falco Trasporti', 'Metro Oasi', 'Wadi Express', 'Linea Palma',
      'Ferrovia Tuwaiq', 'Diriyah Elettrica', 'Duna Mobilità', 'Linea Zafferano',
      'Lince del Deserto Express', 'Ferrovia Dattero', 'Linea Rosa del Deserto', 'Sadu Trasporti',
    ],
  },
};

export const RIYADH_BGM_ACT_STYLES: LocalizedText<Record<BgmAct, string>> = {
  ko: { A: '아르다·타블과 타르', B: '할리지 팝·우드와 카눈', C: '아르다 × 할리지' },
  en: { A: 'Ardah · Tabl & Tar', B: 'Khaliji Pop · Oud & Qanun', C: 'Ardah × Khaliji' },
  ja: { A: 'アルダ · タブル&タール', B: 'ハリージ・ポップ · ウード&カーヌーン', C: 'アルダ × ハリージ' },
  'zh-CN': { A: '阿尔达舞 · 塔布勒鼓与塔尔鼓', B: '海湾流行乐 · 乌德琴与卡龙琴', C: '阿尔达舞 × 海湾流行乐' },
  'zh-TW': { A: '阿爾達舞 · 塔布勒鼓與塔爾鼓', B: '海灣流行樂 · 烏德琴與卡龍琴', C: '阿爾達舞 × 海灣流行樂' },
  ru: { A: 'Арда · табль и тар', B: 'Халиджи-поп · уд и канун', C: 'Арда × халиджи' },
  de: { A: 'Ardah · Tabl & Tar', B: 'Khaliji-Pop · Oud & Qanun', C: 'Ardah × Khaliji' },
  hi: { A: 'अर्दा · तब्ल और तार', B: 'ख़लीजी पॉप · ऊद और क़ानून', C: 'अर्दा × ख़लीजी' },
  es: { A: 'Ardah · tabl y tar', B: 'Pop khaliji · oud y qanún', C: 'Ardah × khaliji' },
  th: { A: 'อาร์ดะห์ · กลองทับล์และทาร์', B: 'คอลีจีป็อป · อู๊ดและกานูน', C: 'อาร์ดะห์ × คอลีจี' },
  fr: { A: 'Ardah · tabl et tar', B: 'Pop khaliji · oud et qanûn', C: 'Ardah × khaliji' },
  ar: { A: 'العرضة · الطبل والطار', B: 'البوب الخليجي · العود والقانون', C: 'العرضة × الخليجي' },
  pt: { A: 'Ardah · tabl e tar', B: 'Pop khaliji · oud e qanun', C: 'Ardah × khaliji' },
  it: { A: 'Ardah · tabl e tar', B: 'Pop khaliji · oud e qanun', C: 'Ardah × khaliji' },
};

/** `values` in `LOCALES` order (ko … ar) */
const loc12 = (values: L12): LocalizedText<string> => {
  const out: LocalizedText<string> = {};
  LOCALES.forEach((loc, i) => {
    out[loc] = values[i];
  });
  return out;
};

/** The colour lines of the network as Riyadh Metro signs them (Blue, Orange, …) */
const LINE_NAMES = {
  blue: loc12(['블루선', 'Blue Line', 'ブルーライン', '蓝线', '藍線', 'Синяя линия', 'Blaue Linie', 'ब्लू लाइन', 'Línea Azul', 'สายสีน้ำเงิน', 'Ligne bleue', 'المسار الأزرق']),
  orange: loc12(['오렌지선', 'Orange Line', 'オレンジライン', '橙线', '橙線', 'Оранжевая линия', 'Orange Linie', 'ऑरेंज लाइन', 'Línea Naranja', 'สายสีส้ม', 'Ligne orange', 'المسار البرتقالي']),
  purple: loc12(['퍼플선', 'Purple Line', 'パープルライン', '紫线', '紫線', 'Фиолетовая линия', 'Violette Linie', 'पर्पल लाइन', 'Línea Morada', 'สายสีม่วง', 'Ligne violette', 'المسار البنفسجي']),
  purpleYellow: loc12(['퍼플·옐로선', 'Purple & Yellow Lines', 'パープル・イエローライン', '紫线·黄线', '紫線·黃線', 'Фиолетовая и Жёлтая линии', 'Violette & Gelbe Linie', 'पर्पल और येलो लाइन', 'Líneas Morada y Amarilla', 'สายสีม่วงและสีเหลือง', 'Lignes violette et jaune', 'المساران البنفسجي والأصفر']),
  red: loc12(['레드선', 'Red Line', 'レッドライン', '红线', '紅線', 'Красная линия', 'Rote Linie', 'रेड लाइन', 'Línea Roja', 'สายสีแดง', 'Ligne rouge', 'المسار الأحمر']),
  green: loc12(['그린선', 'Green Line', 'グリーンライン', '绿线', '綠線', 'Зелёная линия', 'Grüne Linie', 'ग्रीन लाइन', 'Línea Verde', 'สายสีเขียว', 'Ligne verte', 'المسار الأخضر']),
};

export const RIYADH_LINE_I18N: Record<string, LocalizedText<string>> = {
  RING: loc12([
    '순환 링(블루·오렌지·퍼플)',
    'Ring (Blue · Orange · Purple Lines)',
    '環状リング(ブルー・オレンジ・パープルライン)',
    '环线(蓝线·橙线·紫线)',
    '環線(藍線·橙線·紫線)',
    'Кольцо (Синяя · Оранжевая · Фиолетовая линии)',
    'Ring (Linien Blau · Orange · Violett)',
    'रिंग (ब्लू · ऑरेंज · पर्पल लाइन)',
    'Anillo (Líneas Azul · Naranja · Morada)',
    'วงแหวน (สายสีน้ำเงิน · สีส้ม · สีม่วง)',
    'Anneau (lignes bleue · orange · violette)',
    'الحلقة (المسارات الأزرق والبرتقالي والبنفسجي)',
  ]),
  L2: LINE_NAMES.red,
  L5: LINE_NAMES.green,
};

// The four named segments of the ring (Blue, Orange, Purple, and Purple shared with Yellow)
export const RIYADH_SEGMENT_I18N: Record<string, LocalizedText<string>> = {
  blue: LINE_NAMES.blue,
  orange: LINE_NAMES.orange,
  purple: LINE_NAMES.purple,
  purple_yellow: LINE_NAMES.purpleYellow,
};

export const RIYADH_ZONE_I18N: Record<string, LocalizedText<string>> = {
  A: loc12(['앗디라', 'Ad Dirah', 'アッディーラ', '迪拉', '迪拉', 'Эд-Дира', 'Ad Dirah', 'अद दीरा', 'Ad Dirah', 'อัดดีราห์', 'Ad Dirah', 'الديرة']),
  B: loc12(['킹 파흐드 지구', 'King Fahad District', 'キング・ファハド地区', '法赫德国王区', '法赫德國王區', 'Район короля Фахда', 'König-Fahd-Viertel', 'किंग फ़हद ज़िला', 'Distrito Rey Fahd', 'ย่านคิงฟะฮัด', 'Quartier du Roi-Fahd', 'حي الملك فهد']),
  C: loc12(['그라나다·아르라비', 'Granada · Ar Rabi', 'グラナダ・アッラビーウ', '格拉纳达·拉比', '格拉納達·拉比', 'Гранада · Эр-Раби', 'Granada · Ar Rabi', 'ग्रेनाडा · अर रबी', 'Granada · Ar Rabi', 'กรานาดา · อัรรอบีอ์', 'Granada · Ar Rabi', 'غرناطة · الربيع']),
  D: loc12(['남부 부처 거리', 'Southern Ministries', '南部省庁街', '南部部委区', '南部部會區', 'Южные министерства', 'Südliche Ministerien', 'दक्षिणी मंत्रालय', 'Ministerios del Sur', 'ย่านกระทรวงตอนใต้', 'Ministères du Sud', 'الوزارات الجنوبية']),
  E: loc12(['알위자라트', 'Al Wizarat', 'アルウィザーラート', '维扎拉特', '維扎拉特', 'Эль-Визарат', 'Al Wizarat', 'अल विज़ारात', 'Al Wizarat', 'อัลวิซารอต', 'Al Wizarat', 'الوزارات']),
  F: loc12(['올라야', 'Olaya', 'オラヤ', '奥拉雅', '奧拉雅', 'Олая', 'Olaya', 'ओलाया', 'Olaya', 'โอลายา', 'Olaya', 'العليا']),
  G: loc12(['알함라', 'Al Hamra', 'アルハムラ', '哈姆拉', '哈姆拉', 'Эль-Хамра', 'Al Hamra', 'अल हमरा', 'Al Hamra', 'อัลฮัมรออ์', 'Al Hamra', 'الحمراء']),
  H: loc12(['알말라즈', 'Al Malaz', 'アルマラーズ', '马拉兹', '馬拉茲', 'Эль-Малаз', 'Al Malaz', 'अल मलाज़', 'Al Malaz', 'อัลมะลาซ', 'Al Malaz', 'الملز']),
  I: loc12(['앗라우다', 'Ar Rawdah', 'アッラウダ', '拉乌达', '拉烏達', 'Эр-Рауда', 'Ar Rawdah', 'अर रौदा', 'Ar Rawdah', 'อัรเราดะฮ์', 'Ar Rawdah', 'الروضة']),
  J: loc12(['앗술라이마니야', 'As Sulimaniyah', 'アッスライマーニーヤ', '苏莱曼尼亚', '蘇萊曼尼亞', 'Эс-Сулеймания', 'As Sulimaniyah', 'अस सुलैमानिया', 'As Sulimaniyah', 'อัสสุไลมานิยะฮ์', 'As Sulimaniyah', 'السليمانية']),
  K: loc12(['안누즈하', 'An Nuzhah', 'アンヌズハ', '努兹哈', '努茲哈', 'Эн-Нузха', 'An Nuzhah', 'अन नुज़हा', 'An Nuzhah', 'อันนุซฮะฮ์', 'An Nuzhah', 'النزهة']),
  L: loc12(['알우루드', 'Al Wurud', 'アルウルード', '沃鲁德', '沃魯德', 'Эль-Вуруд', 'Al Wurud', 'अल वुरूद', 'Al Wurud', 'อัลวุรูด', 'Al Wurud', 'الورود']),
};

type StationText = LocalizedText<{ name: string; fullName?: string }>;

/** Helper to keep compact 12-locale station entries clean (names in `LOCALES` order, ko … ar) */
const st = (...names: L12): StationText => {
  const out: StationText = {};
  LOCALES.forEach((loc, i) => {
    out[loc] = { name: names[i] };
  });
  return out;
};

/** Adds 12-locale full names to an `st(...)` entry; a full name equal to the name is left out */
const full = (entry: StationText, ...fullNames: L12): StationText => {
  const out: StationText = {};
  LOCALES.forEach((loc, i) => {
    const name = entry[loc]?.name ?? '';
    out[loc] = fullNames[i] === name ? { name } : { name, fullName: fullNames[i] };
  });
  return out;
};

/** Adds an English full name to an `st(...)` entry whose short English name abbreviates "Road" */
const enFull = (entry: StationText, fullName: string): StationText => ({
  ...entry,
  en: { name: entry.en?.name ?? '', fullName },
});

export const RIYADH_STATION_I18N: Record<string, StationText> = {
  // 42 Playable Cells — ring, Blue Line
  kafd: full(
    st('KAFD', 'KAFD', 'KAFD', 'KAFD', 'KAFD', 'KAFD', 'KAFD', 'KAFD', 'KAFD', 'KAFD', 'KAFD', 'المركز المالي'),
    '킹 압둘라 금융지구(KAFD)', 'King Abdullah Financial District (KAFD)', 'キング・アブドゥッラー金融地区(KAFD)', '阿卜杜拉国王金融区(KAFD)', '阿卜杜拉國王金融區(KAFD)', 'Финансовый район имени короля Абдаллы (KAFD)', 'Finanzdistrikt König Abdullah (KAFD)', 'किंग अब्दुल्ला वित्तीय ज़िला (KAFD)', 'Distrito Financiero Rey Abdalá (KAFD)', 'ย่านการเงินคิงอับดุลลาห์ (KAFD)', 'Quartier financier du Roi-Abdallah (KAFD)', 'مركز الملك عبدالله المالي'
  ),
  al_murooj: st('알무루즈', 'Al Murooj', 'アルムルージュ', '穆鲁吉', '穆魯吉', 'Эль-Мурудж', 'Al Murooj', 'अल मुरूज', 'Al Murooj', 'อัลมุรูจ', 'Al Murooj', 'المروج'),
  kfd2: st('킹 파흐드 지구 2', 'King Fahad District 2', 'キング・ファハド地区2', '法赫德国王区2', '法赫德國王區2', 'Район короля Фахда 2', 'König-Fahd-Viertel 2', 'किंग फ़हद ज़िला 2', 'Distrito Rey Fahd 2', 'ย่านคิงฟะฮัด 2', 'Quartier du Roi-Fahd 2', 'حي الملك فهد 2'),
  stc: full(
    st('STC', 'STC', 'STC', 'STC', 'STC', 'STC', 'STC', 'STC', 'STC', 'STC', 'STC', 'إس تي سي'),
    'STC(옛 올라야)', 'STC (formerly Olaya)', 'STC(旧オラヤ)', 'STC(原奥拉雅)', 'STC(原奧拉雅)', 'STC (бывш. Олая)', 'STC (ehemals Olaya)', 'STC (पूर्व में ओलाया)', 'STC (antes Olaya)', 'STC (เดิมชื่อโอลายา)', 'STC (anciennement Olaya)', 'إس تي سي (العليا سابقًا)'
  ),
  al_wurud_2: st('알우루드 2', 'Al Wurud 2', 'アルウルード2', '沃鲁德2', '沃魯德2', 'Эль-Вуруд 2', 'Al Wurud 2', 'अल वुरूद 2', 'Al Wurud 2', 'อัลวุรูด 2', 'Al Wurud 2', 'الورود 2'),
  al_urubah: full(
    st('알우루바', 'Al Urubah', 'アルウルーバ', '乌鲁巴', '烏魯巴', 'Эль-Уруба', 'Al Urubah', 'अल उरूबा', 'Al Urubah', 'อัลอุรูบะฮ์', 'Al Urubah', 'العروبة'),
    '알우루바·킹덤 센터', 'Al Urubah · Kingdom Centre', 'アルウルーバ・キングダムセンター', '乌鲁巴·王国中心', '烏魯巴·王國中心', 'Эль-Уруба · Кингдом-центр', 'Al Urubah · Kingdom Centre', 'अल उरूबा · किंगडम सेंटर', 'Al Urubah · Kingdom Centre', 'อัลอุรูบะฮ์ · คิงดอมเซ็นเตอร์', 'Al Urubah · Kingdom Centre', 'العروبة · برج المملكة'
  ),
  kf_library: full(
    st('킹 파흐드 도서관', 'King Fahad Library', 'キング・ファハド図書館', '法赫德国王图书馆', '法赫德國王圖書館', 'Библиотека короля Фахда', 'König-Fahd-Bibliothek', 'किंग फ़हद पुस्तकालय', 'Biblioteca Rey Fahd', 'หอสมุดคิงฟะฮัด', 'Bibliothèque du Roi-Fahd', 'مكتبة الملك فهد'),
    '킹 파흐드 국립도서관', 'King Fahad National Library', 'キング・ファハド国立図書館', '法赫德国王国家图书馆', '法赫德國王國家圖書館', 'Национальная библиотека короля Фахда', 'König-Fahd-Nationalbibliothek', 'किंग फ़हद राष्ट्रीय पुस्तकालय', 'Biblioteca Nacional Rey Fahd', 'หอสมุดแห่งชาติคิงฟะฮัด', 'Bibliothèque nationale du Roi-Fahd', 'مكتبة الملك فهد الوطنية'
  ),
  moi: st('내무부', 'Ministry of Interior', '内務省', '内政部', '內政部', 'Министерство внутренних дел', 'Innenministerium', 'गृह मंत्रालय', 'Ministerio del Interior', 'กระทรวงมหาดไทย', "Ministère de l'Intérieur", 'وزارة الداخلية'),
  al_murabba: st('알무라바', 'Al Murabba', 'アルムラッバ', '穆拉巴', '穆拉巴', 'Эль-Мурабба', 'Al Murabba', 'अल मुरब्बा', 'Al Murabba', 'อัลมุรับบะอ์', 'Al Murabba', 'المربع'),
  national_museum: full(
    st('국립박물관', 'National Museum', '国立博物館', '国家博物馆', '國家博物館', 'Национальный музей', 'Nationalmuseum', 'राष्ट्रीय संग्रहालय', 'Museo Nacional', 'พิพิธภัณฑ์แห่งชาติ', 'Musée national', 'المتحف الوطني'),
    '국립박물관·무라바 궁', 'National Museum · Murabba Palace', '国立博物館・ムラッバ宮殿', '国家博物馆·穆拉巴宫', '國家博物館·穆拉巴宮', 'Национальный музей · Дворец Мурабба', 'Nationalmuseum · Murabba-Palast', 'राष्ट्रीय संग्रहालय · मुरब्बा महल', 'Museo Nacional · Palacio de Murabba', 'พิพิธภัณฑ์แห่งชาติ · พระราชวังมุรับบะอ์', 'Musée national · Palais de Murabba', 'المتحف الوطني · قصر المربع'
  ),
  qasr_al_hokm: full(
    st('까스르 알후큼', 'Qasr Al Hokm', 'カスル・アルフクム', '胡克姆宫', '胡克姆宮', 'Каср аль-Хукм', 'Qasr Al Hokm', 'क़स्र अल हुक्म', 'Qasr Al Hokm', 'กัสร์อัลฮุกม์', 'Qasr Al Hokm', 'قصر الحكم'),
    '까스르 알후큼·마스막 요새', 'Qasr Al Hokm · Masmak Fortress', 'カスル・アルフクム・マスマク城', '胡克姆宫·马斯马克堡', '胡克姆宮·馬斯馬克堡', 'Каср аль-Хукм · Крепость Масмак', 'Qasr Al Hokm · Festung Masmak', 'क़स्र अल हुक्म · मसमक क़िला', 'Qasr Al Hokm · Fortaleza de Masmak', 'กัสร์อัลฮุกม์ · ป้อมมัสมัก', 'Qasr Al Hokm · Fort de Masmak', 'قصر الحكم · قصر المصمك'
  ),
  // Cells — ring, Orange Line
  al_hilla: st('알힐라', 'Al Hilla', 'アルヒッラ', '希拉', '希拉', 'Эль-Хилла', 'Al Hilla', 'अल हिल्ला', 'Al Hilla', 'อัลฮิลละฮ์', 'Al Hilla', 'الحلة'),
  as_salhiyah: st('앗살히야', 'As Salhiyah', 'アッサーリヒーヤ', '萨利希耶', '薩利希耶', 'Эс-Салихия', 'As Salhiyah', 'अस सालिहिया', 'As Salhiyah', 'อัสซอลิฮิยะฮ์', 'As Salhiyah', 'الصالحية'),
  railway: full(
    st('철도역', 'Railway', '鉄道駅', '铁路', '鐵路', 'Вокзал', 'Bahnhof', 'रेलवे स्टेशन', 'Ferrocarril', 'ทางรถไฟ', 'Gare', 'سكة الحديد'),
    '리야드 철도역', 'Riyadh Railway Station', 'リヤド鉄道駅', '利雅得火车站', '利雅德火車站', 'Железнодорожный вокзал Эр-Рияда', 'Bahnhof Riad', 'रियाद रेलवे स्टेशन', 'Estación de tren de Riad', 'สถานีรถไฟริยาด', 'Gare de Riyad', 'سكة الحديد · محطة قطار الرياض'
  ),
  al_malaz: st('알말라즈', 'Al Malaz', 'アルマラーズ', '马拉兹', '馬拉茲', 'Эль-Малаз', 'Al Malaz', 'अल मलाज़', 'Al Malaz', 'อัลมะลาซ', 'Al Malaz', 'الملز'),
  jarir: st('자리르 지구', 'Jarir District', 'ジャリール地区', '贾里尔区', '賈里爾區', 'Район Джарир', 'Jarir-Viertel', 'जरीर ज़िला', 'Distrito Jarir', 'ย่านจารีร', 'Quartier Jarir', 'حي جرير'),
  al_rajhi: full(
    st('알라지히 모스크', 'Al Rajhi Mosque', 'アルラージヒ・モスク', '拉吉希清真寺', '拉吉希清真寺', 'Мечеть Аль-Раджхи', 'Al-Rajhi-Moschee', 'अल राजही मस्जिद', 'Mezquita Al Rajhi', 'มัสยิดอัลราจฮี', 'Mosquée Al Rajhi', 'جامع الراجحي'),
    '알라지히 대모스크', 'Al Rajhi Grand Mosque', 'アルラージヒ大モスク', '拉吉希大清真寺', '拉吉希大清真寺', 'Большая мечеть Аль-Раджхи', 'Große Al-Rajhi-Moschee', 'अल राजही जामा मस्जिद', 'Gran Mezquita Al Rajhi', 'มัสยิดใหญ่อัลราจฮี', 'Grande Mosquée Al Rajhi', 'جامع الراجحي'
  ),
  harun_ar_rashid: enFull(
    st('하룬 아르라시드로', 'Harun Ar Rashid Rd', 'ハールーン・アッラシード通り', '哈伦·拉希德路', '哈倫·拉希德路', 'Улица Харуна ар-Рашида', 'Harun-ar-Raschid-Straße', 'हारून अल रशीद रोड', 'Avenida Harún al-Rashid', 'ถนนฮารูนอัรรอชีด', 'Route Haroun al-Rachid', 'طريق هارون الرشيد'),
    'Harun Ar Rashid Road'
  ),
  an_naseem: st('안나심', 'An Naseem', 'アンナシーム', '纳西姆', '納西姆', 'Эн-Насим', 'An Naseem', 'अन नसीम', 'An Naseem', 'อันนะซีม', 'An Naseem', 'النسيم'),
  // Cells — ring, Purple Line (Yellow shares SABIC → KAFD)
  as_salam: st('앗살람', 'As Salam', 'アッサラーム', '萨拉姆', '薩拉姆', 'Эс-Салам', 'As Salam', 'अस सलाम', 'As Salam', 'อัสสลาม', 'As Salam', 'السلام'),
  khurais: enFull(
    st('쿠라이스로', 'Khurais Rd', 'フライス通り', '胡赖斯路', '胡賴斯路', 'Улица Хурайс', 'Khurais-Straße', 'ख़ुरैस रोड', 'Avenida Khurais', 'ถนนคุรัยส์', 'Route de Khurais', 'طريق خريص'),
    'Khurais Road'
  ),
  al_andalus: st('알안달루스', 'Al Andalus', 'アルアンダルス', '安达卢斯', '安達盧斯', 'Эль-Андалус', 'Al Andalus', 'अल अंदलुस', 'Al Andalus', 'อัลอันดะลุส', 'Al Andalus', 'الأندلس'),
  al_hamra: st('알함라', 'Al Hamra', 'アルハムラ', '哈姆拉', '哈姆拉', 'Эль-Хамра', 'Al Hamra', 'अल हमरा', 'Al Hamra', 'อัลฮัมรออ์', 'Al Hamra', 'الحمراء'),
  al_yarmuk: st('알야르무크', 'Al Yarmuk', 'アルヤルムーク', '雅尔穆克', '雅爾穆克', 'Эль-Ярмук', 'Al Yarmuk', 'अल यरमूक', 'Al Yarmuk', 'อัลยัรมูก', 'Al Yarmuk', 'اليرموك'),
  granada: st('그라나다', 'Granada', 'グラナダ', '格拉纳达', '格拉納達', 'Гранада', 'Granada', 'ग्रेनाडा', 'Granada', 'กรานาดา', 'Granada', 'غرناطة'),
  uthman: enFull(
    st('우스만 빈 아판로', 'Uthman Bin Affan Rd', 'ウスマーン・ビン・アッファーン通り', '奥斯曼·本·阿凡路', '奧斯曼·本·阿凡路', 'Улица Усмана ибн Аффана', 'Uthman-bin-Affan-Straße', 'उस्मान बिन अफ़्फ़ान रोड', 'Avenida Uthman bin Affan', 'ถนนอุษมานบินอัฟฟาน', 'Route Othmân ibn Affân', 'طريق عثمان بن عفان'),
    'Uthman Bin Affan Road'
  ),
  ar_rabi: st('아르라비', 'Ar Rabi', 'アッラビーウ', '拉比', '拉比', 'Эр-Раби', 'Ar Rabi', 'अर रबी', 'Ar Rabi', 'อัรรอบีอ์', 'Ar Rabi', 'الربيع'),
  // Cells — Red Line
  al_wurud: st('알우루드', 'Al Wurud', 'アルウルード', '沃鲁德', '沃魯德', 'Эль-Вуруд', 'Al Wurud', 'अल वुरूद', 'Al Wurud', 'อัลวุรูด', 'Al Wurud', 'الورود'),
  king_abdulaziz_rd: enFull(
    st('킹 압둘아지즈로', 'King Abdulaziz Rd', 'キング・アブドゥルアズィーズ通り', '阿卜杜勒阿齐兹国王路', '阿卜杜勒阿齊茲國王路', 'Улица короля Абдул-Азиза', 'König-Abdulaziz-Straße', 'किंग अब्दुलअज़ीज़ रोड', 'Avenida Rey Abdulaziz', 'ถนนคิงอับดุลอะซีซ', 'Route du Roi-Abdelaziz', 'طريق الملك عبدالعزيز'),
    'King Abdulaziz Road'
  ),
  moe: st('교육부', 'Ministry of Education', '教育省', '教育部', '教育部', 'Министерство образования', 'Bildungsministerium', 'शिक्षा मंत्रालय', 'Ministerio de Educación', 'กระทรวงศึกษาธิการ', "Ministère de l'Éducation", 'وزارة التعليم'),
  an_nuzhah: st('안누즈하', 'An Nuzhah', 'アンヌズハ', '努兹哈', '努茲哈', 'Эн-Нузха', 'An Nuzhah', 'अन नुज़हा', 'An Nuzhah', 'อันนุซฮะฮ์', 'An Nuzhah', 'النزهة'),
  exhibition: st('리야드 전시센터', 'Riyadh Exhibition Center', 'リヤド展示センター', '利雅得展览中心', '利雅德展覽中心', 'Выставочный центр Эр-Рияда', 'Messezentrum Riad', 'रियाद प्रदर्शनी केंद्र', 'Centro de Exposiciones de Riad', 'ศูนย์นิทรรศการริยาด', 'Centre des expositions de Riyad', 'مركز الرياض للمعارض'),
  kbw: enFull(
    st('칼리드 빈 알왈리드로', 'Khalid Bin Alwaleed Rd', 'ハーリド・ビン・アルワリード通り', '哈立德·本·瓦利德路', '哈立德·本·瓦利德路', 'Улица Халида ибн аль-Валида', 'Khalid-bin-Alwaleed-Straße', 'ख़ालिद बिन अल-वलीद रोड', 'Avenida Khalid bin Alwaleed', 'ถนนคอลิดบินอัลวะลีด', 'Route Khalid ibn al-Walid', 'طريق خالد بن الوليد'),
    'Khalid Bin Alwaleed Road'
  ),
  // Cells — Green Line
  salahaddin: st('살라후딘', 'Salahaddin', 'サラーフッディーン', '萨拉丁', '薩拉丁', 'Салах-ад-Дин', 'Salahaddin', 'सलाहुद्दीन', 'Salahaddin', 'ซอลาฮุดดีน', 'Saladin', 'صلاح الدين'),
  sulimaniyah: st('앗술라이마니야', 'As Sulimaniyah', 'アッスライマーニーヤ', '苏莱曼尼亚', '蘇萊曼尼亞', 'Эс-Сулеймания', 'As Sulimaniyah', 'अस सुलैमानिया', 'As Sulimaniyah', 'อัสสุไลมานิยะฮ์', 'As Sulimaniyah', 'السليمانية'),
  abu_dhabi_sq: st('아부다비 광장', 'Abu Dhabi Square', 'アブダビ広場', '阿布扎比广场', '阿布達比廣場', 'Площадь Абу-Даби', 'Abu-Dhabi-Platz', 'अबू धाबी चौक', 'Plaza Abu Dabi', 'จัตุรัสอาบูดาบี', 'Place Abou Dabi', 'ميدان أبو ظبي'),
  officers_club: st('장교 클럽', 'Officers Club', '将校クラブ', '军官俱乐部', '軍官俱樂部', 'Офицерский клуб', 'Offiziersclub', 'ऑफ़िसर्स क्लब', 'Club de Oficiales', 'สโมสรนายทหาร', 'Club des officiers', 'نادي الضباط'),
  gosi: full(
    st('GOSI', 'GOSI', 'GOSI', 'GOSI', 'GOSI', 'GOSI', 'GOSI', 'GOSI', 'GOSI', 'GOSI', 'GOSI', 'التأمينات الاجتماعية'),
    '사회보험청(GOSI)', 'General Organization for Social Insurance (GOSI)', '社会保険庁(GOSI)', '社会保险总局(GOSI)', '社會保險總局(GOSI)', 'Главное управление социального страхования (GOSI)', 'Allgemeine Sozialversicherungsanstalt (GOSI)', 'सामान्य सामाजिक बीमा संगठन (GOSI)', 'Organización General de Seguros Sociales (GOSI)', 'องค์การประกันสังคมทั่วไป (GOSI)', 'Organisation générale des assurances sociales (GOSI)', 'المؤسسة العامة للتأمينات الاجتماعية'
  ),
  al_wizarat: full(
    st('알위자라트', 'Al Wizarat', 'アルウィザーラート', '维扎拉特', '維扎拉特', 'Эль-Визарат', 'Al Wizarat', 'अल विज़ारात', 'Al Wizarat', 'อัลวิซารอต', 'Al Wizarat', 'الوزارات'),
    '알위자라트(부처 거리)', 'Al Wizarat (Ministries)', 'アルウィザーラート(省庁街)', '维扎拉特(部委区)', '維扎拉特(部會區)', 'Эль-Визарат (министерства)', 'Al Wizarat (Ministerien)', 'अल विज़ारात (मंत्रालय)', 'Al Wizarat (Ministerios)', 'อัลวิซารอต (ย่านกระทรวง)', 'Al Wizarat (ministères)', 'الوزارات'
  ),
  mod: st('국방부', 'Ministry of Defense', '国防省', '国防部', '國防部', 'Министерство обороны', 'Verteidigungsministerium', 'रक्षा मंत्रालय', 'Ministerio de Defensa', 'กระทรวงกลาโหม', 'Ministère de la Défense', 'وزارة الدفاع'),
  mewa: full(
    st('환경수자원농업부', 'MEWA', '環境水農業省', '环境水利农业部', '環境水利農業部', 'Министерство окружающей среды', 'Umweltministerium', 'पर्यावरण मंत्रालय', 'Ministerio de Medio Ambiente', 'กระทรวงสิ่งแวดล้อม', "Ministère de l'Environnement", 'وزارة البيئة'),
    '환경·수자원·농업부', 'Ministry of Environment, Water and Agriculture', '環境・水・農業省', '环境、水利和农业部', '環境、水利和農業部', 'Министерство окружающей среды, водного и сельского хозяйства', 'Ministerium für Umwelt, Wasser und Landwirtschaft', 'पर्यावरण, जल और कृषि मंत्रालय', 'Ministerio de Medio Ambiente, Agua y Agricultura', 'กระทรวงสิ่งแวดล้อม น้ำ และการเกษตร', "Ministère de l'Environnement, de l'Eau et de l'Agriculture", 'وزارة البيئة والمياه والزراعة'
  ),
  mof: st('재무부', 'Ministry of Finance', '財務省', '财政部', '財政部', 'Министерство финансов', 'Finanzministerium', 'वित्त मंत्रालय', 'Ministerio de Finanzas', 'กระทรวงการคลัง', 'Ministère des Finances', 'وزارة المالية'),

  // 9 Omitted Dots — ring, Blue Line
  kfd1: st('킹 파흐드 지구', 'King Fahad District', 'キング・ファハド地区', '法赫德国王区', '法赫德國王區', 'Район короля Фахда', 'König-Fahd-Viertel', 'किंग फ़हद ज़िला', 'Distrito Rey Fahd', 'ย่านคิงฟะฮัด', 'Quartier du Roi-Fahd', 'حي الملك فهد'),
  alinma: st('알인마 은행', 'Alinma Bank', 'アルインマ銀行', '阿林马银行', '阿林馬銀行', 'Банк Алинма', 'Alinma Bank', 'अलइनमा बैंक', 'Alinma Bank', 'ธนาคารอัลอินมา', 'Alinma Bank', 'مصرف الإنماء'),
  albilad: st('알빌라드 은행', 'Bank Albilad', 'アルビラード銀行', '阿尔比拉德银行', '阿爾比拉德銀行', 'Банк Албилад', 'Bank Albilad', 'बैंक अलबिलाद', 'Bank Albilad', 'ธนาคารอัลบิลาด', 'Bank Albilad', 'بنك البلاد'),
  passport: st('여권청', 'Passport Department', '旅券局', '护照局', '護照局', 'Паспортное управление', 'Passbehörde', 'पासपोर्ट विभाग', 'Dirección de Pasaportes', 'กรมหนังสือเดินทาง', 'Direction des passeports', 'الجوازات'),
  al_batha: st('알바트하', "Al Bat'ha", 'アルバトハ', '巴塔', '巴塔', 'Эль-Батха', "Al Bat'ha", 'अल बतहा', "Al Bat'ha", 'อัลบัตฮา', "Al Bat'ha", 'البطحاء'),
  // Dots — ring, Orange Line
  al_margab: st('알마르가브', 'Al Margab', 'アルマルガブ', '马尔加布', '馬爾加布', 'Эль-Маргаб', 'Al Margab', 'अल मरगब', 'Al Margab', 'อัลมัรกับ', 'Al Margab', 'المرقب'),
  first_industrial: st('제1산업도시', 'First Industrial City', '第1工業都市', '第一工业城', '第一工業城', 'Первый промышленный город', 'Erste Industriestadt', 'प्रथम औद्योगिक नगर', 'Primera Ciudad Industrial', 'เมืองอุตสาหกรรมแห่งที่ 1', 'Première Cité industrielle', 'المدينة الصناعية الأولى'),
  // Dots — ring, Purple and Yellow Lines
  sabic: st('SABIC', 'SABIC', 'SABIC', 'SABIC', 'SABIC', 'SABIC', 'SABIC', 'SABIC', 'SABIC', 'SABIC', 'SABIC', 'سابك'),
  // Dots — Green Line
  ad_dhabab: st('앗다바브', 'Ad Dhabab', 'アッダバーブ', '达巴卜', '達巴卜', 'Эд-Дабаб', 'Ad Dhabab', 'अद दबाब', 'Ad Dhabab', 'อัดดะบาบ', 'Ad Dhabab', 'الضباب'),
};

/** Non-breaking space, as `formatCurrency` writes it between symbol, number and scale word */
const NB = '\u00a0';

/**
 * Card amount (core units, 1 unit = SAR 200,000) as each locale's currency formatter writes it, in
 * the order en, ja, zh-CN, zh-TW, ru, de, hi, es, th, fr, ar. Card amounts are multiples of 5 units,
 * so every million figure is a whole number.
 */
const money = (units: number): string[] => {
  const millions = units / 5;
  const man = (units * 20).toLocaleString('en-US');
  const hi =
    units >= 50
      ? `SAR${NB}${(units / 50).toLocaleString('en-IN')} करोड़`
      : `SAR${NB}${(units * 2).toLocaleString('en-IN')} लाख`;
  return [
    `SAR${NB}${millions}M`,
    `SAR${NB}${man}万`,
    `SAR${NB}${man}万`,
    `SAR${NB}${man}萬`,
    `${millions}${NB}млн${NB}SAR`,
    `${millions}${NB}Mio.${NB}SAR`,
    hi,
    `${millions}${NB}M${NB}SAR`,
    `SAR${NB}${millions} ล้าน`,
    `${millions}${NB}M${NB}SAR`,
    `${millions} مليون ر.س`,
  ];
};

/** French "jusqu'à …" target, with the article a French station name needs ("au Musée national") */
const FR_GOTO: Record<string, string> = {
  national_museum: 'au Musée national',
  kf_library: 'à la Bibliothèque du Roi-Fahd',
  railway: 'à la gare de Riyad',
};

/** Korean "(으)로" after a station name */
const koRo = (word: string): string => {
  const code = word.charCodeAt(word.length - 1);
  if (code < 0xac00 || code > 0xd7a3) return `${word}로`;
  const jong = (code - 0xac00) % 28;
  return `${word}${jong === 0 || jong === 8 ? '로' : '으로'}`;
};

/** Korean object particle after a number read in Sino-Korean (100을, 115를) */
const koEul = (n: number): string => ([2, 4, 5, 9].includes(n % 10) ? '를' : '을');

const T = {
  settle: (): L12 => [
    '운임 정산을 한 번 더 받는다',
    'Receive an extra fare settlement immediately.',
    '運賃精算をもう1回受け取る。',
    '额外领取一次票款结算。',
    '額外領取一次票款結算。',
    'Получите дополнительную выплату сборов немедленно.',
    'Erhalte sofort eine zusätzliche Fahrgeldabrechnung.',
    'तुरंत एक अतिरिक्त किराया निपटान प्राप्त करें।',
    'Cobra de inmediato una liquidación de tarifas adicional.',
    'รับรายได้ค่าโดยสารเพิ่มอีก 1 รอบทันที',
    'Recevez immédiatement un règlement des recettes supplémentaire.',
    'احصل فورًا على تسوية أجرة إضافية واحدة',
  ],
  /** Advance to a station, named as that locale names it in `RIYADH_STATION_I18N` */
  goto: (stationId: string): L12 => {
    const n = LOCALES.map((loc) => RIYADH_STATION_I18N[stationId][loc]?.name ?? '');
    return [
      `${koRo(n[0])} 간다. 운영사가 있으면 사용료를 낸다`,
      `Advance to ${n[1]}. Pay rent if operated by another player.`,
      `${n[2]}へ移動する。運営社がいれば使用料を支払う。`,
      `前往${n[3]}站。如有运营方须支付使用费。`,
      `前往${n[4]}站。如有營運方須支付使用費。`,
      `Перейдите на ${n[5]}. Если есть оператор, заплатите сбор.`,
      `Rücke nach ${n[6]} vor. Zahle Gebühr, falls vergeben.`,
      `${n[7]} पर जाएँ। यदि किसी का है तो किराया दें।`,
      `Avanza hasta ${n[8]}. Si tiene operador, paga la tarifa.`,
      `ไปที่สถานี${n[9]} หากมีผู้เดินรถ ให้จ่ายค่าใช้สถานี`,
      `Avancez jusqu'${FR_GOTO[stationId] ?? `à ${n[10]}`}. S'il y a un exploitant, payez la redevance.`,
      `انتقل إلى محطة ${n[11]}. إن كان لها مشغّل فادفع رسوم الاستخدام`,
    ];
  },
  hub: (): L12 => [
    '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배',
    'Advance to the nearest Transfer Hub. Pay 2× rent if owned.',
    '最寄りの乗換ハブへ移動する。運営社がいれば使用料2倍。',
    '前往最近的换乘枢纽。如有运营方须支付2倍使用费。',
    '前往最近的轉乘樞紐。如有營運方須支付2倍使用費。',
    'Перейдите к ближайшему узлу пересадки. Сбор вдвойне.',
    'Rücke zum nächsten Knoten vor. Zahle doppelte Gebühr.',
    'निकटतम ट्रांसफ़र हब पर जाएँ। मालिक होने पर दोगुना किराया दें।',
    'Avanza hasta el nodo de transbordo más cercano. Si tiene operador, paga el doble de la tarifa.',
    'ไปยังสถานีชุมทางที่ใกล้ที่สุด หากมีผู้เดินรถ จ่ายค่าใช้สถานี 2 เท่า',
    "Avancez jusqu'au pôle d'échanges le plus proche. S'il y a un exploitant, payez le double de la redevance.",
    'انتقل إلى أقرب محطة تبادل. إن كان لها مشغّل فادفع ضعف رسوم الاستخدام',
  ],
  landmark: (): L12 => [
    '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10',
    'Advance to the nearest Landmark. If owned, pay dice sum × 10.',
    '最寄りの名所へ移動する。運営社がいればサイコロ合計×10を支払う。',
    '前往最近的地标站。如有运营方须支付骰子点数×10。',
    '前往最近的地標站。如有營運方須支付骰子點數×10。',
    'Перейдите к ближайшей достопримечательности. Оплата: кубики × 10.',
    'Rücke zum nächsten Wahrzeichen vor. Zahle Augensumme × 10.',
    'निकटतम लैंडमार्क पर जाएँ। मालिक होने पर पासे का योग × 10 दें।',
    'Avanza hasta el lugar emblemático más cercano. Si tiene operador, paga la suma de los dados × 10.',
    'ไปยังแลนด์มาร์กที่ใกล้ที่สุด หากมีผู้เดินรถ จ่ายผลรวมลูกเต๋า × 10',
    "Avancez jusqu'au site emblématique le plus proche. S'il y a un exploitant, payez la somme des dés × 10.",
    'انتقل إلى أقرب معلم. إن كان له مشغّل فادفع مجموع النرد × 10',
  ],
  free: (): L12 => [
    '운행 재개권. 가지고 있다가 운행 정지 때 쓴다',
    'Service Resume Pass. Keep until needed to leave suspension.',
    '運行再開権。運行停止時に使用できる。',
    '复运通行证。停运时可使用。',
    '復運通行證。停運時可使用。',
    'Пропуск возобновления. Сохраните до приостановки.',
    'Freigabeschein. Für eine Betriebssperre aufheben.',
    'सेवा बहाली पास। निलंबन हटने तक सुरक्षित रखें।',
    'Pase de reanudación. Consérvalo hasta necesitarlo para salir de una suspensión.',
    'บัตรกลับมาเดินรถ เก็บไว้ใช้เมื่อถูกระงับการเดินรถ',
    "Laissez-passer de reprise. Conservez-le pour sortir d'une suspension de service.",
    'تصريح الاستئناف. احتفظ به لاستخدامه عند إيقاف الخدمة',
  ],
  back3: (): L12 => [
    '지나온 길로 3걸음 되돌아간다',
    'Move back 3 stations along your recent trail.',
    '通ってきた道を3駅分戻る。',
    '沿途后退3站。',
    '沿途後退3站。',
    'Вернитесь на 3 станции назад по маршруту.',
    'Gehe 3 Stationen auf deiner Strecke zurück.',
    'अपने हाल के मार्ग पर 3 स्टेशन पीछे जाएँ।',
    'Retrocede 3 estaciones por tu recorrido reciente.',
    'ถอยกลับไปตามทางเดิม 3 ช่อง',
    'Reculez de 3 stations sur votre trajet récent.',
    'ارجع 3 محطات في الطريق الذي جئت منه',
  ],
  jail: (): L12 => [
    '운행 정지',
    'Service Suspended.',
    '運行停止。',
    '暂停运营。',
    '暫停營運。',
    'Движение приостановлено.',
    'Betrieb ausgesetzt.',
    'सेवा निलंबित।',
    'Servicio suspendido.',
    'ระงับการเดินรถ',
    'Service suspendu.',
    'إيقاف الخدمة',
  ],
  collect: (units: number): L12 => {
    const m = money(units);
    return [
      `${units}단위를 받는다`,
      `Collect ${m[0]}.`,
      `${m[1]}を受け取る。`,
      `获得${m[2]}。`,
      `獲得${m[3]}。`,
      `Получите ${m[4]}.`,
      `Erhalte ${m[5]}.`,
      `${m[6]} प्राप्त करें।`,
      `Cobra ${m[7]}.`,
      `รับ ${m[8]}`,
      `Recevez ${m[9]}.`,
      `احصل على ${m[10]}`,
    ];
  },
  pay: (units: number): L12 => {
    const m = money(units);
    return [
      `${units}단위를 낸다`,
      `Pay ${m[0]}.`,
      `${m[1]}を支払う。`,
      `支付${m[2]}。`,
      `支付${m[3]}。`,
      `Заплатите ${m[4]}.`,
      `Zahle ${m[5]}.`,
      `${m[6]} दें।`,
      `Paga ${m[7]}.`,
      `จ่าย ${m[8]}`,
      `Payez ${m[9]}.`,
      `ادفع ${m[10]}`,
    ];
  },
  payEach: (units: number): L12 => {
    const m = money(units);
    return [
      `다른 운영사에 ${units}씩 낸다`,
      `Pay ${m[0]} to every other operator.`,
      `他の全運営社に${m[1]}ずつ支払う。`,
      `向其他每位运营方支付${m[2]}。`,
      `向其他每位營運方支付${m[3]}。`,
      `Заплатите по ${m[4]} каждому другому оператору.`,
      `Zahle jedem anderen Betreiber ${m[5]}.`,
      `अन्य प्रत्येक ऑपरेटर को ${m[6]} दें।`,
      `Paga ${m[7]} a cada otro operador.`,
      `จ่ายให้ผู้เดินรถรายอื่นรายละ ${m[8]}`,
      `Payez ${m[9]} à chaque autre exploitant.`,
      `ادفع ${m[10]} لكل مشغّل آخر`,
    ];
  },
  collectEach: (units: number): L12 => {
    const m = money(units);
    return [
      `다른 운영사들에게서 ${units}씩 받는다`,
      `Collect ${m[0]} from every other operator.`,
      `他の全運営社から${m[1]}ずつ受け取る。`,
      `向其他每位运营方收取${m[2]}。`,
      `向其他每位營運方收取${m[3]}。`,
      `Получите по ${m[4]} с каждого другого оператора.`,
      `Erhalte von jedem anderen Betreiber ${m[5]}.`,
      `अन्य प्रत्येक ऑपरेटर से ${m[6]} प्राप्त करें।`,
      `Cobra ${m[7]} de cada otro operador.`,
      `รับจากผู้เดินรถรายอื่นรายละ ${m[8]}`,
      `Recevez ${m[9]} de chaque autre exploitant.`,
      `احصل على ${m[10]} من كل مشغّل آخر`,
    ];
  },
  repairs: (level: number, complex: number): L12 => {
    const a = money(level);
    const b = money(complex);
    return [
      `시설 1단계마다 ${level}, 복합역사마다 ${complex}${koEul(complex)} 낸다`,
      `Pay ${a[0]} per facility level and ${b[0]} per complex.`,
      `施設1段階ごとに${a[1]}、複合駅ごとに${b[1]}を支払う。`,
      `每级设施支付${a[2]}，每座综合体支付${b[2]}。`,
      `每級設施支付${a[3]}，每座綜合體支付${b[3]}。`,
      `Заплатите ${a[4]} за уровень и ${b[4]} за комплекс.`,
      `Zahle ${a[5]} pro Stufe und ${b[5]} pro Komplex.`,
      `प्रति स्तर ${a[6]} और प्रति कॉम्प्लेक्स ${b[6]} दें।`,
      `Paga ${a[7]} por cada nivel de instalación y ${b[7]} por cada complejo.`,
      `จ่ายระดับการพัฒนาละ ${a[8]} และคอมเพล็กซ์ละ ${b[8]}`,
      `Payez ${a[9]} par niveau d'équipement et ${b[9]} par complexe.`,
      `ادفع ${a[10]} عن كل مستوى تطوير و ${b[10]} عن كل مجمّع`,
    ];
  },
};

/** `titles` and `texts` in `LOCALES` order (ko … ar) */
const card = (titles: L12, texts: L12): LocalizedText<{ title: string; text: string }> => {
  const out: LocalizedText<{ title: string; text: string }> = {};
  LOCALES.forEach((loc, i) => {
    out[loc] = { title: titles[i], text: texts[i] };
  });
  return out;
};

export const RIYADH_CARD_I18N: Record<string, LocalizedText<{ title: string; text: string }>> = {
  'rd-news-1': card(
    [
      '리야드 시즌 개막 심야 연장 운행',
      'Riyadh Season Opening Night Extended Service',
      'リヤド・シーズン開幕の深夜延長運転',
      '利雅得季开幕深夜延长运营',
      '利雅德季開幕深夜延長營運',
      'Продлённая работа в ночь открытия «Сезона Эр-Рияда»',
      'Verlängerter Nachtbetrieb zur Eröffnung der Riyadh Season',
      'रियाद सीज़न उद्घाटन पर देर रात तक सेवा',
      'Servicio nocturno ampliado por la apertura de Riyadh Season',
      'ขยายเวลาเดินรถคืนเปิดริยาดซีซัน',
      "Service de nuit prolongé pour l'ouverture de la Riyadh Season",
      'تمديد التشغيل ليلة افتتاح موسم الرياض',
    ],
    T.settle()
  ),
  'rd-news-2': card(
    [
      '건국 기념일 국립박물관 특별전',
      'Founding Day Exhibition at the National Museum',
      '建国記念日の国立博物館特別展',
      '建国日国家博物馆特展',
      '建國日國家博物館特展',
      'Выставка ко Дню основания в Национальном музее',
      'Sonderausstellung zum Gründungstag im Nationalmuseum',
      'स्थापना दिवस पर राष्ट्रीय संग्रहालय में विशेष प्रदर्शनी',
      'Exposición del Día de la Fundación en el Museo Nacional',
      'นิทรรศการพิเศษวันสถาปนาที่พิพิธภัณฑ์แห่งชาติ',
      'Exposition de la Journée de la fondation au Musée national',
      'معرض يوم التأسيس في المتحف الوطني',
    ],
    T.goto('national_museum')
  ),
  'rd-news-3': card(
    [
      '킹덤 센터 스카이브리지 야간 개장',
      'Kingdom Centre Sky Bridge Night Opening',
      'キングダムセンターのスカイブリッジ夜間営業',
      '王国中心天桥夜间开放',
      '王國中心天橋夜間開放',
      'Ночное открытие Небесного моста Кингдом-центра',
      'Nachtöffnung der Sky Bridge im Kingdom Centre',
      'किंगडम सेंटर स्काई ब्रिज रात्रि दर्शन',
      'Apertura nocturna del Sky Bridge del Kingdom Centre',
      'เปิดสกายบริดจ์คิงดอมเซ็นเตอร์ยามค่ำคืน',
      'Ouverture nocturne du Sky Bridge du Kingdom Centre',
      'افتتاح ليلي لجسر السماء في برج المملكة',
    ],
    T.goto('al_urubah')
  ),
  'rd-news-4': card(
    [
      '모래폭풍 경보로 버스 운행 중단',
      'Sandstorm Warning Halts Bus Service',
      '砂嵐警報でバス運休',
      '沙尘暴预警致公交停运',
      '沙塵暴預警致公車停駛',
      'Предупреждение о песчаной буре остановило автобусы',
      'Sandsturmwarnung legt Busverkehr lahm',
      'रेतीले तूफ़ान की चेतावनी से बस सेवा ठप',
      'Alerta de tormenta de arena detiene los autobuses',
      'เตือนภัยพายุทรายจนรถเมล์หยุดวิ่ง',
      'Une alerte tempête de sable arrête les bus',
      'تحذير من عاصفة رملية يوقف الحافلات',
    ],
    T.hub()
  ),
  'rd-news-5': card(
    [
      '겨울 폭우로 지하차도 침수',
      'Winter Downpour Floods the Underpasses',
      '冬の豪雨でアンダーパス冠水',
      '冬季暴雨致地下通道淹水',
      '冬季暴雨致地下道淹水',
      'Зимний ливень затопил подземные проезды',
      'Winterlicher Starkregen flutet die Unterführungen',
      'सर्दियों की मूसलाधार बारिश से अंडरपास जलमग्न',
      'Lluvias de invierno inundan los pasos inferiores',
      'ฝนตกหนักฤดูหนาวทำให้อุโมงค์ลอดน้ำท่วม',
      "Les pluies d'hiver inondent les passages souterrains",
      'أمطار الشتاء الغزيرة تُغرق الأنفاق',
    ],
    T.hub()
  ),
  'rd-news-6': card(
    [
      '누르 리야드 빛 축제',
      'Noor Riyadh Festival of Light',
      'ヌール・リヤド光の祭典',
      '努尔利雅得灯光节',
      '努爾利雅德燈光節',
      'Фестиваль света «Нур Эр-Рияд»',
      'Lichtfestival Noor Riyadh',
      'नूर रियाद प्रकाश उत्सव',
      'Festival de luz Noor Riyadh',
      'เทศกาลแสงนูร์ริยาด',
      'Festival des lumières Noor Riyadh',
      'مهرجان نور الرياض',
    ],
    T.landmark()
  ),
  'rd-news-7': card(
    [
      '디리야 전기차 레이스 광고 계약',
      'Diriyah E-Prix Ad Deal',
      'ディルイーヤEプリ広告契約',
      '德拉伊耶电动方程式赛广告签约',
      '德拉伊耶電動方程式賽廣告簽約',
      'Рекламный контракт с гонкой электромобилей в Эд-Дирии',
      'Werbevertrag mit dem Diriyah E-Prix',
      'दिरिया ई-प्री विज्ञापन अनुबंध',
      'Contrato publicitario con el E-Prix de Diriyah',
      'สัญญาโฆษณาการแข่งรถไฟฟ้าดิริยาห์',
      "Contrat publicitaire avec l'E-Prix de Diriyah",
      'عقد إعلاني مع سباق الدرعية للسيارات الكهربائية',
    ],
    T.collect(50)
  ),
  'rd-news-8': card(
    [
      '승강장 안전 캠페인 표창',
      'Platform Safety Campaign Award',
      'ホーム安全キャンペーン表彰',
      '站台安全宣传表彰',
      '月台安全宣導表揚',
      'Награда за кампанию безопасности на платформах',
      'Preis für Bahnsteig-Sicherheitskampagne',
      'प्लेटफ़ॉर्म सुरक्षा अभियान सम्मान',
      'Premio a la campaña de seguridad en andenes',
      'รางวัลรณรงค์ความปลอดภัยบนชานชาลา',
      'Prix de la campagne de sécurité sur les quais',
      'جائزة حملة السلامة على الأرصفة',
    ],
    T.free()
  ),
  'rd-news-9': card(
    [
      '리야드 마라톤 도로 통제로 우회',
      'Riyadh Marathon Road Closures Force a Detour',
      'リヤドマラソンの交通規制で迂回',
      '利雅得马拉松封路绕行',
      '利雅德馬拉松封路繞行',
      'Объезд из-за перекрытий на марафоне в Эр-Рияде',
      'Umleitung wegen Straßensperren beim Riad-Marathon',
      'रियाद मैराथन के कारण सड़कें बंद, मार्ग परिवर्तन',
      'Desvío por los cortes del Maratón de Riad',
      'เบี่ยงเส้นทางเพราะปิดถนนจัดริยาดมาราธอน',
      'Déviation due aux fermetures de routes du marathon de Riyad',
      'تحويل المسار بسبب إغلاق الطرق لماراثون الرياض',
    ],
    T.back3()
  ),
  'rd-news-10': card(
    [
      '변전소 정전으로 운행 중단',
      'Substation Outage Halts Service',
      '変電所の停電で運転見合わせ',
      '变电站停电暂停运营',
      '變電站停電暫停營運',
      'Отключение подстанции остановило движение',
      'Ausfall eines Umspannwerks legt Betrieb lahm',
      'सबस्टेशन में बिजली गुल होने से सेवा ठप',
      'Apagón en una subestación detiene el servicio',
      'สถานีไฟฟ้าย่อยขัดข้องจนต้องหยุดเดินรถ',
      'Une panne de sous-station interrompt le service',
      'انقطاع الكهرباء في محطة تحويل يوقف الخدمة',
    ],
    T.jail()
  ),
  'rd-news-11': card(
    [
      '선로·승강장 모래 제거 작업',
      'Sand Clearance on Tracks and Platforms',
      '線路・ホームの砂除去作業',
      '轨道与站台清沙作业',
      '軌道與月台清沙作業',
      'Очистка путей и платформ от песка',
      'Sandräumung an Gleisen und Bahnsteigen',
      'ट्रैक और प्लेटफ़ॉर्म से रेत हटाने का काम',
      'Retirada de arena en vías y andenes',
      'งานกำจัดทรายบนรางและชานชาลา',
      'Désensablement des voies et des quais',
      'إزالة الرمال عن القضبان والأرصفة',
    ],
    T.repairs(25, 100)
  ),
  'rd-news-12': card(
    [
      '북부 철도 신규 열차 투입',
      'New Trains on the North Railway',
      '北部鉄道に新型車両投入',
      '北方铁路新列车投入运营',
      '北方鐵路新列車投入營運',
      'Новые поезда на Северной железной дороге',
      'Neue Züge auf der Nordbahn',
      'उत्तरी रेलवे में नई ट्रेनें',
      'Nuevos trenes en el Ferrocarril del Norte',
      'เปิดใช้รถไฟขบวนใหม่บนทางรถไฟสายเหนือ',
      'Nouveaux trains sur le chemin de fer du Nord',
      'قطارات جديدة على سكة حديد الشمال',
    ],
    T.goto('railway')
  ),
  'rd-news-13': card(
    [
      '킹 파흐드 국립도서관 야간 개관',
      'King Fahad National Library Late Opening',
      'キング・ファハド国立図書館の夜間開館',
      '法赫德国王国家图书馆夜间开放',
      '法赫德國王國家圖書館夜間開放',
      'Вечерние часы Национальной библиотеки короля Фахда',
      'Abendöffnung der König-Fahd-Nationalbibliothek',
      'किंग फ़हद राष्ट्रीय पुस्तकालय देर रात तक खुला',
      'Apertura nocturna de la Biblioteca Nacional Rey Fahd',
      'หอสมุดแห่งชาติคิงฟะฮัดเปิดยามค่ำคืน',
      'Ouverture nocturne de la Bibliothèque nationale du Roi-Fahd',
      'افتتاح ليلي لمكتبة الملك فهد الوطنية',
    ],
    T.goto('kf_library')
  ),
  'rd-news-14': card(
    [
      '엑스포 2030 준비 교통 기금',
      'Expo 2030 Transport Fund',
      '万博2030準備の交通基金',
      '2030世博会筹备交通基金',
      '2030世博會籌備交通基金',
      'Транспортный фонд подготовки к «Экспо-2030»',
      'Verkehrsfonds für die Expo 2030',
      'एक्सपो 2030 तैयारी परिवहन निधि',
      'Fondo de transporte para la Expo 2030',
      'กองทุนการขนส่งเตรียมงานเอ็กซ์โป 2030',
      "Fonds des transports pour l'Expo 2030",
      'صندوق النقل للاستعداد لإكسبو 2030',
    ],
    T.collect(150)
  ),
  'rd-news-15': card(
    [
      '걸프 교통 협의회 의장 선출',
      'Elected Gulf Transport Council Chair',
      '湾岸交通協議会議長に選出',
      '当选海湾交通理事会主席',
      '當選海灣交通理事會主席',
      'Избран главой Совета по транспорту стран Залива',
      'Vorsitz im Golf-Verkehrsrat',
      'खाड़ी परिवहन परिषद अध्यक्ष निर्वाचित',
      'Elegido presidente del Consejo de Transporte del Golfo',
      'ได้รับเลือกเป็นประธานสภาการขนส่งอ่าวอาหรับ',
      'Élu président du conseil des transports du Golfe',
      'انتخابك رئيسًا لمجلس النقل الخليجي',
    ],
    T.payEach(50)
  ),
  'rd-news-16': card(
    [
      '열차 안 음식 섭취 과태료',
      'Fine for Eating on Board',
      '車内飲食の過料',
      '车厢内进食罚款',
      '車廂內飲食罰款',
      'Штраф за еду в поезде',
      'Bußgeld wegen Essens im Zug',
      'ट्रेन में खाना खाने पर जुर्माना',
      'Multa por comer a bordo',
      'ค่าปรับรับประทานอาหารบนรถไฟ',
      'Amende pour avoir mangé à bord',
      'غرامة تناول الطعام داخل القطار',
    ],
    T.pay(15)
  ),
  'rd-notice-1': card(
    [
      '통합 교통카드 정산',
      'Integrated Mobility Card Settlement',
      '交通ICカード統合精算',
      '交通卡统一结算',
      '交通卡統一結算',
      'Расчёт по единой транспортной карте',
      'Abrechnung der integrierten Mobilitätskarte',
      'एकीकृत मोबिलिटी कार्ड निपटान',
      'Liquidación de la tarjeta de movilidad integrada',
      'สรุปยอดบัตรเดินทางร่วม',
      'Règlement de la carte de mobilité intégrée',
      'تسوية بطاقة التنقل الموحدة',
    ],
    T.settle()
  ),
  'rd-notice-2': card(
    [
      '교통카드 운임 환급',
      'Transit Card Fare Refund',
      '交通カード運賃払い戻し',
      '交通卡票款退还',
      '交通卡票款退還',
      'Возврат платы по транспортной карте',
      'Fahrgelderstattung auf der Verkehrskarte',
      'ट्रांज़िट कार्ड किराया वापसी',
      'Reembolso de tarifa en la tarjeta',
      'เงินคืนค่าโดยสารในบัตรเดินทาง',
      'Remboursement de trajets sur la carte de transport',
      'استرداد أجرة بطاقة النقل',
    ],
    T.collect(200)
  ),
  'rd-notice-3': card(
    [
      '전 노선 정밀 안전 점검',
      'Network-Wide Safety Inspection',
      '全線精密安全点検',
      '全线精密安全检查',
      '全線精密安全檢查',
      'Полная проверка безопасности сети',
      'Sicherheitsprüfung im ganzen Netz',
      'पूरे नेटवर्क की सुरक्षा जाँच',
      'Inspección de seguridad en toda la red',
      'ตรวจสอบความปลอดภัยทั่วทั้งระบบ',
      'Inspection de sécurité sur tout le réseau',
      'فحص سلامة شامل للشبكة',
    ],
    T.pay(50)
  ),
  'rd-notice-4': card(
    [
      '역사 상업 임대권 매각',
      'Station Retail Leases Sold',
      '駅構内テナント権の売却',
      '车站商铺租赁权出售',
      '車站商鋪租賃權出售',
      'Продажа права аренды торговых площадей',
      'Verkauf von Ladenmietrechten im Bahnhof',
      'स्टेशन दुकान पट्टा अधिकार बिक्री',
      'Venta de concesiones comerciales en estaciones',
      'ขายสิทธิการเช่าพื้นที่ค้าปลีกในสถานี',
      'Vente des baux commerciaux en station',
      'بيع عقود إيجار المتاجر في المحطات',
    ],
    T.collect(50)
  ),
  'rd-notice-5': card(
    [
      '무사고 안전 표창',
      'Accident-Free Safety Award',
      '無事故安全表彰',
      '无事故安全表彰',
      '無事故安全表揚',
      'Награда за безаварийную работу',
      'Auszeichnung für unfallfreien Betrieb',
      'दुर्घटना-मुक्त सुरक्षा सम्मान',
      'Premio a la seguridad sin accidentes',
      'รางวัลความปลอดภัยไร้อุบัติเหตุ',
      'Distinction zéro accident',
      'جائزة السلامة لانعدام الحوادث',
    ],
    T.free()
  ),
  'rd-notice-6': card(
    [
      '특별 안전 감사',
      'Special Safety Audit',
      '特別安全監査',
      '特别安全审计',
      '特別安全稽核',
      'Внеплановый аудит безопасности',
      'Sonderprüfung der Sicherheit',
      'विशेष सुरक्षा ऑडिट',
      'Auditoría especial de seguridad',
      'ตรวจความปลอดภัยเป็นกรณีพิเศษ',
      'Audit spécial de sécurité',
      'تدقيق سلامة خاص',
    ],
    T.jail()
  ),
  'rd-notice-7': card(
    [
      '리야드 시즌 관광 수익 배분',
      'Riyadh Season Tourism Revenue Share',
      'リヤド・シーズン観光収益の配分',
      '利雅得季旅游收益分配',
      '利雅德季旅遊收益分配',
      'Доля доходов от туристов «Сезона Эр-Рияда»',
      'Anteil an den Tourismuseinnahmen der Riyadh Season',
      'रियाद सीज़न पर्यटन राजस्व हिस्सा',
      'Reparto de ingresos turísticos de Riyadh Season',
      'ส่วนแบ่งรายได้การท่องเที่ยวช่วงริยาดซีซัน',
      'Part des recettes touristiques de la Riyadh Season',
      'حصة من إيرادات السياحة في موسم الرياض',
    ],
    T.collect(100)
  ),
  'rd-notice-8': card(
    [
      '차량기지 태양광 전력 절감',
      'Depot Solar Power Savings',
      '車両基地の太陽光発電による節電',
      '车辆段太阳能节电',
      '車輛基地太陽能節電',
      'Экономия за счёт солнечных панелей в депо',
      'Stromersparnis durch Solaranlage im Depot',
      'डिपो में सौर ऊर्जा से बिजली बचत',
      'Ahorro con energía solar en las cocheras',
      'ประหยัดไฟด้วยพลังงานแสงอาทิตย์ที่ศูนย์ซ่อมบำรุง',
      'Économies grâce aux panneaux solaires du dépôt',
      'توفير الكهرباء بالطاقة الشمسية في المستودع',
    ],
    T.collect(20)
  ),
  'rd-notice-9': card(
    [
      '2024년 12월 1일 개통 기념일',
      'Opening Anniversary (1 December 2024)',
      '2024年12月1日開業記念日',
      '2024年12月1日开通纪念日',
      '2024年12月1日通車紀念日',
      'Годовщина открытия (1 декабря 2024)',
      'Jahrestag der Eröffnung (1. Dezember 2024)',
      'उद्घाटन वर्षगाँठ (1 दिसंबर 2024)',
      'Aniversario de la inauguración (1 de diciembre de 2024)',
      'วันครบรอบเปิดให้บริการ (1 ธันวาคม 2024)',
      'Anniversaire de la mise en service (1er décembre 2024)',
      'ذكرى الافتتاح (1 ديسمبر 2024)',
    ],
    T.collectEach(10)
  ),
  'rd-notice-10': card(
    [
      '철도 보험 만기 수령',
      'Rail Insurance Matures',
      '鉄道保険の満期受取',
      '铁路保险期满领取',
      '鐵路保險期滿領取',
      'Выплата по страховке железной дороги',
      'Auszahlung der Bahnversicherung',
      'रेल बीमा परिपक्वता भुगतान',
      'Vencimiento del seguro ferroviario',
      'ประกันภัยระบบรางครบกำหนด',
      "Échéance de l'assurance ferroviaire",
      'استحقاق تأمين السكك الحديدية',
    ],
    T.collect(100)
  ),
  'rd-notice-11': card(
    [
      '앗디라 구시가 외관 복원 분담금',
      'Ad Dirah Old Town Facade Restoration Levy',
      'アッディーラ旧市街の外観修復負担金',
      '迪拉老城外立面修复分摊费',
      '迪拉老城外立面修復分攤費',
      'Взнос на реставрацию фасадов старого города Эд-Дира',
      'Umlage für die Fassadensanierung der Altstadt Ad Dirah',
      'अद दीरा पुराने शहर के अग्रभाग जीर्णोद्धार का अंशदान',
      'Contribución a la restauración de fachadas del casco antiguo de Ad Dirah',
      'เงินสมทบบูรณะด้านหน้าอาคารย่านเมืองเก่าอัดดีราห์',
      "Contribution à la restauration des façades de la vieille ville d'Ad Dirah",
      'مساهمة في ترميم واجهات البلدة القديمة في الديرة',
    ],
    T.pay(100)
  ),
  'rd-notice-12': card(
    [
      '무인운전 관제사 교육',
      'Driverless Operations Controller Training',
      '無人運転の運行管理員研修',
      '无人驾驶调度员培训',
      '無人駕駛調度員培訓',
      'Обучение диспетчеров беспилотного движения',
      'Schulung für Fahrdienstleiter im fahrerlosen Betrieb',
      'चालक-रहित संचालन नियंत्रक प्रशिक्षण',
      'Formación de controladores de la conducción automática',
      'ฝึกอบรมผู้ควบคุมการเดินรถไร้คนขับ',
      'Formation des régulateurs de la conduite automatique',
      'تدريب مراقبي التشغيل الآلي دون سائق',
    ],
    T.pay(50)
  ),
  'rd-notice-13': card(
    [
      '심야 운행 자문료',
      'Night Service Consulting Fee',
      '深夜運行コンサルティング料',
      '夜间运营咨询费',
      '夜間營運諮詢費',
      'Гонорар за консультации по ночному движению',
      'Beraterhonorar für den Nachtverkehr',
      'रात्रि सेवा परामर्श शुल्क',
      'Honorarios de asesoría del servicio nocturno',
      'ค่าที่ปรึกษาการเดินรถช่วงกลางคืน',
      'Honoraires de conseil pour le service de nuit',
      'رسوم استشارات الخدمة الليلية',
    ],
    T.collect(25)
  ),
  'rd-notice-14': card(
    [
      '한여름 50℃ 대비 냉방 정비',
      'Air-Con Overhaul for 50 °C Summers',
      '真夏の50℃に備えた冷房整備',
      '盛夏50℃空调检修',
      '盛夏50℃空調檢修',
      'Ремонт кондиционеров к 50-градусной жаре',
      'Klimaanlagen-Wartung für 50 °C im Hochsommer',
      '50°C की गर्मी के लिए एसी मरम्मत',
      'Revisión del aire acondicionado para veranos de 50 °C',
      'ซ่อมบำรุงระบบปรับอากาศรับหน้าร้อน 50°C',
      'Révision de la climatisation pour des étés à 50 °C',
      'صيانة التكييف استعدادًا لحرارة 50 درجة مئوية',
    ],
    T.repairs(40, 115)
  ),
  'rd-notice-15': card(
    [
      '역사 건축 디자인상 2위',
      'Station Architecture Design Award, 2nd Place',
      '駅舎建築デザイン賞2位',
      '车站建筑设计奖第二名',
      '車站建築設計獎第二名',
      'Второе место за архитектуру станций',
      'Platz 2 beim Architekturpreis für Stationen',
      'स्टेशन वास्तुकला डिज़ाइन पुरस्कार में दूसरा स्थान',
      'Segundo lugar en el premio de arquitectura de estaciones',
      'รองชนะเลิศรางวัลออกแบบสถาปัตยกรรมสถานี',
      "2e place au prix d'architecture des stations",
      'المركز الثاني في جائزة تصميم عمارة المحطات',
    ],
    T.collect(10)
  ),
  'rd-notice-16': card(
    [
      '교통 기금 반환',
      'Transit Fund Refund',
      '交通基金の返還',
      '交通基金返还',
      '交通基金返還',
      'Возврат из транспортного фонда',
      'Rückzahlung aus dem Verkehrsfonds',
      'परिवहन निधि वापसी',
      'Reembolso del fondo de transporte',
      'เงินคืนจากกองทุนการขนส่ง',
      'Remboursement du fonds des transports',
      'استرداد من صندوق النقل',
    ],
    T.collect(100)
  ),
};

// ---- Portuguese (pt) ------------------------------------------------------------------------
const PT_LINES: Record<string, string> = {
  RING: 'Anel (Linhas Azul · Laranja · Roxa)',
  L2: 'Linha Vermelha',
  L5: 'Linha Verde',
};

const PT_SEGMENTS: Record<string, string> = {
  blue: 'Linha Azul',
  orange: 'Linha Laranja',
  purple: 'Linha Roxa',
  purple_yellow: 'Linhas Roxa e Amarela',
};

const PT_ZONES: Record<string, string> = {
  A: 'Ad Dirah',
  B: 'Distrito Rei Fahd',
  C: 'Granada · Ar Rabi',
  D: 'Ministérios do Sul',
  E: 'Al Wizarat',
  F: 'Olaya',
  G: 'Al Hamra',
  H: 'Al Malaz',
  I: 'Ar Rawdah',
  J: 'As Sulimaniyah',
  K: 'An Nuzhah',
  L: 'Al Wurud',
};

const PT_STATIONS: Record<string, string | readonly [string, string]> = {
  kafd: ['KAFD', 'Distrito Financeiro Rei Abdullah (KAFD)'],
  al_murooj: 'Al Murooj',
  kfd2: 'Distrito Rei Fahd 2',
  stc: ['STC', 'STC (antiga Olaya)'],
  al_wurud_2: 'Al Wurud 2',
  al_urubah: ['Al Urubah', 'Al Urubah · Kingdom Centre'],
  kf_library: ['Biblioteca Rei Fahd', 'Biblioteca Nacional Rei Fahd'],
  moi: 'Ministério do Interior',
  al_murabba: 'Al Murabba',
  national_museum: ['Museu Nacional', 'Museu Nacional · Palácio Murabba'],
  qasr_al_hokm: ['Qasr Al Hokm', 'Qasr Al Hokm · Fortaleza Masmak'],
  al_hilla: 'Al Hilla',
  as_salhiyah: 'As Salhiyah',
  railway: ['Ferroviária', 'Estação Ferroviária de Riad'],
  al_malaz: 'Al Malaz',
  jarir: 'Distrito Jarir',
  al_rajhi: ['Mesquita Al Rajhi', 'Grande Mesquita Al Rajhi'],
  harun_ar_rashid: 'Avenida Harun al-Rashid',
  an_naseem: 'An Naseem',
  as_salam: 'As Salam',
  khurais: 'Avenida Khurais',
  al_andalus: 'Al Andalus',
  al_hamra: 'Al Hamra',
  al_yarmuk: 'Al Yarmuk',
  granada: 'Granada',
  uthman: 'Avenida Uthman bin Affan',
  ar_rabi: 'Ar Rabi',
  al_wurud: 'Al Wurud',
  king_abdulaziz_rd: 'Avenida Rei Abdulaziz',
  moe: 'Ministério da Educação',
  an_nuzhah: 'An Nuzhah',
  exhibition: 'Centro de Exposições de Riad',
  kbw: 'Avenida Khalid bin Alwaleed',
  salahaddin: 'Saladino',
  sulimaniyah: 'As Sulimaniyah',
  abu_dhabi_sq: 'Praça Abu Dhabi',
  officers_club: 'Clube dos Oficiais',
  gosi: ['GOSI', 'Organização Geral de Seguros Sociais (GOSI)'],
  al_wizarat: ['Al Wizarat', 'Al Wizarat (Ministérios)'],
  mod: 'Ministério da Defesa',
  mewa: ['Ministério do Meio Ambiente', 'Ministério do Meio Ambiente, Água e Agricultura'],
  mof: 'Ministério das Finanças',
  kfd1: 'Distrito Rei Fahd',
  alinma: 'Alinma Bank',
  albilad: 'Bank Albilad',
  passport: 'Departamento de Passaportes',
  al_batha: "Al Bat'ha",
  al_margab: 'Al Margab',
  first_industrial: 'Primeira Cidade Industrial',
  sabic: 'SABIC',
  ad_dhabab: 'Ad Dhabab',
};

const PT_CARDS: Record<string, readonly [string, string]> = {
  'rd-news-1': ['Serviço noturno estendido na abertura da Riyadh Season', 'Receba imediatamente um repasse tarifário extra.'],
  'rd-news-2': ['Exposição do Dia da Fundação no Museu Nacional', 'Avance até o Museu Nacional. Se houver operadora, pague a taxa de uso.'],
  'rd-news-3': ['Abertura noturna da Sky Bridge do Kingdom Centre', 'Avance até Al Urubah. Se houver operadora, pague a taxa de uso.'],
  'rd-news-4': ['Alerta de tempestade de areia paralisa os ônibus', 'Avance até o polo de integração mais próximo. Se houver operadora, pague o dobro da taxa de uso.'],
  'rd-news-5': ['Chuvas de inverno inundam as passagens subterrâneas', 'Avance até o polo de integração mais próximo. Se houver operadora, pague o dobro da taxa de uso.'],
  'rd-news-6': ['Festival de luzes Noor Riyadh', 'Avance até o ponto turístico mais próximo. Se houver operadora, pague a soma dos dados × 10.'],
  'rd-news-7': ['Contrato publicitário com o E-Prix de Diriyah', 'Receba SAR 10 mi.'],
  'rd-news-8': ['Prêmio da campanha de segurança nas plataformas', 'Passe de retomada. Guarde-o para sair de uma suspensão de serviço.'],
  'rd-news-9': ['Desvio pelos bloqueios da Maratona de Riad', 'Volte 3 estações pelo trajeto percorrido.'],
  'rd-news-10': ['Pane em subestação paralisa o serviço', 'Serviço suspenso.'],
  'rd-news-11': ['Remoção de areia de trilhos e plataformas', 'Pague SAR 5 mi por nível de instalação e SAR 20 mi por complexo.'],
  'rd-news-12': ['Novos trens na Ferrovia Norte', 'Avance até a Ferroviária. Se houver operadora, pague a taxa de uso.'],
  'rd-news-13': ['Abertura noturna da Biblioteca Nacional Rei Fahd', 'Avance até a Biblioteca Rei Fahd. Se houver operadora, pague a taxa de uso.'],
  'rd-news-14': ['Fundo de transporte para a Expo 2030', 'Receba SAR 30 mi.'],
  'rd-news-15': ['Eleito presidente do Conselho de Transportes do Golfo', 'Pague SAR 10 mi a cada outra operadora.'],
  'rd-news-16': ['Multa por comer a bordo', 'Pague SAR 3 mi.'],
  'rd-notice-1': ['Repasse do cartão de mobilidade integrada', 'Receba imediatamente um repasse tarifário extra.'],
  'rd-notice-2': ['Reembolso de tarifas no cartão de transporte', 'Receba SAR 40 mi.'],
  'rd-notice-3': ['Inspeção de segurança em toda a rede', 'Pague SAR 10 mi.'],
  'rd-notice-4': ['Venda de concessões comerciais nas estações', 'Receba SAR 10 mi.'],
  'rd-notice-5': ['Prêmio de segurança sem acidentes', 'Passe de retomada. Guarde-o para sair de uma suspensão de serviço.'],
  'rd-notice-6': ['Auditoria especial de segurança', 'Serviço suspenso.'],
  'rd-notice-7': ['Participação na receita turística da Riyadh Season', 'Receba SAR 20 mi.'],
  'rd-notice-8': ['Economia com energia solar no pátio de manutenção', 'Receba SAR 4 mi.'],
  'rd-notice-9': ['Aniversário da inauguração (1º de dezembro de 2024)', 'Receba SAR 2 mi de cada outra operadora.'],
  'rd-notice-10': ['Vencimento do seguro ferroviário', 'Receba SAR 20 mi.'],
  'rd-notice-11': ['Contribuição para a restauração das fachadas do centro histórico de Ad Dirah', 'Pague SAR 20 mi.'],
  'rd-notice-12': ['Treinamento de controladores da operação sem condutor', 'Pague SAR 10 mi.'],
  'rd-notice-13': ['Honorários de consultoria do serviço noturno', 'Receba SAR 5 mi.'],
  'rd-notice-14': ['Revisão do ar-condicionado para verões de 50 °C', 'Pague SAR 8 mi por nível de instalação e SAR 23 mi por complexo.'],
  'rd-notice-15': ['Segundo lugar no prêmio de arquitetura de estações', 'Receba SAR 2 mi.'],
  'rd-notice-16': ['Reembolso do fundo de transporte', 'Receba SAR 20 mi.'],
};

addLocaleText(RIYADH_LINE_I18N, 'pt', PT_LINES, 'riyadh');
addLocaleText(RIYADH_SEGMENT_I18N, 'pt', PT_SEGMENTS, 'riyadh');
addLocaleText(RIYADH_ZONE_I18N, 'pt', PT_ZONES, 'riyadh');
addLocaleStationNames(RIYADH_STATION_I18N, 'pt', PT_STATIONS, 'riyadh');
addLocaleCards(RIYADH_CARD_I18N, 'pt', PT_CARDS, 'riyadh');

// ---- Italian (it) ---------------------------------------------------------------------------
const IT_LINES: Record<string, string> = {
  RING: 'Anello (linee Blu · Arancione · Viola)',
  L2: 'Linea Rossa',
  L5: 'Linea Verde',
};

const IT_SEGMENTS: Record<string, string> = {
  blue: 'Linea Blu',
  orange: 'Linea Arancione',
  purple: 'Linea Viola',
  purple_yellow: 'Linee Viola e Gialla',
};

const IT_ZONES: Record<string, string> = {
  A: 'Ad Dirah',
  B: 'Distretto Re Fahd',
  C: 'Granada · Ar Rabi',
  D: 'Ministeri del Sud',
  E: 'Al Wizarat',
  F: 'Olaya',
  G: 'Al Hamra',
  H: 'Al Malaz',
  I: 'Ar Rawdah',
  J: 'As Sulimaniyah',
  K: 'An Nuzhah',
  L: 'Al Wurud',
};

/** The English Latin-script names, with Italian for the generic words */
const IT_STATIONS: Record<string, string | readonly [string, string]> = {
  kafd: ['KAFD', 'Distretto finanziario Re Abdullah (KAFD)'],
  al_murooj: 'Al Murooj',
  kfd2: 'Distretto Re Fahd 2',
  stc: ['STC', 'STC (ex Olaya)'],
  al_wurud_2: 'Al Wurud 2',
  al_urubah: ['Al Urubah', 'Al Urubah · Kingdom Centre'],
  kf_library: ['Biblioteca Re Fahd', 'Biblioteca nazionale Re Fahd'],
  moi: "Ministero dell'Interno",
  al_murabba: 'Al Murabba',
  national_museum: ['Museo nazionale', 'Museo nazionale · Palazzo Murabba'],
  qasr_al_hokm: ['Qasr Al Hokm', 'Qasr Al Hokm · Fortezza Masmak'],
  al_hilla: 'Al Hilla',
  as_salhiyah: 'As Salhiyah',
  railway: ['Stazione ferroviaria', 'Stazione ferroviaria di Riad'],
  al_malaz: 'Al Malaz',
  jarir: 'Distretto Jarir',
  al_rajhi: ['Moschea Al Rajhi', 'Grande Moschea Al Rajhi'],
  harun_ar_rashid: 'Via Harun Ar Rashid',
  an_naseem: 'An Naseem',
  as_salam: 'As Salam',
  khurais: 'Via Khurais',
  al_andalus: 'Al Andalus',
  al_hamra: 'Al Hamra',
  al_yarmuk: 'Al Yarmuk',
  granada: 'Granada',
  uthman: 'Via Uthman Bin Affan',
  ar_rabi: 'Ar Rabi',
  al_wurud: 'Al Wurud',
  king_abdulaziz_rd: 'Via Re Abdulaziz',
  moe: "Ministero dell'Istruzione",
  an_nuzhah: 'An Nuzhah',
  exhibition: 'Centro fieristico di Riad',
  kbw: 'Via Khalid Bin Alwaleed',
  salahaddin: 'Saladino',
  sulimaniyah: 'As Sulimaniyah',
  abu_dhabi_sq: 'Piazza Abu Dhabi',
  officers_club: 'Circolo Ufficiali',
  gosi: ['GOSI', 'Ente generale per le assicurazioni sociali (GOSI)'],
  al_wizarat: ['Al Wizarat', 'Al Wizarat (Ministeri)'],
  mod: 'Ministero della Difesa',
  mewa: ['MEWA', "Ministero dell'Ambiente, dell'Acqua e dell'Agricoltura"],
  mof: 'Ministero delle Finanze',
  kfd1: 'Distretto Re Fahd',
  alinma: 'Alinma Bank',
  albilad: 'Bank Albilad',
  passport: 'Dipartimento Passaporti',
  al_batha: "Al Bat'ha",
  al_margab: 'Al Margab',
  first_industrial: 'Prima Città Industriale',
  sabic: 'SABIC',
  ad_dhabab: 'Ad Dhabab',
};

const IT_CARDS: Record<string, readonly [string, string]> = {
  'rd-news-1': ["Servizio notturno prolungato per l'apertura della Riyadh Season", 'Ricevi subito un incasso tariffario extra.'],
  'rd-news-2': ['Mostra del Giorno della Fondazione al Museo nazionale', "Vai al Museo nazionale. Se ha un operatore, paga il canone d'uso."],
  'rd-news-3': ['Apertura serale dello Sky Bridge del Kingdom Centre', "Vai a Al Urubah. Se ha un operatore, paga il canone d'uso."],
  'rd-news-4': ["L'allerta tempesta di sabbia ferma gli autobus", "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso."],
  'rd-news-5': ['Gli acquazzoni invernali allagano i sottopassi', "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso."],
  'rd-news-6': ['Festival delle luci Noor Riyadh', "Vai all'attrazione più vicina. Se ha un operatore, paga la somma dei dadi × 10."],
  'rd-news-7': ["Contratto pubblicitario con l'E-Prix di Diriyah", 'Ricevi 10 mln SAR.'],
  'rd-news-8': ['Premio per la campagna di sicurezza sulle banchine', 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.'],
  'rd-news-9': ['Deviazione per le strade chiuse della maratona di Riad', 'Torna indietro di 3 stazioni lungo il percorso fatto.'],
  'rd-news-10': ['Un guasto a una sottostazione blocca il servizio', 'Servizio sospeso.'],
  'rd-news-11': ['Rimozione della sabbia da binari e banchine', 'Paga 5 mln SAR per livello di impianto e 20 mln SAR per complesso.'],
  'rd-news-12': ['Nuovi treni sulla Ferrovia del Nord', "Vai alla Stazione ferroviaria. Se ha un operatore, paga il canone d'uso."],
  'rd-news-13': ['Apertura serale della Biblioteca nazionale Re Fahd', "Vai alla Biblioteca Re Fahd. Se ha un operatore, paga il canone d'uso."],
  'rd-news-14': ["Fondo trasporti per l'Expo 2030", 'Ricevi 30 mln SAR.'],
  'rd-news-15': ['Eletto presidente del Consiglio dei trasporti del Golfo', 'Paga 10 mln SAR a ciascun altro operatore.'],
  'rd-news-16': ['Multa per aver mangiato a bordo', 'Paga 3 mln SAR.'],
  'rd-notice-1': ['Incasso della carta di mobilità integrata', 'Ricevi subito un incasso tariffario extra.'],
  'rd-notice-2': ['Rimborso tariffe della carta trasporti', 'Ricevi 40 mln SAR.'],
  'rd-notice-3': ['Ispezione di sicurezza su tutta la rete', 'Paga 10 mln SAR.'],
  'rd-notice-4': ['Vendita delle concessioni commerciali nelle stazioni', 'Ricevi 10 mln SAR.'],
  'rd-notice-5': ['Premio sicurezza zero incidenti', 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.'],
  'rd-notice-6': ['Ispezione straordinaria di sicurezza', 'Servizio sospeso.'],
  'rd-notice-7': ['Quota dei ricavi turistici della Riyadh Season', 'Ricevi 20 mln SAR.'],
  'rd-notice-8': ['Risparmio con il fotovoltaico al deposito', 'Ricevi 4 mln SAR.'],
  'rd-notice-9': ["Anniversario dell'inaugurazione (1º dicembre 2024)", 'Ricevi 2 mln SAR da ciascun altro operatore.'],
  'rd-notice-10': ['Scadenza della polizza assicurativa ferroviaria', 'Ricevi 20 mln SAR.'],
  'rd-notice-11': ['Contributo per il restauro delle facciate del centro storico di Ad Dirah', 'Paga 20 mln SAR.'],
  'rd-notice-12': ['Formazione dei controllori della guida senza conducente', 'Paga 10 mln SAR.'],
  'rd-notice-13': ['Compenso di consulenza per il servizio notturno', 'Ricevi 5 mln SAR.'],
  'rd-notice-14': ["Revisione dell'aria condizionata per estati a 50 °C", 'Paga 8 mln SAR per livello di impianto e 23 mln SAR per complesso.'],
  'rd-notice-15': ['Secondo posto al premio di architettura delle stazioni', 'Ricevi 2 mln SAR.'],
  'rd-notice-16': ['Rimborso dal fondo trasporti', 'Ricevi 20 mln SAR.'],
};

addLocaleText(RIYADH_LINE_I18N, 'it', IT_LINES, 'riyadh');
addLocaleText(RIYADH_SEGMENT_I18N, 'it', IT_SEGMENTS, 'riyadh');
addLocaleText(RIYADH_ZONE_I18N, 'it', IT_ZONES, 'riyadh');
addLocaleStationNames(RIYADH_STATION_I18N, 'it', IT_STATIONS, 'riyadh');
addLocaleCards(RIYADH_CARD_I18N, 'it', IT_CARDS, 'riyadh');
