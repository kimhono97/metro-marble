import { BgmAct, CityOperatorNames, LocalizedText } from '../../core/types';
import { addLocaleCards, addLocaleStationNames, addLocaleText } from '../localeOverlay';

export const SANTIAGO_MAP_I18N: LocalizedText<{
  name: string;
  subtitle: string;
  currencyUnit?: string;
}> = {
  ko: { name: '산티아고', subtitle: '1·4·4A·2호선 순환 링 + 3·5·6호선 · 42개 역', currencyUnit: '억' },
  en: { name: 'Santiago', subtitle: 'L1·L4·L4A·L2 Ring + L3·L5·L6 · 42 Stations', currencyUnit: 'B' },
  ja: { name: 'サンティアゴ', subtitle: '1・4・4A・2号線環状 + 3・5・6号線 · 42駅', currencyUnit: '億' },
  'zh-CN': { name: '圣地亚哥', subtitle: '1·4·4A·2号线环线 + 3·5·6号线 · 42座车站', currencyUnit: '亿' },
  'zh-TW': { name: '聖地牙哥', subtitle: '1·4·4A·2號線環線 + 3·5·6號線 · 42座車站', currencyUnit: '億' },
  ru: { name: 'Сантьяго', subtitle: 'Кольцо L1·L4·L4A·L2 + L3·L5·L6 · 42 станции', currencyUnit: 'млрд' },
  de: { name: 'Santiago', subtitle: 'Ring L1·L4·L4A·L2 + L3·L5·L6 · 42 Stationen', currencyUnit: 'Mrd.' },
  hi: { name: 'सैंटियागो', subtitle: 'L1·L4·L4A·L2 रिंग + L3·L5·L6 · 42 स्टेशन', currencyUnit: 'अरब' },
  es: { name: 'Santiago', subtitle: 'Anillo L1·L4·L4A·L2 + L3·L5·L6 · 42 estaciones', currencyUnit: 'MM' },
  th: { name: 'ซันติอาโก', subtitle: 'วงแหวน L1·L4·L4A·L2 + L3·L5·L6 · 42 สถานี', currencyUnit: 'พันล้าน' },
  fr: { name: 'Santiago', subtitle: 'Boucle L1·L4·L4A·L2 + L3·L5·L6 · 42 stations', currencyUnit: 'Md' },
  ar: { name: 'سانتياغو', subtitle: 'حلقة L1·L4·L4A·L2 + L3·L5·L6 · 42 محطة', currencyUnit: 'مليار' },
  pt: { name: 'Santiago', subtitle: 'Anel L1·L4·L4A·L2 + L3·L5·L6 · 42 estações', currencyUnit: 'bi' },
  it: { name: 'Santiago', subtitle: 'Anello L1·L4·L4A·L2 + L3·L5·L6 · 42 stazioni', currencyUnit: 'mld' },
};

export const SANTIAGO_BGM_ACT_STYLES: LocalizedText<Record<BgmAct, string>> = {
  ko: { A: '차랑고 · 안데스 쿠에카', B: '산티아고 인디 신스팝', C: '안데스 일렉트로 피날레' },
  en: { A: 'Charango & Andean Cueca', B: 'Santiago Indie Synth-Pop', C: 'Andean-Electro Finale' },
  ja: { A: 'チャランゴ・アンデス民謡', B: 'サンティアゴ・インディーポップ', C: 'アンデス・エレクトロ終曲' },
  'zh-CN': { A: '查朗戈 · 安第斯民谣', B: '圣地亚哥独立合成流行', C: '安第斯电音终章' },
  'zh-TW': { A: '查朗戈 · 安地斯民謠', B: '聖地牙哥獨立合成流行', C: '安地斯電音終章' },
  ru: { A: 'Чаранго и андская куэка', B: 'Инди-синти-поп Сантьяго', C: 'Андский электро-финал' },
  de: { A: 'Charango & Anden-Cueca', B: 'Santiago Indie-Synthpop', C: 'Anden-Elektro-Finale' },
  hi: { A: 'चारांगो और एंडीज़ लोकधुन', B: 'सैंटियागो इंडी सिंथ-पॉप', C: 'एंडीज़-इलेक्ट्रो फ़िनाले' },
  es: { A: 'Charango y cueca andina', B: 'Synth-pop indie santiaguino', C: 'Final andino-electrónico' },
  th: { A: 'ชารังโกและคิวเอกาแอนดีส', B: 'ซินธ์ป็อปอินดี้ซันติอาโก', C: 'ฟินาเล่แอนดีสอิเล็กโทร' },
  fr: { A: 'Charango & cueca andine', B: 'Synth-pop indie de Santiago', C: 'Final andin-électro' },
  ar: { A: 'تشارانغو وإيقاع الأنديز', B: 'سينث بوب إندي سانتياغو', C: 'خاتمة الأنديز الإلكترونية' },
  pt: { A: 'Charango e cueca andina', B: 'Synth-pop indie de Santiago', C: 'Final andino-eletrônico' },
  it: { A: 'Charango e cueca andina', B: 'Synth-pop indie di Santiago', C: 'Finale andino-elettronico' },
};

export const SANTIAGO_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = {
  ko: {
    defaultHuman: '안데스 철도',
    defaultGuest: '마포초 운수',
    aiPool: ['코르디예라 레일', '알라메다 전철', '프로비덴시아 익스프레스', '뉴뇨아 트램웨이', '콘도르 메트로', '산 크리스토발 철도', '아라우카리아 운수', '파시피코 라인', '라스 콘데스 레일', '발레 센트럴 전철', '남십자성 철도', '코스타네라 모빌리티'],
  },
  en: {
    defaultHuman: 'Andes Rail',
    defaultGuest: 'Mapocho Transit',
    aiPool: ['Cordillera Rail', 'Alameda Metroline', 'Providencia Express', 'Ñuñoa Tramway', 'Condor Transit', 'San Cristóbal Rail', 'Araucaria Lines', 'Pacífico Rail', 'Las Condes Express', 'Valle Central Rail', 'Southern Cross Rail', 'Costanera Mobility'],
  },
  ja: {
    defaultHuman: 'アンデス鉄道',
    defaultGuest: 'マポチョ運輸',
    aiPool: ['コルディジェラ鉄道', 'アラメダ電鉄', 'プロビデンシア急行', 'ニュニョア軌道', 'コンドル交通', 'サンクリストバル鉄道', 'アラウカリア電鉄', 'パシフィコ線', 'ラスコンデス急行', '中央渓谷鉄道', '南十字星鉄道', 'コスタネラ交通'],
  },
  'zh-CN': {
    defaultHuman: '安第斯铁路',
    defaultGuest: '马波乔交通',
    aiPool: ['科迪勒拉轨道', '阿拉梅达电铁', '普罗维登西亚快线', '纽尼奥阿电车', '安第斯神鹰交通', '圣克里斯托瓦尔铁道', '南洋杉轨交', '太平洋快铁', '拉斯孔德斯快线', '中央山谷铁路', '南十字星铁道', '科斯塔内拉出行'],
  },
  'zh-TW': {
    defaultHuman: '安地斯鐵路',
    defaultGuest: '馬波喬交通',
    aiPool: ['科迪勒拉軌道', '阿拉梅達電鐵', '普羅維登西亞快線', '紐尼奧阿電車', '神鷹交通', '聖克里斯托瓦爾鐵道', '南洋杉軌交', '太平洋快鐵', '拉斯孔德斯快線', '中央山谷鐵路', '南十字星鐵道', '科斯塔內拉運輸'],
  },
  ru: {
    defaultHuman: 'Анды Рейл',
    defaultGuest: 'Мапочо Транзит',
    aiPool: ['Кордильера Рейл', 'Аламеда Лайн', 'Провиденсия Экспресс', 'Нуньоа Транзит', 'Кондор Рейл', 'Сан-Кристобаль Лайн', 'Араукария Транспорт', 'Пасифико Экспресс', 'Лас-Кондес Рейл', 'Валье-Сентраль Лайн', 'Южный Крест Рейл', 'Костанера Мобилити'],
  },
  de: {
    defaultHuman: 'Anden-Bahn',
    defaultGuest: 'Mapocho-Verkehr',
    aiPool: ['Kordilleren-Rail', 'Alameda-Linie', 'Providencia-Express', 'Ñuñoa-Bahn', 'Kondor-Transit', 'San-Cristóbal-Rail', 'Araukarien-Verkehr', 'Pazifik-Linie', 'Las-Condes-Express', 'Zentraltal-Bahn', 'Kreuz-des-Südens-Rail', 'Costanera-Mobilität'],
  },
  hi: {
    defaultHuman: 'एंडीज़ रेल',
    defaultGuest: 'मापोचो ट्रांज़िट',
    aiPool: ['कॉर्डिलेरा रेल', 'अलामेदा लाइन', 'प्रोविदेंसिया एक्सप्रेस', 'न्युन्योआ ट्रामवे', 'कोंडोर ट्रांज़िट', 'सैन क्रिस्टोबल रेल', 'अराउकारिया लाइन्स', 'पैसिफ़िको रेल', 'लास कोंडेस एक्सप्रेस', 'वैले सेंट्रल रेल', 'दक्षिणी क्रॉस रेल', 'कोस्तानेरा मोबिलिटी'],
  },
  es: {
    defaultHuman: 'Ferrocarril Andino',
    defaultGuest: 'Tránsito Mapocho',
    aiPool: ['Cordillera Rail', 'Línea Alameda', 'Expreso Providencia', 'Tranvía Ñuñoa', 'Cóndor Tránsito', 'Ferrocarril San Cristóbal', 'Líneas Araucaria', 'Expreso Pacífico', 'Las Condes Rail', 'Valle Central Trenes', 'Cruz del Sur Rail', 'Movilidad Costanera'],
  },
  th: {
    defaultHuman: 'แอนดีสเรล',
    defaultGuest: 'มาโปโชทรานซิต',
    aiPool: ['กอร์ดิเยราเรล', 'อาลาเมดาไลน์', 'โปรบิเดนเซียเอ็กซ์เพรส', 'ญุญโญอาแทรมเวย์', 'คอนดอร์ทรานซิต', 'ซานกริสโตบัลเรล', 'อาราวกาเรียไลน์', 'แปซิฟิโกเรล', 'ลาสกอนเดสเอ็กซ์เพรส', 'บาเยเซนตรัลเรล', 'กางเขนใต้เรล', 'กอสตาเนราโมบิลิตี'],
  },
  fr: {
    defaultHuman: 'Rail des Andes',
    defaultGuest: 'Transit Mapocho',
    aiPool: ['Cordillère Rail', 'Ligne Alameda', 'Providencia Express', 'Tramway Ñuñoa', 'Condor Transit', 'Rail San Cristóbal', 'Lignes Araucaria', 'Pacifique Express', 'Las Condes Rail', 'Vallée Centrale Rail', 'Croix du Sud Rail', 'Mobilité Costanera'],
  },
  ar: {
    defaultHuman: 'سكك الأنديز',
    defaultGuest: 'نقل مابوتشو',
    aiPool: ['كورديلّيرا للقطارات', 'خط ألاميدا', 'بروفيدنسيا إكسبرس', 'ترام نيونيوآ', 'كوندور للنقل', 'سكك سان كريستوبال', 'خطوط أراوكاريا', 'باسيفيكو للقطارات', 'لاس كونديس إكسبرس', 'سكك الوادي الأوسط', 'سكك الصليب الجنوبي', 'كوستانيرا للتنقل'],
  },
  pt: {
    defaultHuman: 'Ferrovia dos Andes',
    defaultGuest: 'Trânsito Mapocho',
    aiPool: ['Cordilheira Rail', 'Linha Alameda', 'Expresso Providencia', 'Bonde Ñuñoa', 'Condor Trânsito', 'Ferrovia San Cristóbal', 'Linhas Araucária', 'Pacífico Express', 'Las Condes Rail', 'Vale Central Trens', 'Cruzeiro do Sul Rail', 'Mobilidade Costanera'],
  },
  it: {
    defaultHuman: 'Ferrovia delle Ande',
    defaultGuest: 'Mapocho Trasporti',
    aiPool: ['Cordigliera Rail', 'Linea Alameda', 'Providencia Express', 'Tranvia Ñuñoa', 'Condor Trasporti', 'Ferrovia San Cristóbal', 'Linee Araucaria', 'Pacífico Express', 'Las Condes Rail', 'Valle Central Treni', 'Croce del Sud Rail', 'Costanera Mobilità'],
  },
};

const loc13 = (
  ko: string, en: string, ja: string, zhCN: string, zhTW: string,
  ru: string, de: string, hi: string, es: string, th: string,
  fr: string, ar: string, pt: string
): LocalizedText<string> => ({
  ko, en, ja, 'zh-CN': zhCN, 'zh-TW': zhTW, ru, de, hi, es, th, fr, ar, pt,
});

export const SANTIAGO_LINE_I18N: Record<string, LocalizedText<string>> = {
  RING: loc13(
    '순환 링 (1·4·4A·2호선)', 'Santiago Ring (L1·L4·L4A·L2)', '環状リング (1・4・4A・2号線)',
    '圣地亚哥环线 (1·4·4A·2号线)', '聖地牙哥環線 (1·4·4A·2號線)', 'Кольцо Сантьяго (L1·L4·L4A·L2)',
    'Santiago-Ring (L1·L4·L4A·L2)', 'सैंटियागो रिंग (L1·L4·L4A·L2)', 'Anillo Santiago (L1·L4·L4A·L2)',
    'วงแหวนซันติอาโก (L1·L4·L4A·L2)', 'Boucle de Santiago (L1·L4·L4A·L2)', 'حلقة سانتياغو (L1·L4·L4A·L2)',
    'Anel de Santiago (L1·L4·L4A·L2)'
  ),
  L2N: loc13(
    '2호선 (구도심)', 'Line 2 (Historic Center)', '2号線 (旧市街)', '2号线 (老城区)', '2號線 (舊城區)',
    'Линия 2 (Центр)', 'Linie 2 (Altstadt)', 'लाइन 2 (पुराना केंद्र)', 'Línea 2 (Centro)',
    'สาย 2 (ย่านเมืองเก่า)', 'Ligne 2 (Centre)', 'الخط 2 (المركز التاريخي)', 'Linha 2 (Centro)'
  ),
  L3: loc13('3호선', 'Line 3', '3号線', '3号线', '3號線', 'Линия 3', 'Linie 3', 'लाइन 3', 'Línea 3', 'สาย 3', 'Ligne 3', 'الخط 3', 'Linha 3'),
  L5: loc13('5호선', 'Line 5', '5号線', '5号线', '5號線', 'Линия 5', 'Linie 5', 'लाइन 5', 'Línea 5', 'สาย 5', 'Ligne 5', 'الخط 5', 'Linha 5'),
  L4S: loc13(
    '4호선 (남부 연결)', 'Line 4 (South Link)', '4号線 (南部連絡)', '4号线 (南段连接)', '4號線 (南段連接)',
    'Линия 4 (Южная связка)', 'Linie 4 (Südverbindung)', 'लाइन 4 (दक्षिणी कड़ी)', 'Línea 4 (Enlace Sur)',
    'สาย 4 (ช่วงใต้)', 'Ligne 4 (Liaison Sud)', 'الخط 4 (الوصلة الجنوبية)', 'Linha 4 (Ligação Sul)'
  ),
  L6: loc13('6호선', 'Line 6', '6号線', '6号线', '6號線', 'Линия 6', 'Linie 6', 'लाइन 6', 'Línea 6', 'สาย 6', 'Ligne 6', 'الخط 6', 'Linha 6'),
};

export const SANTIAGO_SEGMENT_I18N: Record<string, LocalizedText<string>> = {
  L1: loc13('1호선', 'Line 1', '1号線', '1号线', '1號線', 'Линия 1', 'Linie 1', 'लाइन 1', 'Línea 1', 'สาย 1', 'Ligne 1', 'الخط 1', 'Linha 1'),
  L4: loc13('4호선', 'Line 4', '4号線', '4号线', '4號線', 'Линия 4', 'Linie 4', 'लाइन 4', 'Línea 4', 'สาย 4', 'Ligne 4', 'الخط 4', 'Linha 4'),
  L4A: loc13('4A호선', 'Line 4A', '4A号線', '4A号线', '4A號線', 'Линия 4A', 'Linie 4A', 'लाइन 4A', 'Línea 4A', 'สาย 4A', 'Ligne 4A', 'الخط 4A', 'Linha 4A'),
  L2: loc13('2호선', 'Line 2', '2号線', '2号线', '2號線', 'Линия 2', 'Linie 2', 'लाइन 2', 'Línea 2', 'สาย 2', 'Ligne 2', 'الخط 2', 'Linha 2'),
};

export const SANTIAGO_ZONE_I18N: Record<string, LocalizedText<string>> = {
  A: loc13('남부 외곽', 'South Corridor', '南部郊外', '南部走廊', '南部走廊', 'Южный коридор', 'Südkorridor', 'दक्षिणी गलियारा', 'Corredor Sur', 'แนวใต้', 'Corridor Sud', 'الممر الجنوبي', 'Corredor Sul'),
  B: loc13('라 플로리다', 'La Florida', 'ラ・フロリダ', '拉弗洛里达', '拉佛羅里達', 'Ла-Флорида', 'La Florida', 'ला फ़्लोरिडा', 'La Florida', 'ลาฟลอริดา', 'La Florida', 'لا فلوريدا', 'La Florida'),
  C: loc13('산 미겔', 'San Miguel', 'サン・ミゲル', '圣米格尔', '聖米格爾', 'Сан-Мигель', 'San Miguel', 'सैन मिगेल', 'San Miguel', 'ซานมิเกล', 'San Miguel', 'سان ميغيل', 'San Miguel'),
  D: loc13('마쿨·킬린', 'Macul & Quilín', 'マクル・キリン', '马库尔·基林', '馬庫爾·基林', 'Макуль и Килин', 'Macul & Quilín', 'माकुल और किलिन', 'Macul y Quilín', 'มากุลและกิลิน', 'Macul et Quilín', 'ماكول وكيلين', 'Macul e Quilín'),
  E: loc13('프랭클린·비오비오', 'Franklin & Bío Bío', 'フランクリン・ビオビオ', '富兰克林·比奥比奥', '富蘭克林·比奧比奧', 'Франклин и Био-Био', 'Franklin & Bío Bío', 'फ़्रैंकलिन और बियो बियो', 'Franklin y Bío Bío', 'แฟรงคลินและบีโอบีโอ', 'Franklin et Bío Bío', 'فرانكلين وبيو بيو', 'Franklin e Bío Bío'),
  F: loc13('산 호아킨·뉴블레', 'San Joaquín & Ñuble', 'サン・ホアキン・ニュブレ', '圣华金·纽布莱', '聖華金·紐布萊', 'Сан-Хоакин и Ньюбле', 'San Joaquín & Ñuble', 'सैन जोआकिन और न्युब्ले', 'San Joaquín y Ñuble', 'ซานฆัวกินและญูเบล', 'San Joaquín et Ñuble', 'سان خواكين ونيوبلي', 'San Joaquín e Ñuble'),
  G: loc13('라 레이나·에가냐', 'La Reina & Egaña', 'ラ・レイナ・エガーニャ', '拉雷纳·埃加尼亚', '拉雷納·埃加尼亞', 'Ла-Рейна и Эганья', 'La Reina & Egaña', 'ला रैना और एगान्या', 'La Reina y Egaña', 'ลาเรนาและเอกัญญา', 'La Reina et Egaña', 'لا رينا وإيغانيا', 'La Reina e Egaña'),
  H: loc13('뉴뇨아', 'Ñuñoa', 'ニュニョア', '纽尼奥阿', '紐尼奧阿', 'Нуньоа', 'Ñuñoa', 'न्युन्योआ', 'Ñuñoa', 'ญุญโญอา', 'Ñuñoa', 'نيونيوآ', 'Ñuñoa'),
  I: loc13('구도심 북부', 'Old Town North', '旧市街北部', '老城北区', '舊城北區', 'Север Старого города', 'Altstadt Nord', 'उत्तरी पुराना शहर', 'Casco Histórico Norte', 'เมืองเก่าเหนือ', 'Vieille Ville Nord', 'شمال المدينة القديمة', 'Centro Histórico Norte'),
  J: loc13('센트로·벨라스 아르테스', 'Centro & Bellas Artes', 'セントロ・ベジャスアルテス', '市中心·美术馆', '市中心·美術館', 'Сентро и Бельяс-Артес', 'Centro & Bellas Artes', 'सेंट्रो और बेयास आर्तेस', 'Centro y Bellas Artes', 'เซนโตรและเบยาสอาร์เตส', 'Centro et Bellas Artes', 'سنترو وبيّاس أرتيس', 'Centro e Bellas Artes'),
  K: loc13('프로비덴시아 중부', 'Central Providencia', 'プロビデンシア中央', '普罗维登西亚中部', '普羅維登西亞中部', 'Центральная Провиденсия', 'Zentral-Providencia', 'मध्य प्रोविदेंसिया', 'Providencia Centro', 'โปรบิเดนเซียกลาง', 'Providencia Centre', 'وسط بروفيدنسيا', 'Providencia Central'),
  L: loc13('프로비덴시아·라스 콘데스', 'Providencia & Las Condes', 'プロビデンシア・ラスコンデス', '普罗维登西亚·拉斯孔德斯', '普羅維登西亞·拉斯孔德斯', 'Провиденсия и Лас-Кондес', 'Providencia & Las Condes', 'प्रोविदेंसिया और लास कोंडेस', 'Providencia y Las Condes', 'โปรบิเดนเซียและลาสกอนเดส', 'Providencia et Las Condes', 'بروفيدنسيا ولاس كونديس', 'Providencia e Las Condes'),
};

export const SANTIAGO_WATER_I18N: Record<string, LocalizedText<string>> = {
  mapocho: loc13(
    '마포초강', 'Mapocho River', 'マポチョ川', '马波乔河', '馬波喬河',
    'Река Мапочо', 'Mapocho', 'मापोचो नदी', 'Río Mapocho', 'แม่น้ำมาโปโช',
    'Río Mapocho', 'نهر مابوتشو', 'Rio Mapocho'
  ),
};

// Compact station helper: Latin-script locales share the official Chilean Spanish name unless overridden
const st = (
  ko: string,
  es: string,
  ja: string,
  zhCN: string,
  zhTW: string,
  ru: string,
  hi: string,
  th: string,
  ar: string,
  en = es,
  fr = es,
  pt = es,
  de = es
): LocalizedText<{ name: string; fullName?: string }> => ({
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
  ar: { name: ar },
  pt: { name: pt },
});

export const SANTIAGO_STATION_I18N: Record<string, LocalizedText<{ name: string; fullName?: string }>> = {
  // 42 Playable Cells
  los_heroes: st('로스 에로에스', 'Los Héroes', 'ロス・エロエス', '英雄站', '英雄站', 'Лос-Эроэс', 'लोस एरोएस', 'ลอสเอโรเอส', 'لوس هيرويس'),
  la_moneda: st('라 모네다', 'La Moneda', 'ラ・モネダ', '拉莫内达宫', '拉莫內達宮', 'Ла-Монеда', 'ला मोनेदा', 'ลาโมเนดา', 'لا مونيدا'),
  universidad_de_chile: {
    ...st('칠레 대학교', 'U. de Chile', 'チリ大学', '智利大学', '智利大學', 'Унив. Чили', 'चिली वि.वि.', 'ม.ชิลี', 'جامعة تشيلي', 'U. de Chile', 'U. de Chile', 'U. do Chile', 'U. de Chile'),
    es: { name: 'U. de Chile', fullName: 'Universidad de Chile' },
    en: { name: 'U. de Chile', fullName: 'Universidad de Chile' },
    ru: { name: 'Унив. Чили', fullName: 'Универсидад-де-Чили' },
  },
  universidad_catolica: {
    ...st('카톨리카 대학교', 'U. Católica', 'カトリカ大学', '天主教大学', '天主教大學', 'Унив. Католика', 'कैथोलिक वि.वि.', 'ม.คาทอลิก', 'الجامعة الكاثوليكية', 'U. Católica', 'U. Católica', 'U. Católica', 'U. Católica'),
    es: { name: 'U. Católica', fullName: 'Universidad Católica' },
    en: { name: 'U. Católica', fullName: 'Universidad Católica' },
    ru: { name: 'Унив. Католика', fullName: 'Универсидад-Католика' },
  },
  baquedano: st('바케다노', 'Baquedano', 'バケダノ', '巴克达诺', '巴克達諾', 'Бакедано', 'बाकेदानो', 'บาเกดาโน', 'باكيدانو'),
  salvador: st('살바도르', 'Salvador', 'サルバドール', '萨尔瓦多', '薩爾瓦多', 'Сальвадор', 'साल्वादोर', 'ซัลบาดอร์', 'سلفادور'),
  manuel_montt: st('마누엘 몬트', 'Manuel Montt', 'マヌエル・モント', '曼努埃尔·蒙特', '曼努埃爾·蒙特', 'Мануэль-Монтт', 'मानुएल मोंट', 'มานูเอลมอนต์', 'مانويل مونت'),
  los_leones: st('로스 레오네스', 'Los Leones', 'ロス・レオネス', '狮子站', '獅子站', 'Лос-Леонес', 'लोस लेओनेस', 'ลอสเลโอเนส', 'لوس ليونيس'),
  tobalaba: st('토발라바', 'Tobalaba', 'トバラバ', '托巴拉巴', '托巴拉巴', 'Тобалаба', 'तोबालाबा', 'โตบาลาบา', 'توبالابا'),
  cristobal_colon: st('크리스토발 콜론', 'Cristóbal Colón', 'クリストバル・コロン', '哥伦布站', '哥倫布站', 'Кристобаль-Колон', 'क्रिस्टोबल कोलोन', 'กริสโตบัลโกลอน', 'كريستوبال كولون'),
  principe_de_gales: st('프린시페 데 갈레스', 'Príncipe de Gales', 'プリンシペ・デ・ガレス', '威尔士亲王', '威爾斯親王', 'Принсипе-де-Галес', 'प्रिंसिपे दे गालेस', 'ปรินซิเปเดกาเลส', 'برينسيبي دي غاليس'),
  plaza_egana: st('플라사 에가냐', 'Plaza Egaña', 'プラサ・エガーニャ', '埃加尼亚广场', '埃加尼亞廣場', 'Пласа-Эганья', 'प्लाज़ा एगान्या', 'ปลาซาเอกัญญา', 'بلازا إيغانيا'),
  grecia: st('그레시아', 'Grecia', 'グレシア', '希腊站', '希臘站', 'Гресия', 'ग्रेसिया', 'เกรเซีย', 'غريسيا'),
  quilin: st('킬린', 'Quilín', 'キリン', '基林', '基林', 'Килин', 'किलिन', 'กิลิน', 'كيلين'),
  macul: st('마쿨', 'Macul', 'マクル', '马库尔', '馬庫爾', 'Макуль', 'माकुल', 'มากุล', 'ماكول'),
  vicuna_mackenna: st('비쿠냐 마케나', 'Vicuña Mackenna', 'ビクーニャ・マッケンナ', '比库尼亚·麦肯纳', '比庫尼亞·麥肯納', 'Викунья-Маккенна', 'विकुन्या माकेन्ना', 'บิกุญญามักเกนนา', 'فيكونيا ماكينا'),
  santa_julia: st('산타 훌리아', 'Santa Julia', 'サンタ・フリア', '圣胡利娅', '聖胡利婭', 'Санта-Хулия', 'सांता जूलिया', 'ซานตาฆูเลีย', 'سانتا خوليا'),
  santa_rosa: st('산타 로사', 'Santa Rosa', 'サンタ・ロサ', '圣罗莎', '聖羅莎', 'Санта-Роса', 'सांता रोसा', 'ซานตาโรซา', 'سانتا روزا'),
  la_cisterna: st('라 시스테르나', 'La Cisterna', 'ラ・システルナ', '拉西斯特纳', '拉西斯特納', 'Ла-Систерна', 'ला सिस्तेर्ना', 'ลาซิสเตร์นา', 'لا سيستيرنا'),
  lo_ovalle: st('로 오바예', 'Lo Ovalle', 'ロ・オバジェ', '洛奥瓦耶', '洛奧瓦耶', 'Ло-Овалье', 'लो ओवाये', 'โลโอบาเย', 'لو أوفالي'),
  departamental: st('데파르타멘탈', 'Departamental', 'デパルタメンタル', '德帕塔门塔尔', '德帕塔門塔爾', 'Департаменталь', 'देपार्तामेंताल', 'เดปาร์ตาเมนตัล', 'ديبارتامينتال'),
  san_miguel: st('산 미겔', 'San Miguel', 'サン・ミゲル', '圣米格尔', '聖米格爾', 'Сан-Мигель', 'सैन मिगेल', 'ซานมิเกล', 'سان ميغيل'),
  franklin: st('프랭클린', 'Franklin', 'フランクリン', '富兰克林', '富蘭克林', 'Франклин', 'फ़्रैंकलिन', 'แฟรงคลิน', 'فرانكلين'),
  parque_ohiggins: st('오히긴스 공원', "Parque O'Higgins", 'オヒギンス公園', '奥希金斯公园', '奧希金斯公園', 'Парк О’Хиггинса', "पार्के ओ'हिगिन्स", 'สวนโอฮิกกินส์', 'حديقة أوهيغينز'),
  santa_ana: st('산타 아나', 'Santa Ana', 'サンタ・アナ', '圣安娜', '聖安娜', 'Санта-Ана', 'सांता आना', 'ซานตาอานา', 'سانتا آنا'),
  puente_cal_y_canto: {
    ...st('칼 이 칸토 다리', 'Cal y Canto', 'カル・イ・カント', '卡尔伊坎托桥', '卡爾伊坎托橋', 'Каль-и-Канто', 'काल इ कांतो', 'กัลอีกานโต', 'كال إي كانتو'),
    es: { name: 'Cal y Canto', fullName: 'Puente Cal y Canto' },
    en: { name: 'Cal y Canto', fullName: 'Puente Cal y Canto' },
    ru: { name: 'Каль-и-Канто', fullName: 'Пуэнте-Каль-и-Канто' },
  },
  plaza_de_armas: st('아르마스 광장', 'Plaza de Armas', 'アルマス広場', '武器广场', '武器廣場', 'Пласа-де-Армас', 'प्लाज़ा दे आर्मास', 'ปลาซาเดอาร์มาส', 'ساحة أرماس'),
  matta: st('마타', 'Matta', 'マッタ', '马塔', '馬塔', 'Матта', 'मात्ता', 'มัตตา', 'ماتا'),
  irarrazaval: st('이라라사발', 'Irarrázaval', 'イララサバル', '伊拉拉萨瓦尔', '伊拉拉薩瓦爾', 'Ираррасаваль', 'इराराज़ावाल', 'อีราร์ราซาบัล', 'إيراراثافال'),
  nunoa: st('뉴뇨아', 'Ñuñoa', 'ニュニョア', '纽尼奥阿', '紐尼奧阿', 'Нуньоа', 'न्युन्योआ', 'ญุญโญอา', 'نيونيوآ'),
  chile_espana: st('칠레 에스파냐', 'Chile España', 'チレ・エスパーニャ', '智利西班牙', '智利西班牙', 'Чили-Эспанья', 'चिले एस्पान्या', 'ชิลีเอสปาญา', 'تشيلي إسبانيا'),
  bellas_artes: st('벨라스 아르테스', 'Bellas Artes', 'ベジャス・アルテス', '美术馆站', '美術館站', 'Бельяс-Артес', 'बेयास आर्तेस', 'เบยาสอาร์เตส', 'بيّاس أرتيس'),
  santa_isabel: st('산타 이사벨', 'Santa Isabel', 'サンタ・イサベル', '圣伊莎贝尔', '聖伊莎貝爾', 'Санта-Исабель', 'सांता इसाबेल', 'ซานตาอิซาเบล', 'سانتا إيزابيل'),
  nuble: st('뉴블레', 'Ñuble', 'ニュブレ', '纽布莱', '紐布萊', 'Ньюбле', 'न्युब्ले', 'ญูเบล', 'نيوبلي'),
  carlos_valdovinos: {
    ...st('카를로스 발도비노스', 'C. Valdovinos', 'カルロス・バルドビノス', '瓦尔多维诺斯', '瓦爾多維諾斯', 'К. Вальдовинос', 'सी. वाल्दोविनोस', 'บัลโดบิโนส', 'فالدوفيينوس'),
    es: { name: 'C. Valdovinos', fullName: 'Carlos Valdovinos' },
    en: { name: 'C. Valdovinos', fullName: 'Carlos Valdovinos' },
    ru: { name: 'К. Вальдовинос', fullName: 'Карлос-Вальдовинос' },
  },
  san_joaquin: st('산 호아킨', 'San Joaquín', 'サン・ホアキン', '圣华金', '聖華金', 'Сан-Хоакин', 'सैन जोआकिन', 'ซานฆัวกิน', 'سان خواكين'),
  pedrero: st('페드레로', 'Pedrero', 'ペドレロ', '佩德雷罗', '佩德雷羅', 'Педреро', 'पेद्रेरो', 'เปเดรโร', 'بيدريرو'),
  bellavista_de_la_florida: {
    ...st('벨라비스타', 'Bellavista', 'ベジャビスタ', '贝拉维斯塔', '貝拉維斯塔', 'Бельявиста', 'बेयाविस्ता', 'เบยาบิสตา', 'بيّافيستا'),
    es: { name: 'Bellavista', fullName: 'Bellavista de La Florida' },
    en: { name: 'Bellavista', fullName: 'Bellavista de La Florida' },
    ru: { name: 'Бельявиста', fullName: 'Бельявиста-де-ла-Флорида' },
  },
  vicente_valdes: st('비센테 발데스', 'Vicente Valdés', 'ビセンテ・バルデス', '比森特·巴尔德斯', '比森特·巴爾德斯', 'Висенте-Вальдес', 'विसेंते वाल्देस', 'บิเซนเตบัลเดส', 'فيسنتي فالديس'),
  bio_bio: st('비오비오', 'Bío Bío', 'ビオビオ', '比奥比奥', '比奧比奧', 'Био-Био', 'बियो बियो', 'บีโอบีโอ', 'بيو بيو'),
  estadio_nacional: st('국립경기장', 'Estadio Nacional', '国立競技場', '国家体育场', '國家體育場', 'Нац. стадион', 'राष्ट्रीय स्टेडियम', 'สนามกีฬาแห่งชาติ', 'الملعب الوطني', 'National Stadium', 'Estadio Nacional', 'Estádio Nacional', 'Estadio Nacional'),
  ines_de_suarez: st('이네스 데 수아레스', 'Inés de Suárez', 'イネス・デ・スアレス', '伊内斯·德苏亚雷斯', '伊內斯·德蘇亞雷斯', 'Инес-де-Суарес', 'इनेस दे सुआरेज़', 'อีเนสเดซัวเรซ', 'إينيس دي سواريث'),

  // 22 Omitted Intermediate Stops (Dots)
  santa_lucia: st('산타 루시아', 'Santa Lucía', 'サンタ・ルシア', '圣卢西亚', '聖盧西亞', 'Санта-Лусия', 'सांता लूसिया', 'ซานตาลูเซีย', 'سانتا لوسيا'),
  pedro_de_valdivia: st('페드로 데 발디비아', 'Pedro de Valdivia', 'ペドロ・デ・バルディビア', '佩德罗·德瓦尔迪维亚', '佩德羅·德瓦爾迪維亞', 'Педро-де-Вальдивия', 'पेद्रो दे वाल्दिविया', 'เปโดรเดบัลดิเบีย', 'بيدرو دي فالديفيا'),
  francisco_bilbao: st('프란시스코 빌바오', 'Francisco Bilbao', 'フランシスコ・ビルバオ', '弗朗西斯科·毕尔巴鄂', '弗朗西斯科·畢爾包', 'Франсиско-Бильбао', 'फ़्रांसिस्को बिलबाओ', 'ฟรานซิสโกบิลเบา', 'فرانسيسكو بلباو'),
  simon_bolivar: st('시몬 볼리바르', 'Simón Bolívar', 'シモン・ボリバル', '西蒙·玻利瓦尔', '西蒙·玻利瓦爾', 'Симон-Боливар', 'सिमोन बोलिवार', 'ซีมอนโบลิบาร์', 'سيمون بوليفار'),
  los_orientales: st('로스 오리엔탈레스', 'Los Orientales', 'ロス・オリエンタレス', '东方站', '東方站', 'Лос-Ориенталес', 'लोस ओरिएंतालेस', 'ลอสโอเรียนตาเลส', 'لوس أورينتاليس'),
  los_presidentes: st('로스 프레시덴테스', 'Los Presidentes', 'ロス・プレシデンテス', '总统站', '總統站', 'Лос-Пресидентес', 'लोस प्रेसिदेंतेस', 'ลอสเปรซิเดนเตส', 'لوس بريزيدينتيس'),
  las_torres: st('라스 토레스', 'Las Torres', 'ラス・トレス', '双塔站', '雙塔站', 'Лас-Торрес', 'लास तोरेस', 'ลาสตอร์เรส', 'لاس توريس'),
  la_granja: st('라 그랑하', 'La Granja', 'ラ・グランハ', '拉格兰哈', '拉格蘭哈', 'Ла-Гранха', 'ला ग्रांहा', 'ลากรังฆา', 'لا غرانخا'),
  san_ramon: st('산 라몬', 'San Ramón', 'サン・ラモン', '圣拉蒙', '聖拉蒙', 'Сан-Рамон', 'सैन रामोन', 'ซานรามอน', 'سان رامون'),
  el_parron: st('엘 파론', 'El Parrón', 'エル・パロン', '埃尔帕龙', '埃爾帕龍', 'Эль-Паррон', 'एल पारोन', 'เอลปาร์รอน', 'إل بارون'),
  ciudad_del_nino: st('시우다드 델 니뇨', 'Ciudad del Niño', 'シウダ・デル・ニーニョ', '儿童城', '兒童城', 'Сьюдад-дель-Ниньо', 'सियुदाद देल नीन्यो', 'ซิวดัดเดลนิญโญ', 'سيوداد ديل نينيو'),
  lo_vial: st('로 비알', 'Lo Vial', 'ロ・ビアル', '洛维亚尔', '洛維亞爾', 'Ло-Виаль', 'लो वियाल', 'โลเบียล', 'لو فيال'),
  el_llano: st('엘 야노', 'El Llano', 'エル・ジャノ', '埃尔亚诺', '埃爾亞諾', 'Эль-Льяно', 'एल यानो', 'เอลยาโน', 'إل يانو'),
  rondizzoni: st('론디소니', 'Rondizzoni', 'ロンディソニ', '隆迪索尼', '隆迪索尼', 'Рондиццони', 'रोंदिज़ोनी', 'รอนดิซโซนี', 'رونديتسوني'),
  toesca: st('토에스카', 'Toesca', 'トエスカ', '托埃斯卡', '托埃斯卡', 'Тоэска', 'तोएस्का', 'โตเอสกา', 'تويسْكا'),
  parque_almagro: st('알마그로 공원', 'Parque Almagro', 'アルマグロ公園', '阿尔马格罗公园', '阿爾馬格羅公園', 'Парк Альмагро', 'पार्के अल्माग्रो', 'สวนอัลมาโกร', 'حديقة ألماغرو'),
  monsenor_eyzaguirre: st('몬세뇨르 에이사기레', 'M. Eyzaguirre', 'エイサギレ', '埃萨吉雷', '埃薩吉雷', 'Эйсагирре', 'एम. आइज़ागिरे', 'เอย์ซากีร์เร', 'إيزاغيري'),
  villa_frei: st('비야 프레이', 'Villa Frei', 'ビジャ・フレイ', '弗雷村', '弗雷村', 'Вилья-Фрей', 'विया फ़्रेई', 'บียาเฟรย์', 'فيّا فراي'),
  parque_bustamante: st('부스타만테 공원', 'Parque Bustamante', 'ブスタマンテ公園', '布斯塔曼特公园', '布斯塔曼特公園', 'Парк Бустаманте', 'पार्के बुस्तामांते', 'สวนบุสตามันเต', 'حديقة بوستامانتي'),
  rodrigo_de_araya: st('로드리고 데 아라야', 'Rodrigo de Araya', 'ロドリゴ・デ・アラヤ', '罗德里戈·德阿拉亚', '羅德里戈·德阿拉亞', 'Родриго-де-Арайя', 'रोद्रिगो दे अराया', 'โรดริโกเดอารายา', 'رودريغو دي أرايا'),
  camino_agricola: st('카미노 아그리콜라', 'Camino Agrícola', 'カミノ・アグリコラ', '农路站', '農路站', 'Камино-Агрикола', 'कामिनो अग्रिकोला', 'กามิโนอากริโกลา', 'كامينو أغريكولا'),
  mirador: st('미라도르', 'Mirador', 'ミラドール', '观景台', '觀景台', 'Мирадор', 'मिरादोर', 'มิราดอร์', 'ميرادور'),
};

// Canonical 13-locale effect text generators matching the rest of the codebase
const EFF = {
  settle: loc13(
    '운임 정산을 한 번 더 받는다',
    'Receive an extra fare settlement immediately.',
    '運賃精算をもう1回受け取る。',
    '额外领取一次票款结算。',
    '額外領取一次票款結算。',
    'Немедленно получите дополнительный расчёт выручки.',
    'Erhalte sofort eine zusätzliche Fahrgeldabrechnung.',
    'तुरंत एक अतिरिक्त किराया निपटान प्राप्त करें।',
    'Cobra de inmediato una liquidación de tarifas adicional.',
    'รับเงินสรุปค่าโดยสารเพิ่มทันที 1 ครั้ง',
    'Recevez immédiatement un règlement de tarifs supplémentaire.',
    'احصل فوراً على تسوية أجور إضافية.',
    'Receba imediatamente uma liquidação de tarifas adicional.'
  ),
  nearestHub: loc13(
    '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배',
    'Advance to the nearest Transfer Hub. Pay 2× rent if owned.',
    '最寄りの乗換ハブへ移動する。運営社がいれば使用料2倍。',
    '前往最近的换乘枢纽。如有运营方须支付2倍使用费。',
    '前往最近的轉乘樞紐。如有營運方須支付2倍使用費。',
    'Перейдите к ближайшему пересадочному узлу. Если есть оператор, заплатите двойную аренду.',
    'Fahre zum nächsten Umsteigeknoten. Bei Betreiber 2× Gebühr zahlen.',
    'निकटतम इंटरचेंज हब पर जाएँ। ऑपरेटर होने पर दोगुना किराया दें।',
    'Avanza hasta el nodo de transbordo más cercano. Si tiene operador, paga el doble de la tarifa.',
    'ไปยังชุมทางเปลี่ยนสายที่ใกล้ที่สุด หากมีผู้ให้บริการ จ่ายค่าโดยสาร 2 เท่า',
    'Avancez jusqu’au pôle de correspondance le plus proche. Si géré, payez le double du tarif.',
    'انتقل إلى أقرب مركز تبادل. إذا كان مملوكاً، ادفع ضعف الأجرة.',
    'Avance até o ponto de transferência mais próximo. Se tiver operador, pague o dobro da tarifa.'
  ),
  nearestLandmark: loc13(
    '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10 지불',
    'Advance to the nearest Landmark. If owned, pay dice total × 10.',
    '最寄りの名所へ移動する。運営社がいればサイコロ合計×10を支払う。',
    '前往最近的地标站。如有运营方须支付骰子点数×10。',
    '前往最近的地標站。如有營運方須支付骰子點數×10。',
    'Перейдите к ближайшей достопримечательности. Если есть оператор, заплатите сумму кубиков × 10.',
    'Fahre zur nächsten Sehenswürdigkeit. Bei Betreiber Würfelsumme × 10 zahlen.',
    'निकटतम लैंडमार्क पर जाएँ। ऑपरेटर होने पर पासे का योग × 10 दें।',
    'Avanza hasta el lugar emblemático más cercano. Si tiene operador, paga la suma de los dados × 10.',
    'ไปยังแลนด์มาร์กที่ใกล้ที่สุด หากมีผู้ให้บริการ จ่ายผลรวมลูกเต๋า × 10',
    'Avancez jusqu’au lieu emblématique le plus proche. Si géré, payez la somme des dés × 10.',
    'انتقل إلى أقرب معلم بارز. إذا كان مملوكاً، ادفع مجموع النرد × 10.',
    'Avance até o ponto turístico mais próximo. Se tiver operador, pague a soma dos dados × 10.'
  ),
  freeCard: loc13(
    '운행 재개권. 보관했다가 운행 정지 시 사용 가능',
    'Service Resume Pass. Keep until needed to leave suspension.',
    '運行再開パス。保管し、運行停止時に使用できる。',
    '恢复运营证。可保留并在停运时使用。',
    '恢復營運證。可保留並在停運時使用。',
    'Пропуск возобновления. Сохраните для выхода из приостановки.',
    'Wiederaufnahmepass. Aufbewahren, um eine Sperre aufzuheben.',
    'सेवा बहाली पास। निलंबन से निकलने के लिए सुरक्षित रखें।',
    'Pase de reanudación. Consérvalo hasta necesitarlo para salir de una suspensión.',
    'บัตรกลับมาเดินรถ เก็บไว้ใช้เมื่อถูกระงับบริการ',
    'Laissez-passer de reprise. Conservez-le pour lever une suspension.',
    'بطاقة استئناف الخدمة. احتفظ بها للخروج من التوقف.',
    'Passe de retomada. Guarde para sair de uma suspensão.'
  ),
  back3: loc13(
    '지나온 경로로 3역 뒤로 물러난다',
    'Move back 3 stations along your recent trail.',
    '直前の経路を3駅戻る。',
    '沿近期路线后退3站。',
    '沿近期路線後退3站。',
    'Вернитесь на 3 станции назад по недавнему маршруту.',
    'Fahre 3 Stationen auf deiner letzten Strecke zurück.',
    'अपने हाल के मार्ग पर 3 स्टेशन पीछे जाएँ।',
    'Retrocede 3 estaciones por tu recorrido reciente.',
    'ถอยหลัง 3 สถานีตามเส้นทางล่าสุด',
    'Reculez de 3 stations sur votre parcours récent.',
    'ارجع 3 محطات للخلف على مسارك الأخير.',
    'Volte 3 estações pelo seu trajeto recente.'
  ),
  jail: loc13(
    '운행 정지',
    'Service suspended.',
    '運行停止。',
    '暂停运营。',
    '暫停營運。',
    'Движение приостановлено.',
    'Betrieb ausgesetzt.',
    'सेवा निलंबित।',
    'Servicio suspendido.',
    'ระงับการเดินรถ',
    'Service suspendu.',
    'توقف الخدمة.',
    'Serviço suspenso.'
  ),
};

const gotoEff = (stId: string): LocalizedText<string> => {
  const s = SANTIAGO_STATION_I18N[stId];
  return loc13(
    `${s.ko!.name}(으)로 간다. 운영사가 있으면 사용료를 낸다`,
    `Advance to ${s.en!.name}. Pay rent if operated by another player.`,
    `${s.ja!.name}へ移動する。運営社がいれば使用料を支払う。`,
    `前往${s['zh-CN']!.name}。如有运营方须支付使用费。`,
    `前往${s['zh-TW']!.name}。如有營運方須支付使用費。`,
    `Перейдите на ${s.ru!.name}. Если есть оператор, заплатите аренду.`,
    `Fahre nach ${s.de!.name}. Bei Betreiber Nutzungsgebühr zahlen.`,
    `${s.hi!.name} पर जाएँ। ऑपरेटर होने पर किराया दें।`,
    `Avanza hasta ${s.es!.name}. Si tiene operador, paga la tarifa.`,
    `ไปยัง ${s.th!.name} หากมีผู้ให้บริการ จ่ายค่าโดยสาร`,
    `Avancez jusqu’à ${s.fr!.name}. Si géré, payez le tarif.`,
    `انتقل إلى ${s.ar!.name}. إذا كان مملوكاً، ادفع الأجرة.`,
    `Avance até ${s.pt!.name}. Se tiver operador, pague a tarifa.`
  );
};

const cashEff = (amt: number): LocalizedText<string> => {
  const a = Math.abs(amt);
  if (amt > 0) {
    return loc13(
      `${a}억을 받는다`, `Collect ${a}B.`, `${a}億を受け取る。`, `获得${a}亿。`, `獲得${a}億。`,
      `Получите ${a} млрд.`, `Erhalte ${a} Mrd.`, `${a} अरब प्राप्त करें।`, `Cobra ${a} MM.`,
      `รับ ${a} พันล้าน`, `Recevez ${a} Md.`, `احصل على ${a} مليار.`, `Receba ${a} bi.`
    );
  }
  return loc13(
    `${a}억을 낸다`, `Pay ${a}B.`, `${a}億を支払う。`, `支付${a}亿。`, `支付${a}億。`,
    `Заплатите ${a} млрд.`, `Zahle ${a} Mrd.`, `${a} अरब दें।`, `Paga ${a} MM.`,
    `จ่าย ${a} พันล้าน`, `Payez ${a} Md.`, `ادفع ${a} مليار.`, `Pague ${a} bi.`
  );
};

const payEachEff = (a: number): LocalizedText<string> =>
  loc13(
    `다른 운영사들에게 ${a}억씩 낸다`, `Pay ${a}B to every other operator.`, `他の全運営社に${a}億ずつ支払う。`,
    `向其他每位运营方支付${a}亿。`, `向其他每位營運方支付${a}億。`, `Заплатите по ${a} млрд каждому другому оператору.`,
    `Zahle jedem anderen Betreiber ${a} Mrd.`, `हर अन्य ऑपरेटर को ${a} अरब दें।`, `Paga ${a} MM a cada otro operador.`,
    `จ่าย ${a} พันล้านให้ผู้ให้บริการอื่นทุกราย`, `Payez ${a} Md à chaque autre opérateur.`,
    `ادفع ${a} مليار لكل مشغل آخر.`, `Pague ${a} bi a cada outro operador.`
  );

const collectEachEff = (a: number): LocalizedText<string> =>
  loc13(
    `다른 운영사들에게서 ${a}억씩 받는다`, `Collect ${a}B from every other operator.`, `他の全運営社から${a}億ずつ受け取る。`,
    `向其他每位运营方收取${a}亿。`, `向其他每位營運方收取${a}億。`, `Получите по ${a} млрд от каждого другого оператора.`,
    `Erhalte von jedem anderen Betreiber ${a} Mrd.`, `हर अन्य ऑपरेटर से ${a} अरब लें।`, `Cobra ${a} MM de cada otro operador.`,
    `เก็บ ${a} พันล้านจากผู้ให้บริการอื่นทุกราย`, `Recevez ${a} Md de chaque autre opérateur.`,
    `احصل على ${a} مليار من كل مشغل آخر.`, `Receba ${a} bi de cada outro operador.`
  );

const repairsEff = (f: number, c: number): LocalizedText<string> =>
  loc13(
    `시설 1단계당 ${f}억, 종합역사당 ${c}억을 낸다`,
    `Pay ${f}B per facility level and ${c}B per complex.`,
    `施設1段階につき${f}億、複合駅につき${c}億を支払う。`,
    `每级设施支付${f}亿，每座综合站支付${c}亿。`,
    `每級設施支付${f}億，每座綜合站支付${c}億。`,
    `Заплатите ${f} млрд за уровень объекта и ${c} млрд за комплекс.`,
    `Zahle ${f} Mrd. pro Anlagenstufe und ${c} Mrd. pro Großbahnhof.`,
    `प्रति सुविधा स्तर ${f} अरब और प्रति कॉम्प्लेक्स ${c} अरब दें।`,
    `Paga ${f} MM por cada nivel de instalación y ${c} MM por cada complejo.`,
    `จ่าย ${f} พันล้านต่อระดับสิ่งอำนวยความสะดวก และ ${c} พันล้านต่อสถานีคอมเพล็กซ์`,
    `Payez ${f} Md par niveau d’équipement et ${c} Md par complexe.`,
    `ادفع ${f} مليار لكل مستوى منشأة و${c} مليار لكل مجمع.`,
    `Pague ${f} bi por nível de instalação e ${c} bi por complexo.`
  );

const makeCard = (
  titles: LocalizedText<string>,
  texts: LocalizedText<string>
): LocalizedText<{ title: string; text: string }> => ({
  ko: { title: titles.ko!, text: texts.ko! },
  en: { title: titles.en!, text: texts.en! },
  ja: { title: titles.ja!, text: texts.ja! },
  'zh-CN': { title: titles['zh-CN']!, text: texts['zh-CN']! },
  'zh-TW': { title: titles['zh-TW']!, text: texts['zh-TW']! },
  ru: { title: titles.ru!, text: texts.ru! },
  de: { title: titles.de!, text: texts.de! },
  hi: { title: titles.hi!, text: texts.hi! },
  es: { title: titles.es!, text: texts.es! },
  th: { title: titles.th!, text: texts.th! },
  fr: { title: titles.fr!, text: texts.fr! },
  ar: { title: titles.ar!, text: texts.ar! },
  pt: { title: titles.pt!, text: texts.pt! },
});

export const SANTIAGO_CARD_I18N: Record<string, LocalizedText<{ title: string; text: string }>> = {
  'cl-news-1': makeCard(
    loc13('피에스타스 파트리아스 심야 운행', 'Fiestas Patrias Late Service', '独立記念祭深夜運行', '国庆节深夜专列', '國慶節深夜專列', 'Ночное движение на Фьестас-Патриас', 'Fiestas-Patrias-Nachtverkehr', 'फ़िएस्तास पैट्रियास रात्रि सेवा', 'Servicio nocturno de Fiestas Patrias', 'เดินรถรอบดึกเทศกาลวันชาติชิลี', 'Service nocturne des Fiestas Patrias', 'خدمة ليلية في الأعياد الوطنية', 'Serviço noturno das Fiestas Patrias'),
    EFF.settle
  ),
  'cl-news-2': makeCard(
    loc13('코스타네라 센터 쇼핑 특가', 'Costanera Center Rush', 'コスタネラ・センター特売', '科斯塔内拉中心购物潮', '科斯塔內拉中心購物潮', 'Ажиотаж в Костанера-Центре', 'Ansturm am Costanera Center', 'कोस्तानेरा सेंटर खरीदारी भीड़', 'Afluencia en Costanera Center', 'กระแสช้อปปิ้งกอสตาเนราเซนเตอร์', 'Affluence au Costanera Center', 'ذروة التسوق في كوستانيرا سنتر', 'Movimento no Costanera Center'),
    gotoEff('tobalaba')
  ),
  'cl-news-3': makeCard(
    loc13('프랭클린 주말 페르사 장터', 'Persa Bío Bío Weekend Market', 'フランクリン週末市場', '富兰克林周末跳蚤市场', '富蘭克林週末跳蚤市場', 'Выходной рынок Перса-Био-Био', 'Wochenendmarkt Persa Bío Bío', 'फ़्रैंकलिन सप्ताहांत बाज़ार', 'Feria dominical del Persa Bío Bío', 'ตลาดนัดสุดสัปดาห์แฟรงคลิน', 'Marché du week-end Persa Bío Bío', 'سوق فرانكلين الأسبوعي', 'Feira de fim de semana em Franklin'),
    gotoEff('franklin')
  ),
  'cl-news-4': makeCard(
    loc13('마포초강 겨울 폭우 경보', 'Mapocho Winter Downpour Alert', 'マポチョ川冬季豪雨警報', '马波乔河冬季暴雨预警', '馬波喬河冬季暴雨預警', 'Ливень на Мапочо', 'Winterregen-Warnung am Mapocho', 'मापोचो शीतकालीन भारी बारिश', 'Alerta de crecida del río Mapocho', 'เตือนฝนตกหนักริมแม่น้ำมาโปโช', 'Alerte pluie hivernale sur le Mapocho', 'تحذير أمطار شتوية على نهر مابوتشو', 'Alerta de chuva de inverno no Mapocho'),
    EFF.nearestHub
  ),
  'cl-news-5': makeCard(
    loc13('안데스 기류 미세먼지 서행', 'Andean Smog Slowdown', 'アンデス気流スモッグ徐行', '安第斯盆地雾霾限速', '安地斯盆地霧霾限速', 'Снижение скорости из-за смога', 'Smog-Langsamfahrt im Andental', 'एंडीज़ धुंध धीमी गति', 'Preemergencia ambiental: marcha lenta', 'ลดความเร็วจากหมอกควันแอนดีส', 'Ralentissement pic de pollution', 'إبطاء بسبب ضباب الوادي', 'Marcha lenta por névoa andina'),
    EFF.nearestHub
  ),
  'cl-news-6': makeCard(
    loc13('라 모네다 근위병 교대식', 'La Moneda Changing of the Guard', 'ラ・モネダ衛兵交代式', '拉莫内达宫换岗仪式', '拉莫內達宮換崗儀式', 'Смена караула у Ла-Монеды', 'Wachablösung an La Moneda', 'ला मोनेदा गार्ड परिवर्तन', 'Cambio de guardia en La Moneda', 'พิธีเปลี่ยนเวรยามลาโมเนดา', 'Relève de la garde à La Moneda', 'تغيير الحرس في لا مونيدا', 'Troca da guarda em La Moneda'),
    EFF.nearestLandmark
  ),
  'cl-news-7': makeCard(
    loc13('프로비덴시아 상권 임대 수익', 'Providencia Retail Concessions', 'プロビデンシア駅商業収益', '普罗维登西亚商圈租金', '普羅維登西亞商圈租金', 'Арендный доход в Провиденсии', 'Handelserlös in Providencia', 'प्रोविदेंसिया व्यावसायिक आय', 'Ingresos comerciales en Providencia', 'รายได้ค่าเช่าพื้นที่โปรบิเดนเซีย', 'Revenus commerciaux à Providencia', 'إيرادات تجارية في بروفيدنسيا', 'Receita comercial em Providencia'),
    cashEff(50)
  ),
  'cl-news-8': makeCard(
    loc13('임시 운행 재개 허가', 'Temporary Resume Permit', '臨時運行再開許可', '临时复运许可', '臨時復運許可', 'Временное разрешение на запуск', 'Vorläufige Freigabe', 'अस्थायी सेवा बहाली अनुमति', 'Permiso provisional de reanudación', 'ใบอนุญาตกลับมาเดินรถชั่วคราว', 'Permis provisoire de reprise', 'تصريح مؤقت لاستئناف الخدمة', 'Permissão provisória de retomada'),
    EFF.freeCard
  ),
  'cl-news-9': makeCard(
    loc13('알라메다 신호 점검 회차', 'Alameda Signal Check Turnback', 'アラメダ信号点検折返し', '阿拉梅达信号检修折返', '阿拉梅達信號檢修折返', 'Разворот на Аламеде для проверки', 'Signalprüfung auf der Alameda', 'अलामेदा सिग्नल जांच वापसी', 'Retorno por revisión de señales en Alameda', 'กลับขบวนตรวจสัญญาณอาลาเมดา', 'Demi-tour contrôle signalisation Alameda', 'عودة لفحص الإشارات في ألاميدا', 'Retorno por checagem de sinal na Alameda'),
    EFF.back3
  ),
  'cl-news-10': makeCard(
    loc13('선로 내진 긴급 점검', 'Emergency Seismic Track Inspection', '線路耐震緊急点検', '轨道抗震紧急排查', '軌道抗震緊急排查', 'Экстренная сейсмопроверка путей', 'Notfall-Erdbebenprüfung der Gleise', 'आपातकालीन भूकंपीय पटरी जांच', 'Inspección sísmica preventiva de vías', 'ตรวจความปลอดภัยแผ่นดินไหวฉุกเฉิน', 'Inspection sismique d’urgence des voies', 'فحص زلزالي طارئ للمسارات', 'Inspeção sísmica de emergência nas vias'),
    EFF.jail
  ),
  'cl-news-11': makeCard(
    loc13('전 역사 내진 보강 공사', 'Network-Wide Seismic Retrofit', '全駅耐震補強工事', '全网车站抗震加固', '全網車站抗震加固', 'Сейсмоусиление всех станций', 'Erdbebenertüchtigung aller Stationen', 'सभी स्टेशनों का भूकंपरोधी सुदृढ़ीकरण', 'Refuerzo sísmico en toda la red', 'เสริมความแข็งแรงต้านแผ่นดินไหวทั้งเครือข่าย', 'Renforcement sismique du réseau', 'تعزيز مقاومة الزلازل للمحطات', 'Reforço sísmico em toda a rede'),
    repairsEff(25, 100)
  ),
  'cl-news-12': makeCard(
    loc13('환승 통로 혼잡 과태료', 'Transfer Corridor Crowding Fine', '乗換通路混雑罰金', '换乘通道拥堵罚款', '轉乘通道擁堵罰款', 'Штраф за перегрузку переходов', 'Bußgeld wegen Bahnsteigüberfüllung', 'इंटरचेंज भीड़भाड़ जुर्माना', 'Multa por congestión en combinaciones', 'ค่าปรับความแออัดทางเดินเปลี่ยนสาย', 'Amende pour congestion des couloirs', 'غرامة ازدحام ممرات التبادل', 'Multa por lotação nas baldeações'),
    cashEff(-15)
  ),
  'cl-news-13': makeCard(
    loc13('아르마스 광장 축제 특송', 'Plaza de Armas Festival Express', 'アルマス広場祭特送', '武器广场节庆专列', '武器廣場節慶專列', 'Фестиваль на Пласа-де-Армас', 'Festverkehr zur Plaza de Armas', 'प्लाज़ा दे आर्मास उत्सव विशेष', 'Especial festival en Plaza de Armas', 'ขบวนพิเศษเทศกาลปลาซาเดอาร์มาส', 'Navette festival Plaza de Armas', 'رحلة مهرجان ساحة أرماس', 'Expresso festival na Plaza de Armas'),
    gotoEff('plaza_de_armas')
  ),
  'cl-news-14': makeCard(
    loc13('바케다노 광장 대형 행사', 'Baquedano Plaza Gathering', 'バケダノ広場大型イベント', '巴克达诺广场大型活动', '巴克達諾廣場大型活動', 'Крупное событие на Бакедано', 'Großveranstaltung am Baquedano', 'बाकेदानो चौक बड़ा आयोजन', 'Evento masivo en Baquedano', 'งานใหญ่ที่จัตุรัสบาเกดาโน', 'Grand rassemblement à Baquedano', 'فعالية كبرى في باكيدانو', 'Grande evento em Baquedano'),
    gotoEff('baquedano')
  ),
  'cl-news-15': makeCard(
    loc13('산티아고 도시철도 협의회 분담금', 'Santiago Rail Council Dues', 'サンティアゴ鉄道協議会分担金', '圣地亚哥轨交理事会会费', '聖地牙哥軌交理事會會費', 'Взнос в совет железных дорог Сантьяго', 'Beitrag zum Bahnrat Santiago', 'सैंटियागो रेल परिषद शुल्क', 'Cuota del consejo ferroviario santiaguino', 'ค่าบำรุงสภารถไฟซันติอาโก', 'Cotisation du conseil ferroviaire', 'رسوم مجلس سكك سانتياغو', 'Contribuição ao conselho ferroviário'),
    payEachEff(50)
  ),
  'cl-news-16': makeCard(
    loc13('고무차륜 전동차 에너지 절감 상금', 'Rubber-Tyre Fleet Energy Award', 'ゴムタイヤ車両省エネ賞', '胶轮列车节能奖金', '膠輪列車節能獎金', 'Премия за энергоэффективность поездов', 'Energiepreis für Gummireifen-Züge', 'रबर-टायर ट्रेन ऊर्जा पुरस्कार', 'Premio de eficiencia energética de flota', 'รางวัลประหยัดพลังงานรถไฟล้อยาง', 'Prix d’efficacité énergétique du matériel', 'جائزة كفاءة الطاقة للقطارات', 'Prêmio de eficiência energética da frota'),
    cashEff(150)
  ),
  'cl-notice-1': makeCard(
    loc13('수도권 교통 지원금 정산', 'Metropolitan Transit Grant', '首都圏交通補助金精算', '首都圈交通补贴结算', '首都圈交通補貼結算', 'Столичная транспортная субсидия', 'Metropol-Verkehrszuschuss', 'महानगर परिवहन अनुदान निपटान', 'Liquidación de subsidio metropolitano', 'สรุปเงินอุดหนุนขนส่งเขตนครหลวง', 'Subvention de transport métropolitain', 'تسوية منحة النقل الحضري', 'Liquidação de subsídio metropolitano'),
    EFF.settle
  ),
  'cl-notice-2': makeCard(
    loc13('교통카드 정산 오류 환급', 'Smartcard Clearing Refund', 'ICカード精算誤差還付', '交通卡清算误差退还', '交通卡清算誤差退還', 'Возврат по ошибке клиринга карт', 'Rückerstattung der Fahrkartenabrechnung', 'स्मार्टकार्ड निपटान रिफ़ंड', 'Devolución por ajuste de tarjeta de pago', 'คืนเงินปรับปรุงระบบบัตรโดยสาร', 'Remboursement d’erreur de compensation', 'استرداد خطأ تسوية بطاقة النقل', 'Reembolso de acerto do bilhete eletrônico'),
    cashEff(200)
  ),
  'cl-notice-3': makeCard(
    loc13('에스컬레이터 긴급 수리', 'Emergency Escalator Repair', 'エスカレーター緊急修理', '自动扶梯紧急维修', '電扶梯緊急維修', 'Срочный ремонт эскалаторов', 'Notfall-Rolltreppenreparatur', 'एस्केलेटर आपातकालीन मरम्मत', 'Reparación urgente de escaleras mecánicas', 'ซ่อมบันไดเลื่อนฉุกเฉิน', 'Réparation urgente d’escalators', 'إصلاح طارئ للسلالم المتحركة', 'Reparo urgente de escadas rolantes'),
    cashEff(-50)
  ),
  'cl-notice-4': makeCard(
    loc13('역사 상가 임대 수익 정산', 'Station Arcade Rent Payout', '駅構内店舗賃料収入', '站内商铺租金收益', '站內商舖租金收益', 'Доход от аренды в вестибюлях', 'Mieteinnahmen der Bahnhofsläden', 'स्टेशन दुकान किराया आय', 'Cobro de arriendos en locales de estación', 'รายได้ค่าเช่าร้านค้าในสถานี', 'Revenus locatifs des galeries de station', 'عوائد إيجار متاجر المحطات', 'Receita de aluguel das lojas nas estações'),
    cashEff(50)
  ),
  'cl-notice-5': makeCard(
    loc13('긴급 운행 재개 통지', 'Emergency Service Resume Notice', '緊急運行再開通知', '紧急复运通知', '緊急復運通知', 'Уведомление о возобновлении движения', 'Eilbescheid zur Wiederaufnahme', 'आपातकालीन सेवा बहाली सूचना', 'Resolución de reanudación inmediata', 'ประกาศกลับมาเดินรถฉุกเฉิน', 'Avis de reprise d’urgence du service', 'إشعار استئناف طارئ للخدمة', 'Aviso de retomada imediata do serviço'),
    EFF.freeCard
  ),
  'cl-notice-6': makeCard(
    loc13('안전 감독 시정 명령', 'Safety Regulator Corrective Order', '安全監督是正命令', '安全监管整改令', '安全監管整改令', 'Предписание надзора по безопасности', 'Sicherheitsauflage der Aufsicht', 'सुरक्षा नियामक सुधार आदेश', 'Orden correctiva de inspección técnica', 'คำสั่งแก้ไขจากหน่วยงานความปลอดภัย', 'Injonction de l’autorité de sécurité', 'أمر تصحيحي من هيئة السلامة', 'Ordem corretiva da fiscalização'),
    EFF.jail
  ),
  'cl-notice-7': makeCard(
    loc13('산티아고 마라톤 공동 수송', 'Santiago Marathon Joint Charter', 'サンティアゴ・マラソン共同輸送', '圣地亚哥马拉松联合疏运', '聖地牙哥馬拉松聯合疏運', 'Совместная перевозка на марафоне', 'Gemeinschaftsfahrt Santiago-Marathon', 'सैंटियागो मैराथन संयुक्त परिवहन', 'Operativo conjunto Maratón de Santiago', 'เดินรถร่วมงานซันติอาโกมาราธอน', 'Transport conjoint du marathon de Santiago', 'نقل مشترك لماراثون سانتياغو', 'Operação conjunta da Maratona de Santiago'),
    collectEachEff(50)
  ),
  'cl-notice-8': makeCard(
    loc13('친환경 전기 운행 세금 환급', 'Solar-Powered Rail Tax Rebate', '太陽光電力運行税還付', '光伏绿电运营退税', '光電綠能營運退稅', 'Налоговый вычет за солнечную тягу', 'Steuerrabatt für Solarstrom-Betrieb', 'सौर ऊर्जा रेल कर छूट', 'Rebaja tributaria por energía solar', 'คืนภาษีเดินรถด้วยพลังงานแสงอาทิตย์', 'Crédit d’impôt traction solaire', 'خصم ضريبي للتشغيل بالطاقة الشمسية', 'Restituição fiscal por energia solar'),
    cashEff(20)
  ),
  'cl-notice-9': makeCard(
    loc13('지하철 개통 기념일', 'Subway Opening Anniversary', '地下鉄開業記念日', '地铁开通纪念日', '地鐵開通紀念日', 'Годовщина открытия метро', 'Jahrestag der U-Bahn-Eröffnung', 'मेट्रो उद्घाटन वर्षगाँठ', 'Aniversario de inauguración del metro', 'วันครบรอบเปิดเดินรถไฟใต้ดิน', 'Anniversaire d’ouverture du métro', 'ذكرى افتتاح المترو', 'Aniversário de inauguração do metrô'),
    collectEachEff(10)
  ),
  'cl-notice-10': makeCard(
    loc13('철도 보험 만기 수령', 'Railway Insurance Maturity', '鉄道保険満期金', '铁路保险到期赔付', '鐵路保險到期理賠', 'Выплата по железнодорожной страховке', 'Auszahlung der Bahnversicherung', 'रेलवे बीमा परिपक्वता राशि', 'Vencimiento de seguro ferroviario', 'รับเงินครบกำหนดประกันรถไฟ', 'Échéance d’assurance ferroviaire', 'استحقاق تأمين السكك الحديدية', 'Vencimento de seguro ferroviário'),
    cashEff(100)
  ),
  'cl-notice-11': makeCard(
    loc13('지하 환기 설비 전면 교체', 'Tunnel Ventilation Overhaul', '地下換気設備全面更新', '地下隧道通风系统大修', '地下隧道通風系統大修', 'Замена тоннельной вентиляции', 'Erneuerung der Tunnelbelüftung', 'सुरंग वेंटिलेशन का पूर्ण नवीनीकरण', 'Renovación de ventilación en túneles', 'ปรับปรุงระบบระบายอากาศในอุโมงค์', 'Rénovation de la ventilation des tunnels', 'تجديد نظام تهوية الأنفاق', 'Reforma da ventilação dos túneis'),
    cashEff(-100)
  ),
  'cl-notice-12': makeCard(
    loc13('기관사 안전 교육 비용', 'Driver Safety Training Fee', '運転士安全研修費', '列车司机安全培训费', '列車司機安全培訓費', 'Обучение машинистов безопасности', 'Sicherheitslehrgang für Fahrer', 'चालक सुरक्षा प्रशिक्षण शुल्क', 'Capacitación de seguridad para conductores', 'ค่าอบรมความปลอดภัยพนักงานขับรถ', 'Formation sécurité des conducteurs', 'تكلفة تدريب السائقين على السلامة', 'Treinamento de segurança para condutores'),
    cashEff(-50)
  ),
  'cl-notice-13': makeCard(
    loc13('역사 벽화 문화 사업 후원금', 'Station Mural Arts Grant', '駅壁画文化事業助成金', '车站壁画艺术赞助金', '車站壁畫藝術贊助金', 'Грант на роспись станций', 'Förderung für Bahnhofsmurals', 'स्टेशन भित्तिचित्र कला अनुदान', 'Aporte cultural para murales en estaciones', 'ทุนสนับสนุนงานจิตรกรรมฝาผนังสถานี', 'Subvention pour les fresques en station', 'منحة فنية لجداريات المحطات', 'Patrocínio cultural para murais nas estações'),
    cashEff(25)
  ),
  'cl-notice-14': makeCard(
    loc13('무장애 승강장 개선 명령', 'Accessibility Upgrade Order', 'バリアフリー改修命令', '无障碍站台改造令', '無障礙月台改造令', 'Приказ о безбарьерной среде', 'Anordnung für barrierefreie Bahnsteige', 'सुगम्यता सुधार आदेश', 'Orden de mejoras de accesibilidad universal', 'คำสั่งปรับปรุงชานชาลาเพื่อทุกคน', 'Mise aux normes d’accessibilité', 'أمر تحسين إمكانية الوصول', 'Ordem de melhoria de acessibilidade'),
    repairsEff(40, 115)
  ),
  'cl-notice-15': makeCard(
    loc13('아름다운 역 평가 2위', 'Station Design Award Runner-up', '美しい駅コンテスト2位', '最美车站评选第二名', '最美車站評選第二名', 'Второе место в конкурсе станций', 'Zweiter Platz beim Stationspreis', 'सबसे सुंदर स्टेशन में दूसरा स्थान', 'Segundo lugar en premio de diseño de estación', 'รางวัลรองชนะเลิศสถานีสวยงาม', 'Deuxième prix du design de station', 'المركز الثاني لجائزة أجمل محطة', 'Segundo lugar em prêmio de design de estação'),
    cashEff(10)
  ),
  'cl-notice-16': makeCard(
    loc13('대중교통 기금 반환', 'Public Transit Fund Refund', '公共交通基金返還', '公共交通基金返还', '公共交通基金返還', 'Возврат из транспортного фонда', 'Rückerstattung aus dem Verkehrsfonds', 'सार्वजनिक परिवहन कोष वापसी', 'Devolución del fondo de transporte público', 'คืนเงินกองทุนขนส่งสาธารณะ', 'Remboursement du fonds de transport', 'استرداد من صندوق النقل العام', 'Devolução do fundo de transporte público'),
    cashEff(100)
  ),
};

// ---- Italian (it) ---------------------------------------------------------------------------
// Added after the 13-locale positional helpers above, through id-keyed tables (see localeOverlay)
const IT_LINES: Record<string, string> = {
  RING: 'Anello di Santiago (L1·L4·L4A·L2)',
  L2N: 'Linea 2 (Centro storico)',
  L3: 'Linea 3',
  L5: 'Linea 5',
  L4S: 'Linea 4 (Raccordo sud)',
  L6: 'Linea 6',
};

const IT_SEGMENTS: Record<string, string> = {
  L1: 'Linea 1',
  L4: 'Linea 4',
  L4A: 'Linea 4A',
  L2: 'Linea 2',
};

const IT_ZONES: Record<string, string> = {
  A: 'Corridoio Sud',
  B: 'La Florida',
  C: 'San Miguel',
  D: 'Macul e Quilín',
  E: 'Franklin e Bío Bío',
  F: 'San Joaquín e Ñuble',
  G: 'La Reina e Egaña',
  H: 'Ñuñoa',
  I: 'Centro storico nord',
  J: 'Centro e Bellas Artes',
  K: 'Providencia centrale',
  L: 'Providencia e Las Condes',
};

const IT_WATER: Record<string, string> = {
  mapocho: 'Mapocho',
};

/** The Chilean Spanish names as signed, with Italian for the universities and the stadium */
const IT_STATIONS: Record<string, string | readonly [string, string]> = {
  los_heroes: 'Los Héroes',
  la_moneda: 'La Moneda',
  universidad_de_chile: ['U. del Cile', 'Università del Cile'],
  universidad_catolica: ['U. Cattolica', 'Università Cattolica'],
  baquedano: 'Baquedano',
  salvador: 'Salvador',
  manuel_montt: 'Manuel Montt',
  los_leones: 'Los Leones',
  tobalaba: 'Tobalaba',
  cristobal_colon: 'Cristóbal Colón',
  principe_de_gales: 'Príncipe de Gales',
  plaza_egana: 'Plaza Egaña',
  grecia: 'Grecia',
  quilin: 'Quilín',
  macul: 'Macul',
  vicuna_mackenna: 'Vicuña Mackenna',
  santa_julia: 'Santa Julia',
  santa_rosa: 'Santa Rosa',
  la_cisterna: 'La Cisterna',
  lo_ovalle: 'Lo Ovalle',
  departamental: 'Departamental',
  san_miguel: 'San Miguel',
  franklin: 'Franklin',
  parque_ohiggins: "Parque O'Higgins",
  santa_ana: 'Santa Ana',
  puente_cal_y_canto: ['Cal y Canto', 'Puente Cal y Canto'],
  plaza_de_armas: 'Plaza de Armas',
  matta: 'Matta',
  irarrazaval: 'Irarrázaval',
  nunoa: 'Ñuñoa',
  chile_espana: 'Chile España',
  bellas_artes: 'Bellas Artes',
  santa_isabel: 'Santa Isabel',
  nuble: 'Ñuble',
  carlos_valdovinos: ['C. Valdovinos', 'Carlos Valdovinos'],
  san_joaquin: 'San Joaquín',
  pedrero: 'Pedrero',
  bellavista_de_la_florida: ['Bellavista', 'Bellavista de La Florida'],
  vicente_valdes: 'Vicente Valdés',
  bio_bio: 'Bío Bío',
  estadio_nacional: 'Stadio Nazionale',
  ines_de_suarez: 'Inés de Suárez',
  santa_lucia: 'Santa Lucía',
  pedro_de_valdivia: 'Pedro de Valdivia',
  francisco_bilbao: 'Francisco Bilbao',
  simon_bolivar: 'Simón Bolívar',
  los_orientales: 'Los Orientales',
  los_presidentes: 'Los Presidentes',
  las_torres: 'Las Torres',
  la_granja: 'La Granja',
  san_ramon: 'San Ramón',
  el_parron: 'El Parrón',
  ciudad_del_nino: 'Ciudad del Niño',
  lo_vial: 'Lo Vial',
  el_llano: 'El Llano',
  rondizzoni: 'Rondizzoni',
  toesca: 'Toesca',
  parque_almagro: 'Parque Almagro',
  monsenor_eyzaguirre: 'M. Eyzaguirre',
  villa_frei: 'Villa Frei',
  parque_bustamante: 'Parque Bustamante',
  rodrigo_de_araya: 'Rodrigo de Araya',
  camino_agricola: 'Camino Agrícola',
  mirador: 'Mirador',
};

/** Amounts in the map's currency-unit style (en "50B", it "50 mld") */
const IT_CARDS: Record<string, readonly [string, string]> = {
  'cl-news-1': ['Servizio prolungato per le Fiestas Patrias', 'Ricevi subito un incasso tariffario extra.'],
  'cl-news-2': ['Folla al Costanera Center', "Vai a Tobalaba. Se ha un operatore, paga il canone d'uso."],
  'cl-news-3': ['Mercato del fine settimana al Persa Bío Bío', "Vai a Franklin. Se ha un operatore, paga il canone d'uso."],
  'cl-news-4': ['Allerta acquazzone invernale sul Mapocho', "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso."],
  'cl-news-5': ['Rallentamenti per lo smog andino', "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso."],
  'cl-news-6': ['Cambio della guardia alla Moneda', "Vai all'attrazione più vicina. Se ha un operatore, paga la somma dei dadi × 10."],
  'cl-news-7': ['Concessioni commerciali a Providencia', 'Ricevi 50 mld.'],
  'cl-news-8': ['Permesso temporaneo di ripresa', 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.'],
  'cl-news-9': ["Inversione di marcia per un controllo dei segnali sull'Alameda", 'Torna indietro di 3 stazioni lungo il percorso fatto.'],
  'cl-news-10': ["Ispezione sismica d'emergenza dei binari", 'Servizio sospeso.'],
  'cl-news-11': ['Adeguamento sismico su tutta la rete', 'Paga 25 mld per livello di impianto e 100 mld per complesso.'],
  'cl-news-12': ['Multa per sovraffollamento nei corridoi di interscambio', 'Paga 15 mld.'],
  'cl-news-13': ['Treno speciale per la festa in Plaza de Armas', "Vai a Plaza de Armas. Se ha un operatore, paga il canone d'uso."],
  'cl-news-14': ['Raduno in piazza Baquedano', "Vai a Baquedano. Se ha un operatore, paga il canone d'uso."],
  'cl-news-15': ['Quote del Consiglio ferroviario di Santiago', 'Paga 50 mld a ciascun altro operatore.'],
  'cl-news-16': ['Premio energetico per la flotta su gomma', 'Ricevi 150 mld.'],
  'cl-notice-1': ['Contributo metropolitano ai trasporti', 'Ricevi subito un incasso tariffario extra.'],
  'cl-notice-2': ['Rimborso dalla compensazione della smartcard', 'Ricevi 200 mld.'],
  'cl-notice-3': ['Riparazione urgente delle scale mobili', 'Paga 50 mld.'],
  'cl-notice-4': ['Proventi degli affitti delle gallerie commerciali in stazione', 'Ricevi 50 mld.'],
  'cl-notice-5': ['Avviso di ripresa immediata del servizio', 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.'],
  'cl-notice-6': ["Ordine correttivo dell'autorità di sicurezza", 'Servizio sospeso.'],
  'cl-notice-7': ['Servizio congiunto per la maratona di Santiago', 'Ricevi 50 mld da ciascun altro operatore.'],
  'cl-notice-8': ['Sgravio fiscale per la ferrovia a energia solare', 'Ricevi 20 mld.'],
  'cl-notice-9': ["Anniversario dell'inaugurazione della metropolitana", 'Ricevi 10 mld da ciascun altro operatore.'],
  'cl-notice-10': ['Scadenza della polizza assicurativa ferroviaria', 'Ricevi 100 mld.'],
  'cl-notice-11': ['Revisione della ventilazione delle gallerie', 'Paga 100 mld.'],
  'cl-notice-12': ['Corso di sicurezza per i conducenti', 'Paga 50 mld.'],
  'cl-notice-13': ['Contributo per i murales nelle stazioni', 'Ricevi 25 mld.'],
  'cl-notice-14': ["Ordine di miglioramento dell'accessibilità", 'Paga 40 mld per livello di impianto e 115 mld per complesso.'],
  'cl-notice-15': ['Secondo posto al premio di design delle stazioni', 'Ricevi 10 mld.'],
  'cl-notice-16': ['Rimborso dal fondo per il trasporto pubblico', 'Ricevi 100 mld.'],
};

addLocaleText(SANTIAGO_LINE_I18N, 'it', IT_LINES, 'santiago');
addLocaleText(SANTIAGO_SEGMENT_I18N, 'it', IT_SEGMENTS, 'santiago');
addLocaleText(SANTIAGO_ZONE_I18N, 'it', IT_ZONES, 'santiago');
addLocaleText(SANTIAGO_WATER_I18N, 'it', IT_WATER, 'santiago');
addLocaleStationNames(SANTIAGO_STATION_I18N, 'it', IT_STATIONS, 'santiago');
addLocaleCards(SANTIAGO_CARD_I18N, 'it', IT_CARDS, 'santiago');
