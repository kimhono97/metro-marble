import { BgmAct, CityOperatorNames, LocaleCode, LocalizedText } from '../../core/types';
import { addLocaleCards, addLocaleStationNames, addLocaleText } from '../localeOverlay';

/** Every locale of the Casablanca map, in the order the positional helpers below take them */
const LOCALES = ['ko', 'en', 'ja', 'zh-CN', 'zh-TW', 'ru', 'de', 'hi', 'es', 'th', 'fr', 'ar'] as const satisfies readonly LocaleCode[];

/** One string per locale, in `LOCALES` order (ko … ar) */
type L12 = [string, string, string, string, string, string, string, string, string, string, string, string];

export const CASABLANCA_MAP_I18N: LocalizedText<{
  name: string;
  subtitle: string;
  currencyUnit?: string;
}> = {
  ko: { name: '카사블랑카', subtitle: '트램 T1·T2·T4 순환 링 + T3 · 42개 역', currencyUnit: '억' },
  en: { name: 'Casablanca', subtitle: 'Tram T1 · T2 · T4 Ring + T3 · 42 Stations', currencyUnit: 'M' },
  ja: { name: 'カサブランカ', subtitle: 'トラムT1・T2・T4環状リング + T3 · 42駅', currencyUnit: '億' },
  'zh-CN': { name: '卡萨布兰卡', subtitle: '有轨电车T1·T2·T4环线 + T3 · 42座车站', currencyUnit: '亿' },
  'zh-TW': { name: '卡薩布蘭卡', subtitle: '路面電車T1·T2·T4環線 + T3 · 42座車站', currencyUnit: '億' },
  ru: { name: 'Касабланка', subtitle: 'Трамвайное кольцо T1 · T2 · T4 + T3 · 42 станции', currencyUnit: 'млн' },
  de: { name: 'Casablanca', subtitle: 'Straßenbahnring T1 · T2 · T4 + T3 · 42 Stationen', currencyUnit: 'Mio.' },
  hi: { name: 'कासाब्लांका', subtitle: 'ट्राम T1 · T2 · T4 रिंग + T3 · 42 स्टेशन', currencyUnit: 'करोड़' },
  es: { name: 'Casablanca', subtitle: 'Anillo de tranvía T1 · T2 · T4 + T3 · 42 estaciones', currencyUnit: 'M' },
  th: { name: 'คาซาบลังกา', subtitle: 'วงแหวนรถราง T1 · T2 · T4 + T3 · 42 สถานี', currencyUnit: 'ล้าน' },
  fr: { name: 'Casablanca', subtitle: 'Anneau du tramway T1 · T2 · T4 + T3 · 42 stations', currencyUnit: 'M' },
  ar: { name: 'الدار البيضاء', subtitle: 'حلقة الترامواي T1 · T2 · T4 + T3 · 42 محطة', currencyUnit: 'مليون' },
  pt: { name: 'Casablanca', subtitle: 'Anel do tramway T1 · T2 · T4 + T3 · 42 estações', currencyUnit: 'mi' },
  it: { name: 'Casablanca', subtitle: 'Anello tranviario T1 · T2 · T4 + T3 · 42 stazioni', currencyUnit: 'mln' },
};

// Strictly fictional operators (never Casa Tramway / Casatramway, Casabusway, Casa Transports, RATP
// Dev, ONCF, Al Boraq / البراق, Al Bidaoui, Alsa, M'dina Bus, CTM, Supratours, Alstom)
export const CASABLANCA_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = {
  ko: {
    defaultHuman: '아틀라스레일',
    defaultGuest: '안파트랜짓',
    aiPool: [
      '안파트랜짓', '대서양트램', '메디나급행', '젤리주선',
      '아르간철도', '코르니슈전철', '그나와급행', '카스바모빌리티',
      '엘행크선', '민트티레일', '리아드교통', '셰르기급행',
    ],
  },
  en: {
    defaultHuman: 'Atlas Rail',
    defaultGuest: 'Anfa Transit',
    aiPool: [
      'Anfa Transit', 'Atlantic Tram', 'Medina Express', 'Zellige Line',
      'Argan Railway', 'Corniche Electric', 'Gnawa Express', 'Kasbah Mobility',
      'El Hank Line', 'Mint Tea Rail', 'Riad Transit', 'Chergui Express',
    ],
  },
  ja: {
    defaultHuman: 'アトラス鉄道',
    defaultGuest: 'アンファ交通',
    aiPool: [
      'アンファ交通', '大西洋トラム', 'メディナ急行', 'ゼリージュ線',
      'アルガン鉄道', 'コルニッシュ電鉄', 'グナワ急行', 'カスバ運輸',
      'エル・ハンク線', 'ミントティー鉄道', 'リヤド交通', 'シェルギ急行',
    ],
  },
  'zh-CN': {
    defaultHuman: '阿特拉斯铁路',
    defaultGuest: '安法捷运',
    aiPool: [
      '安法捷运', '大西洋电车', '麦地那快线', '马赛克线',
      '阿甘铁道', '海滨电铁', '格纳瓦快线', '城堡运输',
      '汉克灯塔线', '薄荷茶铁路', '庭院捷运', '热风快线',
    ],
  },
  'zh-TW': {
    defaultHuman: '阿特拉斯鐵路',
    defaultGuest: '安法捷運',
    aiPool: [
      '安法捷運', '大西洋電車', '麥地那快線', '馬賽克線',
      '阿甘鐵道', '海濱電鐵', '格納瓦快線', '城堡運輸',
      '漢克燈塔線', '薄荷茶鐵路', '庭院捷運', '熱風快線',
    ],
  },
  ru: {
    defaultHuman: 'Атлас Рейл',
    defaultGuest: 'Анфа Транзит',
    aiPool: [
      'Анфа Транзит', 'Атлантик Трам', 'Медина Экспресс', 'Зеллидж Лайн',
      'Арган Рейлвей', 'Корниш Электро', 'Гнава Экспресс', 'Касба Транс',
      'Эль-Ханк Лайн', 'Мятный Чай Рейл', 'Риад Транзит', 'Шерги Экспресс',
    ],
  },
  de: {
    defaultHuman: 'Atlas-Bahn',
    defaultGuest: 'Anfa Transit',
    aiPool: [
      'Anfa Transit', 'Atlantik-Tram', 'Medina Express', 'Zellige-Linie',
      'Argan-Bahn', 'Corniche Elektrisch', 'Gnawa Express', 'Kasbah Verkehr',
      'El-Hank-Linie', 'Minztee-Bahn', 'Riad Transit', 'Chergui Express',
    ],
  },
  hi: {
    defaultHuman: 'एटलस रेल',
    defaultGuest: 'अनफ़ा ट्रांज़िट',
    aiPool: [
      'अनफ़ा ट्रांज़िट', 'अटलांटिक ट्राम', 'मदीना एक्सप्रेस', 'ज़ेलीज लाइन',
      'आर्गन रेलवे', 'कॉर्निश इलेक्ट्रिक', 'ग्नावा एक्सप्रेस', 'कसबा परिवहन',
      'अल हांक लाइन', 'पुदीना चाय रेल', 'रियाद ट्रांज़िट', 'शेरगी एक्सप्रेस',
    ],
  },
  es: {
    defaultHuman: 'Ferrocarril Atlas',
    defaultGuest: 'Anfa Tránsito',
    aiPool: [
      'Anfa Tránsito', 'Tranvía Atlántico', 'Medina Expreso', 'Línea Zellige',
      'Ferrocarril Argán', 'Corniche Eléctrico', 'Gnawa Expreso', 'Kasbah Movilidad',
      'Línea El Hank', 'Ferrocarril Té a la Menta', 'Riad Tránsito', 'Chergui Expreso',
    ],
  },
  th: {
    defaultHuman: 'แอตลาสเรล',
    defaultGuest: 'อันฟาทรานซิต',
    aiPool: [
      'อันฟาทรานซิต', 'แอตแลนติกแทรม', 'เมดินาเอ็กซ์เพรส', 'เซลลีจไลน์',
      'อาร์แกนเรลเวย์', 'คอร์นิชอิเล็กทริก', 'กนาวาเอ็กซ์เพรส', 'คัสบาห์โมบิลิตี',
      'เอลฮันก์ไลน์', 'มินต์ทีเรล', 'ริยาดทรานซิต', 'เชอร์กีเอ็กซ์เพรส',
    ],
  },
  fr: {
    defaultHuman: 'Rail Atlas',
    defaultGuest: 'Anfa Transit',
    aiPool: [
      'Anfa Transit', 'Tram Atlantique', 'Médina Express', 'Ligne Zellige',
      "Chemins de fer de l'Arganier", 'Corniche Électrique', 'Gnaoua Express', 'Kasbah Mobilité',
      'Ligne El Hank', 'Rail Thé à la menthe', 'Riad Transit', 'Chergui Express',
    ],
  },
  ar: {
    defaultHuman: 'سكك الأطلس',
    defaultGuest: 'أنفا للنقل',
    aiPool: [
      'أنفا للنقل', 'ترام الأطلسي', 'قطار المدينة السريع', 'خط الزليج',
      'سكة الأركان', 'كهرباء الكورنيش', 'كناوة السريع', 'القصبة للتنقل',
      'خط الهنك', 'سكك أتاي', 'الرياض للنقل', 'الشرقي السريع',
    ],
  },
  pt: {
    defaultHuman: 'Ferrovia Atlas',
    defaultGuest: 'Anfa Transportes',
    aiPool: [
      'Anfa Transportes', 'Tramway Atlântico', 'Medina Expresso', 'Linha Zellige',
      'Ferrovia Argan', 'Corniche Elétrica', 'Gnawa Expresso', 'Kasbah Mobilidade',
      'Linha El Hank', 'Ferrovia Chá de Hortelã', 'Riad Transportes', 'Chergui Expresso',
    ],
  },
  it: {
    defaultHuman: 'Ferrovia Atlas',
    defaultGuest: 'Anfa Trasporti',
    aiPool: [
      'Anfa Trasporti', 'Tram Atlantico', 'Medina Express', 'Linea Zellige',
      'Ferrovia Argan', 'Corniche Elettrica', 'Gnawa Express', 'Kasbah Mobilità',
      'Linea El Hank', 'Ferrovia Tè alla Menta', 'Riad Trasporti', 'Chergui Express',
    ],
  },
};

export const CASABLANCA_BGM_ACT_STYLES: LocalizedText<Record<BgmAct, string>> = {
  ko: { A: '그나와·겜브리와 카르카베', B: '샤아비·우드와 바이올린', C: '그나와 × 샤아비' },
  en: { A: 'Gnawa · Guembri & Qraqeb', B: 'Chaabi · Oud & Violin', C: 'Gnawa × Chaabi' },
  ja: { A: 'グナワ · ゲンブリ&カルカベ', B: 'シャアビ · ウード&ヴァイオリン', C: 'グナワ × シャアビ' },
  'zh-CN': { A: '格纳瓦 · 根布里琴与铁响板', B: '沙阿比 · 乌德琴与小提琴', C: '格纳瓦 × 沙阿比' },
  'zh-TW': { A: '格納瓦 · 根布里琴與鐵響板', B: '沙阿比 · 烏德琴與小提琴', C: '格納瓦 × 沙阿比' },
  ru: { A: 'Гнауа · гимбри и каркабы', B: 'Шааби · уд и скрипка', C: 'Гнауа × шааби' },
  de: { A: 'Gnawa · Guembri & Qraqeb', B: 'Chaabi · Oud & Violine', C: 'Gnawa × Chaabi' },
  hi: { A: 'ग्नावा · गेम्ब्री और क़राक़ेब', B: 'शाबी · ऊद और वायलिन', C: 'ग्नावा × शाबी' },
  es: { A: 'Gnawa · guembri y qraqeb', B: 'Chaabi · oud y violín', C: 'Gnawa × chaabi' },
  th: { A: 'กนาวา · เกมบรีและกรากับ', B: 'ชาอาบี · อู๊ดและไวโอลิน', C: 'กนาวา × ชาอาบี' },
  fr: { A: 'Gnaoua · guembri et qraqeb', B: 'Chaâbi · oud et violon', C: 'Gnaoua × chaâbi' },
  ar: { A: 'كناوة · الكمبري والقراقب', B: 'الشعبي · العود والكمان', C: 'كناوة × الشعبي' },
  pt: { A: 'Gnawa · guembri e qraqeb', B: 'Chaabi · oud e violino', C: 'Gnawa × chaabi' },
  it: { A: 'Gnawa · guembri e qraqeb', B: 'Chaabi · oud e violino', C: 'Gnawa × chaabi' },
};

/** `values` in `LOCALES` order (ko … ar) */
const loc12 = (values: L12): LocalizedText<string> => {
  const out: LocalizedText<string> = {};
  LOCALES.forEach((loc, i) => {
    out[loc] = values[i];
  });
  return out;
};

/** A Casa Tramway line as each locale calls a tram line ("Tramway T1" in French, as signed) */
const tram = (ref: string): LocalizedText<string> =>
  loc12([
    `트램 ${ref}`,
    `Tram ${ref}`,
    `トラム${ref}`,
    `有轨电车${ref}`,
    `路面電車${ref}`,
    `Трамвай ${ref}`,
    `Tram ${ref}`,
    `ट्राम ${ref}`,
    `Tranvía ${ref}`,
    `รถราง ${ref}`,
    `Tramway ${ref}`,
    `الترامواي ${ref}`,
  ]);

export const CASABLANCA_LINE_I18N: Record<string, LocalizedText<string>> = {
  RING: loc12([
    '트램 순환 링(T1·T2·T4)',
    'Tram Ring (T1 · T2 · T4)',
    'トラム環状リング(T1・T2・T4)',
    '有轨电车环线(T1·T2·T4)',
    '路面電車環線(T1·T2·T4)',
    'Трамвайное кольцо (T1 · T2 · T4)',
    'Straßenbahnring (T1 · T2 · T4)',
    'ट्राम रिंग (T1 · T2 · T4)',
    'Anillo de tranvía (T1 · T2 · T4)',
    'วงแหวนรถราง (T1 · T2 · T4)',
    'Anneau du tramway (T1 · T2 · T4)',
    'حلقة الترامواي (T1 · T2 · T4)',
  ]),
  T2: tram('T2'),
  T3: tram('T3'),
  T4: tram('T4'),
};

// The three named segments of the ring
export const CASABLANCA_SEGMENT_I18N: Record<string, LocalizedText<string>> = {
  t1: tram('T1'),
  t2: tram('T2'),
  t4: tram('T4'),
};

export const CASABLANCA_ZONE_I18N: Record<string, LocalizedText<string>> = {
  A: loc12(['물레이 라시드', 'Moulay Rachid', 'ムーレイ・ラシード', '穆莱·拉希德', '穆萊·拉希德', 'Мулай-Рашид', 'Moulay Rachid', 'मौलाय रशीद', 'Moulay Rachid', 'มูเลย์ราชีด', 'Moulay Rachid', 'مولاي رشيد']),
  B: loc12(['벤 음시크', "Ben M'Sick", 'ベン・ムシク', '本姆西克', '本姆西克', 'Бен-Мсик', "Ben M'Sick", 'बेन मसीक', "Ben M'Sick", 'เบนมซีก', "Ben M'Sick", 'بن مسيك']),
  C: loc12(['하이 모하마디', 'Hay Mohammadi', 'ハイ・モハマディ', '穆罕默迪区', '穆罕默迪區', 'Хай-Мохаммади', 'Hay Mohammadi', 'हय मोहम्मदी', 'Hay Mohammadi', 'ไฮโมฮัมมะดี', 'Hay Mohammadi', 'الحي المحمدي']),
  D: loc12(['벨베데르', 'Belvédère', 'ベルヴェデール', '贝尔韦德', '貝爾韋德', 'Бельведер', 'Belvédère', 'बेल्वेदेर', 'Belvédère', 'แบลเวแดร์', 'Belvédère', 'بلفدير']),
  E: loc12(['시디 오트만', 'Sidi Othmane', 'シディ・オスマン', '西迪奥斯曼', '西迪奧斯曼', 'Сиди-Осман', 'Sidi Othmane', 'सीदी उस्मान', 'Sidi Othmane', 'ซีดีออทมาน', 'Sidi Othmane', 'سيدي عثمان']),
  F: loc12(['스바타', 'Sbata', 'スバタ', '斯巴塔', '斯巴塔', 'Сбата', 'Sbata', 'स्बाता', 'Sbata', 'สบาตา', 'Sbata', 'سباتة']),
  G: loc12(['도심', 'City Centre', '中心街', '市中心', '市中心', 'Центр города', 'Stadtzentrum', 'शहर का केंद्र', 'Centro', 'ใจกลางเมือง', 'Centre-ville', 'وسط المدينة']),
  H: loc12(['에르미타주', 'Hermitage', 'エルミタージュ', '埃尔米塔日', '埃爾米塔日', 'Эрмитаж', 'Hermitage', 'हर्मिटाज', 'Hermitage', 'แอร์มีตาจ', 'Hermitage', 'لرمتاج']),
  I: loc12(['엘 피다', 'El Fida', 'エル・フィダ', '菲达', '菲達', 'Эль-Фида', 'El Fida', 'अल फ़िदा', 'El Fida', 'เอลฟีดา', 'El Fida', 'الفداء']),
  J: loc12(['하이 엘 파라', 'Hay El Farah', 'ハイ・エル・ファラ', '法拉区', '法拉區', 'Хай-эль-Фарах', 'Hay El Farah', 'हय अल फ़रह', 'Hay El Farah', 'ไฮเอลฟาราห์', 'Hay El Farah', 'حي الفرح']),
  K: loc12(['하이 아딜', 'Hay Adil', 'ハイ・アーディル', '阿迪勒区', '阿迪勒區', 'Хай-Адиль', 'Hay Adil', 'हय आदिल', 'Hay Adil', 'ไฮอาดิล', 'Hay Adil', 'حي عادل']),
  L: loc12(['메르스 술탄', 'Mers Sultan', 'メルス・スルタン', '梅尔斯苏丹', '梅爾斯蘇丹', 'Мерс-Султан', 'Mers Sultan', 'मेर्स सुल्तान', 'Mers Sultan', 'แมร์สสุลต่าน', 'Mers Sultan', 'مرس السلطان']),
};

export const CASABLANCA_WATER_I18N: Record<string, LocalizedText<string>> = {
  atlantic: loc12(['대서양', 'Atlantic Ocean', '大西洋', '大西洋', '大西洋', 'Атлантический океан', 'Atlantischer Ozean', 'अटलांटिक महासागर', 'Océano Atlántico', 'มหาสมุทรแอตแลนติก', 'Océan Atlantique', 'المحيط الأطلسي']),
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

/**
 * An interchange cell: two differently named stops joined by a short walk. The cell keeps the first
 * stop's name; the full name is both, "Abdelmoumen · Anoual" (the partner in `LOCALES` order).
 */
const pair = (entry: StationText, ...partner: L12): StationText => {
  const out: StationText = {};
  LOCALES.forEach((loc, i) => {
    const name = entry[loc]?.name ?? '';
    out[loc] = { name, fullName: `${name} · ${partner[i]}` };
  });
  return out;
};

/**
 * Names follow the official casatramway.ma network map: French as signed (Okba Ibn Nafii, Ali Yaata,
 * Driss El Harti / Idriss El Allam) and the Arabic script printed beside it (عبد المومن, حي التسير).
 * Latin-script locales keep the French names, as Paris does; the others transliterate them and
 * translate the descriptive ones (Place → square, Marché Central → central market).
 */
export const CASABLANCA_STATION_I18N: Record<string, StationText> = {
  // 42 Playable Cells — ring, T1
  okba: pair(
    st('오크바 이븐 나피', 'Okba Ibn Nafii', 'オクバ・イブン・ナーフィウ', '奥克巴·伊本·纳菲', '奧克巴·伊本·納菲', 'Окба ибн Нафи', 'Okba Ibn Nafii', 'ओक़बा इब्न नाफ़ी', 'Okba Ibn Nafii', 'อุกบะฮ์ อิบน์ นาฟิอ์', 'Okba Ibn Nafii', 'عقبة ابن نافع'),
    '물레이 라시드', 'Moulay Rachid', 'ムーレイ・ラシード', '穆莱·拉希德', '穆萊·拉希德', 'Мулай Рашид', 'Moulay Rachid', 'मौलाय रशीद', 'Moulay Rachid', 'มูเลย์ ราชีด', 'Moulay Rachid', 'مولاي رشيد'
  ),
  forces_aux: st('포르스 오질리에르', 'Forces Auxiliaires', 'フォルス・オクシリエール', '辅助部队', '輔助部隊', 'Форс-Оксильер', 'Forces Auxiliaires', 'फ़ोर्स ओक्सिलियेर', 'Forces Auxiliaires', 'ฟอร์ส ออกซีลีแยร์', 'Forces Auxiliaires', 'القوات المساعدة'),
  hay_raja: st('하이 라자', 'Hay Raja', 'ハイ・ラジャ', '拉贾区', '拉賈區', 'Хай-Раджа', 'Hay Raja', 'हय रजा', 'Hay Raja', 'ไฮ ราจา', 'Hay Raja', 'حي الرجاء'),
  ibn_tachfine: pair(
    st('이븐 타슈핀', 'Ibn Tachfine', 'イブン・ターシュフィーン', '伊本·塔什芬', '伊本·塔什芬', 'Ибн Ташфин', 'Ibn Tachfine', 'इब्न ताशफ़ीन', 'Ibn Tachfine', 'อิบน์ ตาชฟีน', 'Ibn Tachfine', 'إبن تاشفين'),
    '음다크라', 'Mdakra', 'ムダクラ', '姆达克拉', '姆達克拉', 'Мдакра', 'Mdakra', 'मदाकरा', 'Mdakra', 'มดากรา', 'Mdakra', 'المداكرة'
  ),
  hay_mohammadi: st('하이 모하마디', 'Hay Mohammadi', 'ハイ・モハマディ', '穆罕默迪区', '穆罕默迪區', 'Хай-Мохаммади', 'Hay Mohammadi', 'हय मोहम्मदी', 'Hay Mohammadi', 'ไฮ โมฮัมมะดี', 'Hay Mohammadi', 'الحي المحمدي'),
  ali_yaata: pair(
    st('알리 야타', 'Ali Yaata', 'アリ・ヤータ', '阿里·亚塔', '阿里·亞塔', 'Али Яата', 'Ali Yaata', 'अली याता', 'Ali Yaata', 'อาลี ยาตา', 'Ali Yaata', 'علي يعتة'),
    '카리에르 상트랄', 'Carrières Centrales', 'カリエール・サントラル', '中央采石场', '中央採石場', 'Карьер-Сантраль', 'Carrières Centrales', 'कारियेर सांत्राल', 'Carrières Centrales', 'การีแยร์ ซองตราล', 'Carrières Centrales', 'كريان سنطرال'
  ),
  abattoirs: st('옛 도축장', 'Anciens Abattoirs', 'アンシアン・アバトワール', '旧屠宰场', '舊屠宰場', 'Старые бойни', 'Anciens Abattoirs', 'पुराना बूचड़खाना', 'Anciens Abattoirs', 'โรงฆ่าสัตว์เก่า', 'Les Anciens Abattoirs', 'المجازر القديمة'),
  bahmad: st('바흐마드', 'Bahmad', 'バハマド', '巴哈马德', '巴哈馬德', 'Бахмад', 'Bahmad', 'बहमाद', 'Bahmad', 'บาห์มาด', 'Bahmad', 'با حماد'),
  casa_voyageurs: full(
    st('카사 부아야죄르', 'Casa-Voyageurs', 'カサ・ヴォワイヤジュール', '卡萨旅客站', '卡薩旅客站', 'Каса-Вояжёр', 'Casa-Voyageurs', 'कासा-वोयाज्यूर', 'Casa-Voyageurs', 'กาซา-วัวยาเฌอร์', 'Casa-Voyageurs', 'الدار البيضاء المسافرين'),
    '카사 부아야죄르역', 'Casa-Voyageurs Station', 'カサ・ヴォワイヤジュール駅', '卡萨布兰卡旅客站', '卡薩布蘭卡旅客站', 'Вокзал Каса-Вояжёр', 'Bahnhof Casa-Voyageurs', 'कासा-वोयाज्यूर स्टेशन', 'Estación de Casa-Voyageurs', 'สถานีรถไฟกาซา-วัวยาเฌอร์', 'Gare de Casa-Voyageurs', 'محطة الدار البيضاء المسافرين'
  ),
  al_yassir: st('알 야시르 광장', 'Place Al Yassir', 'アル・ヤーシル広場', '亚西尔广场', '亞西爾廣場', 'Площадь Аль-Ясир', 'Place Al Yassir', 'अल यासिर चौक', 'Place Al Yassir', 'จัตุรัสอัลยาซิร', 'Place Al Yassir', 'ساحة آل ياسر'),
  diouri: pair(
    st('모하메드 디우리', 'Mohamed Diouri', 'モハメド・ディウリ', '穆罕默德·迪乌里', '穆罕默德·迪烏里', 'Мохамед Диури', 'Mohamed Diouri', 'मोहम्मद दिउरी', 'Mohamed Diouri', 'โมฮาเหม็ด ดีอูรี', 'Mohamed Diouri', 'محمد الديوري'),
    '모하메드 스미하', 'Mohammed Smiha', 'モハメド・スミハ', '穆罕默德·斯米哈', '穆罕默德·斯米哈', 'Мохаммед Смиха', 'Mohammed Smiha', 'मोहम्मद स्मिहा', 'Mohammed Smiha', 'โมฮัมเหม็ด สมีฮา', 'Mohammed Smiha', 'محمد سميحة'
  ),
  marche_central: st('중앙시장', 'Marché Central', '中央市場', '中央市场', '中央市場', 'Центральный рынок', 'Marché Central', 'सेंट्रल मार्केट', 'Marché Central', 'ตลาดกลาง', 'Marché Central', 'السوق المركزي'),
  nations_unies: full(
    st('국제연합 광장', 'Place des Nations Unies', '国連広場', '联合国广场', '聯合國廣場', 'Площадь Объединённых Наций', 'Place des Nations Unies', 'संयुक्त राष्ट्र चौक', 'Place des Nations Unies', 'จัตุรัสสหประชาชาติ', 'Place des Nations Unies', 'ساحة الأمم المتحدة'),
    '국제연합 광장 · 구 메디나', 'Place des Nations Unies · Old Medina', '国連広場 · 旧メディナ', '联合国广场 · 老麦地那', '聯合國廣場 · 老麥地那', 'Площадь Объединённых Наций · Старая медина', 'Place des Nations Unies · Alte Medina', 'संयुक्त राष्ट्र चौक · पुराना मदीना', 'Place des Nations Unies · Antigua medina', 'จัตุรัสสหประชาชาติ · เมดินาเก่า', 'Place des Nations Unies · Ancienne médina', 'ساحة الأمم المتحدة · المدينة القديمة'
  ),
  mohammed_v: pair(
    st('모하메드 5세 광장', 'Place Mohammed V', 'ムハンマド5世広場', '穆罕默德五世广场', '穆罕默德五世廣場', 'Площадь Мухаммеда V', 'Place Mohammed V', 'मोहम्मद पंचम चौक', 'Place Mohammed V', 'จัตุรัสโมฮัมเหม็ดที่ 5', 'Place Mohammed V', 'ساحة محمد الخامس'),
    '아랍연맹 공원', 'Parc de la Ligue Arabe', 'アラブ連盟公園', '阿拉伯联盟公园', '阿拉伯聯盟公園', 'Парк Лиги арабских государств', 'Parc de la Ligue Arabe', 'अरब लीग पार्क', 'Parc de la Ligue Arabe', 'สวนสันนิบาตอาหรับ', 'Parc de la Ligue Arabe', 'حديقة جامعة الدول العربية'
  ),
  hassan_ii: st('하산 2세 대로', 'Avenue Hassan II', 'ハッサン2世通り', '哈桑二世大道', '哈桑二世大道', 'Проспект Хасана II', 'Avenue Hassan II', 'हसन द्वितीय एवेन्यू', 'Avenue Hassan II', 'ถนนฮัสซันที่ 2', 'Avenue Hassan II', 'شارع الحسن الثاني'),
  hopitaux: st('병원가', 'Les Hôpitaux', '病院街', '医院区', '醫院區', 'Больницы', 'Les Hôpitaux', 'अस्पताल', 'Les Hôpitaux', 'ย่านโรงพยาบาล', 'Les Hôpitaux', 'المستشفيات'),
  abdelmoumen: pair(
    st('압델무멘', 'Abdelmoumen', 'アブデルムーメン', '阿卜杜勒穆明', '阿卜杜勒穆明', 'Абдельмумен', 'Abdelmoumen', 'अब्दुलमूमिन', 'Abdelmoumen', 'อับเดลมูเมน', 'Abdelmoumen', 'عبد المومن'),
    '아누알', 'Anoual', 'アヌアル', '阿努瓦勒', '阿努瓦勒', 'Ануаль', 'Anoual', 'अनुआल', 'Anoual', 'อานูอาล', 'Anoual', 'انوال'
  ),
  // Cells — ring, T2
  hermitage: st('에르미타주', 'Hermitage', 'エルミタージュ', '埃尔米塔日', '埃爾米塔日', 'Эрмитаж', 'Hermitage', 'हर्मिटाज', 'Hermitage', 'แอร์มีตาจ', 'Hermitage', 'لرمتاج'),
  el_fida: st('엘 피다', 'El Fida', 'エル・フィダ', '菲达', '菲達', 'Эль-Фида', 'El Fida', 'अल फ़िदा', 'El Fida', 'เอลฟีดา', 'El Fida', 'الفداء'),
  sraghna: st('스라그나 광장', 'Place Sraghna', 'スラグナ広場', '斯拉格纳广场', '斯拉格納廣場', 'Площадь Срагна', 'Place Sraghna', 'स्रग़ना चौक', 'Place Sraghna', 'จัตุรัสสรักนา', 'Place Sraghna', 'ساحة السراغنة'),
  derb_sultan: pair(
    st('데르브 술탄', 'Derb Sultan', 'デルブ・スルタン', '苏丹巷', '蘇丹巷', 'Дерб-Султан', 'Derb Sultan', 'दर्ब सुल्तान', 'Derb Sultan', 'เดิร์บ สุลต่าน', 'Derb Sultan', 'درب السلطان'),
    '데르브 톨바', 'Derb Tolba', 'デルブ・トルバ', '托尔巴巷', '托爾巴巷', 'Дерб-Толба', 'Derb Tolba', 'दर्ब तोल्बा', 'Derb Tolba', 'เดิร์บ ตอลบา', 'Derb Tolba', 'درب الطلبة'
  ),
  hay_el_farah: st('하이 엘 파라', 'Hay El Farah', 'ハイ・エル・ファラ', '法拉区', '法拉區', 'Хай-эль-Фарах', 'Hay El Farah', 'हय अल फ़रह', 'Hay El Farah', 'ไฮ เอลฟาราห์', 'Hay El Farah', 'حي الفرح'),
  derb_milan: pair(
    st('데르브 밀란', 'Derb Milan', 'デルブ・ミラン', '米兰巷', '米蘭巷', 'Дерб-Милан', 'Derb Milan', 'दर्ब मिलान', 'Derb Milan', 'เดิร์บ มีลาน', 'Derb Milan', 'درب ميلان'),
    '하이 티시르', 'Hay Tissir', 'ハイ・ティスィール', '蒂西尔区', '蒂西爾區', 'Хай-Тисир', 'Hay Tissir', 'हय तिसीर', 'Hay Tissir', 'ไฮ ติสซีร์', 'Hay Tissir', 'حي التسير'
  ),
  // Cells — ring, T4
  chtaiba: st('슈타이바 공원', 'Jardin Chtaiba', 'シュタイバ公園', '什泰巴公园', '什泰巴公園', 'Сад Штайба', 'Jardin Chtaiba', 'श्तैबा उद्यान', 'Jardin Chtaiba', 'สวนชไตบา', 'Jardin Chtaiba', 'حديقة شطيبة'),
  assalama: st('하이 아살라마', 'Hay Assalama', 'ハイ・アッサラーマ', '萨拉马区', '薩拉馬區', 'Хай-Ассалама', 'Hay Assalama', 'हय अस्सलामा', 'Hay Assalama', 'ไฮ อัสสลามะฮ์', 'Hay Assalama', 'حي السلامة'),
  bouziane: st('모하메드 부지안', 'Mohammed Bouziane', 'モハメド・ブジアン', '穆罕默德·布齐亚纳', '穆罕默德·布齊亞納', 'Мохаммед Бузиан', 'Mohammed Bouziane', 'मोहम्मद बूज़ियान', 'Mohammed Bouziane', 'โมฮัมเหม็ด บูซียาน', 'Mohammed Bouziane', 'محمد بوزيان'),
  driss_el_harti: pair(
    st('드리스 엘 하르티', 'Driss El Harti', 'ドリス・エル・ハルティ', '德里斯·哈尔提', '德里斯·哈爾提', 'Дрис эль-Харти', 'Driss El Harti', 'द्रिस अल हार्ती', 'Driss El Harti', 'ดริส เอลฮาร์ตี', 'Driss El Harti', 'ادريس الحارثي'),
    '이드리스 엘 알람', 'Idriss El Allam', 'イドリース・エル・アッラーム', '伊德里斯·阿拉姆', '伊德里斯·阿拉姆', 'Идрис эль-Аллам', 'Idriss El Allam', 'इद्रीस अल अल्लाम', 'Idriss El Allam', 'อิดรีส เอลอัลลาม', 'Idriss El Allam', 'إدريس العلام'
  ),
  hay_el_falah: st('하이 엘 팔라', 'Hay El Falah', 'ハイ・エル・ファラーハ', '法拉赫区', '法拉赫區', 'Хай-эль-Фалах', 'Hay El Falah', 'हय अल फ़लाह', 'Hay El Falah', 'ไฮ เอลฟาลาห์', 'Hay El Falah', 'حي الفلاح'),
  joudar: st('모하메드 주다르', 'Mohammed Joudar', 'モハメド・ジュダール', '穆罕默德·朱达尔', '穆罕默德·朱達爾', 'Мохаммед Джудар', 'Mohammed Joudar', 'मोहम्मद जूदार', 'Mohammed Joudar', 'โมฮัมเหม็ด จูดาร์', 'Mohammed Joudar', 'محمد الجودار'),
  // Cells — T3 and T4 inside the ring
  victoire: pair(
    st('빅투아르 광장', 'Place de la Victoire', '勝利広場', '胜利广场', '勝利廣場', 'Площадь Победы', 'Place de la Victoire', 'विजय चौक', 'Place de la Victoire', 'จัตุรัสชัยชนะ', 'Place de la Victoire', 'ساحة النصر'),
    '자베르 이븐 하얀', 'Jaber Ibn Hayane', 'ジャービル・イブン・ハイヤーン', '贾比尔·伊本·哈扬', '賈比爾·伊本·哈揚', 'Джабир ибн Хайян', 'Jaber Ibn Hayane', 'जाबिर इब्न हय्यान', 'Jaber Ibn Hayane', 'ญาบิร อิบน์ ฮัยยาน', 'Jaber Ibn Hayane', 'جابر بن حيان'
  ),
  habous: full(
    st('하부스', 'Habous', 'ハブース', '哈布斯', '哈布斯', 'Хабус', 'Habous', 'हबूस', 'Habous', 'ฮาบูส', 'Habous', 'الحبوس'),
    '하부스(신 메디나)', 'Habous (New Medina)', 'ハブース(新メディナ)', '哈布斯(新麦地那)', '哈布斯(新麥地那)', 'Хабус (Новая медина)', 'Habous (Neue Medina)', 'हबूस (नया मदीना)', 'Habous (Nueva medina)', 'ฮาบูส (เมดินาใหม่)', 'Habous (Nouvelle médina)', 'الحبوس (المدينة الجديدة)'
  ),
  garage_allal: st('가라주 알랄', 'Garage Allal', 'ガラージュ・アラル', '阿拉勒车库', '阿拉勒車庫', 'Гараж-Аллаль', 'Garage Allal', 'गराज अल्लाल', 'Garage Allal', 'การาจ อัลลาล', 'Garage Allal', 'كراج علال'),
  ifni: st('이프니', 'Ifni', 'イフニ', '伊夫尼', '伊夫尼', 'Ифни', 'Ifni', 'इफ़नी', 'Ifni', 'อิฟนี', 'Ifni', 'إفني'),
  ain_borja: st('아인 보르자', 'Aïn Borja', 'アイン・ボルジャ', '艾因博尔贾', '艾因博爾賈', 'Айн-Борджа', 'Aïn Borja', 'ऐन बोर्जा', 'Aïn Borja', 'ไอน์ บอร์จา', 'Aïn Borja', 'عين برجة'),
  oulad_ziane: full(
    st('울라드 지안', 'Gare Oulad Ziane', 'ウラド・ジアン', '乌拉德齐亚内', '烏拉德齊亞內', 'Улад-Зиан', 'Gare Oulad Ziane', 'उलाद ज़ियान', 'Gare Oulad Ziane', 'อูลาด ซียาน', 'Gare Oulad Ziane', 'محطة أولاد زيان'),
    '울라드 지안 버스터미널', 'Oulad Ziane Bus Station', 'ウラド・ジアン・バスターミナル', '乌拉德齐亚内长途汽车站', '烏拉德齊亞內客運站', 'Автовокзал Улад-Зиан', 'Busbahnhof Oulad Ziane', 'उलाद ज़ियान बस अड्डा', 'Estación de autobuses Oulad Ziane', 'สถานีขนส่งอูลาด ซียาน', 'Gare routière Oulad Ziane', 'محطة أولاد زيان الطرقية'
  ),
  // Cells — T2 inside the ring
  cim_achouhada: st('아추하다 묘지', 'Cimetière Achouhada', 'アシュハダ墓地', '阿舒哈达公墓', '阿舒哈達公墓', 'Кладбище Ашухада', 'Cimetière Achouhada', 'अशुहदा क़ब्रिस्तान', 'Cimetière Achouhada', 'สุสานอาชูฮาดา', 'Cimetière Achouhada', 'مقبرة الشهداء'),
  hay_adil: st('하이 아딜', 'Hay Adil', 'ハイ・アーディル', '阿迪勒区', '阿迪勒區', 'Хай-Адиль', 'Hay Adil', 'हय आदिल', 'Hay Adil', 'ไฮ อาดิล', 'Hay Adil', 'حي عادل'),
  // Cells — T3 outside the ring (Sbata)
  derb_chorfa: st('데르브 초르파', 'Derb Chorfa', 'デルブ・シュルファ', '舒尔法巷', '舒爾法巷', 'Дерб-Шорфа', 'Derb Chorfa', 'दर्ब शोर्फ़ा', 'Derb Chorfa', 'เดิร์บ ชอร์ฟา', 'Derb Chorfa', 'درب الشرفة'),
  dar_touzani: st('다르 아투자니', 'Dar Attouzani', 'ダール・アットゥーザーニー', '达尔图扎尼', '達爾圖扎尼', 'Дар-Аттузани', 'Dar Attouzani', 'दार अत्तूज़ानी', 'Dar Attouzani', 'ดาร์ อัตตูซานี', 'Dar Attouzani', 'دار التوزاني'),
  bd_mohammed_vi: full(
    st('모하메드 6세 대로', 'Bd Mohammed VI', 'ムハンマド6世通り', '穆罕默德六世大道', '穆罕默德六世大道', 'Бульвар Мухаммеда VI', 'Bd Mohammed VI', 'मोहम्मद षष्ठम बुलेवार्ड', 'Bd Mohammed VI', 'ถนนโมฮัมเหม็ดที่ 6', 'Bd Mohammed VI', 'شارع محمد السادس'),
    '모하메드 6세 대로', 'Boulevard Mohammed VI', 'ムハンマド6世通り', '穆罕默德六世大道', '穆罕默德六世大道', 'Бульвар Мухаммеда VI', 'Boulevard Mohammed VI', 'मोहम्मद षष्ठम बुलेवार्ड', 'Boulevard Mohammed VI', 'ถนนโมฮัมเหม็ดที่ 6', 'Boulevard Mohammed VI', 'شارع محمد السادس'
  ),
  ennaciri: st('압데슬람 엔나시리', 'Abdessalam Ennaciri', 'アブデッサラーム・エンナーシリー', '阿卜杜勒萨拉姆·纳西里', '阿卜杜勒薩拉姆·納西里', 'Абдессалам Эннасири', 'Abdessalam Ennaciri', 'अब्दुस्सलाम अन्नासिरी', 'Abdessalam Ennaciri', 'อับเดสซาลาม เอนนาซีรี', 'Abdessalam Ennaciri', 'عبدالسلام الناصري'),
  lalla_meriem: st('하이 랄라 메리엠', 'Hay Lalla Meriem', 'ハイ・ララ・メリエム', '拉拉·梅里耶姆区', '拉拉·梅里耶姆區', 'Хай-Лалла-Мерьем', 'Hay Lalla Meriem', 'हय लल्ला मरियम', 'Hay Lalla Meriem', 'ไฮ ลัลลา เมรีเอม', 'Hay Lalla Meriem', 'حي لالة مريم'),

  // 15 Omitted Dots — ring
  achouhada: st('아추하다', 'Achouhada', 'アシュハダ', '阿舒哈达', '阿舒哈達', 'Ашухада', 'Achouhada', 'अशुहदा', 'Achouhada', 'อาชูฮาดา', 'Achouhada', 'الشهداء'),
  grande_ceinture: st('그랑드 생튀르', 'Grande Ceinture', 'グランド・サンチュール', '大环路', '大環路', 'Гранд-Сентюр', 'Grande Ceinture', 'ग्रांद सैंत्यूर', 'Grande Ceinture', 'กร็องด์ แซ็งตูร์', 'Grande Ceinture', 'الحزام الكبير'),
  resistance: st('레지스탕스', 'La Résistance', 'ラ・レジスタンス', '抵抗', '抵抗', 'Ла-Резистанс', 'La Résistance', 'ला रेज़िस्तांस', 'La Résistance', 'ลาเรซิสตองซ์', 'La Résistance', 'المقاومة'),
  fac_medecine: st('의과대학', 'Faculté de Médecine', '医学部', '医学院', '醫學院', 'Медицинский факультет', 'Faculté de Médecine', 'मेडिकल कॉलेज', 'Faculté de Médecine', 'คณะแพทยศาสตร์', 'Faculté de Médecine', 'كلية الطب'),
  deux_mars: st('3월 2일', '2 Mars', '3月2日', '3月2日', '3月2日', '2 Марта', '2 Mars', '2 मार्च', '2 Mars', '2 มีนาคม', '2 Mars', '2 مارس'),
  bd_nil: st('닐 대로', 'Boulevard Nil', 'ナイル通り', '尼罗河大道', '尼羅河大道', 'Бульвар Нил', 'Boulevard Nil', 'नील बुलेवार्ड', 'Boulevard Nil', 'ถนนไนล์', 'Boulevard Nil', 'شارع النيل'),
  ben_msick: st('벤 음시크 대학', "Faculté Ben M'Sick", 'ベン・ムシク大学', '本姆西克学院', '本姆西克學院', 'Факультет Бен-Мсик', "Faculté Ben M'Sick", 'बेन मसीक फ़ैकल्टी', "Faculté Ben M'Sick", 'คณะเบนมซีก', "Faculté Ben M'Sick", 'كلية بن مسيك'),
  // Dots — T3 and T4 inside the ring
  zerktouni: st('모하메드 제르크투니', 'Mohammed Zerktouni', 'モハメド・ゼルクトゥーニ', '穆罕默德·泽尔克图尼', '穆罕默德·澤爾克圖尼', 'Мохаммед Зерктуни', 'Mohammed Zerktouni', 'मोहम्मद ज़र्कतूनी', 'Mohammed Zerktouni', 'โมฮัมเหม็ด แซร์กตูนี', 'Mohammed Zerktouni', 'محمد الزرقطوني'),
  mers_sultan: st('메르스 술탄', 'Mers Sultan', 'メルス・スルタン', '梅尔斯苏丹', '梅爾斯蘇丹', 'Мерс-Султан', 'Mers Sultan', 'मेर्स सुल्तान', 'Mers Sultan', 'แมร์ส สุลต่าน', 'Mers Sultan', 'مرس السلطان'),
  gironde: st('라 지롱드', 'La Gironde', 'ラ・ジロンド', '吉伦特', '吉倫特', 'Ла-Жиронд', 'La Gironde', 'ला जिरोंद', 'La Gironde', 'ลาฌีรงด์', 'La Gironde', 'لاجيروند'),
  // Dots — T2 outside the ring
  kissariat: st('키사리아트 하이 모하마디', 'Kissariat Hay Mohammadi', 'キサリアト・ハイ・モハマディ', '穆罕默迪区商场', '穆罕默迪區商場', 'Кисария Хай-Мохаммади', 'Kissariat Hay Mohammadi', 'क़ैसरिया हय मोहम्मदी', 'Kissariat Hay Mohammadi', 'ตลาดไฮ โมฮัมมะดี', 'Kissariat Hay Mohammadi', 'قسارية الحي المحمدي'),
  // Dots — T3 outside the ring
  doukkali: st('아부 슈아이브 두칼리', 'Abou Chouaib Doukali', 'アブ・シュアイブ・ドゥッカーリー', '阿布·舒艾卜·杜卡利', '阿布·舒艾卜·杜卡利', 'Абу Шуайб Дуккали', 'Abou Chouaib Doukali', 'अबू शुऐब दुक्काली', 'Abou Chouaib Doukali', 'อาบู ชูอัยบ์ ดุกกาลี', 'Abou Chouaib Doukali', 'بوشعيب الدكالي'),
  afriquia: st('아프리키아', 'Afriquia', 'アフリキア', '阿弗里基亚', '阿弗里基亞', 'Африкия', 'Afriquia', 'अफ़्रीकिया', 'Afriquia', 'อาฟรีกียา', 'Afriquia', 'إفريقيا'),
  six_novembre: st('11월 6일', '6 Novembre', '11月6日', '11月6日', '11月6日', '6 Ноября', '6 Novembre', '6 नवंबर', '6 Novembre', '6 พฤศจิกายน', '6 Novembre', '6 نوفمبر'),
  jardin_alesco: st('알레스코 공원', 'Jardin Alesco', 'アレスコ公園', '阿莱斯科公园', '阿萊斯科公園', 'Сад Алеско', 'Jardin Alesco', 'एलेस्को उद्यान', 'Jardin Alesco', 'สวนอาเลสโก', 'Jardin Alesco', 'حديقة أليسكو'),
};

/** Non-breaking space, as `formatCurrency` writes it between symbol, number and scale word */
const NB = ' ';

/**
 * Card amount (core units, 1 unit = MAD 500,000) as each locale's currency formatter writes it, in
 * the order en, ja, zh-CN, zh-TW, ru, de, hi, es, th, fr, ar.
 */
const money = (units: number): string[] => {
  const millions = units / 2;
  const m = (tag: string) => millions.toLocaleString(tag);
  const eastAsian = (man: string, eok: string) =>
    units >= 200
      ? `MAD${NB}${(units / 200).toLocaleString('en-US')}${eok}`
      : `MAD${NB}${(units * 50).toLocaleString('en-US')}${man}`;
  const hi =
    units >= 20
      ? `MAD${NB}${(units / 20).toLocaleString('en-IN')} करोड़`
      : `MAD${NB}${(units * 5).toLocaleString('en-IN')} लाख`;
  return [
    `MAD${NB}${m('en-US')}M`,
    eastAsian('万', '億'),
    eastAsian('万', '亿'),
    eastAsian('萬', '億'),
    `${m('ru-RU')}${NB}млн${NB}MAD`,
    `${m('de-DE')}${NB}Mio.${NB}MAD`,
    hi,
    `${m('es-ES')}${NB}M${NB}MAD`,
    `MAD${NB}${m('en-US')} ล้าน`,
    `${m('fr-FR')}${NB}M${NB}MAD`,
    `${m('en-US')} مليون د.م.`,
  ];
};

/** French "jusqu'à …" target, with the article a French place name needs ("à la place Mohammed V") */
const FR_GOTO: Record<string, string> = {
  habous: 'au quartier des Habous',
  nations_unies: 'à la place des Nations Unies',
  casa_voyageurs: 'à la gare de Casa-Voyageurs',
  mohammed_v: 'à la place Mohammed V',
};

/** Russian "Перейдите …" target in the accusative ("на площадь …") */
const RU_GOTO: Record<string, string> = {
  habous: 'в Хабус',
  nations_unies: 'на площадь Объединённых Наций',
  casa_voyageurs: 'на вокзал Каса-Вояжёр',
  mohammed_v: 'на площадь Мухаммеда V',
};

/** Chinese "前往…站", without doubling a name that already ends in 站 (卡萨旅客站) */
const zhStation = (name: string): string => (name.endsWith('站') ? name : `${name}站`);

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
  /** Advance to a station, named as that locale names it in `CASABLANCA_STATION_I18N` */
  goto: (stationId: string): L12 => {
    const n = LOCALES.map((loc) => CASABLANCA_STATION_I18N[stationId][loc]?.name ?? '');
    return [
      `${koRo(n[0])} 간다. 운영사가 있으면 사용료를 낸다`,
      `Advance to ${n[1]}. Pay rent if operated by another player.`,
      `${n[2]}へ移動する。運営社がいれば使用料を支払う。`,
      `前往${zhStation(n[3])}。如有运营方须支付使用费。`,
      `前往${zhStation(n[4])}。如有營運方須支付使用費。`,
      `Перейдите ${RU_GOTO[stationId] ?? `на ${n[5]}`}. Если есть оператор, заплатите сбор.`,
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
  freeCard: (): L12 => [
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

export const CASABLANCA_CARD_I18N: Record<string, LocalizedText<{ title: string; text: string }>> = {
  'cas-news-1': card(
    [
      '재즈 축제 심야 연장 운행',
      'Jazz Festival Late-Night Extended Service',
      'ジャズフェスティバルの深夜延長運転',
      '爵士音乐节深夜延长运营',
      '爵士音樂節深夜延長營運',
      'Продлённая ночная работа на время джазового фестиваля',
      'Verlängerter Nachtbetrieb zum Jazzfestival',
      'जैज़ महोत्सव के लिए देर रात तक सेवा',
      'Servicio nocturno ampliado por el festival de jazz',
      'ขยายเวลาเดินรถดึกช่วงเทศกาลแจ๊ส',
      'Service de nuit prolongé pour le festival de jazz',
      'تمديد التشغيل ليلًا خلال مهرجان الجاز',
    ],
    T.settle()
  ),
  'cas-news-2': card(
    [
      '하부스 수공예 시장 축제',
      'Habous Craft Market Festival',
      'ハブース手工芸市場まつり',
      '哈布斯手工艺市集节',
      '哈布斯手工藝市集節',
      'Ярмарка ремёсел в Хабусе',
      'Handwerksmarkt im Habous-Viertel',
      'हबूस हस्तशिल्प बाज़ार उत्सव',
      'Feria de artesanía de los Habous',
      'เทศกาลตลาดหัตถกรรมฮาบูส',
      "Fête du marché d'artisanat des Habous",
      'مهرجان سوق الصناعة التقليدية بالحبوس',
    ],
    T.goto('habous')
  ),
  'cas-news-3': card(
    [
      '구 메디나 성벽 복원 완료',
      'Old Medina Ramparts Restored',
      '旧メディナの城壁修復完了',
      '老麦地那城墙修复完工',
      '老麥地那城牆修復完工',
      'Завершена реставрация стен Старой медины',
      'Stadtmauer der Alten Medina restauriert',
      'पुराने मदीना की प्राचीर का जीर्णोद्धार पूरा',
      'Restauradas las murallas de la antigua medina',
      'บูรณะกำแพงเมดินาเก่าเสร็จสิ้น',
      "Restauration des remparts de l'ancienne médina achevée",
      'اكتمال ترميم أسوار المدينة القديمة',
    ],
    T.goto('nations_unies')
  ),
  'cas-news-4': card(
    [
      '대서양 폭풍 경보로 버스 운행 중단',
      'Atlantic Storm Warning Halts Buses',
      '大西洋の暴風警報でバス運休',
      '大西洋风暴预警致公交停运',
      '大西洋風暴預警致公車停駛',
      'Штормовое предупреждение: автобусы остановлены',
      'Atlantiksturm-Warnung legt Busse still',
      'अटलांटिक तूफ़ान चेतावनी से बसें बंद',
      'Alerta de temporal atlántico paraliza los autobuses',
      'เตือนพายุแอตแลนติก รถเมล์หยุดวิ่ง',
      "Alerte tempête sur l'Atlantique : les bus à l'arrêt",
      'إنذار عاصفة أطلسية يوقف الحافلات',
    ],
    T.hub()
  ),
  'cas-news-5': card(
    [
      '겨울 폭우로 도로 침수',
      'Winter Downpour Floods the Roads',
      '冬の豪雨で道路が冠水',
      '冬季暴雨导致道路积水',
      '冬季暴雨導致道路積水',
      'Зимний ливень затопил дороги',
      'Winterregen überflutet die Straßen',
      'सर्दियों की भारी बारिश से सड़कें जलमग्न',
      'Un aguacero invernal inunda las calles',
      'ฝนหนักฤดูหนาวทำถนนน้ำท่วม',
      "Pluies d'hiver : les routes inondées",
      'أمطار الشتاء الغزيرة تغمر الطرقات',
    ],
    T.hub()
  ),
  'cas-news-6': card(
    [
      '하산 2세 모스크 야간 조명',
      'Hassan II Mosque Lit Up at Night',
      'ハッサン2世モスクの夜間ライトアップ',
      '哈桑二世清真寺夜间灯光',
      '哈桑二世清真寺夜間燈光',
      'Ночная подсветка мечети Хасана II',
      'Nächtliche Beleuchtung der Hassan-II.-Moschee',
      'हसन द्वितीय मस्जिद की रात्रि रोशनी',
      'Iluminación nocturna de la mezquita Hassan II',
      'ไฟประดับยามค่ำคืนที่มัสยิดฮัสซันที่ 2',
      'Illumination nocturne de la mosquée Hassan II',
      'إضاءة مسجد الحسن الثاني ليلًا',
    ],
    T.landmark()
  ),
  'cas-news-7': card(
    [
      '코르니슈 여름 축제 광고 계약',
      'Corniche Summer Festival Ad Deal',
      'コルニッシュ夏祭りの広告契約',
      '海滨大道夏日节广告合约',
      '海濱大道夏日節廣告合約',
      'Рекламный контракт летнего фестиваля на Корнише',
      'Werbevertrag zum Sommerfest an der Corniche',
      'कॉर्निश ग्रीष्म महोत्सव विज्ञापन अनुबंध',
      'Contrato publicitario del festival de verano de la Corniche',
      'สัญญาโฆษณาเทศกาลฤดูร้อนคอร์นิช',
      "Contrat publicitaire du festival d'été de la Corniche",
      'عقد إشهار مهرجان الكورنيش الصيفي',
    ],
    T.collect(50)
  ),
  'cas-news-8': card(
    [
      '승강장 안전 캠페인 표창',
      'Platform Safety Campaign Award',
      'ホーム安全キャンペーン表彰',
      '站台安全宣传表彰',
      '月台安全宣導表揚',
      'Награда за кампанию безопасности на платформах',
      'Auszeichnung für Bahnsteig-Sicherheitskampagne',
      'प्लेटफ़ॉर्म सुरक्षा अभियान पुरस्कार',
      'Premio a la campaña de seguridad en andenes',
      'รางวัลรณรงค์ความปลอดภัยบนชานชาลา',
      'Prix de la campagne de sécurité sur les quais',
      'تكريم حملة السلامة على الأرصفة',
    ],
    T.freeCard()
  ),
  'cas-news-9': card(
    [
      '카사블랑카 마라톤 도로 통제로 우회',
      'Casablanca Marathon Road Closures',
      'カサブランカ・マラソンの交通規制で迂回',
      '卡萨布兰卡马拉松封路绕行',
      '卡薩布蘭卡馬拉松封路繞行',
      'Объезд из-за марафона Касабланки',
      'Umleitung wegen des Casablanca-Marathons',
      'कासाब्लांका मैराथन के कारण मार्ग परिवर्तन',
      'Desvío por el maratón de Casablanca',
      'ปิดถนนจัดมาราธอนคาซาบลังกา ต้องอ้อม',
      'Déviation pour le marathon de Casablanca',
      'تحويل المسار بسبب ماراثون الدار البيضاء',
    ],
    T.back3()
  ),
  'cas-news-10': card(
    [
      '변전소 정전으로 운행 중단',
      'Substation Blackout Halts Service',
      '変電所の停電で運行停止',
      '变电站停电致运营中断',
      '變電站停電致營運中斷',
      'Отключение подстанции остановило движение',
      'Stromausfall im Umspannwerk stoppt den Betrieb',
      'सबस्टेशन बिजली गुल होने से सेवा ठप',
      'Un apagón en la subestación detiene el servicio',
      'สถานีไฟฟ้าย่อยดับ หยุดเดินรถ',
      "Panne de la sous-station : service interrompu",
      'انقطاع الكهرباء في المحطة الفرعية يوقف الخدمة',
    ],
    T.jail()
  ),
  'cas-news-11': card(
    [
      '바닷바람 염분 부식 선로 정비',
      'Sea-Salt Corrosion Track Repairs',
      '潮風の塩害で線路補修',
      '海风盐蚀轨道检修',
      '海風鹽蝕軌道檢修',
      'Ремонт путей от морской соли',
      'Gleisreparatur nach Salzkorrosion',
      'समुद्री नमक से जंग लगी पटरियों की मरम्मत',
      'Reparación de vías corroídas por la sal marina',
      'ซ่อมรางที่ถูกไอเกลือทะเลกัดกร่อน',
      'Réparation des voies rongées par le sel marin',
      'صيانة السكك المتآكلة بفعل ملوحة البحر',
    ],
    T.repairs(25, 100)
  ),
  'cas-news-12': card(
    [
      '탕헤르행 고속열차 증편',
      'More High-Speed Trains to Tangier',
      'タンジェ行き高速列車の増便',
      '开往丹吉尔的高铁加开班次',
      '開往丹吉爾的高鐵加開班次',
      'Больше скоростных поездов до Танжера',
      'Mehr Hochgeschwindigkeitszüge nach Tanger',
      'तंजेर के लिए अधिक हाई-स्पीड ट्रेनें',
      'Más trenes de alta velocidad a Tánger',
      'เพิ่มเที่ยวรถไฟความเร็วสูงไปแทนเจียร์',
      'Plus de trains à grande vitesse vers Tanger',
      'زيادة رحلات القطار فائق السرعة إلى طنجة',
    ],
    T.goto('casa_voyageurs')
  ),
  'cas-news-13': card(
    [
      '아랍연맹 공원 야간 개장',
      'Ligue Arabe Park Opens at Night',
      'アラブ連盟公園の夜間開園',
      '阿拉伯联盟公园夜间开放',
      '阿拉伯聯盟公園夜間開放',
      'Парк Лиги арабских государств открыт ночью',
      'Park der Arabischen Liga nachts geöffnet',
      'अरब लीग पार्क रात में खुला',
      'El parque de la Liga Árabe abre de noche',
      'สวนสันนิบาตอาหรับเปิดยามค่ำคืน',
      'Le parc de la Ligue arabe ouvert la nuit',
      'فتح حديقة جامعة الدول العربية ليلًا',
    ],
    T.goto('mohammed_v')
  ),
  'cas-news-14': card(
    [
      '2030 월드컵 준비 교통 기금',
      '2030 World Cup Transit Fund',
      '2030年ワールドカップ交通基金',
      '2030年世界杯交通基金',
      '2030年世界盃交通基金',
      'Транспортный фонд чемпионата мира 2030',
      'Verkehrsfonds für die WM 2030',
      '2030 विश्व कप परिवहन कोष',
      'Fondo de transporte para el Mundial 2030',
      'กองทุนขนส่งฟุตบอลโลก 2030',
      'Fonds transport pour la Coupe du monde 2030',
      'صندوق النقل لكأس العالم 2030',
    ],
    T.collect(150)
  ),
  'cas-news-15': card(
    [
      '아프리카 도시교통 협의회 의장 선출',
      'Elected Chair of the African Urban Transit Council',
      'アフリカ都市交通協議会の議長に選出',
      '当选非洲城市交通理事会主席',
      '當選非洲城市交通理事會主席',
      'Избрание председателем Африканского совета городского транспорта',
      'Vorsitz im Afrikanischen Stadtverkehrsrat',
      'अफ़्रीकी शहरी परिवहन परिषद के अध्यक्ष चुने गए',
      'Elegido presidente del Consejo Africano de Transporte Urbano',
      'ได้รับเลือกเป็นประธานสภาขนส่งเมืองแอฟริกา',
      'Élu président du Conseil africain des transports urbains',
      'انتخاب رئيس المجلس الأفريقي للنقل الحضري',
    ],
    T.payEach(50)
  ),
  'cas-news-16': card(
    [
      '무임승차 과태료',
      'Fare-Dodging Fine',
      '無賃乗車の過料',
      '逃票罚款',
      '逃票罰款',
      'Штраф за безбилетный проезд',
      'Bußgeld für Schwarzfahren',
      'बिना टिकट यात्रा का जुर्माना',
      'Multa por viajar sin billete',
      'ค่าปรับขึ้นรถไม่ซื้อตั๋ว',
      'Amende pour fraude',
      'غرامة الركوب دون تذكرة',
    ],
    T.pay(15)
  ),
  'cas-notice-1': card(
    [
      '통합 교통카드 정산',
      'Integrated Transit Card Settlement',
      '共通交通カード精算',
      '一卡通交通卡结算',
      '一卡通交通卡結算',
      'Расчёт по единой транспортной карте',
      'Abrechnung der Verbund-Fahrkarte',
      'एकीकृत ट्रांज़िट कार्ड निपटान',
      'Liquidación de la tarjeta de transporte integrada',
      'ชำระบัญชีบัตรโดยสารร่วม',
      'Règlement de la carte de transport unique',
      'تسوية بطاقة النقل الموحدة',
    ],
    T.settle()
  ),
  'cas-notice-2': card(
    [
      '교통카드 운임 환급',
      'Transit Card Fare Refund',
      '交通カード運賃の払い戻し',
      '交通卡票款退还',
      '交通卡票款退還',
      'Возврат платы по транспортной карте',
      'Fahrgelderstattung der Verkehrskarte',
      'ट्रांज़िट कार्ड किराया वापसी',
      'Reembolso de tarifas de la tarjeta de transporte',
      'คืนเงินค่าโดยสารบัตรโดยสาร',
      'Remboursement des titres sur la carte de transport',
      'استرداد أجرة بطاقة النقل',
    ],
    T.collect(200)
  ),
  'cas-notice-3': card(
    [
      '전 노선 정밀 안전 점검',
      'Network-Wide Safety Inspection',
      '全線精密安全点検',
      '全线精密安全检查',
      '全線精密安全檢查',
      'Проверка безопасности всей сети',
      'Sicherheitsprüfung im ganzen Netz',
      'पूरे नेटवर्क की सुरक्षा जाँच',
      'Inspección de seguridad en toda la red',
      'ตรวจสอบความปลอดภัยทุกสาย',
      "Inspection de sécurité sur tout le réseau",
      'فحص السلامة على كامل الشبكة',
    ],
    T.pay(50)
  ),
  'cas-notice-4': card(
    [
      '정류장 상업 임대권 매각',
      'Stop Retail Leases Sold',
      '停留場の商業テナント権売却',
      '车站商业租赁权出售',
      '車站商業租賃權出售',
      'Продажа права аренды торговых мест на остановках',
      'Verkauf von Ladenmieten an Haltestellen',
      'स्टॉप पर दुकानों के पट्टे बिके',
      'Venta de concesiones comerciales en paradas',
      'ขายสิทธิ์เช่าพื้นที่ค้าขายที่ป้าย',
      'Vente des baux commerciaux aux stations',
      'بيع حقوق الكراء التجاري في المحطات',
    ],
    T.collect(50)
  ),
  'cas-notice-5': card(
    [
      '무사고 안전 표창',
      'Accident-Free Safety Award',
      '無事故安全表彰',
      '零事故安全表彰',
      '零事故安全表揚',
      'Награда за работу без происшествий',
      'Auszeichnung für unfallfreien Betrieb',
      'दुर्घटना-मुक्त सुरक्षा पुरस्कार',
      'Premio por seguridad sin accidentes',
      'รางวัลความปลอดภัยไร้อุบัติเหตุ',
      'Prix de la sécurité sans accident',
      'تكريم السلامة دون حوادث',
    ],
    T.freeCard()
  ),
  'cas-notice-6': card(
    [
      '특별 안전 감사',
      'Special Safety Audit',
      '特別安全監査',
      '特别安全审计',
      '特別安全稽核',
      'Внеплановая проверка безопасности',
      'Sonderprüfung der Sicherheit',
      'विशेष सुरक्षा ऑडिट',
      'Auditoría especial de seguridad',
      'การตรวจสอบความปลอดภัยพิเศษ',
      'Audit de sécurité spécial',
      'تدقيق خاص للسلامة',
    ],
    T.jail()
  ),
  'cas-notice-7': card(
    [
      '크루즈 관광 수익 배분',
      'Cruise Tourism Revenue Share',
      'クルーズ観光収益の配分',
      '邮轮旅游收益分成',
      '郵輪旅遊收益分成',
      'Доля доходов от круизного туризма',
      'Anteil an den Kreuzfahrt-Einnahmen',
      'क्रूज़ पर्यटन आय में हिस्सा',
      'Reparto de ingresos del turismo de cruceros',
      'ส่วนแบ่งรายได้ท่องเที่ยวเรือสำราญ',
      'Part des recettes du tourisme de croisière',
      'حصة من عائدات سياحة الرحلات البحرية',
    ],
    T.collect(100)
  ),
  'cas-notice-8': card(
    [
      '차량기지 태양광 전력 절감',
      'Depot Solar Power Savings',
      '車両基地の太陽光発電で節電',
      '车辆段太阳能节电',
      '機廠太陽能節電',
      'Экономия от солнечных панелей в депо',
      'Einsparung durch Solarstrom im Depot',
      'डिपो में सौर ऊर्जा से बचत',
      'Ahorro con energía solar en el depósito',
      'ประหยัดไฟด้วยโซลาร์เซลล์ที่ศูนย์ซ่อม',
      "Économies grâce au solaire du dépôt",
      'توفير الطاقة الشمسية في مستودع العربات',
    ],
    T.collect(20)
  ),
  'cas-notice-9': card(
    [
      '2012년 12월 12일 개통 기념일',
      'Opening Anniversary, 12 December 2012',
      '2012年12月12日開業記念日',
      '2012年12月12日开通纪念日',
      '2012年12月12日通車紀念日',
      'Годовщина открытия 12 декабря 2012 года',
      'Jahrestag der Eröffnung am 12. Dezember 2012',
      '12 दिसंबर 2012 उद्घाटन वर्षगांठ',
      'Aniversario de la inauguración del 12 de diciembre de 2012',
      'วันครบรอบเปิดให้บริการ 12 ธันวาคม 2012',
      "Anniversaire de l'inauguration du 12 décembre 2012",
      'ذكرى الافتتاح في 12 ديسمبر 2012',
    ],
    T.collectEach(10)
  ),
  'cas-notice-10': card(
    [
      '철도 보험 만기 수령',
      'Rail Insurance Matures',
      '鉄道保険の満期受取',
      '铁路保险到期领取',
      '鐵路保險到期領取',
      'Выплата по железнодорожной страховке',
      'Auszahlung der Bahnversicherung',
      'रेल बीमा परिपक्व',
      'Vencimiento del seguro ferroviario',
      'รับเงินประกันรถไฟครบกำหนด',
      "Échéance de l'assurance ferroviaire",
      'استحقاق تأمين السكك',
    ],
    T.collect(100)
  ),
  'cas-notice-11': card(
    [
      '구 메디나 외관 복원 분담금',
      'Old Medina Facade Restoration Levy',
      '旧メディナ外観修復の分担金',
      '老麦地那外立面修复分摊款',
      '老麥地那外牆修復分攤款',
      'Взнос на реставрацию фасадов Старой медины',
      'Umlage für die Fassaden der Alten Medina',
      'पुराने मदीना के अग्रभाग जीर्णोद्धार का अंशदान',
      'Contribución a la restauración de fachadas de la antigua medina',
      'เงินสมทบบูรณะอาคารเมดินาเก่า',
      "Contribution à la restauration des façades de l'ancienne médina",
      'مساهمة في ترميم واجهات المدينة القديمة',
    ],
    T.pay(100)
  ),
  'cas-notice-12': card(
    [
      '트램 기관사 교육',
      'Tram Driver Training',
      'トラム運転士研修',
      '有轨电车司机培训',
      '路面電車司機培訓',
      'Обучение водителей трамваев',
      'Schulung der Straßenbahnfahrer',
      'ट्राम चालक प्रशिक्षण',
      'Formación de conductores de tranvía',
      'อบรมพนักงานขับรถราง',
      'Formation des conducteurs de tramway',
      'تكوين سائقي الترامواي',
    ],
    T.pay(50)
  ),
  'cas-notice-13': card(
    [
      '심야 운행 자문료',
      'Night Service Consulting Fee',
      '深夜運行コンサルティング料',
      '夜间运营咨询费',
      '夜間營運諮詢費',
      'Гонорар за консультации по ночному движению',
      'Beratungshonorar für den Nachtbetrieb',
      'रात्रि सेवा परामर्श शुल्क',
      'Honorarios de asesoría para el servicio nocturno',
      'ค่าที่ปรึกษาการเดินรถกลางคืน',
      'Honoraires de conseil pour le service de nuit',
      'أتعاب استشارة الخدمة الليلية',
    ],
    T.collect(25)
  ),
  'cas-notice-14': card(
    [
      '대서양 해무 대비 신호 정비',
      'Signal Upkeep for Atlantic Fog',
      '大西洋の海霧に備えた信号整備',
      '应对大西洋海雾的信号检修',
      '因應大西洋海霧的號誌檢修',
      'Обслуживание сигналов на случай атлантического тумана',
      'Signalwartung gegen Atlantiknebel',
      'अटलांटिक कोहरे के लिए सिग्नल रखरखाव',
      'Mantenimiento de señales ante la niebla atlántica',
      'ซ่อมบำรุงสัญญาณรับมือหมอกทะเลแอตแลนติก',
      "Entretien de la signalisation contre la brume atlantique",
      'صيانة الإشارات استعدادًا لضباب الأطلسي',
    ],
    T.repairs(40, 115)
  ),
  'cas-notice-15': card(
    [
      '정류장 디자인상 2위',
      'Second Place, Stop Design Award',
      '停留場デザイン賞2位',
      '车站设计奖第二名',
      '車站設計獎第二名',
      'Второе место в конкурсе дизайна остановок',
      'Zweiter Platz beim Haltestellen-Designpreis',
      'स्टॉप डिज़ाइन पुरस्कार में दूसरा स्थान',
      'Segundo puesto en el premio de diseño de paradas',
      'รางวัลรองชนะเลิศออกแบบป้ายหยุดรถ',
      'Deuxième prix de design des stations',
      'المركز الثاني في جائزة تصميم المحطات',
    ],
    T.collect(10)
  ),
  'cas-notice-16': card(
    [
      '교통 기금 반환',
      'Transit Fund Refund',
      '交通基金の返還',
      '交通基金返还',
      '交通基金返還',
      'Возврат средств транспортного фонда',
      'Rückzahlung aus dem Verkehrsfonds',
      'परिवहन कोष की वापसी',
      'Devolución del fondo de transporte',
      'คืนเงินกองทุนขนส่ง',
      'Remboursement du fonds de transport',
      'استرجاع أموال صندوق النقل',
    ],
    T.collect(100)
  ),
};

// ---- Portuguese (pt) ------------------------------------------------------------------------
const PT_LINES: Record<string, string> = {
  RING: 'Anel do tramway (T1 · T2 · T4)',
  T2: 'Tramway T2',
  T3: 'Tramway T3',
  T4: 'Tramway T4',
};

const PT_SEGMENTS: Record<string, string> = {
  t1: 'Tramway T1',
  t2: 'Tramway T2',
  t4: 'Tramway T4',
};

const PT_ZONES: Record<string, string> = {
  A: 'Moulay Rachid',
  B: "Ben M'Sick",
  C: 'Hay Mohammadi',
  D: 'Belvédère',
  E: 'Sidi Othmane',
  F: 'Sbata',
  G: 'Centro',
  H: 'Hermitage',
  I: 'El Fida',
  J: 'Hay El Farah',
  K: 'Hay Adil',
  L: 'Mers Sultan',
};

const PT_WATER: Record<string, string> = {
  atlantic: 'Oceano Atlântico',
};

const PT_STATIONS: Record<string, string | readonly [string, string]> = {
  okba: ['Okba Ibn Nafii', 'Okba Ibn Nafii · Moulay Rachid'],
  forces_aux: 'Forces Auxiliaires',
  hay_raja: 'Hay Raja',
  ibn_tachfine: ['Ibn Tachfine', 'Ibn Tachfine · Mdakra'],
  hay_mohammadi: 'Hay Mohammadi',
  ali_yaata: ['Ali Yaata', 'Ali Yaata · Carrières Centrales'],
  abattoirs: 'Anciens Abattoirs',
  bahmad: 'Bahmad',
  casa_voyageurs: ['Casa-Voyageurs', 'Estação Casa-Voyageurs'],
  al_yassir: 'Place Al Yassir',
  diouri: ['Mohamed Diouri', 'Mohamed Diouri · Mohammed Smiha'],
  marche_central: 'Marché Central',
  nations_unies: ['Place des Nations Unies', 'Place des Nations Unies · Antiga Medina'],
  mohammed_v: ['Place Mohammed V', 'Place Mohammed V · Parc de la Ligue Arabe'],
  hassan_ii: 'Avenue Hassan II',
  hopitaux: 'Les Hôpitaux',
  abdelmoumen: ['Abdelmoumen', 'Abdelmoumen · Anoual'],
  hermitage: 'Hermitage',
  el_fida: 'El Fida',
  sraghna: 'Place Sraghna',
  derb_sultan: ['Derb Sultan', 'Derb Sultan · Derb Tolba'],
  hay_el_farah: 'Hay El Farah',
  derb_milan: ['Derb Milan', 'Derb Milan · Hay Tissir'],
  chtaiba: 'Jardin Chtaiba',
  assalama: 'Hay Assalama',
  bouziane: 'Mohammed Bouziane',
  driss_el_harti: ['Driss El Harti', 'Driss El Harti · Idriss El Allam'],
  hay_el_falah: 'Hay El Falah',
  joudar: 'Mohammed Joudar',
  victoire: ['Place de la Victoire', 'Place de la Victoire · Jaber Ibn Hayane'],
  habous: ['Habous', 'Habous (Nova Medina)'],
  garage_allal: 'Garage Allal',
  ifni: 'Ifni',
  ain_borja: 'Aïn Borja',
  oulad_ziane: ['Gare Oulad Ziane', 'Terminal Rodoviário Oulad Ziane'],
  cim_achouhada: 'Cimetière Achouhada',
  hay_adil: 'Hay Adil',
  derb_chorfa: 'Derb Chorfa',
  dar_touzani: 'Dar Attouzani',
  bd_mohammed_vi: ['Bd Mohammed VI', 'Boulevard Mohammed VI'],
  ennaciri: 'Abdessalam Ennaciri',
  lalla_meriem: 'Hay Lalla Meriem',
  achouhada: 'Achouhada',
  grande_ceinture: 'Grande Ceinture',
  resistance: 'La Résistance',
  fac_medecine: 'Faculté de Médecine',
  deux_mars: '2 Mars',
  bd_nil: 'Boulevard Nil',
  ben_msick: "Faculté Ben M'Sick",
  zerktouni: 'Mohammed Zerktouni',
  doukkali: 'Abou Chouaib Doukali',
  afriquia: 'Afriquia',
  six_novembre: '6 Novembre',
  jardin_alesco: 'Jardin Alesco',
  mers_sultan: 'Mers Sultan',
  gironde: 'La Gironde',
  kissariat: 'Kissariat Hay Mohammadi',
};

const PT_CARDS: Record<string, readonly [string, string]> = {
  'cas-news-1': ['Serviço noturno estendido para o festival de jazz', 'Receba imediatamente um repasse tarifário extra.'],
  'cas-news-2': ['Feira de artesanato dos Habous', 'Avance até Habous. Se houver operadora, pague a taxa de uso.'],
  'cas-news-3': ['Muralhas da Antiga Medina restauradas', 'Avance até a Place des Nations Unies. Se houver operadora, pague a taxa de uso.'],
  'cas-news-4': ['Alerta de tempestade no Atlântico paralisa os ônibus', 'Avance até o polo de integração mais próximo. Se houver operadora, pague o dobro da taxa de uso.'],
  'cas-news-5': ['Chuva de inverno inunda as ruas', 'Avance até o polo de integração mais próximo. Se houver operadora, pague o dobro da taxa de uso.'],
  'cas-news-6': ['Mesquita Hassan II iluminada à noite', 'Avance até o ponto turístico mais próximo. Se houver operadora, pague a soma dos dados × 10.'],
  'cas-news-7': ['Contrato publicitário do festival de verão da Corniche', 'Receba MAD 25 mi.'],
  'cas-news-8': ['Prêmio da campanha de segurança nas plataformas', 'Passe de retomada. Guarde-o para sair de uma suspensão de serviço.'],
  'cas-news-9': ['Bloqueios da Maratona de Casablanca', 'Volte 3 estações pelo trajeto percorrido.'],
  'cas-news-10': ['Apagão na subestação paralisa o serviço', 'Serviço suspenso.'],
  'cas-news-11': ['Reparo dos trilhos corroídos pela maresia', 'Pague MAD 12,5 mi por nível de instalação e MAD 50 mi por complexo.'],
  'cas-news-12': ['Mais trens de alta velocidade para Tânger', 'Avance até Casa-Voyageurs. Se houver operadora, pague a taxa de uso.'],
  'cas-news-13': ['Parque da Liga Árabe abre à noite', 'Avance até a Place Mohammed V. Se houver operadora, pague a taxa de uso.'],
  'cas-news-14': ['Fundo de transporte para a Copa do Mundo de 2030', 'Receba MAD 75 mi.'],
  'cas-news-15': ['Eleito presidente do Conselho Africano de Transporte Urbano', 'Pague MAD 25 mi a cada outra operadora.'],
  'cas-news-16': ['Multa por evasão de tarifa', 'Pague MAD 7,5 mi.'],
  'cas-notice-1': ['Repasse do cartão de transporte integrado', 'Receba imediatamente um repasse tarifário extra.'],
  'cas-notice-2': ['Reembolso de tarifas no cartão de transporte', 'Receba MAD 100 mi.'],
  'cas-notice-3': ['Inspeção de segurança em toda a rede', 'Pague MAD 25 mi.'],
  'cas-notice-4': ['Venda de concessões comerciais nas paradas', 'Receba MAD 25 mi.'],
  'cas-notice-5': ['Prêmio de segurança sem acidentes', 'Passe de retomada. Guarde-o para sair de uma suspensão de serviço.'],
  'cas-notice-6': ['Auditoria especial de segurança', 'Serviço suspenso.'],
  'cas-notice-7': ['Participação na receita do turismo de cruzeiros', 'Receba MAD 50 mi.'],
  'cas-notice-8': ['Economia com energia solar no pátio de manutenção', 'Receba MAD 10 mi.'],
  'cas-notice-9': ['Aniversário da inauguração, 12 de dezembro de 2012', 'Receba MAD 5 mi de cada outra operadora.'],
  'cas-notice-10': ['Vencimento do seguro ferroviário', 'Receba MAD 50 mi.'],
  'cas-notice-11': ['Contribuição para a restauração das fachadas da Antiga Medina', 'Pague MAD 50 mi.'],
  'cas-notice-12': ['Treinamento de condutores do tramway', 'Pague MAD 25 mi.'],
  'cas-notice-13': ['Honorários de consultoria do serviço noturno', 'Receba MAD 12,5 mi.'],
  'cas-notice-14': ['Manutenção da sinalização contra a neblina atlântica', 'Pague MAD 20 mi por nível de instalação e MAD 57,5 mi por complexo.'],
  'cas-notice-15': ['Segundo lugar no prêmio de design de paradas', 'Receba MAD 5 mi.'],
  'cas-notice-16': ['Reembolso do fundo de transporte', 'Receba MAD 50 mi.'],
};

addLocaleText(CASABLANCA_LINE_I18N, 'pt', PT_LINES, 'casablanca');
addLocaleText(CASABLANCA_SEGMENT_I18N, 'pt', PT_SEGMENTS, 'casablanca');
addLocaleText(CASABLANCA_ZONE_I18N, 'pt', PT_ZONES, 'casablanca');
addLocaleText(CASABLANCA_WATER_I18N, 'pt', PT_WATER, 'casablanca');
addLocaleStationNames(CASABLANCA_STATION_I18N, 'pt', PT_STATIONS, 'casablanca');
addLocaleCards(CASABLANCA_CARD_I18N, 'pt', PT_CARDS, 'casablanca');

// ---- Italian (it) ---------------------------------------------------------------------------
const IT_LINES: Record<string, string> = {
  RING: 'Anello tranviario (T1 · T2 · T4)',
  T2: 'Tram T2',
  T3: 'Tram T3',
  T4: 'Tram T4',
};

const IT_SEGMENTS: Record<string, string> = {
  t1: 'Tram T1',
  t2: 'Tram T2',
  t4: 'Tram T4',
};

const IT_ZONES: Record<string, string> = {
  A: 'Moulay Rachid',
  B: "Ben M'Sick",
  C: 'Hay Mohammadi',
  D: 'Belvédère',
  E: 'Sidi Othmane',
  F: 'Sbata',
  G: 'Centro',
  H: 'Hermitage',
  I: 'El Fida',
  J: 'Hay El Farah',
  K: 'Hay Adil',
  L: 'Mers Sultan',
};

const IT_WATER: Record<string, string> = {
  atlantic: 'Oceano Atlantico',
};

/** The French names as signed, with Italian for the descriptive parts */
const IT_STATIONS: Record<string, string | readonly [string, string]> = {
  okba: ['Okba Ibn Nafii', 'Okba Ibn Nafii · Moulay Rachid'],
  forces_aux: 'Forces Auxiliaires',
  hay_raja: 'Hay Raja',
  ibn_tachfine: ['Ibn Tachfine', 'Ibn Tachfine · Mdakra'],
  hay_mohammadi: 'Hay Mohammadi',
  ali_yaata: ['Ali Yaata', 'Ali Yaata · Carrières Centrales'],
  abattoirs: 'Anciens Abattoirs',
  bahmad: 'Bahmad',
  casa_voyageurs: ['Casa-Voyageurs', 'Stazione di Casa-Voyageurs'],
  al_yassir: 'Place Al Yassir',
  diouri: ['Mohamed Diouri', 'Mohamed Diouri · Mohammed Smiha'],
  marche_central: 'Marché Central',
  nations_unies: ['Place des Nations Unies', 'Place des Nations Unies · Antica Medina'],
  mohammed_v: ['Place Mohammed V', 'Place Mohammed V · Parc de la Ligue Arabe'],
  hassan_ii: 'Avenue Hassan II',
  hopitaux: 'Les Hôpitaux',
  abdelmoumen: ['Abdelmoumen', 'Abdelmoumen · Anoual'],
  hermitage: 'Hermitage',
  el_fida: 'El Fida',
  sraghna: 'Place Sraghna',
  derb_sultan: ['Derb Sultan', 'Derb Sultan · Derb Tolba'],
  hay_el_farah: 'Hay El Farah',
  derb_milan: ['Derb Milan', 'Derb Milan · Hay Tissir'],
  chtaiba: 'Jardin Chtaiba',
  assalama: 'Hay Assalama',
  bouziane: 'Mohammed Bouziane',
  driss_el_harti: ['Driss El Harti', 'Driss El Harti · Idriss El Allam'],
  hay_el_falah: 'Hay El Falah',
  joudar: 'Mohammed Joudar',
  victoire: ['Place de la Victoire', 'Place de la Victoire · Jaber Ibn Hayane'],
  habous: ['Habous', 'Habous (Nuova Medina)'],
  garage_allal: 'Garage Allal',
  ifni: 'Ifni',
  ain_borja: 'Aïn Borja',
  oulad_ziane: ['Gare Oulad Ziane', 'Autostazione Oulad Ziane'],
  cim_achouhada: 'Cimetière Achouhada',
  hay_adil: 'Hay Adil',
  derb_chorfa: 'Derb Chorfa',
  dar_touzani: 'Dar Attouzani',
  bd_mohammed_vi: ['Bd Mohammed VI', 'Boulevard Mohammed VI'],
  ennaciri: 'Abdessalam Ennaciri',
  lalla_meriem: 'Hay Lalla Meriem',
  achouhada: 'Achouhada',
  grande_ceinture: 'Grande Ceinture',
  resistance: 'La Résistance',
  fac_medecine: 'Faculté de Médecine',
  deux_mars: '2 Mars',
  bd_nil: 'Boulevard Nil',
  ben_msick: "Faculté Ben M'Sick",
  zerktouni: 'Mohammed Zerktouni',
  doukkali: 'Abou Chouaib Doukali',
  afriquia: 'Afriquia',
  six_novembre: '6 Novembre',
  jardin_alesco: 'Jardin Alesco',
  mers_sultan: 'Mers Sultan',
  gironde: 'La Gironde',
  kissariat: 'Kissariat Hay Mohammadi',
};

const IT_CARDS: Record<string, readonly [string, string]> = {
  'cas-news-1': ['Servizio notturno prolungato per il festival jazz', 'Ricevi subito un incasso tariffario extra.'],
  'cas-news-2': ["Fiera dell'artigianato degli Habous", "Vai a Habous. Se ha un operatore, paga il canone d'uso."],
  'cas-news-3': ["Restaurate le mura dell'Antica Medina", "Vai a Place des Nations Unies. Se ha un operatore, paga il canone d'uso."],
  'cas-news-4': ["L'allerta tempesta sull'Atlantico ferma gli autobus", "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso."],
  'cas-news-5': ['Un acquazzone invernale allaga le strade', "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso."],
  'cas-news-6': ['La moschea Hassan II illuminata di notte', "Vai all'attrazione più vicina. Se ha un operatore, paga la somma dei dadi × 10."],
  'cas-news-7': ['Contratto pubblicitario del festival estivo della Corniche', 'Ricevi 25 mln MAD.'],
  'cas-news-8': ['Premio per la campagna di sicurezza sulle banchine', 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.'],
  'cas-news-9': ['Strade chiuse per la maratona di Casablanca', 'Torna indietro di 3 stazioni lungo il percorso fatto.'],
  'cas-news-10': ['Un blackout in una sottostazione blocca il servizio', 'Servizio sospeso.'],
  'cas-news-11': ['Riparazione dei binari corrosi dalla salsedine', 'Paga 12,5 mln MAD per livello di impianto e 50 mln MAD per complesso.'],
  'cas-news-12': ['Più treni ad alta velocità per Tangeri', "Vai a Casa-Voyageurs. Se ha un operatore, paga il canone d'uso."],
  'cas-news-13': ['Il parco della Lega Araba apre di notte', "Vai a Place Mohammed V. Se ha un operatore, paga il canone d'uso."],
  'cas-news-14': ['Fondo trasporti per i Mondiali 2030', 'Ricevi 75 mln MAD.'],
  'cas-news-15': ['Eletto presidente del Consiglio africano dei trasporti urbani', 'Paga 25 mln MAD a ciascun altro operatore.'],
  'cas-news-16': ['Multa per evasione tariffaria', 'Paga 7,5 mln MAD.'],
  'cas-notice-1': ['Incasso della carta trasporti integrata', 'Ricevi subito un incasso tariffario extra.'],
  'cas-notice-2': ['Rimborso tariffe della carta trasporti', 'Ricevi 100 mln MAD.'],
  'cas-notice-3': ['Ispezione di sicurezza su tutta la rete', 'Paga 25 mln MAD.'],
  'cas-notice-4': ['Vendita delle concessioni commerciali alle fermate', 'Ricevi 25 mln MAD.'],
  'cas-notice-5': ['Premio sicurezza zero incidenti', 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.'],
  'cas-notice-6': ['Ispezione straordinaria di sicurezza', 'Servizio sospeso.'],
  'cas-notice-7': ['Quota dei ricavi del turismo crocieristico', 'Ricevi 50 mln MAD.'],
  'cas-notice-8': ['Risparmio con il fotovoltaico al deposito', 'Ricevi 10 mln MAD.'],
  'cas-notice-9': ["Anniversario dell'inaugurazione, 12 dicembre 2012", 'Ricevi 5 mln MAD da ciascun altro operatore.'],
  'cas-notice-10': ['Scadenza della polizza assicurativa ferroviaria', 'Ricevi 50 mln MAD.'],
  'cas-notice-11': ["Contributo per il restauro delle facciate dell'Antica Medina", 'Paga 50 mln MAD.'],
  'cas-notice-12': ['Formazione dei conducenti del tram', 'Paga 25 mln MAD.'],
  'cas-notice-13': ['Compenso di consulenza per il servizio notturno', 'Ricevi 12,5 mln MAD.'],
  'cas-notice-14': ['Manutenzione dei segnali contro la nebbia atlantica', 'Paga 20 mln MAD per livello di impianto e 57,5 mln MAD per complesso.'],
  'cas-notice-15': ['Secondo posto al premio di design delle fermate', 'Ricevi 5 mln MAD.'],
  'cas-notice-16': ['Rimborso dal fondo trasporti', 'Ricevi 50 mln MAD.'],
};

addLocaleText(CASABLANCA_LINE_I18N, 'it', IT_LINES, 'casablanca');
addLocaleText(CASABLANCA_SEGMENT_I18N, 'it', IT_SEGMENTS, 'casablanca');
addLocaleText(CASABLANCA_ZONE_I18N, 'it', IT_ZONES, 'casablanca');
addLocaleText(CASABLANCA_WATER_I18N, 'it', IT_WATER, 'casablanca');
addLocaleStationNames(CASABLANCA_STATION_I18N, 'it', IT_STATIONS, 'casablanca');
addLocaleCards(CASABLANCA_CARD_I18N, 'it', IT_CARDS, 'casablanca');
