import { BgmAct, CityOperatorNames, LocaleCode, LocalizedText } from '../../core/types';
import { addLocaleCards, addLocaleStationNames } from '../localeOverlay';

export const BANGKOK_MAP_I18N: LocalizedText<{
  name: string;
  subtitle: string;
  currencyUnit?: string;
}> = {
  ko: { name: '방콕', subtitle: 'MRT 블루라인 순환 + BTS·공항철도·수상버스 · 45개 역', currencyUnit: '억' },
  en: { name: 'Bangkok', subtitle: 'MRT Blue Line Loop + BTS, Airport Rail Link & Express Boat · 45 Stations', currencyUnit: 'B' },
  ja: { name: 'バンコク', subtitle: 'MRTブルーライン環状 + BTS・エアポート・レール・リンク・水上バス · 45駅', currencyUnit: '億' },
  'zh-CN': { name: '曼谷', subtitle: 'MRT蓝线环线 + BTS·机场快线·水上巴士 · 45座车站', currencyUnit: '亿' },
  'zh-TW': { name: '曼谷', subtitle: 'MRT藍線環狀線 + BTS·機場快線·水上巴士 · 45座車站', currencyUnit: '億' },
  ru: { name: 'Бангкок', subtitle: 'Кольцо Синей линии MRT + BTS, Airport Rail Link и речной трамвай · 45 станций', currencyUnit: 'млрд' },
  de: { name: 'Bangkok', subtitle: 'Ring der MRT Blaue Linie + BTS, Airport Rail Link & Expressboot · 45 Stationen', currencyUnit: 'Mrd.' },
  hi: { name: 'बैंकॉक', subtitle: 'MRT ब्लू लाइन लूप + BTS, एयरपोर्ट रेल लिंक व वॉटर बस · 45 स्टेशन', currencyUnit: 'अरब' },
  es: { name: 'Bangkok', subtitle: 'Anillo de la Línea Azul del MRT + BTS, Airport Rail Link y barco exprés · 45 estaciones', currencyUnit: 'M' },
  th: { name: 'กรุงเทพฯ', subtitle: 'วงแหวน MRT สายสีน้ำเงิน + BTS · แอร์พอร์ต เรล ลิงก์ · เรือด่วน · 45 สถานี', currencyUnit: 'ล้าน' },
  fr: { name: 'Bangkok', subtitle: 'Boucle de la ligne bleue du MRT + BTS, Airport Rail Link et bateau express · 45 stations', currencyUnit: 'M' },
  ar: { name: 'بانكوك', subtitle: 'حلقة الخط الأزرق MRT + BTS وقطار المطار والقارب السريع · 45 محطة', currencyUnit: 'مليون' },
  pt: { name: 'Bangkok', subtitle: 'Anel da Linha Azul do MRT + BTS, Airport Rail Link e barco expresso · 45 estações', currencyUnit: 'mi' },
  it: { name: 'Bangkok', subtitle: 'Anello della Linea Blu MRT + BTS, Airport Rail Link e battello espresso · 45 stazioni', currencyUnit: 'mln' },
};

// Strictly fictional operators (never BTS, BTSC, BEM, MRT, MRTA, SRT, Airport Rail Link, Asia Era One,
// Chao Phraya Express, Rabbit, Skytrain)
export const BANGKOK_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = {
  ko: {
    defaultHuman: '짜오프라야레일',
    defaultGuest: '로터스트랜짓',
    aiPool: [
      '로터스트랜짓', '끄룽메트로', '싸얌라인', '라따나꼬신철도',
      '나가익스프레스', '톤부리전철', '오키드운수', '크렁레일',
      '몬순트램', '망고익스프레스', '골든마운트라인', '아유타야철도',
    ],
  },
  en: {
    defaultHuman: 'Chao Phraya Rail',
    defaultGuest: 'Lotus Transit',
    aiPool: [
      'Lotus Transit', 'Krung Metro', 'Siam Line', 'Rattanakosin Railway',
      'Naga Express', 'Thonburi Electric', 'Orchid Mobility', 'Khlong Rail',
      'Monsoon Tramway', 'Mango Express', 'Golden Mount Line', 'Ayutthaya Rail',
    ],
  },
  ja: {
    defaultHuman: 'チャオプラヤー鉄道',
    defaultGuest: 'ロータス交通',
    aiPool: [
      'ロータス交通', 'クルン・メトロ', 'サイアムライン', 'ラッタナコーシン鉄道',
      'ナーガ急行', 'トンブリー電鉄', 'オーキッド運輸', 'クローン鉄道',
      'モンスーン軌道', 'マンゴー急行', 'ゴールデンマウント線', 'アユタヤ鉄道',
    ],
  },
  'zh-CN': {
    defaultHuman: '昭披耶铁路',
    defaultGuest: '莲花捷运',
    aiPool: [
      '莲花捷运', '京城地铁', '暹罗干线', '拉达那哥欣铁道',
      '那伽快线', '吞武里电铁', '兰花运输', '运河铁路',
      '季风电车', '芒果快线', '金山轨道', '大城铁路',
    ],
  },
  'zh-TW': {
    defaultHuman: '昭披耶鐵路',
    defaultGuest: '蓮花捷運',
    aiPool: [
      '蓮花捷運', '京城地鐵', '暹羅幹線', '拉達那哥欣鐵道',
      '那伽快線', '吞武里電鐵', '蘭花運輸', '運河鐵路',
      '季風電車', '芒果快線', '金山軌道', '大城鐵路',
    ],
  },
  ru: {
    defaultHuman: 'Чаупхрая Рейл',
    defaultGuest: 'Лотос Транзит',
    aiPool: [
      'Лотос Транзит', 'Крунг Метро', 'Сиам Лайн', 'Раттанакосин Рейлвей',
      'Нага Экспресс', 'Тхонбури Электро', 'Орхидея Транс', 'Кхлонг Рейл',
      'Муссон Трам', 'Манго Экспресс', 'Голден Маунт Лайн', 'Аюттхая Рейл',
    ],
  },
  de: {
    defaultHuman: 'Chao Phraya Bahn',
    defaultGuest: 'Lotus Transit',
    aiPool: [
      'Lotus Transit', 'Krung Metro', 'Siam Linie', 'Rattanakosin Bahn',
      'Naga Express', 'Thonburi Elektrisch', 'Orchideen Verkehr', 'Khlong Bahn',
      'Monsun Tram', 'Mango Express', 'Golden Mount Linie', 'Ayutthaya Bahn',
    ],
  },
  hi: {
    defaultHuman: 'चाओ फ्राया रेल',
    defaultGuest: 'लोटस ट्रांज़िट',
    aiPool: [
      'लोटस ट्रांज़िट', 'क्रुंग मेट्रो', 'स्याम लाइन', 'रत्तनकोसिन रेलवे',
      'नागा एक्सप्रेस', 'थोनबुरी इलेक्ट्रिक', 'ऑर्किड परिवहन', 'क्लोंग रेल',
      'मानसून ट्राम', 'मैंगो एक्सप्रेस', 'गोल्डन माउंट लाइन', 'अयुत्थया रेल',
    ],
  },
  es: {
    defaultHuman: 'Ferrocarril Chao Phraya',
    defaultGuest: 'Lotus Tránsito',
    aiPool: [
      'Lotus Tránsito', 'Krung Metro', 'Línea Siam', 'Ferrocarril Rattanakosin',
      'Naga Expreso', 'Thonburi Eléctrico', 'Orquídea Movilidad', 'Khlong Rail',
      'Tranvía Monzón', 'Mango Expreso', 'Línea Golden Mount', 'Ferrocarril Ayutthaya',
    ],
  },
  th: {
    defaultHuman: 'เจ้าพระยาเรล',
    defaultGuest: 'ปทุมทรานสิต',
    aiPool: [
      'ปทุมทรานสิต', 'กรุงเมโทร', 'สยามไลน์', 'รัตนโกสินทร์เรลเวย์',
      'นาคาเอ็กซ์เพรส', 'ธนบุรีอิเล็กทริก', 'กล้วยไม้ขนส่ง', 'คลองเรล',
      'มรสุมแทรม', 'มะม่วงเอ็กซ์เพรส', 'ภูเขาทองไลน์', 'อยุธยาเรล',
    ],
  },
  fr: {
    defaultHuman: 'Rail Chao Phraya',
    defaultGuest: 'Lotus Transit',
    aiPool: [
      'Lotus Transit', 'Krung Métro', 'Ligne Siam', 'Chemin de fer Rattanakosin',
      'Naga Express', 'Thonburi Électrique', 'Orchidée Mobilité', 'Khlong Rail',
      'Tramway Mousson', 'Mango Express', 'Ligne Golden Mount', 'Rail Ayutthaya',
    ],
  },
  ar: {
    defaultHuman: 'سكك تشاو فرايا',
    defaultGuest: 'لوتس للنقل',
    aiPool: [
      'لوتس للنقل', 'كرونغ مترو', 'خط سيام', 'سكة حديد راتاناكوسين',
      'ناغا إكسبريس', 'ثونبوري الكهربائية', 'أوركيد للتنقل', 'سكك كلونغ',
      'ترام المونسون', 'مانغو إكسبريس', 'خط الجبل الذهبي', 'سكك أيوتايا',
    ],
  },
  pt: {
    defaultHuman: 'Ferrovia Chao Phraya',
    defaultGuest: 'Lótus Transportes',
    aiPool: [
      'Lótus Transportes', 'Krung Metrô', 'Linha Siam', 'Ferrovia Rattanakosin',
      'Naga Expresso', 'Thonburi Elétrica', 'Orquídea Mobilidade', 'Khlong Rail',
      'Bonde Monção', 'Manga Expresso', 'Linha Golden Mount', 'Ferrovia Ayutthaya',
    ],
  },
  it: {
    defaultHuman: 'Ferrovia Chao Phraya',
    defaultGuest: 'Loto Trasporti',
    aiPool: [
      'Loto Trasporti', 'Krung Metro', 'Linea Siam', 'Ferrovia Rattanakosin',
      'Naga Express', 'Thonburi Elettrica', 'Orchidea Mobilità', 'Khlong Rail',
      'Tranvia dei Monsoni', 'Mango Express', 'Linea Golden Mount', 'Ferrovia Ayutthaya',
    ],
  },
};

export const BANGKOK_BGM_ACT_STYLES: LocalizedText<Record<BgmAct, string>> = {
  ko: { A: '삐팟 · 라낫엑', B: '룩퉁·머람 · 핀', C: '삐팟 × 머람' },
  en: { A: 'Piphat · Ranat Ek & Khong Wong', B: 'Luk Thung & Mor Lam · Phin & Khaen', C: 'Piphat × Mor Lam' },
  ja: { A: 'ピーパート・ラナートエーク&コーンウォン', B: 'ルークトゥン&モーラム・ピン&ケーン', C: 'ピーパート × モーラム' },
  'zh-CN': { A: '皮帕乐团 · 木琴与围锣', B: '卢通与莫兰 · 琵琴与竹笙', C: '皮帕 × 莫兰' },
  'zh-TW': { A: '皮帕樂團 · 木琴與圍鑼', B: '盧通與莫蘭 · 琵琴與竹笙', C: '皮帕 × 莫蘭' },
  ru: { A: 'Пипхат · ранат эк и кхонг вонг', B: 'Лук тхунг и мо лам · пин и кхэн', C: 'Пипхат × мо лам' },
  de: { A: 'Piphat · Ranat Ek & Gongkreis', B: 'Luk Thung & Mor Lam · Phin & Khaen', C: 'Piphat × Mor Lam' },
  hi: { A: 'पिफ़ात · रानात एक व खोंग वोंग', B: 'लूक थुंग व मोर लाम · फिन व खेन', C: 'पिफ़ात × मोर लाम' },
  es: { A: 'Piphat · ranat ek y khong wong', B: 'Luk thung y mor lam · phin y khaen', C: 'Piphat × mor lam' },
  th: { A: 'ปี่พาทย์ · ระนาดเอกและฆ้องวง', B: 'ลูกทุ่งและหมอลำ · พิณและแคน', C: 'ปี่พาทย์ × หมอลำ' },
  fr: { A: 'Piphat · ranat ek et khong wong', B: 'Luk thung et mor lam · phin et khaen', C: 'Piphat × mor lam' },
  ar: { A: 'بيفات · رانات إيك وخونغ وونغ', B: 'لوك ثونغ ومور لام · بين وخين', C: 'بيفات × مور لام' },
  pt: { A: 'Piphat · ranat ek e khong wong', B: 'Luk thung e mor lam · phin e khaen', C: 'Piphat × mor lam' },
  it: { A: 'Piphat · ranat ek e khong wong', B: 'Luk thung e mor lam · phin e khaen', C: 'Piphat × mor lam' },
};

export const BANGKOK_WATER_I18N: Record<string, LocalizedText<string>> = {
  chao_phraya: {
    ko: '짜오프라야강',
    en: 'Chao Phraya River',
    ja: 'チャオプラヤー川',
    'zh-CN': '昭披耶河',
    'zh-TW': '昭披耶河',
    ru: 'Чаупхрая',
    de: 'Chao Phraya',
    hi: 'चाओ फ्राया नदी',
    es: 'Río Chao Phraya',
    th: 'แม่น้ำเจ้าพระยา',
    fr: 'Fleuve Chao Phraya',
    ar: 'نهر تشاو فرايا',
    pt: 'Rio Chao Phraya',
    it: 'Chao Phraya',
  },
};

export const BANGKOK_LINE_I18N: Record<string, LocalizedText<string>> = {
  BL: { ko: 'MRT 블루라인', en: 'MRT Blue Line', ja: 'MRTブルーライン', 'zh-CN': 'MRT蓝线', 'zh-TW': 'MRT藍線', ru: 'Синяя линия MRT', de: 'MRT Blaue Linie', hi: 'MRT ब्लू लाइन', es: 'Línea Azul del MRT', th: 'รถไฟฟ้า MRT สายสีน้ำเงิน', fr: 'Ligne bleue du MRT', ar: 'الخط الأزرق MRT', pt: 'Linha Azul do MRT', it: 'Linea Blu MRT' },
  BLT: { ko: 'MRT 블루라인(타프라–방와)', en: 'MRT Blue Line (Tha Phra–Bang Wa)', ja: 'MRTブルーライン(タープラ–バーンワー)', 'zh-CN': 'MRT蓝线(他帕–曼瓦)', 'zh-TW': 'MRT藍線(他帕–曼瓦)', ru: 'Синяя линия MRT (Тхапхра — Бангва)', de: 'MRT Blaue Linie (Tha Phra–Bang Wa)', hi: 'MRT ब्लू लाइन (था फ्रा–बांग वा)', es: 'Línea Azul del MRT (Tha Phra–Bang Wa)', th: 'รถไฟฟ้า MRT สายสีน้ำเงิน (ท่าพระ–บางหว้า)', fr: 'Ligne bleue du MRT (Tha Phra–Bang Wa)', ar: 'الخط الأزرق MRT (تا فرا–بانغ وا)', pt: 'Linha Azul do MRT (Tha Phra–Bang Wa)', it: 'Linea Blu MRT (Tha Phra–Bang Wa)' },
  SUK: { ko: 'BTS 쑤쿰윗선', en: 'BTS Sukhumvit Line', ja: 'BTSスクムウィット線', 'zh-CN': 'BTS素坤逸线', 'zh-TW': 'BTS素坤逸線', ru: 'Линия Сукхумвит BTS', de: 'BTS Sukhumvit-Linie', hi: 'BTS सुखुमवित लाइन', es: 'Línea Sukhumvit del BTS', th: 'รถไฟฟ้าบีทีเอส สายสุขุมวิท', fr: 'Ligne Sukhumvit du BTS', ar: 'خط سوخومفيت BTS', pt: 'Linha Sukhumvit do BTS', it: 'Linea Sukhumvit BTS' },
  SIL: { ko: 'BTS 씰롬선', en: 'BTS Silom Line', ja: 'BTSシーロム線', 'zh-CN': 'BTS是隆线', 'zh-TW': 'BTS是隆線', ru: 'Линия Силом BTS', de: 'BTS Silom-Linie', hi: 'BTS सीलोम लाइन', es: 'Línea Silom del BTS', th: 'รถไฟฟ้าบีทีเอส สายสีลม', fr: 'Ligne Silom du BTS', ar: 'خط سيلوم BTS', pt: 'Linha Silom do BTS', it: 'Linea Silom BTS' },
  ARL: { ko: '공항철도', en: 'Airport Rail Link', ja: 'エアポート・レール・リンク', 'zh-CN': '机场快线', 'zh-TW': '機場快線', ru: 'Аэропорт Рейл Линк', de: 'Airport Rail Link', hi: 'एयरपोर्ट रेल लिंक', es: 'Airport Rail Link', th: 'แอร์พอร์ต เรล ลิงก์', fr: 'Airport Rail Link', ar: 'قطار المطار', pt: 'Airport Rail Link', it: 'Airport Rail Link' },
  BOAT: { ko: '짜오프라야 익스프레스 보트', en: 'Chao Phraya Express Boat', ja: 'チャオプラヤー・エクスプレス・ボート', 'zh-CN': '昭披耶河快船', 'zh-TW': '昭披耶河快船', ru: 'Экспресс-катер по Чаупхрае', de: 'Chao-Phraya-Expressboot', hi: 'चाओ फ्राया एक्सप्रेस बोट', es: 'Barco Exprés del Chao Phraya', th: 'เรือด่วนเจ้าพระยา', fr: 'Bateau express du Chao Phraya', ar: 'قارب تشاو فرايا السريع', pt: 'Barco Expresso do Chao Phraya', it: 'Battello espresso del Chao Phraya' },
};

export const BANGKOK_ZONE_I18N: Record<string, LocalizedText<string>> = {
  A: { ko: '방와·딸랏플루', en: 'Bang Wa · Talat Phlu', ja: 'バーンワー・タラートプルー', 'zh-CN': '曼瓦·哒叻普', 'zh-TW': '曼瓦·噠叻普', ru: 'Бангва · Талатпхлу', de: 'Bang Wa · Talat Phlu', hi: 'बांग वा · तलात फ्लू', es: 'Bang Wa · Talat Phlu', th: 'บางหว้า · ตลาดพลู', fr: 'Bang Wa · Talat Phlu', ar: 'بانغ وا · تالات فلو', pt: 'Bang Wa · Talat Phlu', it: 'Bang Wa · Talat Phlu' },
  B: { ko: '짜란싸닛웡', en: 'Charan Sanit Wong', ja: 'チャランサニットウォン', 'zh-CN': '乍伦沙尼旺', 'zh-TW': '乍倫沙尼旺', ru: 'Чарансанитвонг', de: 'Charan Sanit Wong', hi: 'चरन सनित वोंग', es: 'Charan Sanit Wong', th: 'จรัญสนิทวงศ์', fr: 'Charan Sanit Wong', ar: 'تشاران سانيت وونغ', pt: 'Charan Sanit Wong', it: 'Charan Sanit Wong' },
  C: { ko: '방쓰', en: 'Bang Sue', ja: 'バーンスー', 'zh-CN': '挽赐', 'zh-TW': '挽賜', ru: 'Бангсы', de: 'Bang Sue', hi: 'बांग सू', es: 'Bang Sue', th: 'บางซื่อ', fr: 'Bang Sue', ar: 'بانغ سو', pt: 'Bang Sue', it: 'Bang Sue' },
  D: { ko: '톤부리 강변', en: 'Thon Buri Riverside', ja: 'トンブリー川沿い', 'zh-CN': '吞武里河畔', 'zh-TW': '吞武里河畔', ru: 'Набережная Тхонбури', de: 'Thon-Buri-Ufer', hi: 'थोन बुरी नदी तट', es: 'Ribera de Thon Buri', th: 'ริมน้ำฝั่งธนบุรี', fr: 'Berges de Thon Buri', ar: 'ضفة ثونبوري', pt: 'Margem de Thon Buri', it: 'Lungofiume di Thon Buri' },
  E: { ko: '후아이쾅', en: 'Huai Khwang', ja: 'フワイクワーン', 'zh-CN': '汇权', 'zh-TW': '匯權', ru: 'Хуайкхванг', de: 'Huai Khwang', hi: 'हुआई ख्वांग', es: 'Huai Khwang', th: 'ห้วยขวาง', fr: 'Huai Khwang', ar: 'هواي خوانغ', pt: 'Huai Khwang', it: 'Huai Khwang' },
  F: { ko: '짜뚜짝·아리', en: 'Chatuchak · Ari', ja: 'チャトゥチャック・アーリー', 'zh-CN': '乍都乍·阿里', 'zh-TW': '乍都乍·阿里', ru: 'Чатучак · Ари', de: 'Chatuchak · Ari', hi: 'चतुचक · आरी', es: 'Chatuchak · Ari', th: 'จตุจักร · อารีย์', fr: 'Chatuchak · Ari', ar: 'تشاتوتشاك · آري', pt: 'Chatuchak · Ari', it: 'Chatuchak · Ari' },
  G: { ko: '야오와랏', en: 'Yaowarat', ja: 'ヤワラート', 'zh-CN': '耀华力', 'zh-TW': '耀華力', ru: 'Яоварат', de: 'Yaowarat', hi: 'याओवारात', es: 'Yaowarat', th: 'เยาวราช', fr: 'Yaowarat', ar: 'ياوارات', pt: 'Yaowarat', it: 'Yaowarat' },
  H: { ko: '라따나꼬신', en: 'Rattanakosin', ja: 'ラッタナコーシン', 'zh-CN': '拉达那哥欣', 'zh-TW': '拉達那哥欣', ru: 'Раттанакосин', de: 'Rattanakosin', hi: 'रत्तनकोसिन', es: 'Rattanakosin', th: 'รัตนโกสินทร์', fr: 'Rattanakosin', ar: 'راتاناكوسين', pt: 'Rattanakosin', it: 'Rattanakosin' },
  I: { ko: '파야타이·프라람 9', en: 'Phaya Thai · Rama 9', ja: 'パヤータイ・プララーム9', 'zh-CN': '披耶泰·拍喃九', 'zh-TW': '披耶泰·拍喃九', ru: 'Пхаятхай · Пхрарам 9', de: 'Phaya Thai · Rama 9', hi: 'फया थाई · फ्रा राम 9', es: 'Phaya Thai · Rama 9', th: 'พญาไท · พระราม 9', fr: 'Phaya Thai · Rama 9', ar: 'فايا تاي · راما 9', pt: 'Phaya Thai · Rama 9', it: 'Phaya Thai · Rama 9' },
  J: { ko: '방락 강변', en: 'Bang Rak Riverside', ja: 'バーンラック川沿い', 'zh-CN': '挽叻河畔', 'zh-TW': '挽叻河畔', ru: 'Набережная Банграк', de: 'Bang-Rak-Ufer', hi: 'बांग राक नदी तट', es: 'Ribera de Bang Rak', th: 'ริมน้ำบางรัก', fr: 'Berges de Bang Rak', ar: 'ضفة بانغ راك', pt: 'Margem de Bang Rak', it: 'Lungofiume di Bang Rak' },
  K: { ko: '씰롬·룸피니', en: 'Silom · Lumphini', ja: 'シーロム・ルンピニー', 'zh-CN': '是隆·伦披尼', 'zh-TW': '是隆·倫披尼', ru: 'Силом · Лумпхини', de: 'Silom · Lumphini', hi: 'सीलोम · लुम्फिनी', es: 'Silom · Lumphini', th: 'สีลม · ลุมพินี', fr: 'Silom · Lumphini', ar: 'سيلوم · لومبيني', pt: 'Silom · Lumphini', it: 'Silom · Lumphini' },
  L: { ko: '쑤쿰윗', en: 'Sukhumvit', ja: 'スクムウィット', 'zh-CN': '素坤逸', 'zh-TW': '素坤逸', ru: 'Сукхумвит', de: 'Sukhumvit', hi: 'सुखुमवित', es: 'Sukhumvit', th: 'สุขุมวิท', fr: 'Sukhumvit', ar: 'سوخومفيت', pt: 'Sukhumvit', it: 'Sukhumvit' },
  M: { ko: '싸얌·랏차쁘라쏭', en: 'Siam · Ratchaprasong', ja: 'サイアム・ラーチャプラソン', 'zh-CN': '暹罗·叻差巴颂', 'zh-TW': '暹羅·叻差巴頌', ru: 'Сиам · Ратчапрасонг', de: 'Siam · Ratchaprasong', hi: 'स्याम · रत्चप्रासोंग', es: 'Siam · Ratchaprasong', th: 'สยาม · ราชประสงค์', fr: 'Siam · Ratchaprasong', ar: 'سيام · راتشابراسونغ', pt: 'Siam · Ratchaprasong', it: 'Siam · Ratchaprasong' },
};

type StationText = LocalizedText<{ name: string; fullName?: string }>;

/** Helper to keep compact 11-locale station entries clean (Thai is the native name) */
const st = (
  ko: string,
  en: string,
  ja: string,
  zhCN: string,
  zhTW: string,
  ru: string,
  hi: string,
  th: string,
  fr: string,
  de = en,
  es = en
): StationText => ({
  ko: { name: ko },
  en: { name: en },
  ja: { name: ja },
  'zh-CN': { name: zhCN },
  'zh-TW': { name: zhTW },
  ru: { name: ru },
  de: { name: de },
  hi: { name: hi },
  es: { name: es },
  th: { name: th },
  fr: { name: fr },
});

/** Adds 11-locale full names to an `st(...)` entry */
const full = (
  entry: StationText,
  ko: string,
  en: string,
  ja: string,
  zhCN: string,
  zhTW: string,
  ru: string,
  hi: string,
  th: string,
  fr: string,
  de = en,
  es = en
): StationText => {
  const add = (loc: LocaleCode, fullName: string) => ({ name: entry[loc]?.name ?? '', fullName });
  return {
    ko: add('ko', ko),
    en: add('en', en),
    ja: add('ja', ja),
    'zh-CN': add('zh-CN', zhCN),
    'zh-TW': add('zh-TW', zhTW),
    ru: add('ru', ru),
    de: add('de', de),
    hi: add('hi', hi),
    es: add('es', es),
    th: add('th', th),
    fr: add('fr', fr),
  };
};

export const BANGKOK_STATION_I18N: Record<string, StationText> = {
  // 45 Playable Cells — Blue Line loop
  tha_phra: st('타프라', 'Tha Phra', 'タープラ', '他帕', '他帕', 'Тхапхра', 'था फ्रा', 'ท่าพระ', 'Tha Phra'),
  fai_chai: st('파이차이', 'Fai Chai', 'ファイチャーイ', '发彩', '發彩', 'Файчай', 'फ़ाई चाई', 'ไฟฉาย', 'Fai Chai'),
  bang_yi_khan: st('방이칸', 'Bang Yi Khan', 'バーンイーカン', '曼益康', '曼益康', 'Бангйикхан', 'बांग यी खान', 'บางยี่ขัน', 'Bang Yi Khan'),
  bang_phlat: st('방플랏', 'Bang Phlat', 'バーンプラット', '挽拍', '挽拍', 'Бангпхлат', 'बांग फ्लात', 'บางพลัด', 'Bang Phlat'),
  bang_pho: full(
    st('방포', 'Bang Pho', 'バーンポー', '曼坡', '曼坡', 'Бангпхо', 'बांग फो', 'บางโพ', 'Bang Pho'),
    '방포·방포 선착장', 'Bang Pho · Bang Pho Pier', 'バーンポー · バーンポー船着場', '曼坡·曼坡码头', '曼坡·曼坡碼頭', 'Бангпхо · Пристань Бангпхо', 'बांग फो · बांग फो पियर', 'บางโพ · ท่าเรือบางโพ', 'Bang Pho · Embarcadère Bang Pho',
    'Bang Pho · Anleger Bang Pho', 'Bang Pho · Muelle Bang Pho'
  ),
  tao_poon: st('따오뿐', 'Tao Poon', 'タオプーン', '岛本', '島本', 'Таопун', 'ताओ पून', 'เตาปูน', 'Tao Poon'),
  bang_sue: full(
    st('방쓰', 'Bang Sue', 'バーンスー', '挽赐', '挽賜', 'Бангсы', 'बांग सू', 'บางซื่อ', 'Bang Sue'),
    '방쓰·끄룽텝 아피왓 중앙역', 'Bang Sue · Krung Thep Aphiwat Central Terminal', 'バーンスー · クルンテープ・アピワット中央駅', '挽赐·阿皮瓦中央车站', '挽賜·阿皮瓦中央車站', 'Бангсы · Центральный вокзал Крунгтхеп Апхиват', 'बांग सू · क्रुंग थेप अफ़िवात सेंट्रल टर्मिनल', 'บางซื่อ · สถานีกลางกรุงเทพอภิวัฒน์', 'Bang Sue · Gare centrale Krung Thep Aphiwat',
    'Bang Sue · Zentralbahnhof Krung Thep Aphiwat', 'Bang Sue · Estación Central Krung Thep Aphiwat'
  ),
  kamphaeng_phet: st('깜팽펫', 'Kamphaeng Phet', 'カムペーンペット', '甘烹碧', '甘烹碧', 'Кампхэнгпхет', 'कम्फेंग फेत', 'กำแพงเพชร', 'Kamphaeng Phet'),
  chatuchak_park: full(
    st('짜뚜짝 공원', 'Chatuchak Park', 'チャトゥチャック公園', '乍都乍公园', '乍都乍公園', 'Парк Чатучак', 'चतुचक पार्क', 'สวนจตุจักร', 'Parc Chatuchak', 'Chatuchak Park', 'Parque Chatuchak'),
    '짜뚜짝 공원·모칫', 'Chatuchak Park · Mo Chit', 'チャトゥチャック公園 · モーチット', '乍都乍公园·慕七', '乍都乍公園·慕七', 'Парк Чатучак · Мочит', 'चतुचक पार्क · मो चित', 'สวนจตุจักร · หมอชิต', 'Parc Chatuchak · Mo Chit',
    'Chatuchak Park · Mo Chit', 'Parque Chatuchak · Mo Chit'
  ),
  lat_phrao: st('랏프라오', 'Lat Phrao', 'ラートプラーオ', '叻抛', '叻拋', 'Латпхрао', 'लात फ्राओ', 'ลาดพร้าว', 'Lat Phrao'),
  sutthisan: st('쑤티싼', 'Sutthisan', 'スッティサーン', '素铁讪', '素鐵訕', 'Суттхисан', 'सुत्थिसान', 'สุทธิสาร', 'Sutthisan'),
  huai_khwang: st('후아이쾅', 'Huai Khwang', 'フワイクワーン', '汇权', '匯權', 'Хуайкхванг', 'हुआई ख्वांग', 'ห้วยขวาง', 'Huai Khwang'),
  tcc: st(
    '태국문화센터', 'Thailand Cultural Centre', 'タイ文化センター', '泰国文化中心', '泰國文化中心', 'Таиландский культурный центр', 'थाईलैंड कल्चरल सेंटर', 'ศูนย์วัฒนธรรมแห่งประเทศไทย', 'Centre culturel de Thaïlande',
    'Thailändisches Kulturzentrum', 'Centro Cultural de Tailandia'
  ),
  phra_ram_9: st('프라람 9', 'Phra Ram 9', 'プララーム9', '拍喃九', '拍喃九', 'Пхрарам 9', 'फ्रा राम 9', 'พระราม 9', 'Phra Ram 9'),
  phetchaburi: full(
    st('펫차부리', 'Phetchaburi', 'ペッチャブリー', '碧武里', '碧武里', 'Пхетчабури', 'फेत्चाबुरी', 'เพชรบุรี', 'Phetchaburi'),
    '펫차부리·막까산', 'Phetchaburi · Makkasan', 'ペッチャブリー · マッカサン', '碧武里·玛卡珊', '碧武里·瑪卡珊', 'Пхетчабури · Маккасан', 'फेत्चाबुरी · मक्कासान', 'เพชรบุรี · มักกะสัน', 'Phetchaburi · Makkasan'
  ),
  sukhumvit: full(
    st('쑤쿰윗', 'Sukhumvit', 'スクムウィット', '素坤逸', '素坤逸', 'Сукхумвит', 'सुखुमवित', 'สุขุมวิท', 'Sukhumvit'),
    '쑤쿰윗·아속', 'Sukhumvit · Asok', 'スクムウィット · アソーク', '素坤逸·阿速', '素坤逸·阿速', 'Сукхумвит · Асок', 'सुखुमवित · असोक', 'สุขุมวิท · อโศก', 'Sukhumvit · Asok'
  ),
  qsncc: full(
    st(
      '씨리낏 컨벤션센터', 'Sirikit Convention Centre', 'シリキット・コンベンションセンター', '诗丽吉会议中心', '詩麗吉會議中心', 'Конгресс-центр Сирикит', 'सिरिकित कन्वेंशन सेंटर', 'ศูนย์ประชุมสิริกิติ์', 'Centre de congrès Sirikit',
      'Kongresszentrum Sirikit', 'Centro de Convenciones Sirikit'
    ),
    '퀸 씨리낏 국립컨벤션센터', 'Queen Sirikit National Convention Centre', 'クイーン・シリキット・ナショナル・コンベンション・センター', '诗丽吉王后国家会议中心', '詩麗吉王后國家會議中心', 'Национальный конгресс-центр имени королевы Сирикит', 'क्वीन सिरिकित नेशनल कन्वेंशन सेंटर', 'ศูนย์การประชุมแห่งชาติสิริกิติ์', 'Centre national de congrès Reine Sirikit',
    'Nationales Kongresszentrum Queen Sirikit', 'Centro Nacional de Convenciones Reina Sirikit'
  ),
  lumphini: st('룸피니', 'Lumphini', 'ルンピニー', '伦披尼', '倫披尼', 'Лумпхини', 'लुम्फिनी', 'ลุมพินี', 'Lumphini'),
  si_lom: full(
    st('씰롬', 'Si Lom', 'シーロム', '是隆', '是隆', 'Силом', 'सी लोम', 'สีลม', 'Si Lom'),
    '씰롬·쌀라댕', 'Si Lom · Sala Daeng', 'シーロム · サラデーン', '是隆·沙拉铃', '是隆·沙拉鈴', 'Силом · Саладэнг', 'सी लोम · साला दैंग', 'สีลม · ศาลาแดง', 'Si Lom · Sala Daeng'
  ),
  sam_yan: st('쌈얀', 'Sam Yan', 'サームヤーン', '三养', '三養', 'Самъян', 'साम यान', 'สามย่าน', 'Sam Yan'),
  hua_lamphong: st('후아람퐁', 'Hua Lamphong', 'フアランポーン', '华南蓬', '華南蓬', 'Хуалампхонг', 'हुआ लाम्फोंग', 'หัวลำโพง', 'Hua Lamphong'),
  wat_mangkon: st('왓망꼰', 'Wat Mangkon', 'ワットマンコン', '龙莲寺', '龍蓮寺', 'Ват Мангкон', 'वाट मंगकोन', 'วัดมังกร', 'Wat Mangkon'),
  sanam_chai: st('싸남차이', 'Sanam Chai', 'サナームチャイ', '沙南猜', '沙南猜', 'Санамчай', 'सनाम चाई', 'สนามไชย', 'Sanam Chai'),
  itsaraphap: st('잇싸라팝', 'Itsaraphap', 'イサラパープ', '伊沙拉帕', '伊沙拉帕', 'Итсарапхап', 'इत्सराफाप', 'อิสรภาพ', 'Itsaraphap'),
  // BTS Sukhumvit
  ari: st('아리', 'Ari', 'アーリー', '阿里', '阿里', 'Ари', 'आरी', 'อารีย์', 'Ari'),
  victory_monument: st(
    '전승기념탑', 'Victory Monument', '戦勝記念塔', '胜利纪念碑', '勝利紀念碑', 'Монумент Победы', 'विक्ट्री मॉन्यूमेंट', 'อนุสาวรีย์ชัยสมรภูมิ', 'Monument de la Victoire',
    'Siegesdenkmal', 'Monumento a la Victoria'
  ),
  phaya_thai: st('파야타이', 'Phaya Thai', 'パヤータイ', '披耶泰', '披耶泰', 'Пхаятхай', 'फया थाई', 'พญาไท', 'Phaya Thai'),
  siam: st('싸얌', 'Siam', 'サイアム', '暹罗', '暹羅', 'Сиам', 'स्याम', 'สยาม', 'Siam'),
  chit_lom: st('칫롬', 'Chit Lom', 'チットロム', '七隆', '七隆', 'Читлом', 'चित लोम', 'ชิดลม', 'Chit Lom'),
  nana: st('나나', 'Nana', 'ナーナー', '那那', '那那', 'Нана', 'नाना', 'นานา', 'Nana'),
  // BTS Silom
  ratchadamri: st('랏차담리', 'Ratchadamri', 'ラーチャダムリ', '拉喃立', '拉喃立', 'Ратчадамри', 'रत्चदमरी', 'ราชดำริ', 'Ratchadamri'),
  chong_nonsi: st('청논씨', 'Chong Nonsi', 'チョンノンシー', '冲暖诗', '沖暖詩', 'Чоннонси', 'चोंग नोनसी', 'ช่องนนทรี', 'Chong Nonsi'),
  surasak: st('쑤라싹', 'Surasak', 'スラサック', '素拉刹', '素拉剎', 'Сурасак', 'सुरासक', 'สุรศักดิ์', 'Surasak'),
  saphan_taksin: full(
    st('싸판딱씬', 'Saphan Taksin', 'サパーンタークシン', '郑王桥', '鄭王橋', 'Сапхантаксин', 'सफान तकसिन', 'สะพานตากสิน', 'Saphan Taksin'),
    '싸판딱씬·싸톤 선착장', 'Saphan Taksin · Sathorn Pier', 'サパーンタークシン · サートーン船着場', '郑王桥·沙吞码头', '鄭王橋·沙吞碼頭', 'Сапхантаксин · Пристань Сатхон', 'सफान तकसिन · साथोन पियर', 'สะพานตากสิน · ท่าเรือสาทร', 'Saphan Taksin · Embarcadère Sathorn',
    'Saphan Taksin · Anleger Sathorn', 'Saphan Taksin · Muelle Sathorn'
  ),
  krung_thon_buri: st('끄룽톤부리', 'Krung Thon Buri', 'クルントンブリー', '吞武里', '吞武里', 'Крунгтхонбури', 'क्रुंग थोन बुरी', 'กรุงธนบุรี', 'Krung Thon Buri'),
  wongwian_yai: st('웡위안야이', 'Wongwian Yai', 'ウォンウィアンヤイ', '翁怀亚', '翁懷亞', 'Вонгвианъяй', 'वोंगवियन याई', 'วงเวียนใหญ่', 'Wongwian Yai'),
  talat_phlu: st('딸랏플루', 'Talat Phlu', 'タラートプルー', '哒叻普', '噠叻普', 'Талатпхлу', 'तलात फ्लू', 'ตลาดพลู', 'Talat Phlu'),
  bang_wa: st('방와', 'Bang Wa', 'バーンワー', '曼瓦', '曼瓦', 'Бангва', 'बांग वा', 'บางหว้า', 'Bang Wa'),
  // Airport Rail Link
  ratchaprarop: st('랏차쁘라롭', 'Ratchaprarop', 'ラーチャプラーロップ', '拉察巴洛', '拉察巴洛', 'Ратчапрароп', 'रत्चप्रारोप', 'ราชปรารภ', 'Ratchaprarop'),
  // Chao Phraya Express Boat piers
  thewet: full(
    st('테웻', 'Thewet', 'テーウェート', '帖威', '帖威', 'Тхевет', 'थेवेत', 'เทเวศร์', 'Thewet'),
    '테웻 선착장', 'Thewet Pier', 'テーウェート船着場', '帖威码头', '帖威碼頭', 'Пристань Тхевет', 'थेवेत पियर', 'ท่าเรือเทเวศร์', 'Embarcadère Thewet',
    'Anleger Thewet', 'Muelle Thewet'
  ),
  phra_arthit: full(
    st('프라아팃', 'Phra Arthit', 'プラアーティット', '帕阿提', '帕阿提', 'Пхраатхит', 'फ्रा आथित', 'พระอาทิตย์', 'Phra Arthit'),
    '프라아팃 선착장', 'Phra Arthit Pier', 'プラアーティット船着場', '帕阿提码头', '帕阿提碼頭', 'Пристань Пхраатхит', 'फ्रा आथित पियर', 'ท่าเรือพระอาทิตย์', 'Embarcadère Phra Arthit',
    'Anleger Phra Arthit', 'Muelle Phra Arthit'
  ),
  tha_chang: full(
    st('타창', 'Tha Chang', 'ターチャーン', '塔昌', '塔昌', 'Тхачанг', 'था चांग', 'ท่าช้าง', 'Tha Chang'),
    '타창 선착장·왕궁', 'Tha Chang Pier · Grand Palace', 'ターチャーン船着場 · 王宮', '塔昌码头·大皇宫', '塔昌碼頭·大皇宮', 'Пристань Тхачанг · Большой дворец', 'था चांग पियर · ग्रैंड पैलेस', 'ท่าเรือท่าช้าง · พระบรมมหาราชวัง', 'Embarcadère Tha Chang · Grand Palais',
    'Anleger Tha Chang · Großer Palast', 'Muelle Tha Chang · Gran Palacio'
  ),
  tha_tien: full(
    st('타띠안', 'Tha Tien', 'ターティエン', '塔田', '塔田', 'Тхатхиен', 'था तियन', 'ท่าเตียน', 'Tha Tien'),
    '타띠안 선착장', 'Tha Tien Pier', 'ターティエン船着場', '塔田码头', '塔田碼頭', 'Пристань Тхатхиен', 'था तियन पियर', 'ท่าเรือท่าเตียน', 'Embarcadère Tha Tien',
    'Anleger Tha Tien', 'Muelle Tha Tien'
  ),
  ratchawong: full(
    st('랏차웡', 'Ratchawong', 'ラーチャウォン', '拉差旺', '拉差旺', 'Ратчавонг', 'रत्चवोंग', 'ราชวงศ์', 'Ratchawong'),
    '랏차웡 선착장', 'Ratchawong Pier', 'ラーチャウォン船着場', '拉差旺码头', '拉差旺碼頭', 'Пристань Ратчавонг', 'रत्चवोंग पियर', 'ท่าเรือราชวงศ์', 'Embarcadère Ratchawong',
    'Anleger Ratchawong', 'Muelle Ratchawong'
  ),
  si_phraya: full(
    st('씨프라야', 'Si Phraya', 'シープラヤー', '四披耶', '四披耶', 'Сипхрая', 'सी फ्राया', 'สี่พระยา', 'Si Phraya'),
    '씨프라야 선착장', 'Si Phraya Pier', 'シープラヤー船着場', '四披耶码头', '四披耶碼頭', 'Пристань Сипхрая', 'सी फ्राया पियर', 'ท่าเรือสี่พระยา', 'Embarcadère Si Phraya',
    'Anleger Si Phraya', 'Muelle Si Phraya'
  ),

  // 17 Omitted Intermediate Stops (Dots)
  charan_13: st('짜란 13', 'Charan 13', 'ジャラン13', '乍伦13', '乍倫13', 'Чаран 13', 'चरन 13', 'จรัญฯ 13', 'Charan 13'),
  bang_khun_non: st('방쿤논', 'Bang Khun Non', 'バーンクンノン', '曼坤暖', '曼坤暖', 'Бангкхуннон', 'बांग खुन नोन', 'บางขุนนนท์', 'Bang Khun Non'),
  sirindhorn: st('씨린톤', 'Sirindhorn', 'シリントーン', '诗琳通', '詩琳通', 'Сириндхорн', 'सिरिन्थोन', 'สิรินธร', 'Sirindhorn'),
  bang_o: st('방오', 'Bang O', 'バーンオー', '曼奥', '曼奧', 'Банго', 'बांग ओ', 'บางอ้อ', 'Bang O'),
  phahon_yothin: st('파혼요틴', 'Phahon Yothin', 'パホンヨーティン', '拍凤裕庭', '拍鳳裕庭', 'Пхахонйотхин', 'फहोन योथिन', 'พหลโยธิน', 'Phahon Yothin'),
  ratchadaphisek: st('랏차다피섹', 'Ratchadaphisek', 'ラッチャダーピセーク', '叻猜拉披色', '叻猜拉披色', 'Ратчадапхисек', 'रत्चदाफिसेक', 'รัชดาภิเษก', 'Ratchadaphisek'),
  khlong_toei: st('크렁떠이', 'Khlong Toei', 'クロントゥーイ', '孔提', '孔提', 'Кхлонгтой', 'क्लोंग तोई', 'คลองเตย', 'Khlong Toei'),
  sam_yot: st('쌈욧', 'Sam Yot', 'サームヨート', '三峰', '三峰', 'Самйот', 'साम योत', 'สามยอด', 'Sam Yot'),
  bang_phai: st('방파이', 'Bang Phai', 'バーンパイ', '曼派', '曼派', 'Бангпхай', 'बांग फाई', 'บางไผ่', 'Bang Phai'),
  saphan_khwai: st('싸판콰이', 'Saphan Khwai', 'サパーンクワーイ', '水牛桥', '水牛橋', 'Сапханкхвай', 'सफान ख्वाई', 'สะพานควาย', 'Saphan Khwai'),
  sanam_pao: st('싸남빠오', 'Sanam Pao', 'サナームパオ', '打靶场', '打靶場', 'Санампао', 'सनाम पाओ', 'สนามเป้า', 'Sanam Pao'),
  ratchathewi: st('랏차테위', 'Ratchathewi', 'ラーチャテーウィー', '叻差南蒂', '叻差南蒂', 'Ратчатхеви', 'रत्चथेवी', 'ราชเทวี', 'Ratchathewi'),
  phloen_chit: st('플런칫', 'Phloen Chit', 'プルンチット', '奔集', '奔集', 'Пхлоенчит', 'फ्लोएन चित', 'เพลินจิต', 'Phloen Chit'),
  saint_louis: st('세인트루이스', 'Saint Louis', 'セントルイス', '圣路易', '聖路易', 'Сент-Луис', 'सेंट लुइस', 'เซนต์หลุยส์', 'Saint-Louis'),
  pho_nimit: st('포니밋', 'Pho Nimit', 'ポーニミット', '菩尼密', '菩尼密', 'Пхонимит', 'फो निमित', 'โพธิ์นิมิตร', 'Pho Nimit'),
  wutthakat: st('웃타깟', 'Wutthakat', 'ウッタカート', '乌塔卡', '烏塔卡', 'Вуттхакат', 'वुत्थाकात', 'วุฒากาศ', 'Wutthakat'),
  sang_hi: st('쌍히', 'Sang Hi', 'サンヒー', '桑喜', '桑喜', 'Сангхи', 'सांग ही', 'ซังฮี้', 'Sang Hi'),
};

type CardText = LocalizedText<{ title: string; text: string }>;
type CardLocale = Exclude<LocaleCode, 'ko'>;
type EffectText = Record<CardLocale, string>;

/** ฿ millions per core unit: `BANGKOK_MAP.currency.unitValue` (฿2,000,000) */
const THB_MILLIONS_PER_UNIT = 2;

/** East Asian grouping of a ฿-million amount: 230 → 2億3,000万 */
const cjkAmount = (millions: number, oku: string, man: string): string => {
  const okuPart = Math.floor(millions / 100);
  const manPart = (millions % 100) * 100;
  return `${okuPart ? `${okuPart}${oku}` : ''}${manPart ? `${manPart.toLocaleString('en-US')}${man}` : ''}`;
};

/** A core amount rendered in baht per locale, in the style of the other maps' card texts */
const baht = (core: number): EffectText => {
  const m = core * THB_MILLIONS_PER_UNIT;
  return {
    en: `฿${m}M`,
    ja: `${cjkAmount(m, '億', '万')}バーツ`,
    'zh-CN': `${cjkAmount(m, '亿', '万')}泰铢`,
    'zh-TW': `${cjkAmount(m, '億', '萬')}泰銖`,
    ru: `${m} млн ฿`,
    de: `${m} Mio. ฿`,
    hi: `฿${m}M`,
    es: `${m} M ฿`,
    th: `฿${m} ล้าน`,
    fr: `${m}\u00a0M\u00a0฿`,
    ar: `${m} مليون ฿`,
    pt: `฿\u00a0${m}\u00a0mi`,
    it: `${m} mln ฿`,
  };
};

// Canonical per-effect card texts (en … es as in the other maps; th and fr from the Thai and French glossaries)
const SETTLE: EffectText = {
  en: 'Receive an extra fare settlement immediately.',
  ja: '運賃精算をもう1回受け取る。',
  'zh-CN': '额外领取一次票款结算。',
  'zh-TW': '額外領取一次票款結算。',
  ru: 'Получите дополнительную выплату сборов немедленно.',
  de: 'Erhalte sofort eine zusätzliche Fahrgeldabrechnung.',
  hi: 'तुरंत एक अतिरिक्त किराया निपटान प्राप्त करें।',
  es: 'Cobra de inmediato una liquidación de tarifas adicional.',
  th: 'รับรายได้ค่าโดยสารเพิ่มอีก 1 รอบทันที',
  fr: 'Recevez immédiatement un règlement des recettes supplémentaire.',
  ar: 'احصل فورًا على تسوية أجرة إضافية واحدة',
  pt: 'Receba imediatamente um repasse tarifário extra.',
  it: 'Ricevi subito un incasso tariffario extra.',
};

const NEAREST_HUB: EffectText = {
  en: 'Advance to the nearest Transfer Hub. Pay 2× rent if owned.',
  ja: '最寄りの乗換ハブへ移動する。運営社がいれば使用料2倍。',
  'zh-CN': '前往最近的换乘枢纽。如有运营方须支付2倍使用费。',
  'zh-TW': '前往最近的轉乘樞紐。如有營運方須支付2倍使用費。',
  ru: 'Перейдите к ближайшему узлу пересадки. Сбор вдвойне.',
  de: 'Rücke zum nächsten Knoten vor. Zahle doppelte Gebühr.',
  hi: 'निकटतम ट्रांसफ़र हब पर जाएँ। मालिक होने पर दोगुना किराया दें।',
  es: 'Avanza hasta el nodo de transbordo más cercano. Si tiene operador, paga el doble de la tarifa.',
  th: 'ไปยังสถานีชุมทางที่ใกล้ที่สุด หากมีผู้เดินรถ จ่ายค่าใช้สถานี 2 เท่า',
  fr: "Avancez jusqu'au pôle d'échanges le plus proche. S'il y a un exploitant, payez le double de la redevance.",
  ar: 'انتقل إلى أقرب محطة تبادل. إن كان لها مشغّل فادفع ضعف رسوم الاستخدام',
  pt: 'Avance até o polo de integração mais próximo. Se houver operadora, pague o dobro da taxa de uso.',
  it: "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso.",
};

const NEAREST_LANDMARK: EffectText = {
  en: 'Advance to the nearest Landmark. If owned, pay dice sum × 10.',
  ja: '最寄りの名所へ移動する。運営社がいればサイコロ合計×10を支払う。',
  'zh-CN': '前往最近的地标站。如有运营方须支付骰子点数×10。',
  'zh-TW': '前往最近的地標站。如有營運方須支付骰子點數×10。',
  ru: 'Перейдите к ближайшей достопримечательности. Оплата: кубики × 10.',
  de: 'Rücke zum nächsten Wahrzeichen vor. Zahle Augensumme × 10.',
  hi: 'निकटतम लैंडमार्क पर जाएँ। मालिक होने पर पासे का योग × 10 दें।',
  es: 'Avanza hasta el lugar emblemático más cercano. Si tiene operador, paga la suma de los dados × 10.',
  th: 'ไปยังแลนด์มาร์กที่ใกล้ที่สุด หากมีผู้เดินรถ จ่ายผลรวมลูกเต๋า × 10',
  fr: "Avancez jusqu'au site emblématique le plus proche. S'il y a un exploitant, payez la somme des dés × 10.",
  ar: 'انتقل إلى أقرب معلم. إن كان له مشغّل فادفع مجموع النرد × 10',
  pt: 'Avance até o ponto turístico mais próximo. Se houver operadora, pague a soma dos dados × 10.',
  it: "Vai all'attrazione più vicina. Se ha un operatore, paga la somma dei dadi × 10.",
};

const FREE_CARD: EffectText = {
  en: 'Service Resume Pass. Keep until needed to leave suspension.',
  ja: '運行再開権。運行停止時に使用できる。',
  'zh-CN': '复运通行证。停运时可使用。',
  'zh-TW': '復運通行證。停運時可使用。',
  ru: 'Пропуск возобновления. Сохраните до приостановки.',
  de: 'Freigabeschein. Für eine Betriebssperre aufheben.',
  hi: 'सेवा बहाली पास। निलंबन हटने तक सुरक्षित रखें।',
  es: 'Pase de reanudación. Consérvalo hasta necesitarlo para salir de una suspensión.',
  th: 'บัตรกลับมาเดินรถ เก็บไว้ใช้เมื่อถูกระงับการเดินรถ',
  fr: "Laissez-passer de reprise. Conservez-le pour sortir d'une suspension de service.",
  ar: 'تصريح الاستئناف. احتفظ به لاستخدامه عند إيقاف الخدمة',
  pt: 'Passe de retomada. Guarde-o para sair de uma suspensão de serviço.',
  it: 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.',
};

const BACK_3: EffectText = {
  en: 'Move back 3 stations along your recent trail.',
  ja: '通ってきた道を3駅分戻る。',
  'zh-CN': '沿途后退3站。',
  'zh-TW': '沿途後退3站。',
  ru: 'Вернитесь на 3 станции назад по маршруту.',
  de: 'Gehe 3 Stationen auf deiner Strecke zurück.',
  hi: 'अपने हाल के मार्ग पर 3 स्टेशन पीछे जाएँ।',
  es: 'Retrocede 3 estaciones por tu recorrido reciente.',
  th: 'ถอยกลับไปตามทางเดิม 3 ช่อง',
  fr: 'Reculez de 3 stations sur votre trajet récent.',
  ar: 'ارجع 3 محطات في الطريق الذي جئت منه',
  pt: 'Volte 3 estações pelo trajeto percorrido.',
  it: 'Torna indietro di 3 stazioni lungo il percorso fatto.',
};

const JAIL: EffectText = {
  en: 'Service Suspended.',
  ja: '運行停止。',
  'zh-CN': '暂停运营。',
  'zh-TW': '暫停營運。',
  ru: 'Движение приостановлено.',
  de: 'Betrieb ausgesetzt.',
  hi: 'सेवा निलंबित।',
  es: 'Servicio suspendido.',
  th: 'ระงับการเดินรถ',
  fr: 'Service suspendu.',
  ar: 'إيقاف الخدمة',
  pt: 'Serviço suspenso.',
  it: 'Servizio sospeso.',
};

/**
 * "Go to X" text. Each argument is the destination as the sentence needs it: zh with 站/码头,
 * ru and de with their preposition (на …, nach … / zum …), th with its สถานี/ท่าเรือ prefix, fr with
 * jusqu'à / jusqu'au, pt with an article where Portuguese needs one (o Monumento da Vitória), it
 * with its preposition (a Tha Chang, al Monumento della Vittoria).
 */
const gotoText = (
  en: string,
  ja: string,
  zhCN: string,
  zhTW: string,
  ru: string,
  de: string,
  hi: string,
  es: string,
  th: string,
  fr: string,
  ar: string,
  pt: string,
  it: string
): EffectText => ({
  en: `Advance to ${en}. Pay rent if operated by another player.`,
  ja: `${ja}へ移動する。運営社がいれば使用料を支払う。`,
  'zh-CN': `前往${zhCN}。如有运营方须支付使用费。`,
  'zh-TW': `前往${zhTW}。如有營運方須支付使用費。`,
  ru: `Перейдите ${ru}. Если есть оператор, заплатите сбор.`,
  de: `Rücke ${de} vor. Zahle Gebühr, falls vergeben.`,
  hi: `${hi} पर जाएँ। यदि किसी का है तो किराया दें।`,
  es: `Avanza hasta ${es}. Si tiene operador, paga la tarifa.`,
  th: `ไปที่${th} หากมีผู้เดินรถ ให้จ่ายค่าใช้สถานี`,
  fr: `Avancez ${fr}. S'il y a un exploitant, payez la redevance.`,
  ar: `انتقل إلى محطة ${ar}. إن كان لها مشغّل فادفع رسوم الاستخدام`,
  pt: `Avance até ${pt}. Se houver operadora, pague a taxa de uso.`,
  it: `Vai ${it}. Se ha un operatore, paga il canone d'uso.`,
});

const collect = (core: number): EffectText => {
  const a = baht(core);
  return {
    en: `Collect ${a.en}.`,
    ja: `${a.ja}を受け取る。`,
    'zh-CN': `获得${a['zh-CN']}。`,
    'zh-TW': `獲得${a['zh-TW']}。`,
    ru: `Получите ${a.ru}.`,
    de: `Erhalte ${a.de}.`,
    hi: `${a.hi} प्राप्त करें।`,
    es: `Cobra ${a.es}.`,
    th: `รับ ${a.th}`,
    fr: `Recevez ${a.fr}.`,
    ar: `احصل على ${a.ar}`,
    pt: `Receba ${a.pt}.`,
    it: `Ricevi ${a.it}.`,
  };
};

const pay = (core: number): EffectText => {
  const a = baht(core);
  return {
    en: `Pay ${a.en}.`,
    ja: `${a.ja}を支払う。`,
    'zh-CN': `支付${a['zh-CN']}。`,
    'zh-TW': `支付${a['zh-TW']}。`,
    ru: `Заплатите ${a.ru}.`,
    de: `Zahle ${a.de}.`,
    hi: `${a.hi} दें।`,
    es: `Paga ${a.es}.`,
    th: `จ่าย ${a.th}`,
    fr: `Payez ${a.fr}.`,
    ar: `ادفع ${a.ar}`,
    pt: `Pague ${a.pt}.`,
    it: `Paga ${a.it}.`,
  };
};

const payEach = (core: number): EffectText => {
  const a = baht(core);
  return {
    en: `Pay ${a.en} to every other operator.`,
    ja: `他の全運営社に${a.ja}ずつ支払う。`,
    'zh-CN': `向其他每位运营方支付${a['zh-CN']}。`,
    'zh-TW': `向其他每位營運方支付${a['zh-TW']}。`,
    ru: `Заплатите по ${a.ru} каждому другому оператору.`,
    de: `Zahle jedem anderen Betreiber ${a.de}.`,
    hi: `अन्य प्रत्येक ऑपरेटर को ${a.hi} दें।`,
    es: `Paga ${a.es} a cada otro operador.`,
    th: `จ่ายให้ผู้เดินรถรายอื่นรายละ ${a.th}`,
    fr: `Payez ${a.fr} à chaque autre exploitant.`,
    ar: `ادفع ${a.ar} لكل مشغّل آخر`,
    pt: `Pague ${a.pt} a cada outra operadora.`,
    it: `Paga ${a.it} a ciascun altro operatore.`,
  };
};

const collectEach = (core: number): EffectText => {
  const a = baht(core);
  return {
    en: `Collect ${a.en} from every other operator.`,
    ja: `他の全運営社から${a.ja}ずつ受け取る。`,
    'zh-CN': `向其他每位运营方收取${a['zh-CN']}。`,
    'zh-TW': `向其他每位營運方收取${a['zh-TW']}。`,
    ru: `Получите по ${a.ru} с каждого другого оператора.`,
    de: `Erhalte von jedem anderen Betreiber ${a.de}.`,
    hi: `अन्य प्रत्येक ऑपरेटर से ${a.hi} प्राप्त करें।`,
    es: `Cobra ${a.es} de cada otro operador.`,
    th: `รับจากผู้เดินรถรายอื่นรายละ ${a.th}`,
    fr: `Recevez ${a.fr} de chaque autre exploitant.`,
    ar: `احصل على ${a.ar} من كل مشغّل آخر`,
    pt: `Receba ${a.pt} de cada outra operadora.`,
    it: `Ricevi ${a.it} da ciascun altro operatore.`,
  };
};

const repairs = (perLevel: number, perComplex: number): EffectText => {
  const a = baht(perLevel);
  const b = baht(perComplex);
  return {
    en: `Pay ${a.en} per facility level and ${b.en} per complex.`,
    ja: `施設1段階ごとに${a.ja}、複合駅ごとに${b.ja}を支払う。`,
    'zh-CN': `每级设施支付${a['zh-CN']}，每座综合体支付${b['zh-CN']}。`,
    'zh-TW': `每級設施支付${a['zh-TW']}，每座綜合體支付${b['zh-TW']}。`,
    ru: `Заплатите ${a.ru} за уровень и ${b.ru} за комплекс.`,
    de: `Zahle ${a.de} pro Stufe und ${b.de} pro Komplex.`,
    hi: `प्रति स्तर ${a.hi} और प्रति कॉम्प्लेक्स ${b.hi} दें।`,
    es: `Paga ${a.es} por cada nivel de instalación y ${b.es} por cada complejo.`,
    th: `จ่ายระดับการพัฒนาละ ${a.th} และคอมเพล็กซ์ละ ${b.th}`,
    fr: `Payez ${a.fr} par niveau d'équipement et ${b.fr} par complexe.`,
    ar: `ادفع ${a.ar} عن كل مستوى تطوير و ${b.ar} عن كل مجمّع`,
    pt: `Pague ${a.pt} por nível de instalação e ${b.pt} por complexo.`,
    it: `Paga ${a.it} per livello di impianto e ${b.it} per complesso.`,
  };
};

/** Card entry: the effect text, then the title in en, ja, zh-CN, zh-TW, ru, de, hi, es, th, fr */
const card = (
  text: EffectText,
  en: string,
  ja: string,
  zhCN: string,
  zhTW: string,
  ru: string,
  de: string,
  hi: string,
  es: string,
  th: string,
  fr: string
): CardText => ({
  en: { title: en, text: text.en },
  ja: { title: ja, text: text.ja },
  'zh-CN': { title: zhCN, text: text['zh-CN'] },
  'zh-TW': { title: zhTW, text: text['zh-TW'] },
  ru: { title: ru, text: text.ru },
  de: { title: de, text: text.de },
  hi: { title: hi, text: text.hi },
  es: { title: es, text: text.es },
  th: { title: th, text: text.th },
  fr: { title: fr, text: text.fr },
});

export const BANGKOK_CARD_I18N: Record<string, CardText> = {
  'bkk-news-1': card(
    SETTLE,
    'Songkran Holiday Special Service',
    'ソンクラーン連休の特別運行',
    '宋干节假期特别运营',
    '宋干節連假特別營運',
    'Особое движение в праздник Сонгкран',
    'Sonderverkehr zu Songkran',
    'सोंगक्रान अवकाश विशेष सेवा',
    'Servicio especial por Songkran',
    'เดินรถพิเศษช่วงวันหยุดสงกรานต์',
    'Service spécial des congés de Songkran'
  ),
  'bkk-news-2': card(
    gotoText('Tha Chang', 'ターチャーン', '塔昌码头', '塔昌碼頭', 'на Тхачанг', 'nach Tha Chang', 'था चांग', 'Tha Chang', 'ท่าเรือท่าช้าง', "jusqu'à l'embarcadère Tha Chang", 'تا تشانغ', 'Tha Chang', 'a Tha Chang'),
    'Rattanakosin Heritage Festival',
    'ラッタナコーシン文化遺産祭',
    '拉达那哥欣文化遗产节',
    '拉達那哥欣文化遺產節',
    'Фестиваль наследия Раттанакосина',
    'Rattanakosin-Kulturerbefest',
    'रत्तनकोसिन विरासत उत्सव',
    'Festival del patrimonio de Rattanakosin',
    'เทศกาลมรดกวัฒนธรรมรัตนโกสินทร์',
    'Festival du patrimoine de Rattanakosin'
  ),
  'bkk-news-3': card(
    gotoText('Victory Monument', '戦勝記念塔', '胜利纪念碑站', '勝利紀念碑站', 'к Монументу Победы', 'zum Siegesdenkmal', 'विक्ट्री मॉन्यूमेंट', 'el Monumento a la Victoria', 'สถานีอนุสาวรีย์ชัยสมรภูมิ', "jusqu'au Monument de la Victoire", 'نصب النصر', 'o Monumento da Vitória', 'al Monumento della Vittoria'),
    'Victory Monument Van Stop Relocated',
    '戦勝記念塔の乗合バン乗り場移転',
    '胜利纪念碑小巴站迁移',
    '勝利紀念碑小巴站遷移',
    'Перенос стоянки маршруток у Монумента Победы',
    'Minibus-Haltestelle am Siegesdenkmal verlegt',
    'विक्ट्री मॉन्यूमेंट वैन स्टॉप स्थानांतरित',
    'Traslado de la parada de furgonetas del Monumento a la Victoria',
    'ย้ายจุดจอดรถตู้อนุสาวรีย์ชัยสมรภูมิ',
    'Les minibus du Monument de la Victoire déménagent'
  ),
  'bkk-news-4': card(
    NEAREST_HUB,
    'Monsoon Downpour Floods the Tracks',
    '雨季の集中豪雨で線路冠水',
    '雨季暴雨致轨道淹水',
    '雨季暴雨致軌道淹水',
    'Муссонный ливень затопил пути',
    'Monsunregen setzt Gleise unter Wasser',
    'मानसूनी बारिश से ट्रैक जलमग्न',
    'Lluvias monzónicas inundan las vías',
    'ฝนมรสุมกระหน่ำจนรางถูกน้ำท่วม',
    'Une averse de mousson inonde les voies'
  ),
  'bkk-news-5': card(
    NEAREST_HUB,
    'PM2.5 Alert Adds Extra Trains',
    'PM2.5警報で公共交通を増便',
    'PM2.5预警公共交通加班',
    'PM2.5預警大眾運輸加班',
    'Тревога по PM2.5: дополнительные поезда',
    'Feinstaubalarm: Zusatzzüge im Einsatz',
    'PM2.5 अलर्ट पर अतिरिक्त ट्रेनें',
    'Alerta de PM2.5: más trenes en servicio',
    'เตือนภัยฝุ่น PM2.5 เพิ่มเที่ยวรถสาธารณะ',
    "Trains supplémentaires pour l'alerte PM2,5"
  ),
  'bkk-news-6': card(
    NEAREST_LANDMARK,
    'Loy Krathong Lantern Festival',
    'ロイクラトン灯籠祭り',
    '水灯节',
    '水燈節',
    'Фестиваль фонариков Лойкратхонг',
    'Loy-Krathong-Lichterfest',
    'लोय क्राथोंग दीप उत्सव',
    'Festival de las luces de Loy Krathong',
    'เทศกาลลอยกระทง',
    'Fête des lanternes de Loy Krathong'
  ),
  'bkk-news-7': card(
    collect(50),
    'Chatuchak Weekend Market Ad Deal',
    'チャトゥチャック・ウィークエンドマーケット広告契約',
    '乍都乍周末市场广告签约',
    '乍都乍週末市集廣告簽約',
    'Рекламный контракт с рынком Чатучак',
    'Werbevertrag mit dem Chatuchak-Wochenendmarkt',
    'चतुचक वीकेंड मार्केट विज्ञापन अनुबंध',
    'Contrato publicitario con el mercado de Chatuchak',
    'สัญญาโฆษณาตลาดนัดจตุจักร',
    'Contrat publicitaire au marché de Chatuchak'
  ),
  'bkk-news-8': card(
    FREE_CARD,
    'Platform Screen Door Campaign Award',
    'ホームドア安全キャンペーン表彰',
    '站台安全门宣传表彰',
    '月台安全門宣導表揚',
    'Награда за кампанию платформенных дверей',
    'Preis für die Bahnsteigtür-Kampagne',
    'प्लेटफ़ॉर्म स्क्रीन डोर अभियान सम्मान',
    'Premio a la campaña de puertas de andén',
    'รางวัลรณรงค์ประตูกั้นชานชาลา',
    'Prix de la campagne des façades de quai'
  ),
  'bkk-news-9': card(
    BACK_3,
    'Flooded Roads Divert the Shuttle Bus',
    '道路冠水で振替バス迂回',
    '道路积水接驳巴士绕行',
    '道路積水接駁巴士繞行',
    'Затопленные улицы: объезд автобусов',
    'Überflutete Straßen: Ersatzbus-Umleitung',
    'जलभराव से शटल बस डायवर्ज़न',
    'Calles inundadas desvían el autobús lanzadera',
    'ถนนน้ำท่วม รถชัตเทิลต้องอ้อม',
    'Routes inondées, navette de bus déviée'
  ),
  'bkk-news-10': card(
    JAIL,
    'Signal Failure Halts Service',
    '信号故障で運転見合わせ',
    '信号故障暂停运营',
    '號誌故障暫停營運',
    'Сбой сигнализации остановил движение',
    'Signalstörung legt Betrieb lahm',
    'सिग्नल ख़राबी से सेवा ठप',
    'Fallo de señales detiene el servicio',
    'ระบบอาณัติสัญญาณขัดข้อง หยุดเดินรถ',
    'Panne de signalisation, trafic interrompu'
  ),
  'bkk-news-11': card(
    repairs(25, 100),
    'Rainy Season Drainage Pump Upgrade',
    '雨季に備えた排水ポンプ増設',
    '雨季排水泵扩容',
    '雨季排水泵擴充',
    'Новые дренажные насосы к сезону дождей',
    'Zusätzliche Entwässerungspumpen für die Regenzeit',
    'वर्षा ऋतु हेतु जल निकासी पंप विस्तार',
    'Nuevas bombas de drenaje para la temporada de lluvias',
    'เพิ่มเครื่องสูบน้ำรับฤดูฝน',
    'Modernisation des pompes de drainage pour la saison des pluies'
  ),
  'bkk-news-12': card(
    gotoText('Bang Sue', 'バーンスー', '挽赐站', '挽賜站', 'на Бангсы', 'nach Bang Sue', 'बांग सू', 'Bang Sue', 'สถานีบางซื่อ', "jusqu'à Bang Sue", 'بانغ سو', 'Bang Sue', 'a Bang Sue'),
    'More Long-Distance Trains at Krung Thep Aphiwat',
    'クルンテープ・アピワットの長距離列車増発',
    '阿皮瓦中央车站长途列车加开',
    '阿皮瓦中央車站長途列車加開',
    'Больше поездов дальнего следования на Крунгтхеп Апхиват',
    'Mehr Fernzüge ab Krung Thep Aphiwat',
    'क्रुंग थेप अफ़िवात से अधिक लंबी दूरी की ट्रेनें',
    'Más trenes de larga distancia en Krung Thep Aphiwat',
    'เพิ่มขบวนรถไฟทางไกลที่สถานีกลางกรุงเทพอภิวัฒน์',
    'Plus de trains grandes lignes à Krung Thep Aphiwat'
  ),
  'bkk-news-13': card(
    gotoText('Wat Mangkon', 'ワットマンコン', '龙莲寺站', '龍蓮寺站', 'на Ват Мангкон', 'nach Wat Mangkon', 'वाट मंगकोन', 'Wat Mangkon', 'สถานีวัดมังกร', "jusqu'à Wat Mangkon", 'وات مانغكون', 'Wat Mangkon', 'a Wat Mangkon'),
    'Yaowarat Chinese New Year Parade',
    'ヤワラートの春節パレード',
    '耀华力春节游行',
    '耀華力春節遊行',
    'Парад Китайского Нового года на Яоварат',
    'Chinesische Neujahrsparade in Yaowarat',
    'याओवारात चीनी नववर्ष परेड',
    'Desfile del Año Nuevo chino en Yaowarat',
    'ขบวนแห่ตรุษจีนเยาวราช',
    'Défilé du Nouvel An chinois à Yaowarat'
  ),
  'bkk-news-14': card(
    collect(150),
    'Flood Prevention Grant',
    '洪水防災補助金',
    '防洪减灾补贴',
    '防洪減災補貼',
    'Грант на защиту от наводнений',
    'Förderung für Hochwasserschutz',
    'बाढ़ रोकथाम अनुदान',
    'Subvención contra inundaciones',
    'เงินอุดหนุนป้องกันน้ำท่วม',
    'Subvention contre les inondations'
  ),
  'bkk-news-15': card(
    payEach(50),
    'Elected Regional Transit Council Chair',
    '首都圏交通協議会議長選出',
    '当选都市圈交通协会主席',
    '當選都會區交通協會主席',
    'Избран главой регионального транспортного совета',
    'Vorsitz im regionalen Verkehrsrat',
    'क्षेत्रीय परिवहन परिषद अध्यक्ष निर्वाचित',
    'Elegido presidente del consejo regional de transporte',
    'ได้รับเลือกเป็นประธานสภาการขนส่งกรุงเทพฯ และปริมณฑล',
    'Élu président du conseil régional des transports'
  ),
  'bkk-news-16': card(
    pay(15),
    'Fare Evasion Fine',
    '無賃乗車の過料',
    '逃票违规罚款',
    '逃票違規罰款',
    'Штраф за безбилетный проезд',
    'Bußgeld wegen Schwarzfahrens',
    'बिना टिकट यात्रा जुर्माना',
    'Multa por evasión de tarifa',
    'ค่าปรับเลี่ยงค่าโดยสาร',
    'Amende pour fraude'
  ),
  'bkk-notice-1': card(
    SETTLE,
    'Fare Restructuring Approved',
    '運賃体系改定認可',
    '票价体系调整获批',
    '票價體系調整獲批',
    'Новая тарифная система утверждена',
    'Tarifreform genehmigt',
    'किराया ढाँचा संशोधन स्वीकृत',
    'Reforma tarifaria aprobada',
    'อนุมัติปรับโครงสร้างค่าโดยสาร',
    'Restructuration tarifaire approuvée'
  ),
  'bkk-notice-2': card(
    collect(200),
    'Integrated Transit Card Settlement Rebate',
    '交通カード統合精算の還付',
    '交通卡统一结算返还',
    '交通卡整合結算返還',
    'Возврат по единой транспортной карте',
    'Rückerstattung aus der Verkehrskarten-Abrechnung',
    'एकीकृत ट्रांज़िट कार्ड निपटान वापसी',
    'Reembolso de la liquidación de la tarjeta de transporte',
    'เงินคืนจากระบบตั๋วร่วม',
    'Remise sur la compensation de la carte de transport intégrée'
  ),
  'bkk-notice-3': card(
    pay(50),
    'System-wide Safety Inspection',
    '全線精密安全点検',
    '全线精密安全检查',
    '全線精密安全檢查',
    'Проверка безопасности всей сети',
    'Netzweite Sicherheitsprüfung',
    'सभी लाइनों का गहन सुरक्षा निरीक्षण',
    'Inspección de seguridad de toda la red',
    'ตรวจความปลอดภัยทุกสายอย่างละเอียด',
    'Inspection de sécurité sur tout le réseau'
  ),
  'bkk-notice-4': card(
    collect(50),
    'Station Retail Lease Sale',
    '駅構内商業賃借権売却',
    '车站商业租赁权出让',
    '車站商業租賃權出讓',
    'Продажа аренды торговых площадей',
    'Verkauf von Ladenmietrechten',
    'स्टेशन खुदरा पट्टा बिक्री',
    'Venta de concesiones comerciales',
    'ขายสิทธิ์เช่าพื้นที่ร้านค้าในสถานี',
    'Vente de baux commerciaux en station'
  ),
  'bkk-notice-5': card(
    FREE_CARD,
    'Zero-Incident Commendation',
    '無事故安全表彰',
    '安全生产标兵表彰',
    '安全生產標兵表彰',
    'Благодарность за безаварийность',
    'Auszeichnung für Unfallfreiheit',
    'शून्य-दुर्घटना प्रशस्ति पत्र',
    'Mención por cero incidentes',
    'รางวัลความปลอดภัยไร้อุบัติเหตุ',
    'Distinction zéro incident'
  ),
  'bkk-notice-6': card(
    JAIL,
    'Special Safety Audit',
    '特別安全監査',
    '专项安全督查',
    '專項安全督查',
    'Специальная проверка безопасности',
    'Sonderprüfung der Sicherheit',
    'विशेष सुरक्षा ऑडिट',
    'Auditoría especial de seguridad',
    'ตรวจสอบความปลอดภัยเป็นกรณีพิเศษ',
    'Audit spécial de sécurité'
  ),
  'bkk-notice-7': card(
    collect(100),
    'Tourist Pass Revenue Share',
    '観光パス収益配分',
    '旅游通票收益分成',
    '旅遊通票收益分成',
    'Доля от туристических проездных',
    'Anteil an Touristenpässen',
    'टूरिस्ट पास राजस्व हिस्सा',
    'Reparto del abono turístico',
    'ส่วนแบ่งรายได้บัตรท่องเที่ยว',
    'Part des recettes du pass touristique'
  ),
  'bkk-notice-8': card(
    collect(20),
    'Energy Savings Rebate',
    '省エネ還付金',
    '节能返还',
    '節能返還',
    'Возврат за энергосбережение',
    'Energiespar-Rückerstattung',
    'ऊर्जा बचत रिबेट',
    'Reembolso por ahorro energético',
    'เงินคืนจากการประหยัดพลังงาน',
    "Remise pour économies d'énergie"
  ),
  'bkk-notice-9': card(
    collectEach(10),
    'Skytrain Opening Anniversary (1999)',
    '1999年スカイトレイン開業記念日',
    '1999年空铁开通纪念日',
    '1999年空鐵通車紀念日',
    'Годовщина открытия скайтрейна (1999)',
    'Jahrestag der Skytrain-Eröffnung (1999)',
    'स्काईट्रेन उद्घाटन (1999) की वर्षगाँठ',
    'Aniversario de la apertura del Skytrain (1999)',
    'วันครบรอบเปิดเดินรถไฟฟ้าสายแรก (พ.ศ. 2542)',
    "Anniversaire de l'ouverture du Skytrain (1999)"
  ),
  'bkk-notice-10': card(
    collect(100),
    'Transit Insurance Maturity',
    '鉄道保険満期金',
    '轨交保险到期赔付',
    '軌交保險到期理賠',
    'Выплата по страховке',
    'Ablauf der Verkehrsversicherung',
    'परिवहन बीमा परिपक्वता',
    'Vencimiento del seguro ferroviario',
    'รับเงินครบกำหนดประกันภัยระบบราง',
    "Échéance de l'assurance transport"
  ),
  'bkk-notice-11': card(
    pay(100),
    'Hua Lamphong Station Preservation',
    'フアランポーン駅保存工事',
    '华南蓬站保护工程',
    '華南蓬站保護工程',
    'Реставрация вокзала Хуалампхонг',
    'Erhalt des Bahnhofs Hua Lamphong',
    'हुआ लाम्फोंग स्टेशन का संरक्षण',
    'Conservación de la estación de Hua Lamphong',
    'งานอนุรักษ์สถานีหัวลำโพง',
    'Préservation de la gare de Hua Lamphong'
  ),
  'bkk-notice-12': card(
    pay(50),
    'Train Operator Training',
    '運転士養成研修',
    '司机培训课程',
    '司機培訓課程',
    'Обучение машинистов',
    'Ausbildung der Triebfahrzeugführer',
    'ट्रेन चालक प्रशिक्षण',
    'Formación de maquinistas',
    'ฝึกอบรมพนักงานขับรถไฟฟ้า',
    'Formation des conducteurs'
  ),
  'bkk-notice-13': card(
    collect(25),
    'Overnight Service Advisory Fee',
    '深夜運行諮問料',
    '夜间运营咨询费',
    '夜間營運諮詢費',
    'Консультация по ночному движению',
    'Honorar für Nachtverkehrsberatung',
    'रात्रि सेवा परामर्श शुल्क',
    'Honorarios de asesoría nocturna',
    'ค่าที่ปรึกษาการเดินรถกลางคืน',
    'Honoraires de conseil sur le service de nuit'
  ),
  'bkk-notice-14': card(
    repairs(40, 115),
    'Elevators at Every Station Order',
    '全駅エレベーター設置命令',
    '全站加装电梯令',
    '全站加裝電梯令',
    'Предписание установить лифты на всех станциях',
    'Anordnung: Aufzüge an allen Stationen',
    'सभी स्टेशनों पर लिफ़्ट लगाने का आदेश',
    'Orden de ascensores en todas las estaciones',
    'คำสั่งติดตั้งลิฟต์ทุกสถานี',
    'Ascenseurs obligatoires dans chaque station'
  ),
  'bkk-notice-15': card(
    collect(10),
    'Most Beautiful Station Runner-up',
    '美しい駅評価2位',
    '最美车站评选第二名',
    '最美車站評選第二名',
    '2-е место в конкурсе красивых станций',
    '2. Platz: schönster Bahnhof',
    'सबसे सुंदर स्टेशन उपविजेता',
    '2.º puesto a la estación más bella',
    'รองชนะเลิศสถานีสวยงาม',
    '2e place de la plus belle station'
  ),
  'bkk-notice-16': card(
    collect(100),
    'Transit Fund Rebate',
    '交通基金返還',
    '交通基金返还',
    '交通基金返還',
    'Возврат из фонда транспорта',
    'Rückzahlung aus dem Verkehrsfonds',
    'परिवहन निधि वापसी',
    'Reembolso del fondo de transporte',
    'เงินคืนจากกองทุนขนส่ง',
    'Remboursement du fonds des transports'
  ),
};

// ---- Arabic (ar) ----------------------------------------------------------------------------
const AR_STATIONS: Record<string, string | readonly [string, string]> = {
  tha_phra: 'تا فرا',
  fai_chai: 'فاي تشاي',
  bang_yi_khan: 'بانغ يي خان',
  bang_phlat: 'بانغ فلات',
  bang_pho: ['بانغ فو', 'بانغ فو · رصيف بانغ فو'],
  tao_poon: 'تاو بون',
  bang_sue: ['بانغ سو', 'بانغ سو · محطة كرونغ ثيب أفيوات المركزية'],
  kamphaeng_phet: 'كامفينغ فيت',
  chatuchak_park: ['حديقة تشاتوتشاك', 'حديقة تشاتوتشاك · مو تشيت'],
  lat_phrao: 'لات فراو',
  sutthisan: 'سوتيسان',
  huai_khwang: 'هواي خوانغ',
  tcc: 'المركز الثقافي التايلندي',
  phra_ram_9: 'فرا رام 9',
  phetchaburi: ['فيتشابوري', 'فيتشابوري · ماكاسان'],
  sukhumvit: ['سوخومفيت', 'سوخومفيت · أسوك'],
  qsncc: ['مركز سيريكيت للمؤتمرات', 'مركز الملكة سيريكيت الوطني للمؤتمرات'],
  lumphini: 'لومبيني',
  si_lom: ['سي لوم', 'سي لوم · سالا دينغ'],
  sam_yan: 'سام يان',
  hua_lamphong: 'هوا لامفونغ',
  wat_mangkon: 'وات مانغكون',
  sanam_chai: 'سانام تشاي',
  itsaraphap: 'إتسارافاب',
  ari: 'آري',
  victory_monument: 'نصب النصر',
  phaya_thai: 'فايا تاي',
  siam: 'سيام',
  chit_lom: 'تشيت لوم',
  nana: 'نانا',
  ratchadamri: 'راتشادامري',
  chong_nonsi: 'تشونغ نونسي',
  surasak: 'سوراساك',
  saphan_taksin: ['سافان تاكسين', 'سافان تاكسين · رصيف ساتون'],
  krung_thon_buri: 'كرونغ ثون بوري',
  wongwian_yai: 'وونغويان ياي',
  talat_phlu: 'تالات فلو',
  bang_wa: 'بانغ وا',
  ratchaprarop: 'راتشابراروب',
  thewet: ['ثيويت', 'رصيف ثيويت'],
  phra_arthit: ['فرا أتيت', 'رصيف فرا أتيت'],
  tha_chang: ['تا تشانغ', 'رصيف تا تشانغ · القصر الكبير'],
  tha_tien: ['تا تيان', 'رصيف تا تيان'],
  ratchawong: ['راتشاوونغ', 'رصيف راتشاوونغ'],
  si_phraya: ['سي فرايا', 'رصيف سي فرايا'],
  charan_13: 'تشاران 13',
  bang_khun_non: 'بانغ خون نون',
  sirindhorn: 'سيريندهورن',
  bang_o: 'بانغ أو',
  phahon_yothin: 'فاهون يوثين',
  ratchadaphisek: 'راتشادافيسيك',
  khlong_toei: 'كلونغ توي',
  sam_yot: 'سام يوت',
  bang_phai: 'بانغ فاي',
  saphan_khwai: 'سافان خواي',
  sanam_pao: 'سانام باو',
  ratchathewi: 'راتشاتيوي',
  phloen_chit: 'فلوين تشيت',
  saint_louis: 'سانت لويس',
  pho_nimit: 'فو نيميت',
  wutthakat: 'ووتاكات',
  sang_hi: 'سانغ هي',
};
const AR_CARDS: Record<string, readonly [string, string]> = {
  'bkk-news-1': ['تشغيل خاص في عطلة سونغكران', SETTLE.ar],
  'bkk-news-2': ['مهرجان تراث راتاناكوسين', 'انتقل إلى محطة تا تشانغ. إن كان لها مشغّل فادفع رسوم الاستخدام'],
  'bkk-news-3': ['نقل موقف الحافلات الصغيرة عند نصب النصر', 'انتقل إلى محطة نصب النصر. إن كان لها مشغّل فادفع رسوم الاستخدام'],
  'bkk-news-4': ['أمطار موسمية غزيرة تُغرق القضبان', NEAREST_HUB.ar],
  'bkk-news-5': ['إنذار PM2.5 يضيف قطارات إضافية', NEAREST_HUB.ar],
  'bkk-news-6': ['مهرجان فوانيس لوي كراثونغ', NEAREST_LANDMARK.ar],
  'bkk-news-7': ['عقد إعلاني مع سوق تشاتوتشاك الأسبوعي', collect(50).ar],
  'bkk-news-8': ['جائزة حملة الأبواب الحاجبة على الأرصفة', FREE_CARD.ar],
  'bkk-news-9': ['طرق غارقة تحوّل مسار الحافلة المكوكية', BACK_3.ar],
  'bkk-news-10': ['عطل في الإشارات يوقف الخدمة', JAIL.ar],
  'bkk-news-11': ['تحديث مضخات التصريف لموسم الأمطار', repairs(25, 100).ar],
  'bkk-news-12': ['مزيد من قطارات المسافات الطويلة في كرونغ ثيب أفيوات', 'انتقل إلى محطة بانغ سو. إن كان لها مشغّل فادفع رسوم الاستخدام'],
  'bkk-news-13': ['موكب رأس السنة الصينية في ياوارات', 'انتقل إلى محطة وات مانغكون. إن كان لها مشغّل فادفع رسوم الاستخدام'],
  'bkk-news-14': ['منحة الوقاية من الفيضانات', collect(150).ar],
  'bkk-news-15': ['انتخابك رئيسًا لمجلس النقل الإقليمي', payEach(50).ar],
  'bkk-news-16': ['غرامة التهرب من دفع الأجرة', pay(15).ar],
  'bkk-notice-1': ['إقرار إعادة هيكلة الأجور', SETTLE.ar],
  'bkk-notice-2': ['استرداد تسوية بطاقة النقل الموحدة', collect(200).ar],
  'bkk-notice-3': ['فحص سلامة شامل للشبكة', pay(50).ar],
  'bkk-notice-4': ['بيع عقود إيجار المتاجر في المحطات', collect(50).ar],
  'bkk-notice-5': ['تنويه لانعدام الحوادث', FREE_CARD.ar],
  'bkk-notice-6': ['تدقيق سلامة خاص', JAIL.ar],
  'bkk-notice-7': ['حصة من إيرادات بطاقة السياح', collect(100).ar],
  'bkk-notice-8': ['استرداد توفير الطاقة', collect(20).ar],
  'bkk-notice-9': ['ذكرى افتتاح سكاي ترين (1999)', collectEach(10).ar],
  'bkk-notice-10': ['استحقاق تأمين النقل', collect(100).ar],
  'bkk-notice-11': ['صون محطة هوا لامفونغ', pay(100).ar],
  'bkk-notice-12': ['تدريب سائقي القطارات', pay(50).ar],
  'bkk-notice-13': ['رسوم استشارات الخدمة الليلية', collect(25).ar],
  'bkk-notice-14': ['أمر بتركيب مصاعد في كل المحطات', repairs(40, 115).ar],
  'bkk-notice-15': ['وصيف جائزة أجمل محطة', collect(10).ar],
  'bkk-notice-16': ['استرداد من صندوق النقل', collect(100).ar],
};
addLocaleStationNames(BANGKOK_STATION_I18N, 'ar', AR_STATIONS, 'bangkok');
addLocaleCards(BANGKOK_CARD_I18N, 'ar', AR_CARDS, 'bangkok');

// ---- Portuguese (pt) ------------------------------------------------------------------------
const PT_STATIONS: Record<string, string | readonly [string, string]> = {
  tha_phra: 'Tha Phra',
  fai_chai: 'Fai Chai',
  bang_yi_khan: 'Bang Yi Khan',
  bang_phlat: 'Bang Phlat',
  bang_pho: ['Bang Pho', 'Bang Pho · Píer Bang Pho'],
  tao_poon: 'Tao Poon',
  bang_sue: ['Bang Sue', 'Bang Sue · Estação Central Krung Thep Aphiwat'],
  kamphaeng_phet: 'Kamphaeng Phet',
  chatuchak_park: ['Parque Chatuchak', 'Parque Chatuchak · Mo Chit'],
  lat_phrao: 'Lat Phrao',
  sutthisan: 'Sutthisan',
  huai_khwang: 'Huai Khwang',
  tcc: 'Centro Cultural da Tailândia',
  phra_ram_9: 'Phra Ram 9',
  phetchaburi: ['Phetchaburi', 'Phetchaburi · Makkasan'],
  sukhumvit: ['Sukhumvit', 'Sukhumvit · Asok'],
  qsncc: ['Centro de Convenções Sirikit', 'Centro Nacional de Convenções Rainha Sirikit'],
  lumphini: 'Lumphini',
  si_lom: ['Si Lom', 'Si Lom · Sala Daeng'],
  sam_yan: 'Sam Yan',
  hua_lamphong: 'Hua Lamphong',
  wat_mangkon: 'Wat Mangkon',
  sanam_chai: 'Sanam Chai',
  itsaraphap: 'Itsaraphap',
  ari: 'Ari',
  victory_monument: 'Monumento da Vitória',
  phaya_thai: 'Phaya Thai',
  siam: 'Siam',
  chit_lom: 'Chit Lom',
  nana: 'Nana',
  ratchadamri: 'Ratchadamri',
  chong_nonsi: 'Chong Nonsi',
  surasak: 'Surasak',
  saphan_taksin: ['Saphan Taksin', 'Saphan Taksin · Píer Sathorn'],
  krung_thon_buri: 'Krung Thon Buri',
  wongwian_yai: 'Wongwian Yai',
  talat_phlu: 'Talat Phlu',
  bang_wa: 'Bang Wa',
  ratchaprarop: 'Ratchaprarop',
  thewet: ['Thewet', 'Píer Thewet'],
  phra_arthit: ['Phra Arthit', 'Píer Phra Arthit'],
  tha_chang: ['Tha Chang', 'Píer Tha Chang · Grande Palácio'],
  tha_tien: ['Tha Tien', 'Píer Tha Tien'],
  ratchawong: ['Ratchawong', 'Píer Ratchawong'],
  si_phraya: ['Si Phraya', 'Píer Si Phraya'],
  charan_13: 'Charan 13',
  bang_khun_non: 'Bang Khun Non',
  sirindhorn: 'Sirindhorn',
  bang_o: 'Bang O',
  phahon_yothin: 'Phahon Yothin',
  ratchadaphisek: 'Ratchadaphisek',
  khlong_toei: 'Khlong Toei',
  sam_yot: 'Sam Yot',
  bang_phai: 'Bang Phai',
  saphan_khwai: 'Saphan Khwai',
  sanam_pao: 'Sanam Pao',
  ratchathewi: 'Ratchathewi',
  phloen_chit: 'Phloen Chit',
  saint_louis: 'Saint Louis',
  pho_nimit: 'Pho Nimit',
  wutthakat: 'Wutthakat',
  sang_hi: 'Sang Hi',
};
const PT_CARDS: Record<string, readonly [string, string]> = {
  'bkk-news-1': ['Serviço especial no feriado do Songkran', SETTLE.pt],
  'bkk-news-2': ['Festival do patrimônio de Rattanakosin', 'Avance até Tha Chang. Se houver operadora, pague a taxa de uso.'],
  'bkk-news-3': ['Ponto das vans do Monumento da Vitória muda de lugar', 'Avance até o Monumento da Vitória. Se houver operadora, pague a taxa de uso.'],
  'bkk-news-4': ['Chuva de monção inunda os trilhos', NEAREST_HUB.pt],
  'bkk-news-5': ['Alerta de PM2,5 coloca mais trens em circulação', NEAREST_HUB.pt],
  'bkk-news-6': ['Festival das lanternas de Loy Krathong', NEAREST_LANDMARK.pt],
  'bkk-news-7': ['Contrato publicitário com a feira de Chatuchak', collect(50).pt],
  'bkk-news-8': ['Prêmio da campanha de portas de plataforma', FREE_CARD.pt],
  'bkk-news-9': ['Ruas alagadas desviam o ônibus de ligação', BACK_3.pt],
  'bkk-news-10': ['Falha de sinalização interrompe o serviço', JAIL.pt],
  'bkk-news-11': ['Novas bombas de drenagem para a estação chuvosa', repairs(25, 100).pt],
  'bkk-news-12': ['Mais trens de longa distância em Krung Thep Aphiwat', 'Avance até Bang Sue. Se houver operadora, pague a taxa de uso.'],
  'bkk-news-13': ['Desfile do Ano-Novo Chinês em Yaowarat', 'Avance até Wat Mangkon. Se houver operadora, pague a taxa de uso.'],
  'bkk-news-14': ['Subsídio contra enchentes', collect(150).pt],
  'bkk-news-15': ['Eleito presidente do conselho regional de transportes', payEach(50).pt],
  'bkk-news-16': ['Multa por evasão de tarifa', pay(15).pt],
  'bkk-notice-1': ['Reestruturação tarifária aprovada', SETTLE.pt],
  'bkk-notice-2': ['Reembolso da compensação do cartão de transporte integrado', collect(200).pt],
  'bkk-notice-3': ['Inspeção de segurança em toda a rede', pay(50).pt],
  'bkk-notice-4': ['Venda de concessões comerciais nas estações', collect(50).pt],
  'bkk-notice-5': ['Menção honrosa por zero incidentes', FREE_CARD.pt],
  'bkk-notice-6': ['Auditoria especial de segurança', JAIL.pt],
  'bkk-notice-7': ['Participação na receita do passe turístico', collect(100).pt],
  'bkk-notice-8': ['Reembolso por economia de energia', collect(20).pt],
  'bkk-notice-9': ['Aniversário da inauguração do Skytrain (1999)', collectEach(10).pt],
  'bkk-notice-10': ['Vencimento do seguro de transporte', collect(100).pt],
  'bkk-notice-11': ['Preservação da estação Hua Lamphong', pay(100).pt],
  'bkk-notice-12': ['Treinamento de condutores', pay(50).pt],
  'bkk-notice-13': ['Honorários de consultoria do serviço noturno', collect(25).pt],
  'bkk-notice-14': ['Ordem de elevadores em todas as estações', repairs(40, 115).pt],
  'bkk-notice-15': ['Segundo lugar de estação mais bonita', collect(10).pt],
  'bkk-notice-16': ['Reembolso do fundo de transporte', collect(100).pt],
};
addLocaleStationNames(BANGKOK_STATION_I18N, 'pt', PT_STATIONS, 'bangkok');
addLocaleCards(BANGKOK_CARD_I18N, 'pt', PT_CARDS, 'bangkok');

// ---- Italian (it) ---------------------------------------------------------------------------
const IT_STATIONS: Record<string, string | readonly [string, string]> = {
  tha_phra: 'Tha Phra',
  fai_chai: 'Fai Chai',
  bang_yi_khan: 'Bang Yi Khan',
  bang_phlat: 'Bang Phlat',
  bang_pho: ['Bang Pho', 'Bang Pho · Molo Bang Pho'],
  tao_poon: 'Tao Poon',
  bang_sue: ['Bang Sue', 'Bang Sue · Stazione Centrale Krung Thep Aphiwat'],
  kamphaeng_phet: 'Kamphaeng Phet',
  chatuchak_park: ['Parco Chatuchak', 'Parco Chatuchak · Mo Chit'],
  lat_phrao: 'Lat Phrao',
  sutthisan: 'Sutthisan',
  huai_khwang: 'Huai Khwang',
  tcc: 'Centro culturale thailandese',
  phra_ram_9: 'Phra Ram 9',
  phetchaburi: ['Phetchaburi', 'Phetchaburi · Makkasan'],
  sukhumvit: ['Sukhumvit', 'Sukhumvit · Asok'],
  qsncc: ['Centro congressi Sirikit', 'Centro congressi nazionale Regina Sirikit'],
  lumphini: 'Lumphini',
  si_lom: ['Si Lom', 'Si Lom · Sala Daeng'],
  sam_yan: 'Sam Yan',
  hua_lamphong: 'Hua Lamphong',
  wat_mangkon: 'Wat Mangkon',
  sanam_chai: 'Sanam Chai',
  itsaraphap: 'Itsaraphap',
  ari: 'Ari',
  victory_monument: 'Monumento della Vittoria',
  phaya_thai: 'Phaya Thai',
  siam: 'Siam',
  chit_lom: 'Chit Lom',
  nana: 'Nana',
  ratchadamri: 'Ratchadamri',
  chong_nonsi: 'Chong Nonsi',
  surasak: 'Surasak',
  saphan_taksin: ['Saphan Taksin', 'Saphan Taksin · Molo Sathorn'],
  krung_thon_buri: 'Krung Thon Buri',
  wongwian_yai: 'Wongwian Yai',
  talat_phlu: 'Talat Phlu',
  bang_wa: 'Bang Wa',
  ratchaprarop: 'Ratchaprarop',
  thewet: ['Thewet', 'Molo Thewet'],
  phra_arthit: ['Phra Arthit', 'Molo Phra Arthit'],
  tha_chang: ['Tha Chang', 'Molo Tha Chang · Grande Palazzo Reale'],
  tha_tien: ['Tha Tien', 'Molo Tha Tien'],
  ratchawong: ['Ratchawong', 'Molo Ratchawong'],
  si_phraya: ['Si Phraya', 'Molo Si Phraya'],
  charan_13: 'Charan 13',
  bang_khun_non: 'Bang Khun Non',
  sirindhorn: 'Sirindhorn',
  bang_o: 'Bang O',
  phahon_yothin: 'Phahon Yothin',
  ratchadaphisek: 'Ratchadaphisek',
  khlong_toei: 'Khlong Toei',
  sam_yot: 'Sam Yot',
  bang_phai: 'Bang Phai',
  saphan_khwai: 'Saphan Khwai',
  sanam_pao: 'Sanam Pao',
  ratchathewi: 'Ratchathewi',
  phloen_chit: 'Phloen Chit',
  saint_louis: 'Saint Louis',
  pho_nimit: 'Pho Nimit',
  wutthakat: 'Wutthakat',
  sang_hi: 'Sang Hi',
};
const IT_CARDS: Record<string, readonly [string, string]> = {
  'bkk-news-1': ['Servizio speciale per le feste di Songkran', SETTLE.it],
  'bkk-news-2': ['Festival del patrimonio di Rattanakosin', "Vai a Tha Chang. Se ha un operatore, paga il canone d'uso."],
  'bkk-news-3': ['Spostata la fermata dei minivan del Monumento della Vittoria', "Vai al Monumento della Vittoria. Se ha un operatore, paga il canone d'uso."],
  'bkk-news-4': ['Un acquazzone monsonico allaga i binari', NEAREST_HUB.it],
  'bkk-news-5': ["L'allerta PM2,5 aggiunge treni extra", NEAREST_HUB.it],
  'bkk-news-6': ['Festa delle lanterne di Loy Krathong', NEAREST_LANDMARK.it],
  'bkk-news-7': ['Contratto pubblicitario con il mercato di Chatuchak', collect(50).it],
  'bkk-news-8': ['Premio per la campagna delle porte di banchina', FREE_CARD.it],
  'bkk-news-9': ['Strade allagate deviano il bus navetta', BACK_3.it],
  'bkk-news-10': ['Un guasto al segnalamento ferma il servizio', JAIL.it],
  'bkk-news-11': ['Nuove pompe di drenaggio per la stagione delle piogge', repairs(25, 100).it],
  'bkk-news-12': ['Più treni a lunga percorrenza a Krung Thep Aphiwat', "Vai a Bang Sue. Se ha un operatore, paga il canone d'uso."],
  'bkk-news-13': ['Parata del Capodanno cinese a Yaowarat', "Vai a Wat Mangkon. Se ha un operatore, paga il canone d'uso."],
  'bkk-news-14': ['Contributo per la prevenzione delle alluvioni', collect(150).it],
  'bkk-news-15': ['Eletto presidente del consiglio regionale dei trasporti', payEach(50).it],
  'bkk-news-16': ['Multa per evasione tariffaria', pay(15).it],
  'bkk-notice-1': ['Approvata la riforma tariffaria', SETTLE.it],
  'bkk-notice-2': ['Rimborso di compensazione della tessera di trasporto integrata', collect(200).it],
  'bkk-notice-3': ['Ispezione di sicurezza su tutta la rete', pay(50).it],
  'bkk-notice-4': ['Vendita delle concessioni commerciali in stazione', collect(50).it],
  'bkk-notice-5': ['Encomio per zero incidenti', FREE_CARD.it],
  'bkk-notice-6': ['Verifica straordinaria di sicurezza', JAIL.it],
  'bkk-notice-7': ['Quota dei ricavi del pass turistico', collect(100).it],
  'bkk-notice-8': ['Rimborso per il risparmio energetico', collect(20).it],
  'bkk-notice-9': ["Anniversario dell'apertura dello Skytrain (1999)", collectEach(10).it],
  'bkk-notice-10': ['Liquidazione della polizza trasporti', collect(100).it],
  'bkk-notice-11': ['Tutela della stazione di Hua Lamphong', pay(100).it],
  'bkk-notice-12': ['Formazione dei macchinisti', pay(50).it],
  'bkk-notice-13': ['Compenso per consulenza sul servizio notturno', collect(25).it],
  'bkk-notice-14': ['Ordine di ascensori in ogni stazione', repairs(40, 115).it],
  'bkk-notice-15': ['Secondo posto come stazione più bella', collect(10).it],
  'bkk-notice-16': ['Rimborso del fondo trasporti', collect(100).it],
};
addLocaleStationNames(BANGKOK_STATION_I18N, 'it', IT_STATIONS, 'bangkok');
addLocaleCards(BANGKOK_CARD_I18N, 'it', IT_CARDS, 'bangkok');
