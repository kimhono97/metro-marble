import { BgmAct, CityOperatorNames, LocaleCode, LocalizedText } from '../../core/types';
import { addLocaleCards, addLocaleStationNames } from '../localeOverlay';

export const MEXICOCITY_MAP_I18N: LocalizedText<{
  name: string;
  subtitle: string;
  currencyUnit?: string;
}> = {
  ko: { name: '멕시코시티', subtitle: '7·6·5·9호선 순환 링 + 6개 노선 · 45개 역', currencyUnit: '억' },
  en: { name: 'Mexico City', subtitle: 'Lines 7 · 6 · 5 · 9 Ring + 6 Lines · 45 Stations', currencyUnit: 'M' },
  ja: { name: 'メキシコシティ', subtitle: '7・6・5・9号線 環状リング + 6路線 · 45駅', currencyUnit: '億' },
  'zh-CN': { name: '墨西哥城', subtitle: '7·6·5·9号线环线 + 6条线路 · 45座车站', currencyUnit: '亿' },
  'zh-TW': { name: '墨西哥城', subtitle: '7·6·5·9號線環線 + 6條路線 · 45座車站', currencyUnit: '億' },
  ru: { name: 'Мехико', subtitle: 'Кольцо из линий 7 · 6 · 5 · 9 + 6 линий · 45 станций', currencyUnit: 'млн' },
  de: { name: 'Mexiko-Stadt', subtitle: 'Ring aus Linien 7 · 6 · 5 · 9 + 6 Linien · 45 Stationen', currencyUnit: 'Mio.' },
  hi: { name: 'मेक्सिको सिटी', subtitle: 'लाइन 7 · 6 · 5 · 9 रिंग + 6 लाइनें · 45 स्टेशन', currencyUnit: 'करोड़' },
  es: { name: 'Ciudad de México', subtitle: 'Anillo de las Líneas 7 · 6 · 5 · 9 + 6 líneas · 45 estaciones', currencyUnit: 'M' },
  th: { name: 'เม็กซิโกซิตี', subtitle: 'วงแหวนสาย 7 · 6 · 5 · 9 + 6 สาย · 45 สถานี', currencyUnit: 'ล้าน' },
  fr: { name: 'Mexico', subtitle: 'Anneau des lignes 7 · 6 · 5 · 9 + 6 lignes · 45 stations', currencyUnit: 'M' },
  ar: { name: 'مدينة مكسيكو', subtitle: 'حلقة الخطوط 7 · 6 · 5 · 9 + 6 خطوط · 45 محطة', currencyUnit: 'مليون' },
  pt: { name: 'Cidade do México', subtitle: 'Anel das Linhas 7 · 6 · 5 · 9 + 6 linhas · 45 estações', currencyUnit: 'mi' },
};

// Strictly fictional operators (never STC / Metro CDMX, Metrobús, Tren Ligero, Cablebús, Tren
// Suburbano, Trolebús, STE, RTP, Mexibús, ADO, AICM)
export const MEXICOCITY_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = {
  ko: {
    defaultHuman: '아스테카레일',
    defaultGuest: '테노치트랜짓',
    aiPool: [
      '테노치트랜짓', '아나우악라인', '케찰익스프레스', '소칼로전철',
      '레포르마익스프레스', '틀랄록철도', '마리아치레일', '코요아칸운수',
      '아우에우에테트램', '시에라마드레선', '하카란다트랜짓', '포포카테페틀레일',
    ],
  },
  en: {
    defaultHuman: 'Aztec Rail',
    defaultGuest: 'Tenoch Transit',
    aiPool: [
      'Tenoch Transit', 'Anáhuac Line', 'Quetzal Express', 'Zócalo Electric',
      'Reforma Express', 'Tláloc Railway', 'Mariachi Rail', 'Coyoacán Mobility',
      'Ahuehuete Tramway', 'Sierra Madre Line', 'Jacaranda Transit', 'Popocatépetl Rail',
    ],
  },
  ja: {
    defaultHuman: 'アステカ鉄道',
    defaultGuest: 'テノチ交通',
    aiPool: [
      'テノチ交通', 'アナワク線', 'ケツァル急行', 'ソカロ電鉄',
      'レフォルマ急行', 'トラロック鉄道', 'マリアッチ鉄道', 'コヨアカン運輸',
      'アウエウエテ軌道', 'シエラマドレ線', 'ハカランダ交通', 'ポポカテペトル鉄道',
    ],
  },
  'zh-CN': {
    defaultHuman: '阿兹特克铁路',
    defaultGuest: '特诺奇捷运',
    aiPool: [
      '特诺奇捷运', '阿纳瓦克干线', '格查尔快线', '宪法广场电铁',
      '改革快线', '特拉洛克铁道', '马里亚奇铁路', '科约阿坎运输',
      '落羽杉电车', '马德雷山线', '蓝花楹捷运', '波波卡特佩特铁路',
    ],
  },
  'zh-TW': {
    defaultHuman: '阿茲特克鐵路',
    defaultGuest: '特諾奇捷運',
    aiPool: [
      '特諾奇捷運', '阿納瓦克幹線', '格查爾快線', '憲法廣場電鐵',
      '改革快線', '特拉洛克鐵道', '馬里亞奇鐵路', '科約阿坎運輸',
      '落羽杉電車', '馬德雷山線', '藍花楹捷運', '波波卡特佩特鐵路',
    ],
  },
  ru: {
    defaultHuman: 'Ацтек Рейл',
    defaultGuest: 'Теноч Транзит',
    aiPool: [
      'Теноч Транзит', 'Анауак Лайн', 'Кетсаль Экспресс', 'Сокало Электро',
      'Реформа Экспресс', 'Тлалок Рейлвей', 'Мариачи Рейл', 'Койоакан Транс',
      'Ауэуэте Трам', 'Сьерра-Мадре Лайн', 'Хакаранда Транзит', 'Попокатепетль Рейл',
    ],
  },
  de: {
    defaultHuman: 'Azteken-Bahn',
    defaultGuest: 'Tenoch Transit',
    aiPool: [
      'Tenoch Transit', 'Anáhuac-Linie', 'Quetzal Express', 'Zócalo Elektrisch',
      'Reforma Express', 'Tláloc-Bahn', 'Mariachi Rail', 'Coyoacán Verkehr',
      'Ahuehuete-Tram', 'Sierra-Madre-Linie', 'Jacaranda Transit', 'Popocatépetl-Bahn',
    ],
  },
  hi: {
    defaultHuman: 'एज़्टेक रेल',
    defaultGuest: 'तेनोच ट्रांज़िट',
    aiPool: [
      'तेनोच ट्रांज़िट', 'अनाहुआक लाइन', 'केत्ज़ाल एक्सप्रेस', 'सोकालो इलेक्ट्रिक',
      'रेफ़ॉर्मा एक्सप्रेस', 'त्लालोक रेलवे', 'मारियाची रेल', 'कोयोआकान परिवहन',
      'आहुएहुएते ट्राम', 'सिएरा माद्रे लाइन', 'हाकारांदा ट्रांज़िट', 'पोपोकातेपेत्ल रेल',
    ],
  },
  es: {
    defaultHuman: 'Ferrocarril Azteca',
    defaultGuest: 'Tenoch Tránsito',
    aiPool: [
      'Tenoch Tránsito', 'Línea Anáhuac', 'Quetzal Expreso', 'Zócalo Eléctrico',
      'Reforma Expreso', 'Ferrocarril Tláloc', 'Mariachi Rail', 'Coyoacán Movilidad',
      'Tranvía Ahuehuete', 'Línea Sierra Madre', 'Jacaranda Tránsito', 'Ferrocarril Popocatépetl',
    ],
  },
  th: {
    defaultHuman: 'แอซเท็กเรล',
    defaultGuest: 'เตนอชทรานซิต',
    aiPool: [
      'เตนอชทรานซิต', 'อานาวักไลน์', 'เกตซัลเอ็กซ์เพรส', 'โซกาโลอิเล็กทริก',
      'เรฟอร์มาเอ็กซ์เพรส', 'ตลาโลกเรลเวย์', 'มาเรียชีเรล', 'โกโยอากันโมบิลิตี',
      'อาเวเวเตแทรมเวย์', 'เซียร์รามาเดรไลน์', 'ฆาการันดาทรานซิต', 'โปโปกาเตเปตล์เรล',
    ],
  },
  fr: {
    defaultHuman: 'Rail Aztèque',
    defaultGuest: 'Tenoch Transit',
    aiPool: [
      'Tenoch Transit', 'Ligne Anáhuac', 'Quetzal Express', 'Zócalo Électrique',
      'Reforma Express', 'Chemin de fer Tláloc', 'Mariachi Rail', 'Coyoacán Mobilité',
      'Tramway Ahuehuete', 'Ligne Sierra Madre', 'Jacaranda Transit', 'Rail Popocatépetl',
    ],
  },
  ar: {
    defaultHuman: 'سكك الأزتك',
    defaultGuest: 'تينوتش للنقل',
    aiPool: [
      'تينوتش للنقل', 'خط أناواك', 'كيتسال إكسبريس', 'سوكالو الكهربائية',
      'ريفورما إكسبريس', 'سكة حديد تلالوك', 'سكك مارياتشي', 'كويواكان للتنقل',
      'ترام أويويتي', 'خط سييرا مادري', 'خاكاراندا للنقل', 'سكك بوبوكاتبتل',
    ],
  },
  pt: {
    defaultHuman: 'Ferrovia Asteca',
    defaultGuest: 'Tenoch Transportes',
    aiPool: [
      'Tenoch Transportes', 'Linha Anáhuac', 'Quetzal Expresso', 'Zócalo Elétrica',
      'Reforma Expresso', 'Ferrovia Tláloc', 'Mariachi Rail', 'Coyoacán Mobilidade',
      'Bonde Ahuehuete', 'Linha Sierra Madre', 'Jacarandá Transportes', 'Ferrovia Popocatépetl',
    ],
  },
};

export const MEXICOCITY_BGM_ACT_STYLES: LocalizedText<Record<BgmAct, string>> = {
  ko: { A: '손 하로초·우아팡고', B: '쿰비아 소니데라', C: '마리아치 브라스 쿰비아 피날레' },
  en: { A: 'Son Jarocho & Huapango', B: 'Cumbia Sonidera', C: 'Mariachi Brass Cumbia Finale' },
  ja: { A: 'ソン・ハローチョ&ウアパンゴ', B: 'クンビア・ソニデラ', C: 'マリアッチ・ブラス・クンビア・フィナーレ' },
  'zh-CN': { A: '哈罗乔颂与瓦潘戈', B: '音响昆比亚', C: '马里亚奇铜管昆比亚终章' },
  'zh-TW': { A: '哈羅喬頌與瓦潘戈', B: '音響昆比亞', C: '馬里亞奇銅管昆比亞終章' },
  ru: { A: 'Сон харочо и уапанго', B: 'Кумбия сонидера', C: 'Финал: кумбия с медью мариачи' },
  de: { A: 'Son Jarocho & Huapango', B: 'Cumbia Sonidera', C: 'Mariachi-Bläser-Cumbia-Finale' },
  hi: { A: 'सोन हारोचो और हुआपांगो', B: 'कुम्बिया सोनिदेरा', C: 'मारियाची ब्रास कुम्बिया फिनाले' },
  es: { A: 'Son jarocho y huapango', B: 'Cumbia sonidera', C: 'Final de cumbia con metales de mariachi' },
  th: { A: 'ซนฆาโรโชและวาปังโก', B: 'คุมเบียโซนิเดรา', C: 'ฟินาเลคุมเบียเครื่องเป่ามาเรียชี' },
  fr: { A: 'Son jarocho et huapango', B: 'Cumbia sonidera', C: 'Final cumbia aux cuivres mariachi' },
  ar: { A: 'سون خاروتشو وهوابانغو', B: 'كومبيا سونيديرا', C: 'ختام كومبيا بنحاسيات المارياتشي' },
  pt: { A: 'Son jarocho e huapango', B: 'Cumbia sonidera', C: 'Final de cumbia com metais de mariachi' },
};

export const MEXICOCITY_WATER_I18N: Record<string, LocalizedText<string>> = {
  lago_chapultepec: {
    ko: '차풀테펙 호수',
    en: 'Chapultepec Lake',
    ja: 'チャプルテペック湖',
    'zh-CN': '查普尔特佩克湖',
    'zh-TW': '查普爾特佩克湖',
    ru: 'Озеро Чапультепек',
    de: 'Chapultepec-See',
    hi: 'चापुल्तेपेक झील',
    es: 'Lago de Chapultepec',
    th: 'ทะเลสาบชาปุลเตเปก',
    fr: 'Lac de Chapultepec',
    ar: 'بحيرة تشابولتيبيك',
    pt: 'Lago de Chapultepec',
  },
  lago_mayor: {
    ko: '차풀테펙 대호수',
    en: 'Chapultepec Lago Mayor',
    ja: 'チャプルテペック大湖',
    'zh-CN': '查普尔特佩克大湖',
    'zh-TW': '查普爾特佩克大湖',
    ru: 'Большое озеро Чапультепек',
    de: 'Lago Mayor (Chapultepec)',
    hi: 'चापुल्तेपेक बड़ी झील',
    es: 'Lago Mayor de Chapultepec',
    th: 'ทะเลสาบใหญ่ชาปุลเตเปก',
    fr: 'Grand lac de Chapultepec',
    ar: 'البحيرة الكبرى في تشابولتيبيك',
    pt: 'Lago Maior de Chapultepec',
  },
};

/** Line names: `n` is the line number or letter as STC signs it */
const lineName = (n: string): LocalizedText<string> => ({
  ko: `${n}${/\d/.test(n) ? '호선' : '선'}`,
  en: `Line ${n}`,
  ja: `${n}号線`.replace(/^([A-Z])号線$/, '$1線'),
  'zh-CN': `${n}号线`.replace(/^([A-Z])号线$/, '$1线'),
  'zh-TW': `${n}號線`.replace(/^([A-Z])號線$/, '$1線'),
  ru: `Линия ${n}`,
  de: `Linie ${n}`,
  hi: `लाइन ${n}`,
  es: `Línea ${n}`,
  th: `สาย ${n}`,
  fr: `Ligne ${n}`,
  ar: `الخط ${n}`,
  pt: `Linha ${n}`,
});

export const MEXICOCITY_LINE_I18N: Record<string, LocalizedText<string>> = {
  RING: {
    ko: '순환 링(7·6·5·9호선)',
    en: 'Ring (Lines 7 · 6 · 5 · 9)',
    ja: '環状リング(7・6・5・9号線)',
    'zh-CN': '环线(7·6·5·9号线)',
    'zh-TW': '環線(7·6·5·9號線)',
    ru: 'Кольцо (линии 7 · 6 · 5 · 9)',
    de: 'Ring (Linien 7 · 6 · 5 · 9)',
    hi: 'रिंग (लाइन 7 · 6 · 5 · 9)',
    es: 'Anillo (Líneas 7 · 6 · 5 · 9)',
    th: 'วงแหวน (สาย 7 · 6 · 5 · 9)',
    fr: 'Anneau (lignes 7 · 6 · 5 · 9)',
    ar: 'الحلقة (الخطوط 7 · 6 · 5 · 9)',
    pt: 'Anel (Linhas 7 · 6 · 5 · 9)',
  },
  L1: lineName('1'),
  L2: lineName('2'),
  L3: lineName('3'),
  L4: lineName('4'),
  L8: lineName('8'),
  LB: lineName('B'),
};

// The four named segments of the ring (Lines 7, 6, 5 and 9)
export const MEXICOCITY_SEGMENT_I18N: Record<string, LocalizedText<string>> = {
  seg7: lineName('7'),
  seg6: lineName('6'),
  seg5: lineName('5'),
  seg9: lineName('9'),
};

export const MEXICOCITY_ZONE_I18N: Record<string, LocalizedText<string>> = {
  A: { ko: '인두스트리알 바예호', en: 'Industrial Vallejo', ja: 'インドゥストリアル・バジェホ', 'zh-CN': '巴列霍工业区', 'zh-TW': '巴列霍工業區', ru: 'Индустриаль-Вальехо', de: 'Industrial Vallejo', hi: 'इंडस्ट्रियल बायेहो', es: 'Industrial Vallejo', th: 'อินดุสเตรียลบาเยโฆ', fr: 'Industrial Vallejo', ar: 'إندوستريال باييخو', pt: 'Industrial Vallejo' },
  B: { ko: '아스카포찰코', en: 'Azcapotzalco', ja: 'アスカポツァルコ', 'zh-CN': '阿斯卡波察尔科', 'zh-TW': '阿斯卡波察爾科', ru: 'Аскапоцалько', de: 'Azcapotzalco', hi: 'आस्कापोत्साल्को', es: 'Azcapotzalco', th: 'อัซกาโปตซัลโก', fr: 'Azcapotzalco', ar: 'أزكابوتزالكو', pt: 'Azcapotzalco' },
  C: { ko: '리오 콘술라도', en: 'Río Consulado', ja: 'リオ・コンスラド', 'zh-CN': '康苏拉多河', 'zh-TW': '康蘇拉多河', ru: 'Рио-Консуладо', de: 'Río Consulado', hi: 'रियो कॉन्सुलादो', es: 'Río Consulado', th: 'รีโอกอนซูลาโด', fr: 'Río Consulado', ar: 'ريو كونسولادو', pt: 'Río Consulado' },
  D: { ko: '판티틀란·푸에르토 아에레오', en: 'Pantitlán · Puerto Aéreo', ja: 'パンティトラン・プエルト・アエレオ', 'zh-CN': '潘蒂特兰·机场区', 'zh-TW': '潘蒂特蘭·機場區', ru: 'Пантитлан · Пуэрто-Аэрео', de: 'Pantitlán · Puerto Aéreo', hi: 'पांतितलान · पुएर्तो आएरेओ', es: 'Pantitlán · Puerto Aéreo', th: 'ปันติตลัน · ปูเอร์โตอาเอเรโอ', fr: 'Pantitlán · Puerto Aéreo', ar: 'بانتيتلان · بويرتو آيريو', pt: 'Pantitlán · Puerto Aéreo' },
  E: { ko: '막달레나 미시우카', en: 'Magdalena Mixiuhca', ja: 'マグダレナ・ミシウカ', 'zh-CN': '马格达莱纳·米修卡', 'zh-TW': '馬格達萊納·米修卡', ru: 'Магдалена-Мишиука', de: 'Magdalena Mixiuhca', hi: 'माग्दालेना मिशिउका', es: 'Magdalena Mixiuhca', th: 'มักดาเลนามิชิอุกา', fr: 'Magdalena Mixiuhca', ar: 'ماغدالينا ميشيوكا', pt: 'Magdalena Mixiuhca' },
  F: { ko: '테피토·라 메르세드', en: 'Tepito · La Merced', ja: 'テピート・ラ・メルセド', 'zh-CN': '特皮托·梅塞德', 'zh-TW': '特皮托·梅塞德', ru: 'Тепито · Ла-Мерсед', de: 'Tepito · La Merced', hi: 'तेपीतो · ला मेर्सेद', es: 'Tepito · La Merced', th: 'เตปีโต · ลาเมร์เซด', fr: 'Tepito · La Merced', ar: 'تيبيتو · لا ميرسيد', pt: 'Tepito · La Merced' },
  G: { ko: '타쿠바·포포틀라', en: 'Tacuba · Popotla', ja: 'タクバ・ポポトラ', 'zh-CN': '塔库巴·波波特拉', 'zh-TW': '塔庫巴·波波特拉', ru: 'Такуба · Попотла', de: 'Tacuba · Popotla', hi: 'टाकुबा · पोपोतला', es: 'Tacuba · Popotla', th: 'ตากูบา · โปโปตลา', fr: 'Tacuba · Popotla', ar: 'تاكوبا · بوبوتلا', pt: 'Tacuba · Popotla' },
  H: { ko: '틀라텔롤코·라 라사', en: 'Tlatelolco · La Raza', ja: 'トラテロルコ・ラ・ラサ', 'zh-CN': '特拉特洛尔科·拉拉萨', 'zh-TW': '特拉特洛爾科·拉拉薩', ru: 'Тлателолько · Ла-Раса', de: 'Tlatelolco · La Raza', hi: 'त्लातेलोल्को · ला रासा', es: 'Tlatelolco · La Raza', th: 'ตลาเตโลลโก · ลาราซา', fr: 'Tlatelolco · La Raza', ar: 'تلاتيلولكو · لا راسا', pt: 'Tlatelolco · La Raza' },
  I: { ko: '독토레스·오브레라', en: 'Doctores · Obrera', ja: 'ドクトレス・オブレラ', 'zh-CN': '多克托雷斯·奥布雷拉', 'zh-TW': '多克托雷斯·奧布雷拉', ru: 'Докторес · Обрера', de: 'Doctores · Obrera', hi: 'दोक्तोरेस · ओब्रेरा', es: 'Doctores · Obrera', th: 'ดอกโตเรส · โอเบรรา', fr: 'Doctores · Obrera', ar: 'دوكتوريس · أوبريرا', pt: 'Doctores · Obrera' },
  J: { ko: '로마·콘데사', en: 'Roma · Condesa', ja: 'ローマ・コンデサ', 'zh-CN': '罗马·孔德萨', 'zh-TW': '羅馬·孔德薩', ru: 'Рома · Кондеса', de: 'Roma · Condesa', hi: 'रोमा · कोंदेसा', es: 'Roma · Condesa', th: 'โรมา · กอนเดซา', fr: 'Roma · Condesa', ar: 'روما · كونديسا', pt: 'Roma · Condesa' },
  K: { ko: '폴랑코', en: 'Polanco', ja: 'ポランコ', 'zh-CN': '波兰科', 'zh-TW': '波蘭科', ru: 'Поланко', de: 'Polanco', hi: 'पोलांको', es: 'Polanco', th: 'โปลังโก', fr: 'Polanco', ar: 'بولانكو', pt: 'Polanco' },
  L: { ko: '레포르마·알라메다', en: 'Reforma · Alameda', ja: 'レフォルマ・アラメダ', 'zh-CN': '改革大道·阿拉梅达', 'zh-TW': '改革大道·阿拉梅達', ru: 'Реформа · Аламеда', de: 'Reforma · Alameda', hi: 'रेफ़ॉर्मा · आलामेदा', es: 'Reforma · Alameda', th: 'เรฟอร์มา · อาลาเมดา', fr: 'Reforma · Alameda', ar: 'ريفورما · ألاميدا', pt: 'Reforma · Alameda' },
  M: { ko: '센트로 이스토리코', en: 'Centro Histórico', ja: '歴史地区(セントロ・イストリコ)', 'zh-CN': '历史中心', 'zh-TW': '歷史中心', ru: 'Исторический центр', de: 'Centro Histórico', hi: 'ऐतिहासिक केंद्र', es: 'Centro Histórico', th: 'ย่านประวัติศาสตร์ (เซนโตรอิสโตริโก)', fr: 'Centre historique', ar: 'المركز التاريخي', pt: 'Centro Histórico' },
};

type StationText = LocalizedText<{ name: string; fullName?: string }>;

/** Helper to keep compact 11-locale station entries clean (the Spanish name is used for en, de and es) */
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

export const MEXICOCITY_STATION_I18N: Record<string, StationText> = {
  // 45 Playable Cells — ring (Lines 7, 6, 5, 9)
  tacubaya: st('타쿠바야', 'Tacubaya', 'タクバヤ', '塔库巴亚', '塔庫巴亞', 'Такубая', 'टाकुबाया', 'ตากูบายา', 'Tacubaya'),
  auditorio: st('아우디토리오', 'Auditorio', 'アウディトリオ', '国家礼堂', '國家禮堂', 'Аудиторио', 'आउडिटोरियो', 'เอาดิโตริโอ', 'Auditorio'),
  polanco: st('폴랑코', 'Polanco', 'ポランコ', '波兰科', '波蘭科', 'Поланко', 'पोलांको', 'โปลังโก', 'Polanco'),
  san_joaquin: st('산 호아킨', 'San Joaquín', 'サン・ホアキン', '圣华金', '聖華金', 'Сан-Хоакин', 'सान होआकिन', 'ซานโฆอากิน', 'San Joaquín'),
  tacuba: st('타쿠바', 'Tacuba', 'タクバ', '塔库巴', '塔庫巴', 'Такуба', 'टाकुबा', 'ตากูบา', 'Tacuba'),
  refineria: st('레피네리아', 'Refinería', 'レフィネリア', '炼油厂', '煉油廠', 'Рефинерия', 'रेफ़िनेरिया', 'เรฟิเนรีอา', 'Refinería'),
  aquiles_serdan: st('아킬레스 세르단', 'Aquiles Serdán', 'アキレス・セルダン', '阿基莱斯·塞尔丹', '阿基萊斯·塞爾丹', 'Акилес-Сердан', 'आकिलेस सेर्दान', 'อากิเลสเซร์ดัน', 'Aquiles Serdán'),
  el_rosario: st('엘 로사리오', 'El Rosario', 'エル・ロサリオ', '埃尔罗萨里奥', '埃爾羅薩里奧', 'Эль-Росарио', 'एल रोसारियो', 'เอลโรซาริโอ', 'El Rosario'),
  uam_azcapotzalco: st('UAM-아스카포찰코', 'UAM-Azcapotzalco', 'UAM-アスカポツァルコ', 'UAM-阿斯卡波察尔科', 'UAM-阿斯卡波察爾科', 'УАМ-Аскапоцалько', 'UAM-आस्कापोत्साल्को', 'UAM-อัซกาโปตซัลโก', 'UAM-Azcapotzalco'),
  ferreria: full(
    st('페레리아', 'Ferrería', 'フェレリア', '费雷里亚', '費雷里亞', 'Феррерия', 'फ़ेरेरिया', 'เฟร์เรรีอา', 'Ferrería'),
    '페레리아/아레나 시우다드 데 멕시코', 'Ferrería/Arena Ciudad de México', 'フェレリア/アレーナ・シウダー・デ・メヒコ', '费雷里亚/墨西哥城竞技场', '費雷里亞/墨西哥城競技場', 'Феррерия/Арена Сьюдад-де-Мехико', 'फ़ेरेरिया/अरेना स्युदाद दे मेहिको', 'เฟร์เรรีอา/อาเรนาซิวดัดเดเม็กซิโก', 'Ferrería/Arena Ciudad de México'
  ),
  vallejo: st('바예호', 'Vallejo', 'バジェホ', '巴列霍', '巴列霍', 'Вальехо', 'बायेहो', 'บาเยโฆ', 'Vallejo'),
  instituto_petroleo: full(
    st('석유연구소', 'Instituto del Petróleo', '石油研究所', '石油研究所', '石油研究所', 'Институт нефти', 'पेट्रोलियम संस्थान', 'สถาบันปิโตรเลียม', 'Instituto del Petróleo'),
    '인스티투토 델 페트롤레오', 'Instituto del Petróleo', 'インスティトゥト・デル・ペトロレオ', '石油研究所', '石油研究所', 'Институто-дель-Петролео', 'इंस्तितूतो देल पेत्रोलेओ', 'อินสติตูโตเดลเปโตรเลโอ', 'Instituto del Petróleo'
  ),
  autobuses_norte: full(
    st('북부 버스터미널', 'Autobuses del Norte', '北バスターミナル', '北部客运站', '北部客運站', 'Северный автовокзал', 'उत्तरी बस टर्मिनल', 'สถานีขนส่งสายเหนือ', 'Autobuses del Norte'),
    '아우토부세스 델 노르테', 'Autobuses del Norte', 'アウトブセス・デル・ノルテ', '北部客运站', '北部客運站', 'Аутобусес-дель-Норте', 'आउटोबुसेस देल नॉर्ते', 'เอาโตบูเซสเดลนอร์เต', 'Autobuses del Norte'
  ),
  la_raza: st('라 라사', 'La Raza', 'ラ・ラサ', '拉拉萨', '拉拉薩', 'Ла-Раса', 'ला रासा', 'ลาราซา', 'La Raza'),
  misterios: st('미스테리오스', 'Misterios', 'ミステリオス', '米斯特里奥斯', '米斯特里奧斯', 'Мистериос', 'मिस्तेरियोस', 'มิสเตริโอส', 'Misterios'),
  consulado: st('콘술라도', 'Consulado', 'コンスラド', '康苏拉多', '康蘇拉多', 'Консуладо', 'कॉन्सुलादो', 'กอนซูลาโด', 'Consulado'),
  eduardo_molina: st('에두아르도 몰리나', 'Eduardo Molina', 'エドゥアルド・モリーナ', '爱德华多·莫利纳', '愛德華多·莫利納', 'Эдуардо-Молина', 'एदुआर्दो मोलीना', 'เอดูอาร์โดโมลีนา', 'Eduardo Molina'),
  oceania: st('오세아니아', 'Oceanía', 'オセアニア', '大洋洲', '大洋洲', 'Океания', 'ओसेआनिया', 'โอเซอานีอา', 'Oceanía'),
  terminal_aerea: full(
    st('공항 터미널', 'Terminal Aérea', '空港ターミナル', '机场航站楼', '機場航廈', 'Аэровокзал', 'हवाई टर्मिनल', 'อาคารผู้โดยสารสนามบิน', 'Terminal Aérea'),
    '테르미날 아에레아(공항 1터미널)', 'Terminal Aérea (Airport Terminal 1)', 'テルミナル・アエレア(空港第1ターミナル)', '机场航站楼(1号航站楼)', '機場航廈(第一航廈)', 'Терминаль-Аэреа (терминал 1 аэропорта)', 'तेर्मिनाल आएरेआ (हवाई अड्डा टर्मिनल 1)', 'เตร์มินัลอาเอเรอา (อาคารผู้โดยสาร 1 ของสนามบิน)', "Terminal Aérea (terminal 1 de l'aéroport)", 'Terminal Aérea (Flughafen-Terminal 1)', 'Terminal Aérea (Terminal 1 del aeropuerto)'
  ),
  pantitlan: st('판티틀란', 'Pantitlán', 'パンティトラン', '潘蒂特兰', '潘蒂特蘭', 'Пантитлан', 'पांतितलान', 'ปันติตลัน', 'Pantitlán'),
  ciudad_deportiva: st('시우다드 데포르티바', 'Ciudad Deportiva', 'シウダー・デポルティバ', '体育城', '體育城', 'Сьюдад-Депортива', 'स्युदाद देपोर्तीवा', 'ซิวดัดเดปอร์ติบา', 'Ciudad Deportiva'),
  mixiuhca: st('미시우카', 'Mixiuhca', 'ミシウカ', '米修卡', '米修卡', 'Мишиука', 'मिशिउका', 'มิชิอุกา', 'Mixiuhca'),
  jamaica: st('하마이카', 'Jamaica', 'ハマイカ', '哈迈卡', '哈邁卡', 'Хамайка', 'हामाइका', 'ฆาไมกา', 'Jamaica'),
  chabacano: st('차바카노', 'Chabacano', 'チャバカノ', '查巴卡诺', '查巴卡諾', 'Чабакано', 'चाबाकानो', 'ชาบากาโน', 'Chabacano'),
  centro_medico: st('센트로 메디코', 'Centro Médico', 'セントロ・メディコ', '医疗中心', '醫療中心', 'Сентро-Медико', 'सेंट्रो मेदिको', 'เซนโตรเมดิโก', 'Centro Médico'),
  chilpancingo: st('칠판싱고', 'Chilpancingo', 'チルパンシンゴ', '奇尔潘辛戈', '奇爾潘辛戈', 'Чильпансинго', 'चिल्पांसिंगो', 'ชิลปันซิงโก', 'Chilpancingo'),
  // Cells — interior lines
  chapultepec: st('차풀테펙', 'Chapultepec', 'チャプルテペック', '查普尔特佩克', '查普爾特佩克', 'Чапультепек', 'चापुल्तेपेक', 'ชาปุลเตเปก', 'Chapultepec'),
  insurgentes: st('인수르헨테스', 'Insurgentes', 'インスルヘンテス', '起义者', '起義者', 'Инсурхентес', 'इंसुरहेंतेस', 'อินซูร์เฆนเตส', 'Insurgentes'),
  balderas: st('발데라스', 'Balderas', 'バルデラス', '巴尔德拉斯', '巴爾德拉斯', 'Бальдерас', 'बाल्देरास', 'บัลเดรัส', 'Balderas'),
  salto_del_agua: st('살토 델 아과', 'Salto del Agua', 'サルト・デル・アグア', '萨尔托德尔阿瓜', '薩爾托德爾阿瓜', 'Сальто-дель-Агуа', 'साल्तो देल आगुआ', 'ซัลโตเดลอากวา', 'Salto del Agua'),
  pino_suarez: st('피노 수아레스', 'Pino Suárez', 'ピノ・スアレス', '皮诺·苏亚雷斯', '皮諾·蘇亞雷斯', 'Пино-Суарес', 'पीनो सुआरेस', 'ปีโนซัวเรซ', 'Pino Suárez'),
  candelaria: st('칸델라리아', 'Candelaria', 'カンデラリア', '坎德拉里亚', '坎德拉里亞', 'Канделария', 'कांदेलारिया', 'กันเดลาเรีย', 'Candelaria'),
  san_lazaro: full(
    st('산 라사로', 'San Lázaro', 'サン・ラサロ', '圣拉萨罗', '聖拉薩羅', 'Сан-Ласаро', 'सान लासारो', 'ซานลาซาโร', 'San Lázaro'),
    '산 라사로·동부 버스터미널(TAPO)', 'San Lázaro · TAPO Bus Terminal', 'サン・ラサロ・東部バスターミナル(TAPO)', '圣拉萨罗·东部客运站(TAPO)', '聖拉薩羅·東部客運站(TAPO)', 'Сан-Ласаро · автовокзал TAPO', 'सान लासारो · TAPO बस टर्मिनल', 'ซานลาซาโร · สถานีขนส่ง TAPO', 'San Lázaro · gare routière TAPO', 'San Lázaro · Busbahnhof TAPO', 'San Lázaro · TAPO'
  ),
  gomez_farias: st('고메스 파리아스', 'Gómez Farías', 'ゴメス・ファリアス', '戈麦斯·法里亚斯', '戈麥斯·法里亞斯', 'Гомес-Фариас', 'गोमेस फ़ारियास', 'โกเมซฟาเรียส', 'Gómez Farías'),
  normal: st('노르말', 'Normal', 'ノルマル', '师范', '師範', 'Нормаль', 'नॉर्माल', 'นอร์มัล', 'Normal'),
  revolucion: st('레볼루시온', 'Revolución', 'レボルシオン', '革命', '革命', 'Революсьон', 'रेवोलुसियोन', 'เรโบลูซิออน', 'Revolución'),
  hidalgo: st('이달고', 'Hidalgo', 'イダルゴ', '伊达尔戈', '伊達爾戈', 'Идальго', 'इदाल्गो', 'อิดัลโก', 'Hidalgo'),
  bellas_artes: st('베야스 아르테스', 'Bellas Artes', 'ベジャス・アルテス', '美术宫', '美術宮', 'Бельяс-Артес', 'बेयास आर्तेस', 'เบยัสอาร์เตส', 'Bellas Artes'),
  zocalo: full(
    st('소칼로', 'Zócalo', 'ソカロ', '宪法广场', '憲法廣場', 'Сокало', 'सोकालो', 'โซกาโล', 'Zócalo'),
    '소칼로/테노치티틀란', 'Zócalo/Tenochtitlan', 'ソカロ/テノチティトラン', '宪法广场/特诺奇蒂特兰', '憲法廣場/特諾奇蒂特蘭', 'Сокало/Теночтитлан', 'सोकालो/तेनोच्तित्लान', 'โซกาโล/เตนอชตีตลัน', 'Zócalo/Tenochtitlan'
  ),
  tlatelolco: st('틀라텔롤코', 'Tlatelolco', 'トラテロルコ', '特拉特洛尔科', '特拉特洛爾科', 'Тлателолько', 'त्लातेलोल्को', 'ตลาเตโลลโก', 'Tlatelolco'),
  guerrero: st('게레로', 'Guerrero', 'ゲレロ', '格雷罗', '格雷羅', 'Герреро', 'गेरेरो', 'เกร์เรโร', 'Guerrero'),
  hospital_general: st('오스피탈 헤네랄', 'Hospital General', 'オスピタル・ヘネラル', '总医院', '總醫院', 'Оспиталь-Хенераль', 'ओस्पिताल हेनेराल', 'ออสปีตัลเฆเนรัล', 'Hospital General'),
  morelos: st('모렐로스', 'Morelos', 'モレロス', '莫雷洛斯', '莫雷洛斯', 'Морелос', 'मोरेलोस', 'โมเรโลส', 'Morelos'),
  garibaldi: full(
    st('가리발디', 'Garibaldi', 'ガリバルディ', '加里波第', '加里波第', 'Гарибальди', 'गारीबाल्दी', 'การีบัลดี', 'Garibaldi'),
    '가리발디/라구니야', 'Garibaldi/Lagunilla', 'ガリバルディ/ラグニージャ', '加里波第/拉古尼亚', '加里波第/拉古尼亞', 'Гарибальди/Лагунилья', 'गारीबाल्दी/लागुनिया', 'การีบัลดี/ลากูนิยา', 'Garibaldi/Lagunilla'
  ),
  tepito: st('테피토', 'Tepito', 'テピート', '特皮托', '特皮托', 'Тепито', 'तेपीतो', 'เตปีโต', 'Tepito'),

  // 36 Omitted Dots — ring
  constituyentes: st('콘스티투옌테스', 'Constituyentes', 'コンスティトゥジェンテス', '制宪者', '制憲者', 'Конституйентес', 'कॉन्स्टिट्यूयेंटेस', 'กอนสติตูเยนเตส', 'Constituyentes'),
  camarones: st('카마로네스', 'Camarones', 'カマロネス', '卡马罗内斯', '卡馬羅內斯', 'Камаронес', 'कामारोनेस', 'กามาโรเนส', 'Camarones'),
  tezozomoc: st('테소소목', 'Tezozómoc', 'テソソモク', '特索索莫克', '特索索莫克', 'Тесосомок', 'तेसोसोमोक', 'เตโซโซมอก', 'Tezozómoc'),
  norte_45: st('노르테 45', 'Norte 45', 'ノルテ45', '北45街', '北45街', 'Норте-45', 'नॉर्ते 45', 'นอร์เต 45', 'Norte 45'),
  valle_gomez: st('바예 고메스', 'Valle Gómez', 'バジェ・ゴメス', '巴列戈麦斯', '巴列戈麥斯', 'Валье-Гомес', 'बाये गोमेस', 'บาเยโกเมซ', 'Valle Gómez'),
  aragon: st('아라곤', 'Aragón', 'アラゴン', '阿拉贡', '阿拉貢', 'Арагон', 'आरागोन', 'อารากอน', 'Aragón'),
  hangares: st('앙가레스', 'Hangares', 'アンガレス', '机库', '機庫', 'Ангарес', 'आंगारेस', 'อังกาเรส', 'Hangares'),
  puebla: st('푸에블라', 'Puebla', 'プエブラ', '普埃布拉', '普埃布拉', 'Пуэбла', 'पुएब्ला', 'ปวยบลา', 'Puebla'),
  velodromo: st('벨로드로모', 'Velódromo', 'ベロドロモ', '自行车馆', '自行車館', 'Велодромо', 'वेलोड्रोमो', 'เบโลโดรโม', 'Velódromo'),
  lazaro_cardenas: st('라사로 카르데나스', 'Lázaro Cárdenas', 'ラサロ・カルデナス', '拉萨罗·卡德纳斯', '拉薩羅·卡德納斯', 'Ласаро-Карденас', 'लासारो कार्देनास', 'ลาซาโรการ์เดนัส', 'Lázaro Cárdenas'),
  patriotismo: st('파트리오티스모', 'Patriotismo', 'パトリオティスモ', '帕特里奥蒂斯莫', '帕特里奧蒂斯莫', 'Патриотисмо', 'पात्रियोतिस्मो', 'ปาตรีโอติสโม', 'Patriotismo'),
  // Dots — Line 1
  juanacatlan: st('후아나카틀란', 'Juanacatlán', 'フアナカトラン', '胡安纳卡特兰', '胡安納卡特蘭', 'Хуанакатлан', 'हुआनाकातलान', 'ฆัวนากัตลัน', 'Juanacatlán'),
  sevilla: st('세비야', 'Sevilla', 'セビージャ', '塞维利亚', '塞維利亞', 'Севилья', 'सेविया', 'เซบิยา', 'Sevilla'),
  cuauhtemoc: st('쿠아우테목', 'Cuauhtémoc', 'クアウテモク', '夸乌特莫克', '夸烏特莫克', 'Куаутемок', 'कुआउतेमोक', 'กวาอูเตมอก', 'Cuauhtémoc'),
  isabel_la_catolica: st('이사벨 라 카톨리카', 'Isabel la Católica', 'イサベル・ラ・カトリカ', '天主教徒伊莎贝拉', '天主教徒伊莎貝拉', 'Исабель-ла-Католика', 'इसाबेल ला कातोलिका', 'อิซาเบลลากาโตลิกา', 'Isabel la Católica'),
  merced: st('메르세드', 'Merced', 'メルセド', '梅塞德', '梅塞德', 'Мерсед', 'मेर्सेद', 'เมร์เซด', 'Merced'),
  moctezuma: st('목테수마', 'Moctezuma', 'モクテスマ', '蒙特祖马', '蒙特祖馬', 'Моктесума', 'मोक्तेसुमा', 'มอกเตซูมา', 'Moctezuma'),
  balbuena: st('발부에나', 'Balbuena', 'バルブエナ', '巴尔布埃纳', '巴爾布埃納', 'Бальбуэна', 'बालबुएना', 'บัลบูเอนา', 'Balbuena'),
  blvd_puerto_aereo: st('불레바르 푸에르토 아에레오', 'Boulevard Puerto Aéreo', 'ブレバル・プエルト・アエレオ', '机场大道', '機場大道', 'Бульвар-Пуэрто-Аэрео', 'बुलेवार पुएर्तो आएरेओ', 'บูเลบาร์ปูเอร์โตอาเอเรโอ', 'Boulevard Puerto Aéreo'),
  zaragoza: st('사라고사', 'Zaragoza', 'サラゴサ', '萨拉戈萨', '薩拉戈薩', 'Сарагоса', 'सारागोसा', 'ซาราโกซา', 'Zaragoza'),
  // Dots — Line 2
  cuitlahuac: st('쿠이틀라우악', 'Cuitláhuac', 'クイトラワク', '奎特拉瓦克', '奎特拉瓦克', 'Куитлауак', 'कुइतलाहुआक', 'กวิตลาวัก', 'Cuitláhuac'),
  popotla: st('포포틀라', 'Popotla', 'ポポトラ', '波波特拉', '波波特拉', 'Попотла', 'पोपोतला', 'โปโปตลา', 'Popotla'),
  colegio_militar: st('콜레히오 밀리타르', 'Colegio Militar', 'コレヒオ・ミリタル', '军校', '軍校', 'Колехио-Милитар', 'कोलेहियो मिलितार', 'โกเลฆิโอมิลิตาร์', 'Colegio Militar'),
  san_cosme: st('산 코스메', 'San Cosme', 'サン・コスメ', '圣科斯梅', '聖科斯梅', 'Сан-Косме', 'सान कोस्मे', 'ซานกอสเม', 'San Cosme'),
  allende: st('아옌데', 'Allende', 'アジェンデ', '阿连德', '阿連德', 'Альенде', 'आयेंदे', 'อาเยนเด', 'Allende'),
  san_antonio_abad: st('산 안토니오 아바드', 'San Antonio Abad', 'サン・アントニオ・アバド', '圣安东尼奥阿巴德', '聖安東尼奧阿巴德', 'Сан-Антонио-Абад', 'सान आंतोनियो आबाद', 'ซานอันโตนิโออาบัด', 'San Antonio Abad'),
  // Dots — Line 3
  juarez: st('후아레스', 'Juárez', 'フアレス', '华雷斯', '華雷斯', 'Хуарес', 'हुआरेस', 'ฆัวเรซ', 'Juárez'),
  ninos_heroes: st('니뇨스 에로에스', 'Niños Héroes', 'ニーニョス・エロエス', '少年英雄', '少年英雄', 'Ниньос-Эроэс', 'निन्योस एरोएस', 'นิโญสเอโรเอส', 'Niños Héroes'),
  // Dots — Line 4
  canal_del_norte: st('카날 델 노르테', 'Canal del Norte', 'カナル・デル・ノルテ', '北运河', '北運河', 'Канал-дель-Норте', 'कानाल देल नॉर्ते', 'กานัลเดลนอร์เต', 'Canal del Norte'),
  fray_servando: st('프라이 세르반도', 'Fray Servando', 'フライ・セルバンド', '弗赖·塞万多', '弗賴·塞萬多', 'Фрай-Сервандо', 'फ़्राय सेर्वांदो', 'ฟรายเซร์บันโด', 'Fray Servando'),
  // Dots — Line 8
  san_juan_de_letran: st('산 후안 데 레트란', 'San Juan de Letrán', 'サン・フアン・デ・レトラン', '圣胡安德莱特兰', '聖胡安德萊特蘭', 'Сан-Хуан-де-Летран', 'सान हुआन दे लेत्रान', 'ซานฆวนเดเลตรัน', 'San Juan de Letrán'),
  doctores: st('독토레스', 'Doctores', 'ドクトレス', '多克托雷斯', '多克托雷斯', 'Докторес', 'दोक्तोरेस', 'ดอกโตเรส', 'Doctores'),
  obrera: st('오브레라', 'Obrera', 'オブレラ', '奥布雷拉', '奧布雷拉', 'Обрера', 'ओब्रेरा', 'โอเบรรา', 'Obrera'),
  // Dots — Line B
  lagunilla: st('라구니야', 'Lagunilla', 'ラグニージャ', '拉古尼亚', '拉古尼亞', 'Лагунилья', 'लागुनिया', 'ลากูนิยา', 'Lagunilla'),
  ricardo_flores_magon: st('리카르도 플로레스 마곤', 'Ricardo Flores Magón', 'リカルド・フローレス・マゴン', '里卡多·弗洛雷斯·马贡', '里卡多·弗洛雷斯·馬貢', 'Рикардо-Флорес-Магон', 'रिकार्दो फ़्लोरेस मागोन', 'ริการ์โดฟลอเรสมากอน', 'Ricardo Flores Magón'),
  romero_rubio: st('로메로 루비오', 'Romero Rubio', 'ロメロ・ルビオ', '罗梅罗·鲁比奥', '羅梅羅·魯比奧', 'Ромеро-Рубио', 'रोमेरो रूबियो', 'โรเมโรรูบิโอ', 'Romero Rubio'),
};

/** One string per card locale: en, ja, zh-CN, zh-TW, ru, de, hi, es, th, fr */
type PerLocale = [string, string, string, string, string, string, string, string, string, string];

/** Card amount (core units, 1 unit = MX$1M) as each locale's currency formatter writes it */
const money = (units: number): PerLocale => {
  const jaZh = (oku: string, man: string, peso: string) =>
    units >= 100
      ? `${units / 100}${oku}${peso}`
      : `${units * 100}${man}${peso}`;
  const ja = units >= 100 && units % 100
    ? `${Math.floor(units / 100)}億${(units % 100) * 100}万ペソ`
    : jaZh('億', '万', 'ペソ');
  return [
    `MX$${units}M`,
    ja,
    jaZh('亿', '万', '比索'),
    jaZh('億', '萬', '比索'),
    `${units} млн MX$`,
    `${units} Mio. MX$`,
    `MX$${units / 10} करोड़`,
    `${units} M MX$`,
    `MX$${units} ล้าน`,
    `${units}\u00a0M\u00a0MX$`,
  ];
};

const T = {
  settle: (): PerLocale => [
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
  ],
  goto: (n: PerLocale): PerLocale => [
    `Advance to ${n[0]}. Pay rent if operated by another player.`,
    `${n[1]}へ移動する。運営社がいれば使用料を支払う。`,
    `前往${n[2]}站。如有运营方须支付使用费。`,
    `前往${n[3]}站。如有營運方須支付使用費。`,
    `Перейдите на ${n[4]}. Если есть оператор, заплатите сбор.`,
    `Rücke nach ${n[5]} vor. Zahle Gebühr, falls vergeben.`,
    `${n[6]} पर जाएँ। यदि किसी का है तो किराया दें।`,
    `Avanza hasta ${n[7]}. Si tiene operador, paga la tarifa.`,
    `ไปที่สถานี${n[8]} หากมีผู้เดินรถ ให้จ่ายค่าใช้สถานี`,
    `Avancez jusqu'à ${n[9]}. S'il y a un exploitant, payez la redevance.`,
  ],
  hub: (): PerLocale => [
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
  ],
  landmark: (): PerLocale => [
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
  ],
  free: (): PerLocale => [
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
  ],
  back3: (): PerLocale => [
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
  ],
  jail: (): PerLocale => [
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
  ],
  collect: (units: number): PerLocale => {
    const m = money(units);
    return [`Collect ${m[0]}.`, `${m[1]}を受け取る。`, `获得${m[2]}。`, `獲得${m[3]}。`, `Получите ${m[4]}.`, `Erhalte ${m[5]}.`, `${m[6]} प्राप्त करें।`, `Cobra ${m[7]}.`, `รับ ${m[8]}`, `Recevez ${m[9]}.`];
  },
  pay: (units: number): PerLocale => {
    const m = money(units);
    return [`Pay ${m[0]}.`, `${m[1]}を支払う。`, `支付${m[2]}。`, `支付${m[3]}。`, `Заплатите ${m[4]}.`, `Zahle ${m[5]}.`, `${m[6]} दें।`, `Paga ${m[7]}.`, `จ่าย ${m[8]}`, `Payez ${m[9]}.`];
  },
  payEach: (units: number): PerLocale => {
    const m = money(units);
    return [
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
    ];
  },
  collectEach: (units: number): PerLocale => {
    const m = money(units);
    return [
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
    ];
  },
  repairs: (level: number, complex: number): PerLocale => {
    const a = money(level);
    const b = money(complex);
    return [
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
    ];
  },
};

/** Station names as card destinations, in the order en, ja, zh-CN, zh-TW, ru, de, hi, es, th, fr */
const ZOCALO: PerLocale = ['Zócalo', 'ソカロ', '宪法广场', '憲法廣場', 'Сокало', 'Zócalo', 'सोकालो', 'Zócalo', 'โซกาโล', 'Zócalo'];
const CHAPULTEPEC: PerLocale = ['Chapultepec', 'チャプルテペック', '查普尔特佩克', '查普爾特佩克', 'Чапультепек', 'Chapultepec', 'चापुल्तेपेक', 'Chapultepec', 'ชาปุลเตเปก', 'Chapultepec'];
const TERMINAL_AEREA: PerLocale = ['Terminal Aérea', '空港ターミナル', '机场航站楼', '機場航廈', 'Аэровокзал', 'Terminal Aérea', 'हवाई टर्मिनल', 'Terminal Aérea', 'อาคารผู้โดยสารสนามบิน', 'Terminal Aérea'];
const GARIBALDI: PerLocale = ['Garibaldi', 'ガリバルディ', '加里波第', '加里波第', 'Гарибальди', 'Garibaldi', 'गारीबाल्दी', 'Garibaldi', 'การีบัลดี', 'Garibaldi'];

/** `titles` and `texts` in the order en, ja, zh-CN, zh-TW, ru, de, hi, es, th, fr */
const card = (titles: PerLocale, texts: PerLocale): LocalizedText<{ title: string; text: string }> => {
  const locs: LocaleCode[] = ['en', 'ja', 'zh-CN', 'zh-TW', 'ru', 'de', 'hi', 'es', 'th', 'fr'];
  const out: LocalizedText<{ title: string; text: string }> = {};
  locs.forEach((loc, i) => {
    out[loc] = { title: titles[i], text: texts[i] };
  });
  return out;
};

export const MEXICOCITY_CARD_I18N: Record<string, LocalizedText<{ title: string; text: string }>> = {
  'mx-news-1': card(
    [
      'World Cup Opening Night Extended Service',
      'ワールドカップ開幕戦の深夜延長運転',
      '世界杯揭幕战深夜延长运营',
      '世界盃開幕戰深夜延長營運',
      'Продлённая работа в ночь открытия чемпионата мира',
      'Verlängerter Nachtbetrieb zum WM-Eröffnungsspiel',
      'विश्व कप उद्घाटन मैच पर देर रात तक सेवा',
      'Servicio nocturno ampliado por la inauguración del Mundial',
      'ขยายเวลาเดินรถคืนพิธีเปิดฟุตบอลโลก',
      "Service de nuit prolongé pour l'ouverture de la Coupe du monde",
    ],
    T.settle()
  ),
  'mx-news-2': card(
    [
      'El Grito on Independence Eve',
      '独立記念日前夜のエル・グリート',
      '独立日前夜“呐喊”庆典',
      '獨立日前夜「吶喊」慶典',
      'Эль-Грито накануне Дня независимости',
      'El Grito am Vorabend des Unabhängigkeitstags',
      'स्वतंत्रता दिवस की पूर्व संध्या पर एल ग्रीतो',
      'El Grito en la víspera de la Independencia',
      'เอลกรีโตคืนก่อนวันประกาศอิสรภาพ',
      "El Grito à la veille de l'Indépendance",
    ],
    T.goto(ZOCALO)
  ),
  'mx-news-3': card(
    [
      'Chapultepec Castle Night Opening',
      'チャプルテペック城の夜間開館',
      '查普尔特佩克城堡夜间开放',
      '查普爾特佩克城堡夜間開放',
      'Ночное открытие замка Чапультепек',
      'Nachtöffnung im Schloss Chapultepec',
      'चापुल्तेपेक महल रात्रि दर्शन',
      'Apertura nocturna del Castillo de Chapultepec',
      'เปิดปราสาทชาปุลเตเปกยามค่ำคืน',
      'Ouverture nocturne du château de Chapultepec',
    ],
    T.goto(CHAPULTEPEC)
  ),
  'mx-news-4': card(
    [
      'Rainy-Season Downpour Floods the Tracks',
      '雨季の豪雨で線路冠水',
      '雨季暴雨致轨道淹水',
      '雨季暴雨致軌道淹水',
      'Ливень сезона дождей затопил пути',
      'Wolkenbruch in der Regenzeit setzt Gleise unter Wasser',
      'बरसात की मूसलाधार बारिश से ट्रैक जलमग्न',
      'Tormenta de temporada de lluvias inunda las vías',
      'พายุฝนฤดูฝนทำให้รางน้ำท่วม',
      'Une averse de saison des pluies inonde les voies',
    ],
    T.hub()
  ),
  'mx-news-5': card(
    [
      'National Earthquake Drill',
      '全国地震避難訓練',
      '全国地震疏散演练',
      '全國地震疏散演練',
      'Всенародные учения на случай землетрясения',
      'Landesweite Erdbebenübung',
      'राष्ट्रीय भूकंप अभ्यास',
      'Simulacro Nacional de sismo',
      'ซ้อมรับมือแผ่นดินไหวระดับชาติ',
      'Exercice national de simulation de séisme',
    ],
    T.hub()
  ),
  'mx-news-6': card(
    [
      'Day of the Dead Parade',
      '死者の日パレード',
      '亡灵节大游行',
      '亡靈節大遊行',
      'Парад Дня мёртвых',
      'Parade zum Tag der Toten',
      'मृतकों के दिन की परेड',
      'Desfile de Día de Muertos',
      'ขบวนพาเหรดวันแห่งความตาย',
      'Défilé du Jour des morts',
    ],
    T.landmark()
  ),
  'mx-news-7': card(
    [
      'Lucha Libre Ad Deal',
      'ルチャ・リブレ広告契約',
      '墨西哥自由式摔角广告签约',
      '墨西哥自由式摔角廣告簽約',
      'Рекламный контракт с лучей либре',
      'Werbevertrag mit der Lucha Libre',
      'लूचा लिब्रे विज्ञापन अनुबंध',
      'Contrato publicitario con la lucha libre',
      'สัญญาโฆษณามวยปล้ำลูชาลิเบร',
      'Contrat publicitaire avec la lucha libre',
    ],
    T.collect(50)
  ),
  'mx-news-8': card(
    [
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
    ],
    T.free()
  ),
  'mx-news-9': card(
    [
      'Reforma March Diversion',
      'レフォルマ大通りのデモ行進で迂回',
      '改革大道游行绕行',
      '改革大道遊行繞行',
      'Объезд из-за шествия на Реформе',
      'Umleitung wegen Demonstration auf der Reforma',
      'रेफ़ॉर्मा मार्च के कारण मार्ग परिवर्तन',
      'Desvío por marcha en Reforma',
      'เบี่ยงเส้นทางเพราะการเดินขบวนบนถนนเรฟอร์มา',
      'Déviation pour une marche sur Reforma',
    ],
    T.back3()
  ),
  'mx-news-10': card(
    [
      'Power Failure Halts Service',
      '電力供給障害で運転見合わせ',
      '供电故障暂停运营',
      '供電故障暫停營運',
      'Сбой электропитания остановил движение',
      'Stromausfall legt Betrieb lahm',
      'बिजली आपूर्ति ख़राबी से सेवा ठप',
      'Falla eléctrica detiene el servicio',
      'ไฟฟ้าขัดข้องจนต้องหยุดเดินรถ',
      'Panne de courant, trafic interrompu',
    ],
    T.jail()
  ),
  'mx-news-11': card(
    [
      'Ground Subsidence Repairs',
      '地盤沈下の補修工事',
      '地面沉降修复工程',
      '地面沉降修復工程',
      'Ремонт после проседания грунта',
      'Sanierung nach Bodenabsenkung',
      'भूमि धँसाव मरम्मत कार्य',
      'Obras por hundimiento del suelo',
      'ซ่อมแซมจากปัญหาดินทรุดตัว',
      "Réparations dues à l'affaissement du sol",
    ],
    T.repairs(25, 100)
  ),
  'mx-news-12': card(
    [
      'New Routes Open at the Airport',
      '空港に新路線就航',
      '机场新航线开通',
      '機場新航線開航',
      'Новые рейсы в аэропорту',
      'Neue Flugrouten am Flughafen',
      'हवाई अड्डे पर नए मार्ग शुरू',
      'Nuevas rutas en el aeropuerto',
      'เปิดเส้นทางบินใหม่ที่สนามบิน',
      "Nouvelles liaisons à l'aéroport",
    ],
    T.goto(TERMINAL_AEREA)
  ),
  'mx-news-13': card(
    [
      'Mariachi Festival at Plaza Garibaldi',
      'ガリバルディ広場のマリアッチ祭',
      '加里波第广场马里亚奇音乐节',
      '加里波第廣場馬里亞奇音樂節',
      'Фестиваль мариачи на площади Гарибальди',
      'Mariachi-Festival auf der Plaza Garibaldi',
      'प्लासा गारीबाल्दी में मारियाची उत्सव',
      'Festival de mariachi en la Plaza Garibaldi',
      'เทศกาลมาเรียชีที่ลานการีบัลดี',
      'Festival de mariachis sur la place Garibaldi',
    ],
    T.goto(GARIBALDI)
  ),
  'mx-news-14': card(
    [
      'Seismic Retrofit Grant',
      '耐震補強補助金',
      '抗震加固补贴',
      '抗震加固補貼',
      'Грант на сейсмоусиление',
      'Förderung für Erdbebenertüchtigung',
      'भूकंपरोधी सुदृढ़ीकरण अनुदान',
      'Subsidio de reforzamiento sísmico',
      'เงินอุดหนุนเสริมความแข็งแรงรับแผ่นดินไหว',
      'Subvention pour le renforcement parasismique',
    ],
    T.collect(150)
  ),
  'mx-news-15': card(
    [
      'Elected Valley of Mexico Transit Council Chair',
      'メキシコ盆地交通協議会議長に選出',
      '当选墨西哥谷交通协会主席',
      '當選墨西哥谷交通協會主席',
      'Избран главой транспортного совета долины Мехико',
      'Vorsitz im Verkehrsrat des Valle de México',
      'मेक्सिको घाटी परिवहन परिषद अध्यक्ष निर्वाचित',
      'Elegido presidente del consejo de transporte del Valle de México',
      'ได้รับเลือกเป็นประธานสภาการขนส่งหุบเขาเม็กซิโก',
      'Élu président du conseil des transports de la vallée de Mexico',
    ],
    T.payEach(50)
  ),
  'mx-news-16': card(
    [
      'Boarding Rules Fine',
      '乗車マナー違反の過料',
      '乘车秩序违规罚款',
      '乘車秩序違規罰款',
      'Штраф за нарушение правил посадки',
      'Bußgeld wegen Verstoßes gegen die Fahrgastordnung',
      'सवारी नियम उल्लंघन जुर्माना',
      'Multa por faltas al reglamento de usuarios',
      'ค่าปรับฝ่าฝืนระเบียบการโดยสาร',
      "Amende pour infraction aux règles d'embarquement",
    ],
    T.pay(15)
  ),
  'mx-notice-1': card(
    [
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
    ],
    T.settle()
  ),
  'mx-notice-2': card(
    [
      'Transit Card Fare Refund',
      '交通カード運賃払い戻し',
      '交通卡票款退还',
      '交通卡票款退還',
      'Возврат платы по транспортной карте',
      'Fahrgelderstattung auf der Verkehrskarte',
      'ट्रांज़िट कार्ड किराया वापसी',
      'Reembolso de tarifa en la tarjeta',
      'เงินคืนค่าโดยสารในบัตรเดินทาง',
      'Remboursement sur la carte de transport',
    ],
    T.collect(200)
  ),
  'mx-notice-3': card(
    [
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
    ],
    T.pay(50)
  ),
  'mx-notice-4': card(
    [
      'Station Retail Leases Sold',
      '駅構内テナント権の売却',
      '车站商铺租赁权出售',
      '車站商鋪租賃權出售',
      'Продажа права аренды торговых площадей',
      'Verkauf von Ladenmietrechten im Bahnhof',
      'स्टेशन दुकान पट्टा अधिकार बिक्री',
      'Venta de concesiones comerciales en estaciones',
      'ขายสิทธิการเช่าพื้นที่ค้าปลีกในสถานี',
      'Vente de baux commerciaux en station',
    ],
    T.collect(50)
  ),
  'mx-notice-5': card(
    [
      'Accident-Free Safety Award',
      '無事故安全表彰',
      '无事故安全表彰',
      '無事故安全表揚',
      'Награда за безаварийную работу',
      'Auszeichnung für unfallfreien Betrieb',
      'दुर्घटना-मुक्त सुरक्षा सम्मान',
      'Premio a la seguridad sin accidentes',
      'รางวัลความปลอดภัยไร้อุบัติเหตุ',
      'Prix de sécurité zéro accident',
    ],
    T.free()
  ),
  'mx-notice-6': card(
    [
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
    ],
    T.jail()
  ),
  'mx-notice-7': card(
    [
      'World Cup Tourism Revenue Share',
      'ワールドカップ観光収益の配分',
      '世界杯旅游收益分配',
      '世界盃旅遊收益分配',
      'Доля доходов от туристов чемпионата мира',
      'Anteil an den WM-Tourismuseinnahmen',
      'विश्व कप पर्यटन राजस्व हिस्सा',
      'Reparto de ingresos turísticos del Mundial',
      'ส่วนแบ่งรายได้การท่องเที่ยวช่วงฟุตบอลโลก',
      'Part des recettes touristiques de la Coupe du monde',
    ],
    T.collect(100)
  ),
  'mx-notice-8': card(
    [
      'Energy Savings Rebate',
      '省エネ還付金',
      '节能退款',
      '節能退款',
      'Возврат за экономию энергии',
      'Energiespar-Rückvergütung',
      'ऊर्जा बचत वापसी',
      'Reembolso por ahorro de energía',
      'เงินคืนจากการประหยัดพลังงาน',
      "Remise pour économies d'énergie",
    ],
    T.collect(20)
  ),
  'mx-notice-9': card(
    [
      'First Metro Anniversary (1969)',
      '1969年メトロ開業記念日',
      '1969年首条地铁开通纪念日',
      '1969年首條地鐵通車紀念日',
      'Годовщина первого метро (1969)',
      'Jahrestag der ersten Metro (1969)',
      'पहली मेट्रो (1969) की वर्षगाँठ',
      'Aniversario del primer metro (1969)',
      'วันครบรอบรถไฟใต้ดินสายแรก (1969)',
      'Anniversaire du premier métro (1969)',
    ],
    T.collectEach(10)
  ),
  'mx-notice-10': card(
    [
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
    ],
    T.collect(100)
  ),
  'mx-notice-11': card(
    [
      'Ehécatl Temple Conservation at Pino Suárez',
      'ピノ・スアレス駅エエカトル神殿の保存工事',
      '皮诺·苏亚雷斯站埃埃卡特尔神庙保护工程',
      '皮諾·蘇亞雷斯站埃埃卡特爾神廟保護工程',
      'Реставрация храма Эекатля на «Пино-Суарес»',
      'Erhalt des Ehécatl-Tempels in Pino Suárez',
      'पीनो सुआरेस में एएकात्ल मंदिर संरक्षण',
      'Conservación del templo de Ehécatl en Pino Suárez',
      'อนุรักษ์วิหารเอเอกัตล์ที่สถานีปีโนซัวเรซ',
      "Conservation du temple d'Ehécatl à Pino Suárez",
    ],
    T.pay(100)
  ),
  'mx-notice-12': card(
    [
      'Train Operator Training',
      '運転士養成研修',
      '司机培训',
      '司機培訓',
      'Подготовка машинистов',
      'Ausbildung von Triebfahrzeugführern',
      'ट्रेन चालक प्रशिक्षण',
      'Formación de conductores',
      'ฝึกอบรมพนักงานขับรถไฟ',
      'Formation des conducteurs',
    ],
    T.pay(50)
  ),
  'mx-notice-13': card(
    [
      'Night Service Consulting Fee',
      '深夜運行コンサルティング料',
      '夜间运营咨询费',
      '夜間營運諮詢費',
      'Гонорар за консультации по ночному движению',
      'Beraterhonorar für den Nachtverkehr',
      'रात्रि सेवा परामर्श शुल्क',
      'Honorarios de asesoría del servicio nocturno',
      'ค่าที่ปรึกษาการเดินรถช่วงกลางคืน',
      'Honoraires de conseil sur le service de nuit',
    ],
    T.collect(25)
  ),
  'mx-notice-14': card(
    [
      'Rubber-Tyred Train Overhaul Order',
      'ゴムタイヤ車両の整備命令',
      '胶轮列车检修令',
      '膠輪列車檢修令',
      'Предписание о ремонте поездов на пневмоходу',
      'Wartungsanordnung für Gummireifenzüge',
      'रबर-टायर ट्रेन ओवरहॉल आदेश',
      'Orden de mantenimiento de trenes de rodadura neumática',
      'คำสั่งซ่อมบำรุงรถไฟล้อยาง',
      'Révision obligatoire des rames sur pneus',
    ],
    T.repairs(40, 115)
  ),
  'mx-notice-15': card(
    [
      'Station Pictogram Design Award, 2nd Place',
      '駅ピクトグラムデザイン評価2位',
      '车站图标设计评选第二名',
      '車站圖示設計評選第二名',
      'Второе место за дизайн пиктограмм станций',
      'Platz 2 beim Piktogramm-Designpreis',
      'स्टेशन पिक्टोग्राम डिज़ाइन में दूसरा स्थान',
      'Segundo lugar en diseño de pictogramas',
      'รองชนะเลิศรางวัลออกแบบภาพสัญลักษณ์สถานี',
      'Prix de design des pictogrammes, 2e place',
    ],
    T.collect(10)
  ),
  'mx-notice-16': card(
    [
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
    ],
    T.collect(100)
  ),
};

// ---- Arabic (ar) ----------------------------------------------------------------------------
const AR_STATIONS: Record<string, string | readonly [string, string]> = {
  tacubaya: 'تاكوبايا',
  auditorio: 'أوديتوريو',
  polanco: 'بولانكو',
  san_joaquin: 'سان خواكين',
  tacuba: 'تاكوبا',
  refineria: 'ريفينيريا',
  aquiles_serdan: 'أكيليس سيردان',
  el_rosario: 'إل روساريو',
  uam_azcapotzalco: 'UAM-أزكابوتزالكو',
  ferreria: ['فيريريا', 'فيريريا/أرينا سيوداد دي ميخيكو'],
  vallejo: 'باييخو',
  instituto_petroleo: ['معهد البترول', 'إنستيتوتو ديل بيتروليو'],
  autobuses_norte: ['محطة حافلات الشمال', 'أوتوبوسيس ديل نورتي'],
  la_raza: 'لا راسا',
  misterios: 'ميستيريوس',
  consulado: 'كونسولادو',
  eduardo_molina: 'إدواردو مولينا',
  oceania: 'أوسيانيا',
  terminal_aerea: ['مبنى المطار', 'تيرمينال آيريا (مبنى الركاب 1 في المطار)'],
  pantitlan: 'بانتيتلان',
  ciudad_deportiva: 'سيوداد ديبورتيفا',
  mixiuhca: 'ميشيوكا',
  jamaica: 'خامايكا',
  chabacano: 'تشاباكانو',
  centro_medico: 'سنترو ميديكو',
  chilpancingo: 'تشيلبانسينغو',
  chapultepec: 'تشابولتيبيك',
  insurgentes: 'إنسورخينتيس',
  balderas: 'بالديراس',
  salto_del_agua: 'سالتو ديل أغوا',
  pino_suarez: 'بينو سواريس',
  candelaria: 'كانديلاريا',
  san_lazaro: ['سان لاسارو', 'سان لاسارو · محطة حافلات TAPO'],
  gomez_farias: 'غوميس فارياس',
  normal: 'نورمال',
  revolucion: 'ريفولوسيون',
  hidalgo: 'إيدالغو',
  bellas_artes: 'بيياس أرتيس',
  zocalo: ['سوكالو', 'سوكالو/تينوتشتيتلان'],
  tlatelolco: 'تلاتيلولكو',
  guerrero: 'غيريرو',
  hospital_general: 'أوسبيتال خينيرال',
  morelos: 'موريلوس',
  garibaldi: ['غاريبالدي', 'غاريبالدي/لاغونيا'],
  tepito: 'تيبيتو',
  constituyentes: 'كونستيتويينتيس',
  camarones: 'كامارونيس',
  tezozomoc: 'تيسوسوموك',
  norte_45: 'نورتي 45',
  valle_gomez: 'باييه غوميس',
  aragon: 'أراغون',
  hangares: 'أنغاريس',
  puebla: 'بويبلا',
  velodromo: 'بيلودرومو',
  lazaro_cardenas: 'لاسارو كارديناس',
  patriotismo: 'باتريوتيسمو',
  juanacatlan: 'خواناكاتلان',
  sevilla: 'سيبيا',
  cuauhtemoc: 'كواوتيموك',
  isabel_la_catolica: 'إيسابيل لا كاتوليكا',
  merced: 'ميرسيد',
  moctezuma: 'موكتيسوما',
  balbuena: 'بالبوينا',
  blvd_puerto_aereo: 'بوليفار بويرتو آيريو',
  zaragoza: 'ساراغوسا',
  cuitlahuac: 'كويتلاواك',
  popotla: 'بوبوتلا',
  colegio_militar: 'كوليخيو ميليتار',
  san_cosme: 'سان كوسمي',
  allende: 'أيندي',
  san_antonio_abad: 'سان أنطونيو أباد',
  juarez: 'خواريس',
  ninos_heroes: 'نينيوس إيرويس',
  canal_del_norte: 'كانال ديل نورتي',
  fray_servando: 'فراي سيرفاندو',
  san_juan_de_letran: 'سان خوان دي ليتران',
  doctores: 'دوكتوريس',
  obrera: 'أوبريرا',
  lagunilla: 'لاغونيا',
  ricardo_flores_magon: 'ريكاردو فلوريس ماغون',
  romero_rubio: 'روميرو روبيو',
};
const AR_CARDS: Record<string, readonly [string, string]> = {
  'mx-news-1': ['تمديد التشغيل ليلة افتتاح كأس العالم', 'احصل فورًا على تسوية أجرة إضافية واحدة'],
  'mx-news-2': ['صيحة الاستقلال (إل غريتو) عشية العيد', 'انتقل إلى محطة سوكالو. إن كان لها مشغّل فادفع رسوم الاستخدام'],
  'mx-news-3': ['افتتاح ليلي لقلعة تشابولتيبيك', 'انتقل إلى محطة تشابولتيبيك. إن كان لها مشغّل فادفع رسوم الاستخدام'],
  'mx-news-4': ['أمطار الموسم المطير تُغرق القضبان', 'انتقل إلى أقرب محطة تبادل. إن كان لها مشغّل فادفع ضعف رسوم الاستخدام'],
  'mx-news-5': ['تمرين وطني على الإخلاء من الزلازل', 'انتقل إلى أقرب محطة تبادل. إن كان لها مشغّل فادفع ضعف رسوم الاستخدام'],
  'mx-news-6': ['موكب يوم الموتى', 'انتقل إلى أقرب معلم. إن كان له مشغّل فادفع مجموع النرد × 10'],
  'mx-news-7': ['عقد إعلاني مع المصارعة الحرة (لوتشا ليبري)', 'احصل على 50 مليون MX$'],
  'mx-news-8': ['جائزة حملة السلامة على الأرصفة', 'تصريح الاستئناف. احتفظ به لاستخدامه عند إيقاف الخدمة'],
  'mx-news-9': ['تحويل المسار بسبب مسيرة في ريفورما', 'ارجع 3 محطات في الطريق الذي جئت منه'],
  'mx-news-10': ['انقطاع الكهرباء يوقف الخدمة', 'إيقاف الخدمة'],
  'mx-news-11': ['إصلاحات هبوط التربة', 'ادفع 25 مليون MX$ عن كل مستوى تطوير و 100 مليون MX$ عن كل مجمّع'],
  'mx-news-12': ['افتتاح خطوط جديدة في المطار', 'انتقل إلى محطة مبنى المطار. إن كان لها مشغّل فادفع رسوم الاستخدام'],
  'mx-news-13': ['مهرجان المارياتشي في ساحة غاريبالدي', 'انتقل إلى محطة غاريبالدي. إن كان لها مشغّل فادفع رسوم الاستخدام'],
  'mx-news-14': ['منحة التدعيم ضد الزلازل', 'احصل على 150 مليون MX$'],
  'mx-news-15': ['انتخابك رئيسًا لمجلس النقل في وادي المكسيك', 'ادفع 50 مليون MX$ لكل مشغّل آخر'],
  'mx-news-16': ['غرامة مخالفة قواعد الركوب', 'ادفع 15 مليون MX$'],
  'mx-notice-1': ['تسوية بطاقة التنقل الموحدة', 'احصل فورًا على تسوية أجرة إضافية واحدة'],
  'mx-notice-2': ['استرداد أجرة بطاقة النقل', 'احصل على 200 مليون MX$'],
  'mx-notice-3': ['فحص سلامة شامل للشبكة', 'ادفع 50 مليون MX$'],
  'mx-notice-4': ['بيع عقود إيجار المتاجر في المحطات', 'احصل على 50 مليون MX$'],
  'mx-notice-5': ['جائزة السلامة لانعدام الحوادث', 'تصريح الاستئناف. احتفظ به لاستخدامه عند إيقاف الخدمة'],
  'mx-notice-6': ['تدقيق سلامة خاص', 'إيقاف الخدمة'],
  'mx-notice-7': ['حصة من إيرادات سياحة كأس العالم', 'احصل على 100 مليون MX$'],
  'mx-notice-8': ['استرداد توفير الطاقة', 'احصل على 20 مليون MX$'],
  'mx-notice-9': ['ذكرى افتتاح أول مترو (1969)', 'احصل على 10 مليون MX$ من كل مشغّل آخر'],
  'mx-notice-10': ['استحقاق تأمين السكك الحديدية', 'احصل على 100 مليون MX$'],
  'mx-notice-11': ['صون معبد إيهيكاتل في بينو سواريس', 'ادفع 100 مليون MX$'],
  'mx-notice-12': ['تدريب سائقي القطارات', 'ادفع 50 مليون MX$'],
  'mx-notice-13': ['رسوم استشارات الخدمة الليلية', 'احصل على 25 مليون MX$'],
  'mx-notice-14': ['أمر صيانة القطارات ذات الإطارات المطاطية', 'ادفع 40 مليون MX$ عن كل مستوى تطوير و 115 مليون MX$ عن كل مجمّع'],
  'mx-notice-15': ['المركز الثاني في جائزة تصميم رموز المحطات', 'احصل على 10 مليون MX$'],
  'mx-notice-16': ['استرداد من صندوق النقل', 'احصل على 100 مليون MX$'],
};
addLocaleStationNames(MEXICOCITY_STATION_I18N, 'ar', AR_STATIONS, 'mexicocity');
addLocaleCards(MEXICOCITY_CARD_I18N, 'ar', AR_CARDS, 'mexicocity');

// ---- Portuguese (pt) ------------------------------------------------------------------------
const PT_STATIONS: Record<string, string | readonly [string, string]> = {
  tacubaya: 'Tacubaya',
  auditorio: 'Auditorio',
  polanco: 'Polanco',
  san_joaquin: 'San Joaquín',
  tacuba: 'Tacuba',
  refineria: 'Refinería',
  aquiles_serdan: 'Aquiles Serdán',
  el_rosario: 'El Rosario',
  uam_azcapotzalco: 'UAM-Azcapotzalco',
  ferreria: ['Ferrería', 'Ferrería/Arena Ciudad de México'],
  vallejo: 'Vallejo',
  instituto_petroleo: 'Instituto del Petróleo',
  autobuses_norte: 'Autobuses del Norte',
  la_raza: 'La Raza',
  misterios: 'Misterios',
  consulado: 'Consulado',
  eduardo_molina: 'Eduardo Molina',
  oceania: 'Oceanía',
  terminal_aerea: ['Terminal Aérea', 'Terminal Aérea (Terminal 1 do aeroporto)'],
  pantitlan: 'Pantitlán',
  ciudad_deportiva: 'Ciudad Deportiva',
  mixiuhca: 'Mixiuhca',
  jamaica: 'Jamaica',
  chabacano: 'Chabacano',
  centro_medico: 'Centro Médico',
  chilpancingo: 'Chilpancingo',
  chapultepec: 'Chapultepec',
  insurgentes: 'Insurgentes',
  balderas: 'Balderas',
  salto_del_agua: 'Salto del Agua',
  pino_suarez: 'Pino Suárez',
  candelaria: 'Candelaria',
  san_lazaro: ['San Lázaro', 'San Lázaro · Terminal Rodoviário TAPO'],
  gomez_farias: 'Gómez Farías',
  normal: 'Normal',
  revolucion: 'Revolución',
  hidalgo: 'Hidalgo',
  bellas_artes: 'Bellas Artes',
  zocalo: ['Zócalo', 'Zócalo/Tenochtitlan'],
  tlatelolco: 'Tlatelolco',
  guerrero: 'Guerrero',
  hospital_general: 'Hospital General',
  morelos: 'Morelos',
  garibaldi: ['Garibaldi', 'Garibaldi/Lagunilla'],
  tepito: 'Tepito',
  constituyentes: 'Constituyentes',
  camarones: 'Camarones',
  tezozomoc: 'Tezozómoc',
  norte_45: 'Norte 45',
  valle_gomez: 'Valle Gómez',
  aragon: 'Aragón',
  hangares: 'Hangares',
  puebla: 'Puebla',
  velodromo: 'Velódromo',
  lazaro_cardenas: 'Lázaro Cárdenas',
  patriotismo: 'Patriotismo',
  juanacatlan: 'Juanacatlán',
  sevilla: 'Sevilla',
  cuauhtemoc: 'Cuauhtémoc',
  isabel_la_catolica: 'Isabel la Católica',
  merced: 'Merced',
  moctezuma: 'Moctezuma',
  balbuena: 'Balbuena',
  blvd_puerto_aereo: 'Boulevard Puerto Aéreo',
  zaragoza: 'Zaragoza',
  cuitlahuac: 'Cuitláhuac',
  popotla: 'Popotla',
  colegio_militar: 'Colegio Militar',
  san_cosme: 'San Cosme',
  allende: 'Allende',
  san_antonio_abad: 'San Antonio Abad',
  juarez: 'Juárez',
  ninos_heroes: 'Niños Héroes',
  canal_del_norte: 'Canal del Norte',
  fray_servando: 'Fray Servando',
  san_juan_de_letran: 'San Juan de Letrán',
  doctores: 'Doctores',
  obrera: 'Obrera',
  lagunilla: 'Lagunilla',
  ricardo_flores_magon: 'Ricardo Flores Magón',
  romero_rubio: 'Romero Rubio',
};
const PT_CARDS: Record<string, readonly [string, string]> = {
  'mx-news-1': ['Serviço noturno estendido na abertura da Copa do Mundo', 'Receba imediatamente um repasse tarifário extra.'],
  'mx-news-2': ['El Grito na véspera da Independência', 'Avance até Zócalo. Se houver operadora, pague a taxa de uso.'],
  'mx-news-3': ['Abertura noturna do Castelo de Chapultepec', 'Avance até Chapultepec. Se houver operadora, pague a taxa de uso.'],
  'mx-news-4': ['Temporal da estação chuvosa inunda os trilhos', 'Avance até o polo de integração mais próximo. Se houver operadora, pague o dobro da taxa de uso.'],
  'mx-news-5': ['Simulado nacional de terremoto', 'Avance até o polo de integração mais próximo. Se houver operadora, pague o dobro da taxa de uso.'],
  'mx-news-6': ['Desfile do Dia dos Mortos', 'Avance até o ponto turístico mais próximo. Se houver operadora, pague a soma dos dados × 10.'],
  'mx-news-7': ['Contrato publicitário com a lucha libre', 'Receba MX$ 50 mi.'],
  'mx-news-8': ['Prêmio da campanha de segurança nas plataformas', 'Passe de retomada. Guarde-o para sair de uma suspensão de serviço.'],
  'mx-news-9': ['Desvio por passeata na Reforma', 'Volte 3 estações pelo trajeto percorrido.'],
  'mx-news-10': ['Falta de energia interrompe o serviço', 'Serviço suspenso.'],
  'mx-news-11': ['Reparos pelo afundamento do solo', 'Pague MX$ 25 mi por nível de instalação e MX$ 100 mi por complexo.'],
  'mx-news-12': ['Novas rotas no aeroporto', 'Avance até Terminal Aérea. Se houver operadora, pague a taxa de uso.'],
  'mx-news-13': ['Festival de mariachis na Praça Garibaldi', 'Avance até Garibaldi. Se houver operadora, pague a taxa de uso.'],
  'mx-news-14': ['Subsídio de reforço sísmico', 'Receba MX$ 150 mi.'],
  'mx-news-15': ['Eleito presidente do conselho de transportes do Vale do México', 'Pague MX$ 50 mi a cada outra operadora.'],
  'mx-news-16': ['Multa por infração às regras de embarque', 'Pague MX$ 15 mi.'],
  'mx-notice-1': ['Liquidação do cartão de mobilidade integrada', 'Receba imediatamente um repasse tarifário extra.'],
  'mx-notice-2': ['Reembolso de tarifa no cartão de transporte', 'Receba MX$ 200 mi.'],
  'mx-notice-3': ['Inspeção de segurança em toda a rede', 'Pague MX$ 50 mi.'],
  'mx-notice-4': ['Venda de concessões comerciais nas estações', 'Receba MX$ 50 mi.'],
  'mx-notice-5': ['Prêmio de segurança sem acidentes', 'Passe de retomada. Guarde-o para sair de uma suspensão de serviço.'],
  'mx-notice-6': ['Auditoria especial de segurança', 'Serviço suspenso.'],
  'mx-notice-7': ['Participação na receita turística da Copa do Mundo', 'Receba MX$ 100 mi.'],
  'mx-notice-8': ['Reembolso por economia de energia', 'Receba MX$ 20 mi.'],
  'mx-notice-9': ['Aniversário do primeiro metrô (1969)', 'Receba MX$ 10 mi de cada outra operadora.'],
  'mx-notice-10': ['Vencimento do seguro ferroviário', 'Receba MX$ 100 mi.'],
  'mx-notice-11': ['Conservação do templo de Ehécatl em Pino Suárez', 'Pague MX$ 100 mi.'],
  'mx-notice-12': ['Treinamento de condutores', 'Pague MX$ 50 mi.'],
  'mx-notice-13': ['Honorários de consultoria do serviço noturno', 'Receba MX$ 25 mi.'],
  'mx-notice-14': ['Ordem de revisão dos trens de pneus', 'Pague MX$ 40 mi por nível de instalação e MX$ 115 mi por complexo.'],
  'mx-notice-15': ['Segundo lugar no prêmio de design de pictogramas', 'Receba MX$ 10 mi.'],
  'mx-notice-16': ['Reembolso do fundo de transporte', 'Receba MX$ 100 mi.'],
};
addLocaleStationNames(MEXICOCITY_STATION_I18N, 'pt', PT_STATIONS, 'mexicocity');
addLocaleCards(MEXICOCITY_CARD_I18N, 'pt', PT_CARDS, 'mexicocity');
