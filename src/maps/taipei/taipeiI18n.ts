import { BgmAct, CityOperatorNames, LocalizedText } from '../../core/types';
import { addLocaleCards, addLocaleStationNames, addLocaleText } from '../localeOverlay';

export const TAIPEI_MAP_I18N: LocalizedText<{
  name: string;
  subtitle: string;
  currencyUnit?: string;
}> = {
  ko: { name: '타이베이', subtitle: 'Y·A·O·G 순환 링 + BL·R·G·BR · 44개 역', currencyUnit: '억' },
  en: { name: 'Taipei', subtitle: 'Y·A·O·G Ring + BL·R·G·BR · 44 Stations', currencyUnit: 'B' },
  ja: { name: '台北', subtitle: 'Y・A・O・G環状 + BL・R・G・BR · 44駅', currencyUnit: '億' },
  'zh-CN': { name: '台北', subtitle: 'Y·A·O·G环线 + BL·R·G·BR · 44座车站', currencyUnit: '亿' },
  'zh-TW': { name: '台北', subtitle: 'Y·A·O·G環線 + BL·R·G·BR · 44座車站', currencyUnit: '億' },
  ru: { name: 'Тайбэй', subtitle: 'Кольцо Y·A·O·G + BL·R·G·BR · 44 станции', currencyUnit: 'млрд' },
  de: { name: 'Taipeh', subtitle: 'Ring Y·A·O·G + BL·R·G·BR · 44 Stationen', currencyUnit: 'Mrd.' },
  hi: { name: 'ताइपे', subtitle: 'Y·A·O·G रिंग + BL·R·G·BR · 44 स्टेशन', currencyUnit: 'अरब' },
  es: { name: 'Taipéi', subtitle: 'Anillo Y·A·O·G + BL·R·G·BR · 44 estaciones', currencyUnit: 'MM' },
  th: { name: 'ไทเป', subtitle: 'วงแหวน Y·A·O·G + BL·R·G·BR · 44 สถานี', currencyUnit: 'พันล้าน' },
  fr: { name: 'Taipei', subtitle: 'Boucle Y·A·O·G + BL·R·G·BR · 44 stations', currencyUnit: 'Md' },
  ar: { name: 'تايبيه', subtitle: 'حلقة Y·A·O·G + BL·R·G·BR · 44 محطة', currencyUnit: 'مليار' },
  pt: { name: 'Taipé', subtitle: 'Anel Y·A·O·G + BL·R·G·BR · 44 estações', currencyUnit: 'bi' },
  it: { name: 'Taipei', subtitle: 'Anello Y·A·O·G + BL·R·G·BR · 44 stazioni', currencyUnit: 'mld' },
};

export const TAIPEI_BGM_ACT_STYLES: LocalizedText<Record<BgmAct, string>> = {
  ko: { A: '얼후 · 대만 민요', B: '야시장 시티팝', C: '타이베이 101 불꽃 피날레' },
  en: { A: 'Erhu & Taiwanese Folk', B: 'Night Market City Pop', C: 'Taipei 101 Fireworks Finale' },
  ja: { A: '二胡・台湾民謡', B: '夜市シティポップ', C: '台北101花火フィナーレ' },
  'zh-CN': { A: '二胡 · 台湾民谣', B: '夜市城市流行', C: '台北101烟火终章' },
  'zh-TW': { A: '二胡 · 台灣民謠', B: '夜市城市流行', C: '台北101煙火終章' },
  ru: { A: 'Эрху и тайваньский фольклор', B: 'Сити-поп ночного рынка', C: 'Финал с фейерверком Тайбэй 101' },
  de: { A: 'Erhu & taiwanische Volksmusik', B: 'Nachtmarkt-City-Pop', C: 'Taipei-101-Feuerwerksfinale' },
  hi: { A: 'अरहू और ताइवानी लोकधुन', B: 'नाइट मार्केट सिटी पॉप', C: 'ताइपे 101 आतिशबाज़ी फ़िनाले' },
  es: { A: 'Erhu y folclore taiwanés', B: 'City pop de mercado nocturno', C: 'Final con fuegos del Taipei 101' },
  th: { A: 'เอ้อร์หูและเพลงพื้นบ้านไต้หวัน', B: 'ซิตี้ป็อปตลาดกลางคืน', C: 'ฟินาเล่พลุไทเป 101' },
  fr: { A: 'Erhu et folklore taïwanais', B: 'City pop du marché de nuit', C: 'Final feu d’artifice du Taipei 101' },
  ar: { A: 'إرهو والفلكلور التايواني', B: 'سيتي بوب سوق الليل', C: 'خاتمة ألعاب تايبيه 101 النارية' },
  pt: { A: 'Erhu e folclore taiwanês', B: 'City pop do mercado noturno', C: 'Final com fogos do Taipei 101' },
  it: { A: 'Erhu e musica popolare taiwanese', B: 'City pop del mercato notturno', C: 'Finale con i fuochi del Taipei 101' },
};

export const TAIPEI_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = {
  ko: {
    defaultHuman: '포모사 철도',
    defaultGuest: '단수이 운수',
    aiPool: ['양밍산 레일', '지룽강 전철', '신이 익스프레스', '다다오청 트램웨이', '타이베이 분지 교통', '흑곰 철도', '푸른까치 라인', '옥산 레일', '등불 익스프레스', '비탄 운수', '차밭 언덕 철도', '환태평양 라인'],
  },
  en: {
    defaultHuman: 'Formosa Rail',
    defaultGuest: 'Tamsui Transit',
    aiPool: ['Yangmingshan Rail', 'Keelung River Line', 'Xinyi Express', 'Dadaocheng Tramway', 'Taipei Basin Transit', 'Black Bear Rail', 'Blue Magpie Lines', 'Jade Mountain Rail', 'Lantern Express', 'Bitan Transit', 'Tea Hills Rail', 'Pacific Rim Lines'],
  },
  ja: {
    defaultHuman: 'フォルモサ鉄道',
    defaultGuest: '淡水運輸',
    aiPool: ['陽明山鉄道', '基隆河電鉄', '信義急行', '大稲埕軌道', '台北盆地交通', 'ツキノワグマ鉄道', 'ヤマムスメ線', '玉山鉄道', 'ランタン急行', '碧潭交通', '茶山鉄道', '環太平洋線'],
  },
  'zh-CN': {
    defaultHuman: '福尔摩沙铁路',
    defaultGuest: '淡水交通',
    aiPool: ['阳明山轨道', '基隆河电铁', '信义快线', '大稻埕电车', '台北盆地交通', '黑熊铁道', '蓝鹊线', '玉山轨道', '花灯快线', '碧潭交通', '茶山铁道', '环太平洋线'],
  },
  'zh-TW': {
    defaultHuman: '福爾摩沙鐵路',
    defaultGuest: '淡水交通',
    aiPool: ['陽明山軌道', '基隆河電鐵', '信義快線', '大稻埕電車', '台北盆地交通', '黑熊鐵道', '藍鵲線', '玉山軌道', '花燈快線', '碧潭交通', '茶山鐵道', '環太平洋線'],
  },
  ru: {
    defaultHuman: 'Формоза Рейл',
    defaultGuest: 'Даньшуй Транзит',
    aiPool: ['Янминшань Рейл', 'Цзилун Лайн', 'Синьи Экспресс', 'Дадаочэн Трамвей', 'Тайбэйская котловина Транзит', 'Чёрный медведь Рейл', 'Голубая сорока Лайн', 'Юйшань Рейл', 'Фонарь Экспресс', 'Битань Транзит', 'Чайные холмы Рейл', 'Тихоокеанская Лайн'],
  },
  de: {
    defaultHuman: 'Formosa-Bahn',
    defaultGuest: 'Tamsui-Verkehr',
    aiPool: ['Yangmingshan-Rail', 'Keelung-Linie', 'Xinyi-Express', 'Dadaocheng-Tram', 'Taipeh-Becken-Transit', 'Schwarzbär-Bahn', 'Blauelster-Linie', 'Jadeberg-Rail', 'Laternen-Express', 'Bitan-Verkehr', 'Teehügel-Bahn', 'Pazifikrand-Linie'],
  },
  hi: {
    defaultHuman: 'फ़ॉर्मोसा रेल',
    defaultGuest: 'तामसुई ट्रांज़िट',
    aiPool: ['यांगमिंगशान रेल', 'कीलुंग रिवर लाइन', 'शिनयी एक्सप्रेस', 'दादाओचेंग ट्रामवे', 'ताइपे बेसिन ट्रांज़िट', 'काला भालू रेल', 'नीला मैगपाई लाइन्स', 'जेड माउंटेन रेल', 'लालटेन एक्सप्रेस', 'बीतान ट्रांज़िट', 'चाय पहाड़ी रेल', 'पैसिफ़िक रिम लाइन्स'],
  },
  es: {
    defaultHuman: 'Ferrocarril Formosa',
    defaultGuest: 'Tránsito Tamsui',
    aiPool: ['Yangmingshan Rail', 'Línea Keelung', 'Expreso Xinyi', 'Tranvía Dadaocheng', 'Tránsito Cuenca de Taipéi', 'Oso Negro Rail', 'Líneas Urraca Azul', 'Monte de Jade Rail', 'Expreso Farol', 'Tránsito Bitan', 'Ferrocarril Colinas de Té', 'Líneas Pacífico'],
  },
  th: {
    defaultHuman: 'ฟอร์โมซาเรล',
    defaultGuest: 'ตั้นสุ่ยทรานซิต',
    aiPool: ['หยางหมิงซานเรล', 'จีหลงริเวอร์ไลน์', 'ซินอี้เอ็กซ์เพรส', 'ต้าเต้าเฉิงแทรมเวย์', 'ไทเปเบซินทรานซิต', 'หมีดำเรล', 'บลูแม็กพายไลน์', 'ภูเขาหยกเรล', 'โคมไฟเอ็กซ์เพรส', 'ปี้ทันทรานซิต', 'เนินชาเรล', 'แปซิฟิกริมไลน์'],
  },
  fr: {
    defaultHuman: 'Rail Formose',
    defaultGuest: 'Transit Tamsui',
    aiPool: ['Yangmingshan Rail', 'Ligne Keelung', 'Xinyi Express', 'Tramway Dadaocheng', 'Transit du bassin de Taipei', 'Rail Ours noir', 'Lignes Pie bleue', 'Rail Mont de Jade', 'Lanterne Express', 'Transit Bitan', 'Rail Collines de thé', 'Lignes Pacifique'],
  },
  ar: {
    defaultHuman: 'سكك فورموزا',
    defaultGuest: 'نقل تامسوي',
    aiPool: ['سكك يانغمينغشان', 'خط نهر كيلونغ', 'شينيي إكسبرس', 'ترام داداوتشنغ', 'نقل حوض تايبيه', 'سكك الدب الأسود', 'خطوط العقعق الأزرق', 'سكك جبل اليشم', 'الفانوس إكسبرس', 'نقل بيتان', 'سكك تلال الشاي', 'خطوط المحيط الهادئ'],
  },
  pt: {
    defaultHuman: 'Ferrovia Formosa',
    defaultGuest: 'Trânsito Tamsui',
    aiPool: ['Yangmingshan Rail', 'Linha Keelung', 'Expresso Xinyi', 'Bonde Dadaocheng', 'Trânsito Bacia de Taipé', 'Urso Negro Rail', 'Linhas Pega-Azul', 'Monte de Jade Rail', 'Expresso Lanterna', 'Trânsito Bitan', 'Ferrovia Colinas de Chá', 'Linhas Pacífico'],
  },
  it: {
    defaultHuman: 'Ferrovia Formosa',
    defaultGuest: 'Tamsui Trasporti',
    aiPool: ['Yangmingshan Rail', 'Linea Keelung', 'Xinyi Express', 'Tranvia Dadaocheng', 'Trasporti Conca di Taipei', 'Orso Nero Rail', 'Linee Gazza Azzurra', 'Monte di Giada Rail', 'Lanterna Express', 'Bitan Trasporti', 'Ferrovia Colline del Tè', 'Linee del Pacifico'],
  },
};

const loc13 = (
  ko: string, en: string, ja: string, zhCN: string, zhTW: string,
  ru: string, de: string, hi: string, es: string, th: string,
  fr: string, ar: string, pt: string
): LocalizedText<string> => ({
  ko, en, ja, 'zh-CN': zhCN, 'zh-TW': zhTW, ru, de, hi, es, th, fr, ar, pt,
});

const CIRCULAR = loc13(
  '환상선', 'Circular Line', '環状線', '环状线', '環狀線', 'Кольцевая линия', 'Ringlinie', 'सर्कुलर लाइन',
  'Línea Circular', 'สายวงแหวน', 'Ligne Circulaire', 'الخط الدائري', 'Linha Circular'
);
const AIRPORT = loc13(
  '공항선', 'Airport MRT', '空港線', '机场捷运', '機場捷運', 'Линия в аэропорт', 'Flughafen-MRT', 'एयरपोर्ट एमआरटी',
  'MRT del Aeropuerto', 'รถไฟฟ้าสนามบิน', 'MRT de l’aéroport', 'مترو المطار', 'MRT do Aeroporto'
);
const ZHONGHE_XINLU = loc13(
  '중허신루선', 'Zhonghe–Xinlu Line', '中和新蘆線', '中和新芦线', '中和新蘆線', 'Линия Чжунхэ — Синьлу',
  'Linie Zhonghe–Xinlu', 'झोंगहे–शिनलू लाइन', 'Línea Zhonghe–Xinlu', 'สายจงเหอ–ซินหลู', 'Ligne Zhonghe–Xinlu',
  'خط تشونغخه–شينلو', 'Linha Zhonghe–Xinlu'
);
const SONGSHAN_XINDIAN = loc13(
  '쑹산신뎬선', 'Songshan–Xindian Line', '松山新店線', '松山新店线', '松山新店線', 'Линия Суншань — Синьдянь',
  'Linie Songshan–Xindian', 'सोंगशान–शिनदियान लाइन', 'Línea Songshan–Xindian', 'สายซงซาน–ซินเตี้ยน',
  'Ligne Songshan–Xindian', 'خط سونغشان–شينديان', 'Linha Songshan–Xindian'
);

export const TAIPEI_LINE_I18N: Record<string, LocalizedText<string>> = {
  RING: loc13(
    '타이베이 링 (Y·A·O·G)', 'Taipei Ring (Y·A·O·G)', '台北リング (Y・A・O・G)', '台北环线 (Y·A·O·G)',
    '台北環線 (Y·A·O·G)', 'Кольцо Тайбэя (Y·A·O·G)', 'Taipeh-Ring (Y·A·O·G)', 'ताइपे रिंग (Y·A·O·G)',
    'Anillo de Taipéi (Y·A·O·G)', 'วงแหวนไทเป (Y·A·O·G)', 'Boucle de Taipei (Y·A·O·G)', 'حلقة تايبيه (Y·A·O·G)',
    'Anel de Taipé (Y·A·O·G)'
  ),
  OXZ: loc13(
    '중허신루선 (신좡 지선)', 'Zhonghe–Xinlu Line (Xinzhuang)', '中和新蘆線 (新荘支線)', '中和新芦线 (新庄支线)',
    '中和新蘆線 (新莊支線)', 'Линия Чжунхэ — Синьлу (ветка Синьчжуан)', 'Linie Zhonghe–Xinlu (Ast Xinzhuang)',
    'झोंगहे–शिनलू लाइन (शिनझुआंग शाखा)', 'Línea Zhonghe–Xinlu (ramal Xinzhuang)', 'สายจงเหอ–ซินหลู (สาขาซินจวง)',
    'Ligne Zhonghe–Xinlu (branche Xinzhuang)', 'خط تشونغخه–شينلو (فرع شينجوانغ)', 'Linha Zhonghe–Xinlu (ramal Xinzhuang)'
  ),
  APT: AIRPORT,
  BL: loc13(
    '반난선', 'Bannan Line', '板南線', '板南线', '板南線', 'Линия Баньнань', 'Bannan-Linie', 'बाननान लाइन',
    'Línea Bannan', 'สายป่านหนาน', 'Ligne Bannan', 'خط بانّان', 'Linha Bannan'
  ),
  R: loc13(
    '단수이신이선', 'Tamsui–Xinyi Line', '淡水信義線', '淡水信义线', '淡水信義線', 'Линия Даньшуй — Синьи',
    'Linie Tamsui–Xinyi', 'तामसुई–शिनयी लाइन', 'Línea Tamsui–Xinyi', 'สายตั้นสุ่ย–ซินอี้', 'Ligne Tamsui–Xinyi',
    'خط تامسوي–شينيي', 'Linha Tamsui–Xinyi'
  ),
  G: SONGSHAN_XINDIAN,
  OS: loc13(
    '중허신루선 (중허 지선)', 'Zhonghe–Xinlu Line (Zhonghe)', '中和新蘆線 (中和支線)', '中和新芦线 (中和支线)',
    '中和新蘆線 (中和支線)', 'Линия Чжунхэ — Синьлу (ветка Чжунхэ)', 'Linie Zhonghe–Xinlu (Ast Zhonghe)',
    'झोंगहे–शिनलू लाइन (झोंगहे शाखा)', 'Línea Zhonghe–Xinlu (ramal Zhonghe)', 'สายจงเหอ–ซินหลู (สาขาจงเหอ)',
    'Ligne Zhonghe–Xinlu (branche Zhonghe)', 'خط تشونغخه–شينلو (فرع تشونغخه)', 'Linha Zhonghe–Xinlu (ramal Zhonghe)'
  ),
  BR: loc13(
    '원후선', 'Wenhu Line', '文湖線', '文湖线', '文湖線', 'Линия Вэньху', 'Wenhu-Linie', 'वेनहू लाइन',
    'Línea Wenhu', 'สายเหวินหู', 'Ligne Wenhu', 'خط وينهو', 'Linha Wenhu'
  ),
};

export const TAIPEI_SEGMENT_I18N: Record<string, LocalizedText<string>> = {
  SEG_Y: CIRCULAR,
  SEG_A: AIRPORT,
  SEG_O: ZHONGHE_XINLU,
  SEG_G: SONGSHAN_XINDIAN,
};

export const TAIPEI_ZONE_I18N: Record<string, LocalizedText<string>> = {
  A: loc13('원산·신뎬', 'Wenshan & Xindian', '文山・新店', '文山·新店', '文山·新店', 'Вэньшань и Синьдянь', 'Wenshan & Xindian', 'वेनशान और शिनदियान', 'Wenshan y Xindian', 'เหวินซานและซินเตี้ยน', 'Wenshan et Xindian', 'وينشان وشينديان', 'Wenshan e Xindian'),
  B: loc13('슈랑·징안', 'Xiulang & Jing’an', '秀朗・景安', '秀朗·景安', '秀朗·景安', 'Сюлан и Цзинъань', 'Xiulang & Jing’an', 'शियुलांग और जिंगआन', 'Xiulang y Jing’an', 'ซิ่วหลั่งและจิ่งอัน', 'Xiulang et Jing’an', 'شيولانغ وجينغآن', 'Xiulang e Jing’an'),
  C: loc13('중허·반차오', 'Zhonghe & Banqiao', '中和・板橋', '中和·板桥', '中和·板橋', 'Чжунхэ и Баньцяо', 'Zhonghe & Banqiao', 'झोंगहे और बानचियाओ', 'Zhonghe y Banqiao', 'จงเหอและป่านเฉียว', 'Zhonghe et Banqiao', 'تشونغخه وبانتشياو', 'Zhonghe e Banqiao'),
  D: loc13('신좡·신푸', 'Xinzhuang & Xinpu', '新荘・新埔', '新庄·新埔', '新莊·新埔', 'Синьчжуан и Синьпу', 'Xinzhuang & Xinpu', 'शिनझुआंग और शिनपू', 'Xinzhuang y Xinpu', 'ซินจวงและซินผู่', 'Xinzhuang et Xinpu', 'شينجوانغ وشينبو', 'Xinzhuang e Xinpu'),
  E: loc13('싼충', 'Sanchong', '三重', '三重', '三重', 'Саньчун', 'Sanchong', 'सानचोंग', 'Sanchong', 'ซานฉง', 'Sanchong', 'سانتشونغ', 'Sanchong'),
  F: loc13('다다오청·쑹장', 'Dadaocheng & Songjiang', '大稲埕・松江', '大稻埕·松江', '大稻埕·松江', 'Дадаочэн и Сунцзян', 'Dadaocheng & Songjiang', 'दादाओचेंग और सोंगजियांग', 'Dadaocheng y Songjiang', 'ต้าเต้าเฉิงและซงเจียง', 'Dadaocheng et Songjiang', 'داداوتشنغ وسونغجيانغ', 'Dadaocheng e Songjiang'),
  G: loc13('구팅·궁관', 'Guting & Gongguan', '古亭・公館', '古亭·公馆', '古亭·公館', 'Гутин и Гунгуань', 'Guting & Gongguan', 'गुतिंग और गोंगगुआन', 'Guting y Gongguan', 'กู่ถิงและกงกว่าน', 'Guting et Gongguan', 'غوتينغ وغونغقوان', 'Guting e Gongguan'),
  H: loc13('완화·시먼', 'Wanhua & Ximen', '萬華・西門', '万华·西门', '萬華·西門', 'Ваньхуа и Симэнь', 'Wanhua & Ximen', 'वानहुआ और शिमेन', 'Wanhua y Ximen', 'ว่านหัวและซีเหมิน', 'Wanhua et Ximen', 'وانهوا وشيمن', 'Wanhua e Ximen'),
  I: loc13('중산·청중', 'Zhongshan & Chengzhong', '中山・城中', '中山·城中', '中山·城中', 'Чжуншань и Чэнчжун', 'Zhongshan & Chengzhong', 'झोंगशान और चेंगझोंग', 'Zhongshan y Chengzhong', 'จงซานและเฉิงจง', 'Zhongshan et Chengzhong', 'تشونغشان وتشنغتشونغ', 'Zhongshan e Chengzhong'),
  J: loc13('네이후', 'Neihu', '内湖', '内湖', '內湖', 'Нэйху', 'Neihu', 'नेइहू', 'Neihu', 'เน่ยหู', 'Neihu', 'نيهو', 'Neihu'),
  K: loc13('다안·푸싱', 'Da’an & Fuxing', '大安・復興', '大安·复兴', '大安·復興', 'Даань и Фусин', 'Da’an & Fuxing', 'दाआन और फूशिंग', 'Da’an y Fuxing', 'ต้าอันและฟู่ซิง', 'Da’an et Fuxing', 'داآن وفوشينغ', 'Da’an e Fuxing'),
  L: loc13('신이·난강', 'Xinyi & Nangang', '信義・南港', '信义·南港', '信義·南港', 'Синьи и Наньган', 'Xinyi & Nangang', 'शिनयी और नानगांग', 'Xinyi y Nangang', 'ซินอี้และหนานกั่ง', 'Xinyi et Nangang', 'شينيي ونانغانغ', 'Xinyi e Nangang'),
};

export const TAIPEI_WATER_I18N: Record<string, LocalizedText<string>> = {
  tamsui: loc13('단수이강', 'Tamsui River', '淡水河', '淡水河', '淡水河', 'Река Даньшуй', 'Tamsui', 'तामसुई नदी', 'Río Tamsui', 'แม่น้ำตั้นสุ่ย', 'Rivière Tamsui', 'نهر تامسوي', 'Rio Tamsui'),
  xindian: loc13('신뎬강', 'Xindian River', '新店渓', '新店溪', '新店溪', 'Река Синьдянь', 'Xindian', 'शिनदियान नदी', 'Río Xindian', 'แม่น้ำซินเตี้ยน', 'Rivière Xindian', 'نهر شينديان', 'Rio Xindian'),
  keelung: loc13('지룽강', 'Keelung River', '基隆河', '基隆河', '基隆河', 'Река Цзилун', 'Keelung', 'कीलुंग नदी', 'Río Keelung', 'แม่น้ำจีหลง', 'Rivière Keelung', 'نهر كيلونغ', 'Rio Keelung'),
  dahan: loc13('다한강', 'Dahan River', '大漢渓', '大汉溪', '大漢溪', 'Река Дахань', 'Dahan', 'दाहान नदी', 'Río Dahan', 'แม่น้ำต้าฮั่น', 'Rivière Dahan', 'نهر داهان', 'Rio Dahan'),
};

type StationText = LocalizedText<{ name: string; fullName?: string }>;

// Compact station helper: Latin-script locales share the official English name unless overridden
const st = (
  ko: string,
  en: string,
  ja: string,
  zhCN: string,
  zhTW: string,
  ru: string,
  hi: string,
  th: string,
  ar: string,
  de = en,
  es = en,
  fr = en,
  pt = en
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
  ar: { name: ar },
  pt: { name: pt },
});

/** Adds a full name per locale to a short board label (keys missing from `full` keep the short name) */
const withFull = (base: StationText, full: Partial<Record<keyof StationText, string>>): StationText => {
  const out: StationText = { ...base };
  for (const [loc, fullName] of Object.entries(full) as [keyof StationText, string][]) {
    out[loc] = { name: base[loc]!.name, fullName };
  }
  return out;
};

export const TAIPEI_STATION_I18N: Record<string, StationText> = {
  // 44 Playable Cells
  dapinglin: st('다핑린', 'Dapinglin', '大坪林', '大坪林', '大坪林', 'Дапинлинь', 'दापिंगलिन', 'ต้าผิงหลิน', 'دابينغلين'),
  xiulang_bridge: st('슈랑교', 'Xiulang Bridge', '秀朗橋', '秀朗桥', '秀朗橋', 'Мост Сюлан', 'शियुलांग ब्रिज', 'สะพานซิ่วหลั่ง', 'جسر شيولانغ', 'Xiulang-Brücke', 'Puente Xiulang', 'Pont Xiulang', 'Ponte Xiulang'),
  jingping: st('징핑', 'Jingping', '景平', '景平', '景平', 'Цзинпин', 'जिंगपिंग', 'จิ่งผิง', 'جينغبينغ'),
  jingan: st('징안', 'Jing’an', '景安', '景安', '景安', 'Цзинъань', 'जिंगआन', 'จิ่งอัน', 'جينغآن'),
  zhonghe: st('중허', 'Zhonghe', '中和', '中和', '中和', 'Чжунхэ', 'झोंगहे', 'จงเหอ', 'تشونغخه'),
  zhongyuan: st('중위안', 'Zhongyuan', '中原', '中原', '中原', 'Чжунъюань', 'झोंगयुआन', 'จงหยวน', 'تشونغيوان'),
  banxin: st('반신', 'Banxin', '板新', '板新', '板新', 'Баньсинь', 'बानशिन', 'ป่านซิน', 'بانشين'),
  banqiao: st('반차오', 'Banqiao', '板橋', '板桥', '板橋', 'Баньцяо', 'बानचियाओ', 'ป่านเฉียว', 'بانتشياو'),
  xinpu_minsheng: withFull(
    st('신푸민성', 'Xinpu Minsheng', '新埔民生', '新埔民生', '新埔民生', 'Синьпу-Миньшэн', 'शिनपू मिनशेंग', 'ซินผู่หมินเซิง', 'شينبو مينشنغ'),
    {
      ko: '신푸·신푸민성', en: 'Xinpu · Xinpu Minsheng', ja: '新埔・新埔民生', 'zh-CN': '新埔·新埔民生', 'zh-TW': '新埔·新埔民生',
      ru: 'Синьпу · Синьпу-Миньшэн', de: 'Xinpu · Xinpu Minsheng', hi: 'शिनपू · शिनपू मिनशेंग', es: 'Xinpu · Xinpu Minsheng',
      th: 'ซินผู่ · ซินผู่หมินเซิง', fr: 'Xinpu · Xinpu Minsheng', ar: 'شينبو · شينبو مينشنغ', pt: 'Xinpu · Xinpu Minsheng',
    }
  ),
  touqianzhuang: st('터우첸좡', 'Touqianzhuang', '頭前庄', '头前庄', '頭前庄', 'Тоуцяньчжуан', 'तोउचियानझुआंग', 'โถวเฉียนจวง', 'توتشيانجوانغ'),
  new_taipei_industrial_park: withFull(
    st('신베이 산업단지', 'New Taipei Ind. Park', '新北産業園区', '新北产业园区', '新北產業園區', 'Индустриальный парк', 'न्यू ताइपे औद्योगिक पार्क', 'นิคมอุตสาหกรรมนิวไทเป', 'المنطقة الصناعية', 'Industriepark Neu-Taipeh', 'Parque Ind. Nuevo Taipéi', 'Parc ind. Nouveau Taipei', 'Parque Ind. Nova Taipé'),
    {
      en: 'New Taipei Industrial Park', ru: 'Индустриальный парк Нового Тайбэя', ar: 'منطقة تايبيه الجديدة الصناعية',
      es: 'Parque Industrial de Nuevo Taipéi', fr: 'Parc industriel de Nouveau Taipei', pt: 'Parque Industrial de Nova Taipé',
    }
  ),
  sanchong: st('싼충', 'Sanchong', '三重', '三重', '三重', 'Саньчун', 'सानचोंग', 'ซานฉง', 'سانتشونغ'),
  cailiao: st('차이랴오', 'Cailiao', '菜寮', '菜寮', '菜寮', 'Цайляо', 'त्साईलियाओ', 'ไช่เหลียว', 'تسايلياو'),
  taipei_bridge: st('타이베이교', 'Taipei Bridge', '台北橋', '台北桥', '台北橋', 'Тайбэйский мост', 'ताइपे ब्रिज', 'สะพานไทเป', 'جسر تايبيه', 'Taipeh-Brücke', 'Puente de Taipéi', 'Pont de Taipei', 'Ponte de Taipé'),
  daqiaotou: st('다차오터우', 'Daqiaotou', '大橋頭', '大桥头', '大橋頭', 'Дацяотоу', 'दाचियाओतोउ', 'ต้าเฉียวโถว', 'داتشياوتو'),
  minquan_west_road: withFull(
    st('민취안시루', 'Minquan W. Rd.', '民権西路', '民权西路', '民權西路', 'Миньцюань-Силу', 'मिनचुआन वेस्ट रोड', 'หมินเฉวียนซีลู่', 'مينتشوان الغربي'),
    { en: 'Minquan West Road', de: 'Minquan West Road', es: 'Minquan West Road', fr: 'Minquan West Road', pt: 'Minquan West Road', ar: 'طريق مينتشوان الغربي' }
  ),
  xingtian_temple: st('싱톈궁', 'Xingtian Temple', '行天宮', '行天宫', '行天宮', 'Храм Синтянь', 'शिंगतियान मंदिर', 'ศาลเจ้าสิงเทียน', 'معبد شينغتيان', 'Xingtian-Tempel', 'Templo Xingtian', 'Temple Xingtian', 'Templo Xingtian'),
  songjiang_nanjing: st('쑹장난징', 'Songjiang Nanjing', '松江南京', '松江南京', '松江南京', 'Сунцзян-Нанцзин', 'सोंगजियांग नानजिंग', 'ซงเจียงหนานจิง', 'سونغجيانغ نانجينغ'),
  zhongxiao_xinsheng: st('중샤오신성', 'Zhongxiao Xinsheng', '忠孝新生', '忠孝新生', '忠孝新生', 'Чжунсяо-Синьшэн', 'झोंगश्याओ शिनशेंग', 'จงเซี่ยวซินเซิง', 'تشونغشياو شينشنغ'),
  dongmen: st('둥먼', 'Dongmen', '東門', '东门', '東門', 'Дунмэнь', 'दोंगमेन', 'ตงเหมิน', 'دونغمن'),
  guting: st('구팅', 'Guting', '古亭', '古亭', '古亭', 'Гутин', 'गुतिंग', 'กู่ถิง', 'غوتينغ'),
  taipower_building: st('타이뎬다러우', 'Taipower Building', '台電大楼', '台电大楼', '台電大樓', 'Здание Тайпауэр', 'ताइपावर बिल्डिंग', 'อาคารไทพาวเวอร์', 'مبنى تايباور', 'Taipower-Gebäude', 'Edificio Taipower', 'Immeuble Taipower', 'Edifício Taipower'),
  gongguan: st('궁관', 'Gongguan', '公館', '公馆', '公館', 'Гунгуань', 'गोंगगुआन', 'กงกว่าน', 'غونغقوان'),
  wanlong: st('완룽', 'Wanlong', '万隆', '万隆', '萬隆', 'Ваньлун', 'वानलोंग', 'ว่านหลง', 'وانلونغ'),
  jingmei: st('징메이', 'Jingmei', '景美', '景美', '景美', 'Цзинмэй', 'जिंगमेई', 'จิ่งเหม่ย', 'جينغمي'),
  taipei_main_station: st('타이베이역', 'Taipei Main Station', '台北駅', '台北车站', '台北車站', 'Тайбэйский вокзал', 'ताइपे मेन स्टेशन', 'สถานีหลักไทเป', 'محطة تايبيه الرئيسية', 'Taipeh Hauptbahnhof', 'Estación Central de Taipéi', 'Gare principale de Taipei', 'Estação Central de Taipé'),
  longshan_temple: st('룽산쓰', 'Longshan Temple', '龍山寺', '龙山寺', '龍山寺', 'Храм Луншань', 'लोंगशान मंदिर', 'วัดหลงซาน', 'معبد لونغشان', 'Longshan-Tempel', 'Templo Longshan', 'Temple Longshan', 'Templo Longshan'),
  ximen: st('시먼', 'Ximen', '西門', '西门', '西門', 'Симэнь', 'शिमेन', 'ซีเหมิน', 'شيمن'),
  beimen: st('베이먼', 'Beimen', '北門', '北门', '北門', 'Бэймэнь', 'बेइमेन', 'เป่ยเหมิน', 'بيمن'),
  zhongshan: st('중산', 'Zhongshan', '中山', '中山', '中山', 'Чжуншань', 'झोंगशान', 'จงซาน', 'تشونغشان'),
  ntu_hospital: withFull(
    st('타이완대병원', 'NTU Hospital', '台大医院', '台大医院', '台大醫院', 'Больница НТУ', 'एनटीयू अस्पताल', 'รพ.มหาวิทยาลัยไต้หวัน', 'مستشفى جامعة تايوان', 'NTU-Klinikum', 'Hospital NTU', 'Hôpital NTU', 'Hospital NTU'),
    {
      ko: '국립타이완대학병원', en: 'National Taiwan University Hospital', ja: '国立台湾大学医学部附設医院',
      ru: 'Больница Национального университета Тайваня', de: 'Klinikum der Nationaluniversität Taiwan',
      hi: 'नेशनल ताइवान यूनिवर्सिटी अस्पताल', es: 'Hospital de la Universidad Nacional de Taiwán',
      th: 'โรงพยาบาลมหาวิทยาลัยแห่งชาติไต้หวัน', fr: 'Hôpital de l’Université nationale de Taïwan',
      pt: 'Hospital da Universidade Nacional de Taiwan',
    }
  ),
  chiang_kai_shek_memorial_hall: withFull(
    st('중정기념당', 'CKS Memorial Hall', '中正紀念堂', '中正纪念堂', '中正紀念堂', 'Мемориал Чан Кайши', 'च्यांग काई-शेक स्मारक', 'อนุสรณ์เจียงไคเชก', 'قاعة تشيانغ كاي شيك', 'CKS-Gedächtnishalle', 'Memorial Chiang Kai-shek', 'Mémorial Tchang Kaï-chek', 'Memorial Chiang Kai-shek'),
    {
      en: 'Chiang Kai-shek Memorial Hall', de: 'Chiang-Kai-shek-Gedächtnishalle', hi: 'च्यांग काई-शेक मेमोरियल हॉल',
      th: 'อนุสรณ์สถานเจียงไคเชก', ar: 'قاعة تشيانغ كاي شيك التذكارية',
    }
  ),
  daan: st('다안', 'Daan', '大安', '大安', '大安', 'Даань', 'दाआन', 'ต้าอัน', 'داآن'),
  zhongxiao_fuxing: st('중샤오푸싱', 'Zhongxiao Fuxing', '忠孝復興', '忠孝复兴', '忠孝復興', 'Чжунсяо-Фусин', 'झोंगश्याओ फूशिंग', 'จงเซี่ยวฟู่ซิง', 'تشونغشياو فوشينغ'),
  nanjing_fuxing: st('난징푸싱', 'Nanjing Fuxing', '南京復興', '南京复兴', '南京復興', 'Нанцзин-Фусин', 'नानजिंग फूशिंग', 'หนานจิงฟู่ซิง', 'نانجينغ فوشينغ'),
  sun_yat_sen_memorial_hall: withFull(
    st('국부기념관', 'SYS Memorial Hall', '国父紀念館', '国父纪念馆', '國父紀念館', 'Мемориал Сунь Ятсена', 'सुन यात-सेन स्मारक', 'หอรำลึกซุนยัตเซ็น', 'قاعة صن يات سين', 'Sun-Yat-sen-Gedenkhalle', 'Memorial Sun Yat-sen', 'Mémorial Sun Yat-sen', 'Memorial Sun Yat-sen'),
    { en: 'Sun Yat-sen Memorial Hall', hi: 'सुन यात-सेन मेमोरियल हॉल', ar: 'قاعة صن يات سين التذكارية' }
  ),
  taipei_city_hall: st('타이베이 시청', 'Taipei City Hall', '市政府', '市政府', '市政府', 'Мэрия Тайбэя', 'ताइपे सिटी हॉल', 'ศาลาว่าการไทเป', 'بلدية تايبيه', 'Rathaus Taipeh', 'Ayuntamiento de Taipéi', 'Hôtel de ville de Taipei', 'Prefeitura de Taipé'),
  nangang: st('난강', 'Nangang', '南港', '南港', '南港', 'Наньган', 'नानगांग', 'หนานกั่ง', 'نانغانغ'),
  nangang_exhibition_center: withFull(
    st('난강전람관', 'Nangang Expo Center', '南港展覧館', '南港展览馆', '南港展覽館', 'Выставочный центр Наньган', 'नानगांग प्रदर्शनी केंद्र', 'ศูนย์นิทรรศการหนานกั่ง', 'معرض نانغانغ', 'Messe Nangang', 'Expo Nangang', 'Expo Nangang', 'Expo Nangang'),
    {
      ko: '타이베이 난강전람관', en: 'Taipei Nangang Exhibition Center', ja: '台北南港展覧館', 'zh-CN': '台北南港展览馆',
      'zh-TW': '台北南港展覽館', de: 'Messezentrum Taipeh Nangang', es: 'Centro de Exposiciones Nangang de Taipéi',
      fr: 'Parc des expositions de Nangang', ar: 'مركز تايبيه نانغانغ للمعارض', pt: 'Centro de Exposições Nangang de Taipé',
    }
  ),
  songshan_airport: st('쑹산공항', 'Songshan Airport', '松山空港', '松山机场', '松山機場', 'Аэропорт Суншань', 'सोंगशान हवाई अड्डा', 'ท่าอากาศยานซงซาน', 'مطار سونغشان', 'Flughafen Songshan', 'Aeropuerto Songshan', 'Aéroport de Songshan', 'Aeroporto Songshan'),
  dazhi: st('다즈', 'Dazhi', '大直', '大直', '大直', 'Дачжи', 'दाझी', 'ต้าจื๋อ', 'داتشي'),
  xihu: st('시후', 'Xihu', '西湖', '西湖', '西湖', 'Сиху', 'शीहू', 'ซีหู', 'شيهو'),
  neihu: st('네이후', 'Neihu', '内湖', '内湖', '內湖', 'Нэйху', 'नेइहू', 'เน่ยหู', 'نيهو'),
  donghu: st('둥후', 'Donghu', '東湖', '东湖', '東湖', 'Дунху', 'दोंगहू', 'ตงหู', 'دونغهو'),

  // 23 Omitted Intermediate Stops (Dots)
  shisizhang: st('스쓰장', 'Shisizhang', '十四張', '十四张', '十四張', 'Шисычжан', 'शिसिझांग', 'สือซื่อจาง', 'شيسيجانغ'),
  qiaohe: st('차오허', 'Qiaohe', '橋和', '桥和', '橋和', 'Цяохэ', 'चियाओहे', 'เฉียวเหอ', 'تشياوخه'),
  xingfu: st('싱푸', 'Xingfu', '幸福', '幸福', '幸福', 'Синфу', 'शिंगफू', 'ซิ่งฝู', 'شينغفو'),
  zhongshan_elementary_school: st('중산초등학교', 'Zhongshan Elementary School', '中山国小', '中山国小', '中山國小', 'Школа Чжуншань', 'झोंगशान प्राथमिक विद्यालय', 'โรงเรียนประถมจงซาน', 'مدرسة تشونغشان الابتدائية', 'Grundschule Zhongshan', 'Escuela Primaria Zhongshan', 'École primaire Zhongshan', 'Escola Primária Zhongshan'),
  xianse_temple: st('셴써궁', 'Xianse Temple', '先嗇宮', '先啬宫', '先嗇宮', 'Храм Сяньсэ', 'श्यानसे मंदिर', 'ศาลเจ้าเซียนเซ่อ', 'معبد شيانسه', 'Xianse-Tempel', 'Templo Xianse', 'Temple Xianse', 'Templo Xianse'),
  jiangzicui: st('장쯔추이', 'Jiangzicui', '江子翠', '江子翠', '江子翠', 'Цзянцзыцуй', 'जियांगज़ीत्सुई', 'เจียงจื่อชุ่ย', 'جيانغزيتسوي'),
  shandao_temple: st('산다오쓰', 'Shandao Temple', '善導寺', '善导寺', '善導寺', 'Храм Шаньдао', 'शानदाओ मंदिर', 'วัดซ่านเต่า', 'معبد شانداو', 'Shandao-Tempel', 'Templo Shandao', 'Temple Shandao', 'Templo Shandao'),
  shuanglian: st('솽롄', 'Shuanglian', '双連', '双连', '雙連', 'Шуанлянь', 'शुआंगलियान', 'ซวงเหลียน', 'شوانغليان'),
  xiaonanmen: st('샤오난먼', 'Xiaonanmen', '小南門', '小南门', '小南門', 'Сяонаньмэнь', 'श्याओनानमेन', 'เสี่ยวหนานเหมิน', 'شياونانمن'),
  dingxi: st('딩시', 'Dingxi', '頂渓', '顶溪', '頂溪', 'Динси', 'डिंगशी', 'ติ่งซี', 'دينغشي'),
  yongan_market: st('융안시장', 'Yongan Market', '永安市場', '永安市场', '永安市場', 'Рынок Юнъань', 'योंगआन मार्केट', 'ตลาดหย่งอัน', 'سوق يونغآن', 'Yongan-Markt', 'Mercado Yongan', 'Marché Yongan', 'Mercado Yongan'),
  daan_park: st('다안삼림공원', 'Daan Park', '大安森林公園', '大安森林公园', '大安森林公園', 'Парк Даань', 'दाआन पार्क', 'สวนต้าอัน', 'حديقة داآن', 'Daan-Park', 'Parque Daan', 'Parc Daan', 'Parque Daan'),
  zhongxiao_dunhua: st('중샤오둔화', 'Zhongxiao Dunhua', '忠孝敦化', '忠孝敦化', '忠孝敦化', 'Чжунсяо-Дуньхуа', 'झोंगश्याओ दुनहुआ', 'จงเซี่ยวตุนฮว่า', 'تشونغشياو دونهوا'),
  yongchun: st('융춘', 'Yongchun', '永春', '永春', '永春', 'Юнчунь', 'योंगचुन', 'หย่งชุน', 'يونغتشون'),
  houshanpi: st('허우산피', 'Houshanpi', '後山埤', '后山埤', '後山埤', 'Хоушаньпи', 'होउशानपी', 'โฮ่วซานผี', 'هوشانبي'),
  kunyang: st('쿤양', 'Kunyang', '昆陽', '昆阳', '昆陽', 'Куньян', 'कुनयांग', 'คุนหยาง', 'كونيانغ'),
  zhongshan_junior_high_school: st('중산중학교', 'Zhongshan Junior High School', '中山国中', '中山国中', '中山國中', 'Средняя школа Чжуншань', 'झोंगशान जूनियर हाई स्कूल', 'โรงเรียนมัธยมจงซาน', 'مدرسة تشونغشان الإعدادية', 'Mittelschule Zhongshan', 'Secundaria Zhongshan', 'Collège Zhongshan', 'Escola Secundária Zhongshan'),
  jiannan_road: st('젠난루', 'Jiannan Rd.', '剣南路', '剑南路', '劍南路', 'Цзяньнань-Лу', 'जियाननान रोड', 'เจี้ยนหนานลู่', 'طريق جيانّان'),
  gangqian: st('강첸', 'Gangqian', '港墘', '港墘', '港墘', 'Ганцянь', 'गांगचियान', 'กั่งเฉียน', 'غانغتشيان'),
  wende: st('원더', 'Wende', '文徳', '文德', '文德', 'Вэньдэ', 'वेनदे', 'เหวินเต๋อ', 'ونده'),
  dahu_park: st('다후공원', 'Dahu Park', '大湖公園', '大湖公园', '大湖公園', 'Парк Даху', 'दाहू पार्क', 'สวนต้าหู', 'حديقة داهو', 'Dahu-Park', 'Parque Dahu', 'Parc Dahu', 'Parque Dahu'),
  huzhou: st('후저우', 'Huzhou', '葫洲', '葫洲', '葫洲', 'Хучжоу', 'हूझोउ', 'หูโจว', 'هوتشو'),
  nangang_software_park: st('난강소프트웨어파크', 'Nangang Software Park', '南港ソフトウェアパーク', '南港软体园区', '南港軟體園區', 'Софтверный парк Наньган', 'नानगांग सॉफ़्टवेयर पार्क', 'สวนซอฟต์แวร์หนานกั่ง', 'حديقة نانغانغ للبرمجيات', 'Softwarepark Nangang', 'Parque de Software Nangang', 'Parc logiciel de Nangang', 'Parque de Software Nangang'),
};

// Canonical 13-locale effect texts (identical wording to the other city decks)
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
  const s = TAIPEI_STATION_I18N[stId];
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

export const TAIPEI_CARD_I18N: Record<string, LocalizedText<{ title: string; text: string }>> = {
  'tp-news-1': makeCard(
    loc13('원소절 등불 축제 심야 운행', 'Lantern Festival Late Service', '元宵節ランタン祭り深夜運行', '元宵灯会深夜加班车', '元宵燈會深夜加班車', 'Ночные поезда на Праздник фонарей', 'Nachtverkehr zum Laternenfest', 'लालटेन उत्सव रात्रि सेवा', 'Servicio nocturno del Festival de los Faroles', 'เดินรถรอบดึกเทศกาลโคมไฟ', 'Service nocturne de la fête des Lanternes', 'خدمة ليلية في مهرجان الفوانيس', 'Serviço noturno do Festival das Lanternas'),
    EFF.settle
  ),
  'tp-news-2': makeCard(
    loc13('춘절 귀성 인파', 'Lunar New Year Homecoming Rush', '春節帰省ラッシュ', '春节返乡人潮', '春節返鄉人潮', 'Новогодний поток к родным', 'Heimreisewelle zum Neujahrsfest', 'चंद्र नववर्ष घर वापसी भीड़', 'Éxodo del Año Nuevo Lunar', 'คลื่นคนกลับบ้านช่วงตรุษจีน', 'Grands retours du Nouvel An lunaire', 'ذروة العودة في رأس السنة القمرية', 'Corrida de volta para casa no Ano-Novo Lunar'),
    gotoEff('taipei_main_station')
  ),
  'tp-news-3': makeCard(
    loc13('시먼딩 주말 거리 공연', 'Ximending Weekend Street Shows', '西門町週末ストリートライブ', '西门町周末街头表演', '西門町週末街頭表演', 'Уличные шоу в Симэньдине', 'Straßenkunst am Wochenende in Ximending', 'शिमेनडिंग सप्ताहांत स्ट्रीट शो', 'Espectáculos callejeros en Ximending', 'การแสดงเปิดหมวกสุดสัปดาห์ที่ซีเหมินติง', 'Spectacles de rue à Ximending', 'عروض الشارع في شيمنديغ', 'Shows de rua em Ximending'),
    gotoEff('ximen')
  ),
  'tp-news-4': makeCard(
    loc13('태풍 경보 발령', 'Typhoon Warning Issued', '台風警報発令', '台风警报发布', '颱風警報發布', 'Объявлено штормовое предупреждение о тайфуне', 'Taifunwarnung ausgegeben', 'तूफ़ान चेतावनी जारी', 'Alerta de tifón', 'ประกาศเตือนพายุไต้ฝุ่น', 'Alerte au typhon', 'تحذير من إعصار', 'Alerta de tufão'),
    EFF.nearestHub
  ),
  'tp-news-5': makeCard(
    loc13('장마 전선 서행 운전', 'Plum Rain Front Slowdown', '梅雨前線徐行運転', '梅雨锋面减速运行', '梅雨鋒面減速運行', 'Замедление из-за сливовых дождей', 'Langsamfahrt wegen Pflaumenregen', 'मेइयू बारिश में धीमी गति', 'Marcha lenta por las lluvias del ciruelo', 'ลดความเร็วช่วงฝนเหมยอวี่', 'Ralentissement pluie des prunes', 'إبطاء بسبب أمطار البرقوق', 'Marcha lenta pelas chuvas de ameixa'),
    EFF.nearestHub
  ),
  'tp-news-6': makeCard(
    loc13('사원 축제 행렬', 'Temple Fair Procession', '廟会の巡行', '庙会绕境', '廟會遶境', 'Храмовое шествие', 'Tempelfest-Prozession', 'मंदिर मेला शोभायात्रा', 'Procesión de la feria del templo', 'ขบวนแห่งานศาลเจ้า', 'Procession de la fête du temple', 'موكب مهرجان المعبد', 'Procissão da festa do templo'),
    EFF.nearestLandmark
  ),
  'tp-news-7': makeCard(
    loc13('신이 상권 임대 수익', 'Xinyi Retail Concessions', '信義商圏テナント収益', '信义商圈租金收益', '信義商圈租金收益', 'Арендный доход в Синьи', 'Handelserlös in Xinyi', 'शिनयी व्यावसायिक आय', 'Ingresos comerciales en Xinyi', 'รายได้ค่าเช่าย่านการค้าซินอี้', 'Revenus commerciaux à Xinyi', 'إيرادات تجارية في شينيي', 'Receita comercial em Xinyi'),
    cashEff(50)
  ),
  'tp-news-8': makeCard(
    loc13('임시 운행 재개 허가', 'Temporary Resume Permit', '臨時運行再開許可', '临时复运许可', '臨時復運許可', 'Временное разрешение на запуск', 'Vorläufige Freigabe', 'अस्थायी सेवा बहाली अनुमति', 'Permiso provisional de reanudación', 'ใบอนุญาตกลับมาเดินรถชั่วคราว', 'Permis provisoire de reprise', 'تصريح مؤقت لاستئناف الخدمة', 'Permissão provisória de retomada'),
    EFF.freeCard
  ),
  'tp-news-9': makeCard(
    loc13('구팅 신호 점검 회차', 'Guting Signal Check Turnback', '古亭信号点検折返し', '古亭信号检修折返', '古亭號誌檢修折返', 'Разворот на Гутине для проверки', 'Signalprüfung in Guting', 'गुतिंग सिग्नल जांच वापसी', 'Retorno por revisión de señales en Guting', 'กลับขบวนตรวจสัญญาณกู่ถิง', 'Demi-tour contrôle signalisation à Guting', 'عودة لفحص الإشارات في غوتينغ', 'Retorno por checagem de sinal em Guting'),
    EFF.back3
  ),
  'tp-news-10': makeCard(
    loc13('선로 내진 긴급 점검', 'Emergency Seismic Track Inspection', '線路耐震緊急点検', '轨道抗震紧急排查', '軌道抗震緊急排查', 'Экстренная сейсмопроверка путей', 'Notfall-Erdbebenprüfung der Gleise', 'आपातकालीन भूकंपीय पटरी जांच', 'Inspección sísmica preventiva de vías', 'ตรวจความปลอดภัยแผ่นดินไหวฉุกเฉิน', 'Inspection sismique d’urgence des voies', 'فحص زلزالي طارئ للمسارات', 'Inspeção sísmica de emergência nas vias'),
    EFF.jail
  ),
  'tp-news-11': makeCard(
    loc13('전 역사 내진 보강 공사', 'Network-Wide Seismic Retrofit', '全駅耐震補強工事', '全网车站抗震加固', '全網車站抗震加固', 'Сейсмоусиление всех станций', 'Erdbebenertüchtigung aller Stationen', 'सभी स्टेशनों का भूकंपरोधी सुदृढ़ीकरण', 'Refuerzo sísmico en toda la red', 'เสริมความแข็งแรงต้านแผ่นดินไหวทั้งเครือข่าย', 'Renforcement sismique du réseau', 'تعزيز مقاومة الزلازل للمحطات', 'Reforço sísmico em toda a rede'),
    repairsEff(25, 100)
  ),
  'tp-news-12': makeCard(
    loc13('환승 통로 혼잡 과태료', 'Transfer Corridor Crowding Fine', '乗換通路混雑罰金', '换乘通道拥堵罚款', '轉乘通道擁堵罰款', 'Штраф за перегрузку переходов', 'Bußgeld wegen Bahnsteigüberfüllung', 'इंटरचेंज भीड़भाड़ जुर्माना', 'Multa por congestión en transbordos', 'ค่าปรับความแออัดทางเดินเปลี่ยนสาย', 'Amende pour congestion des couloirs', 'غرامة ازدحام ممرات التبادل', 'Multa por lotação nas baldeações'),
    cashEff(-15)
  ),
  'tp-news-13': makeCard(
    loc13('다다오청 불꽃 축제 특송', 'Dadaocheng Fireworks Special', '大稲埕花火大会臨時列車', '大稻埕烟火节专列', '大稻埕煙火節專列', 'Спецрейс на фейерверк в Дадаочэне', 'Sonderzug zum Dadaocheng-Feuerwerk', 'दादाओचेंग आतिशबाज़ी विशेष सेवा', 'Especial fuegos artificiales de Dadaocheng', 'ขบวนพิเศษเทศกาลพลุต้าเต้าเฉิง', 'Navette feu d’artifice de Dadaocheng', 'رحلة خاصة لألعاب داداوتشنغ النارية', 'Especial fogos de Dadaocheng'),
    gotoEff('daqiaotou')
  ),
  'tp-news-14': makeCard(
    loc13('반차오 크리스마스 축제', 'Banqiao Christmasland', '板橋クリスマスランド', '板桥圣诞城', '板橋耶誕城', 'Рождественский городок в Баньцяо', 'Weihnachtsland Banqiao', 'बानचियाओ क्रिसमस उत्सव', 'Navidad en Banqiao', 'เทศกาลคริสต์มาสป่านเฉียว', 'Noël à Banqiao', 'مهرجان الميلاد في بانتشياو', 'Natal em Banqiao'),
    gotoEff('banqiao')
  ),
  'tp-news-15': makeCard(
    loc13('타이베이 도시철도 협의회 분담금', 'Taipei Rail Council Dues', '台北都市鉄道協議会分担金', '台北轨道协议会分担金', '台北軌道協議會分擔金', 'Взнос в совет железных дорог Тайбэя', 'Beitrag zum Bahnrat Taipeh', 'ताइपे रेल परिषद शुल्क', 'Cuota del consejo ferroviario de Taipéi', 'ค่าบำรุงสภารถไฟไทเป', 'Cotisation du conseil ferroviaire de Taipei', 'رسوم مجلس سكك تايبيه', 'Contribuição ao conselho ferroviário de Taipé'),
    payEachEff(50)
  ),
  'tp-news-16': makeCard(
    loc13('회생 제동 에너지 절감 상금', 'Regenerative Braking Energy Award', '回生ブレーキ省エネ賞', '再生制动节能奖金', '再生煞車節能獎金', 'Премия за рекуперативное торможение', 'Energiepreis für Rekuperation', 'पुनर्योजी ब्रेकिंग ऊर्जा पुरस्कार', 'Premio de energía por frenado regenerativo', 'รางวัลประหยัดพลังงานจากเบรกคืนพลังงาน', 'Prix énergie du freinage régénératif', 'جائزة الطاقة للكبح المتجدد', 'Prêmio de energia por frenagem regenerativa'),
    cashEff(150)
  ),
  'tp-notice-1': makeCard(
    loc13('통근 정기권 보조금 정산', 'Commuter Pass Subsidy', '通勤定期券補助金精算', '通勤月票补贴结算', '通勤月票補貼結算', 'Субсидия на проездные', 'Zuschuss für Pendlerkarten', 'यात्री पास सब्सिडी निपटान', 'Subsidio al abono de transporte', 'สรุปเงินอุดหนุนบัตรโดยสารรายเดือน', 'Subvention des abonnements', 'تسوية دعم بطاقات التنقل الشهرية', 'Subsídio do passe mensal'),
    EFF.settle
  ),
  'tp-notice-2': makeCard(
    loc13('교통카드 정산 오류 환급', 'Smartcard Clearing Refund', 'ICカード精算誤差還付', '交通卡清算误差退还', '交通卡清算誤差退還', 'Возврат по ошибке клиринга карт', 'Rückerstattung der Fahrkartenabrechnung', 'स्मार्टकार्ड निपटान रिफ़ंड', 'Devolución por ajuste de tarjeta de transporte', 'คืนเงินปรับปรุงระบบบัตรโดยสาร', 'Remboursement d’erreur de compensation', 'استرداد خطأ تسوية بطاقة النقل', 'Reembolso de acerto do bilhete eletrônico'),
    cashEff(200)
  ),
  'tp-notice-3': makeCard(
    loc13('에스컬레이터 긴급 수리', 'Emergency Escalator Repair', 'エスカレーター緊急修理', '自动扶梯紧急维修', '電扶梯緊急維修', 'Срочный ремонт эскалаторов', 'Notfall-Rolltreppenreparatur', 'एस्केलेटर आपातकालीन मरम्मत', 'Reparación urgente de escaleras mecánicas', 'ซ่อมบันไดเลื่อนฉุกเฉิน', 'Réparation urgente d’escalators', 'إصلاح طارئ للسلالم المتحركة', 'Reparo urgente de escadas rolantes'),
    cashEff(-50)
  ),
  'tp-notice-4': makeCard(
    loc13('역사 상가 임대 수익 정산', 'Station Arcade Rent Payout', '駅構内店舗賃料収入', '站内商铺租金收益', '站內商舖租金收益', 'Доход от аренды в вестибюлях', 'Mieteinnahmen der Bahnhofsläden', 'स्टेशन दुकान किराया आय', 'Cobro de alquileres en locales de estación', 'รายได้ค่าเช่าร้านค้าในสถานี', 'Revenus locatifs des galeries de station', 'عوائد إيجار متاجر المحطات', 'Receita de aluguel das lojas nas estações'),
    cashEff(50)
  ),
  'tp-notice-5': makeCard(
    loc13('긴급 운행 재개 통지', 'Emergency Service Resume Notice', '緊急運行再開通知', '紧急复运通知', '緊急復運通知', 'Уведомление о возобновлении движения', 'Eilbescheid zur Wiederaufnahme', 'आपातकालीन सेवा बहाली सूचना', 'Resolución de reanudación inmediata', 'ประกาศกลับมาเดินรถฉุกเฉิน', 'Avis de reprise d’urgence du service', 'إشعار استئناف طارئ للخدمة', 'Aviso de retomada imediata do serviço'),
    EFF.freeCard
  ),
  'tp-notice-6': makeCard(
    loc13('안전 감독 시정 명령', 'Safety Regulator Corrective Order', '安全監督是正命令', '安全监管整改令', '安全監管整改令', 'Предписание надзора по безопасности', 'Sicherheitsauflage der Aufsicht', 'सुरक्षा नियामक सुधार आदेश', 'Orden correctiva de inspección técnica', 'คำสั่งแก้ไขจากหน่วยงานความปลอดภัย', 'Injonction de l’autorité de sécurité', 'أمر تصحيحي من هيئة السلامة', 'Ordem corretiva da fiscalização'),
    EFF.jail
  ),
  'tp-notice-7': makeCard(
    loc13('타이베이 마라톤 공동 수송', 'Taipei Marathon Joint Charter', '台北マラソン共同輸送', '台北马拉松联合疏运', '台北馬拉松聯合疏運', 'Совместная перевозка на Тайбэйском марафоне', 'Gemeinschaftsfahrt Taipeh-Marathon', 'ताइपे मैराथन संयुक्त परिवहन', 'Operativo conjunto Maratón de Taipéi', 'เดินรถร่วมงานไทเปมาราธอน', 'Transport conjoint du marathon de Taipei', 'نقل مشترك لماراثون تايبيه', 'Operação conjunta da Maratona de Taipé'),
    collectEachEff(50)
  ),
  'tp-notice-8': makeCard(
    loc13('친환경 전기 운행 세금 환급', 'Solar-Powered Rail Tax Rebate', '太陽光電力運行税還付', '光伏绿电运营退税', '光電綠能營運退稅', 'Налоговый вычет за солнечную тягу', 'Steuerrabatt für Solarstrom-Betrieb', 'सौर ऊर्जा रेल कर छूट', 'Rebaja tributaria por energía solar', 'คืนภาษีเดินรถด้วยพลังงานแสงอาทิตย์', 'Crédit d’impôt traction solaire', 'خصم ضريبي للتشغيل بالطاقة الشمسية', 'Restituição fiscal por energia solar'),
    cashEff(20)
  ),
  'tp-notice-9': makeCard(
    loc13('지하철 개통 기념일', 'Metro Opening Anniversary', '捷運開業記念日', '捷运通车纪念日', '捷運通車紀念日', 'Годовщина открытия метро', 'Jahrestag der Metro-Eröffnung', 'मेट्रो उद्घाटन वर्षगाँठ', 'Aniversario de inauguración del metro', 'วันครบรอบเปิดเดินรถไฟฟ้า', 'Anniversaire d’ouverture du métro', 'ذكرى افتتاح المترو', 'Aniversário de inauguração do metrô'),
    collectEachEff(10)
  ),
  'tp-notice-10': makeCard(
    loc13('철도 보험 만기 수령', 'Railway Insurance Maturity', '鉄道保険満期金', '铁路保险到期赔付', '鐵路保險到期理賠', 'Выплата по железнодорожной страховке', 'Auszahlung der Bahnversicherung', 'रेलवे बीमा परिपक्वता राशि', 'Vencimiento de seguro ferroviario', 'รับเงินครบกำหนดประกันรถไฟ', 'Échéance d’assurance ferroviaire', 'استحقاق تأمين السكك الحديدية', 'Vencimento de seguro ferroviário'),
    cashEff(100)
  ),
  'tp-notice-11': makeCard(
    loc13('지하 환기 설비 전면 교체', 'Tunnel Ventilation Overhaul', '地下換気設備全面更新', '地下隧道通风系统大修', '地下隧道通風系統大修', 'Замена тоннельной вентиляции', 'Erneuerung der Tunnelbelüftung', 'सुरंग वेंटिलेशन का पूर्ण नवीनीकरण', 'Renovación de ventilación en túneles', 'ปรับปรุงระบบระบายอากาศในอุโมงค์', 'Rénovation de la ventilation des tunnels', 'تجديد نظام تهوية الأنفاق', 'Reforma da ventilação dos túneis'),
    cashEff(-100)
  ),
  'tp-notice-12': makeCard(
    loc13('기관사 안전 교육 비용', 'Driver Safety Training Fee', '運転士安全研修費', '列车司机安全培训费', '列車司機安全培訓費', 'Обучение машинистов безопасности', 'Sicherheitslehrgang für Fahrer', 'चालक सुरक्षा प्रशिक्षण शुल्क', 'Capacitación de seguridad para conductores', 'ค่าอบรมความปลอดภัยพนักงานขับรถ', 'Formation sécurité des conducteurs', 'تكلفة تدريب السائقين على السلامة', 'Treinamento de segurança para condutores'),
    cashEff(-50)
  ),
  'tp-notice-13': makeCard(
    loc13('역사 공공 미술 후원금', 'Station Public Art Grant', '駅パブリックアート助成金', '车站公共艺术赞助金', '車站公共藝術贊助金', 'Грант на искусство в метро', 'Förderung für Bahnhofskunst', 'स्टेशन सार्वजनिक कला अनुदान', 'Aporte cultural para arte público en estaciones', 'ทุนสนับสนุนศิลปะสาธารณะในสถานี', 'Subvention pour l’art public en station', 'منحة للفن العام في المحطات', 'Patrocínio de arte pública nas estações'),
    cashEff(25)
  ),
  'tp-notice-14': makeCard(
    loc13('무장애 승강장 개선 명령', 'Accessibility Upgrade Order', 'バリアフリー改修命令', '无障碍站台改造令', '無障礙月台改造令', 'Приказ о безбарьерной среде', 'Anordnung für barrierefreie Bahnsteige', 'सुगम्यता सुधार आदेश', 'Orden de mejoras de accesibilidad universal', 'คำสั่งปรับปรุงชานชาลาเพื่อทุกคน', 'Mise aux normes d’accessibilité', 'أمر تحسين إمكانية الوصول', 'Ordem de melhoria de acessibilidade'),
    repairsEff(40, 115)
  ),
  'tp-notice-15': makeCard(
    loc13('아름다운 역 평가 2위', 'Station Design Award Runner-up', '美しい駅コンテスト2位', '最美车站评选第二名', '最美車站評選第二名', 'Второе место в конкурсе станций', 'Zweiter Platz beim Stationspreis', 'सबसे सुंदर स्टेशन में दूसरा स्थान', 'Segundo lugar en premio de diseño de estación', 'รางวัลรองชนะเลิศสถานีสวยงาม', 'Deuxième prix du design de station', 'المركز الثاني لجائزة أجمل محطة', 'Segundo lugar em prêmio de design de estação'),
    cashEff(10)
  ),
  'tp-notice-16': makeCard(
    loc13('대중교통 기금 반환', 'Public Transit Fund Refund', '公共交通基金返還', '公共交通基金返还', '公共交通基金返還', 'Возврат из транспортного фонда', 'Rückerstattung aus dem Verkehrsfonds', 'सार्वजनिक परिवहन कोष वापसी', 'Devolución del fondo de transporte público', 'คืนเงินกองทุนขนส่งสาธารณะ', 'Remboursement du fonds de transport', 'استرداد من صندوق النقل العام', 'Devolução do fundo de transporte público'),
    cashEff(100)
  ),
};

// ---- Italian (it) ---------------------------------------------------------------------------
// Added after the 13-locale positional helpers above, through id-keyed tables (see localeOverlay)
const IT_LINES: Record<string, string> = {
  RING: 'Anello di Taipei (Y·A·O·G)',
  OXZ: 'Linea Zhonghe–Xinlu (diramazione Xinzhuang)',
  APT: 'MRT dell’Aeroporto',
  BL: 'Linea Bannan',
  R: 'Linea Tamsui–Xinyi',
  G: 'Linea Songshan–Xindian',
  OS: 'Linea Zhonghe–Xinlu (diramazione Zhonghe)',
  BR: 'Linea Wenhu',
};

const IT_SEGMENTS: Record<string, string> = {
  SEG_Y: 'Linea Circolare',
  SEG_A: 'MRT dell’Aeroporto',
  SEG_O: 'Linea Zhonghe–Xinlu',
  SEG_G: 'Linea Songshan–Xindian',
};

const IT_ZONES: Record<string, string> = {
  A: 'Wenshan e Xindian',
  B: 'Xiulang e Jing’an',
  C: 'Zhonghe e Banqiao',
  D: 'Xinzhuang e Xinpu',
  E: 'Sanchong',
  F: 'Dadaocheng e Songjiang',
  G: 'Guting e Gongguan',
  H: 'Wanhua e Ximen',
  I: 'Zhongshan e Chengzhong',
  J: 'Neihu',
  K: 'Da’an e Fuxing',
  L: 'Xinyi e Nangang',
};

const IT_WATER: Record<string, string> = {
  tamsui: 'Fiume Tamsui',
  xindian: 'Fiume Xindian',
  keelung: 'Fiume Keelung',
  dahan: 'Fiume Dahan',
};

/** The official romanized names, with Italian for bridges, temples, halls and other descriptive names */
const IT_STATIONS: Record<string, string | readonly [string, string]> = {
  dapinglin: 'Dapinglin',
  xiulang_bridge: 'Ponte Xiulang',
  jingping: 'Jingping',
  jingan: 'Jing’an',
  zhonghe: 'Zhonghe',
  zhongyuan: 'Zhongyuan',
  banxin: 'Banxin',
  banqiao: 'Banqiao',
  xinpu_minsheng: ['Xinpu Minsheng', 'Xinpu · Xinpu Minsheng'],
  touqianzhuang: 'Touqianzhuang',
  new_taipei_industrial_park: ['Parco ind. Nuova Taipei', 'Parco industriale di Nuova Taipei'],
  sanchong: 'Sanchong',
  cailiao: 'Cailiao',
  taipei_bridge: 'Ponte di Taipei',
  daqiaotou: 'Daqiaotou',
  minquan_west_road: ['Minquan W. Rd.', 'Minquan West Road'],
  xingtian_temple: 'Tempio Xingtian',
  songjiang_nanjing: 'Songjiang Nanjing',
  zhongxiao_xinsheng: 'Zhongxiao Xinsheng',
  dongmen: 'Dongmen',
  guting: 'Guting',
  taipower_building: 'Palazzo Taipower',
  gongguan: 'Gongguan',
  wanlong: 'Wanlong',
  jingmei: 'Jingmei',
  taipei_main_station: 'Stazione centrale di Taipei',
  longshan_temple: 'Tempio Longshan',
  ximen: 'Ximen',
  beimen: 'Beimen',
  zhongshan: 'Zhongshan',
  ntu_hospital: ['Ospedale NTU', 'Ospedale dell’Università nazionale di Taiwan'],
  chiang_kai_shek_memorial_hall: 'Memoriale Chiang Kai-shek',
  daan: 'Daan',
  zhongxiao_fuxing: 'Zhongxiao Fuxing',
  nanjing_fuxing: 'Nanjing Fuxing',
  sun_yat_sen_memorial_hall: 'Memoriale Sun Yat-sen',
  taipei_city_hall: 'Municipio di Taipei',
  nangang: 'Nangang',
  nangang_exhibition_center: ['Expo Nangang', 'Centro esposizioni Nangang di Taipei'],
  songshan_airport: 'Aeroporto di Songshan',
  dazhi: 'Dazhi',
  xihu: 'Xihu',
  neihu: 'Neihu',
  donghu: 'Donghu',
  shisizhang: 'Shisizhang',
  qiaohe: 'Qiaohe',
  xingfu: 'Xingfu',
  zhongshan_elementary_school: 'Scuola elementare Zhongshan',
  xianse_temple: 'Tempio Xianse',
  jiangzicui: 'Jiangzicui',
  shandao_temple: 'Tempio Shandao',
  shuanglian: 'Shuanglian',
  xiaonanmen: 'Xiaonanmen',
  dingxi: 'Dingxi',
  yongan_market: 'Mercato Yongan',
  daan_park: 'Parco Daan',
  zhongxiao_dunhua: 'Zhongxiao Dunhua',
  yongchun: 'Yongchun',
  houshanpi: 'Houshanpi',
  kunyang: 'Kunyang',
  zhongshan_junior_high_school: 'Scuola media Zhongshan',
  jiannan_road: 'Jiannan Rd.',
  gangqian: 'Gangqian',
  wende: 'Wende',
  dahu_park: 'Parco Dahu',
  huzhou: 'Huzhou',
  nangang_software_park: 'Parco del software di Nangang',
};

/** Amounts in the map's currency-unit style (en "50B", it "50 mld") */
const IT_CARDS: Record<string, readonly [string, string]> = {
  'tp-news-1': ['Servizio notturno per la Festa delle Lanterne', 'Ricevi subito un incasso tariffario extra.'],
  'tp-news-2': ['Esodo per il Capodanno lunare', "Vai alla Stazione centrale di Taipei. Se ha un operatore, paga il canone d'uso."],
  'tp-news-3': ['Spettacoli di strada nel fine settimana a Ximending', "Vai a Ximen. Se ha un operatore, paga il canone d'uso."],
  'tp-news-4': ['Allerta tifone', "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso."],
  'tp-news-5': ['Rallentamenti per le piogge della stagione delle prugne', "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso."],
  'tp-news-6': ['Processione della festa del tempio', "Vai all'attrazione più vicina. Se ha un operatore, paga la somma dei dadi × 10."],
  'tp-news-7': ['Concessioni commerciali a Xinyi', 'Ricevi 50 mld.'],
  'tp-news-8': ['Permesso temporaneo di ripresa', 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.'],
  'tp-news-9': ['Inversione di marcia per un controllo dei segnali a Guting', 'Torna indietro di 3 stazioni lungo il percorso fatto.'],
  'tp-news-10': ["Ispezione sismica d'emergenza dei binari", 'Servizio sospeso.'],
  'tp-news-11': ['Adeguamento sismico su tutta la rete', 'Paga 25 mld per livello di impianto e 100 mld per complesso.'],
  'tp-news-12': ['Multa per sovraffollamento nei corridoi di interscambio', 'Paga 15 mld.'],
  'tp-news-13': ['Treno speciale per i fuochi di Dadaocheng', "Vai a Daqiaotou. Se ha un operatore, paga il canone d'uso."],
  'tp-news-14': ['Villaggio di Natale di Banqiao', "Vai a Banqiao. Se ha un operatore, paga il canone d'uso."],
  'tp-news-15': ['Quote del Consiglio ferroviario di Taipei', 'Paga 50 mld a ciascun altro operatore.'],
  'tp-news-16': ['Premio energetico per la frenata rigenerativa', 'Ricevi 150 mld.'],
  'tp-notice-1': ['Contributo agli abbonamenti dei pendolari', 'Ricevi subito un incasso tariffario extra.'],
  'tp-notice-2': ['Rimborso dalla compensazione della smartcard', 'Ricevi 200 mld.'],
  'tp-notice-3': ['Riparazione urgente delle scale mobili', 'Paga 50 mld.'],
  'tp-notice-4': ['Proventi degli affitti delle gallerie commerciali in stazione', 'Ricevi 50 mld.'],
  'tp-notice-5': ['Avviso di ripresa immediata del servizio', 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.'],
  'tp-notice-6': ["Ordine correttivo dell'autorità di sicurezza", 'Servizio sospeso.'],
  'tp-notice-7': ['Servizio congiunto per la maratona di Taipei', 'Ricevi 50 mld da ciascun altro operatore.'],
  'tp-notice-8': ['Sgravio fiscale per la ferrovia a energia solare', 'Ricevi 20 mld.'],
  'tp-notice-9': ["Anniversario dell'inaugurazione della metropolitana", 'Ricevi 10 mld da ciascun altro operatore.'],
  'tp-notice-10': ['Scadenza della polizza assicurativa ferroviaria', 'Ricevi 100 mld.'],
  'tp-notice-11': ['Revisione della ventilazione delle gallerie', 'Paga 100 mld.'],
  'tp-notice-12': ['Corso di sicurezza per i conducenti', 'Paga 50 mld.'],
  'tp-notice-13': ["Contributo per l'arte pubblica nelle stazioni", 'Ricevi 25 mld.'],
  'tp-notice-14': ["Ordine di miglioramento dell'accessibilità", 'Paga 40 mld per livello di impianto e 115 mld per complesso.'],
  'tp-notice-15': ['Secondo posto al premio di design delle stazioni', 'Ricevi 10 mld.'],
  'tp-notice-16': ['Rimborso dal fondo per il trasporto pubblico', 'Ricevi 100 mld.'],
};

addLocaleText(TAIPEI_LINE_I18N, 'it', IT_LINES, 'taipei');
addLocaleText(TAIPEI_SEGMENT_I18N, 'it', IT_SEGMENTS, 'taipei');
addLocaleText(TAIPEI_ZONE_I18N, 'it', IT_ZONES, 'taipei');
addLocaleText(TAIPEI_WATER_I18N, 'it', IT_WATER, 'taipei');
addLocaleStationNames(TAIPEI_STATION_I18N, 'it', IT_STATIONS, 'taipei');
addLocaleCards(TAIPEI_CARD_I18N, 'it', IT_CARDS, 'taipei');
