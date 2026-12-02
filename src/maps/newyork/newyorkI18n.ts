import { BgmAct, CityOperatorNames, LocaleCode, LocalizedText } from '../../core/types';
import { addLocaleCards, addLocaleStationNames } from '../localeOverlay';

export const NEWYORK_MAP_I18N: LocalizedText<{
  name: string;
  subtitle: string;
  currencyUnit?: string;
}> = {
  ko: { name: '뉴욕', subtitle: '7·G·A/C 아우터 링 + 6개 노선·페리 · 44개 역', currencyUnit: '억' },
  en: { name: 'New York', subtitle: '7 · G · A/C Outer Ring + 6 Lines & Ferry · 44 Stations', currencyUnit: 'M' },
  ja: { name: 'ニューヨーク', subtitle: '7・G・A/C アウターリング + 6路線・フェリー · 44駅', currencyUnit: '億' },
  'zh-CN': { name: '纽约', subtitle: '7·G·A/C 外环 + 6条线路及渡轮 · 44座车站', currencyUnit: '亿' },
  'zh-TW': { name: '紐約', subtitle: '7·G·A/C 外環 + 6條路線及渡輪 · 44座車站', currencyUnit: '億' },
  ru: { name: 'Нью-Йорк', subtitle: 'Внешнее кольцо 7 · G · A/C + 6 линий и паром · 44 станции', currencyUnit: 'млн' },
  de: { name: 'New York', subtitle: 'Außenring 7 · G · A/C + 6 Linien & Fähre · 44 Stationen', currencyUnit: 'Mio.' },
  hi: { name: 'न्यूयॉर्क', subtitle: '7 · G · A/C आउटर रिंग + 6 लाइनें व फ़ेरी · 44 स्टेशन', currencyUnit: 'करोड़' },
  es: { name: 'Nueva York', subtitle: 'Anillo exterior 7 · G · A/C + 6 líneas y ferry · 44 estaciones', currencyUnit: 'M' },
  th: { name: 'นิวยอร์ก', subtitle: 'วงแหวนรอบนอก 7 · G · A/C + 6 สายและเรือข้ามฟาก · 44 สถานี', currencyUnit: 'ล้าน' },
  fr: { name: 'New York', subtitle: 'Anneau extérieur 7 · G · A/C + 6 lignes et ferry · 44 stations', currencyUnit: 'M' },
  ar: { name: 'نيويورك', subtitle: 'الحلقة الخارجية 7 · G · A/C + 6 خطوط وعبّارة · 44 محطة', currencyUnit: 'مليون' },
  pt: { name: 'Nova York', subtitle: 'Anel externo 7 · G · A/C + 6 linhas e balsa · 44 estações', currencyUnit: 'mi' },
};

// Strictly fictional operators (never MTA, NYC Transit, NYC Ferry, PATH, LIRR, Metro-North, Amtrak, NJ Transit)
export const NEWYORK_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = {
  ko: {
    defaultHuman: '허드슨레일',
    defaultGuest: '엠파이어트랜짓',
    aiPool: [
      '엠파이어트랜짓', '바워리라인', '니커보커철도', '리버티익스프레스',
      '고담트랜짓', '배터리전철', '플랫부시운수', '그래머시레일',
      '헬게이트트램', '브로드웨이익스프레스', '팰리세이즈라인', '캐츠킬철도',
    ],
  },
  en: {
    defaultHuman: 'Hudson Rail',
    defaultGuest: 'Empire Transit',
    aiPool: [
      'Empire Transit', 'Bowery Line', 'Knickerbocker Railway', 'Liberty Express',
      'Gotham Transit', 'Battery Electric', 'Flatbush Mobility', 'Gramercy Rail',
      'Hell Gate Tramway', 'Broadway Express', 'Palisades Line', 'Catskill Rail',
    ],
  },
  ja: {
    defaultHuman: 'ハドソン鉄道',
    defaultGuest: 'エンパイア交通',
    aiPool: [
      'エンパイア交通', 'バワリー線', 'ニッカーボッカー鉄道', 'リバティ急行',
      'ゴッサム交通', 'バッテリー電鉄', 'フラットブッシュ運輸', 'グラマシー鉄道',
      'ヘルゲート軌道', 'ブロードウェイ急行', 'パリセーズライン', 'キャッツキル鉄道',
    ],
  },
  'zh-CN': {
    defaultHuman: '哈德逊铁路',
    defaultGuest: '帝国捷运',
    aiPool: [
      '帝国捷运', '包厘干线', '尼克博克铁道', '自由快线',
      '高谭交运', '炮台电铁', '弗拉特布什运输', '格拉梅西铁路',
      '地狱门电车', '百老汇快线', '帕利塞兹轨道', '卡茨基尔铁路',
    ],
  },
  'zh-TW': {
    defaultHuman: '哈德遜鐵路',
    defaultGuest: '帝國捷運',
    aiPool: [
      '帝國捷運', '包厘幹線', '尼克博克鐵道', '自由快線',
      '高譚交運', '炮台電鐵', '弗拉特布許運輸', '格拉梅西鐵路',
      '地獄門電車', '百老匯快線', '帕利塞茲軌道', '卡茨基爾鐵路',
    ],
  },
  ru: {
    defaultHuman: 'Гудзон Рейл',
    defaultGuest: 'Эмпайр Транзит',
    aiPool: [
      'Эмпайр Транзит', 'Бауэри Лайн', 'Никербокер Рейлвей', 'Либерти Экспресс',
      'Готэм Транзит', 'Бэттери Электро', 'Флэтбуш Транс', 'Грамерси Рейл',
      'Хелл-Гейт Трам', 'Бродвей Экспресс', 'Палисейдс Лайн', 'Катскилл Рейл',
    ],
  },
  de: {
    defaultHuman: 'Hudson Bahn',
    defaultGuest: 'Empire Transit',
    aiPool: [
      'Empire Transit', 'Bowery Linie', 'Knickerbocker Bahn', 'Liberty Express',
      'Gotham Transit', 'Battery Elektrisch', 'Flatbush Verkehr', 'Gramercy Rail',
      'Hell Gate Tram', 'Broadway Express', 'Palisades Linie', 'Catskill Bahn',
    ],
  },
  hi: {
    defaultHuman: 'हडसन रेल',
    defaultGuest: 'एम्पायर ट्रांज़िट',
    aiPool: [
      'एम्पायर ट्रांज़िट', 'बावरी लाइन', 'निकरबॉकर रेलवे', 'लिबर्टी एक्सप्रेस',
      'गॉथम ट्रांज़िट', 'बैटरी इलेक्ट्रिक', 'फ़्लैटबुश परिवहन', 'ग्रैमर्सी रेल',
      'हेल गेट ट्राम', 'ब्रॉडवे एक्सप्रेस', 'पैलिसेड्स लाइन', 'कैट्सकिल रेल',
    ],
  },
  es: {
    defaultHuman: 'Ferrocarril Hudson',
    defaultGuest: 'Empire Tránsito',
    aiPool: [
      'Empire Tránsito', 'Línea Bowery', 'Ferrocarril Knickerbocker', 'Liberty Expreso',
      'Gotham Tránsito', 'Battery Eléctrico', 'Flatbush Movilidad', 'Gramercy Rail',
      'Tranvía Hell Gate', 'Broadway Expreso', 'Línea Palisades', 'Ferrocarril Catskill',
    ],
  },
  th: {
    defaultHuman: 'ฮัดสันเรล',
    defaultGuest: 'เอ็มไพร์ทรานซิต',
    aiPool: [
      'เอ็มไพร์ทรานซิต', 'บาวเวอรีไลน์', 'นิกเคอร์บอกเกอร์เรลเวย์', 'ลิเบอร์ตีเอ็กซ์เพรส',
      'ก็อตแธมทรานซิต', 'แบตเตอรีอิเล็กทริก', 'แฟลตบุชโมบิลิตี', 'แกรเมอร์ซีเรล',
      'เฮลล์เกตแทรมเวย์', 'บรอดเวย์เอ็กซ์เพรส', 'แพลิเซดส์ไลน์', 'แคตสกิลล์เรล',
    ],
  },
  fr: {
    defaultHuman: 'Rail Hudson',
    defaultGuest: 'Empire Transit',
    aiPool: [
      'Empire Transit', 'Ligne Bowery', 'Chemin de fer Knickerbocker', 'Liberty Express',
      'Gotham Transit', 'Battery Électrique', 'Flatbush Mobilité', 'Gramercy Rail',
      'Tramway Hell Gate', 'Broadway Express', 'Ligne Palisades', 'Rail Catskill',
    ],
  },
  ar: {
    defaultHuman: 'سكك هدسون',
    defaultGuest: 'إمباير للنقل',
    aiPool: [
      'إمباير للنقل', 'خط باوري', 'سكة حديد نيكربوكر', 'ليبرتي إكسبريس',
      'غوثام للنقل', 'باتري الكهربائية', 'فلاتبوش للتنقل', 'سكك غرامرسي',
      'ترام هيل غيت', 'برودواي إكسبريس', 'خط باليسيدز', 'سكك كاتسكيل',
    ],
  },
  pt: {
    defaultHuman: 'Ferrovia Hudson',
    defaultGuest: 'Empire Transportes',
    aiPool: [
      'Empire Transportes', 'Linha Bowery', 'Ferrovia Knickerbocker', 'Liberty Expresso',
      'Gotham Transportes', 'Battery Elétrica', 'Flatbush Mobilidade', 'Gramercy Rail',
      'Bonde Hell Gate', 'Broadway Expresso', 'Linha Palisades', 'Ferrovia Catskill',
    ],
  },
};

export const NEWYORK_BGM_ACT_STYLES: LocalizedText<Record<BgmAct, string>> = {
  ko: { A: '래그타임·스트라이드 피아노', B: '붐뱁 힙합', C: '비밥 빅밴드 피날레' },
  en: { A: 'Ragtime & Stride Piano', B: 'Boom-Bap Hip-Hop', C: 'Bebop Big-Band Finale' },
  ja: { A: 'ラグタイム&ストライド・ピアノ', B: 'ブーンバップ・ヒップホップ', C: 'ビバップ・ビッグバンド・フィナーレ' },
  'zh-CN': { A: '拉格泰姆与跨步钢琴', B: 'Boom Bap嘻哈', C: '咆勃大乐队终章' },
  'zh-TW': { A: '拉格泰姆與跨步鋼琴', B: 'Boom Bap嘻哈', C: '咆勃大樂隊終章' },
  ru: { A: 'Регтайм и страйд-пиано', B: 'Бум-бэп хип-хоп', C: 'Бибоп биг-бэнд финал' },
  de: { A: 'Ragtime & Stride-Piano', B: 'Boom-Bap-Hip-Hop', C: 'Bebop-Big-Band-Finale' },
  hi: { A: 'रैगटाइम और स्ट्राइड पियानो', B: 'बूम-बैप हिप-हॉप', C: 'बीबॉप बिग-बैंड फिनाले' },
  es: { A: 'Ragtime y piano stride', B: 'Hip-hop boom bap', C: 'Final bebop de big band' },
  th: { A: 'แร็กไทม์และสไตรด์เปียโน', B: 'ฮิปฮอปบูมแบป', C: 'ฟินาเลบีบ็อปบิ๊กแบนด์' },
  fr: { A: 'Ragtime et piano stride', B: 'Hip-hop boom bap', C: 'Final bebop en big band' },
  ar: { A: 'راغتايم وبيانو سترايد', B: 'هيب هوب بوم باب', C: 'ختام بيبوب لفرقة كبيرة' },
  pt: { A: 'Ragtime e piano stride', B: 'Hip-hop boom bap', C: 'Final bebop de big band' },
};

export const NEWYORK_WATER_I18N: Record<string, LocalizedText<string>> = {
  east_river: {
    ko: '이스트강',
    en: 'East River',
    ja: 'イースト川',
    'zh-CN': '东河',
    'zh-TW': '東河',
    ru: 'Ист-Ривер',
    de: 'East River',
    hi: 'ईस्ट रिवर',
    es: 'East River',
    th: 'แม่น้ำอีสต์',
    fr: 'East River',
    ar: 'النهر الشرقي',
    pt: 'East River',
  },
  newtown_creek: {
    ko: '뉴타운 크릭',
    en: 'Newtown Creek',
    ja: 'ニュータウン・クリーク',
    'zh-CN': '纽敦溪',
    'zh-TW': '紐敦溪',
    ru: 'Ньютаун-Крик',
    de: 'Newtown Creek',
    hi: 'न्यूटाउन क्रीक',
    es: 'Newtown Creek',
    th: 'ลำน้ำนิวทาวน์',
    fr: 'Newtown Creek',
    ar: 'جدول نيوتاون',
    pt: 'Newtown Creek',
  },
};

export const NEWYORK_LINE_I18N: Record<string, LocalizedText<string>> = {
  RING: { ko: '아우터 링(7·G·A/C)', en: 'Outer Ring (7 · G · A/C)', ja: 'アウターリング(7・G・A/C)', 'zh-CN': '外环(7·G·A/C)', 'zh-TW': '外環(7·G·A/C)', ru: 'Внешнее кольцо (7 · G · A/C)', de: 'Außenring (7 · G · A/C)', hi: 'आउटर रिंग (7 · G · A/C)', es: 'Anillo exterior (7 · G · A/C)', th: 'วงแหวนรอบนอก (7 · G · A/C)', fr: 'Anneau extérieur (7 · G · A/C)', ar: 'الحلقة الخارجية (7 · G · A/C)', pt: 'Anel externo (7 · G · A/C)' },
  LEX: { ko: '4·5·6 렉싱턴 애비뉴선', en: '4 · 5 · 6 Lexington Av', ja: '4・5・6 レキシントン・アベニュー線', 'zh-CN': '4·5·6 莱克星顿大道线', 'zh-TW': '4·5·6 萊辛頓大道線', ru: '4 · 5 · 6 Лексингтон-авеню', de: '4 · 5 · 6 Lexington Av', hi: '4 · 5 · 6 लेक्सिंगटन एवेन्यू', es: '4 · 5 · 6 Lexington Av', th: '4 · 5 · 6 สายเลกซิงตันอเวนิว', fr: '4 · 5 · 6 Lexington Av', ar: 'جادة ليكسينغتون 4 · 5 · 6', pt: '4 · 5 · 6 Lexington Av' },
  BWY: { ko: 'N·Q·R·W 브로드웨이선', en: 'N · Q · R · W Broadway', ja: 'N・Q・R・W ブロードウェイ線', 'zh-CN': 'N·Q·R·W 百老汇线', 'zh-TW': 'N·Q·R·W 百老匯線', ru: 'N · Q · R · W Бродвей', de: 'N · Q · R · W Broadway', hi: 'N · Q · R · W ब्रॉडवे', es: 'N · Q · R · W Broadway', th: 'N · Q · R · W สายบรอดเวย์', fr: 'N · Q · R · W Broadway', ar: 'برودواي N · Q · R · W', pt: 'N · Q · R · W Broadway' },
  SIXTH: { ko: 'B·D·F·M 6번 애비뉴선', en: 'B · D · F · M 6th Av', ja: 'B・D・F・M 6番街線', 'zh-CN': 'B·D·F·M 第六大道线', 'zh-TW': 'B·D·F·M 第六大道線', ru: 'B · D · F · M Шестая авеню', de: 'B · D · F · M 6th Av', hi: 'B · D · F · M सिक्स्थ एवेन्यू', es: 'B · D · F · M 6th Av', th: 'B · D · F · M สายซิกซ์อเวนิว', fr: 'B · D · F · M 6th Av', ar: 'الجادة السادسة B · D · F · M', pt: 'B · D · F · M 6th Av' },
  SEVENTH: { ko: '1·2·3 7번 애비뉴선', en: '1 · 2 · 3 7th Av', ja: '1・2・3 7番街線', 'zh-CN': '1·2·3 第七大道线', 'zh-TW': '1·2·3 第七大道線', ru: '1 · 2 · 3 Седьмая авеню', de: '1 · 2 · 3 7th Av', hi: '1 · 2 · 3 सेवंथ एवेन्यू', es: '1 · 2 · 3 7th Av', th: '1 · 2 · 3 สายเซเวนท์อเวนิว', fr: '1 · 2 · 3 7th Av', ar: 'الجادة السابعة 1 · 2 · 3', pt: '1 · 2 · 3 7th Av' },
  L: { ko: 'L 14번가–카나시선', en: 'L 14th St–Canarsie', ja: 'L 14丁目–カナーシー線', 'zh-CN': 'L 14街–卡纳西线', 'zh-TW': 'L 14街–卡納西線', ru: 'L 14-я улица — Канарси', de: 'L 14th St–Canarsie', hi: 'L 14 स्ट्रीट–कनार्सी', es: 'L 14th St–Canarsie', th: 'L สายถนนที่ 14–แคนาร์ซี', fr: 'L 14th St–Canarsie', ar: 'الشارع 14–كانارسي L', pt: 'L 14th St–Canarsie' },
  JZ: { ko: 'J·Z 나소 스트리트선', en: 'J · Z Nassau St', ja: 'J・Z ナッソー・ストリート線', 'zh-CN': 'J·Z 拿骚街线', 'zh-TW': 'J·Z 拿騷街線', ru: 'J · Z Нассо-стрит', de: 'J · Z Nassau St', hi: 'J · Z नासाउ स्ट्रीट', es: 'J · Z Nassau St', th: 'J · Z สายแนสซอสตรีต', fr: 'J · Z Nassau St', ar: 'شارع ناسو J · Z', pt: 'J · Z Nassau St' },
  FERRY: { ko: '이스트강 페리', en: 'East River Ferry', ja: 'イースト川フェリー', 'zh-CN': '东河渡轮', 'zh-TW': '東河渡輪', ru: 'Паром по Ист-Ривер', de: 'East-River-Fähre', hi: 'ईस्ट रिवर फ़ेरी', es: 'Ferry del East River', th: 'เรือข้ามฟากแม่น้ำอีสต์', fr: "Ferry de l'East River", ar: 'عبّارة النهر الشرقي', pt: 'Balsa do East River' },
};

// The three named segments of the outer ring (7 Flushing, G Crosstown, A · C 8th Av)
export const NEWYORK_SEGMENT_I18N: Record<string, LocalizedText<string>> = {
  seg7: { ko: '7 플러싱선', en: '7 Flushing', ja: '7 フラッシング線', 'zh-CN': '7 法拉盛线', 'zh-TW': '7 法拉盛線', ru: '7 Флашинг', de: '7 Flushing', hi: '7 फ़्लशिंग', es: '7 Flushing', th: '7 สายฟลัชชิง', fr: '7 Flushing', ar: 'فلاشينغ 7', pt: '7 Flushing' },
  segG: { ko: 'G 크로스타운선', en: 'G Crosstown', ja: 'G クロスタウン線', 'zh-CN': 'G 跨区线', 'zh-TW': 'G 跨區線', ru: 'G Кросстаун', de: 'G Crosstown', hi: 'G क्रॉसटाउन', es: 'G Crosstown', th: 'G สายครอสทาวน์', fr: 'G Crosstown', ar: 'كروس تاون G', pt: 'G Crosstown' },
  segAC: { ko: 'A·C 8번 애비뉴선', en: 'A · C 8th Av', ja: 'A・C 8番街線', 'zh-CN': 'A·C 第八大道线', 'zh-TW': 'A·C 第八大道線', ru: 'A · C Восьмая авеню', de: 'A · C 8th Av', hi: 'A · C एट्थ एवेन्यू', es: 'A · C 8th Av', th: 'A · C สายเอทท์อเวนิว', fr: 'A · C 8th Av', ar: 'الجادة الثامنة A · C', pt: 'A · C 8th Av' },
};

export const NEWYORK_ZONE_I18N: Record<string, LocalizedText<string>> = {
  A: { ko: '베드퍼드–스타이베선트', en: 'Bedford–Stuyvesant', ja: 'ベッドフォード=スタイベサント', 'zh-CN': '贝德福德-史岱文森', 'zh-TW': '貝德福德-史岱文森', ru: 'Бедфорд-Стайвесант', de: 'Bedford–Stuyvesant', hi: 'बेडफ़र्ड–स्टायवेसेंट', es: 'Bedford–Stuyvesant', th: 'เบดฟอร์ด–สตายเวอแซนต์', fr: 'Bedford–Stuyvesant', ar: 'بيدفورد–ستايفسنت', pt: 'Bedford–Stuyvesant' },
  B: { ko: '클린턴 힐·포트 그린', en: 'Clinton Hill · Fort Greene', ja: 'クリントンヒル・フォートグリーン', 'zh-CN': '克林顿山·格林堡', 'zh-TW': '柯林頓山·格林堡', ru: 'Клинтон-Хилл · Форт-Грин', de: 'Clinton Hill · Fort Greene', hi: 'क्लिंटन हिल · फ़ोर्ट ग्रीन', es: 'Clinton Hill · Fort Greene', th: 'คลินตันฮิลล์ · ฟอร์ตกรีน', fr: 'Clinton Hill · Fort Greene', ar: 'كلينتون هيل · فورت غرين', pt: 'Clinton Hill · Fort Greene' },
  C: { ko: '그린포인트', en: 'Greenpoint', ja: 'グリーンポイント', 'zh-CN': '绿点', 'zh-TW': '綠點', ru: 'Гринпойнт', de: 'Greenpoint', hi: 'ग्रीनपॉइंट', es: 'Greenpoint', th: 'กรีนพอยต์', fr: 'Greenpoint', ar: 'غرينبوينت', pt: 'Greenpoint' },
  D: { ko: '롱아일랜드 시티', en: 'Long Island City', ja: 'ロングアイランドシティ', 'zh-CN': '长岛市', 'zh-TW': '長島市', ru: 'Лонг-Айленд-Сити', de: 'Long Island City', hi: 'लॉन्ग आइलैंड सिटी', es: 'Long Island City', th: 'ลองไอแลนด์ซิตี', fr: 'Long Island City', ar: 'لونغ آيلاند سيتي', pt: 'Long Island City' },
  E: { ko: '다운타운 브루클린·덤보', en: 'Downtown Brooklyn · DUMBO', ja: 'ダウンタウン・ブルックリン・ダンボ', 'zh-CN': '布鲁克林市中心·丹波', 'zh-TW': '布魯克林市中心·丹波', ru: 'Даунтаун-Бруклин · Дамбо', de: 'Downtown Brooklyn · DUMBO', hi: 'डाउनटाउन ब्रुकलिन · डम्बो', es: 'Downtown Brooklyn · DUMBO', th: 'ดาวน์ทาวน์บรุกลิน · ดัมโบ', fr: 'Downtown Brooklyn · DUMBO', ar: 'وسط بروكلين · دامبو', pt: 'Downtown Brooklyn · DUMBO' },
  F: { ko: '윌리엄스버그', en: 'Williamsburg', ja: 'ウィリアムズバーグ', 'zh-CN': '威廉斯堡', 'zh-TW': '威廉斯堡', ru: 'Уильямсберг', de: 'Williamsburg', hi: 'विलियम्सबर्ग', es: 'Williamsburg', th: 'วิลเลียมส์เบิร์ก', fr: 'Williamsburg', ar: 'ويليامزبرغ', pt: 'Williamsburg' },
  G: { ko: '로어 이스트 사이드', en: 'Lower East Side', ja: 'ロウアー・イースト・サイド', 'zh-CN': '下东区', 'zh-TW': '下東城', ru: 'Нижний Ист-Сайд', de: 'Lower East Side', hi: 'लोअर ईस्ट साइड', es: 'Lower East Side', th: 'โลเวอร์อีสต์ไซด์', fr: 'Lower East Side', ar: 'الجانب الشرقي الأدنى', pt: 'Lower East Side' },
  H: { ko: '이스트 빌리지', en: 'East Village', ja: 'イースト・ヴィレッジ', 'zh-CN': '东村', 'zh-TW': '東村', ru: 'Ист-Виллидж', de: 'East Village', hi: 'ईस्ट विलेज', es: 'East Village', th: 'อีสต์วิลเลจ', fr: 'East Village', ar: 'إيست فيليج', pt: 'East Village' },
  I: { ko: '차이나타운·트라이베카', en: 'Chinatown · Tribeca', ja: 'チャイナタウン・トライベッカ', 'zh-CN': '唐人街·翠贝卡', 'zh-TW': '唐人街·翠貝卡', ru: 'Чайнатаун · Трайбека', de: 'Chinatown · Tribeca', hi: 'चाइनाटाउन · ट्राइबेका', es: 'Chinatown · Tribeca', th: 'ไชนาทาวน์ · ไทรเบกา', fr: 'Chinatown · Tribeca', ar: 'الحي الصيني · تريبيكا', pt: 'Chinatown · Tribeca' },
  J: { ko: '첼시·플랫아이언', en: 'Chelsea · Flatiron', ja: 'チェルシー・フラットアイアン', 'zh-CN': '切尔西·熨斗区', 'zh-TW': '雀兒喜·熨斗區', ru: 'Челси · Флэтайрон', de: 'Chelsea · Flatiron', hi: 'चेल्सी · फ़्लैटआयरन', es: 'Chelsea · Flatiron', th: 'เชลซี · แฟลตไอรอน', fr: 'Chelsea · Flatiron', ar: 'تشيلسي · فلاتآيرون', pt: 'Chelsea · Flatiron' },
  K: { ko: '그리니치빌리지·유니언스퀘어', en: 'Greenwich Village · Union Square', ja: 'グリニッジ・ヴィレッジ・ユニオンスクエア', 'zh-CN': '格林威治村·联合广场', 'zh-TW': '格林威治村·聯合廣場', ru: 'Гринвич-Виллидж · Юнион-сквер', de: 'Greenwich Village · Union Square', hi: 'ग्रीनविच विलेज · यूनियन स्क्वायर', es: 'Greenwich Village · Union Square', th: 'กรีนิชวิลเลจ · ยูเนียนสแควร์', fr: 'Greenwich Village · Union Square', ar: 'غرينتش فيليج · يونيون سكوير', pt: 'Greenwich Village · Union Square' },
  L: { ko: '미드타운·머리 힐', en: 'Midtown · Murray Hill', ja: 'ミッドタウン・マレーヒル', 'zh-CN': '中城·默里山', 'zh-TW': '中城·默里山', ru: 'Мидтаун · Мюррей-Хилл', de: 'Midtown · Murray Hill', hi: 'मिडटाउन · मरे हिल', es: 'Midtown · Murray Hill', th: 'มิดทาวน์ · เมอร์รีฮิลล์', fr: 'Midtown · Murray Hill', ar: 'ميدتاون · موراي هيل', pt: 'Midtown · Murray Hill' },
};

type StationText = LocalizedText<{ name: string; fullName?: string }>;

/** Helper to keep compact 11-locale station entries clean (English is the native name) */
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

export const NEWYORK_STATION_I18N: Record<string, StationText> = {
  // 44 Playable Cells
  times_sq: full(
    st('타임스스퀘어', 'Times Sq–42 St', 'タイムズスクエア–42丁目', '时代广场-42街', '時代廣場-42街', 'Таймс-сквер — 42-я улица', 'टाइम्स स्क्वायर–42 स्ट्रीट', 'ไทม์สแควร์–ถนนที่ 42', 'Times Sq–42 St'),
    '타임스스퀘어–42번가·포트 어소리티', 'Times Sq–42 St · Port Authority', 'タイムズスクエア–42丁目 · ポート・オーソリティー', '时代广场-42街·港务局', '時代廣場-42街·港務局', 'Таймс-сквер — 42-я улица · Порт-Аторити', 'टाइम्स स्क्वायर–42 स्ट्रीट · पोर्ट अथॉरिटी', 'ไทม์สแควร์–ถนนที่ 42 · พอร์ตออทอริตี', 'Times Sq–42 St · Port Authority'
  ),
  fifth_av: full(
    st('5번 애비뉴', '5 Av', '5番街', '第五大道', '第五大道', 'Пятая авеню', '5 एवेन्यू', 'ฟิฟท์อเวนิว', '5 Av'),
    '5번 애비뉴·브라이언트 파크', '5 Av · 42 St–Bryant Park', '5番街 · 42丁目–ブライアント・パーク', '第五大道·42街-布莱恩特公园', '第五大道·42街-布萊恩特公園', 'Пятая авеню · 42-я улица — Брайант-парк', '5 एवेन्यू · 42 स्ट्रीट–ब्रायंट पार्क', 'ฟิฟท์อเวนิว · ถนนที่ 42–ไบรอันต์พาร์ก', '5 Av · 42 St–Bryant Park'
  ),
  grand_central: full(
    st('그랜드센트럴', 'Grand Central', 'グランド・セントラル', '中央车站', '中央車站', 'Гранд-Сентрал', 'ग्रैंड सेंट्रल', 'แกรนด์เซ็นทรัล', 'Grand Central'),
    '그랜드센트럴–42번가', 'Grand Central–42 St', 'グランド・セントラル–42丁目', '中央车站-42街', '中央車站-42街', 'Гранд-Сентрал — 42-я улица', 'ग्रैंड सेंट्रल–42 स्ट्रीट', 'แกรนด์เซ็นทรัล–ถนนที่ 42', 'Grand Central–42 St'
  ),
  vernon_jackson: full(
    st('버넌–잭슨', 'Vernon–Jackson', 'ヴァーノン–ジャクソン', '弗农-杰克逊', '弗農-傑克遜', 'Вернон — Джексон', 'वर्नन–जैक्सन', 'เวอร์นอน–แจ็กสัน', 'Vernon–Jackson'),
    '버넌 블러바드–잭슨 애버뉴', 'Vernon Blvd–Jackson Av', 'ヴァーノン・ブールバード–ジャクソン・アベニュー', '弗农大道-杰克逊大道', '弗農大道-傑克遜大道', 'Вернон-бульвар — Джексон-авеню', 'वर्नन बुलेवार्ड–जैक्सन एवेन्यू', 'เวอร์นอนบูเลอวาร์ด–แจ็กสันอเวนิว', 'Vernon Blvd–Jackson Av'
  ),
  hunters_point: full(
    st('헌터스 포인트', 'Hunters Point Av', 'ハンターズ・ポイント・アベニュー', '猎人角大道', '獵人角大道', 'Хантерс-Пойнт-авеню', 'हंटर्स पॉइंट एवेन्यू', 'ฮันเตอร์สพอยต์อเวนิว', 'Hunters Point Av'),
    '헌터스 포인트 애버뉴', 'Hunters Point Av', 'ハンターズ・ポイント・アベニュー', '猎人角大道', '獵人角大道', 'Хантерс-Пойнт-авеню', 'हंटर्स पॉइंट एवेन्यू', 'ฮันเตอร์สพอยต์อเวนิว', 'Hunters Point Av'
  ),
  court_sq: st('코트 스퀘어', 'Court Sq', 'コート・スクエア', '法院广场', '法院廣場', 'Корт-сквер', 'कोर्ट स्क्वायर', 'คอร์ตสแควร์', 'Court Sq'),
  greenpoint_av: st('그린포인트 애버뉴', 'Greenpoint Av', 'グリーンポイント・アベニュー', '绿点大道', '綠點大道', 'Гринпойнт-авеню', 'ग्रीनपॉइंट एवेन्यू', 'กรีนพอยต์อเวนิว', 'Greenpoint Av'),
  nassau_av: st('나소 애버뉴', 'Nassau Av', 'ナッソー・アベニュー', '拿骚大道', '拿騷大道', 'Нассо-авеню', 'नासाउ एवेन्यू', 'แนสซออเวนิว', 'Nassau Av'),
  metropolitan_av: full(
    st('메트로폴리탄 애버뉴', 'Metropolitan Av', 'メトロポリタン・アベニュー', '大都会大道', '大都會大道', 'Метрополитен-авеню', 'मेट्रोपॉलिटन एवेन्यू', 'เมโทรโพลิแทนอเวนิว', 'Metropolitan Av'),
    '메트로폴리탄 애버뉴·로리머 스트리트', 'Metropolitan Av · Lorimer St', 'メトロポリタン・アベニュー · ロリマー・ストリート', '大都会大道·洛里默街', '大都會大道·洛里默街', 'Метрополитен-авеню · Лоример-стрит', 'मेट्रोपॉलिटन एवेन्यू · लॉरिमर स्ट्रीट', 'เมโทรโพลิแทนอเวนิว · ลอริเมอร์สตรีต', 'Metropolitan Av · Lorimer St'
  ),
  g_broadway: st('브로드웨이(G)', 'Broadway (G)', 'ブロードウェイ(G)', '百老汇(G)', '百老匯(G)', 'Бродвей (G)', 'ब्रॉडवे (G)', 'บรอดเวย์ (G)', 'Broadway (G)'),
  g_flushing_av: st('플러싱 애버뉴', 'Flushing Av', 'フラッシング・アベニュー', '法拉盛大道', '法拉盛大道', 'Флашинг-авеню', 'फ़्लशिंग एवेन्यू', 'ฟลัชชิงอเวนิว', 'Flushing Av'),
  myrtle_willoughby: full(
    st('머틀–윌러비', 'Myrtle–Willoughby', 'マートル–ウィロビー', '默特尔-威洛比', '默特爾-威洛比', 'Миртл — Уиллоуби', 'मर्टल–विलोबी', 'เมอร์เทิล–วิลโลบี', 'Myrtle–Willoughby'),
    '머틀–윌러비 애버뉴', 'Myrtle–Willoughby Avs', 'マートル–ウィロビー・アベニュー', '默特尔-威洛比大道', '默特爾-威洛比大道', 'Миртл — Уиллоуби-авеню', 'मर्टल–विलोबी एवेन्यू', 'เมอร์เทิล–วิลโลบีอเวนิว', 'Myrtle–Willoughby Avs'
  ),
  bedford_nostrand: full(
    st('베드퍼드–노스트랜드', 'Bedford–Nostrand', 'ベッドフォード–ノストランド', '贝德福德-诺斯特兰', '貝德福德-諾斯特蘭', 'Бедфорд — Ностранд', 'बेडफ़र्ड–नॉस्ट्रैंड', 'เบดฟอร์ด–นอสแทรนด์', 'Bedford–Nostrand'),
    '베드퍼드–노스트랜드 애버뉴', 'Bedford–Nostrand Avs', 'ベッドフォード–ノストランド・アベニュー', '贝德福德-诺斯特兰大道', '貝德福德-諾斯特蘭大道', 'Бедфорд — Ностранд-авеню', 'बेडफ़र्ड–नॉस्ट्रैंड एवेन्यू', 'เบดฟอร์ด–นอสแทรนด์อเวนิว', 'Bedford–Nostrand Avs'
  ),
  clinton_washington: full(
    st('클린턴–워싱턴', 'Clinton–Washington', 'クリントン–ワシントン', '克林顿-华盛顿', '柯林頓-華盛頓', 'Клинтон — Вашингтон', 'क्लिंटन–वॉशिंगटन', 'คลินตัน–วอชิงตัน', 'Clinton–Washington'),
    '클린턴–워싱턴 애버뉴', 'Clinton–Washington Avs', 'クリントン–ワシントン・アベニュー', '克林顿-华盛顿大道', '柯林頓-華盛頓大道', 'Клинтон — Вашингтон-авеню', 'क्लिंटन–वॉशिंगटन एवेन्यू', 'คลินตัน–วอชิงตันอเวนิว', 'Clinton–Washington Avs'
  ),
  g_fulton_st: st('풀턴 스트리트(G)', 'Fulton St (G)', 'フルトン・ストリート(G)', '富尔顿街(G)', '富爾頓街(G)', 'Фултон-стрит (G)', 'फ़ुल्टन स्ट्रीट (G)', 'ฟุลตันสตรีต (G)', 'Fulton St (G)'),
  hoyt_schermerhorn: full(
    st('호이트–셔머혼', 'Hoyt–Schermerhorn', 'ホイト–シャーマーホーン', '霍伊特-谢默霍恩', '霍伊特-謝默霍恩', 'Хойт — Шермерхорн', 'हॉयट–शेरमरहॉर्न', 'ฮอยต์–เชอร์เมอร์ฮอร์น', 'Hoyt–Schermerhorn'),
    '호이트–셔머혼 스트리트', 'Hoyt–Schermerhorn Sts', 'ホイト–シャーマーホーン・ストリート', '霍伊特-谢默霍恩街', '霍伊特-謝默霍恩街', 'Хойт — Шермерхорн-стрит', 'हॉयट–शेरमरहॉर्न स्ट्रीट', 'ฮอยต์–เชอร์เมอร์ฮอร์นสตรีต', 'Hoyt–Schermerhorn Sts'
  ),
  jay_st: full(
    st('제이 스트리트', 'Jay St', 'ジェイ・ストリート', '杰伊街', '傑伊街', 'Джей-стрит', 'जे स्ट्रीट', 'เจย์สตรีต', 'Jay St'),
    '제이 스트리트–메트로테크', 'Jay St–MetroTech', 'ジェイ・ストリート–メトロテック', '杰伊街-都会科技', '傑伊街-都會科技', 'Джей-стрит — Метротек', 'जे स्ट्रीट–मेट्रोटेक', 'เจย์สตรีต–เมโทรเทค', 'Jay St–MetroTech'
  ),
  high_st: st('하이 스트리트', 'High St', 'ハイ・ストリート', '高街', '高街', 'Хай-стрит', 'हाई स्ट्रीट', 'ไฮสตรีต', 'High St'),
  fulton_center: full(
    st('풀턴 센터', 'Fulton Center', 'フルトン・センター', '富尔顿中心', '富爾頓中心', 'Фултон-центр', 'फ़ुल्टन सेंटर', 'ฟุลตันเซ็นเตอร์', 'Fulton Center'),
    '풀턴 센터·월드트레이드센터', 'Fulton Center · World Trade Center', 'フルトン・センター · ワールドトレードセンター', '富尔顿中心·世界贸易中心', '富爾頓中心·世界貿易中心', 'Фултон-центр · Всемирный торговый центр', 'फ़ुल्टन सेंटर · वर्ल्ड ट्रेड सेंटर', 'ฟุลตันเซ็นเตอร์ · เวิลด์เทรดเซ็นเตอร์', 'Fulton Center · World Trade Center'
  ),
  chambers_st: full(
    st('챔버스 스트리트', 'Chambers St', 'チェンバーズ・ストリート', '钱伯斯街', '錢伯斯街', 'Чеймберс-стрит', 'चैंबर्स स्ट्रीट', 'แชมเบอส์สตรีต', 'Chambers St'),
    '챔버스 스트리트·파크 플레이스·코틀랜트', 'Chambers St · Park Pl · Cortlandt St', 'チェンバーズ・ストリート · パーク・プレイス · コートランド・ストリート', '钱伯斯街·公园坊·科特兰街', '錢伯斯街·公園坊·科特蘭街', 'Чеймберс-стрит · Парк-плейс · Кортландт-стрит', 'चैंबर्स स्ट्रीट · पार्क प्लेस · कॉर्टलैंड स्ट्रीट', 'แชมเบอส์สตรีต · พาร์กเพลส · คอร์ตแลนด์สตรีต', 'Chambers St · Park Pl · Cortlandt St'
  ),
  ac_canal_st: st('커낼 스트리트(A·C·E)', 'Canal St (A·C·E)', 'キャナル・ストリート(A·C·E)', '坚尼街(A·C·E)', '堅尼街(A·C·E)', 'Канал-стрит (A·C·E)', 'कैनाल स्ट्रीट (A·C·E)', 'แคแนลสตรีต (A·C·E)', 'Canal St (A·C·E)'),
  w4_st: full(
    st('W 4번가', 'W 4 St', '西4丁目', '西4街', '西4街', 'Западная 4-я улица', 'वेस्ट 4 स्ट्रीट', 'ถนนที่ 4 ตะวันตก', 'W 4 St'),
    'W 4번가–워싱턴 스퀘어', 'W 4 St–Washington Sq', '西4丁目–ワシントン・スクエア', '西4街-华盛顿广场', '西4街-華盛頓廣場', 'Западная 4-я улица — Вашингтон-сквер', 'वेस्ट 4 स्ट्रीट–वॉशिंगटन स्क्वायर', 'ถนนที่ 4 ตะวันตก–วอชิงตันสแควร์', 'W 4 St–Washington Sq'
  ),
  ac_14_st: st('14번가–8번 애비뉴', '14 St–8 Av', '14丁目–8番街', '14街-第八大道', '14街-第八大道', '14-я улица — Восьмая авеню', '14 स्ट्रीट–8 एवेन्यू', 'ถนนที่ 14–เอทท์อเวนิว', '14 St–8 Av'),
  ac_23_st: st('23번가(C·E)', '23 St (C·E)', '23丁目(C·E)', '23街(C·E)', '23街(C·E)', '23-я улица (C·E)', '23 स्ट्रीट (C·E)', 'ถนนที่ 23 (C·E)', '23 St (C·E)'),
  penn_station: full(
    st('펜역', 'Penn Station', 'ペン駅', '宾州车站', '賓州車站', 'Пенн-Стейшен', 'पेन स्टेशन', 'สถานีเพนน์', 'Penn Station'),
    '34번가–펜역', '34 St–Penn Station', '34丁目–ペン駅', '34街-宾州车站', '34街-賓州車站', '34-я улица — Пенн-Стейшен', '34 स्ट्रीट–पेन स्टेशन', 'ถนนที่ 34–สถานีเพนน์', '34 St–Penn Station'
  ),
  lex_33_st: st('33번가', '33 St', '33丁目', '33街', '33街', '33-я улица', '33 स्ट्रीट', 'ถนนที่ 33', '33 St'),
  lex_23_st: st('23번가–버룩 칼리지', '23 St–Baruch College', '23丁目–バルーク・カレッジ', '23街-巴鲁克学院', '23街-巴魯克學院', '23-я улица — Баруч-колледж', '23 स्ट्रीट–बरूक कॉलेज', 'ถนนที่ 23–วิทยาลัยบารุก', '23 St–Baruch College'),
  union_sq: full(
    st('유니언스퀘어', 'Union Sq', 'ユニオンスクエア', '联合广场', '聯合廣場', 'Юнион-сквер', 'यूनियन स्क्वायर', 'ยูเนียนสแควร์', 'Union Sq'),
    '14번가–유니언스퀘어', '14 St–Union Sq', '14丁目–ユニオンスクエア', '14街-联合广场', '14街-聯合廣場', '14-я улица — Юнион-сквер', '14 स्ट्रीट–यूनियन स्क्वायर', 'ถนนที่ 14–ยูเนียนสแควร์', '14 St–Union Sq'
  ),
  astor_pl: st('애스터 플레이스', 'Astor Pl', 'アスター・プレイス', '阿斯特坊', '阿斯特坊', 'Астор-плейс', 'एस्टर प्लेस', 'แอสเตอร์เพลส', 'Astor Pl'),
  bleecker_st: full(
    st('블리커 스트리트', 'Bleecker St', 'ブリーカー・ストリート', '布利克街', '布利克街', 'Бликер-стрит', 'ब्लीकर स्ट्रीट', 'บลีกเกอร์สตรีต', 'Bleecker St'),
    '블리커 스트리트·브로드웨이–라파예트', 'Bleecker St · Broadway–Lafayette St', 'ブリーカー・ストリート · ブロードウェイ–ラファイエット・ストリート', '布利克街·百老汇-拉法耶特街', '布利克街·百老匯-拉法葉街', 'Бликер-стрит · Бродвей — Лафайетт-стрит', 'ब्लीकर स्ट्रीट · ब्रॉडवे–लाफ़ायेट स्ट्रीट', 'บลีกเกอร์สตรีต · บรอดเวย์–ลาฟาแยตสตรีต', 'Bleecker St · Broadway–Lafayette St'
  ),
  canal_st: st('커낼 스트리트', 'Canal St', 'キャナル・ストリート', '坚尼街', '堅尼街', 'Канал-стрит', 'कैनाल स्ट्रीट', 'แคแนลสตรีต', 'Canal St'),
  brooklyn_bridge: full(
    st('브루클린 브리지', 'Brooklyn Bridge', 'ブルックリン・ブリッジ', '布鲁克林大桥', '布魯克林大橋', 'Бруклинский мост', 'ब्रुकलिन ब्रिज', 'สะพานบรุกลิน', 'Pont de Brooklyn'),
    '브루클린 브리지–시티홀', 'Brooklyn Bridge–City Hall', 'ブルックリン・ブリッジ–シティ・ホール', '布鲁克林大桥-市政厅', '布魯克林大橋-市政廳', 'Бруклинский мост — Сити-Холл', 'ब्रुकलिन ब्रिज–सिटी हॉल', 'สะพานบรุกลิน–ศาลาว่าการ', 'Pont de Brooklyn–Hôtel de ville'
  ),
  herald_sq: full(
    st('헤럴드 스퀘어', 'Herald Sq', 'ヘラルド・スクエア', '先驱广场', '先驅廣場', 'Геральд-сквер', 'हेराल्ड स्क्वायर', 'เฮรัลด์สแควร์', 'Herald Sq'),
    '34번가–헤럴드 스퀘어', '34 St–Herald Sq', '34丁目–ヘラルド・スクエア', '34街-先驱广场', '34街-先驅廣場', '34-я улица — Геральд-сквер', '34 स्ट्रीट–हेराल्ड स्क्वायर', 'ถนนที่ 34–เฮรัลด์สแควร์', '34 St–Herald Sq'
  ),
  bwy_23_st: st('23번가–플랫아이언', '23 St–Flatiron', '23丁目–フラットアイアン', '23街-熨斗区', '23街-熨斗區', '23-я улица — Флэтайрон', '23 स्ट्रीट–फ़्लैटआयरन', 'ถนนที่ 23–แฟลตไอรอน', '23 St–Flatiron'),
  sixth_14_st: full(
    st('14번가–6번 애비뉴', '14 St–6 Av', '14丁目–6番街', '14街-第六大道', '14街-第六大道', '14-я улица — Шестая авеню', '14 स्ट्रीट–6 एवेन्यू', 'ถนนที่ 14–ซิกซ์อเวนิว', '14 St–6 Av'),
    '14번가·6번 애비뉴', '14 St · 6 Av', '14丁目 · 6番街', '14街·第六大道', '14街·第六大道', '14-я улица · Шестая авеню', '14 स्ट्रीट · 6 एवेन्यू', 'ถนนที่ 14 · ซิกซ์อเวนิว', '14 St · 6 Av'
  ),
  second_av: st('2번 애비뉴', '2 Av', '2番街', '第二大道', '第二大道', 'Вторая авеню', '2 एवेन्यू', 'เซคันด์อเวนิว', '2 Av'),
  delancey_essex: full(
    st('딜런시–에식스', 'Delancey–Essex', 'デランシー–エセックス', '地兰西-埃塞克斯', '地蘭西-埃塞克斯', 'Деланси — Эссекс', 'डेलन्सी–एसेक्स', 'ดีแลนซี–เอสเซกซ์', 'Delancey–Essex'),
    '딜런시 스트리트–에식스 스트리트', 'Delancey St–Essex St', 'デランシー・ストリート–エセックス・ストリート', '地兰西街-埃塞克斯街', '地蘭西街-埃塞克斯街', 'Деланси-стрит — Эссекс-стрит', 'डेलन्सी स्ट्रीट–एसेक्स स्ट्रीट', 'ดีแลนซีสตรีต–เอสเซกซ์สตรีต', 'Delancey St–Essex St'
  ),
  east_broadway: st('이스트 브로드웨이', 'East Broadway', 'イースト・ブロードウェイ', '东百老汇', '東百老匯', 'Ист-Бродвей', 'ईस्ट ब्रॉडवे', 'อีสต์บรอดเวย์', 'East Broadway'),
  york_st: st('요크 스트리트', 'York St', 'ヨーク・ストリート', '约克街', '約克街', 'Йорк-стрит', 'यॉर्क स्ट्रीट', 'ยอร์กสตรีต', 'York St'),
  seventh_23_st: st('23번가(1)', '23 St (1)', '23丁目(1)', '23街(1)', '23街(1)', '23-я улица (1)', '23 स्ट्रीट (1)', 'ถนนที่ 23 (1)', '23 St (1)'),
  first_av: st('1번 애비뉴', '1 Av', '1番街', '第一大道', '第一大道', 'Первая авеню', '1 एवेन्यू', 'เฟิสต์อเวนิว', '1 Av'),
  bedford_av: st('베드퍼드 애버뉴', 'Bedford Av', 'ベッドフォード・アベニュー', '贝德福德大道', '貝德福德大道', 'Бедфорд-авеню', 'बेडफ़र्ड एवेन्यू', 'เบดฟอร์ดอเวนิว', 'Bedford Av'),
  ferry_greenpoint: st('그린포인트 선착장', 'Greenpoint Pier', 'グリーンポイント桟橋', '绿点码头', '綠點碼頭', 'Пристань Гринпойнт', 'ग्रीनपॉइंट पियर', 'ท่าเรือกรีนพอยต์', 'Embarcadère de Greenpoint'),
  ferry_s_williamsburg: st('사우스 윌리엄스버그 선착장', 'South Williamsburg Pier', 'サウス・ウィリアムズバーグ桟橋', '南威廉斯堡码头', '南威廉斯堡碼頭', 'Пристань Южный Уильямсберг', 'साउथ विलियम्सबर्ग पियर', 'ท่าเรือวิลเลียมส์เบิร์กใต้', 'Embarcadère de South Williamsburg'),

  // 15 Omitted Intermediate Stops (Dots)
  g_21_st: st('21번가', '21 St', '21丁目', '21街', '21街', '21-я улица', '21 स्ट्रीट', 'ถนนที่ 21', '21 St'),
  classon_av: st('클래슨 애버뉴', 'Classon Av', 'クラッソン・アベニュー', '克拉森大道', '克拉森大道', 'Классон-авеню', 'क्लासन एवेन्यू', 'คลาสันอเวนิว', 'Classon Av'),
  ac_spring_st: st('스프링 스트리트(C·E)', 'Spring St (C·E)', 'スプリング・ストリート(C·E)', '春街(C·E)', '春街(C·E)', 'Спринг-стрит (C·E)', 'स्प्रिंग स्ट्रीट (C·E)', 'สปริงสตรีต (C·E)', 'Spring St (C·E)'),
  lex_28_st: st('28번가(6)', '28 St (6)', '28丁目(6)', '28街(6)', '28街(6)', '28-я улица (6)', '28 स्ट्रीट (6)', 'ถนนที่ 28 (6)', '28 St (6)'),
  lex_spring_st: st('스프링 스트리트(6)', 'Spring St (6)', 'スプリング・ストリート(6)', '春街(6)', '春街(6)', 'Спринг-стрит (6)', 'स्प्रिंग स्ट्रीट (6)', 'สปริงสตรีต (6)', 'Spring St (6)'),
  bwy_28_st: st('28번가(R·W)', '28 St (R·W)', '28丁目(R·W)', '28街(R·W)', '28街(R·W)', '28-я улица (R·W)', '28 स्ट्रीट (R·W)', 'ถนนที่ 28 (R·W)', '28 St (R·W)'),
  eighth_st_nyu: st('8번가–NYU', '8 St–NYU', '8丁目–NYU', '8街-纽约大学', '8街-紐約大學', '8-я улица — Нью-Йоркский университет', '8 स्ट्रीट–NYU', 'ถนนที่ 8–NYU', '8 St–NYU'),
  prince_st: st('프린스 스트리트', 'Prince St', 'プリンス・ストリート', '王子街', '王子街', 'Принс-стрит', 'प्रिंस स्ट्रीट', 'พรินซ์สตรีต', 'Prince St'),
  city_hall: st('시티홀(R·W)', 'City Hall (R·W)', 'シティ・ホール(R·W)', '市政厅(R·W)', '市政廳(R·W)', 'Сити-Холл (R·W)', 'सिटी हॉल (R·W)', 'ศาลาว่าการ (R·W)', 'Hôtel de ville (R·W)'),
  sixth_23_st: st('23번가(F·M)', '23 St (F·M)', '23丁目(F·M)', '23街(F·M)', '23街(F·M)', '23-я улица (F·M)', '23 स्ट्रीट (F·M)', 'ถนนที่ 23 (F·M)', '23 St (F·M)'),
  seventh_28_st: st('28번가(1)', '28 St (1)', '28丁目(1)', '28街(1)', '28街(1)', '28-я улица (1)', '28 स्ट्रीट (1)', 'ถนนที่ 28 (1)', '28 St (1)'),
  seventh_18_st: st('18번가', '18 St', '18丁目', '18街', '18街', '18-я улица', '18 स्ट्रीट', 'ถนนที่ 18', '18 St'),
  third_av: st('3번 애비뉴', '3 Av', '3番街', '第三大道', '第三大道', 'Третья авеню', '3 एवेन्यू', 'เธิร์ดอเวนิว', '3 Av'),
  bowery: st('바워리', 'Bowery', 'バワリー', '包厘街', '包厘街', 'Бауэри', 'बावरी', 'บาวเวอรี', 'Bowery'),
  ferry_n_williamsburg: st('노스 윌리엄스버그 선착장', 'North Williamsburg Pier', 'ノース・ウィリアムズバーグ桟橋', '北威廉斯堡码头', '北威廉斯堡碼頭', 'Пристань Северный Уильямсберг', 'नॉर्थ विलियम्सबर्ग पियर', 'ท่าเรือวิลเลียมส์เบิร์กเหนือ', 'Embarcadère de North Williamsburg'),
};

const card = (
  en: [string, string],
  ja: [string, string],
  zhCN: [string, string],
  zhTW: [string, string],
  ru: [string, string],
  de: [string, string],
  hi: [string, string],
  es: [string, string],
  th: [string, string],
  fr: [string, string]
): LocalizedText<{ title: string; text: string }> => ({
  en: { title: en[0], text: en[1] },
  ja: { title: ja[0], text: ja[1] },
  'zh-CN': { title: zhCN[0], text: zhCN[1] },
  'zh-TW': { title: zhTW[0], text: zhTW[1] },
  ru: { title: ru[0], text: ru[1] },
  de: { title: de[0], text: de[1] },
  hi: { title: hi[0], text: hi[1] },
  es: { title: es[0], text: es[1] },
  th: { title: th[0], text: th[1] },
  fr: { title: fr[0], text: fr[1] },
});

export const NEWYORK_CARD_I18N: Record<string, LocalizedText<{ title: string; text: string }>> = {
  'ny-news-1': card(
    ["New Year's Eve All-Night Service", 'Receive an extra fare settlement immediately.'],
    ['大晦日の終夜運転', '運賃精算をもう1回受け取る。'],
    ['跨年夜通宵运营', '额外领取一次票款结算。'],
    ['跨年夜通宵營運', '額外領取一次票款結算。'],
    ['Круглосуточное движение в новогоднюю ночь', 'Получите дополнительную выплату сборов немедленно.'],
    ['Silvester-Nachtverkehr', 'Erhalte sofort eine zusätzliche Fahrgeldabrechnung.'],
    ['नववर्ष पूर्व संध्या रात्रि सेवा', 'तुरंत एक अतिरिक्त किराया निपटान प्राप्त करें।'],
    ['Servicio nocturno de Nochevieja', 'Cobra de inmediato una liquidación de tarifas adicional.'],
    ['เดินรถตลอดคืนวันส่งท้ายปีเก่า', 'รับรายได้ค่าโดยสารเพิ่มอีก 1 รอบทันที'],
    ['Service toute la nuit du Nouvel An', 'Recevez immédiatement un règlement des recettes supplémentaire.']
  ),
  'ny-news-2': card(
    ['Brooklyn Bridge Walk Festival', 'Advance to Brooklyn Bridge. Pay rent if operated by another player.'],
    ['ブルックリン橋ウォーキング祭', 'ブルックリン・ブリッジへ移動する。運営社がいれば使用料を支払う。'],
    ['布鲁克林大桥徒步节', '前往布鲁克林大桥站。如有运营方须支付使用费。'],
    ['布魯克林大橋健行節', '前往布魯克林大橋站。如有營運方須支付使用費。'],
    ['Фестиваль прогулок по Бруклинскому мосту', 'Перейдите на Бруклинский мост. Если есть оператор, заплатите сбор.'],
    ['Brooklyn-Bridge-Wanderfest', 'Rücke nach Brooklyn Bridge vor. Zahle Gebühr, falls vergeben.'],
    ['ब्रुकलिन ब्रिज वॉक उत्सव', 'ब्रुकलिन ब्रिज पर जाएँ। यदि किसी का है तो किराया दें।'],
    ['Fiesta del paseo por el puente de Brooklyn', 'Avanza hasta Brooklyn Bridge. Si tiene operador, paga la tarifa.'],
    ['เทศกาลเดินข้ามสะพานบรุกลิน', 'ไปที่สถานีสะพานบรุกลิน หากมีผู้เดินรถ ให้จ่ายค่าใช้สถานี'],
    ['Fête de la traversée du pont de Brooklyn', "Avancez jusqu'à Pont de Brooklyn. S'il y a un exploitant, payez la redevance."]
  ),
  'ny-news-3': card(
    ['Empire State Building Tribute Lights', 'Advance to Herald Sq. Pay rent if operated by another player.'],
    ['エンパイア・ステート・ビル記念ライトアップ', 'ヘラルド・スクエアへ移動する。運営社がいれば使用料を支払う。'],
    ['帝国大厦纪念灯光', '前往先驱广场站。如有运营方须支付使用费。'],
    ['帝國大廈紀念燈光', '前往先驅廣場站。如有營運方須支付使用費。'],
    ['Праздничная подсветка Эмпайр-стейт-билдинг', 'Перейдите на Геральд-сквер. Если есть оператор, заплатите сбор.'],
    ['Gedenkbeleuchtung am Empire State Building', 'Rücke nach Herald Sq vor. Zahle Gebühr, falls vergeben.'],
    ['एम्पायर स्टेट बिल्डिंग स्मारक रोशनी', 'हेराल्ड स्क्वायर पर जाएँ। यदि किसी का है तो किराया दें।'],
    ['Iluminación conmemorativa del Empire State', 'Avanza hasta Herald Sq. Si tiene operador, paga la tarifa.'],
    ['ไฟประดับเชิดชูที่ตึกเอ็มไพร์สเตต', 'ไปที่สถานีเฮรัลด์สแควร์ หากมีผู้เดินรถ ให้จ่ายค่าใช้สถานี'],
    ["Illumination hommage de l'Empire State Building", "Avancez jusqu'à Herald Sq. S'il y a un exploitant, payez la redevance."]
  ),
  'ny-news-4': card(
    ["Nor'easter Floods the Tracks", 'Advance to the nearest Transfer Hub. Pay 2× rent if owned.'],
    ['ノーイースターで線路冠水', '最寄りの乗換ハブへ移動する。運営社がいれば使用料2倍。'],
    ['东北风暴致轨道淹水', '前往最近的换乘枢纽。如有运营方须支付2倍使用费。'],
    ['東北風暴致軌道淹水', '前往最近的轉乘樞紐。如有營運方須支付2倍使用費。'],
    ['Северо-восточный шторм затопил пути', 'Перейдите к ближайшему узлу пересадки. Сбор вдвойне.'],
    ['Nordost-Sturm setzt Gleise unter Wasser', 'Rücke zum nächsten Knoten vor. Zahle doppelte Gebühr.'],
    ['नॉरईस्टर तूफ़ान से ट्रैक जलमग्न', 'निकटतम ट्रांसफ़र हब पर जाएँ। मालिक होने पर दोगुना किराया दें।'],
    ['Temporal del nordeste inunda las vías', 'Avanza hasta el nodo de transbordo más cercano. Si tiene operador, paga el doble de la tarifa.'],
    ['พายุนอร์อีสเตอร์ทำให้น้ำท่วมราง', 'ไปยังสถานีชุมทางที่ใกล้ที่สุด หากมีผู้เดินรถ จ่ายค่าใช้สถานี 2 เท่า'],
    ["Un nor'easter inonde les voies", "Avancez jusqu'au pôle d'échanges le plus proche. S'il y a un exploitant, payez le double de la redevance."]
  ),
  'ny-news-5': card(
    ['Heat Wave Slow Orders', 'Advance to the nearest Transfer Hub. Pay 2× rent if owned.'],
    ['猛暑で徐行運転', '最寄りの乗換ハブへ移動する。運営社がいれば使用料2倍。'],
    ['高温天气减速运行', '前往最近的换乘枢纽。如有运营方须支付2倍使用费。'],
    ['高溫天氣減速運行', '前往最近的轉乘樞紐。如有營運方須支付2倍使用費。'],
    ['Замедление движения из-за жары', 'Перейдите к ближайшему узлу пересадки. Сбор вдвойне.'],
    ['Langsamfahrt wegen Hitzewelle', 'Rücke zum nächsten Knoten vor. Zahle doppelte Gebühr.'],
    ['लू के कारण धीमी गति संचालन', 'निकटतम ट्रांसफ़र हब पर जाएँ। मालिक होने पर दोगुना किराया दें।'],
    ['Marcha lenta por ola de calor', 'Avanza hasta el nodo de transbordo más cercano. Si tiene operador, paga el doble de la tarifa.'],
    ['คำสั่งลดความเร็วช่วงคลื่นความร้อน', 'ไปยังสถานีชุมทางที่ใกล้ที่สุด หากมีผู้เดินรถ จ่ายค่าใช้สถานี 2 เท่า'],
    ['Ralentissements dus à la canicule', "Avancez jusqu'au pôle d'échanges le plus proche. S'il y a un exploitant, payez le double de la redevance."]
  ),
  'ny-news-6': card(
    ['Thanksgiving Day Parade', 'Advance to the nearest Landmark. If owned, pay dice sum × 10.'],
    ['感謝祭パレード', '最寄りの名所へ移動する。運営社がいればサイコロ合計×10を支払う。'],
    ['感恩节大游行', '前往最近的地标站。如有运营方须支付骰子点数×10。'],
    ['感恩節大遊行', '前往最近的地標站。如有營運方須支付骰子點數×10。'],
    ['Парад в День благодарения', 'Перейдите к ближайшей достопримечательности. Оплата: кубики × 10.'],
    ['Thanksgiving-Parade', 'Rücke zum nächsten Wahrzeichen vor. Zahle Augensumme × 10.'],
    ['थैंक्सगिविंग परेड', 'निकटतम लैंडमार्क पर जाएँ। मालिक होने पर पासे का योग × 10 दें।'],
    ['Desfile de Acción de Gracias', 'Avanza hasta el lugar emblemático más cercano. Si tiene operador, paga la suma de los dados × 10.'],
    ['ขบวนพาเหรดวันขอบคุณพระเจ้า', 'ไปยังแลนด์มาร์กที่ใกล้ที่สุด หากมีผู้เดินรถ จ่ายผลรวมลูกเต๋า × 10'],
    ['Parade de Thanksgiving', "Avancez jusqu'au site emblématique le plus proche. S'il y a un exploitant, payez la somme des dés × 10."]
  ),
  'ny-news-7': card(
    ['Broadway Show Ad Deal', 'Collect $3M.'],
    ['ブロードウェイ公演広告契約', '300万ドルを受け取る。'],
    ['百老汇演出广告签约', '获得300万美元。'],
    ['百老匯演出廣告簽約', '獲得300萬美元。'],
    ['Рекламный контракт с бродвейским шоу', 'Получите 3 млн $.'],
    ['Werbevertrag mit Broadway-Show', 'Erhalte 3 Mio. $.'],
    ['ब्रॉडवे शो विज्ञापन अनुबंध', '$3M प्राप्त करें।'],
    ['Contrato publicitario con Broadway', 'Cobra 3 M $.'],
    ['สัญญาโฆษณาละครบรอดเวย์', 'รับ $3 ล้าน'],
    ['Contrat publicitaire avec un spectacle de Broadway', 'Recevez 3 M $.']
  ),
  'ny-news-8': card(
    ['Platform Safety Campaign Award', 'Service Resume Pass. Keep until needed to leave suspension.'],
    ['ホーム安全キャンペーン表彰', '運行再開権。運行停止時に使用できる。'],
    ['站台安全宣传表彰', '复运通行证。停运时可使用。'],
    ['月台安全宣導表揚', '復運通行證。停運時可使用。'],
    ['Награда за кампанию безопасности на платформах', 'Пропуск возобновления. Сохраните до приостановки.'],
    ['Preis für Bahnsteig-Sicherheitskampagne', 'Freigabeschein. Für eine Betriebssperre aufheben.'],
    ['प्लेटफ़ॉर्म सुरक्षा अभियान सम्मान', 'सेवा बहाली पास। निलंबन हटने तक सुरक्षित रखें।'],
    ['Premio a la campaña de seguridad en andenes', 'Pase de reanudación. Consérvalo hasta necesitarlo para salir de una suspensión.'],
    ['รางวัลรณรงค์ความปลอดภัยบนชานชาลา', 'บัตรกลับมาเดินรถ เก็บไว้ใช้เมื่อถูกระงับการเดินรถ'],
    ['Prix de la campagne de sécurité sur les quais', "Laissez-passer de reprise. Conservez-le pour sortir d'une suspension de service."]
  ),
  'ny-news-9': card(
    ['Weekend Shuttle Bus Diversion', 'Move back 3 stations along your recent trail.'],
    ['週末運休・振替バス迂回', '通ってきた道を3駅分戻る。'],
    ['周末改线接驳巴士绕行', '沿途后退3站。'],
    ['週末改線接駁巴士繞行', '沿途後退3站。'],
    ['Объезд на автобусах в выходные', 'Вернитесь на 3 станции назад по маршруту.'],
    ['Wochenend-Umleitung mit Ersatzbussen', 'Gehe 3 Stationen auf deiner Strecke zurück.'],
    ['सप्ताहांत शटल बस डायवर्ज़न', 'अपने हाल के मार्ग पर 3 स्टेशन पीछे जाएँ।'],
    ['Desvío de fin de semana en autobús lanzadera', 'Retrocede 3 estaciones por tu recorrido reciente.'],
    ['รถบัสรับส่งสุดสัปดาห์เปลี่ยนเส้นทาง', 'ถอยกลับไปตามทางเดิม 3 ช่อง'],
    ['Bus de substitution le week-end', 'Reculez de 3 stations sur votre trajet récent.']
  ),
  'ny-news-10': card(
    ['Signal Failure Halts Service', 'Service Suspended.'],
    ['信号故障で運転見合わせ', '運行停止。'],
    ['信号故障暂停运营', '暂停运营。'],
    ['號誌故障暫停營運', '暫停營運。'],
    ['Сбой сигнализации остановил движение', 'Движение приостановлено.'],
    ['Signalstörung legt Betrieb lahm', 'Betrieb ausgesetzt.'],
    ['सिग्नल ख़राबी से सेवा ठप', 'सेवा निलंबित।'],
    ['Fallo de señales detiene el servicio', 'Servicio suspendido.'],
    ['ระบบอาณัติสัญญาณขัดข้อง หยุดเดินรถ', 'ระงับการเดินรถ'],
    ['Panne de signalisation, trafic interrompu', 'Service suspendu.']
  ),
  'ny-news-11': card(
    ['Hurricane Flood Barrier Works', 'Pay $1.5M per facility level and $6M per complex.'],
    ['ハリケーン対策の浸水防壁工事', '施設1段階ごとに150万ドル、複合駅ごとに600万ドルを支払う。'],
    ['飓风防洪屏障工程', '每级设施支付150万美元，每座综合体支付600万美元。'],
    ['颶風防洪屏障工程', '每級設施支付150萬美元，每座綜合體支付600萬美元。'],
    ['Защита от затопления перед ураганами', 'Заплатите 1,5 млн $ за уровень и 6 млн $ за комплекс.'],
    ['Hochwasserschutz gegen Hurrikane', 'Zahle 1,5 Mio. $ pro Stufe und 6 Mio. $ pro Komplex.'],
    ['तूफ़ान बाढ़ अवरोध निर्माण', 'प्रति स्तर $1.5M और प्रति कॉम्प्लेक्स $6M दें।'],
    ['Barreras antiinundación contra huracanes', 'Paga 1,5 M $ por cada nivel de instalación y 6 M $ por cada complejo.'],
    ['ก่อสร้างแนวกั้นน้ำท่วมรับมือเฮอริเคน', 'จ่ายระดับการพัฒนาละ $1.5 ล้าน และคอมเพล็กซ์ละ $6 ล้าน'],
    ['Travaux de digues anti-ouragan', "Payez 1,5 M $ par niveau d'équipement et 6 M $ par complexe."]
  ),
  'ny-news-12': card(
    ['New Train Hall Opens at Penn Station', 'Advance to Penn Station. Pay rent if operated by another player.'],
    ['ペン駅の新駅舎ホール開業', 'ペン駅へ移動する。運営社がいれば使用料を支払う。'],
    ['宾州车站新候车大厅启用', '前往宾州车站。如有运营方须支付使用费。'],
    ['賓州車站新候車大廳啟用', '前往賓州車站。如有營運方須支付使用費。'],
    ['Открытие нового зала на Пенн-Стейшен', 'Перейдите на Пенн-Стейшен. Если есть оператор, заплатите сбор.'],
    ['Neue Bahnhofshalle an der Penn Station', 'Rücke nach Penn Station vor. Zahle Gebühr, falls vergeben.'],
    ['पेन स्टेशन पर नया ट्रेन हॉल खुला', 'पेन स्टेशन पर जाएँ। यदि किसी का है तो किराया दें।'],
    ['Nuevo vestíbulo en Penn Station', 'Avanza hasta Penn Station. Si tiene operador, paga la tarifa.'],
    ['เปิดโถงสถานีใหม่ที่สถานีเพนน์', 'ไปที่สถานีเพนน์ หากมีผู้เดินรถ ให้จ่ายค่าใช้สถานี'],
    ['Nouveau hall ferroviaire à Penn Station', "Avancez jusqu'à Penn Station. S'il y a un exploitant, payez la redevance."]
  ),
  'ny-news-13': card(
    ['Sixth Avenue Halloween Parade', 'Advance to W 4 St. Pay rent if operated by another player.'],
    ['6番街ハロウィン・パレード', '西4丁目へ移動する。運営社がいれば使用料を支払う。'],
    ['第六大道万圣节游行', '前往西4街站。如有运营方须支付使用费。'],
    ['第六大道萬聖節遊行', '前往西4街站。如有營運方須支付使用費。'],
    ['Хэллоуинский парад на Шестой авеню', 'Перейдите на Западную 4-ю улицу. Если есть оператор, заплатите сбор.'],
    ['Halloween-Parade auf der Sixth Avenue', 'Rücke nach W 4 St vor. Zahle Gebühr, falls vergeben.'],
    ['सिक्स्थ एवेन्यू हैलोवीन परेड', 'वेस्ट 4 स्ट्रीट पर जाएँ। यदि किसी का है तो किराया दें।'],
    ['Desfile de Halloween en la Sexta Avenida', 'Avanza hasta W 4 St. Si tiene operador, paga la tarifa.'],
    ['ขบวนพาเหรดฮาโลวีนบนซิกซ์อเวนิว', 'ไปที่สถานีถนนที่ 4 ตะวันตก หากมีผู้เดินรถ ให้จ่ายค่าใช้สถานี'],
    ["Parade d'Halloween de la Sixième Avenue", "Avancez jusqu'à W 4 St. S'il y a un exploitant, payez la redevance."]
  ),
  'ny-news-14': card(
    ['Waterfront Resilience Grant', 'Collect $9M.'],
    ['水辺防災補助金', '900万ドルを受け取る。'],
    ['滨水防灾补贴', '获得900万美元。'],
    ['濱水防災補貼', '獲得900萬美元。'],
    ['Грант на защиту набережных', 'Получите 9 млн $.'],
    ['Förderung für Uferschutz', 'Erhalte 9 Mio. $.'],
    ['तटीय आपदा तैयारी अनुदान', '$9M प्राप्त करें।'],
    ['Subvención de resiliencia costera', 'Cobra 9 M $.'],
    ['เงินอุดหนุนเสริมความแข็งแกร่งริมน้ำ', 'รับ $9 ล้าน'],
    ['Subvention pour la résilience du front de mer', 'Recevez 9 M $.']
  ),
  'ny-news-15': card(
    ['Elected Regional Transit Council Chair', 'Pay $3M to every other operator.'],
    ['首都圏交通協議会議長選出', '他の全運営社に300万ドルずつ支払う。'],
    ['当选都市圈交通协会主席', '向其他每位运营方支付300万美元。'],
    ['當選都會區交通協會主席', '向其他每位營運方支付300萬美元。'],
    ['Избран главой регионального транспортного совета', 'Заплатите по 3 млн $ каждому другому оператору.'],
    ['Vorsitz im regionalen Verkehrsrat', 'Zahle jedem anderen Betreiber 3 Mio. $.'],
    ['क्षेत्रीय परिवहन परिषद अध्यक्ष निर्वाचित', 'अन्य प्रत्येक ऑपरेटर को $3M दें।'],
    ['Elegido presidente del consejo regional de transporte', 'Paga 3 M $ a cada otro operador.'],
    ['ได้รับเลือกเป็นประธานสภาการขนส่งภูมิภาค', 'จ่ายให้ผู้เดินรถรายอื่นรายละ $3 ล้าน'],
    ['Élu président du conseil régional des transports', 'Payez 3 M $ à chaque autre exploitant.']
  ),
  'ny-news-16': card(
    ['Fare Evasion Fine', 'Pay $900K.'],
    ['無賃乗車の過料', '90万ドルを支払う。'],
    ['逃票违规罚款', '支付90万美元。'],
    ['逃票違規罰款', '支付90萬美元。'],
    ['Штраф за безбилетный проезд', 'Заплатите 900 тыс. $.'],
    ['Bußgeld wegen Schwarzfahrens', 'Zahle 900.000 $.'],
    ['बिना टिकट यात्रा जुर्माना', '$900K दें।'],
    ['Multa por evasión de tarifa', 'Paga 900.000 $.'],
    ['ค่าปรับหลบเลี่ยงค่าโดยสาร', 'จ่าย $900,000'],
    ['Amende pour fraude', 'Payez 900 000 $.']
  ),
  'ny-notice-1': card(
    ['Fare Restructuring Approved', 'Receive an extra fare settlement immediately.'],
    ['運賃体系改定認可', '運賃精算をもう1回受け取る。'],
    ['票价体系调整获批', '额外领取一次票款结算。'],
    ['票價體系調整獲批', '額外領取一次票款結算。'],
    ['Новая тарифная система утверждена', 'Получите дополнительную выплату сборов немедленно.'],
    ['Tarifreform genehmigt', 'Erhalte sofort eine zusätzliche Fahrgeldabrechnung.'],
    ['किराया ढाँचा संशोधन स्वीकृत', 'तुरंत एक अतिरिक्त किराया निपटान प्राप्त करें।'],
    ['Reforma tarifaria aprobada', 'Cobra de inmediato una liquidación de tarifas adicional.'],
    ['อนุมัติปรับโครงสร้างค่าโดยสาร', 'รับรายได้ค่าโดยสารเพิ่มอีก 1 รอบทันที'],
    ['Restructuration tarifaire approuvée', 'Recevez immédiatement un règlement des recettes supplémentaire.']
  ),
  'ny-notice-2': card(
    ['Contactless Fare Rebate', 'Collect $12M.'],
    ['タッチ決済運賃還付', '1,200万ドルを受け取る。'],
    ['非接触支付票款返还', '获得1,200万美元。'],
    ['感應支付票款返還', '獲得1,200萬美元。'],
    ['Возврат за бесконтактную оплату', 'Получите 12 млн $.'],
    ['Rückerstattung kontaktloser Fahrgelder', 'Erhalte 12 Mio. $.'],
    ['संपर्करहित किराया रिबेट', '$12M प्राप्त करें।'],
    ['Reembolso del pago sin contacto', 'Cobra 12 M $.'],
    ['เงินคืนค่าโดยสารแบบไร้สัมผัส', 'รับ $12 ล้าน'],
    ['Remise sur le paiement sans contact', 'Recevez 12 M $.']
  ),
  'ny-notice-3': card(
    ['System-wide Safety Inspection', 'Pay $3M.'],
    ['全線精密安全点検', '300万ドルを支払う。'],
    ['全线精密安全检查', '支付300万美元。'],
    ['全線精密安全檢查', '支付300萬美元。'],
    ['Проверка безопасности всей сети', 'Заплатите 3 млн $.'],
    ['Netzweite Sicherheitsprüfung', 'Zahle 3 Mio. $.'],
    ['सभी लाइनों का गहन सुरक्षा निरीक्षण', '$3M दें।'],
    ['Inspección de seguridad de toda la red', 'Paga 3 M $.'],
    ['ตรวจสอบความปลอดภัยทั่วทั้งระบบ', 'จ่าย $3 ล้าน'],
    ['Inspection de sécurité sur tout le réseau', 'Payez 3 M $.']
  ),
  'ny-notice-4': card(
    ['Station Retail Lease Sale', 'Collect $3M.'],
    ['駅構内商業賃借権売却', '300万ドルを受け取る。'],
    ['车站商业租赁权出让', '获得300万美元。'],
    ['車站商業租賃權出讓', '獲得300萬美元。'],
    ['Продажа аренды торговых площадей', 'Получите 3 млн $.'],
    ['Verkauf von Ladenmietrechten', 'Erhalte 3 Mio. $.'],
    ['स्टेशन खुदरा पट्टा बिक्री', '$3M प्राप्त करें।'],
    ['Venta de concesiones comerciales', 'Cobra 3 M $.'],
    ['ขายสิทธิการเช่าพื้นที่ค้าปลีกในสถานี', 'รับ $3 ล้าน'],
    ['Vente de baux commerciaux en station', 'Recevez 3 M $.']
  ),
  'ny-notice-5': card(
    ['Zero-Incident Commendation', 'Service Resume Pass. Keep until needed to leave suspension.'],
    ['無事故安全表彰', '運行再開権。運行停止時に使用できる。'],
    ['安全生产标兵表彰', '复运通行证。停运时可使用。'],
    ['安全生產標兵表彰', '復運通行證。停運時可使用。'],
    ['Благодарность за безаварийность', 'Пропуск возобновления. Сохраните до приостановки.'],
    ['Auszeichnung für Unfallfreiheit', 'Freigabeschein. Für eine Betriebssperre aufheben.'],
    ['शून्य-दुर्घटना प्रशस्ति पत्र', 'सेवा बहाली पास। निलंबन हटने तक सुरक्षित रखें।'],
    ['Mención por cero incidentes', 'Pase de reanudación. Consérvalo hasta necesitarlo para salir de una suspensión.'],
    ['คำชมเชยไร้เหตุขัดข้อง', 'บัตรกลับมาเดินรถ เก็บไว้ใช้เมื่อถูกระงับการเดินรถ'],
    ['Distinction zéro incident', "Laissez-passer de reprise. Conservez-le pour sortir d'une suspension de service."]
  ),
  'ny-notice-6': card(
    ['Special Safety Audit', 'Service Suspended.'],
    ['特別安全監査', '運行停止。'],
    ['专项安全督查', '暂停运营。'],
    ['專項安全督查', '暫停營運。'],
    ['Специальная проверка безопасности', 'Движение приостановлено.'],
    ['Sonderprüfung der Sicherheit', 'Betrieb ausgesetzt.'],
    ['विशेष सुरक्षा ऑडिट', 'सेवा निलंबित।'],
    ['Auditoría especial de seguridad', 'Servicio suspendido.'],
    ['ตรวจสอบความปลอดภัยเป็นกรณีพิเศษ', 'ระงับการเดินรถ'],
    ['Audit spécial de sécurité', 'Service suspendu.']
  ),
  'ny-notice-7': card(
    ['Tourist Pass Revenue Share', 'Collect $6M.'],
    ['観光パス収益配分', '600万ドルを受け取る。'],
    ['旅游通票收益分成', '获得600万美元。'],
    ['旅遊通票收益分成', '獲得600萬美元。'],
    ['Доля от туристических проездных', 'Получите 6 млн $.'],
    ['Anteil an Touristenpässen', 'Erhalte 6 Mio. $.'],
    ['टूरिस्ट पास राजस्व हिस्सा', '$6M प्राप्त करें।'],
    ['Reparto del abono turístico', 'Cobra 6 M $.'],
    ['ส่วนแบ่งรายได้บัตรนักท่องเที่ยว', 'รับ $6 ล้าน'],
    ['Part des recettes du pass touristique', 'Recevez 6 M $.']
  ),
  'ny-notice-8': card(
    ['Energy Savings Rebate', 'Collect $1.2M.'],
    ['省エネ還付金', '120万ドルを受け取る。'],
    ['节能返还', '获得120万美元。'],
    ['節能返還', '獲得120萬美元。'],
    ['Возврат за энергосбережение', 'Получите 1,2 млн $.'],
    ['Energiespar-Rückerstattung', 'Erhalte 1,2 Mio. $.'],
    ['ऊर्जा बचत रिबेट', '$1.2M प्राप्त करें।'],
    ['Reembolso por ahorro energético', 'Cobra 1,2 M $.'],
    ['เงินคืนจากการประหยัดพลังงาน', 'รับ $1.2 ล้าน'],
    ["Remise pour économies d'énergie", 'Recevez 1,2 M $.']
  ),
  'ny-notice-9': card(
    ['First Subway Anniversary (1904)', 'Collect $600K from every other operator.'],
    ['1904年地下鉄開業記念日', '他の全運営社から60万ドルずつ受け取る。'],
    ['1904年首条地铁开通纪念日', '向其他每位运营方收取60万美元。'],
    ['1904年首條地鐵通車紀念日', '向其他每位營運方收取60萬美元。'],
    ['Годовщина первого метро (1904)', 'Получите по 600 тыс. $ с каждого другого оператора.'],
    ['Jahrestag der ersten U-Bahn (1904)', 'Erhalte von jedem anderen Betreiber 600.000 $.'],
    ['पहली सबवे (1904) की वर्षगाँठ', 'अन्य प्रत्येक ऑपरेटर से $600K प्राप्त करें।'],
    ['Aniversario del primer metro (1904)', 'Cobra 600.000 $ de cada otro operador.'],
    ['วันครบรอบรถไฟใต้ดินสายแรก (1904)', 'รับจากผู้เดินรถรายอื่นรายละ $600,000'],
    ['Anniversaire du premier métro (1904)', 'Recevez 600 000 $ de chaque autre exploitant.']
  ),
  'ny-notice-10': card(
    ['Transit Insurance Maturity', 'Collect $6M.'],
    ['鉄道保険満期金', '600万ドルを受け取る。'],
    ['轨交保险到期赔付', '获得600万美元。'],
    ['軌交保險到期理賠', '獲得600萬美元。'],
    ['Выплата по страховке', 'Получите 6 млн $.'],
    ['Ablauf der Verkehrsversicherung', 'Erhalte 6 Mio. $.'],
    ['परिवहन बीमा परिपक्वता', '$6M प्राप्त करें।'],
    ['Vencimiento del seguro ferroviario', 'Cobra 6 M $.'],
    ['ประกันภัยการขนส่งครบกำหนด', 'รับ $6 ล้าน'],
    ["Échéance de l'assurance transport", 'Recevez 6 M $.']
  ),
  'ny-notice-11': card(
    ['Old City Hall Station Preservation', 'Pay $6M.'],
    ['旧シティ・ホール駅保存工事', '600万ドルを支払う。'],
    ['旧市政厅站保护工程', '支付600万美元。'],
    ['舊市政廳站保護工程', '支付600萬美元。'],
    ['Реставрация старой станции «Сити-Холл»', 'Заплатите 6 млн $.'],
    ['Erhalt des alten Bahnhofs City Hall', 'Zahle 6 Mio. $.'],
    ['पुराने सिटी हॉल स्टेशन का संरक्षण', '$6M दें।'],
    ['Conservación de la antigua estación City Hall', 'Paga 6 M $.'],
    ['อนุรักษ์สถานีศาลาว่าการเก่า', 'จ่าย $6 ล้าน'],
    ["Préservation de l'ancienne station City Hall", 'Payez 6 M $.']
  ),
  'ny-notice-12': card(
    ['Train Operator Training', 'Pay $3M.'],
    ['運転士養成研修', '300万ドルを支払う。'],
    ['司机培训课程', '支付300万美元。'],
    ['司機培訓課程', '支付300萬美元。'],
    ['Обучение машинистов', 'Заплатите 3 млн $.'],
    ['Ausbildung der Triebfahrzeugführer', 'Zahle 3 Mio. $.'],
    ['ट्रेन चालक प्रशिक्षण', '$3M दें।'],
    ['Formación de maquinistas', 'Paga 3 M $.'],
    ['ฝึกอบรมพนักงานขับรถไฟ', 'จ่าย $3 ล้าน'],
    ['Formation des conducteurs', 'Payez 3 M $.']
  ),
  'ny-notice-13': card(
    ['Overnight Service Advisory Fee', 'Collect $1.5M.'],
    ['深夜運行諮問料', '150万ドルを受け取る。'],
    ['夜间运营咨询费', '获得150万美元。'],
    ['夜間營運諮詢費', '獲得150萬美元。'],
    ['Консультация по ночному движению', 'Получите 1,5 млн $.'],
    ['Honorar für Nachtverkehrsberatung', 'Erhalte 1,5 Mio. $.'],
    ['रात्रि सेवा परामर्श शुल्क', '$1.5M प्राप्त करें।'],
    ['Honorarios de asesoría nocturna', 'Cobra 1,5 M $.'],
    ['ค่าที่ปรึกษาการเดินรถช่วงกลางคืน', 'รับ $1.5 ล้าน'],
    ['Honoraires de conseil sur le service de nuit', 'Recevez 1,5 M $.']
  ),
  'ny-notice-14': card(
    ['Accessibility (ADA) Retrofit Order', 'Pay $2.4M per facility level and $6.9M per complex.'],
    ['バリアフリー(ADA)改修命令', '施設1段階ごとに240万ドル、複合駅ごとに690万ドルを支払う。'],
    ['无障碍(ADA)改造令', '每级设施支付240万美元，每座综合体支付690万美元。'],
    ['無障礙(ADA)改造令', '每級設施支付240萬美元，每座綜合體支付690萬美元。'],
    ['Модернизация доступности (ADA)', 'Заплатите 2,4 млн $ за уровень и 6,9 млн $ за комплекс.'],
    ['Barrierefreier Umbau (ADA)', 'Zahle 2,4 Mio. $ pro Stufe und 6,9 Mio. $ pro Komplex.'],
    ['सुगम्यता (ADA) सुधार आदेश', 'प्रति स्तर $2.4M और प्रति कॉम्प्लेक्स $6.9M दें।'],
    ['Reforma de accesibilidad (ADA)', 'Paga 2,4 M $ por cada nivel de instalación y 6,9 M $ por cada complejo.'],
    ['คำสั่งปรับปรุงเพื่อการเข้าถึง (ADA)', 'จ่ายระดับการพัฒนาละ $2.4 ล้าน และคอมเพล็กซ์ละ $6.9 ล้าน'],
    ['Mise en accessibilité (ADA) obligatoire', "Payez 2,4 M $ par niveau d'équipement et 6,9 M $ par complexe."]
  ),
  'ny-notice-15': card(
    ['Most Beautiful Station Runner-up', 'Collect $600K.'],
    ['美しい駅評価2位', '60万ドルを受け取る。'],
    ['最美车站评选第二名', '获得60万美元。'],
    ['最美車站評選第二名', '獲得60萬美元。'],
    ['2-е место в конкурсе красивых станций', 'Получите 600 тыс. $.'],
    ['2. Platz: schönster Bahnhof', 'Erhalte 600.000 $.'],
    ['सबसे सुंदर स्टेशन उपविजेता', '$600K प्राप्त करें।'],
    ['2.º puesto a la estación más bella', 'Cobra 600.000 $.'],
    ['รองชนะเลิศสถานีที่สวยที่สุด', 'รับ $600,000'],
    ['2e place de la plus belle station', 'Recevez 600 000 $.']
  ),
  'ny-notice-16': card(
    ['Transit Fund Rebate', 'Collect $6M.'],
    ['交通基金返還', '600万ドルを受け取る。'],
    ['交通基金返还', '获得600万美元。'],
    ['交通基金返還', '獲得600萬美元。'],
    ['Возврат из фонда транспорта', 'Получите 6 млн $.'],
    ['Rückzahlung aus dem Verkehrsfonds', 'Erhalte 6 Mio. $.'],
    ['परिवहन निधि वापसी', '$6M प्राप्त करें।'],
    ['Reembolso del fondo de transporte', 'Cobra 6 M $.'],
    ['เงินคืนจากกองทุนการขนส่ง', 'รับ $6 ล้าน'],
    ['Remboursement du fonds des transports', 'Recevez 6 M $.']
  ),
};

// ---- Arabic (ar) ----------------------------------------------------------------------------
const AR_STATIONS: Record<string, string | readonly [string, string]> = {
  times_sq: ['تايمز سكوير–الشارع 42', 'تايمز سكوير–الشارع 42 · بورت أوثوريتي'],
  fifth_av: ['الجادة الخامسة', 'الجادة الخامسة · الشارع 42–حديقة براينت'],
  grand_central: ['غراند سنترال', 'غراند سنترال–الشارع 42'],
  vernon_jackson: ['فيرنون–جاكسون', 'بوليفارد فيرنون–جادة جاكسون'],
  hunters_point: 'جادة هانترز بوينت',
  court_sq: 'كورت سكوير',
  greenpoint_av: 'جادة غرينبوينت',
  nassau_av: 'جادة ناسو',
  metropolitan_av: ['جادة متروبوليتان', 'جادة متروبوليتان · شارع لوريمر'],
  g_broadway: 'برودواي (G)',
  g_flushing_av: 'جادة فلاشينغ',
  myrtle_willoughby: ['ميرتل–ويلوبي', 'جادتا ميرتل–ويلوبي'],
  bedford_nostrand: ['بيدفورد–نوستراند', 'جادتا بيدفورد–نوستراند'],
  clinton_washington: ['كلينتون–واشنطن', 'جادتا كلينتون–واشنطن'],
  g_fulton_st: 'شارع فولتون (G)',
  hoyt_schermerhorn: ['هويت–شيرمرهورن', 'شارعا هويت–شيرمرهورن'],
  jay_st: ['شارع جاي', 'شارع جاي–ميتروتك'],
  high_st: 'هاي ستريت',
  fulton_center: ['مركز فولتون', 'مركز فولتون · مركز التجارة العالمي'],
  chambers_st: ['شارع تشامبرز', 'شارع تشامبرز · بارك بليس · شارع كورتلاندت'],
  ac_canal_st: 'شارع كانال (A·C·E)',
  w4_st: ['الشارع 4 الغربي', 'الشارع 4 الغربي–ساحة واشنطن'],
  ac_14_st: 'الشارع 14–الجادة الثامنة',
  ac_23_st: 'الشارع 23 (C·E)',
  penn_station: ['محطة بن', 'الشارع 34–محطة بن'],
  lex_33_st: 'الشارع 33',
  lex_23_st: 'الشارع 23–كلية باروخ',
  union_sq: ['يونيون سكوير', 'الشارع 14–يونيون سكوير'],
  astor_pl: 'أستور بليس',
  bleecker_st: ['شارع بليكر', 'شارع بليكر · برودواي–شارع لافاييت'],
  canal_st: 'شارع كانال',
  brooklyn_bridge: ['جسر بروكلين', 'جسر بروكلين–مبنى البلدية'],
  herald_sq: ['هيرالد سكوير', 'الشارع 34–هيرالد سكوير'],
  bwy_23_st: 'الشارع 23–فلاتآيرون',
  sixth_14_st: ['الشارع 14–الجادة السادسة', 'الشارع 14 · الجادة السادسة'],
  second_av: 'الجادة الثانية',
  delancey_essex: ['ديلانسي–إسكس', 'شارع ديلانسي–شارع إسكس'],
  east_broadway: 'إيست برودواي',
  york_st: 'شارع يورك',
  seventh_23_st: 'الشارع 23 (1)',
  first_av: 'الجادة الأولى',
  bedford_av: 'جادة بيدفورد',
  ferry_greenpoint: 'رصيف غرينبوينت',
  ferry_s_williamsburg: 'رصيف جنوب ويليامزبرغ',
  g_21_st: 'الشارع 21',
  classon_av: 'جادة كلاسون',
  ac_spring_st: 'شارع سبرينغ (C·E)',
  lex_28_st: 'الشارع 28 (6)',
  lex_spring_st: 'شارع سبرينغ (6)',
  bwy_28_st: 'الشارع 28 (R·W)',
  eighth_st_nyu: 'الشارع 8–NYU',
  prince_st: 'شارع برنس',
  city_hall: 'مبنى البلدية (R·W)',
  sixth_23_st: 'الشارع 23 (F·M)',
  seventh_28_st: 'الشارع 28 (1)',
  seventh_18_st: 'الشارع 18',
  third_av: 'الجادة الثالثة',
  bowery: 'باوري',
  ferry_n_williamsburg: 'رصيف شمال ويليامزبرغ',
};
const AR_CARDS: Record<string, readonly [string, string]> = {
  'ny-news-1': ['تشغيل طوال ليلة رأس السنة', 'احصل فورًا على تسوية أجرة إضافية واحدة'],
  'ny-news-2': ['مهرجان المشي على جسر بروكلين', 'انتقل إلى محطة جسر بروكلين. إن كان لها مشغّل فادفع رسوم الاستخدام'],
  'ny-news-3': ['إضاءة تذكارية لمبنى إمباير ستيت', 'انتقل إلى محطة هيرالد سكوير. إن كان لها مشغّل فادفع رسوم الاستخدام'],
  'ny-news-4': ['عاصفة نورإيستر تُغرق القضبان', 'انتقل إلى أقرب محطة تبادل. إن كان لها مشغّل فادفع ضعف رسوم الاستخدام'],
  'ny-news-5': ['تخفيف السرعة بسبب موجة الحر', 'انتقل إلى أقرب محطة تبادل. إن كان لها مشغّل فادفع ضعف رسوم الاستخدام'],
  'ny-news-6': ['موكب عيد الشكر', 'انتقل إلى أقرب معلم. إن كان له مشغّل فادفع مجموع النرد × 10'],
  'ny-news-7': ['عقد إعلاني مع عرض في برودواي', 'احصل على 3 مليون $'],
  'ny-news-8': ['جائزة حملة السلامة على الأرصفة', 'تصريح الاستئناف. احتفظ به لاستخدامه عند إيقاف الخدمة'],
  'ny-news-9': ['تحويل إلى حافلات بديلة في نهاية الأسبوع', 'ارجع 3 محطات في الطريق الذي جئت منه'],
  'ny-news-10': ['عطل في الإشارات يوقف الخدمة', 'إيقاف الخدمة'],
  'ny-news-11': ['أعمال حواجز الفيضانات ضد الأعاصير', 'ادفع 1.5 مليون $ عن كل مستوى تطوير و 6 مليون $ عن كل مجمّع'],
  'ny-news-12': ['افتتاح قاعة قطارات جديدة في محطة بن', 'انتقل إلى محطة بن. إن كان لها مشغّل فادفع رسوم الاستخدام'],
  'ny-news-13': ['موكب الهالوين في الجادة السادسة', 'انتقل إلى محطة الشارع 4 الغربي. إن كان لها مشغّل فادفع رسوم الاستخدام'],
  'ny-news-14': ['منحة صمود الواجهة المائية', 'احصل على 9 مليون $'],
  'ny-news-15': ['انتخابك رئيسًا لمجلس النقل الإقليمي', 'ادفع 3 مليون $ لكل مشغّل آخر'],
  'ny-news-16': ['غرامة التهرب من دفع الأجرة', 'ادفع 900,000 $'],
  'ny-notice-1': ['إقرار إعادة هيكلة الأجور', 'احصل فورًا على تسوية أجرة إضافية واحدة'],
  'ny-notice-2': ['استرداد أجرة الدفع اللاتلامسي', 'احصل على 12 مليون $'],
  'ny-notice-3': ['فحص سلامة شامل للشبكة', 'ادفع 3 مليون $'],
  'ny-notice-4': ['بيع عقود إيجار المتاجر في المحطات', 'احصل على 3 مليون $'],
  'ny-notice-5': ['تنويه لانعدام الحوادث', 'تصريح الاستئناف. احتفظ به لاستخدامه عند إيقاف الخدمة'],
  'ny-notice-6': ['تدقيق سلامة خاص', 'إيقاف الخدمة'],
  'ny-notice-7': ['حصة من إيرادات بطاقة السياح', 'احصل على 6 مليون $'],
  'ny-notice-8': ['استرداد توفير الطاقة', 'احصل على 1.2 مليون $'],
  'ny-notice-9': ['ذكرى أول مترو أنفاق (1904)', 'احصل على 600,000 $ من كل مشغّل آخر'],
  'ny-notice-10': ['استحقاق تأمين النقل', 'احصل على 6 مليون $'],
  'ny-notice-11': ['صون محطة سيتي هول القديمة', 'ادفع 6 مليون $'],
  'ny-notice-12': ['تدريب سائقي القطارات', 'ادفع 3 مليون $'],
  'ny-notice-13': ['رسوم استشارات الخدمة الليلية', 'احصل على 1.5 مليون $'],
  'ny-notice-14': ['أمر تجهيز المحطات لذوي الإعاقة (ADA)', 'ادفع 2.4 مليون $ عن كل مستوى تطوير و 6.9 مليون $ عن كل مجمّع'],
  'ny-notice-15': ['وصيف جائزة أجمل محطة', 'احصل على 600,000 $'],
  'ny-notice-16': ['استرداد من صندوق النقل', 'احصل على 6 مليون $'],
};
addLocaleStationNames(NEWYORK_STATION_I18N, 'ar', AR_STATIONS, 'newyork');
addLocaleCards(NEWYORK_CARD_I18N, 'ar', AR_CARDS, 'newyork');

// ---- Portuguese (pt) ------------------------------------------------------------------------
const PT_STATIONS: Record<string, string | readonly [string, string]> = {
  times_sq: ['Times Sq–42 St', 'Times Sq–42 St · Port Authority'],
  fifth_av: ['5 Av', '5 Av · 42 St–Bryant Park'],
  grand_central: ['Grand Central', 'Grand Central–42 St'],
  vernon_jackson: ['Vernon–Jackson', 'Vernon Blvd–Jackson Av'],
  hunters_point: 'Hunters Point Av',
  court_sq: 'Court Sq',
  greenpoint_av: 'Greenpoint Av',
  nassau_av: 'Nassau Av',
  metropolitan_av: ['Metropolitan Av', 'Metropolitan Av · Lorimer St'],
  g_broadway: 'Broadway (G)',
  g_flushing_av: 'Flushing Av',
  myrtle_willoughby: ['Myrtle–Willoughby', 'Myrtle–Willoughby Avs'],
  bedford_nostrand: ['Bedford–Nostrand', 'Bedford–Nostrand Avs'],
  clinton_washington: ['Clinton–Washington', 'Clinton–Washington Avs'],
  g_fulton_st: 'Fulton St (G)',
  hoyt_schermerhorn: ['Hoyt–Schermerhorn', 'Hoyt–Schermerhorn Sts'],
  jay_st: ['Jay St', 'Jay St–MetroTech'],
  high_st: 'High St',
  fulton_center: ['Fulton Center', 'Fulton Center · World Trade Center'],
  chambers_st: ['Chambers St', 'Chambers St · Park Pl · Cortlandt St'],
  ac_canal_st: 'Canal St (A·C·E)',
  w4_st: ['W 4 St', 'W 4 St–Washington Sq'],
  ac_14_st: '14 St–8 Av',
  ac_23_st: '23 St (C·E)',
  penn_station: ['Penn Station', '34 St–Penn Station'],
  lex_33_st: '33 St',
  lex_23_st: '23 St–Baruch College',
  union_sq: ['Union Sq', '14 St–Union Sq'],
  astor_pl: 'Astor Pl',
  bleecker_st: ['Bleecker St', 'Bleecker St · Broadway–Lafayette St'],
  canal_st: 'Canal St',
  brooklyn_bridge: ['Ponte do Brooklyn', 'Ponte do Brooklyn–Prefeitura'],
  herald_sq: ['Herald Sq', '34 St–Herald Sq'],
  bwy_23_st: '23 St–Flatiron',
  sixth_14_st: ['14 St–6 Av', '14 St · 6 Av'],
  second_av: '2 Av',
  delancey_essex: ['Delancey–Essex', 'Delancey St–Essex St'],
  east_broadway: 'East Broadway',
  york_st: 'York St',
  seventh_23_st: '23 St (1)',
  first_av: '1 Av',
  bedford_av: 'Bedford Av',
  ferry_greenpoint: 'Píer de Greenpoint',
  ferry_s_williamsburg: 'Píer de South Williamsburg',
  g_21_st: '21 St',
  classon_av: 'Classon Av',
  ac_spring_st: 'Spring St (C·E)',
  lex_28_st: '28 St (6)',
  lex_spring_st: 'Spring St (6)',
  bwy_28_st: '28 St (R·W)',
  eighth_st_nyu: '8 St–NYU',
  prince_st: 'Prince St',
  city_hall: 'Prefeitura (R·W)',
  sixth_23_st: '23 St (F·M)',
  seventh_28_st: '28 St (1)',
  seventh_18_st: '18 St',
  third_av: '3 Av',
  bowery: 'Bowery',
  ferry_n_williamsburg: 'Píer de North Williamsburg',
};
const PT_CARDS: Record<string, readonly [string, string]> = {
  'ny-news-1': ['Serviço a noite toda no Réveillon', 'Receba imediatamente um repasse tarifário extra.'],
  'ny-news-2': ['Festival de caminhada na Ponte do Brooklyn', 'Avance até a Ponte do Brooklyn. Se houver operadora, pague a taxa de uso.'],
  'ny-news-3': ['Iluminação em homenagem no Empire State Building', 'Avance até Herald Sq. Se houver operadora, pague a taxa de uso.'],
  'ny-news-4': ["Nor'easter inunda os trilhos", 'Avance até o polo de integração mais próximo. Se houver operadora, pague o dobro da taxa de uso.'],
  'ny-news-5': ['Redução de velocidade por onda de calor', 'Avance até o polo de integração mais próximo. Se houver operadora, pague o dobro da taxa de uso.'],
  'ny-news-6': ['Desfile de Ação de Graças', 'Avance até o ponto turístico mais próximo. Se houver operadora, pague a soma dos dados × 10.'],
  'ny-news-7': ['Contrato publicitário com a Broadway', 'Receba $ 3 mi.'],
  'ny-news-8': ['Prêmio da campanha de segurança nas plataformas', 'Passe de retomada. Guarde-o para sair de uma suspensão de serviço.'],
  'ny-news-9': ['Ônibus substitutos no fim de semana', 'Volte 3 estações pelo trajeto percorrido.'],
  'ny-news-10': ['Falha de sinalização interrompe o serviço', 'Serviço suspenso.'],
  'ny-news-11': ['Obras de barreiras contra inundações de furacões', 'Pague $ 1,5 mi por nível de instalação e $ 6 mi por complexo.'],
  'ny-news-12': ['Novo saguão ferroviário na Penn Station', 'Avance até Penn Station. Se houver operadora, pague a taxa de uso.'],
  'ny-news-13': ['Desfile de Halloween da Sexta Avenida', 'Avance até W 4 St. Se houver operadora, pague a taxa de uso.'],
  'ny-news-14': ['Subsídio de resiliência da orla', 'Receba $ 9 mi.'],
  'ny-news-15': ['Eleito presidente do conselho regional de transportes', 'Pague $ 3 mi a cada outra operadora.'],
  'ny-news-16': ['Multa por evasão de tarifa', 'Pague $ 900.000.'],
  'ny-notice-1': ['Reestruturação tarifária aprovada', 'Receba imediatamente um repasse tarifário extra.'],
  'ny-notice-2': ['Reembolso do pagamento por aproximação', 'Receba $ 12 mi.'],
  'ny-notice-3': ['Inspeção de segurança em toda a rede', 'Pague $ 3 mi.'],
  'ny-notice-4': ['Venda de concessões comerciais nas estações', 'Receba $ 3 mi.'],
  'ny-notice-5': ['Menção honrosa por zero incidentes', 'Passe de retomada. Guarde-o para sair de uma suspensão de serviço.'],
  'ny-notice-6': ['Auditoria especial de segurança', 'Serviço suspenso.'],
  'ny-notice-7': ['Participação na receita do passe turístico', 'Receba $ 6 mi.'],
  'ny-notice-8': ['Reembolso por economia de energia', 'Receba $ 1,2 mi.'],
  'ny-notice-9': ['Aniversário do primeiro metrô (1904)', 'Receba $ 600.000 de cada outra operadora.'],
  'ny-notice-10': ['Vencimento do seguro de transporte', 'Receba $ 6 mi.'],
  'ny-notice-11': ['Preservação da antiga estação City Hall', 'Pague $ 6 mi.'],
  'ny-notice-12': ['Treinamento de condutores', 'Pague $ 3 mi.'],
  'ny-notice-13': ['Honorários de consultoria do serviço noturno', 'Receba $ 1,5 mi.'],
  'ny-notice-14': ['Ordem de reforma para acessibilidade (ADA)', 'Pague $ 2,4 mi por nível de instalação e $ 6,9 mi por complexo.'],
  'ny-notice-15': ['Segundo lugar de estação mais bonita', 'Receba $ 600.000.'],
  'ny-notice-16': ['Reembolso do fundo de transporte', 'Receba $ 6 mi.'],
};
addLocaleStationNames(NEWYORK_STATION_I18N, 'pt', PT_STATIONS, 'newyork');
addLocaleCards(NEWYORK_CARD_I18N, 'pt', PT_CARDS, 'newyork');
