import { BgmAct, CityOperatorNames, LocaleCode, LocalizedText } from '../../core/types';
import { addLocaleCards, addLocaleStationNames, addLocaleText } from '../localeOverlay';

/** Every locale of the Cairo map, in the order the positional helpers below take them */
const LOCALES = ['ko', 'en', 'ja', 'zh-CN', 'zh-TW', 'ru', 'de', 'hi', 'es', 'th', 'fr', 'ar'] as const satisfies readonly LocaleCode[];

/** One string per locale, in `LOCALES` order (ko … ar) */
type L12 = [string, string, string, string, string, string, string, string, string, string, string, string];

export const CAIRO_MAP_I18N: LocalizedText<{
  name: string;
  subtitle: string;
  currencyUnit?: string;
}> = {
  ko: { name: '카이로', subtitle: '동부 순환 링 + 나일 링 + 3호선·BRT · 47개 역', currencyUnit: '억' },
  en: { name: 'Cairo', subtitle: 'East Loop + Nile Ring + Line 3 & BRT · 47 Stations', currencyUnit: 'M' },
  ja: { name: 'カイロ', subtitle: '東部環状リング + ナイル・リング + 3号線・BRT · 47駅', currencyUnit: '億' },
  'zh-CN': { name: '开罗', subtitle: '东部环线 + 尼罗河环线 + 3号线·BRT · 47座车站', currencyUnit: '亿' },
  'zh-TW': { name: '開羅', subtitle: '東部環線 + 尼羅河環線 + 3號線·BRT · 47座車站', currencyUnit: '億' },
  ru: { name: 'Каир', subtitle: 'Восточное кольцо + Нильское кольцо + линия 3 и BRT · 47 станций', currencyUnit: 'млн' },
  de: { name: 'Kairo', subtitle: 'Ostring + Nilring + Linie 3 & BRT · 47 Stationen', currencyUnit: 'Mio.' },
  hi: { name: 'काहिरा', subtitle: 'पूर्वी रिंग + नील रिंग + लाइन 3 और BRT · 47 स्टेशन', currencyUnit: 'करोड़' },
  es: { name: 'El Cairo', subtitle: 'Anillo Este + Anillo del Nilo + Línea 3 y BRT · 47 estaciones', currencyUnit: 'M' },
  th: { name: 'ไคโร', subtitle: 'วงแหวนตะวันออก + วงแหวนไนล์ + สาย 3 และ BRT · 47 สถานี', currencyUnit: 'ล้าน' },
  fr: { name: 'Le Caire', subtitle: 'Anneau est + anneau du Nil + ligne 3 et BRT · 47 stations', currencyUnit: 'M' },
  ar: { name: 'القاهرة', subtitle: 'الحلقة الشرقية + حلقة النيل + الخط الثالث والأتوبيس الترددي · 47 محطة', currencyUnit: 'مليون' },
  pt: { name: 'Cairo', subtitle: 'Anel Leste + Anel do Nilo + Linha 3 e BRT · 47 estações', currencyUnit: 'mi' },
  it: { name: 'Il Cairo', subtitle: 'Anello Est + Anello del Nilo + Linea 3 e BRT · 47 stazioni', currencyUnit: 'mln' },
};

// Strictly fictional operators (never Cairo Metro / مترو القاهرة, NAT, ECM, RATP Dev, Mwasalat Misr,
// the CTA, Egyptian National Railways, Swvl)
export const CAIRO_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = {
  ko: {
    defaultHuman: '나일레일',
    defaultGuest: '스핑크스트랜짓',
    aiPool: [
      '스핑크스트랜짓', '파피루스메트로', '펠루카익스프레스', '오벨리스크철도',
      '스카라브전철', '사하라모빌리티', '아이비스선', '호루스급행',
      '야자숲레일', '카르투슈선', '모카탐트랜짓', '사카라선',
    ],
  },
  en: {
    defaultHuman: 'Nile Rail',
    defaultGuest: 'Sphinx Transit',
    aiPool: [
      'Sphinx Transit', 'Papyrus Metro', 'Felucca Express', 'Obelisk Railway',
      'Scarab Electric', 'Sahara Mobility', 'Ibis Line', 'Horus Express',
      'Palm Grove Rail', 'Cartouche Line', 'Mokattam Transit', 'Saqqara Line',
    ],
  },
  ja: {
    defaultHuman: 'ナイル鉄道',
    defaultGuest: 'スフィンクス交通',
    aiPool: [
      'スフィンクス交通', 'パピルスメトロ', 'ファルーカ急行', 'オベリスク鉄道',
      'スカラベ電鉄', 'サハラ運輸', 'トキ線', 'ホルス急行',
      'ヤシ林鉄道', 'カルトゥーシュ線', 'モカッタム交通', 'サッカラ線',
    ],
  },
  'zh-CN': {
    defaultHuman: '尼罗铁路',
    defaultGuest: '狮身人面捷运',
    aiPool: [
      '狮身人面捷运', '纸莎草地铁', '三角帆快线', '方尖碑铁道',
      '圣甲虫电铁', '撒哈拉运输', '朱鹭线', '荷鲁斯快线',
      '棕榈林铁路', '王名圈线', '穆盖塔姆捷运', '萨卡拉线',
    ],
  },
  'zh-TW': {
    defaultHuman: '尼羅鐵路',
    defaultGuest: '獅身人面捷運',
    aiPool: [
      '獅身人面捷運', '紙莎草地鐵', '三角帆快線', '方尖碑鐵道',
      '聖甲蟲電鐵', '撒哈拉運輸', '朱鷺線', '荷魯斯快線',
      '棕櫚林鐵路', '王名圈線', '穆蓋塔姆捷運', '薩卡拉線',
    ],
  },
  ru: {
    defaultHuman: 'Нил Рейл',
    defaultGuest: 'Сфинкс Транзит',
    aiPool: [
      'Сфинкс Транзит', 'Папирус Метро', 'Фелука Экспресс', 'Обелиск Рейлвей',
      'Скарабей Электро', 'Сахара Транс', 'Ибис Лайн', 'Гор Экспресс',
      'Пальмовая роща Рейл', 'Картуш Лайн', 'Мокаттам Транзит', 'Саккара Лайн',
    ],
  },
  de: {
    defaultHuman: 'Nil-Bahn',
    defaultGuest: 'Sphinx Transit',
    aiPool: [
      'Sphinx Transit', 'Papyrus-Metro', 'Feluke Express', 'Obelisk-Bahn',
      'Skarabäus Elektrisch', 'Sahara Verkehr', 'Ibis-Linie', 'Horus Express',
      'Palmenhain-Bahn', 'Kartusche-Linie', 'Mokattam Transit', 'Sakkara-Linie',
    ],
  },
  hi: {
    defaultHuman: 'नील रेल',
    defaultGuest: 'स्फ़िंक्स ट्रांज़िट',
    aiPool: [
      'स्फ़िंक्स ट्रांज़िट', 'पपाइरस मेट्रो', 'फ़लूका एक्सप्रेस', 'ओबिलिस्क रेलवे',
      'स्कारब इलेक्ट्रिक', 'सहारा परिवहन', 'आइबिस लाइन', 'होरस एक्सप्रेस',
      'पाम ग्रोव रेल', 'कार्तूश लाइन', 'मुक़त्तम ट्रांज़िट', 'सक़्क़ारा लाइन',
    ],
  },
  es: {
    defaultHuman: 'Ferrocarril del Nilo',
    defaultGuest: 'Esfinge Tránsito',
    aiPool: [
      'Esfinge Tránsito', 'Metro Papiro', 'Faluca Expreso', 'Ferrocarril Obelisco',
      'Escarabajo Eléctrico', 'Sahara Movilidad', 'Línea Ibis', 'Horus Expreso',
      'Ferrocarril Palmeral', 'Línea Cartucho', 'Mokattam Tránsito', 'Línea Saqqara',
    ],
  },
  th: {
    defaultHuman: 'ไนล์เรล',
    defaultGuest: 'สฟิงซ์ทรานซิต',
    aiPool: [
      'สฟิงซ์ทรานซิต', 'ปาปิรุสเมโทร', 'เฟลุกกาเอ็กซ์เพรส', 'โอเบลิสก์เรลเวย์',
      'สคารับอิเล็กทริก', 'ซาฮาราโมบิลิตี', 'ไอบิสไลน์', 'ฮอรัสเอ็กซ์เพรส',
      'ปาล์มโกรฟเรล', 'การ์ตูชไลน์', 'โมกัตตัมทรานซิต', 'ซักการาไลน์',
    ],
  },
  fr: {
    defaultHuman: 'Rail du Nil',
    defaultGuest: 'Sphinx Transit',
    aiPool: [
      'Sphinx Transit', 'Métro Papyrus', 'Felouque Express', 'Chemin de fer Obélisque',
      'Scarabée Électrique', 'Sahara Mobilité', 'Ligne Ibis', 'Horus Express',
      'Rail de la Palmeraie', 'Ligne Cartouche', 'Mokattam Transit', 'Ligne Saqqarah',
    ],
  },
  ar: {
    defaultHuman: 'سكة النيل',
    defaultGuest: 'أبو الهول للنقل',
    aiPool: [
      'أبو الهول للنقل', 'مترو البردي', 'الفلوكة السريع', 'سكة المسلة',
      'الجعران الكهربائي', 'الصحراء للتنقل', 'خط أبو منجل', 'حورس السريع',
      'قطار النخيل', 'خط الخرطوش', 'المقطم للنقل', 'خط سقارة',
    ],
  },
  pt: {
    defaultHuman: 'Ferrovia do Nilo',
    defaultGuest: 'Esfinge Transportes',
    aiPool: [
      'Esfinge Transportes', 'Metrô Papiro', 'Faluca Expresso', 'Ferrovia Obelisco',
      'Escaravelho Elétrico', 'Saara Mobilidade', 'Linha Íbis', 'Hórus Expresso',
      'Ferrovia Palmeiral', 'Linha Cartucho', 'Mokattam Transportes', 'Linha Saqqara',
    ],
  },
  it: {
    defaultHuman: 'Ferrovia del Nilo',
    defaultGuest: 'Sfinge Trasporti',
    aiPool: [
      'Sfinge Trasporti', 'Metro Papiro', 'Feluca Express', 'Ferrovia Obelisco',
      'Scarabeo Elettrico', 'Sahara Mobilità', 'Linea Ibis', 'Horus Express',
      'Ferrovia del Palmeto', 'Linea Cartiglio', 'Mokattam Trasporti', 'Linea Saqqara',
    ],
  },
};

export const CAIRO_BGM_ACT_STYLES: LocalizedText<Record<BgmAct, string>> = {
  ko: { A: '타흐트 합주·마캄 쿠르드', B: '샤아비 그루브·마캄 나하완드', C: '타흐트 × 샤아비' },
  en: { A: 'Takht Ensemble · Maqam Kurd', B: 'Shaabi Groove · Maqam Nahawand', C: 'Takht × Shaabi' },
  ja: { A: 'タフト合奏 · マカーム・クルド', B: 'シャアビ・グルーヴ · マカーム・ナハワンド', C: 'タフト × シャアビ' },
  'zh-CN': { A: '塔赫特合奏 · 库尔德木卡姆', B: '沙阿比律动 · 纳哈万德木卡姆', C: '塔赫特 × 沙阿比' },
  'zh-TW': { A: '塔赫特合奏 · 庫爾德木卡姆', B: '沙阿比律動 · 納哈萬德木卡姆', C: '塔赫特 × 沙阿比' },
  ru: { A: 'Тахт · макам курд', B: 'Шааби-грув · макам нахаванд', C: 'Тахт × шааби' },
  de: { A: 'Takht-Ensemble · Maqam Kurd', B: 'Shaabi-Groove · Maqam Nahawand', C: 'Takht × Shaabi' },
  hi: { A: 'तख़्त समूह · मक़ाम कुर्द', B: 'शाबी ग्रूव · मक़ाम नहावंद', C: 'तख़्त × शाबी' },
  es: { A: 'Conjunto takht · maqam kurd', B: 'Groove shaabi · maqam nahawand', C: 'Takht × shaabi' },
  th: { A: 'วงตัคต์ · มะกอมเคิร์ด', B: 'ชะอ์บีกรูฟ · มะกอมนะฮาวันด์', C: 'ตัคต์ × ชะอ์บี' },
  fr: { A: 'Ensemble takht · maqâm kurd', B: 'Groove chaabi · maqâm nahawand', C: 'Takht × chaabi' },
  ar: { A: 'التخت الشرقي · مقام كرد', B: 'الشعبي · مقام نهاوند', C: 'التخت × الشعبي' },
  pt: { A: 'Conjunto takht · maqam kurd', B: 'Groove shaabi · maqam nahawand', C: 'Takht × shaabi' },
  it: { A: 'Ensemble takht · maqam kurd', B: 'Groove shaabi · maqam nahawand', C: 'Takht × shaabi' },
};

/** `values` in `LOCALES` order (ko … ar) */
const loc12 = (values: L12): LocalizedText<string> => {
  const out: LocalizedText<string> = {};
  LOCALES.forEach((loc, i) => {
    out[loc] = values[i];
  });
  return out;
};

/** The lines and systems as Cairo signs them */
const LINE_NAMES = {
  line1: loc12(['1호선', 'Line 1', '1号線', '1号线', '1號線', 'Линия 1', 'Linie 1', 'लाइन 1', 'Línea 1', 'สาย 1', 'Ligne 1', 'الخط الأول']),
  line2: loc12(['2호선', 'Line 2', '2号線', '2号线', '2號線', 'Линия 2', 'Linie 2', 'लाइन 2', 'Línea 2', 'สาย 2', 'Ligne 2', 'الخط الثاني']),
  line3: loc12(['3호선', 'Line 3', '3号線', '3号线', '3號線', 'Линия 3', 'Linie 3', 'लाइन 3', 'Línea 3', 'สาย 3', 'Ligne 3', 'الخط الثالث']),
  lrt: loc12(['LRT', 'LRT', 'LRT', '轻轨', '輕軌', 'LRT', 'Stadtbahn (LRT)', 'LRT', 'LRT', 'LRT', 'LRT', 'القطار الكهربائي الخفيف']),
  monorail: loc12(['동나일 모노레일', 'East Nile Monorail', '東ナイル・モノレール', '东尼罗单轨', '東尼羅單軌', 'Монорельс Восточного Нила', 'Ostnil-Einschienenbahn', 'पूर्वी नील मोनोरेल', 'Monorraíl del Este del Nilo', 'โมโนเรลไนล์ตะวันออก', 'Monorail du Nil oriental', 'مونوريل شرق النيل']),
  brt: loc12(['링로드 BRT', 'Ring Road BRT', '環状道路BRT', '环路快速公交(BRT)', '環路快速公車(BRT)', 'BRT Кольцевой дороги', 'Ringstraßen-BRT', 'रिंग रोड BRT', 'BRT de la Circunvalación', 'BRT ถนนวงแหวน', 'BRT du périphérique', 'الأتوبيس الترددي السريع (الدائري)']),
};

export const CAIRO_LINE_I18N: Record<string, LocalizedText<string>> = {
  EAST: loc12([
    '동부 순환 링(3호선·LRT·모노레일)',
    'East Loop (Line 3 · LRT · Monorail)',
    '東部環状リング(3号線・LRT・モノレール)',
    '东部环线(3号线·轻轨·单轨)',
    '東部環線(3號線·輕軌·單軌)',
    'Восточное кольцо (линия 3 · LRT · монорельс)',
    'Ostring (Linie 3 · Stadtbahn · Einschienenbahn)',
    'पूर्वी रिंग (लाइन 3 · LRT · मोनोरेल)',
    'Anillo Este (Línea 3 · LRT · Monorraíl)',
    'วงแหวนตะวันออก (สาย 3 · LRT · โมโนเรล)',
    'Anneau est (ligne 3 · LRT · monorail)',
    'الحلقة الشرقية (الخط الثالث · القطار الخفيف · المونوريل)',
  ]),
  NILE: loc12([
    '나일 링(1·2·3호선)',
    'Nile Ring (Lines 1 · 2 · 3)',
    'ナイル・リング(1・2・3号線)',
    '尼罗河环线(1·2·3号线)',
    '尼羅河環線(1·2·3號線)',
    'Нильское кольцо (линии 1 · 2 · 3)',
    'Nilring (Linien 1 · 2 · 3)',
    'नील रिंग (लाइन 1 · 2 · 3)',
    'Anillo del Nilo (Líneas 1 · 2 · 3)',
    'วงแหวนไนล์ (สาย 1 · 2 · 3)',
    'Anneau du Nil (lignes 1 · 2 · 3)',
    'حلقة النيل (الخطوط الأول والثاني والثالث)',
  ]),
  L3: LINE_NAMES.line3,
  BRT: LINE_NAMES.brt,
};

// The three systems of the east loop and the three metro lines of the Nile ring
export const CAIRO_SEGMENT_I18N: Record<string, LocalizedText<string>> = {
  east_l3: LINE_NAMES.line3,
  east_lrt: LINE_NAMES.lrt,
  east_monorail: LINE_NAMES.monorail,
  nile_l3: LINE_NAMES.line3,
  nile_l1: LINE_NAMES.line1,
  nile_l2: LINE_NAMES.line2,
};

export const CAIRO_ZONE_I18N: Record<string, LocalizedText<string>> = {
  A: loc12(['나스르 시티', 'Nasr City', 'ナスルシティ', '纳斯尔城', '納斯爾城', 'Наср-Сити', 'Nasr City', 'नस्र सिटी', 'Nasr City', 'นัสร์ซิตี', 'Nasr City', 'مدينة نصر']),
  B: loc12(['헬리오폴리스', 'Heliopolis', 'ヘリオポリス', '赫利奥波利斯', '赫利奧波利斯', 'Гелиополис', 'Heliopolis', 'हेलियोपोलिस', 'Heliópolis', 'เฮลิโอโปลิส', 'Héliopolis', 'مصر الجديدة']),
  C: loc12(['다운타운', 'Downtown', 'ダウンタウン', '开罗市中心', '開羅市中心', 'Центр города', 'Innenstadt', 'डाउनटाउन', 'Centro', 'ดาวน์ทาวน์', 'Centre-ville', 'وسط البلد']),
  D: loc12(['뉴 카이로', 'New Cairo', 'ニューカイロ', '新开罗', '新開羅', 'Новый Каир', 'Neu-Kairo', 'न्यू काहिरा', 'Nuevo Cairo', 'นิวไคโร', 'Nouveau Caire', 'القاهرة الجديدة']),
  E: loc12(['기자·도키', 'Giza · Dokki', 'ギザ・ドッキ', '吉萨·多基', '吉薩·多基', 'Гиза · Докки', 'Gizeh · Dokki', 'गीज़ा · दुक़्क़ी', 'Guiza · Dokki', 'กีซา · ดกกี', 'Gizeh · Dokki', 'الجيزة · الدقي']),
  F: loc12(['자말렉·임바바', 'Zamalek · Imbaba', 'ザマレク・インババ', '扎马雷克·因巴巴', '扎馬雷克·因巴巴', 'Замалек · Имбаба', 'Zamalek · Imbaba', 'ज़मालेक · इम्बाबा', 'Zamalek · Imbaba', 'ซามาเล็ก · อิมบาบา', 'Zamalek · Imbaba', 'الزمالك · إمبابة']),
  G: loc12(['모한데신', 'Mohandessin', 'モハンデシーン', '莫汉德辛', '莫漢德辛', 'Мохандисин', 'Mohandessin', 'मोहनदेसीन', 'Mohandessin', 'โมฮันเดสซีน', 'Mohandessin', 'المهندسين']),
  H: loc12(['엘노즈하·엘오부르', 'El Nozha · El Obour', 'ヌズハ・オブール', '努兹哈·奥布尔', '努茲哈·奧布爾', 'Эн-Нузха · Эль-Обур', 'El Nozha · El Obour', 'नुज़हा · ओबूर', 'El Nozha · El Obour', 'นุซฮะฮ์ · อุบูร', 'El Nozha · El Obour', 'النزهة · العبور']),
  I: loc12(['신행정수도', 'New Administrative Capital', '新行政首都', '新行政首都', '新行政首都', 'Новая административная столица', 'Neue Verwaltungshauptstadt', 'नई प्रशासनिक राजधानी', 'Nueva Capital Administrativa', 'เมืองหลวงแห่งใหม่', 'Nouvelle capitale administrative', 'العاصمة الإدارية الجديدة']),
  J: loc12(['엘쇼루크', 'El Shorouk', 'エル・シュルーク', '舒鲁克', '舒魯克', 'Эш-Шурук', 'El Shorouk', 'अश-शुरूक़', 'El Shorouk', 'อัชชุรูก', 'El Chorouk', 'الشروق']),
  K: loc12(['바드르', 'Badr', 'バドル', '巴德尔', '巴德爾', 'Бадр', 'Badr', 'बद्र', 'Badr', 'บัดร์', 'Badr', 'بدر']),
  L: loc12(['링로드', 'Ring Road', '環状道路', '环路', '環路', 'Кольцевая дорога', 'Ringstraße', 'रिंग रोड', 'Circunvalación', 'ถนนวงแหวน', 'Périphérique', 'الطريق الدائري']),
  M: loc12(['아바시야·밥 엘샤리야', 'Abbassia · Bab El Shaaria', 'アッバーシーヤ・バーブ・エッシャアリーヤ', '阿巴西亚·沙利亚门', '阿巴西亞·沙利亞門', 'Аббасия · Баб-эш-Шаария', 'Abbassia · Bab El Shaaria', 'अब्बासिया · बाब अश-शारिया', 'Abbassia · Bab El Shaaria', 'อับบาซียะฮ์ · บาบ อัชชะอ์รียะฮ์', 'Abbassia · Bab el-Chaaria', 'العباسية · باب الشعرية']),
};

export const CAIRO_WATER_I18N: Record<string, LocalizedText<string>> = {
  nile: loc12(['나일강', 'Nile', 'ナイル川', '尼罗河', '尼羅河', 'Нил', 'Nil', 'नील नदी', 'Nilo', 'แม่น้ำไนล์', 'Nil', 'نهر النيل']),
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

const HESHAM_BARAKAT = st('히샴 바라카트', 'Hesham Barakat', 'ヒシャーム・バラカート', '希沙姆·巴拉卡特', '希沙姆·巴拉卡特', 'Хишам Баракат', 'Hesham Barakat', 'हिशाम बरकात', 'Hesham Barakat', 'ฮิชาม บะเราะกาต', 'Hesham Barakat', 'هشام بركات');

export const CAIRO_STATION_I18N: Record<string, StationText> = {
  // 47 Playable Cells — Nile ring, Line 3 (Imbaba branch)
  cairo_university: st('카이로 대학교', 'Cairo University', 'カイロ大学', '开罗大学', '開羅大學', 'Каирский университет', 'Universität Kairo', 'काहिरा विश्वविद्यालय', 'Universidad de El Cairo', 'มหาวิทยาลัยไคโร', 'Université du Caire', 'جامعة القاهرة'),
  bulaq_el_dakrour: st('불라크 엘다크루르', 'Bulaq El Dakrour', 'ブーラーク・エッダクルール', '布拉克达克鲁尔', '布拉克達克魯爾', 'Булак-эд-Дакрур', 'Bulaq El Dakrour', 'बूलाक़ अद-दकरूर', 'Bulaq El Dakrour', 'บูลาก อัดดักรูร', 'Boulaq el-Dakrour', 'بولاق الدكرور'),
  gamaat_el_dowal: full(
    st('가마아트 엘도왈', 'Gamaat El Dowal', 'ガマアト・エッドワル', '阿拉伯联盟街', '阿拉伯聯盟街', 'Гамаат-эд-Дуваль', 'Gamaat El Dowal', 'जामिअत अद-दुवल', 'Gamaat El Dowal', 'กามาอัต อัดดุวัล', 'Gamaat el-Dowal', 'جامعة الدول'),
    '가마아트 엘도왈(아랍연맹 거리)', 'Gamaat El Dowal (Arab League Street)', 'ガマアト・エッドワル(アラブ連盟通り)', '阿拉伯联盟街', '阿拉伯聯盟街', 'Гамаат-эд-Дуваль (улица Лиги арабских государств)', 'Gamaat El Dowal (Straße der Arabischen Liga)', 'जामिअत अद-दुवल (अरब लीग स्ट्रीट)', 'Gamaat El Dowal (calle de la Liga Árabe)', 'กามาอัต อัดดุวัล (ถนนสันนิบาตอาหรับ)', 'Gamaat el-Dowal (rue de la Ligue arabe)', 'شارع جامعة الدول العربية'
  ),
  wadi_el_nil: st('와디 엘닐', 'Wadi El Nil', 'ワーディー・エンニール', '尼罗河谷', '尼羅河谷', 'Вади-эн-Нил', 'Wadi El Nil', 'वादी अन-नील', 'Wadi El Nil', 'วาดี อันนีล', 'Wadi el-Nil', 'وادي النيل'),
  tawfikia: st('타우피키야', 'Tawfikia', 'タウフィーキーヤ', '陶菲基亚', '陶菲基亞', 'Тауфикия', 'Tawfikia', 'तौफ़ीक़िया', 'Tawfikia', 'เตาฟีกียะฮ์', 'Tawfikia', 'التوفيقية'),
  kit_kat: st('킷캣', 'Kit Kat', 'キットカット', '基特卡特', '基特卡特', 'Кит-Кат', 'Kit Kat', 'किट कैट', 'Kit Kat', 'คิตแคต', 'Kit Kat', 'الكيت كات'),
  safaa_hegazy: full(
    st('사파 헤가지', 'Safaa Hegazy', 'サファー・ヘガージ', '萨法·赫加齐', '薩法·赫加齊', 'Сафаа Хегази', 'Safaa Hegazy', 'सफ़ा हेगाज़ी', 'Safaa Hegazy', 'ซาฟาอ์ เฮกาซี', 'Safaa Hegazy', 'صفاء حجازي'),
    '사파 헤가지(자말렉)', 'Safaa Hegazy (Zamalek)', 'サファー・ヘガージ(ザマレク)', '萨法·赫加齐(扎马雷克)', '薩法·赫加齊(扎馬雷克)', 'Сафаа Хегази (Замалек)', 'Safaa Hegazy (Zamalek)', 'सफ़ा हेगाज़ी (ज़मालेक)', 'Safaa Hegazy (Zamalek)', 'ซาฟาอ์ เฮกาซี (ซามาเล็ก)', 'Safaa Hegazy (Zamalek)', 'صفاء حجازي (الزمالك)'
  ),
  maspero: st('마스페로', 'Maspero', 'マスペロ', '马斯佩罗', '馬斯佩羅', 'Масперо', 'Maspero', 'मास्पेरो', 'Maspero', 'มัสเปโร', 'Maspero', 'ماسبيرو'),
  nasser: full(
    st('나세르', 'Nasser', 'ナセル', '纳赛尔', '納瑟', 'Насер', 'Nasser', 'नासिर', 'Nasser', 'นัสเซอร์', 'Nasser', 'ناصر'),
    '가말 압델 나세르', 'Gamal Abdel Nasser', 'ガマール・アブドゥル＝ナーセル', '贾迈勒·阿卜杜勒-纳赛尔', '賈邁勒·阿卜杜勒-納瑟', 'Гамаль Абдель Насер', 'Gamal Abdel Nasser', 'जमाल अब्दुल नासिर', 'Gamal Abdel Nasser', 'กามาล อับเดล นัสเซอร์', 'Gamal Abdel Nasser', 'جمال عبد الناصر'
  ),
  // Nile ring, Line 1
  orabi: st('오라비', 'Orabi', 'オラービー', '奥拉比', '奧拉比', 'Ораби', 'Orabi', 'उराबी', 'Orabi', 'อูราบี', 'Orabi', 'عرابي'),
  al_shohadaa: full(
    st('알쇼하다', 'Al Shohadaa', 'シュハダー', '烈士', '烈士', 'Аш-Шухада', 'Al Shohadaa', 'अश-शुहदा', 'Al Shohadaa', 'อัชชุฮะดาอ์', 'Al-Chohada', 'الشهداء'),
    '알쇼하다(람세스역)', 'Al Shohadaa (Ramses Station)', 'シュハダー(ラムセス駅)', '烈士(拉美西斯火车站)', '烈士(拉美西斯火車站)', 'Аш-Шухада (вокзал Рамсес)', 'Al Shohadaa (Bahnhof Ramses)', 'अश-शुहदा (रमसेस स्टेशन)', 'Al Shohadaa (estación de Ramsés)', 'อัชชุฮะดาอ์ (สถานีรามเสส)', 'Al-Chohada (gare Ramsès)', 'الشهداء (محطة رمسيس)'
  ),
  // Nile ring, Line 2
  attaba: st('아타바', 'Attaba', 'アタバ', '阿塔巴', '阿塔巴', 'Атаба', 'Attaba', 'अताबा', 'Attaba', 'อะตะบะฮ์', 'Attaba', 'العتبة'),
  mohamed_naguib: st('무함마드 나기브', 'Mohamed Naguib', 'ムハンマド・ナギーブ', '穆罕默德·纳吉布', '穆罕默德·納吉布', 'Мохаммед Нагиб', 'Mohamed Naguib', 'मोहम्मद नजीब', 'Mohamed Naguib', 'มุฮัมมัด นะญีบ', 'Mohamed Naguib', 'محمد نجيب'),
  sadat: full(
    st('사다트', 'Sadat', 'サダト', '萨达特', '沙達特', 'Садат', 'Sadat', 'सादात', 'Sadat', 'ซาดัต', 'Sadate', 'السادات'),
    '사다트(타흐리르 광장)', 'Sadat (Tahrir Square)', 'サダト(タハリール広場)', '萨达特(解放广场)', '沙達特(解放廣場)', 'Садат (площадь Тахрир)', 'Sadat (Tahrir-Platz)', 'सादात (तहरीर चौक)', 'Sadat (plaza Tahrir)', 'ซาดัต (จัตุรัสตะห์รีร)', 'Sadate (place Tahrir)', 'السادات (ميدان التحرير)'
  ),
  opera: full(
    st('오페라', 'Opera', 'オペラ', '歌剧院', '歌劇院', 'Опера', 'Oper', 'ओपेरा', 'Ópera', 'โอเปรา', 'Opéra', 'الأوبرا'),
    '오페라·카이로 타워', 'Opera · Cairo Tower', 'オペラ・カイロタワー', '歌剧院·开罗塔', '歌劇院·開羅塔', 'Опера · Каирская башня', 'Oper · Cairo Tower', 'ओपेरा · काहिरा टॉवर', 'Ópera · Torre de El Cairo', 'โอเปรา · หอคอยไคโร', 'Opéra · tour du Caire', 'الأوبرا · برج القاهرة'
  ),
  dokki: st('도키', 'Dokki', 'ドッキ', '多基', '多基', 'Докки', 'Dokki', 'दुक़्क़ी', 'Dokki', 'ดกกี', 'Dokki', 'الدقي'),
  el_behoos: st('엘보후스', 'El Behoos', 'エル・ブフース', '布胡斯', '布胡斯', 'Эль-Бухус', 'El Behoos', 'अल-बुहूस', 'El Behoos', 'อัลบุฮูษ', 'El Behoos', 'البحوث'),
  // Line 3 — Nasser to Cairo Stadium
  bab_el_shaaria: st('밥 엘샤리야', 'Bab El Shaaria', 'バーブ・エッシャアリーヤ', '沙利亚门', '沙利亞門', 'Баб-эш-Шаария', 'Bab El Shaaria', 'बाब अश-शारिया', 'Bab El Shaaria', 'บาบ อัชชะอ์รียะฮ์', 'Bab el-Chaaria', 'باب الشعرية'),
  abbassia: st('아바시야', 'Abbassia', 'アッバーシーヤ', '阿巴西亚', '阿巴西亞', 'Аббасия', 'Abbassia', 'अब्बासिया', 'Abbassia', 'อับบาซียะฮ์', 'Abbassia', 'العباسية'),
  fair_zone: full(
    st('박람회장', 'Fair Zone', '見本市会場', '展览区', '展覽區', 'Выставочный центр', 'Messegelände', 'मेला मैदान', 'Recinto Ferial', 'ศูนย์นิทรรศการ', 'Parc des expositions', 'أرض المعارض'),
    '카이로 국제박람회장', 'Cairo International Fairgrounds', 'カイロ国際見本市会場', '开罗国际展览中心', '開羅國際展覽中心', 'Каирский международный выставочный центр', 'Internationales Messegelände Kairo', 'काहिरा अंतरराष्ट्रीय मेला मैदान', 'Recinto Ferial Internacional de El Cairo', 'ศูนย์นิทรรศการนานาชาติไคโร', 'Parc des expositions international du Caire', 'أرض المعارض الدولية'
  ),
  // East loop — Line 3
  stadium: full(
    st('카이로 스타디움', 'Cairo Stadium', 'カイロ・スタジアム', '开罗体育场', '開羅體育場', 'Каирский стадион', 'Stadion Kairo', 'काहिरा स्टेडियम', 'Estadio de El Cairo', 'สนามกีฬาไคโร', 'Stade du Caire', 'الإستاد'),
    '카이로 스타디움', 'Cairo Stadium', 'カイロ・スタジアム', '开罗体育场', '開羅體育場', 'Каирский стадион', 'Stadion Kairo', 'काहिरा स्टेडियम', 'Estadio de El Cairo', 'สนามกีฬาไคโร', 'Stade du Caire', 'استاد القاهرة'
  ),
  al_ahram: st('알아흐람', 'Al Ahram', 'アル・アハラーム', '艾哈拉姆', '艾哈拉姆', 'Аль-Ахрам', 'Al Ahram', 'अल-अहराम', 'Al Ahram', 'อัลอะฮ์รอม', 'Al-Ahram', 'الأهرام'),
  heliopolis_sq: full(
    st('헬리오폴리스', 'Heliopolis', 'ヘリオポリス', '赫利奥波利斯', '赫利奧波利斯', 'Гелиополис', 'Heliopolis', 'हेलियोपोलिस', 'Heliópolis', 'เฮลิโอโปลิส', 'Héliopolis', 'هليوبوليس'),
    '헬리오폴리스 광장', 'Heliopolis Square', 'ヘリオポリス広場', '赫利奥波利斯广场', '赫利奧波利斯廣場', 'Площадь Гелиополиса', 'Heliopolis-Platz', 'हेलियोपोलिस चौक', 'Plaza de Heliópolis', 'จัตุรัสเฮลิโอโปลิส', "Place d'Héliopolis", 'ميدان هليوبوليس'
  ),
  nadi_el_shams: st('나디 엘샴스', 'Nadi El Shams', 'ナーディー・エッシャムス', '太阳俱乐部', '太陽俱樂部', 'Нади-эш-Шамс', 'Nadi El Shams', 'नादी अश-शम्स', 'Nadi El Shams', 'นาดี อัชชัมส์', 'Nadi el-Chams', 'نادي الشمس'),
  hesham_barakat: HESHAM_BARAKAT,
  omar_ibn_el_khattab: st('오마르 이븐 알하타브', 'Omar Ibn El Khattab', 'ウマル・イブン・ハッターブ', '欧麦尔·伊本·赫塔卜', '歐麥爾·伊本·赫塔卜', 'Омар ибн аль-Хаттаб', 'Omar Ibn El Khattab', 'उमर इब्न अल-ख़त्ताब', 'Omar Ibn El Khattab', 'อุมัร อิบนุ อัลค็อฏฏ็อบ', 'Omar Ibn el-Khattab', 'عمر بن الخطاب'),
  adly_mansour: full(
    st('아들리 만수르', 'Adly Mansour', 'アドリー・マンスール', '阿德利·曼苏尔', '阿德利·曼蘇爾', 'Адли Мансур', 'Adly Mansour', 'अदली मंसूर', 'Adly Mansour', 'อัดลี มันศูร', 'Adly Mansour', 'عدلي منصور'),
    '아들리 만수르 환승센터', 'Adly Mansour Interchange', 'アドリー・マンスール乗換センター', '阿德利·曼苏尔换乘中心', '阿德利·曼蘇爾轉乘中心', 'Пересадочный узел Адли Мансур', 'Umsteigeknoten Adly Mansour', 'अदली मंसूर इंटरचेंज', 'Intercambiador Adly Mansour', 'ศูนย์เปลี่ยนเส้นทางอัดลี มันศูร', "Pôle d'échanges Adly Mansour", 'محطة عدلي منصور التبادلية'
  ),
  // East loop — LRT
  el_obour: st('엘오부르', 'El Obour', 'エル・オブール', '奥布尔', '奧布爾', 'Эль-Обур', 'El Obour', 'अल-ओबूर', 'El Obour', 'อัลอุบูร', 'El Obour', 'العبور'),
  future: st('무스타크발 시티', 'Mostakbal City', 'ムスタクバル・シティ', '未来城', '未來城', 'Мустакбал-Сити', 'Mostakbal City', 'मुस्तक़बल सिटी', 'Mostakbal City', 'มุสตักบัลซิตี', 'Mostakbal City', 'المستقبل'),
  el_shorouk: st('엘쇼루크', 'El Shorouk', 'エル・シュルーク', '舒鲁克', '舒魯克', 'Эш-Шурук', 'El Shorouk', 'अश-शुरूक़', 'El Shorouk', 'อัชชุรูก', 'El Chorouk', 'الشروق'),
  new_heliopolis: st('뉴 헬리오폴리스', 'New Heliopolis', 'ニュー・ヘリオポリス', '新赫利奥波利斯', '新赫利奧波利斯', 'Новый Гелиополис', 'Neu-Heliopolis', 'न्यू हेलियोपोलिस', 'Nueva Heliópolis', 'นิวเฮลิโอโปลิส', 'Nouvelle Héliopolis', 'هليوبوليس الجديدة'),
  badr: st('바드르', 'Badr', 'バドル', '巴德尔', '巴德爾', 'Бадр', 'Badr', 'बद्र', 'Badr', 'บัดร์', 'Badr', 'بدر'),
  el_robaiky: st('엘로바이키', 'El Robaiky', 'エル・ロバイキ', '罗拜基', '羅拜基', 'Эр-Робайки', 'El Robaiky', 'अर-रोबैकी', 'El Robaiky', 'อัรโรบัยกี', 'El Robaiky', 'الروبيكي'),
  hadayek_al_assema: st('수도 정원', 'Capital Gardens', 'キャピタル・ガーデンズ', '首都花园', '首都花園', 'Сады столицы', 'Hauptstadtgärten', 'कैपिटल गार्डन्स', 'Jardines de la Capital', 'แคปิตอลการ์เดนส์', 'Jardins de la Capitale', 'حدائق العاصمة'),
  capital_airport: full(
    st('수도 공항', 'Capital Airport', '首都空港', '首都机场', '首都機場', 'Аэропорт столицы', 'Hauptstadtflughafen', 'कैपिटल एयरपोर्ट', 'Aeropuerto de la Capital', 'ท่าอากาศยานเมืองหลวง', 'Aéroport de la Capitale', 'مطار العاصمة'),
    '수도 국제공항', 'Capital International Airport', '首都国際空港', '首都国际机场', '首都國際機場', 'Международный аэропорт столицы', 'Internationaler Hauptstadtflughafen', 'कैपिटल अंतरराष्ट्रीय हवाई अड्डा', 'Aeropuerto Internacional de la Capital', 'ท่าอากาศยานนานาชาติเมืองหลวง', 'Aéroport international de la Capitale', 'مطار العاصمة الدولي'
  ),
  arts_culture: st('예술문화도시', 'Arts & Culture City', '芸術文化都市', '艺术文化城', '藝術文化城', 'Город искусств и культуры', 'Kunst- und Kulturstadt', 'कला और संस्कृति नगरी', 'Ciudad de las Artes y la Cultura', 'เมืองศิลปะและวัฒนธรรม', 'Cité des arts et de la culture', 'مدينة الفنون والثقافة'),
  // East loop — monorail
  cbd: full(
    st('중앙업무지구', 'CBD', '中央ビジネス地区', '中央商务区', '中央商務區', 'Деловой центр', 'Geschäftsviertel', 'सीबीडी', 'Distrito Financiero', 'ย่านธุรกิจกลาง', "Quartier d'affaires", 'حي المال والأعمال'),
    '중앙업무지구·아이코닉 타워', 'CBD · Iconic Tower', '中央ビジネス地区・アイコニック・タワー', '中央商务区·标志塔', '中央商務區·標誌塔', 'Деловой центр · Iconic Tower', 'Geschäftsviertel · Iconic Tower', 'सीबीडी · आइकॉनिक टॉवर', 'Distrito Financiero · Iconic Tower', 'ย่านธุรกิจกลาง · ไอคอนิกทาวเวอร์', "Quartier d'affaires · Iconic Tower", 'حي المال والأعمال · البرج الأيقوني'
  ),
  r1: st('R1 지구', 'R1 District', 'R1地区', 'R1区', 'R1區', 'Район R1', 'Viertel R1', 'R1 डिस्ट्रिक्ट', 'Distrito R1', 'ย่าน R1', 'Quartier R1', 'الحي R1'),
  beit_al_watan: st('베이트 엘와탄', 'Beit El Watan', 'ベイト・エル・ワタン', '贝特瓦坦', '貝特瓦坦', 'Бейт-эль-Ватан', 'Beit El Watan', 'बैत अल-वतन', 'Beit El Watan', 'เบตอัลวะฏ็อน', 'Beit el-Watan', 'بيت الوطن'),
  lotus: st('로터스', 'Lotus', 'ロータス', '莲花', '蓮花', 'Лотус', 'Lotus', 'लोटस', 'Lotus', 'โลตัส', 'Lotus', 'اللوتس'),
  nargues: st('나르기스', 'El Narges', 'ナルギス', '纳尔吉斯', '納爾吉斯', 'Наргис', 'El Narges', 'नरगिस', 'El Narges', 'นัรกิส', 'El Narges', 'النرجس'),
  one_ninety: full(
    st('원 나인티', 'One Ninety', 'ワン・ナインティ', 'One Ninety', 'One Ninety', 'Уан-Найнти', 'One Ninety', 'वन नाइंटी', 'One Ninety', 'วันไนน์ตี', 'One Ninety', 'وان ناينتي'),
    '원 나인티·BRT 탄타위 원수', 'One Ninety · BRT Marshal Tantawi', 'ワン・ナインティ・BRTタンターウィ元帥', 'One Ninety·BRT坦塔维元帅', 'One Ninety·BRT坦塔維元帥', 'Уан-Найнти · BRT Маршал Тантави', 'One Ninety · BRT Marschall Tantawi', 'वन नाइंटी · BRT मार्शल तंतावी', 'One Ninety · BRT Mariscal Tantawi', 'วันไนน์ตี · BRT จอมพลฏ็อนฏอวี', 'One Ninety · BRT Maréchal Tantaoui', 'وان ناينتي · المشير طنطاوي (الأتوبيس الترددي)'
  ),
  tantawi: st('탄타위 원수', 'Marshal Tantawi', 'タンターウィ元帥', '坦塔维元帅', '坦塔維元帥', 'Маршал Тантави', 'Marschall Tantawi', 'मार्शल तंतावी', 'Mariscal Tantawi', 'จอมพลฏ็อนฏอวี', 'Maréchal Tantaoui', 'المشير طنطاوي'),
  ahmed_ismail: st('아흐메드 이스마일 원수', 'Marshal Ahmed Ismail', 'アフマド・イスマイル元帥', '艾哈迈德·伊斯梅尔元帅', '艾哈邁德·伊斯梅爾元帥', 'Маршал Ахмед Исмаил', 'Marschall Ahmed Ismail', 'मार्शल अहमद इस्माइल', 'Mariscal Ahmed Ismail', 'จอมพลอะห์มัด อิสมาอีล', 'Maréchal Ahmed Ismaïl', 'المشير أحمد إسماعيل'),
  azhar_university: st('알아즈하르 대학교', 'Al-Azhar University', 'アズハル大学', '爱资哈尔大学', '愛資哈爾大學', 'Университет аль-Азхар', 'Al-Azhar-Universität', 'अल-अज़हर विश्वविद्यालय', 'Universidad de al-Azhar', 'มหาวิทยาลัยอัลอัซฮัร', 'Université al-Azhar', 'جامعة الأزهر'),
  // Ring Road BRT
  suez_road: st('수에즈 로드', 'Suez Road', 'スエズ道路', '苏伊士路', '蘇伊士路', 'Суэцкое шоссе', 'Suez-Straße', 'स्वेज़ रोड', 'Carretera de Suez', 'ถนนสุเอซ', 'Route de Suez', 'طريق السويس'),
  police_academy: st('경찰학교', 'Police Academy', '警察学校', '警察学院', '警察學院', 'Полицейская академия', 'Polizeiakademie', 'पुलिस अकादमी', 'Academia de Policía', 'โรงเรียนนายร้อยตำรวจ', 'Académie de police', 'أكاديمية الشرطة'),

  // 17 Omitted Dots — Line 3, Nasser to Cairo Stadium
  el_geish: st('엘게이시', 'El Geish', 'エル・ゲイシュ', '盖什', '蓋什', 'Эль-Гейш', 'El Geish', 'अल-जैश', 'El Geish', 'อัลญัยช์', 'El-Geich', 'الجيش'),
  abdou_pasha: st('압두 파샤', 'Abdou Pasha', 'アブドゥ・パシャ', '阿卜杜帕夏', '阿卜杜帕夏', 'Абду-паша', 'Abdou Pascha', 'अब्दु पाशा', 'Abdou Pachá', 'อับดุปาชา', 'Abdou Pacha', 'عبده باشا'),
  // Dots — east loop, Line 3
  koleyet_el_banat: st('여자대학', 'Koleyet El Banat', '女子大学', '女子学院', '女子學院', 'Куллият-эль-Банат', 'Koleyet El Banat', 'कुल्लियत अल-बनात', 'Koleyet El Banat', 'วิทยาลัยสตรี', 'Koleyet el-Banat', 'كلية البنات'),
  haroun: st('하룬', 'Haroun', 'ハールーン', '哈伦', '哈倫', 'Харун', 'Haroun', 'हारून', 'Haroun', 'ฮารูน', 'Haroun', 'هارون'),
  alf_maskan: st('알프 마스칸', 'Alf Maskan', 'アルフ・マスカン', '阿尔夫马斯坎', '阿爾夫馬斯坎', 'Альф-Маскан', 'Alf Maskan', 'अल्फ़ मस्कन', 'Alf Maskan', 'อัลฟ์มัสกัน', 'Alf Maskan', 'ألف مسكن'),
  el_nozha: st('엘노즈하', 'El Nozha', 'エル・ヌズハ', '努兹哈', '努茲哈', 'Эн-Нузха', 'El Nozha', 'अन-नुज़हा', 'El Nozha', 'อันนุซฮะฮ์', 'El Nozha', 'النزهة'),
  qobaa: st('코바', 'Qubaa', 'クバー', '库巴', '庫巴', 'Куба', 'Qubaa', 'क़ुबा', 'Qubaa', 'กุบาอ์', 'Qoubaa', 'قباء'),
  el_haykestep: st('엘헤익스텝', 'El Haykestep', 'エル・ハイケステップ', '海克斯泰普', '海克斯泰普', 'Эль-Хайкестеп', 'El Haykestep', 'अल-हैकस्टेप', 'El Haykestep', 'อัลไฮเคสเต็ป', 'El Haykestep', 'الهايكستب'),
  // Dots — east loop, monorail
  r2: st('R2 지구', 'R2 District', 'R2地区', 'R2区', 'R2區', 'Район R2', 'Viertel R2', 'R2 डिस्ट्रिक्ट', 'Distrito R2', 'ย่าน R2', 'Quartier R2', 'الحي R2'),
  fattah_alim: st('파타흐 알알림 모스크', 'Al-Fattah Al-Alim Mosque', 'ファッターフ・アリーム・モスク', '法塔赫·阿利姆清真寺', '法塔赫·阿利姆清真寺', 'Мечеть аль-Фаттах аль-Алим', 'Al-Fattah-al-Alim-Moschee', 'अल-फ़त्ताह अल-अलीम मस्जिद', 'Mezquita Al-Fattah Al-Alim', 'มัสยิดอัลฟัตตาห์อัลอะลีม', 'Mosquée Al-Fattah Al-Alim', 'مسجد الفتاح العليم'),
  golden_square: st('골든 스퀘어', 'Golden Square', 'ゴールデン・スクエア', '黄金广场', '黃金廣場', 'Голден-Сквер', 'Golden Square', 'गोल्डन स्क्वायर', 'Golden Square', 'โกลเดนสแควร์', 'Golden Square', 'جولدن سكوير'),
  investors: st('투자자 지구', "Investors' District", '投資家地区', '投资者区', '投資者區', 'Район инвесторов', 'Investorenviertel', 'इन्वेस्टर्स डिस्ट्रिक्ट', 'Zona de Inversores', 'ย่านนักลงทุน', 'Quartier des investisseurs', 'المستثمرين'),
  air_force_hospital: st('공군병원', 'Air Force Hospital', '空軍病院', '空军医院', '空軍醫院', 'Госпиталь ВВС', 'Luftwaffenkrankenhaus', 'वायुसेना अस्पताल', 'Hospital de la Fuerza Aérea', 'โรงพยาบาลกองทัพอากาศ', "Hôpital de l'armée de l'air", 'المستشفى الجوي'),
  jehan_sadat: st('지한 사다트', 'Jehan Sadat', 'ジーハーン・サダト', '吉汉·萨达特', '吉漢·沙達特', 'Джихан Садат', 'Jehan Sadat', 'जिहान सादात', 'Jehan Sadat', 'ญีฮาน ซาดัต', 'Jehan Sadate', 'جيهان السادات'),
  seventh_district: st('제7지구', 'Seventh District', '第7地区', '第七区', '第七區', 'Седьмой район', 'Siebter Bezirk', 'सातवाँ ज़िला', 'Séptimo Distrito', 'เขตที่ 7', 'Septième District', 'الحي السابع'),
  hesham_barakat_m: HESHAM_BARAKAT,
  // Dots — Ring Road BRT
  festival_city: st('카이로 페스티벌 시티', 'Cairo Festival City', 'カイロ・フェスティバル・シティ', '开罗节日城', '開羅節日城', 'Каир Фестивал Сити', 'Cairo Festival City', 'काहिरा फ़ेस्टिवल सिटी', 'Cairo Festival City', 'ไคโรเฟสติวัลซิตี', 'Cairo Festival City', 'كايرو فستيفال سيتي'),
};

/** Non-breaking space, as `formatCurrency` writes it between symbol, number and scale word */
const NB = ' ';

/**
 * Card amount (core units, 1 unit = EGP 3,000,000) as each locale's currency formatter writes it,
 * in the order en, ja, zh-CN, zh-TW, ru, de, hi, es, th, fr, ar. Card amounts are multiples of 5
 * units, so every figure is a whole number of millions of pounds.
 */
const money = (units: number): string[] => {
  const millions = units * 3;
  const group = (n: number) => n.toLocaleString('en-US');
  const cjk = (eok: string, man: string) =>
    millions >= 100 ? `E£${millions / 100}${eok}` : `E£${group(millions * 100)}${man}`;
  return [
    `E£${group(millions)}M`,
    cjk('億', '万'),
    cjk('亿', '万'),
    cjk('億', '萬'),
    `${millions}${NB}млн${NB}E£`,
    `${millions}${NB}Mio.${NB}E£`,
    `E£${(millions / 10).toLocaleString('en-IN')} करोड़`,
    `${millions}${NB}M${NB}E£`,
    `E£${millions} ล้าน`,
    `${millions}${NB}M${NB}E£`,
    `${millions} مليون ج.م`,
  ];
};

/** French "jusqu'à …" target, with the article a French station name needs ("à l'Opéra") */
const FR_GOTO: Record<string, string> = {
  opera: "à l'Opéra",
  cbd: "au Quartier d'affaires",
};

/** German "Rücke … vor" target where a plain "nach …" would not read ("zur Oper") */
const DE_GOTO: Record<string, string> = {
  opera: 'zur Oper',
  cbd: 'ins Geschäftsviertel',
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
  /** Advance to a station, named as that locale names it in `CAIRO_STATION_I18N` */
  goto: (stationId: string): L12 => {
    const n = LOCALES.map((loc) => CAIRO_STATION_I18N[stationId][loc]?.name ?? '');
    return [
      `${koRo(n[0])} 간다. 운영사가 있으면 사용료를 낸다`,
      `Advance to ${n[1]}. Pay rent if operated by another player.`,
      `${n[2]}へ移動する。運営社がいれば使用料を支払う。`,
      `前往${n[3]}站。如有运营方须支付使用费。`,
      `前往${n[4]}站。如有營運方須支付使用費。`,
      `Перейдите на станцию «${n[5]}». Если есть оператор, заплатите сбор.`,
      `Rücke ${DE_GOTO[stationId] ?? `nach ${n[6]}`} vor. Zahle Gebühr, falls vergeben.`,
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

export const CAIRO_CARD_I18N: Record<string, LocalizedText<{ title: string; text: string }>> = {
  'cai-news-1': card(
    ['라마단 밤 심야 연장 운행', 'Late-Night Service for Ramadan Nights', 'ラマダンの夜の深夜延長運転', '斋月之夜深夜延长运营', '齋月之夜深夜延長營運', 'Продлённая ночная работа в Рамадан', 'Verlängerter Nachtbetrieb im Ramadan', 'रमज़ान की रातों में देर रात तक सेवा', 'Servicio nocturno ampliado en las noches de Ramadán', 'ขยายเวลาเดินรถคืนรอมฎอน', 'Service de nuit prolongé pendant le ramadan', 'تمديد التشغيل في ليالي رمضان'],
    T.settle()
  ),
  'cai-news-2': card(
    ['카이로 오페라 하우스 갈라 공연', 'Gala Night at the Cairo Opera House', 'カイロ・オペラハウスのガラ公演', '开罗歌剧院盛典演出', '開羅歌劇院盛典演出', 'Гала-вечер в Каирском оперном театре', 'Galaabend im Opernhaus Kairo', 'काहिरा ओपेरा हाउस में गाला शाम', 'Gala en la Ópera de El Cairo', 'การแสดงกาลาที่โรงอุปรากรไคโร', "Soirée de gala à l'Opéra du Caire", 'حفل ساهر في دار الأوبرا المصرية'],
    T.goto('opera')
  ),
  'cai-news-3': card(
    ['칸 엘칼릴리 라마단 야시장', 'Ramadan Night Market in Khan el-Khalili', 'ハーン・ハリーリのラマダン夜市', '汗哈利利斋月夜市', '汗哈利利齋月夜市', 'Ночной рынок Рамадана в Хан-эль-Халили', 'Ramadan-Nachtmarkt im Khan el-Khalili', 'ख़ान अल-ख़लीली में रमज़ान रात्रि बाज़ार', 'Mercado nocturno de Ramadán en Jan el-Jalili', 'ตลาดกลางคืนรอมฎอนที่ข่านอัลเคาะลีลี', 'Marché nocturne du ramadan à Khan el-Khalili', 'سوق رمضان الليلي في خان الخليلي'],
    T.goto('attaba')
  ),
  'cai-news-4': card(
    ['함신 모래바람으로 버스 운행 중단', 'Khamsin Sandstorm Halts Buses', 'ハムシーンの砂嵐でバス運休', '喀新风沙暴致公交停运', '喀新風沙暴致公車停駛', 'Хамсин остановил автобусы', 'Chamsin-Sandsturm stoppt die Busse', 'ख़मसीन रेतीले तूफ़ान से बसें बंद', 'La tormenta de arena del jamsín detiene los autobuses', 'พายุทรายคัมซีนทำให้รถเมล์หยุดวิ่ง', 'Le khamsin immobilise les bus', 'رياح الخماسين توقف الحافلات'],
    T.hub()
  ),
  'cai-news-5': card(
    ['나일강 펠루카 축제로 다리 정체', 'Felucca Festival Jams the Nile Bridges', 'ナイル川ファルーカ祭りで橋が渋滞', '尼罗河三角帆船节致桥梁拥堵', '尼羅河三角帆船節致橋梁壅塞', 'Праздник фелук: пробки на мостах через Нил', 'Felukenfest verstopft die Nilbrücken', 'फ़लूका उत्सव से नील के पुलों पर जाम', 'El festival de falucas colapsa los puentes del Nilo', 'เทศกาลเรือเฟลุกกาทำสะพานข้ามไนล์ติดขัด', 'La fête des felouques bloque les ponts du Nil', 'مهرجان الفلوكة يزحم جسور النيل'],
    T.hub()
  ),
  'cai-news-6': card(
    ['기자 피라미드 빛과 소리 쇼', 'Sound and Light Show at the Giza Pyramids', 'ギザのピラミッド音と光のショー', '吉萨金字塔声光秀', '吉薩金字塔聲光秀', 'Шоу «Звук и свет» у пирамид Гизы', 'Licht-und-Ton-Show an den Pyramiden von Gizeh', 'गीज़ा के पिरामिडों पर ध्वनि और प्रकाश शो', 'Espectáculo de luz y sonido en las pirámides de Guiza', 'การแสดงแสงสีเสียงที่พีระมิดกีซา', 'Son et lumière aux pyramides de Gizeh', 'عرض الصوت والضوء عند أهرامات الجيزة'],
    T.landmark()
  ),
  'cai-news-7': card(
    ['대이집트 박물관 광고 계약', 'Grand Egyptian Museum Ad Deal', '大エジプト博物館の広告契約', '大埃及博物馆广告合约', '大埃及博物館廣告合約', 'Рекламный контракт с Большим египетским музеем', 'Werbevertrag mit dem Großen Ägyptischen Museum', 'ग्रैंड इजिप्शियन म्यूज़ियम विज्ञापन सौदा', 'Contrato publicitario con el Gran Museo Egipcio', 'สัญญาโฆษณากับพิพิธภัณฑ์อียิปต์ใหญ่', 'Contrat publicitaire avec le Grand Musée égyptien', 'عقد إعلاني مع المتحف المصري الكبير'],
    T.collect(50)
  ),
  'cai-news-8': card(
    ['승강장 안전 캠페인 표창', 'Platform Safety Campaign Award', 'ホーム安全キャンペーン表彰', '站台安全宣传表彰', '月台安全宣導表揚', 'Награда за кампанию безопасности на платформах', 'Preis für Bahnsteig-Sicherheitskampagne', 'प्लेटफ़ॉर्म सुरक्षा अभियान सम्मान', 'Premio a la campaña de seguridad en andenes', 'รางวัลรณรงค์ความปลอดภัยบนชานชาลา', 'Prix de la campagne de sécurité sur les quais', 'جائزة حملة السلامة على الأرصفة'],
    T.free()
  ),
  'cai-news-9': card(
    ['낙타 대상 행렬로 도로 통제', 'Camel Caravan Closes the Road', 'ラクダの隊商で道路封鎖', '骆驼商队封路', '駱駝商隊封路', 'Караван верблюдов перекрыл дорогу', 'Kamelkarawane sperrt die Straße', 'ऊँटों के कारवाँ से सड़क बंद', 'Una caravana de camellos corta la calle', 'ขบวนคาราวานอูฐปิดถนน', 'Une caravane de chameaux bloque la route', 'قافلة جمال تغلق الطريق'],
    T.back3()
  ),
  'cai-news-10': card(
    ['변전소 정전으로 운행 중단', 'Substation Outage Halts Service', '変電所の停電で運転見合わせ', '变电站停电暂停运营', '變電站停電暫停營運', 'Отключение подстанции остановило движение', 'Ausfall eines Umspannwerks legt Betrieb lahm', 'सबस्टेशन में बिजली गुल होने से सेवा ठप', 'Apagón en una subestación detiene el servicio', 'สถานีไฟฟ้าย่อยขัดข้องจนต้องหยุดเดินรถ', 'Une panne de sous-station interrompt le service', 'انقطاع الكهرباء في محطة تحويل يوقف الخدمة'],
    T.jail()
  ),
  'cai-news-11': card(
    ['선로·승강장 모래 제거 작업', 'Sand Clearance on Tracks and Platforms', '線路・ホームの砂除去作業', '轨道与站台清沙作业', '軌道與月台清沙作業', 'Очистка путей и платформ от песка', 'Sandräumung an Gleisen und Bahnsteigen', 'ट्रैक और प्लेटफ़ॉर्म से रेत हटाने का काम', 'Retirada de arena en vías y andenes', 'งานกำจัดทรายบนรางและชานชาลา', 'Désensablement des voies et des quais', 'إزالة الرمال عن القضبان والأرصفة'],
    T.repairs(25, 100)
  ),
  'cai-news-12': card(
    ['람세스역 고속열차 개통', 'High-Speed Trains Arrive at Ramses Station', 'ラムセス駅に高速列車開業', '拉美西斯站高铁开通', '拉美西斯站高鐵通車', 'На вокзал Рамсес пришли скоростные поезда', 'Schnellzüge am Bahnhof Ramses', 'रमसेस स्टेशन पर हाई-स्पीड ट्रेनें', 'Llegan los trenes de alta velocidad a la estación de Ramsés', 'รถไฟความเร็วสูงเปิดให้บริการที่สถานีรามเสส', 'Les trains à grande vitesse arrivent en gare Ramsès', 'وصول القطار السريع إلى محطة رمسيس'],
    T.goto('al_shohadaa')
  ),
  'cai-news-13': card(
    ['아이코닉 타워 전망대 개장', 'Iconic Tower Observation Deck Opens', 'アイコニック・タワー展望台オープン', '标志塔观景台开放', '標誌塔觀景台開放', 'Открыта смотровая площадка Iconic Tower', 'Aussichtsplattform des Iconic Tower eröffnet', 'आइकॉनिक टॉवर का प्रेक्षण डेक खुला', 'Abre el mirador de la Iconic Tower', 'เปิดจุดชมวิวไอคอนิกทาวเวอร์', "Ouverture de l'observatoire de l'Iconic Tower", 'افتتاح منصة المشاهدة في البرج الأيقوني'],
    T.goto('cbd')
  ),
  'cai-news-14': card(
    ['신행정수도 이전 교통 기금', 'New Capital Relocation Transit Fund', '新行政首都移転交通基金', '新行政首都迁都交通基金', '新行政首都遷都交通基金', 'Транспортный фонд переезда в новую столицу', 'Verkehrsfonds für den Umzug in die neue Hauptstadt', 'नई राजधानी स्थानांतरण परिवहन कोष', 'Fondo de transporte para el traslado a la Nueva Capital', 'กองทุนคมนาคมย้ายเมืองหลวงใหม่', 'Fonds de transport pour le transfert vers la nouvelle capitale', 'صندوق النقل لانتقال الوزارات إلى العاصمة الجديدة'],
    T.collect(150)
  ),
  'cai-news-15': card(
    ['아프리카 교통 협의회 의장 선출', 'Elected Chair of the African Transit Council', 'アフリカ交通協議会の議長に選出', '当选非洲交通理事会主席', '當選非洲交通理事會主席', 'Избрание председателем Африканского транспортного совета', 'Vorsitz im Afrikanischen Verkehrsrat', 'अफ़्रीकी परिवहन परिषद के अध्यक्ष चुने गए', 'Elegido presidente del Consejo Africano del Transporte', 'ได้รับเลือกเป็นประธานสภาคมนาคมแอฟริกา', 'Élu à la présidence du Conseil africain des transports', 'انتخاب رئيسًا لمجلس النقل الأفريقي'],
    T.payEach(50)
  ),
  'cai-news-16': card(
    ['열차 안 흡연 과태료', 'Fine for Smoking on the Train', '車内喫煙の過料', '车厢内吸烟罚款', '車廂內吸菸罰款', 'Штраф за курение в поезде', 'Bußgeld fürs Rauchen im Zug', 'ट्रेन में धूम्रपान पर जुर्माना', 'Multa por fumar en el tren', 'ค่าปรับสูบบุหรี่บนรถไฟ', 'Amende pour avoir fumé dans le train', 'غرامة التدخين داخل القطار'],
    T.pay(15)
  ),
  'cai-notice-1': card(
    ['통합 교통카드 정산', 'Integrated Mobility Card Settlement', '交通ICカード統合精算', '交通卡统一结算', '交通卡統一結算', 'Расчёт по единой транспортной карте', 'Abrechnung der integrierten Mobilitätskarte', 'एकीकृत मोबिलिटी कार्ड निपटान', 'Liquidación de la tarjeta de movilidad integrada', 'สรุปยอดบัตรเดินทางร่วม', 'Règlement de la carte de mobilité intégrée', 'تسوية بطاقة التنقل الموحدة'],
    T.settle()
  ),
  'cai-notice-2': card(
    ['교통카드 운임 환급', 'Transit Card Fare Refund', '交通カード運賃払い戻し', '交通卡票款退还', '交通卡票款退還', 'Возврат платы по транспортной карте', 'Fahrgelderstattung auf der Verkehrskarte', 'ट्रांज़िट कार्ड किराया वापसी', 'Reembolso de tarifa en la tarjeta', 'เงินคืนค่าโดยสารในบัตรเดินทาง', 'Remboursement de trajets sur la carte de transport', 'استرداد أجرة بطاقة النقل'],
    T.collect(200)
  ),
  'cai-notice-3': card(
    ['전 노선 정밀 안전 점검', 'Network-Wide Safety Inspection', '全線精密安全点検', '全线精密安全检查', '全線精密安全檢查', 'Полная проверка безопасности сети', 'Sicherheitsprüfung im ganzen Netz', 'पूरे नेटवर्क की सुरक्षा जाँच', 'Inspección de seguridad en toda la red', 'ตรวจสอบความปลอดภัยทั่วทั้งระบบ', 'Inspection de sécurité sur tout le réseau', 'فحص سلامة شامل للشبكة'],
    T.pay(50)
  ),
  'cai-notice-4': card(
    ['역사 상업 임대권 매각', 'Station Retail Leases Sold', '駅構内テナント権の売却', '车站商铺租赁权出售', '車站商鋪租賃權出售', 'Продажа права аренды торговых площадей', 'Verkauf von Ladenmietrechten im Bahnhof', 'स्टेशन दुकान पट्टा अधिकार बिक्री', 'Venta de concesiones comerciales en estaciones', 'ขายสิทธิการเช่าพื้นที่ค้าปลีกในสถานี', 'Vente des baux commerciaux en station', 'بيع عقود إيجار المتاجر في المحطات'],
    T.collect(50)
  ),
  'cai-notice-5': card(
    ['무사고 안전 표창', 'Accident-Free Safety Award', '無事故安全表彰', '无事故安全表彰', '無事故安全表揚', 'Награда за безаварийную работу', 'Auszeichnung für unfallfreien Betrieb', 'दुर्घटना-मुक्त सुरक्षा सम्मान', 'Premio a la seguridad sin accidentes', 'รางวัลความปลอดภัยไร้อุบัติเหตุ', 'Distinction zéro accident', 'جائزة السلامة لانعدام الحوادث'],
    T.free()
  ),
  'cai-notice-6': card(
    ['특별 안전 감사', 'Special Safety Audit', '特別安全監査', '特别安全审计', '特別安全稽核', 'Внеплановый аудит безопасности', 'Sonderprüfung der Sicherheit', 'विशेष सुरक्षा ऑडिट', 'Auditoría especial de seguridad', 'ตรวจความปลอดภัยเป็นกรณีพิเศษ', 'Audit spécial de sécurité', 'تدقيق سلامة خاص'],
    T.jail()
  ),
  'cai-notice-7': card(
    ['나일 크루즈 관광 수익 배분', 'Nile Cruise Tourism Revenue Share', 'ナイル・クルーズ観光収益の配分', '尼罗河游轮旅游收益分成', '尼羅河遊輪觀光收益分成', 'Доля доходов от круизов по Нилу', 'Anteil an den Einnahmen der Nilkreuzfahrten', 'नील क्रूज़ पर्यटन राजस्व हिस्सा', 'Reparto de ingresos de los cruceros por el Nilo', 'ส่วนแบ่งรายได้ท่องเที่ยวล่องเรือไนล์', 'Part des recettes des croisières sur le Nil', 'حصة من عائدات سياحة الرحلات النيلية'],
    T.collect(100)
  ),
  'cai-notice-8': card(
    ['차량기지 태양광 전력 절감', 'Depot Solar Power Savings', '車両基地の太陽光発電による節電', '车辆段太阳能节电', '車輛基地太陽能節電', 'Экономия за счёт солнечных панелей в депо', 'Stromersparnis durch Solaranlage im Depot', 'डिपो में सौर ऊर्जा से बिजली बचत', 'Ahorro con energía solar en las cocheras', 'ประหยัดไฟด้วยพลังงานแสงอาทิตย์ที่ศูนย์ซ่อมบำรุง', 'Économies grâce aux panneaux solaires du dépôt', 'توفير الكهرباء بالطاقة الشمسية في المستودع'],
    T.collect(20)
  ),
  'cai-notice-9': card(
    ['1987년 9월 27일 개통 기념일', 'Opening Anniversary (27 September 1987)', '1987年9月27日開業記念日', '1987年9月27日开通纪念日', '1987年9月27日通車紀念日', 'Годовщина открытия (27 сентября 1987)', 'Jahrestag der Eröffnung (27. September 1987)', 'उद्घाटन वर्षगाँठ (27 सितंबर 1987)', 'Aniversario de la inauguración (27 de septiembre de 1987)', 'วันครบรอบเปิดให้บริการ (27 กันยายน 1987)', 'Anniversaire de la mise en service (27 septembre 1987)', 'ذكرى الافتتاح (27 سبتمبر 1987)'],
    T.collectEach(10)
  ),
  'cai-notice-10': card(
    ['철도 보험 만기 수령', 'Rail Insurance Matures', '鉄道保険の満期受取', '铁路保险期满领取', '鐵路保險期滿領取', 'Выплата по страховке железной дороги', 'Auszahlung der Bahnversicherung', 'रेल बीमा परिपक्वता भुगतान', 'Vencimiento del seguro ferroviario', 'ประกันภัยระบบรางครบกำหนด', "Échéance de l'assurance ferroviaire", 'استحقاق تأمين السكك الحديدية'],
    T.collect(100)
  ),
  'cai-notice-11': card(
    ['이슬람 카이로 역사지구 복원 분담금', 'Historic Cairo Restoration Levy', '歴史地区イスラーム・カイロ修復分担金', '开罗伊斯兰老城修复分摊金', '開羅伊斯蘭老城修復分攤金', 'Взнос на реставрацию исторического Каира', 'Umlage für die Restaurierung des historischen Kairo', 'ऐतिहासिक काहिरा जीर्णोद्धार अंशदान', 'Contribución a la restauración del Cairo histórico', 'เงินสมทบบูรณะย่านประวัติศาสตร์ไคโร', 'Contribution à la restauration du Caire historique', 'مساهمة في ترميم القاهرة التاريخية'],
    T.pay(100)
  ),
  'cai-notice-12': card(
    ['모노레일 무인운전 관제사 교육', 'Driverless Monorail Controller Training', 'モノレール無人運転の指令員研修', '单轨无人驾驶调度员培训', '單軌無人駕駛調度員培訓', 'Обучение диспетчеров беспилотного монорельса', 'Schulung für Fahrdienstleiter der fahrerlosen Einschienenbahn', 'चालकरहित मोनोरेल नियंत्रक प्रशिक्षण', 'Formación de controladores del monorraíl sin conductor', 'อบรมเจ้าหน้าที่ควบคุมโมโนเรลไร้คนขับ', 'Formation des régulateurs du monorail sans conducteur', 'تدريب مراقبي المونوريل ذاتي القيادة'],
    T.pay(50)
  ),
  'cai-notice-13': card(
    ['심야 운행 자문료', 'Night Service Consulting Fee', '深夜運行コンサルティング料', '夜间运营咨询费', '夜間營運諮詢費', 'Гонорар за консультации по ночному движению', 'Beraterhonorar für den Nachtverkehr', 'रात्रि सेवा परामर्श शुल्क', 'Honorarios de asesoría del servicio nocturno', 'ค่าที่ปรึกษาการเดินรถช่วงกลางคืน', 'Honoraires de conseil pour le service de nuit', 'رسوم استشارات الخدمة الليلية'],
    T.collect(25)
  ),
  'cai-notice-14': card(
    ['한여름 폭염 대비 냉방 정비', 'Heatwave Air-Conditioning Overhaul', '猛暑に備えた冷房整備', '酷暑空调检修', '酷暑空調檢修', 'Ремонт кондиционеров к летней жаре', 'Klimaanlagen-Wartung vor der Hitzewelle', 'लू से पहले वातानुकूलन रखरखाव', 'Revisión del aire acondicionado ante la ola de calor', 'ซ่อมบำรุงเครื่องปรับอากาศรับคลื่นความร้อน', 'Révision de la climatisation avant la canicule', 'صيانة التكييف استعدادًا لموجة الحر'],
    T.repairs(40, 115)
  ),
  'cai-notice-15': card(
    ['역사 건축 디자인상 2위', 'Station Architecture Design Award, 2nd Place', '駅舎建築デザイン賞2位', '车站建筑设计奖第二名', '車站建築設計獎第二名', 'Второе место за архитектуру станций', 'Platz 2 beim Architekturpreis für Stationen', 'स्टेशन वास्तुकला डिज़ाइन पुरस्कार में दूसरा स्थान', 'Segundo lugar en el premio de arquitectura de estaciones', 'รองชนะเลิศรางวัลออกแบบสถาปัตยกรรมสถานี', "2e place au prix d'architecture des stations", 'المركز الثاني في جائزة تصميم عمارة المحطات'],
    T.collect(10)
  ),
  'cai-notice-16': card(
    ['교통 기금 반환', 'Transit Fund Refund', '交通基金の返還', '交通基金返还', '交通基金返還', 'Возврат из транспортного фонда', 'Rückzahlung aus dem Verkehrsfonds', 'परिवहन निधि वापसी', 'Reembolso del fondo de transporte', 'เงินคืนจากกองทุนการขนส่ง', 'Remboursement du fonds des transports', 'استرداد من صندوق النقل'],
    T.collect(100)
  ),
};

// ---- Portuguese (pt) ------------------------------------------------------------------------
const PT_LINES: Record<string, string> = {
  EAST: 'Anel Leste (Linha 3 · LRT · Monotrilho)',
  NILE: 'Anel do Nilo (Linhas 1 · 2 · 3)',
  L3: 'Linha 3',
  BRT: 'BRT do Anel Rodoviário',
};

const PT_SEGMENTS: Record<string, string> = {
  east_l3: 'Linha 3',
  east_lrt: 'LRT',
  east_monorail: 'Monotrilho do Leste do Nilo',
  nile_l3: 'Linha 3',
  nile_l1: 'Linha 1',
  nile_l2: 'Linha 2',
};

const PT_ZONES: Record<string, string> = {
  A: 'Nasr City',
  B: 'Heliópolis',
  C: 'Centro',
  D: 'Nova Cairo',
  E: 'Gizé · Dokki',
  F: 'Zamalek · Imbaba',
  G: 'Mohandessin',
  H: 'El Nozha · El Obour',
  I: 'Nova Capital Administrativa',
  J: 'El Shorouk',
  K: 'Badr',
  L: 'Anel Rodoviário',
  M: 'Abbassia · Bab El Shaaria',
};

const PT_WATER: Record<string, string> = {
  nile: 'rio Nilo',
};

const PT_STATIONS: Record<string, string | readonly [string, string]> = {
  cairo_university: 'Universidade do Cairo',
  bulaq_el_dakrour: 'Bulaq El Dakrour',
  gamaat_el_dowal: ['Gamaat El Dowal', 'Gamaat El Dowal (rua da Liga Árabe)'],
  wadi_el_nil: 'Wadi El Nil',
  tawfikia: 'Tawfikia',
  kit_kat: 'Kit Kat',
  safaa_hegazy: ['Safaa Hegazy', 'Safaa Hegazy (Zamalek)'],
  maspero: 'Maspero',
  nasser: ['Nasser', 'Gamal Abdel Nasser'],
  orabi: 'Orabi',
  al_shohadaa: ['Al Shohadaa', 'Al Shohadaa (estação Ramsés)'],
  attaba: 'Attaba',
  mohamed_naguib: 'Mohamed Naguib',
  sadat: ['Sadat', 'Sadat (Praça Tahrir)'],
  opera: ['Ópera', 'Ópera · Torre do Cairo'],
  dokki: 'Dokki',
  el_behoos: 'El Behoos',
  bab_el_shaaria: 'Bab El Shaaria',
  abbassia: 'Abbassia',
  fair_zone: ['Parque de Exposições', 'Parque de Exposições Internacional do Cairo'],
  stadium: 'Estádio do Cairo',
  al_ahram: 'Al Ahram',
  heliopolis_sq: ['Heliópolis', 'Praça de Heliópolis'],
  nadi_el_shams: 'Nadi El Shams',
  hesham_barakat: 'Hesham Barakat',
  omar_ibn_el_khattab: 'Omar Ibn El Khattab',
  adly_mansour: ['Adly Mansour', 'Terminal de Integração Adly Mansour'],
  el_obour: 'El Obour',
  future: 'Mostakbal City',
  el_shorouk: 'El Shorouk',
  new_heliopolis: 'Nova Heliópolis',
  badr: 'Badr',
  el_robaiky: 'El Robaiky',
  hadayek_al_assema: 'Jardins da Capital',
  capital_airport: ['Aeroporto da Capital', 'Aeroporto Internacional da Capital'],
  arts_culture: 'Cidade das Artes e da Cultura',
  cbd: ['Distrito Financeiro', 'Distrito Financeiro · Iconic Tower'],
  r1: 'Distrito R1',
  beit_al_watan: 'Beit El Watan',
  lotus: 'Lotus',
  nargues: 'El Narges',
  one_ninety: ['One Ninety', 'One Ninety · BRT Marechal Tantawi'],
  tantawi: 'Marechal Tantawi',
  ahmed_ismail: 'Marechal Ahmed Ismail',
  azhar_university: 'Universidade de al-Azhar',
  suez_road: 'Estrada de Suez',
  police_academy: 'Academia de Polícia',
  koleyet_el_banat: 'Koleyet El Banat',
  haroun: 'Haroun',
  alf_maskan: 'Alf Maskan',
  el_nozha: 'El Nozha',
  qobaa: 'Qubaa',
  el_haykestep: 'El Haykestep',
  r2: 'Distrito R2',
  fattah_alim: 'Mesquita Al-Fattah Al-Alim',
  golden_square: 'Golden Square',
  investors: 'Distrito dos Investidores',
  air_force_hospital: 'Hospital da Força Aérea',
  jehan_sadat: 'Jehan Sadat',
  seventh_district: 'Sétimo Distrito',
  hesham_barakat_m: 'Hesham Barakat',
  el_geish: 'El Geish',
  abdou_pasha: 'Abdou Paxá',
  festival_city: 'Cairo Festival City',
};

const PT_CARDS: Record<string, readonly [string, string]> = {
  'cai-news-1': ['Serviço noturno estendido nas noites do Ramadã', 'Receba imediatamente um repasse tarifário extra.'],
  'cai-news-2': ['Noite de gala na Ópera do Cairo', 'Avance até a Ópera. Se houver operadora, pague a taxa de uso.'],
  'cai-news-3': ['Feira noturna do Ramadã no Khan el-Khalili', 'Avance até Attaba. Se houver operadora, pague a taxa de uso.'],
  'cai-news-4': ['Tempestade de areia do khamsin paralisa os ônibus', 'Avance até o polo de integração mais próximo. Se houver operadora, pague o dobro da taxa de uso.'],
  'cai-news-5': ['Festival de falucas congestiona as pontes do Nilo', 'Avance até o polo de integração mais próximo. Se houver operadora, pague o dobro da taxa de uso.'],
  'cai-news-6': ['Espetáculo de som e luz nas Pirâmides de Gizé', 'Avance até o ponto turístico mais próximo. Se houver operadora, pague a soma dos dados × 10.'],
  'cai-news-7': ['Contrato publicitário com o Grande Museu Egípcio', 'Receba E£ 150 mi.'],
  'cai-news-8': ['Prêmio da campanha de segurança nas plataformas', 'Passe de retomada. Guarde-o para sair de uma suspensão de serviço.'],
  'cai-news-9': ['Caravana de camelos fecha a rua', 'Volte 3 estações pelo trajeto percorrido.'],
  'cai-news-10': ['Pane em subestação paralisa o serviço', 'Serviço suspenso.'],
  'cai-news-11': ['Remoção de areia de trilhos e plataformas', 'Pague E£ 75 mi por nível de instalação e E£ 300 mi por complexo.'],
  'cai-news-12': ['Trens de alta velocidade chegam à estação Ramsés', 'Avance até Al Shohadaa. Se houver operadora, pague a taxa de uso.'],
  'cai-news-13': ['Inauguração do mirante da Iconic Tower', 'Avance até o Distrito Financeiro. Se houver operadora, pague a taxa de uso.'],
  'cai-news-14': ['Fundo de transporte da mudança para a Nova Capital', 'Receba E£ 450 mi.'],
  'cai-news-15': ['Eleito presidente do Conselho Africano de Transportes', 'Pague E£ 150 mi a cada outra operadora.'],
  'cai-news-16': ['Multa por fumar no trem', 'Pague E£ 45 mi.'],
  'cai-notice-1': ['Repasse do cartão de mobilidade integrada', 'Receba imediatamente um repasse tarifário extra.'],
  'cai-notice-2': ['Reembolso de tarifas no cartão de transporte', 'Receba E£ 600 mi.'],
  'cai-notice-3': ['Inspeção de segurança em toda a rede', 'Pague E£ 150 mi.'],
  'cai-notice-4': ['Venda de concessões comerciais nas estações', 'Receba E£ 150 mi.'],
  'cai-notice-5': ['Prêmio de segurança sem acidentes', 'Passe de retomada. Guarde-o para sair de uma suspensão de serviço.'],
  'cai-notice-6': ['Auditoria especial de segurança', 'Serviço suspenso.'],
  'cai-notice-7': ['Participação na receita dos cruzeiros pelo Nilo', 'Receba E£ 300 mi.'],
  'cai-notice-8': ['Economia com energia solar no pátio de manutenção', 'Receba E£ 60 mi.'],
  'cai-notice-9': ['Aniversário da inauguração (27 de setembro de 1987)', 'Receba E£ 30 mi de cada outra operadora.'],
  'cai-notice-10': ['Vencimento do seguro ferroviário', 'Receba E£ 300 mi.'],
  'cai-notice-11': ['Contribuição para a restauração do Cairo histórico', 'Pague E£ 300 mi.'],
  'cai-notice-12': ['Treinamento de controladores do monotrilho sem condutor', 'Pague E£ 150 mi.'],
  'cai-notice-13': ['Honorários de consultoria do serviço noturno', 'Receba E£ 75 mi.'],
  'cai-notice-14': ['Revisão do ar-condicionado para a onda de calor', 'Pague E£ 120 mi por nível de instalação e E£ 345 mi por complexo.'],
  'cai-notice-15': ['Segundo lugar no prêmio de arquitetura de estações', 'Receba E£ 30 mi.'],
  'cai-notice-16': ['Reembolso do fundo de transporte', 'Receba E£ 300 mi.'],
};

addLocaleText(CAIRO_LINE_I18N, 'pt', PT_LINES, 'cairo');
addLocaleText(CAIRO_SEGMENT_I18N, 'pt', PT_SEGMENTS, 'cairo');
addLocaleText(CAIRO_ZONE_I18N, 'pt', PT_ZONES, 'cairo');
addLocaleText(CAIRO_WATER_I18N, 'pt', PT_WATER, 'cairo');
addLocaleStationNames(CAIRO_STATION_I18N, 'pt', PT_STATIONS, 'cairo');
addLocaleCards(CAIRO_CARD_I18N, 'pt', PT_CARDS, 'cairo');

// ---- Italian (it) ---------------------------------------------------------------------------
const IT_LINES: Record<string, string> = {
  EAST: 'Anello Est (Linea 3 · LRT · Monorotaia)',
  NILE: 'Anello del Nilo (Linee 1 · 2 · 3)',
  L3: 'Linea 3',
  BRT: 'BRT della Circonvallazione',
};

const IT_SEGMENTS: Record<string, string> = {
  east_l3: 'Linea 3',
  east_lrt: 'LRT',
  east_monorail: 'Monorotaia del Nilo Est',
  nile_l3: 'Linea 3',
  nile_l1: 'Linea 1',
  nile_l2: 'Linea 2',
};

const IT_ZONES: Record<string, string> = {
  A: 'Nasr City',
  B: 'Eliopoli',
  C: 'Centro',
  D: 'Nuovo Cairo',
  E: 'Giza · Dokki',
  F: 'Zamalek · Imbaba',
  G: 'Mohandessin',
  H: 'El Nozha · El Obour',
  I: 'Nuova Capitale amministrativa',
  J: 'El Shorouk',
  K: 'Badr',
  L: 'Circonvallazione',
  M: 'Abbassia · Bab El Shaaria',
};

const IT_WATER: Record<string, string> = {
  nile: 'Nilo',
};

const IT_STATIONS: Record<string, string | readonly [string, string]> = {
  cairo_university: 'Università del Cairo',
  bulaq_el_dakrour: 'Bulaq El Dakrour',
  gamaat_el_dowal: ['Gamaat El Dowal', 'Gamaat El Dowal (via della Lega Araba)'],
  wadi_el_nil: 'Wadi El Nil',
  tawfikia: 'Tawfikia',
  kit_kat: 'Kit Kat',
  safaa_hegazy: ['Safaa Hegazy', 'Safaa Hegazy (Zamalek)'],
  maspero: 'Maspero',
  nasser: ['Nasser', 'Gamal Abdel Nasser'],
  orabi: 'Orabi',
  al_shohadaa: ['Al Shohadaa', 'Al Shohadaa (stazione di Ramses)'],
  attaba: 'Attaba',
  mohamed_naguib: 'Mohamed Naguib',
  sadat: ['Sadat', 'Sadat (piazza Tahrir)'],
  opera: ['Opera', 'Opera · Torre del Cairo'],
  dokki: 'Dokki',
  el_behoos: 'El Behoos',
  bab_el_shaaria: 'Bab El Shaaria',
  abbassia: 'Abbassia',
  fair_zone: ['Zona fieristica', 'Fiera internazionale del Cairo'],
  stadium: 'Stadio del Cairo',
  al_ahram: 'Al Ahram',
  heliopolis_sq: ['Eliopoli', 'Piazza di Eliopoli'],
  nadi_el_shams: 'Nadi El Shams',
  hesham_barakat: 'Hesham Barakat',
  omar_ibn_el_khattab: 'Omar Ibn El Khattab',
  adly_mansour: ['Adly Mansour', 'Nodo di interscambio Adly Mansour'],
  el_obour: 'El Obour',
  future: 'Mostakbal City',
  el_shorouk: 'El Shorouk',
  new_heliopolis: 'Nuova Eliopoli',
  badr: 'Badr',
  el_robaiky: 'El Robaiky',
  hadayek_al_assema: 'Giardini della Capitale',
  capital_airport: ['Aeroporto della Capitale', 'Aeroporto internazionale della Capitale'],
  arts_culture: 'Città delle Arti e della Cultura',
  cbd: ['Distretto finanziario', 'Distretto finanziario · Iconic Tower'],
  r1: 'Distretto R1',
  beit_al_watan: 'Beit El Watan',
  lotus: 'Lotus',
  nargues: 'El Narges',
  one_ninety: ['One Ninety', 'One Ninety · BRT Maresciallo Tantawi'],
  tantawi: 'Maresciallo Tantawi',
  ahmed_ismail: 'Maresciallo Ahmed Ismail',
  azhar_university: 'Università al-Azhar',
  suez_road: 'Strada di Suez',
  police_academy: 'Accademia di Polizia',
  koleyet_el_banat: 'Koleyet El Banat',
  haroun: 'Haroun',
  alf_maskan: 'Alf Maskan',
  el_nozha: 'El Nozha',
  qobaa: 'Qubaa',
  el_haykestep: 'El Haykestep',
  r2: 'Distretto R2',
  fattah_alim: 'Moschea Al-Fattah Al-Alim',
  golden_square: 'Golden Square',
  investors: 'Distretto degli Investitori',
  air_force_hospital: "Ospedale dell'Aeronautica",
  jehan_sadat: 'Jehan Sadat',
  seventh_district: 'Settimo Distretto',
  hesham_barakat_m: 'Hesham Barakat',
  el_geish: 'El Geish',
  abdou_pasha: 'Abdou Pascià',
  festival_city: 'Cairo Festival City',
};

const IT_CARDS: Record<string, readonly [string, string]> = {
  'cai-news-1': ['Servizio notturno prolungato nelle notti di Ramadan', 'Ricevi subito un incasso tariffario extra.'],
  'cai-news-2': ["Serata di gala all'Opera del Cairo", "Vai all'Opera. Se ha un operatore, paga il canone d'uso."],
  'cai-news-3': ['Mercato notturno del Ramadan a Khan el-Khalili', "Vai a Attaba. Se ha un operatore, paga il canone d'uso."],
  'cai-news-4': ['La tempesta di sabbia del khamsin ferma gli autobus', "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso."],
  'cai-news-5': ['La festa delle feluche intasa i ponti sul Nilo', "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso."],
  'cai-news-6': ['Spettacolo di suoni e luci alle piramidi di Giza', "Vai all'attrazione più vicina. Se ha un operatore, paga la somma dei dadi × 10."],
  'cai-news-7': ['Contratto pubblicitario con il Grande Museo Egizio', 'Ricevi 150 mln E£.'],
  'cai-news-8': ['Premio per la campagna di sicurezza sulle banchine', 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.'],
  'cai-news-9': ['Una carovana di cammelli blocca la strada', 'Torna indietro di 3 stazioni lungo il percorso fatto.'],
  'cai-news-10': ['Un guasto a una sottostazione blocca il servizio', 'Servizio sospeso.'],
  'cai-news-11': ['Rimozione della sabbia da binari e banchine', 'Paga 75 mln E£ per livello di impianto e 300 mln E£ per complesso.'],
  'cai-news-12': ['Arrivano i treni ad alta velocità alla stazione di Ramses', "Vai a Al Shohadaa. Se ha un operatore, paga il canone d'uso."],
  'cai-news-13': ['Apre la terrazza panoramica della Iconic Tower', "Vai al Distretto finanziario. Se ha un operatore, paga il canone d'uso."],
  'cai-news-14': ['Fondo trasporti per il trasferimento nella Nuova Capitale', 'Ricevi 450 mln E£.'],
  'cai-news-15': ['Eletto presidente del Consiglio africano dei trasporti', 'Paga 150 mln E£ a ciascun altro operatore.'],
  'cai-news-16': ['Multa per aver fumato in treno', 'Paga 45 mln E£.'],
  'cai-notice-1': ['Incasso della carta di mobilità integrata', 'Ricevi subito un incasso tariffario extra.'],
  'cai-notice-2': ['Rimborso tariffe della carta trasporti', 'Ricevi 600 mln E£.'],
  'cai-notice-3': ['Ispezione di sicurezza su tutta la rete', 'Paga 150 mln E£.'],
  'cai-notice-4': ['Vendita delle concessioni commerciali nelle stazioni', 'Ricevi 150 mln E£.'],
  'cai-notice-5': ['Premio sicurezza zero incidenti', 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.'],
  'cai-notice-6': ['Ispezione straordinaria di sicurezza', 'Servizio sospeso.'],
  'cai-notice-7': ['Quota dei ricavi delle crociere sul Nilo', 'Ricevi 300 mln E£.'],
  'cai-notice-8': ['Risparmio con il fotovoltaico al deposito', 'Ricevi 60 mln E£.'],
  'cai-notice-9': ["Anniversario dell'inaugurazione (27 settembre 1987)", 'Ricevi 30 mln E£ da ciascun altro operatore.'],
  'cai-notice-10': ['Scadenza della polizza assicurativa ferroviaria', 'Ricevi 300 mln E£.'],
  'cai-notice-11': ['Contributo per il restauro del Cairo storico', 'Paga 300 mln E£.'],
  'cai-notice-12': ['Formazione dei controllori della monorotaia senza conducente', 'Paga 150 mln E£.'],
  'cai-notice-13': ['Compenso di consulenza per il servizio notturno', 'Ricevi 75 mln E£.'],
  'cai-notice-14': ["Revisione dell'aria condizionata per l'ondata di caldo", 'Paga 120 mln E£ per livello di impianto e 345 mln E£ per complesso.'],
  'cai-notice-15': ['Secondo posto al premio di architettura delle stazioni', 'Ricevi 30 mln E£.'],
  'cai-notice-16': ['Rimborso dal fondo trasporti', 'Ricevi 300 mln E£.'],
};

addLocaleText(CAIRO_LINE_I18N, 'it', IT_LINES, 'cairo');
addLocaleText(CAIRO_SEGMENT_I18N, 'it', IT_SEGMENTS, 'cairo');
addLocaleText(CAIRO_ZONE_I18N, 'it', IT_ZONES, 'cairo');
addLocaleText(CAIRO_WATER_I18N, 'it', IT_WATER, 'cairo');
addLocaleStationNames(CAIRO_STATION_I18N, 'it', IT_STATIONS, 'cairo');
addLocaleCards(CAIRO_CARD_I18N, 'it', IT_CARDS, 'cairo');
