import { BgmAct, CityOperatorNames, LocaleCode, LocalizedText } from '../../core/types';
import { addLocaleCards, addLocaleStationNames, addLocaleText } from '../localeOverlay';

/** Every locale of the Sydney map, in the order the positional helpers below take them */
const LOCALES = ['ko', 'en', 'ja', 'zh-CN', 'zh-TW', 'ru', 'de', 'hi', 'es', 'th', 'fr', 'ar'] as const satisfies readonly LocaleCode[];

/** One string per locale, in `LOCALES` order (ko … ar) */
type L12 = [string, string, string, string, string, string, string, string, string, string, string, string];

export const SYDNEY_MAP_I18N: LocalizedText<{
  name: string;
  subtitle: string;
  currencyUnit?: string;
}> = {
  ko: { name: '시드니', subtitle: 'M1·T9·T3·T6 링 + T2·L1·T1·F3 · 48개 역', currencyUnit: '억' },
  en: { name: 'Sydney', subtitle: 'Metro M1 · T9 · T3 · T6 Ring + T2 · L1 · T1 · F3 · 48 Stations', currencyUnit: 'M' },
  ja: { name: 'シドニー', subtitle: 'M1・T9・T3・T6環状リング + T2・L1・T1・F3 · 48駅', currencyUnit: '億' },
  'zh-CN': { name: '悉尼', subtitle: 'M1·T9·T3·T6环线 + T2·L1·T1·F3 · 48座车站', currencyUnit: '亿' },
  'zh-TW': { name: '雪梨', subtitle: 'M1·T9·T3·T6環線 + T2·L1·T1·F3 · 48座車站', currencyUnit: '億' },
  ru: { name: 'Сидней', subtitle: 'Кольцо M1 · T9 · T3 · T6 + T2 · L1 · T1 · F3 · 48 станций', currencyUnit: 'млн' },
  de: { name: 'Sydney', subtitle: 'Ring M1 · T9 · T3 · T6 + T2 · L1 · T1 · F3 · 48 Stationen', currencyUnit: 'Mio.' },
  hi: { name: 'सिडनी', subtitle: 'M1 · T9 · T3 · T6 रिंग + T2 · L1 · T1 · F3 · 48 स्टेशन', currencyUnit: 'करोड़' },
  es: { name: 'Sídney', subtitle: 'Anillo M1 · T9 · T3 · T6 + T2 · L1 · T1 · F3 · 48 estaciones', currencyUnit: 'M' },
  th: { name: 'ซิดนีย์', subtitle: 'วงแหวน M1 · T9 · T3 · T6 + T2 · L1 · T1 · F3 · 48 สถานี', currencyUnit: 'ล้าน' },
  fr: { name: 'Sydney', subtitle: 'Anneau M1 · T9 · T3 · T6 + T2 · L1 · T1 · F3 · 48 stations', currencyUnit: 'M' },
  ar: { name: 'سيدني', subtitle: 'حلقة M1 · T9 · T3 · T6 + T2 · L1 · T1 · F3 · 48 محطة', currencyUnit: 'مليون' },
  pt: { name: 'Sydney', subtitle: 'Anel M1 · T9 · T3 · T6 + T2 · L1 · T1 · F3 · 48 estações', currencyUnit: 'mi' },
  it: { name: 'Sydney', subtitle: 'Anello M1 · T9 · T3 · T6 + T2 · L1 · T1 · F3 · 48 stazioni', currencyUnit: 'mln' },
};

// Strictly fictional operators (never Sydney Trains, Sydney Metro, NSW TrainLink, Transport for
// NSW, Sydney Ferries, Opal, Transdev, Keolis Downer, CityRail, Busways or the Waratah trains)
export const SYDNEY_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = {
  ko: {
    defaultHuman: '하버레일',
    defaultGuest: '와틀트랜짓',
    aiPool: [
      '와틀트랜짓', '자카란다선', '남풍급행', '사암철도',
      '쿠카버라교통', '유칼립투스철도', '뱅크시아선', '옷걸이급행',
      '로리킷레일', '블루검모빌리티', '하버사이드선', '서프사이드급행',
    ],
  },
  en: {
    defaultHuman: 'Harbour Rail',
    defaultGuest: 'Wattle Transit',
    aiPool: [
      'Wattle Transit', 'Jacaranda Line', 'Southerly Express', 'Sandstone Rail',
      'Kookaburra Transit', 'Gumtree Railway', 'Banksia Line', 'Coathanger Express',
      'Lorikeet Rail', 'Bluegum Mobility', 'Harbourside Line', 'Surfside Express',
    ],
  },
  ja: {
    defaultHuman: 'ハーバー鉄道',
    defaultGuest: 'ワトル交通',
    aiPool: [
      'ワトル交通', 'ジャカランダ線', '南風急行', '砂岩鉄道',
      'クッカバラ交通', 'ユーカリ鉄道', 'バンクシア線', 'コートハンガー急行',
      'ロリキート鉄道', 'ブルーガム運輸', 'ハーバーサイド線', 'サーフサイド急行',
    ],
  },
  'zh-CN': {
    defaultHuman: '海港铁路',
    defaultGuest: '金合欢捷运',
    aiPool: [
      '金合欢捷运', '蓝花楹线', '南风快线', '砂岩铁路',
      '笑翠鸟捷运', '桉树铁路', '佛塔树线', '衣架快线',
      '彩虹鹦鹉铁路', '蓝桉交通', '海滨线', '冲浪快线',
    ],
  },
  'zh-TW': {
    defaultHuman: '海港鐵路',
    defaultGuest: '金合歡捷運',
    aiPool: [
      '金合歡捷運', '藍花楹線', '南風快線', '砂岩鐵路',
      '笑翠鳥捷運', '桉樹鐵路', '佛塔樹線', '衣架快線',
      '彩虹鸚鵡鐵路', '藍桉交通', '海濱線', '衝浪快線',
    ],
  },
  ru: {
    defaultHuman: 'Харбор Рейл',
    defaultGuest: 'Уоттл Транзит',
    aiPool: [
      'Уоттл Транзит', 'Линия Жакаранда', 'Южный экспресс', 'Песчаниковая дорога',
      'Кукабарра Транзит', 'Эвкалиптовая дорога', 'Линия Банксия', 'Экспресс Вешалка',
      'Лорикет Рейл', 'Блюгам Мобилити', 'Линия Харборсайд', 'Сёрф Экспресс',
    ],
  },
  de: {
    defaultHuman: 'Harbour Rail',
    defaultGuest: 'Wattle Transit',
    aiPool: [
      'Wattle Transit', 'Jacaranda-Linie', 'Southerly Express', 'Sandsteinbahn',
      'Kookaburra Transit', 'Eukalyptusbahn', 'Banksia-Linie', 'Kleiderbügel-Express',
      'Loribahn', 'Bluegum Mobility', 'Hafenlinie', 'Surfside Express',
    ],
  },
  hi: {
    defaultHuman: 'हार्बर रेल',
    defaultGuest: 'वॉटल ट्रांज़िट',
    aiPool: [
      'वॉटल ट्रांज़िट', 'जकरांडा लाइन', 'दक्षिणी एक्सप्रेस', 'सैंडस्टोन रेल',
      'कूकाबूरा ट्रांज़िट', 'यूकेलिप्टस रेलवे', 'बैंक्सिया लाइन', 'कोटहैंगर एक्सप्रेस',
      'लोरिकीट रेल', 'ब्लूगम मोबिलिटी', 'हार्बरसाइड लाइन', 'सर्फ़साइड एक्सप्रेस',
    ],
  },
  es: {
    defaultHuman: 'Harbour Rail',
    defaultGuest: 'Wattle Transit',
    aiPool: [
      'Wattle Transit', 'Línea Jacarandá', 'Expreso del Sur', 'Ferrocarril Arenisca',
      'Kookaburra Transit', 'Ferrocarril Eucalipto', 'Línea Banksia', 'Expreso Percha',
      'Lorito Rail', 'Bluegum Movilidad', 'Línea del Puerto', 'Expreso Surf',
    ],
  },
  th: {
    defaultHuman: 'ฮาร์เบอร์เรล',
    defaultGuest: 'วอตเทิลทรานซิต',
    aiPool: [
      'วอตเทิลทรานซิต', 'สายแจคารันดา', 'ด่วนลมใต้', 'รถไฟหินทราย',
      'คูคาบูร่าทรานซิต', 'รถไฟยูคาลิปตัส', 'สายแบงก์เซีย', 'ด่วนไม้แขวนเสื้อ',
      'รถไฟนกลอรีคีต', 'บลูกัมโมบิลิตี', 'สายริมอ่าว', 'ด่วนเซิร์ฟไซด์',
    ],
  },
  fr: {
    defaultHuman: 'Harbour Rail',
    defaultGuest: 'Wattle Transit',
    aiPool: [
      'Wattle Transit', 'Ligne Jacaranda', 'Express du Sud', 'Rail du Grès',
      'Kookaburra Transit', 'Chemin de fer Eucalyptus', 'Ligne Banksia', 'Express Cintre',
      'Rail Loriquet', 'Bluegum Mobilité', 'Ligne du Port', 'Express Surf',
    ],
  },
  ar: {
    defaultHuman: 'سكة الميناء',
    defaultGuest: 'عبور الواتل',
    aiPool: [
      'عبور الواتل', 'خط الجاكرندا', 'قطار الجنوب السريع', 'سكة الحجر الرملي',
      'عبور الكوكابورا', 'سكة الأوكالبتوس', 'خط البانكسيا', 'قطار الشماعة السريع',
      'سكة اللوري', 'بلوغم للتنقل', 'خط الواجهة البحرية', 'قطار الأمواج السريع',
    ],
  },
  pt: {
    defaultHuman: 'Ferrovia da Baía',
    defaultGuest: 'Acácia Transportes',
    aiPool: [
      'Acácia Transportes', 'Linha Jacarandá', 'Expresso Southerly', 'Ferrovia Arenito',
      'Cucaburra Transportes', 'Ferrovia Eucalipto', 'Linha Banksia', 'Expresso Cabide',
      'Ferrovia Lóris', 'Mobilidade Eucalipto-Azul', 'Linha Beira-Baía', 'Expresso Surfe',
    ],
  },
  it: {
    defaultHuman: 'Ferrovia del Porto',
    defaultGuest: 'Acacia Trasporti',
    aiPool: [
      'Acacia Trasporti', 'Linea Jacaranda', 'Southerly Express', 'Ferrovia Arenaria',
      'Kookaburra Trasporti', 'Ferrovia Eucalipto', 'Linea Banksia', 'Gruccia Express',
      'Ferrovia Lorichetto', 'Bluegum Mobilità', 'Linea Lungoporto', 'Surf Express',
    ],
  },
};

export const SYDNEY_BGM_ACT_STYLES: LocalizedText<Record<BgmAct, string>> = {
  ko: { A: '부시 밴드 · 피들과 밴조', B: '펍 록 · 기타와 드럼', C: '부시 밴드 × 펍 록' },
  en: { A: 'Bush Band · Fiddle & Banjo', B: 'Pub Rock · Guitar & Drums', C: 'Bush Band × Pub Rock' },
  ja: { A: 'ブッシュバンド · フィドルとバンジョー', B: 'パブロック · ギターとドラム', C: 'ブッシュバンド × パブロック' },
  'zh-CN': { A: '丛林乐队 · 小提琴与班卓琴', B: '酒馆摇滚 · 吉他与鼓', C: '丛林乐队 × 酒馆摇滚' },
  'zh-TW': { A: '叢林樂隊 · 小提琴與斑鳩琴', B: '酒館搖滾 · 吉他與鼓', C: '叢林樂隊 × 酒館搖滾' },
  ru: { A: 'Буш-бэнд · скрипка и банджо', B: 'Паб-рок · гитара и ударные', C: 'Буш-бэнд × паб-рок' },
  de: { A: 'Bush Band · Fiddle & Banjo', B: 'Pub Rock · Gitarre & Schlagzeug', C: 'Bush Band × Pub Rock' },
  hi: { A: 'बुश बैंड · फ़िडल और बैंजो', B: 'पब रॉक · गिटार और ड्रम', C: 'बुश बैंड × पब रॉक' },
  es: { A: 'Bush band · violín y banjo', B: 'Pub rock · guitarra y batería', C: 'Bush band × pub rock' },
  th: { A: 'บุชแบนด์ · ซอฟิดเดิลและแบนโจ', B: 'พับร็อก · กีตาร์และกลอง', C: 'บุชแบนด์ × พับร็อก' },
  fr: { A: 'Bush band · violon et banjo', B: 'Pub rock · guitare et batterie', C: 'Bush band × pub rock' },
  ar: { A: 'فرقة البوش · الكمان والبانجو', B: 'روك الحانات · الغيتار والطبول', C: 'فرقة البوش × روك الحانات' },
  pt: { A: 'Bush band · rabeca e banjo', B: 'Pub rock · guitarra e bateria', C: 'Bush band × pub rock' },
  it: { A: 'Bush band · violino e banjo', B: 'Pub rock · chitarra e batteria', C: 'Bush band × pub rock' },
};

/** `values` in `LOCALES` order (ko … ar) */
const loc12 = (values: L12): LocalizedText<string> => {
  const out: LocalizedText<string> = {};
  LOCALES.forEach((loc, i) => {
    out[loc] = values[i];
  });
  return out;
};

export const SYDNEY_LINE_I18N: Record<string, LocalizedText<string>> = {
  RING: loc12([
    'M1·T9·T3·T6 링',
    'Sydney Ring (M1 · T9 · T3 · T6)',
    'シドニー環状リング(M1・T9・T3・T6)',
    '悉尼环线(M1·T9·T3·T6)',
    '雪梨環線(M1·T9·T3·T6)',
    'Сиднейское кольцо (M1 · T9 · T3 · T6)',
    'Sydney-Ring (M1 · T9 · T3 · T6)',
    'सिडनी रिंग (M1 · T9 · T3 · T6)',
    'Anillo de Sídney (M1 · T9 · T3 · T6)',
    'วงแหวนซิดนีย์ (M1 · T9 · T3 · T6)',
    'Anneau de Sydney (M1 · T9 · T3 · T6)',
    'حلقة سيدني (M1 · T9 · T3 · T6)',
  ]),
  T2: loc12(['T2 이너 웨스트선', 'T2 Inner West', 'T2インナー・ウェスト線', 'T2内西线', 'T2內西線', 'T2 Иннер-Уэст', 'T2 Inner West', 'T2 इनर वेस्ट', 'T2 Inner West', 'T2 สายอินเนอร์เวสต์', 'T2 Inner West', 'T2 إنر وست']),
  L1: loc12(['L1 경전철', 'L1 Light Rail', 'L1ライトレール', 'L1轻轨', 'L1輕軌', 'Скоростной трамвай L1', 'Stadtbahn L1', 'L1 लाइट रेल', 'Tren ligero L1', 'รถไฟฟ้ารางเบา L1', 'Train léger L1', 'القطار الخفيف L1']),
  T1: loc12(['T1 노스 쇼어선', 'T1 North Shore', 'T1ノース・ショア線', 'T1北岸线', 'T1北岸線', 'T1 Норт-Шор', 'T1 North Shore', 'T1 नॉर्थ शोर', 'T1 North Shore', 'T1 สายนอร์ทชอร์', 'T1 North Shore', 'T1 نورث شور']),
  F3: loc12(['F3 파라마타 강 페리', 'F3 Parramatta River Ferry', 'F3パラマタ川フェリー', 'F3帕拉马塔河渡轮', 'F3帕拉馬塔河渡輪', 'Паром F3 по реке Парраматта', 'Fähre F3 Parramatta River', 'F3 पैरामैटा नदी फ़ेरी', 'Ferry F3 río Parramatta', 'เรือข้ามฟาก F3 แม่น้ำพารามัตตา', 'Ferry F3 Parramatta River', 'عبّارة F3 نهر باراماتا']),
};

// The four named segments of the ring
export const SYDNEY_SEGMENT_I18N: Record<string, LocalizedText<string>> = {
  m1: loc12(['메트로 M1', 'Metro M1', 'メトロM1', '地铁M1线', '捷運M1線', 'Метро M1', 'Metro M1', 'मेट्रो M1', 'Metro M1', 'เมโทร M1', 'Métro M1', 'المترو M1']),
  t9: loc12(['T9 노던선', 'T9 Northern', 'T9ノーザン線', 'T9北线', 'T9北線', 'T9 Северная', 'T9 Northern', 'T9 नॉर्दर्न', 'T9 Northern', 'T9 สายนอร์เทิร์น', 'T9 Northern', 'T9 الشمالي']),
  t3: loc12(['T3 리버풀선', 'T3 Liverpool', 'T3リバプール線', 'T3利物浦线', 'T3利物浦線', 'T3 Ливерпуль', 'T3 Liverpool', 'T3 लिवरपूल', 'T3 Liverpool', 'T3 สายลิเวอร์พูล', 'T3 Liverpool', 'T3 ليفربول']),
  t6: loc12(['T6 뱅크스타운선', 'T6 Bankstown', 'T6バンクスタウン線', 'T6班克斯敦线', 'T6班克斯敦線', 'T6 Бэнкстаун', 'T6 Bankstown', 'T6 बैंकस्टाउन', 'T6 Bankstown', 'T6 สายแบงก์สทาวน์', 'T6 Bankstown', 'T6 بانكستاون']),
};

export const SYDNEY_ZONE_I18N: Record<string, LocalizedText<string>> = {
  A: loc12(['리드컴', 'Lidcombe', 'リドカム', '利德科姆', '利德科姆', 'Лидкомб', 'Lidcombe', 'लिडकम', 'Lidcombe', 'ลิดคอมบ์', 'Lidcombe', 'ليدكوم']),
  B: loc12(['캔터베리-뱅크스타운', 'Canterbury-Bankstown', 'カンタベリー=バンクスタウン', '坎特伯雷-班克斯敦', '坎特伯雷-班克斯敦', 'Кентербери-Бэнкстаун', 'Canterbury-Bankstown', 'कैंटरबरी-बैंकस्टाउन', 'Canterbury-Bankstown', 'แคนเทอร์เบอรี-แบงก์สทาวน์', 'Canterbury-Bankstown', 'كانتربري-بانكستاون']),
  C: loc12(['쿡스 강', 'Cooks River', 'クックス川', '库克斯河', '庫克斯河', 'Река Кукс', 'Cooks River', 'कुक्स नदी', 'Río Cooks', 'แม่น้ำคุกส์', 'Cooks River', 'نهر كوكس']),
  D: loc12(['콩코드', 'Concord', 'コンコード', '康科德', '康科德', 'Конкорд', 'Concord', 'कॉनकॉर्ड', 'Concord', 'คองคอร์ด', 'Concord', 'كونكورد']),
  E: loc12(['라이드', 'Ryde', 'ライド', '莱德', '萊德', 'Райд', 'Ryde', 'राइड', 'Ryde', 'ไรด์', 'Ryde', 'رايد']),
  F: loc12(['매쿼리 파크', 'Macquarie Park', 'マッコーリー・パーク', '麦考瑞公园', '麥覺理公園', 'Маккуори-Парк', 'Macquarie Park', 'मैक्वेरी पार्क', 'Macquarie Park', 'แมกควารีพาร์ก', 'Macquarie Park', 'ماكواري بارك']),
  G: loc12(['이너 웨스트', 'Inner West', 'インナー・ウェスト', '内西区', '內西區', 'Иннер-Уэст', 'Inner West', 'इनर वेस्ट', 'Inner West', 'อินเนอร์เวสต์', 'Inner West', 'إنر وست']),
  H: loc12(['사우스 시드니', 'South Sydney', 'サウス・シドニー', '南悉尼', '南雪梨', 'Южный Сидней', 'South Sydney', 'साउथ सिडनी', 'South Sydney', 'เซาท์ซิดนีย์', 'South Sydney', 'ساوث سيدني']),
  I: loc12(['라이카트', 'Leichhardt', 'ライカート', '莱卡特', '萊卡特', 'Лайкхардт', 'Leichhardt', 'लाइकार्ट', 'Leichhardt', 'ไลคาร์ต', 'Leichhardt', 'لايكارت']),
  J: loc12(['파라마타 강', 'Parramatta River', 'パラマタ川', '帕拉马塔河', '帕拉馬塔河', 'Река Парраматта', 'Parramatta River', 'पैरामैटा नदी', 'Río Parramatta', 'แม่น้ำพารามัตตา', 'Parramatta River', 'نهر باراماتا']),
  K: loc12(['노스 시드니', 'North Sydney', 'ノース・シドニー', '北悉尼', '北雪梨', 'Норт-Сидней', 'North Sydney', 'नॉर्थ सिडनी', 'North Sydney', 'นอร์ทซิดนีย์', 'North Sydney', 'نورث سيدني']),
  L: loc12(['시티', 'CBD', 'シティ(CBD)', '中央商务区', '中央商業區', 'Деловой центр', 'Innenstadt', 'सीबीडी', 'Centro', 'ย่านธุรกิจใจกลางเมือง', 'Centre-ville', 'وسط المدينة']),
  M: loc12(['피어몬트·글리브', 'Pyrmont & Glebe', 'ピアモント・グリーブ', '皮尔蒙特·格利伯', '皮爾蒙特·格利伯', 'Пирмонт и Глиб', 'Pyrmont & Glebe', 'पिरमोंट और ग्लीब', 'Pyrmont y Glebe', 'เพียร์มอนต์และกลีบ', 'Pyrmont et Glebe', 'بيرمونت وغليب']),
};

export const SYDNEY_WATER_I18N: Record<string, LocalizedText<string>> = {
  port_jackson: loc12(['포트 잭슨(시드니 항)', 'Port Jackson (Sydney Harbour)', 'ポート・ジャクソン(シドニー湾)', '杰克逊港(悉尼港)', '傑克森港(雪梨港)', 'Порт-Джексон (Сиднейская гавань)', 'Port Jackson (Hafen von Sydney)', 'पोर्ट जैक्सन (सिडनी हार्बर)', 'Port Jackson (bahía de Sídney)', 'พอร์ตแจ็กสัน (อ่าวซิดนีย์)', 'Port Jackson (port de Sydney)', 'بورت جاكسون (ميناء سيدني)']),
  middle_harbour: loc12(['미들 하버', 'Middle Harbour', 'ミドル・ハーバー', '中港', '中港', 'Мидл-Харбор', 'Middle Harbour', 'मिडिल हार्बर', 'Middle Harbour', 'มิดเดิลฮาร์เบอร์', 'Middle Harbour', 'ميدل هاربر']),
};

type StationText = LocalizedText<{ name: string; fullName?: string }>;

/**
 * A station name in nine scripts; the Latin-script locales (en, de, es, fr) keep the English name,
 * as signed. Arguments: ko, en, ja, zh-CN, zh-TW, ru, hi, th, ar.
 */
const st = (ko: string, en: string, ja: string, zhCN: string, zhTW: string, ru: string, hi: string, th: string, ar: string): StationText => {
  const names: L12 = [ko, en, ja, zhCN, zhTW, ru, en, hi, en, th, en, ar];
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
 * An interchange cell joining a differently named station by a short walk. The cell keeps the
 * first station's name; the full name is both, "Barangaroo · Wynyard" (partner as for `st`).
 */
const pair = (entry: StationText, partner: StationText): StationText => {
  const out: StationText = {};
  LOCALES.forEach((loc) => {
    const name = entry[loc]?.name ?? '';
    out[loc] = { name, fullName: `${name} · ${partner[loc]?.name ?? ''}` };
  });
  return out;
};

/**
 * Names as signed by Transport for NSW (English). The other scripts transliterate them, using the
 * established Chinese names where one exists (宝活 Burwood, 星港城 The Star, 雪梨 in Taiwan).
 */
export const SYDNEY_STATION_I18N: Record<string, StationText> = {
  // 48 Playable Cells — ring, Metro M1
  bankstown: st('뱅크스타운', 'Bankstown', 'バンクスタウン', '班克斯敦', '班克斯敦', 'Бэнкстаун', 'बैंकस्टाउन', 'แบงก์สทาวน์', 'بانكستاون'),
  punchbowl: st('펀치볼', 'Punchbowl', 'パンチボウル', '庞奇鲍尔', '龐奇鮑爾', 'Панчбоул', 'पंचबाउल', 'พันช์โบวล์', 'بانشبول'),
  lakemba: st('라켐바', 'Lakemba', 'ラケンバ', '拉肯巴', '拉肯巴', 'Лакемба', 'लकेम्बा', 'ลาเคมบา', 'لاكيمبا'),
  campsie: st('캠시', 'Campsie', 'キャンプシー', '坎普西', '坎普西', 'Кэмпси', 'कैम्प्सी', 'แคมป์ซี', 'كامبسي'),
  canterbury: st('캔터베리', 'Canterbury', 'カンタベリー', '坎特伯雷', '坎特伯雷', 'Кентербери', 'कैंटरबरी', 'แคนเทอร์เบอรี', 'كانتربري'),
  dulwich_hill: st('덜위치 힐', 'Dulwich Hill', 'ダリッジ・ヒル', '达利奇山', '達利奇山', 'Даллидж-Хилл', 'डलविच हिल', 'ดัลลิชฮิลล์', 'دالويتش هيل'),
  marrickville: st('매릭빌', 'Marrickville', 'マリックビル', '马里克维尔', '馬里克維爾', 'Марриквилл', 'मैरिकविल', 'แมร์ริกวิลล์', 'ماريكفيل'),
  sydenham: st('시드넘', 'Sydenham', 'シデナム', '锡德纳姆', '錫德納姆', 'Сиденем', 'सिडेनहैम', 'ซิดเดนแฮม', 'سيدنهام'),
  waterloo: st('워털루', 'Waterloo', 'ウォータールー', '滑铁卢', '滑鐵盧', 'Ватерлоо', 'वॉटरलू', 'วอเตอร์ลู', 'واترلو'),
  central: full(
    st('센트럴', 'Central', 'セントラル', '中央站', '中央站', 'Сентрал', 'सेंट्रल', 'เซ็นทรัล', 'سنترال'),
    '센트럴역', 'Central Station', 'セントラル駅', '悉尼中央站', '雪梨中央車站', 'Центральный вокзал', 'Bahnhof Central', 'सेंट्रल स्टेशन', 'Estación Central', 'สถานีเซ็นทรัล', 'Gare Central', 'محطة سنترال'
  ),
  gadigal: st('가디갈', 'Gadigal', 'ガディガル', '加迪加尔', '加迪加爾', 'Гадигал', 'गडिगल', 'กาดิกัล', 'غاديغال'),
  martin_place: st('마틴 플레이스', 'Martin Place', 'マーティン・プレイス', '马丁广场', '馬丁廣場', 'Мартин-Плейс', 'मार्टिन प्लेस', 'มาร์ตินเพลส', 'مارتن بليس'),
  barangaroo: pair(
    st('바랑가루', 'Barangaroo', 'バランガルー', '巴兰加鲁', '巴蘭加魯', 'Барангару', 'बारंगारू', 'บารังการู', 'بارانغارو'),
    st('윈야드', 'Wynyard', 'ウィンヤード', '温亚德', '溫亞德', 'Уинъярд', 'विन्यार्ड', 'วินยาร์ด', 'وينيارد')
  ),
  victoria_cross: st('빅토리아 크로스', 'Victoria Cross', 'ビクトリア・クロス', '维多利亚十字', '維多利亞十字', 'Виктория-Кросс', 'विक्टोरिया क्रॉस', 'วิกตอเรียครอส', 'فيكتوريا كروس'),
  crows_nest: st('크로우즈 네스트', 'Crows Nest', 'クロウズ・ネスト', '乌鸦巢', '烏鴉巢', 'Кроуз-Нест', 'क्रोज़ नेस्ट', 'โครวส์เนสต์', 'كروز نست'),
  chatswood: st('채스우드', 'Chatswood', 'チャッツウッド', '查茨伍德', '查茨伍德', 'Чатсвуд', 'चैट्सवुड', 'แชตส์วูด', 'تشاتسوود'),
  north_ryde: st('노스 라이드', 'North Ryde', 'ノース・ライド', '北莱德', '北萊德', 'Норт-Райд', 'नॉर्थ राइड', 'นอร์ทไรด์', 'نورث رايد'),
  macquarie_uni: st('매쿼리 대학교', 'Macquarie University', 'マッコーリー大学', '麦考瑞大学', '麥覺理大學', 'Университет Маккуори', 'मैक्वेरी विश्वविद्यालय', 'มหาวิทยาลัยแมกควารี', 'جامعة ماكواري'),
  epping: st('에핑', 'Epping', 'エッピング', '埃平', '埃平', 'Эппинг', 'एपिंग', 'เอปปิง', 'إيبينغ'),
  // Cells — ring, T9 Northern
  eastwood: st('이스트우드', 'Eastwood', 'イーストウッド', '伊斯特伍德', '伊斯特伍德', 'Иствуд', 'ईस्टवुड', 'อีสต์วูด', 'إيستوود'),
  west_ryde: st('웨스트 라이드', 'West Ryde', 'ウェスト・ライド', '西莱德', '西萊德', 'Уэст-Райд', 'वेस्ट राइड', 'เวสต์ไรด์', 'ويست رايد'),
  meadowbank: st('메도뱅크', 'Meadowbank', 'メドウバンク', '梅多班克', '梅多班克', 'Медоубэнк', 'मेडोबैंक', 'เมโดว์แบงก์', 'ميدوبانك'),
  rhodes: st('로즈', 'Rhodes', 'ローズ', '罗兹', '羅茲', 'Родс', 'रोड्स', 'โรดส์', 'رودز'),
  north_strathfield: st('노스 스트래스필드', 'North Strathfield', 'ノース・ストラスフィールド', '北斯特拉斯菲尔德', '北斯特拉斯菲爾德', 'Норт-Стратфилд', 'नॉर्थ स्ट्रैथफ़ील्ड', 'นอร์ทสแตรธฟิลด์', 'نورث ستراثفيلد'),
  strathfield: st('스트래스필드', 'Strathfield', 'ストラスフィールド', '斯特拉斯菲尔德', '斯特拉斯菲爾德', 'Стратфилд', 'स्ट्रैथफ़ील्ड', 'สแตรธฟิลด์', 'ستراثفيلد'),
  // Cells — ring, T3 and T6
  flemington: st('플레밍턴', 'Flemington', 'フレミントン', '弗莱明顿', '弗萊明頓', 'Флемингтон', 'फ़्लेमिंगटन', 'เฟลมิงตัน', 'فليمنغتون'),
  lidcombe: st('리드컴', 'Lidcombe', 'リドカム', '利德科姆', '利德科姆', 'Лидкомб', 'लिडकम', 'ลิดคอมบ์', 'ليدكوم'),
  regents_park: st('리전츠 파크', 'Regents Park', 'リージェンツ・パーク', '摄政公园', '攝政公園', 'Риджентс-Парк', 'रीजेंट्स पार्क', 'รีเจนต์สพาร์ก', 'ريجنتس بارك'),
  yagoona: st('야구나', 'Yagoona', 'ヤグーナ', '亚古纳', '亞古納', 'Ягуна', 'यागूना', 'ยากูนา', 'ياغونا'),
  // Cells — T2 Inner West
  burwood: st('버우드', 'Burwood', 'バーウッド', '宝活', '寶活', 'Бервуд', 'बरवुड', 'เบอร์วูด', 'بيروود'),
  ashfield: st('애시필드', 'Ashfield', 'アシュフィールド', '阿什菲尔德', '阿什菲爾德', 'Эшфилд', 'ऐशफ़ील्ड', 'แอชฟิลด์', 'آشفيلد'),
  lewisham: st('루이셤', 'Lewisham', 'ルイシャム', '刘易舍姆', '劉易舍姆', 'Льюишем', 'लुईशम', 'ลูอิสแชม', 'لويشام'),
  newtown: st('뉴타운', 'Newtown', 'ニュータウン', '纽敦', '紐敦', 'Ньютаун', 'न्यूटाउन', 'นิวทาวน์', 'نيوتاون'),
  redfern: st('레드펀', 'Redfern', 'レッドファーン', '雷德芬', '雷德芬', 'Редферн', 'रेडफ़र्न', 'เรดเฟิร์น', 'ريدفيرن'),
  // Cells — L1 light rail
  paddys_markets: st('패디스 마켓', "Paddy's Markets", 'パディーズ・マーケット', '帕迪市场', '帕迪市場', 'Пэддис-Маркетс', 'पैडीज़ मार्केट्स', 'แพดดีส์มาร์เก็ต', 'أسواق بادي'),
  the_star: st('더 스타', 'The Star', 'ザ・スター', '星港城', '星港城', 'Зе-Стар', 'द स्टार', 'เดอะสตาร์', 'ذا ستار'),
  glebe: st('글리브', 'Glebe', 'グリーブ', '格利伯', '格利伯', 'Глиб', 'ग्लीब', 'กลีบ', 'غليب'),
  rozelle_bay: st('로젤 베이', 'Rozelle Bay', 'ロゼール・ベイ', '罗泽尔湾', '羅澤爾灣', 'Розелл-Бей', 'रोज़ेल बे', 'โรเซลล์เบย์', 'روزيل باي'),
  leichhardt_north: st('라이카트 노스', 'Leichhardt North', 'ライカート・ノース', '北莱卡特', '北萊卡特', 'Лайкхардт-Норт', 'लाइकार्ट नॉर्थ', 'ไลคาร์ตนอร์ท', 'لايكارت نورث'),
  marion: st('매리언', 'Marion', 'マリオン', '马里恩', '馬里恩', 'Мэрион', 'मैरियन', 'แมเรียน', 'ماريون'),
  arlington: st('알링턴', 'Arlington', 'アーリントン', '阿灵顿', '阿靈頓', 'Арлингтон', 'आर्लिंगटन', 'อาร์ลิงตัน', 'أرلينغتون'),
  // Cells — T1 North Shore
  st_leonards: st('세인트 레너즈', 'St Leonards', 'セント・レナーズ', '圣伦纳兹', '聖倫納茲', 'Сент-Леонардс', 'सेंट लियोनार्ड्स', 'เซนต์ลีโอนาดส์', 'سانت ليوناردز'),
  north_sydney: st('노스 시드니', 'North Sydney', 'ノース・シドニー', '北悉尼', '北雪梨', 'Норт-Сидней', 'नॉर्थ सिडनी', 'นอร์ทซิดนีย์', 'نورث سيدني'),
  milsons_point: st('밀슨스 포인트', 'Milsons Point', 'ミルソンズ・ポイント', '米尔森角', '米爾森角', 'Милсонс-Пойнт', 'मिल्सन्स पॉइंट', 'มิลสันส์พอยต์', 'ميلسونز بوينت'),
  // Cells — F3 ferry wharves
  cockatoo_island: st('코카투 섬', 'Cockatoo Island', 'コカトゥー島', '鹦鹉岛', '鸚鵡島', 'Остров Какаду', 'कॉकटू द्वीप', 'เกาะค็อกคาทู', 'جزيرة كوكاتو'),
  huntleys_point: st('헌틀리스 포인트', 'Huntleys Point', 'ハントリーズ・ポイント', '亨特利角', '亨特利角', 'Хантлис-Пойнт', 'हंटलीज़ पॉइंट', 'ฮันต์ลีส์พอยต์', 'هنتليز بوينت'),
  abbotsford: st('애버츠퍼드', 'Abbotsford', 'アボッツフォード', '阿伯茨福德', '阿伯茨福德', 'Эбботсфорд', 'एबट्सफ़ोर्ड', 'แอบบอตส์ฟอร์ด', 'أبوتسفورد'),
  kissing_point: st('키싱 포인트', 'Kissing Point', 'キッシング・ポイント', '基辛角', '基辛角', 'Киссинг-Пойнт', 'किसिंग पॉइंट', 'คิสซิงพอยต์', 'كيسينغ بوينت'),

  // 34 Omitted Dots — ring
  wiley_park: st('와일리 파크', 'Wiley Park', 'ワイリー・パーク', '威利公园', '威利公園', 'Уайли-Парк', 'वाइली पार्क', 'ไวลีย์พาร์ก', 'وايلي بارك'),
  belmore: st('벨모어', 'Belmore', 'ベルモア', '贝尔莫尔', '貝爾莫爾', 'Белмор', 'बेलमोर', 'เบลมอร์', 'بلمور'),
  hurlstone_park: st('헐스톤 파크', 'Hurlstone Park', 'ハールストーン・パーク', '赫尔斯通公园', '赫爾斯通公園', 'Херлстон-Парк', 'हर्लस्टोन पार्क', 'เฮิร์ลสโตนพาร์ก', 'هيرلستون بارك'),
  macquarie_park: st('매쿼리 파크', 'Macquarie Park', 'マッコーリー・パーク', '麦考瑞公园', '麥覺理公園', 'Маккуори-Парк', 'मैक्वेरी पार्क', 'แมกควารีพาร์ก', 'ماكواري بارك'),
  denistone: st('데니스턴', 'Denistone', 'デニストーン', '丹尼斯通', '丹尼斯通', 'Денистон', 'डेनिस्टोन', 'เดนิสโตน', 'دينيستون'),
  concord_west: st('콩코드 웨스트', 'Concord West', 'コンコード・ウェスト', '西康科德', '西康科德', 'Конкорд-Уэст', 'कॉनकॉर्ड वेस्ट', 'คองคอร์ดเวสต์', 'كونكورد ويست'),
  homebush: st('홈부시', 'Homebush', 'ホームブッシュ', '霍姆布什', '霍姆布什', 'Хоумбуш', 'होमबुश', 'โฮมบุช', 'هومبوش'),
  berala: st('베랄라', 'Berala', 'ベララ', '贝拉拉', '貝拉拉', 'Берала', 'बेराला', 'เบรัลลา', 'بيرالا'),
  birrong: st('비롱', 'Birrong', 'ビロング', '比龙', '比龍', 'Биррон', 'बिरोंग', 'บิร์รอง', 'بيرونغ'),
  // Dots — T2
  croydon: st('크로이던', 'Croydon', 'クロイドン', '克罗伊登', '克羅伊登', 'Кройдон', 'क्रॉयडन', 'ครอยดอน', 'كرويدون'),
  summer_hill: st('서머 힐', 'Summer Hill', 'サマー・ヒル', '萨默山', '薩默山', 'Саммер-Хилл', 'समर हिल', 'ซัมเมอร์ฮิลล์', 'سمر هيل'),
  petersham: st('피터셤', 'Petersham', 'ピーターシャム', '彼得舍姆', '彼得舍姆', 'Питершем', 'पीटरशम', 'ปีเตอร์แชม', 'بيترشام'),
  stanmore: st('스탠모어', 'Stanmore', 'スタンモア', '斯坦莫尔', '斯坦莫爾', 'Стэнмор', 'स्टैनमोर', 'สแตนมอร์', 'ستانمور'),
  macdonaldtown: st('맥도널드타운', 'Macdonaldtown', 'マクドナルドタウン', '麦克唐纳镇', '麥克唐納鎮', 'Макдональдтаун', 'मैकडोनाल्डटाउन', 'แมกดอนัลด์ทาวน์', 'ماكدونالدتاون'),
  // Dots — L1
  capitol_square: st('캐피톨 스퀘어', 'Capitol Square', 'キャピトル・スクエア', '卡比托尔广场', '卡比托爾廣場', 'Капитол-Сквер', 'कैपिटल स्क्वेयर', 'แคปิตอลสแควร์', 'كابيتول سكوير'),
  exhibition_centre: st('엑시비션 센터', 'Exhibition Centre', 'エキシビション・センター', '展览中心', '展覽中心', 'Выставочный центр', 'प्रदर्शनी केंद्र', 'เอกซิบิชันเซ็นเตอร์', 'مركز المعارض'),
  convention: st('컨벤션', 'Convention', 'コンベンション', '会议中心', '會議中心', 'Конвеншн', 'कन्वेंशन', 'คอนเวนชัน', 'كونفنشن'),
  pyrmont_bay: st('피어몬트 베이', 'Pyrmont Bay', 'ピアモント・ベイ', '皮尔蒙特湾', '皮爾蒙特灣', 'Пирмонт-Бей', 'पिरमोंट बे', 'เพียร์มอนต์เบย์', 'بيرمونت باي'),
  john_street: st('존 스트리트 스퀘어', 'John Street Square', 'ジョン・ストリート・スクエア', '约翰街广场', '約翰街廣場', 'Джон-Стрит-Сквер', 'जॉन स्ट्रीट स्क्वेयर', 'จอห์นสตรีตสแควร์', 'ساحة جون ستريت'),
  bank_street: st('뱅크 스트리트', 'Bank Street', 'バンク・ストリート', '银行街', '銀行街', 'Бэнк-Стрит', 'बैंक स्ट्रीट', 'แบงก์สตรีต', 'بانك ستريت'),
  wentworth_park: st('웬트워스 파크', 'Wentworth Park', 'ウェントワース・パーク', '温特沃斯公园', '溫特沃斯公園', 'Уэнтуорт-Парк', 'वेंटवर्थ पार्क', 'เวนต์เวิร์ทพาร์ก', 'وينتوورث بارك'),
  jubilee_park: st('주빌리 파크', 'Jubilee Park', 'ジュビリー・パーク', '银禧公园', '銀禧公園', 'Джубили-Парк', 'जुबली पार्क', 'จูบิลีพาร์ก', 'جوبيلي بارك'),
  lilyfield: st('릴리필드', 'Lilyfield', 'リリーフィールド', '莉莉菲尔德', '莉莉菲爾德', 'Лилифилд', 'लिलीफ़ील्ड', 'ลิลลีฟิลด์', 'ليليفيلد'),
  hawthorne: st('호손', 'Hawthorne', 'ホーソーン', '霍索恩', '霍索恩', 'Хоторн', 'हॉथोर्न', 'ฮอว์ธอร์น', 'هوثورن'),
  taverners_hill: st('태버너스 힐', 'Taverners Hill', 'タバナーズ・ヒル', '塔弗纳斯山', '塔弗納斯山', 'Тавернерс-Хилл', 'टैवर्नर्स हिल', 'แทเวิร์นเนอร์สฮิลล์', 'تافرنرز هيل'),
  lewisham_west: st('루이셤 웨스트', 'Lewisham West', 'ルイシャム・ウェスト', '西刘易舍姆', '西劉易舍姆', 'Льюишем-Уэст', 'लुईशम वेस्ट', 'ลูอิสแชมเวสต์', 'لويشام ويست'),
  waratah_mills: st('와라타 밀스', 'Waratah Mills', 'ワラタ・ミルズ', '瓦拉塔磨坊', '瓦拉塔磨坊', 'Варата-Миллс', 'वराटा मिल्स', 'วาราทามิลส์', 'واراتا ميلز'),
  dulwich_grove: st('덜위치 그로브', 'Dulwich Grove', 'ダリッジ・グローブ', '达利奇林', '達利奇林', 'Даллидж-Гроув', 'डलविच ग्रोव', 'ดัลลิชโกรฟ', 'دالويتش غروف'),
  // Dots — T1
  artarmon: st('아타몬', 'Artarmon', 'アターモン', '阿塔蒙', '阿塔蒙', 'Артармон', 'आर्टारमन', 'อาร์ทาร์มอน', 'أرتارمون'),
  wollstonecraft: st('울스턴크래프트', 'Wollstonecraft', 'ウルストンクラフト', '沃斯通克拉夫特', '沃斯通克拉夫特', 'Уолстонкрафт', 'वोल्स्टनक्राफ़्ट', 'วอลสโตนคราฟต์', 'وولستونكرافت'),
  waverton: st('웨이버턴', 'Waverton', 'ウェーバートン', '韦弗顿', '韋弗頓', 'Уэвертон', 'वेवर्टन', 'เวเวอร์ตัน', 'ويفرتون'),
  // Dots — F3
  drummoyne: st('드러모인', 'Drummoyne', 'ドラモイン', '德拉莫因', '德拉莫因', 'Драммойн', 'ड्रमॉइन', 'ดรัมมอยน์', 'دروموين'),
  chiswick: st('치즈윅', 'Chiswick', 'チズウィック', '奇斯威克', '奇斯威克', 'Чизик', 'चिज़िक', 'ชิสวิก', 'تشيزيك'),
  cabarita: st('카버리타', 'Cabarita', 'カバリタ', '卡巴丽塔', '卡巴麗塔', 'Кабарита', 'कबारिता', 'คาบาริตา', 'كاباريتا'),
};

/** Non-breaking space, as `formatCurrency` writes it between number, scale word and symbol */
const NB = ' ';

/** Two decimals, as `formatCurrency` rounds a scaled amount */
const r2 = (n: number): number => Number(n.toFixed(2));

/**
 * Card amount (core units, 1 unit = AUD 90,000) as each locale's currency formatter writes it, in
 * the order en, ja, zh-CN, zh-TW, ru, de, hi, es, th, fr, ar.
 */
const money = (units: number): string[] => {
  const v = units * 90_000;
  const mil = v >= 1_000_000;
  const m = (tag: string) => r2(v / 1_000_000).toLocaleString(tag);
  const full = (tag: string) => Math.round(v).toLocaleString(tag);
  const eastAsian = (man: string, eok: string) =>
    v >= 100_000_000
      ? `A$${r2(v / 100_000_000).toLocaleString('en-US')}${eok}`
      : `A$${Math.round(v / 10_000).toLocaleString('en-US')}${man}`;
  const hi =
    v >= 10_000_000
      ? `A$${r2(v / 10_000_000).toLocaleString('en-IN')} करोड़`
      : `A$${r2(v / 100_000).toLocaleString('en-IN')} लाख`;
  return [
    mil ? `A$${m('en-US')}M` : `A$${Math.round(v / 1_000).toLocaleString('en-US')}K`,
    eastAsian('万', '億'),
    eastAsian('万', '亿'),
    eastAsian('萬', '億'),
    mil ? `${m('ru-RU')}${NB}млн${NB}A$` : `${Math.round(v / 1_000).toLocaleString('ru-RU')}${NB}тыс.${NB}A$`,
    mil ? `${m('de-DE')}${NB}Mio.${NB}A$` : `${full('de-DE')}${NB}A$`,
    hi,
    mil ? `${m('es-ES')}${NB}M${NB}A$` : `${full('es-ES')}${NB}A$`,
    mil ? `A$${m('th-TH')} ล้าน` : `A$${full('th-TH')}`,
    mil ? `${m('fr-FR')}${NB}M${NB}A$` : `${full('fr-FR')}${NB}A$`,
    mil ? `${m('en-US')} مليون A$` : `${full('en-US')} A$`,
  ];
};

/** French "jusqu'à …" target, with the article a French place name needs */
const FR_GOTO: Record<string, string> = {
  milsons_point: 'à Milsons Point',
  newtown: 'à Newtown',
  central: 'à la gare Central',
  cockatoo_island: 'à Cockatoo Island',
};

/** Russian "Перейдите …" target in the accusative */
const RU_GOTO: Record<string, string> = {
  milsons_point: 'на Милсонс-Пойнт',
  newtown: 'в Ньютаун',
  central: 'на вокзал Сентрал',
  cockatoo_island: 'на остров Какаду',
};

/** Chinese "前往…站", without doubling a name that already ends in 站 (中央站) */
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
  /** Advance to a station, named as that locale names it in `SYDNEY_STATION_I18N` */
  goto: (stationId: string): L12 => {
    const n = LOCALES.map((loc) => SYDNEY_STATION_I18N[stationId][loc]?.name ?? '');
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

export const SYDNEY_CARD_I18N: Record<string, LocalizedText<{ title: string; text: string }>> = {
  'syd-news-1': card(
    ['새해 전야 불꽃놀이 밤샘 운행', "New Year's Eve Fireworks All-Night Service", '大晦日の花火で終夜運転', '跨年烟花通宵运营', '跨年煙火通宵營運', 'Ночное движение в новогодний фейерверк', 'Nachtbetrieb zum Silvesterfeuerwerk', 'नववर्ष की आतिशबाज़ी पर रातभर सेवा', 'Servicio toda la noche por los fuegos de Nochevieja', 'เดินรถตลอดคืนช่วงพลุวันส่งท้ายปี', 'Service toute la nuit pour les feux du Nouvel An', 'تشغيل طوال الليل لألعاب رأس السنة النارية'],
    T.settle()
  ),
  'syd-news-2': card(
    ['하버 빛 축제 개막', 'Harbour Light Festival Opens', 'ハーバー光の祭典が開幕', '海港灯光节开幕', '海港燈光節開幕', 'Открытие фестиваля света в гавани', 'Lichterfestival am Hafen eröffnet', 'बंदरगाह प्रकाश उत्सव शुरू', 'Arranca el festival de luces del puerto', 'เทศกาลแสงสีริมอ่าวเปิดฉาก', 'Ouverture du festival des lumières du port', 'افتتاح مهرجان أضواء الميناء'],
    T.goto('milsons_point')
  ),
  'syd-news-3': card(
    ['뉴타운 거리 축제', 'Newtown Street Festival', 'ニュータウン・ストリート祭', '纽敦街头节', '紐敦街頭節', 'Уличный фестиваль в Ньютауне', 'Straßenfest in Newtown', 'न्यूटाउन स्ट्रीट उत्सव', 'Fiesta callejera de Newtown', 'เทศกาลถนนนิวทาวน์', 'Fête de rue de Newtown', 'مهرجان شوارع نيوتاون'],
    T.goto('newtown')
  ),
  'syd-news-4': card(
    ['남풍 돌풍 경보로 버스 운행 중단', 'Southerly Buster Halts Buses', '南風の突風警報でバス運休', '南风暴警报致公交停运', '南風暴警報致公車停駛', 'Южный шквал остановил автобусы', 'Südsturm legt Busse lahm', 'दक्षिणी तूफ़ान से बसें ठप', 'El viento del sur detiene los autobuses', 'พายุลมใต้ทำให้รถเมล์หยุดวิ่ง', "Coup de vent du sud : bus à l'arrêt", 'عاصفة جنوبية توقف الحافلات'],
    T.hub()
  ),
  'syd-news-5': card(
    ['여름 폭우로 쿡스 강 범람', 'Summer Storm Floods the Cooks River', '夏の豪雨でクックス川が氾濫', '夏季暴雨致库克斯河泛滥', '夏季暴雨致庫克斯河氾濫', 'Летний ливень: разлив реки Кукс', 'Sommergewitter: Cooks River tritt über die Ufer', 'गर्मी के तूफ़ान से कुक्स नदी में बाढ़', 'Tormenta de verano: crecida del río Cooks', 'พายุฤดูร้อนทำแม่น้ำคุกส์ล้น', "Orage d'été : crue de la Cooks River", 'عاصفة صيفية تُغرق نهر كوكس'],
    T.hub()
  ),
  'syd-news-6': card(
    ['하버 크루즈 시즌 개막', 'Harbour Cruise Season Opens', 'ハーバークルーズのシーズン開幕', '海港游船季开幕', '海港遊船季開幕', 'Открытие сезона прогулок по гавани', 'Hafenrundfahrt-Saison eröffnet', 'हार्बर क्रूज़ सीज़न शुरू', 'Empieza la temporada de cruceros por el puerto', 'เปิดฤดูล่องเรือในอ่าว', 'Ouverture de la saison des croisières du port', 'افتتاح موسم الرحلات البحرية في الميناء'],
    T.landmark()
  ),
  'syd-news-7': card(
    ['여름 축제 광고 계약', 'Summer Festival Ad Deal', '夏祭りの広告契約', '夏日节庆广告合约', '夏日節慶廣告合約', 'Рекламный контракт летнего фестиваля', 'Werbevertrag zum Sommerfestival', 'ग्रीष्म उत्सव विज्ञापन सौदा', 'Contrato publicitario del festival de verano', 'สัญญาโฆษณาเทศกาลฤดูร้อน', "Contrat publicitaire du festival d'été", 'عقد إعلانات مهرجان الصيف'],
    T.collect(50)
  ),
  'syd-news-8': card(
    ['승강장 틈새 안전 캠페인 표창', 'Mind-the-Gap Safety Campaign Award', 'ホームの隙間安全キャンペーン表彰', '站台间隙安全宣传表彰', '月台間隙安全宣導表揚', 'Награда за кампанию «Осторожно, зазор»', 'Auszeichnung für die Kampagne „Vorsicht, Spalt“', 'प्लेटफ़ॉर्म गैप सुरक्षा अभियान पुरस्कार', 'Premio a la campaña de seguridad del hueco del andén', 'รางวัลรณรงค์ระวังช่องว่างชานชาลา', "Prix de la campagne « Attention à l'intervalle »", 'جائزة حملة سلامة فجوة الرصيف'],
    T.freeCard()
  ),
  'syd-news-9': card(
    ['도심 달리기 대회 도로 통제로 우회', 'City Fun Run Road Closures Force a Detour', '市民マラソンの交通規制で迂回', '城市长跑封路绕行', '城市長跑封路繞行', 'Объезд из-за городского забега', 'Umleitung wegen Stadtlauf', 'सिटी दौड़ के लिए सड़कें बंद, चक्कर', 'Desvío por la carrera popular', 'เลี่ยงเส้นทางเพราะปิดถนนจัดงานวิ่ง', 'Déviation pour la course populaire', 'تحويل المسار بسبب سباق المدينة'],
    T.back3()
  ),
  'syd-news-10': card(
    ['산불 연기로 신호 장애', 'Bushfire Smoke Knocks Out Signals', '山火事の煙で信号障害', '山火烟雾导致信号故障', '山火煙霧導致號誌故障', 'Дым лесных пожаров вывел из строя сигналы', 'Buschfeuerrauch legt Signale lahm', 'बुशफ़ायर के धुएँ से सिग्नल ठप', 'El humo de los incendios avería las señales', 'ควันไฟป่าทำให้สัญญาณขัดข้อง', 'La fumée des feux de brousse coupe la signalisation', 'دخان حرائق الغابات يعطّل الإشارات'],
    T.jail()
  ),
  'syd-news-11': card(
    ['폭염으로 휜 선로 정비', 'Heatwave Track Buckling Repairs', '猛暑でゆがんだ線路の補修', '热浪致轨道变形维修', '熱浪致軌道變形維修', 'Ремонт путей, искривлённых жарой', 'Reparatur hitzeverformter Gleise', 'लू से मुड़ी पटरियों की मरम्मत', 'Reparación de vías deformadas por el calor', 'ซ่อมรางที่บิดงอจากคลื่นความร้อน', 'Réparation des rails déformés par la canicule', 'إصلاح السكك الملتوية بسبب موجة الحر'],
    T.repairs(25, 100)
  ),
  'syd-news-12': card(
    ['멜버른행 야간 열차 증편', 'More Overnight Trains to Melbourne', 'メルボルン行き夜行列車の増便', '开往墨尔本的夜车加开班次', '開往墨爾本的夜車加開班次', 'Больше ночных поездов до Мельбурна', 'Mehr Nachtzüge nach Melbourne', 'मेलबर्न के लिए अधिक रात्रि ट्रेनें', 'Más trenes nocturnos a Melbourne', 'เพิ่มเที่ยวรถไฟกลางคืนไปเมลเบิร์น', 'Plus de trains de nuit vers Melbourne', 'زيادة القطارات الليلية إلى ملبورن'],
    T.goto('central')
  ),
  'syd-news-13': card(
    ['코카투 섬 비엔날레 개막', 'Biennale Opens on Cockatoo Island', 'コカトゥー島でビエンナーレ開幕', '鹦鹉岛双年展开幕', '鸚鵡島雙年展開幕', 'На острове Какаду открылась биеннале', 'Biennale auf Cockatoo Island eröffnet', 'कॉकटू द्वीप पर बिएनाले शुरू', 'La bienal abre en Cockatoo Island', 'เปิดงานเบียนนาเลบนเกาะค็อกคาทู', 'Ouverture de la biennale sur Cockatoo Island', 'افتتاح البينالي في جزيرة كوكاتو'],
    T.goto('cockatoo_island')
  ),
  'syd-news-14': card(
    ['서부 신공항 연계 교통 기금', 'Western Airport Link Transport Fund', '西部新空港アクセス交通基金', '西部新机场接驳交通基金', '西部新機場接駁交通基金', 'Транспортный фонд связи с новым западным аэропортом', 'Verkehrsfonds für die Anbindung des Westflughafens', 'पश्चिमी हवाई अड्डा संपर्क परिवहन कोष', 'Fondo de transporte para el nuevo aeropuerto del oeste', 'กองทุนขนส่งเชื่อมสนามบินแห่งใหม่ฝั่งตะวันตก', "Fonds de transport pour la desserte de l'aéroport de l'Ouest", 'صندوق نقل لربط مطار الغرب الجديد'],
    T.collect(150)
  ),
  'syd-news-15': card(
    ['아시아태평양 도시교통 협의회 의장 선출', 'Elected Chair of the Asia-Pacific Urban Transit Council', 'アジア太平洋都市交通協議会の議長に選出', '当选亚太城市交通理事会主席', '當選亞太城市交通理事會主席', 'Избрание председателем Азиатско-Тихоокеанского совета городского транспорта', 'Vorsitz im Asien-Pazifik-Rat für Stadtverkehr', 'एशिया-प्रशांत शहरी परिवहन परिषद के अध्यक्ष चुने गए', 'Elegido presidente del Consejo de Transporte Urbano de Asia-Pacífico', 'ได้รับเลือกเป็นประธานสภาขนส่งเมืองเอเชียแปซิฟิก', "Élu à la présidence du Conseil des transports urbains d'Asie-Pacifique", 'انتخاب رئيسًا لمجلس النقل الحضري لآسيا والمحيط الهادئ'],
    T.payEach(50)
  ),
  'syd-news-16': card(
    ['무임승차 과태료', 'Fare Evasion Fine', '不正乗車の過料', '逃票罚款', '逃票罰款', 'Штраф за безбилетный проезд', 'Bußgeld fürs Schwarzfahren', 'बिना टिकट यात्रा जुर्माना', 'Multa por viajar sin billete', 'ค่าปรับขึ้นรถไม่จ่ายค่าโดยสาร', 'Amende pour fraude', 'غرامة التهرب من الأجرة'],
    T.pay(15)
  ),
  'syd-notice-1': card(
    ['통합 교통카드 정산', 'Integrated Smartcard Settlement', '交通系ICカードの統合精算', '交通卡统一结算', '交通卡統一結算', 'Расчёт по единой транспортной карте', 'Abrechnung der Verbund-Chipkarte', 'एकीकृत स्मार्टकार्ड निपटान', 'Liquidación de la tarjeta integrada', 'การชำระบัญชีบัตรโดยสารร่วม', 'Règlement de la carte intégrée', 'تسوية البطاقة الذكية الموحدة'],
    T.settle()
  ),
  'syd-notice-2': card(
    ['교통카드 운임 환급', 'Smartcard Fare Refund', 'ICカード運賃の払い戻し', '交通卡票款退还', '交通卡票款退還', 'Возврат платы по транспортной карте', 'Fahrgelderstattung der Chipkarte', 'स्मार्टकार्ड किराया वापसी', 'Reembolso de tarifas de la tarjeta', 'คืนค่าโดยสารบัตรโดยสาร', 'Remboursement des titres de la carte', 'استرداد أجرة البطاقة الذكية'],
    T.collect(200)
  ),
  'syd-notice-3': card(
    ['전 노선 정밀 안전 점검', 'Network-Wide Safety Inspection', '全線の精密安全点検', '全线精密安全检查', '全線精密安全檢查', 'Полная проверка безопасности сети', 'Sicherheitsprüfung im gesamten Netz', 'पूरे नेटवर्क की सुरक्षा जाँच', 'Inspección de seguridad en toda la red', 'ตรวจความปลอดภัยทั่วทั้งโครงข่าย', 'Inspection de sécurité de tout le réseau', 'فحص سلامة شامل للشبكة'],
    T.pay(50)
  ),
  'syd-notice-4': card(
    ['역사 상업 임대권 매각', 'Station Retail Lease Sale', '駅ナカ店舗の賃貸権売却', '车站商铺租赁权出售', '車站商鋪租賃權出售', 'Продажа аренды торговых площадей станций', 'Verkauf von Ladenflächen in Stationen', 'स्टेशन दुकान पट्टा बिक्री', 'Venta de locales comerciales en estaciones', 'ขายสิทธิ์เช่าพื้นที่ค้าปลีกในสถานี', 'Vente des baux commerciaux en gare', 'بيع حقوق تأجير المحلات في المحطات'],
    T.collect(50)
  ),
  'syd-notice-5': card(
    ['무사고 안전 표창', 'Zero-Accident Safety Award', '無事故安全表彰', '零事故安全表彰', '零事故安全表揚', 'Награда за безаварийную работу', 'Auszeichnung für unfallfreien Betrieb', 'शून्य दुर्घटना सुरक्षा पुरस्कार', 'Premio de seguridad sin accidentes', 'รางวัลความปลอดภัยไร้อุบัติเหตุ', 'Prix de sécurité zéro accident', 'جائزة السلامة دون حوادث'],
    T.freeCard()
  ),
  'syd-notice-6': card(
    ['특별 안전 감사', 'Special Safety Audit', '特別安全監査', '特别安全审计', '特別安全稽核', 'Внеплановый аудит безопасности', 'Sonderprüfung der Sicherheit', 'विशेष सुरक्षा ऑडिट', 'Auditoría de seguridad especial', 'การตรวจสอบความปลอดภัยพิเศษ', 'Audit de sécurité exceptionnel', 'تدقيق سلامة خاص'],
    T.jail()
  ),
  'syd-notice-7': card(
    ['크루즈선 관광 수익 배분', 'Cruise Ship Tourism Revenue Share', 'クルーズ船観光収益の分配', '邮轮旅游收益分成', '郵輪觀光收益分成', 'Доля доходов от круизного туризма', 'Anteil an Kreuzfahrteinnahmen', 'क्रूज़ पर्यटन राजस्व हिस्सा', 'Reparto de ingresos del turismo de cruceros', 'ส่วนแบ่งรายได้ท่องเที่ยวเรือสำราญ', 'Part des recettes du tourisme de croisière', 'حصة من إيرادات سياحة الرحلات البحرية'],
    T.collect(100)
  ),
  'syd-notice-8': card(
    ['차량기지 태양광 전력 절감', 'Depot Solar Power Savings', '車両基地の太陽光発電で節電', '车辆段太阳能节电', '車輛基地太陽能節電', 'Экономия от солнечных панелей депо', 'Einsparung durch Solarstrom im Depot', 'डिपो सौर ऊर्जा बचत', 'Ahorro solar en las cocheras', 'ประหยัดไฟจากโซลาร์เซลล์ในศูนย์ซ่อม', "Économies d'énergie solaire au dépôt", 'توفير الطاقة الشمسية في المستودع'],
    T.collect(20)
  ),
  'syd-notice-9': card(
    ['1855년 9월 26일 첫 철도 개통 기념일', 'First Railway Anniversary, 26 September 1855', '1855年9月26日 初の鉄道開業記念日', '1855年9月26日首条铁路通车纪念日', '1855年9月26日首條鐵路通車紀念日', 'Годовщина первой железной дороги, 26 сентября 1855 года', 'Jahrestag der ersten Eisenbahn am 26. September 1855', '26 सितंबर 1855 पहली रेलवे वर्षगांठ', 'Aniversario del primer ferrocarril, 26 de septiembre de 1855', 'วันครบรอบรถไฟสายแรก 26 กันยายน 1855', 'Anniversaire du premier chemin de fer, 26 septembre 1855', 'ذكرى أول سكة حديد في 26 سبتمبر 1855'],
    T.collectEach(10)
  ),
  'syd-notice-10': card(
    ['철도 보험 만기 수령', 'Rail Insurance Maturity', '鉄道保険の満期受取', '铁路保险到期领取', '鐵路保險到期領取', 'Выплата по страховке железной дороги', 'Fällige Bahnversicherung', 'रेल बीमा परिपक्वता', 'Vencimiento del seguro ferroviario', 'รับเงินประกันรถไฟครบกำหนด', "Échéance de l'assurance ferroviaire", 'استحقاق تأمين السكك الحديدية'],
    T.collect(100)
  ),
  'syd-notice-11': card(
    ['사암 역사 외관 복원 분담금', 'Sandstone Station Restoration Levy', '砂岩駅舎の外観修復分担金', '砂岩站房外立面修复分摊', '砂岩站房外立面修復分攤', 'Взнос на реставрацию песчаниковых вокзалов', 'Umlage für die Sanierung der Sandsteinbahnhöfe', 'बलुआ पत्थर स्टेशन जीर्णोद्धार शुल्क', 'Aportación para restaurar las estaciones de arenisca', 'ค่าบูรณะอาคารสถานีหินทราย', 'Contribution à la restauration des gares en grès', 'مساهمة ترميم المحطات الحجرية الرملية'],
    T.pay(100)
  ),
  'syd-notice-12': card(
    ['무인 운전 시스템 교육', 'Driverless System Training', '無人運転システムの研修', '无人驾驶系统培训', '無人駕駛系統培訓', 'Обучение системе беспилотного движения', 'Schulung für den fahrerlosen Betrieb', 'ड्राइवरलेस प्रणाली प्रशिक्षण', 'Formación en el sistema sin conductor', 'อบรมระบบเดินรถไร้คนขับ', 'Formation au système sans conducteur', 'تدريب على نظام القيادة الآلية'],
    T.pay(50)
  ),
  'syd-notice-13': card(
    ['심야 운행 자문료', 'Night Service Consulting Fee', '深夜運行のコンサルティング料', '深夜运营咨询费', '深夜營運諮詢費', 'Гонорар за консультации по ночному движению', 'Beratungshonorar für den Nachtverkehr', 'रात्रि सेवा परामर्श शुल्क', 'Honorarios de asesoría del servicio nocturno', 'ค่าที่ปรึกษาการเดินรถกลางคืน', 'Honoraires de conseil pour le service de nuit', 'أتعاب استشارية للخدمة الليلية'],
    T.collect(25)
  ),
  'syd-notice-14': card(
    ['하버브리지 선로 도장 정비', 'Harbour Bridge Repainting Works', 'ハーバーブリッジの塗装補修', '海港大桥轨道涂装维修', '海港大橋軌道塗裝維修', 'Перекраска моста Харбор-Бридж', 'Neuanstrich der Harbour Bridge', 'हार्बर ब्रिज पुनः रंगाई कार्य', 'Repintado del Harbour Bridge', 'งานทาสีสะพานฮาร์เบอร์ใหม่', 'Remise en peinture du Harbour Bridge', 'إعادة طلاء جسر الميناء'],
    T.repairs(40, 115)
  ),
  'syd-notice-15': card(
    ['역사 디자인상 2위', 'Second Prize, Station Design Award', '駅舎デザイン賞2位', '车站设计奖第二名', '車站設計獎第二名', 'Второе место в конкурсе дизайна станций', 'Zweiter Platz beim Stationsdesignpreis', 'स्टेशन डिज़ाइन पुरस्कार में दूसरा स्थान', 'Segundo premio de diseño de estaciones', 'รางวัลรองชนะเลิศออกแบบสถานี', 'Deuxième prix du design de gare', 'المركز الثاني في جائزة تصميم المحطات'],
    T.collect(10)
  ),
  'syd-notice-16': card(
    ['교통 기금 반환', 'Transport Fund Refund', '交通基金の返還', '交通基金返还', '交通基金返還', 'Возврат из транспортного фонда', 'Rückzahlung aus dem Verkehrsfonds', 'परिवहन कोष वापसी', 'Devolución del fondo de transporte', 'คืนเงินกองทุนขนส่ง', 'Remboursement du fonds de transport', 'استرداد من صندوق النقل'],
    T.collect(100)
  ),
};

// ---- Portuguese (pt) ------------------------------------------------------------------------
const PT_LINES: Record<string, string> = {
  RING: 'Anel de Sydney (M1 · T9 · T3 · T6)',
  T2: 'T2 Inner West',
  L1: 'VLT L1',
  T1: 'T1 North Shore',
  F3: 'Barca F3 do Rio Parramatta',
};

const PT_SEGMENTS: Record<string, string> = {
  m1: 'Metrô M1',
  t9: 'T9 Northern',
  t3: 'T3 Liverpool',
  t6: 'T6 Bankstown',
};

const PT_ZONES: Record<string, string> = {
  A: 'Lidcombe',
  B: 'Canterbury-Bankstown',
  C: 'Rio Cooks',
  D: 'Concord',
  E: 'Ryde',
  F: 'Macquarie Park',
  G: 'Inner West',
  H: 'South Sydney',
  I: 'Leichhardt',
  J: 'Rio Parramatta',
  K: 'North Sydney',
  L: 'Centro',
  M: 'Pyrmont e Glebe',
};

const PT_WATER: Record<string, string> = {
  port_jackson: 'Port Jackson (Baía de Sydney)',
  middle_harbour: 'Middle Harbour',
};

/** As signed (English), with Portuguese for the descriptive names */
const PT_STATIONS: Record<string, string | readonly [string, string]> = {
  bankstown: 'Bankstown',
  punchbowl: 'Punchbowl',
  lakemba: 'Lakemba',
  campsie: 'Campsie',
  canterbury: 'Canterbury',
  dulwich_hill: 'Dulwich Hill',
  marrickville: 'Marrickville',
  sydenham: 'Sydenham',
  waterloo: 'Waterloo',
  gadigal: 'Gadigal',
  martin_place: 'Martin Place',
  victoria_cross: 'Victoria Cross',
  crows_nest: 'Crows Nest',
  chatswood: 'Chatswood',
  north_ryde: 'North Ryde',
  macquarie_uni: 'Universidade Macquarie',
  epping: 'Epping',
  eastwood: 'Eastwood',
  west_ryde: 'West Ryde',
  meadowbank: 'Meadowbank',
  rhodes: 'Rhodes',
  north_strathfield: 'North Strathfield',
  strathfield: 'Strathfield',
  flemington: 'Flemington',
  lidcombe: 'Lidcombe',
  regents_park: 'Regents Park',
  yagoona: 'Yagoona',
  burwood: 'Burwood',
  ashfield: 'Ashfield',
  lewisham: 'Lewisham',
  newtown: 'Newtown',
  redfern: 'Redfern',
  paddys_markets: "Paddy's Markets",
  the_star: 'The Star',
  glebe: 'Glebe',
  rozelle_bay: 'Rozelle Bay',
  leichhardt_north: 'Leichhardt North',
  marion: 'Marion',
  arlington: 'Arlington',
  st_leonards: 'St Leonards',
  north_sydney: 'North Sydney',
  milsons_point: 'Milsons Point',
  cockatoo_island: 'Ilha Cockatoo',
  huntleys_point: 'Huntleys Point',
  abbotsford: 'Abbotsford',
  kissing_point: 'Kissing Point',
  wiley_park: 'Wiley Park',
  belmore: 'Belmore',
  hurlstone_park: 'Hurlstone Park',
  macquarie_park: 'Macquarie Park',
  denistone: 'Denistone',
  concord_west: 'Concord West',
  homebush: 'Homebush',
  berala: 'Berala',
  birrong: 'Birrong',
  croydon: 'Croydon',
  summer_hill: 'Summer Hill',
  petersham: 'Petersham',
  stanmore: 'Stanmore',
  macdonaldtown: 'Macdonaldtown',
  capitol_square: 'Capitol Square',
  exhibition_centre: 'Centro de Exposições',
  convention: 'Convention',
  pyrmont_bay: 'Pyrmont Bay',
  john_street: 'John Street Square',
  bank_street: 'Bank Street',
  wentworth_park: 'Wentworth Park',
  jubilee_park: 'Jubilee Park',
  lilyfield: 'Lilyfield',
  hawthorne: 'Hawthorne',
  taverners_hill: 'Taverners Hill',
  lewisham_west: 'Lewisham West',
  waratah_mills: 'Waratah Mills',
  dulwich_grove: 'Dulwich Grove',
  artarmon: 'Artarmon',
  wollstonecraft: 'Wollstonecraft',
  waverton: 'Waverton',
  drummoyne: 'Drummoyne',
  chiswick: 'Chiswick',
  cabarita: 'Cabarita',
  central: ['Central', 'Estação Central'],
  barangaroo: ['Barangaroo', 'Barangaroo · Wynyard'],
};

const PT_CARDS: Record<string, readonly [string, string]> = {
  'syd-news-1': ['Serviço a noite toda nos fogos do Réveillon', 'Receba imediatamente um repasse tarifário extra.'],
  'syd-news-2': ['Abre o festival de luzes da baía', 'Avance até Milsons Point. Se houver operadora, pague a taxa de uso.'],
  'syd-news-3': ['Festival de rua de Newtown', 'Avance até Newtown. Se houver operadora, pague a taxa de uso.'],
  'syd-news-4': ['Ventania Southerly Buster paralisa os ônibus', 'Avance até o polo de integração mais próximo. Se houver operadora, pague o dobro da taxa de uso.'],
  'syd-news-5': ['Temporal de verão faz o Rio Cooks transbordar', 'Avance até o polo de integração mais próximo. Se houver operadora, pague o dobro da taxa de uso.'],
  'syd-news-6': ['Começa a temporada de cruzeiros na baía', 'Avance até o ponto turístico mais próximo. Se houver operadora, pague a soma dos dados × 10.'],
  'syd-news-7': ['Contrato publicitário do festival de verão', 'Receba A$ 4,5 mi.'],
  'syd-news-8': ['Prêmio da campanha de segurança no vão da plataforma', 'Passe de retomada. Guarde-o para sair de uma suspensão de serviço.'],
  'syd-news-9': ['Bloqueios da corrida de rua da cidade forçam um desvio', 'Volte 3 estações pelo trajeto percorrido.'],
  'syd-news-10': ['Fumaça de incêndio florestal derruba a sinalização', 'Serviço suspenso.'],
  'syd-news-11': ['Reparo dos trilhos deformados pela onda de calor', 'Pague A$ 2,25 mi por nível de instalação e A$ 9 mi por complexo.'],
  'syd-news-12': ['Mais trens noturnos para Melbourne', 'Avance até a Central. Se houver operadora, pague a taxa de uso.'],
  'syd-news-13': ['Bienal abre na Ilha Cockatoo', 'Avance até a Ilha Cockatoo. Se houver operadora, pague a taxa de uso.'],
  'syd-news-14': ['Fundo de transporte para o acesso ao novo aeroporto do oeste', 'Receba A$ 13,5 mi.'],
  'syd-news-15': ['Eleito presidente do Conselho de Transporte Urbano da Ásia-Pacífico', 'Pague A$ 4,5 mi a cada outra operadora.'],
  'syd-news-16': ['Multa por evasão de tarifa', 'Pague A$ 1,35 mi.'],
  'syd-notice-1': ['Repasse do cartão de transporte integrado', 'Receba imediatamente um repasse tarifário extra.'],
  'syd-notice-2': ['Reembolso de tarifas no cartão de transporte', 'Receba A$ 18 mi.'],
  'syd-notice-3': ['Inspeção de segurança em toda a rede', 'Pague A$ 4,5 mi.'],
  'syd-notice-4': ['Venda de concessões comerciais nas estações', 'Receba A$ 4,5 mi.'],
  'syd-notice-5': ['Prêmio de segurança sem acidentes', 'Passe de retomada. Guarde-o para sair de uma suspensão de serviço.'],
  'syd-notice-6': ['Auditoria especial de segurança', 'Serviço suspenso.'],
  'syd-notice-7': ['Participação na receita do turismo de cruzeiros', 'Receba A$ 9 mi.'],
  'syd-notice-8': ['Economia com energia solar no pátio de manutenção', 'Receba A$ 1,8 mi.'],
  'syd-notice-9': ['Aniversário da primeira ferrovia, 26 de setembro de 1855', 'Receba A$ 900.000 de cada outra operadora.'],
  'syd-notice-10': ['Vencimento do seguro ferroviário', 'Receba A$ 9 mi.'],
  'syd-notice-11': ['Contribuição para a restauração das estações de arenito', 'Pague A$ 9 mi.'],
  'syd-notice-12': ['Treinamento do sistema de condução automática', 'Pague A$ 4,5 mi.'],
  'syd-notice-13': ['Honorários de consultoria do serviço noturno', 'Receba A$ 2,25 mi.'],
  'syd-notice-14': ['Obras de repintura da Ponte da Baía', 'Pague A$ 3,6 mi por nível de instalação e A$ 10,35 mi por complexo.'],
  'syd-notice-15': ['Segundo lugar no prêmio de design de estações', 'Receba A$ 900.000.'],
  'syd-notice-16': ['Reembolso do fundo de transporte', 'Receba A$ 9 mi.'],
};

addLocaleText(SYDNEY_LINE_I18N, 'pt', PT_LINES, 'sydney');
addLocaleText(SYDNEY_SEGMENT_I18N, 'pt', PT_SEGMENTS, 'sydney');
addLocaleText(SYDNEY_ZONE_I18N, 'pt', PT_ZONES, 'sydney');
addLocaleText(SYDNEY_WATER_I18N, 'pt', PT_WATER, 'sydney');
addLocaleStationNames(SYDNEY_STATION_I18N, 'pt', PT_STATIONS, 'sydney');
addLocaleCards(SYDNEY_CARD_I18N, 'pt', PT_CARDS, 'sydney');

// ---- Italian (it) ---------------------------------------------------------------------------
const IT_LINES: Record<string, string> = {
  RING: 'Anello di Sydney (M1 · T9 · T3 · T6)',
  T2: 'T2 Inner West',
  L1: 'Metrotranvia L1',
  T1: 'T1 North Shore',
  F3: 'Traghetto F3 del fiume Parramatta',
};

const IT_SEGMENTS: Record<string, string> = {
  m1: 'Metro M1',
  t9: 'T9 Northern',
  t3: 'T3 Liverpool',
  t6: 'T6 Bankstown',
};

const IT_ZONES: Record<string, string> = {
  A: 'Lidcombe',
  B: 'Canterbury-Bankstown',
  C: 'Fiume Cooks',
  D: 'Concord',
  E: 'Ryde',
  F: 'Macquarie Park',
  G: 'Inner West',
  H: 'South Sydney',
  I: 'Leichhardt',
  J: 'Fiume Parramatta',
  K: 'North Sydney',
  L: 'Centro',
  M: 'Pyrmont e Glebe',
};

const IT_WATER: Record<string, string> = {
  port_jackson: 'Port Jackson (porto di Sydney)',
  middle_harbour: 'Middle Harbour',
};

/** As signed (English), with Italian for the descriptive names */
const IT_STATIONS: Record<string, string | readonly [string, string]> = {
  bankstown: 'Bankstown',
  punchbowl: 'Punchbowl',
  lakemba: 'Lakemba',
  campsie: 'Campsie',
  canterbury: 'Canterbury',
  dulwich_hill: 'Dulwich Hill',
  marrickville: 'Marrickville',
  sydenham: 'Sydenham',
  waterloo: 'Waterloo',
  gadigal: 'Gadigal',
  martin_place: 'Martin Place',
  victoria_cross: 'Victoria Cross',
  crows_nest: 'Crows Nest',
  chatswood: 'Chatswood',
  north_ryde: 'North Ryde',
  macquarie_uni: 'Università Macquarie',
  epping: 'Epping',
  eastwood: 'Eastwood',
  west_ryde: 'West Ryde',
  meadowbank: 'Meadowbank',
  rhodes: 'Rhodes',
  north_strathfield: 'North Strathfield',
  strathfield: 'Strathfield',
  flemington: 'Flemington',
  lidcombe: 'Lidcombe',
  regents_park: 'Regents Park',
  yagoona: 'Yagoona',
  burwood: 'Burwood',
  ashfield: 'Ashfield',
  lewisham: 'Lewisham',
  newtown: 'Newtown',
  redfern: 'Redfern',
  paddys_markets: "Paddy's Markets",
  the_star: 'The Star',
  glebe: 'Glebe',
  rozelle_bay: 'Rozelle Bay',
  leichhardt_north: 'Leichhardt North',
  marion: 'Marion',
  arlington: 'Arlington',
  st_leonards: 'St Leonards',
  north_sydney: 'North Sydney',
  milsons_point: 'Milsons Point',
  cockatoo_island: 'Isola Cockatoo',
  huntleys_point: 'Huntleys Point',
  abbotsford: 'Abbotsford',
  kissing_point: 'Kissing Point',
  wiley_park: 'Wiley Park',
  belmore: 'Belmore',
  hurlstone_park: 'Hurlstone Park',
  macquarie_park: 'Macquarie Park',
  denistone: 'Denistone',
  concord_west: 'Concord West',
  homebush: 'Homebush',
  berala: 'Berala',
  birrong: 'Birrong',
  croydon: 'Croydon',
  summer_hill: 'Summer Hill',
  petersham: 'Petersham',
  stanmore: 'Stanmore',
  macdonaldtown: 'Macdonaldtown',
  capitol_square: 'Capitol Square',
  exhibition_centre: 'Centro espositivo',
  convention: 'Convention',
  pyrmont_bay: 'Pyrmont Bay',
  john_street: 'John Street Square',
  bank_street: 'Bank Street',
  wentworth_park: 'Wentworth Park',
  jubilee_park: 'Jubilee Park',
  lilyfield: 'Lilyfield',
  hawthorne: 'Hawthorne',
  taverners_hill: 'Taverners Hill',
  lewisham_west: 'Lewisham West',
  waratah_mills: 'Waratah Mills',
  dulwich_grove: 'Dulwich Grove',
  artarmon: 'Artarmon',
  wollstonecraft: 'Wollstonecraft',
  waverton: 'Waverton',
  drummoyne: 'Drummoyne',
  chiswick: 'Chiswick',
  cabarita: 'Cabarita',
  central: ['Central', 'Stazione Centrale'],
  barangaroo: ['Barangaroo', 'Barangaroo · Wynyard'],
};

const IT_CARDS: Record<string, readonly [string, string]> = {
  'syd-news-1': ['Servizio notturno per i fuochi di Capodanno', 'Ricevi subito un incasso tariffario extra.'],
  'syd-news-2': ['Si apre il festival delle luci del porto', "Vai a Milsons Point. Se ha un operatore, paga il canone d'uso."],
  'syd-news-3': ['Festa di strada a Newtown', "Vai a Newtown. Se ha un operatore, paga il canone d'uso."],
  'syd-news-4': ['Il vento Southerly Buster ferma gli autobus', "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso."],
  'syd-news-5': ['Un temporale estivo fa esondare il fiume Cooks', "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso."],
  'syd-news-6': ['Al via la stagione delle crociere nel porto', "Vai all'attrazione più vicina. Se ha un operatore, paga la somma dei dadi × 10."],
  'syd-news-7': ['Contratto pubblicitario del festival estivo', 'Ricevi 4,5 mln A$.'],
  'syd-news-8': ['Premio per la campagna sullo spazio tra treno e banchina', 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.'],
  'syd-news-9': ['Le strade chiuse per la corsa cittadina impongono una deviazione', 'Torna indietro di 3 stazioni lungo il percorso fatto.'],
  'syd-news-10': ['Il fumo degli incendi boschivi mette fuori uso i segnali', 'Servizio sospeso.'],
  'syd-news-11': ["Riparazione dei binari deformati dall'ondata di caldo", 'Paga 2,25 mln A$ per livello di impianto e 9 mln A$ per complesso.'],
  'syd-news-12': ['Più treni notturni per Melbourne', "Vai a Central. Se ha un operatore, paga il canone d'uso."],
  'syd-news-13': ["La Biennale apre sull'Isola Cockatoo", "Vai all'Isola Cockatoo. Se ha un operatore, paga il canone d'uso."],
  'syd-news-14': ['Fondo trasporti per il collegamento con il nuovo aeroporto occidentale', 'Ricevi 13,5 mln A$.'],
  'syd-news-15': ['Eletto presidente del Consiglio Asia-Pacifico dei trasporti urbani', 'Paga 4,5 mln A$ a ciascun altro operatore.'],
  'syd-news-16': ['Multa per evasione tariffaria', 'Paga 1,35 mln A$.'],
  'syd-notice-1': ['Incasso della smartcard integrata', 'Ricevi subito un incasso tariffario extra.'],
  'syd-notice-2': ['Rimborso tariffe della smartcard', 'Ricevi 18 mln A$.'],
  'syd-notice-3': ['Ispezione di sicurezza su tutta la rete', 'Paga 4,5 mln A$.'],
  'syd-notice-4': ['Vendita delle concessioni commerciali nelle stazioni', 'Ricevi 4,5 mln A$.'],
  'syd-notice-5': ['Premio sicurezza zero incidenti', 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.'],
  'syd-notice-6': ['Ispezione straordinaria di sicurezza', 'Servizio sospeso.'],
  'syd-notice-7': ['Quota dei ricavi del turismo crocieristico', 'Ricevi 9 mln A$.'],
  'syd-notice-8': ['Risparmio con il fotovoltaico al deposito', 'Ricevi 1,8 mln A$.'],
  'syd-notice-9': ['Anniversario della prima ferrovia, 26 settembre 1855', 'Ricevi 900.000 A$ da ciascun altro operatore.'],
  'syd-notice-10': ['Scadenza della polizza assicurativa ferroviaria', 'Ricevi 9 mln A$.'],
  'syd-notice-11': ['Contributo per il restauro delle stazioni in arenaria', 'Paga 9 mln A$.'],
  'syd-notice-12': ['Formazione sul sistema di guida automatica', 'Paga 4,5 mln A$.'],
  'syd-notice-13': ['Compenso di consulenza per il servizio notturno', 'Ricevi 2,25 mln A$.'],
  'syd-notice-14': ["Riverniciatura dell'Harbour Bridge", 'Paga 3,6 mln A$ per livello di impianto e 10,35 mln A$ per complesso.'],
  'syd-notice-15': ['Secondo premio al concorso di design delle stazioni', 'Ricevi 900.000 A$.'],
  'syd-notice-16': ['Rimborso dal fondo trasporti', 'Ricevi 9 mln A$.'],
};

addLocaleText(SYDNEY_LINE_I18N, 'it', IT_LINES, 'sydney');
addLocaleText(SYDNEY_SEGMENT_I18N, 'it', IT_SEGMENTS, 'sydney');
addLocaleText(SYDNEY_ZONE_I18N, 'it', IT_ZONES, 'sydney');
addLocaleText(SYDNEY_WATER_I18N, 'it', IT_WATER, 'sydney');
addLocaleStationNames(SYDNEY_STATION_I18N, 'it', IT_STATIONS, 'sydney');
addLocaleCards(SYDNEY_CARD_I18N, 'it', IT_CARDS, 'sydney');
