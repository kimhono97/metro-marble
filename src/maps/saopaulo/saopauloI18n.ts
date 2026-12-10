import { BgmAct, CityOperatorNames, LocaleCode, LocalizedText } from '../../core/types';
import { addLocaleCards, addLocaleStationNames, addLocaleText } from '../localeOverlay';

/** Every locale of the São Paulo map, in the order the positional helpers below take them */
const LOCALES = ['ko', 'en', 'ja', 'zh-CN', 'zh-TW', 'ru', 'de', 'hi', 'es', 'th', 'fr', 'ar', 'pt'] as const satisfies readonly LocaleCode[];

/** One string per locale, in `LOCALES` order (ko … pt) */
type L13 = [string, string, string, string, string, string, string, string, string, string, string, string, string];

export const SAOPAULO_MAP_I18N: LocalizedText<{
  name: string;
  subtitle: string;
  currencyUnit?: string;
}> = {
  ko: { name: '상파울루', subtitle: '4·9·5·1호선 순환 링 + 2·3·10·17호선 · 41개 역', currencyUnit: '억' },
  en: { name: 'São Paulo', subtitle: 'Lines 4 · 9 · 5 · 1 Ring + Lines 2, 3, 10 & 17 · 41 Stations', currencyUnit: 'M' },
  ja: { name: 'サンパウロ', subtitle: '4・9・5・1号線環状リング + 2・3・10・17号線 · 41駅', currencyUnit: '億' },
  'zh-CN': { name: '圣保罗', subtitle: '4·9·5·1号线环线 + 2·3·10·17号线 · 41座车站', currencyUnit: '亿' },
  'zh-TW': { name: '聖保羅', subtitle: '4·9·5·1號線環線 + 2·3·10·17號線 · 41座車站', currencyUnit: '億' },
  ru: { name: 'Сан-Паулу', subtitle: 'Кольцо из линий 4 · 9 · 5 · 1 + линии 2, 3, 10 и 17 · 41 станции', currencyUnit: 'млн' },
  de: { name: 'São Paulo', subtitle: 'Ring der Linien 4 · 9 · 5 · 1 + Linien 2, 3, 10 & 17 · 41 Stationen', currencyUnit: 'Mio.' },
  hi: { name: 'साओ पाउलो', subtitle: 'लाइन 4 · 9 · 5 · 1 रिंग + लाइन 2, 3, 10 और 17 · 41 स्टेशन', currencyUnit: 'करोड़' },
  es: { name: 'São Paulo', subtitle: 'Anillo de las Líneas 4 · 9 · 5 · 1 + Líneas 2, 3, 10 y 17 · 41 estaciones', currencyUnit: 'M' },
  th: { name: 'เซาเปาลู', subtitle: 'วงแหวนสาย 4 · 9 · 5 · 1 + สาย 2, 3, 10 และ 17 · 41 สถานี', currencyUnit: 'ล้าน' },
  fr: { name: 'São Paulo', subtitle: 'Anneau des lignes 4 · 9 · 5 · 1 + lignes 2, 3, 10 et 17 · 41 stations', currencyUnit: 'M' },
  ar: { name: 'ساو باولو', subtitle: 'حلقة الخطوط 4 · 9 · 5 · 1 + الخطوط 2 و3 و10 و17 · 41 محطة', currencyUnit: 'مليون' },
  pt: { name: 'São Paulo', subtitle: 'Anel das Linhas 4 · 9 · 5 · 1 + Linhas 2, 3, 10 e 17 · 41 estações', currencyUnit: 'mi' },
  it: { name: 'San Paolo', subtitle: 'Anello delle linee 4 · 9 · 5 · 1 + linee 2, 3, 10 e 17 · 41 stazioni', currencyUnit: 'mln' },
};

// Strictly fictional operators (never Metrô, CPTM, Motiva, ViaQuatro, ViaMobilidade, Trivia, TIC
// Trens, Linha Uni, SPTrans, EMTU, Bilhete Único)
export const SAOPAULO_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = {
  ko: {
    defaultHuman: '가로아레일',
    defaultGuest: '이페익스프레스',
    aiPool: [
      '이페익스프레스', '사비아메트로', '아라우카리아선', '자부치카바레일',
      '투칸트랜짓', '파우브라질선', '고원전철', '벌새선',
      '재규어급행', '커피로드레일', '마타아틀란치카모빌리티', '이슬비도시운수',
    ],
  },
  en: {
    defaultHuman: 'Garoa Rail',
    defaultGuest: 'Ipê Express',
    aiPool: [
      'Ipê Express', 'Sabiá Metro', 'Araucária Line', 'Jabuticaba Rail',
      'Toucan Transit', 'Pau-Brasil Lines', 'Plateau Electric', 'Hummingbird Line',
      'Jaguar Express', 'Coffee Road Rail', 'Mata Atlântica Mobility', 'Drizzle City Transit',
    ],
  },
  ja: {
    defaultHuman: 'ガロア鉄道',
    defaultGuest: 'イペー急行',
    aiPool: [
      'イペー急行', 'サビアメトロ', 'アラウカリア線', 'ジャボチカバ鉄道',
      'トゥカーノ交通', 'パウ・ブラジル線', '高原電鉄', 'ハチドリ線',
      'ジャガー急行', 'コーヒー街道鉄道', 'マタ・アトランチカ運輸', '霧雨シティ交通',
    ],
  },
  'zh-CN': {
    defaultHuman: '加罗阿铁路',
    defaultGuest: '黄钟木快线',
    aiPool: [
      '黄钟木快线', '歌鸫地铁', '南洋杉线', '嘉宝果铁路',
      '巨嘴鸟捷运', '巴西红木线路', '高原电铁', '蜂鸟线',
      '美洲豹快线', '咖啡之路铁路', '大西洋森林运输', '雨雾城捷运',
    ],
  },
  'zh-TW': {
    defaultHuman: '加羅阿鐵路',
    defaultGuest: '黃鐘木快線',
    aiPool: [
      '黃鐘木快線', '歌鶇地鐵', '南洋杉線', '嘉寶果鐵路',
      '巨嘴鳥捷運', '巴西紅木線路', '高原電鐵', '蜂鳥線',
      '美洲豹快線', '咖啡之路鐵路', '大西洋森林運輸', '雨霧城捷運',
    ],
  },
  ru: {
    defaultHuman: 'Гароа Рейл',
    defaultGuest: 'Ипе Экспресс',
    aiPool: [
      'Ипе Экспресс', 'Сабиа Метро', 'Араукария Лайн', 'Жаботикаба Рейл',
      'Тукан Транзит', 'Пау-Бразил Лайнс', 'Плато Электро', 'Колибри Лайн',
      'Ягуар Экспресс', 'Кофе Роуд Рейл', 'Мата Атлантика Мобилити', 'Морось Сити Транзит',
    ],
  },
  de: {
    defaultHuman: 'Garoa-Bahn',
    defaultGuest: 'Ipê Express',
    aiPool: [
      'Ipê Express', 'Sabiá Metro', 'Araukarien-Linie', 'Jabuticaba-Bahn',
      'Tukan Transit', 'Pau-Brasil-Linien', 'Hochland Elektrisch', 'Kolibri-Linie',
      'Jaguar Express', 'Kaffeestraßen-Bahn', 'Mata Atlântica Mobilität', 'Nieselstadt Verkehr',
    ],
  },
  hi: {
    defaultHuman: 'गारोआ रेल',
    defaultGuest: 'इपे एक्सप्रेस',
    aiPool: [
      'इपे एक्सप्रेस', 'सबिया मेट्रो', 'अराउकेरिया लाइन', 'जबुतिकाबा रेल',
      'टूकन ट्रांज़िट', 'पाउ-ब्रासील लाइन्स', 'पठार इलेक्ट्रिक', 'हमिंगबर्ड लाइन',
      'जगुआर एक्सप्रेस', 'कॉफ़ी रोड रेल', 'माता अटलांटिका मोबिलिटी', 'ड्रिज़ल सिटी ट्रांज़िट',
    ],
  },
  es: {
    defaultHuman: 'Ferrocarril Garoa',
    defaultGuest: 'Ipê Expreso',
    aiPool: [
      'Ipê Expreso', 'Metro Sabiá', 'Línea Araucaria', 'Ferrocarril Jabuticaba',
      'Tucán Tránsito', 'Líneas Palo Brasil', 'Altiplano Eléctrico', 'Línea Colibrí',
      'Jaguar Expreso', 'Ferrocarril Ruta del Café', 'Mata Atlántica Movilidad', 'Llovizna Tránsito',
    ],
  },
  th: {
    defaultHuman: 'กาโรอาเรล',
    defaultGuest: 'อีเปเอ็กซ์เพรส',
    aiPool: [
      'อีเปเอ็กซ์เพรส', 'ซาบีอาเมโทร', 'อาเราการีอาไลน์', 'จาบูติกาบาเรล',
      'ทูแคนทรานซิต', 'เปาบราซิลไลน์ส', 'เพลโตอิเล็กทริก', 'ฮัมมิงเบิร์ดไลน์',
      'จากัวร์เอ็กซ์เพรส', 'คอฟฟีโรดเรล', 'มาตาแอตแลนติกาโมบิลิตี', 'ดริซเซิลซิตีทรานซิต',
    ],
  },
  fr: {
    defaultHuman: 'Rail de la Garoa',
    defaultGuest: 'Ipê Express',
    aiPool: [
      'Ipê Express', 'Métro Sabiá', 'Ligne Araucaria', 'Rail Jabuticaba',
      'Toucan Transit', 'Lignes Pau-Brasil', 'Plateau Électrique', 'Ligne Colibri',
      'Jaguar Express', 'Rail de la Route du café', 'Mata Atlântica Mobilité', 'Bruine Transit',
    ],
  },
  ar: {
    defaultHuman: 'سكك غاروا',
    defaultGuest: 'إيبي السريع',
    aiPool: [
      'إيبي السريع', 'مترو سابيا', 'خط الأروكاريا', 'سكك جابوتيكابا',
      'الطوقان للنقل', 'خطوط باو برازيل', 'كهرباء الهضبة', 'خط الطنان',
      'الجاغوار السريع', 'سكة طريق البن', 'ماتا أتلانتيكا للتنقل', 'الرذاذ للنقل',
    ],
  },
  pt: {
    defaultHuman: 'Ferrovia Garoa',
    defaultGuest: 'Expresso Ipê',
    aiPool: [
      'Expresso Ipê', 'Metrô Sabiá', 'Linha Araucária', 'Ferrovia Jabuticaba',
      'Tucano Transportes', 'Linhas Pau-Brasil', 'Elétrica do Planalto', 'Linha Beija-Flor',
      'Expresso Onça', 'Ferrovia do Café', 'Mata Atlântica Mobilidade', 'Garoa Transportes',
    ],
  },
  it: {
    defaultHuman: 'Ferrovia Garoa',
    defaultGuest: 'Ipê Express',
    aiPool: [
      'Ipê Express', 'Metro Sabiá', 'Linea Araucaria', 'Ferrovia Jabuticaba',
      'Tucano Trasporti', 'Linee Pau-Brasil', 'Altopiano Elettrico', 'Linea Colibrì',
      'Giaguaro Express', 'Ferrovia della Via del Caffè', 'Mata Atlântica Mobilità', 'Pioviggine Trasporti',
    ],
  },
};

export const SAOPAULO_BGM_ACT_STYLES: LocalizedText<Record<BgmAct, string>> = {
  ko: { A: '삼바 파울리스타·쇼루', B: '보사노바 일렉트로니카', C: '바테리아 × 보사' },
  en: { A: 'Samba Paulista · Choro', B: 'Bossa Electronica', C: 'Bateria × Bossa' },
  ja: { A: 'サンバ・パウリスタ · ショーロ', B: 'ボサ・エレクトロニカ', C: 'バテリア × ボサ' },
  'zh-CN': { A: '圣保罗桑巴 · 肖罗', B: '电子波萨诺瓦', C: '桑巴鼓队 × 波萨' },
  'zh-TW': { A: '聖保羅森巴 · 肖羅', B: '電子巴薩諾瓦', C: '森巴鼓隊 × 巴薩' },
  ru: { A: 'Самба паулиста · шоро', B: 'Босса-электроника', C: 'Батерия × босса' },
  de: { A: 'Samba Paulista · Choro', B: 'Bossa Electronica', C: 'Bateria × Bossa' },
  hi: { A: 'साम्बा पाउलिस्ता · शोरो', B: 'बोसा इलेक्ट्रॉनिका', C: 'बातेरिया × बोसा' },
  es: { A: 'Samba paulista · choro', B: 'Bossa electrónica', C: 'Batería × bossa' },
  th: { A: 'แซมบาเปาลิสตา · โชรู', B: 'บอสซาอิเล็กทรอนิกา', C: 'บาเตเรีย × บอสซา' },
  fr: { A: 'Samba paulista · choro', B: 'Bossa électronique', C: 'Bateria × bossa' },
  ar: { A: 'سامبا باوليستا · شورو', B: 'بوسا إلكترونية', C: 'باتيريا × بوسا' },
  pt: { A: 'Samba paulista · choro', B: 'Bossa eletrônica', C: 'Bateria × bossa' },
  it: { A: 'Samba paulista · choro', B: 'Bossa elettronica', C: 'Bateria × bossa' },
};

/** `values` in `LOCALES` order (ko … pt) */
const loc13 = (values: L13): LocalizedText<string> => {
  const out: LocalizedText<string> = {};
  LOCALES.forEach((loc, i) => {
    out[loc] = values[i];
  });
  return out;
};

/** The lines as the Metrô and CPTM sign them: number and colour (Linha 4-Amarela, …) */
const LINE_NAMES = {
  l1: loc13(['1호선 아줄', 'Line 1-Blue', '1号線ブルー', '1号线(蓝线)', '1號線(藍線)', 'Линия 1 (Синяя)', 'Linie 1-Blau', 'लाइन 1-ब्लू', 'Línea 1-Azul', 'สาย 1 สีน้ำเงิน', 'Ligne 1-Bleue', 'الخط 1 الأزرق', 'Linha 1-Azul']),
  l2: loc13(['2호선 베르지', 'Line 2-Green', '2号線グリーン', '2号线(绿线)', '2號線(綠線)', 'Линия 2 (Зелёная)', 'Linie 2-Grün', 'लाइन 2-ग्रीन', 'Línea 2-Verde', 'สาย 2 สีเขียว', 'Ligne 2-Verte', 'الخط 2 الأخضر', 'Linha 2-Verde']),
  l3: loc13(['3호선 베르멜랴', 'Line 3-Red', '3号線レッド', '3号线(红线)', '3號線(紅線)', 'Линия 3 (Красная)', 'Linie 3-Rot', 'लाइन 3-रेड', 'Línea 3-Roja', 'สาย 3 สีแดง', 'Ligne 3-Rouge', 'الخط 3 الأحمر', 'Linha 3-Vermelha']),
  l4: loc13(['4호선 아마렐라', 'Line 4-Yellow', '4号線イエロー', '4号线(黄线)', '4號線(黃線)', 'Линия 4 (Жёлтая)', 'Linie 4-Gelb', 'लाइन 4-येलो', 'Línea 4-Amarilla', 'สาย 4 สีเหลือง', 'Ligne 4-Jaune', 'الخط 4 الأصفر', 'Linha 4-Amarela']),
  l5: loc13(['5호선 릴라스', 'Line 5-Lilac', '5号線ライラック', '5号线(淡紫线)', '5號線(淡紫線)', 'Линия 5 (Сиреневая)', 'Linie 5-Lila', 'लाइन 5-लाइलैक', 'Línea 5-Lila', 'สาย 5 สีม่วงอ่อน', 'Ligne 5-Lilas', 'الخط 5 الليلكي', 'Linha 5-Lilás']),
  l9: loc13(['9호선 이스메랄다', 'Line 9-Emerald', '9号線エメラルド', '9号线(翡翠线)', '9號線(翡翠線)', 'Линия 9 (Изумрудная)', 'Linie 9-Smaragd', 'लाइन 9-एमराल्ड', 'Línea 9-Esmeralda', 'สาย 9 สีมรกต', 'Ligne 9-Émeraude', 'الخط 9 الزمردي', 'Linha 9-Esmeralda']),
  l10: loc13(['10호선 투르케자', 'Line 10-Turquoise', '10号線ターコイズ', '10号线(青绿线)', '10號線(青綠線)', 'Линия 10 (Бирюзовая)', 'Linie 10-Türkis', 'लाइन 10-टर्क्वॉइज़', 'Línea 10-Turquesa', 'สาย 10 สีฟ้าคราม', 'Ligne 10-Turquoise', 'الخط 10 الفيروزي', 'Linha 10-Turquesa']),
  l17: loc13(['17호선 오루', 'Line 17-Gold', '17号線ゴールド', '17号线(金线)', '17號線(金線)', 'Линия 17 (Золотая)', 'Linie 17-Gold', 'लाइन 17-गोल्ड', 'Línea 17-Oro', 'สาย 17 สีทอง', 'Ligne 17-Or', 'الخط 17 الذهبي', 'Linha 17-Ouro']),
};

export const SAOPAULO_LINE_I18N: Record<string, LocalizedText<string>> = {
  RING: loc13([
    '순환 링(4·9·5·1호선)',
    'Ring (Lines 4 · 9 · 5 · 1)',
    '環状リング(4・9・5・1号線)',
    '环线(4·9·5·1号线)',
    '環線(4·9·5·1號線)',
    'Кольцо (линии 4 · 9 · 5 · 1)',
    'Ring (Linien 4 · 9 · 5 · 1)',
    'रिंग (लाइन 4 · 9 · 5 · 1)',
    'Anillo (Líneas 4 · 9 · 5 · 1)',
    'วงแหวน (สาย 4 · 9 · 5 · 1)',
    'Anneau (lignes 4 · 9 · 5 · 1)',
    'الحلقة (الخطوط 4 · 9 · 5 · 1)',
    'Anel (Linhas 4 · 9 · 5 · 1)',
  ]),
  // Linha 2 is drawn as two lines (its Paraíso – Ana Rosa stretch runs on the ring) under one name
  L2: LINE_NAMES.l2,
  L2E: LINE_NAMES.l2,
  L3: LINE_NAMES.l3,
  L10: LINE_NAMES.l10,
  L17: LINE_NAMES.l17,
};

// The four lines the ring is stitched from
export const SAOPAULO_SEGMENT_I18N: Record<string, LocalizedText<string>> = {
  l4: LINE_NAMES.l4,
  l9: LINE_NAMES.l9,
  l5: LINE_NAMES.l5,
  l1: LINE_NAMES.l1,
};

export const SAOPAULO_WATER_I18N: Record<string, LocalizedText<string>> = {
  pinheiros: loc13(['피녜이루스 강', 'Pinheiros River', 'ピニェイロス川', '皮涅罗斯河', '皮涅羅斯河', 'Река Пиньейрус', 'Rio Pinheiros', 'पिन्येइरोस नदी', 'Río Pinheiros', 'แม่น้ำปิเญย์รูส', 'Rio Pinheiros', 'نهر بينييروس', 'Rio Pinheiros']),
  tamanduatei: loc13(['타만두아테이 강', 'Tamanduateí River', 'タマンドゥアテイ川', '塔曼杜阿泰河', '塔曼杜阿泰河', 'Река Тамандуатеи', 'Rio Tamanduateí', 'तमांदुआतेई नदी', 'Río Tamanduateí', 'แม่น้ำตามันดูอาเตย์', 'Rio Tamanduateí', 'نهر تاماندواتي', 'Rio Tamanduateí']),
};

export const SAOPAULO_ZONE_I18N: Record<string, LocalizedText<string>> = {
  A: loc13(['모오카·이피랑가', 'Mooca · Ipiranga', 'モオカ · イピランガ', '莫卡·伊皮兰加', '莫卡·伊皮蘭加', 'Моока · Ипиранга', 'Mooca · Ipiranga', 'मोओका · इपिरांगा', 'Mooca · Ipiranga', 'โมโอกา · อีปีรังกา', 'Mooca · Ipiranga', 'موكا · إيبيرانغا', 'Mooca · Ipiranga']),
  B: loc13(['사코망', 'Sacomã', 'サコマン', '萨科马', '薩科馬', 'Сакоман', 'Sacomã', 'साकोमाँ', 'Sacomã', 'ซาโกมัง', 'Sacomã', 'ساكوما', 'Sacomã']),
  C: loc13(['바하 푼다', 'Barra Funda', 'バーハ・フンダ', '巴拉丰达', '巴拉豐達', 'Барра-Фунда', 'Barra Funda', 'बाहा फ़ुंदा', 'Barra Funda', 'บาฮาฟุนดา', 'Barra Funda', 'بارا فوندا', 'Barra Funda']),
  D: loc13(['센트루', 'Centro', 'セントロ(旧市街)', '市中心(老城区)', '市中心(舊城區)', 'Центр', 'Centro', 'सेंट्रो (पुराना शहर)', 'Centro', 'เซ็นตรู (ย่านเมืองเก่า)', 'Centro', 'وسط المدينة', 'Centro']),
  E: loc13(['리베르다지', 'Liberdade', 'リベルダージ', '自由区', '自由區', 'Либердади', 'Liberdade', 'लिबरदाजी', 'Liberdade', 'ลิเบร์ดาจี', 'Liberdade', 'ليبردادي', 'Liberdade']),
  F: loc13(['산투 아마루', 'Santo Amaro', 'サント・アマーロ', '圣阿马罗', '聖阿馬羅', 'Санту-Амару', 'Santo Amaro', 'सांतू अमारू', 'Santo Amaro', 'ซันตูอามารู', 'Santo Amaro', 'سانتو أمارو', 'Santo Amaro']),
  G: loc13(['브루클린·캄푸 벨루', 'Brooklin · Campo Belo', 'ブルックリン · カンポ・ベロ', '布鲁克林·坎波贝洛', '布魯克林·坎波貝洛', 'Бруклин · Кампу-Белу', 'Brooklin · Campo Belo', 'ब्रुकलिन · कैंपू बेलू', 'Brooklin · Campo Belo', 'บรูคลิน · กัมปูเบลู', 'Brooklin · Campo Belo', 'بروكلين · كامبو بيلو', 'Brooklin · Campo Belo']),
  H: loc13(['모에마', 'Moema', 'モエマ', '莫埃马', '莫埃馬', 'Моэма', 'Moema', 'मोएमा', 'Moema', 'โมเอมา', 'Moema', 'مويما', 'Moema']),
  I: loc13(['빌라 마리아나', 'Vila Mariana', 'ヴィラ・マリアナ', '玛丽安娜镇', '瑪麗安娜鎮', 'Вила-Мариана', 'Vila Mariana', 'विला मारियाना', 'Vila Mariana', 'วีลามารีอานา', 'Vila Mariana', 'فيلا ماريانا', 'Vila Mariana']),
  K: loc13(['이지에노폴리스·파울리스타', 'Higienópolis · Paulista', 'イジエノポリス · パウリスタ', '卫生城·保利斯塔', '衛生城·保利斯塔', 'Ижиенополис · Паулиста', 'Higienópolis · Paulista', 'इज़िएनोपोलिस · पाउलिस्ता', 'Higienópolis · Paulista', 'อีจีเอโนโปลิส · เปาลิสตา', 'Higienópolis · Paulista', 'هيجينوبوليس · باوليستا', 'Higienópolis · Paulista']),
  L: loc13(['파리아 리마·베히니', 'Faria Lima · Berrini', 'ファリア・リマ · ベヒーニ', '法里亚利马·贝里尼', '法里亞利馬·貝里尼', 'Фария Лима · Беррини', 'Faria Lima · Berrini', 'फ़ारिया लीमा · बेहीनी', 'Faria Lima · Berrini', 'ฟาเรียลีมา · เบฮีนี', 'Faria Lima · Berrini', 'فاريا ليما · بيريني', 'Faria Lima · Berrini']),
};

type StationText = LocalizedText<{ name: string; fullName?: string }>;

/** Helper to keep compact 13-locale station entries clean (names in `LOCALES` order, ko … pt) */
const st = (...names: L13): StationText => {
  const out: StationText = {};
  LOCALES.forEach((loc, i) => {
    out[loc] = { name: names[i] };
  });
  return out;
};

/** Adds 13-locale full names to an `st(...)` entry; a full name equal to the name is left out */
const full = (entry: StationText, ...fullNames: L13): StationText => {
  const out: StationText = {};
  LOCALES.forEach((loc, i) => {
    const name = entry[loc]?.name ?? '';
    out[loc] = fullNames[i] === name ? { name } : { name, fullName: fullNames[i] };
  });
  return out;
};

export const SAOPAULO_STATION_I18N: Record<string, StationText> = {
  // 41 Playable Cells — ring, Linha 4-Amarela
  luz: st('루스', 'Luz', 'ルス', '卢兹', '盧茲', 'Луз', 'Luz', 'लूज़', 'Luz', 'ลุซ', 'Luz', 'لوز', 'Luz'),
  republica: st('헤푸블리카', 'República', 'レプブリカ', '共和国', '共和國', 'Република', 'República', 'रेपुब्लिका', 'República', 'เรปูบลิกา', 'República', 'ريبوبليكا', 'República'),
  higienopolis: full(
    st('이지에노폴리스', 'Higienópolis', 'イジエノポリス', '卫生城', '衛生城', 'Ижиенополис', 'Higienópolis', 'इज़िएनोपोलिस', 'Higienópolis', 'อีจีเอโนโปลิส', 'Higienópolis', 'هيجينوبوليس', 'Higienópolis'),
    '이지에노폴리스-마켄지', 'Higienópolis-Mackenzie', 'イジエノポリス＝マッケンジー', '卫生城-麦肯锡', '衛生城-麥肯錫', 'Ижиенополис-Макензи', 'Higienópolis-Mackenzie', 'इज़िएनोपोलिस-मैकेंज़ी', 'Higienópolis-Mackenzie', 'อีจีเอโนโปลิส-แมกเคนซี', 'Higienópolis-Mackenzie', 'هيجينوبوليس-ماكنزي', 'Higienópolis-Mackenzie'
  ),
  paulista: full(
    st('파울리스타', 'Paulista', 'パウリスタ', '保利斯塔', '保利斯塔', 'Паулиста', 'Paulista', 'पाउलिस्ता', 'Paulista', 'เปาลิสตา', 'Paulista', 'باوليستا', 'Paulista'),
    '파울리스타·콘솔라상', 'Paulista · Consolação', 'パウリスタ · コンソラサン', '保利斯塔·孔索拉桑', '保利斯塔·孔索拉桑', 'Паулиста · Консоласан', 'Paulista · Consolação', 'पाउलिस्ता · कोंसोलासाओं', 'Paulista · Consolação', 'เปาลิสตา · กงโซลาเซา', 'Paulista · Consolação', 'باوليستا · كونسولاساو', 'Paulista · Consolação'
  ),
  oscar_freire: st('오스카르 프레이리', 'Oscar Freire', 'オスカー・フレイレ', '奥斯卡·费莱尔', '奧斯卡·費萊爾', 'Оскар Фрейре', 'Oscar Freire', 'ऑस्कर फ़्रेइरे', 'Oscar Freire', 'ออสการ์เฟรย์รี', 'Oscar Freire', 'أوسكار فريري', 'Oscar Freire'),
  faria_lima: st('파리아 리마', 'Faria Lima', 'ファリア・リマ', '法里亚·利马', '法里亞·利馬', 'Фария Лима', 'Faria Lima', 'फ़ारिया लीमा', 'Faria Lima', 'ฟาเรียลีมา', 'Faria Lima', 'فاريا ليما', 'Faria Lima'),
  pinheiros: st('피녜이루스', 'Pinheiros', 'ピニェイロス', '皮涅罗斯', '皮涅羅斯', 'Пиньейрус', 'Pinheiros', 'पिन्येइरोस', 'Pinheiros', 'ปิเญย์รูส', 'Pinheiros', 'بينييروس', 'Pinheiros'),
  // Cells — ring, Linha 9-Esmeralda
  cidade_jardim: st('시다지 자르징', 'Cidade Jardim', 'シダージ・ジャルジン', '花园城', '花園城', 'Сидажи-Жардин', 'Cidade Jardim', 'सिदाजी जार्जिं', 'Cidade Jardim', 'ซีดาจีจาร์จิง', 'Cidade Jardim', 'سيدادي جارديم', 'Cidade Jardim'),
  vila_olimpia: st('빌라 올림피아', 'Vila Olímpia', 'ヴィラ・オリンピア', '奥林匹亚镇', '奧林匹亞鎮', 'Вила-Олимпия', 'Vila Olímpia', 'विला ओलिंपिया', 'Vila Olímpia', 'วีลาโอลิมเปีย', 'Vila Olímpia', 'فيلا أوليمبيا', 'Vila Olímpia'),
  berrini: st('베히니', 'Berrini', 'ベヒーニ', '贝里尼', '貝里尼', 'Беррини', 'Berrini', 'बेहीनी', 'Berrini', 'เบฮีนี', 'Berrini', 'بيريني', 'Berrini'),
  morumbi: st('모룸비', 'Morumbi', 'モルンビ', '莫伦比', '莫倫比', 'Морумби', 'Morumbi', 'मोरुम्बी', 'Morumbi', 'โมรุมบี', 'Morumbi', 'مورومبي', 'Morumbi'),
  joao_dias: st('주앙 지아스', 'João Dias', 'ジョアン・ジアス', '若昂·迪亚斯', '若昂·迪亞斯', 'Жуан Диас', 'João Dias', 'जोआओ जियास', 'João Dias', 'โจเอาดีอัส', 'João Dias', 'جواو دياس', 'João Dias'),
  santo_amaro: st('산투 아마루', 'Santo Amaro', 'サント・アマーロ', '圣阿马罗', '聖阿馬羅', 'Санту-Амару', 'Santo Amaro', 'सांतू अमारू', 'Santo Amaro', 'ซันตูอามารู', 'Santo Amaro', 'سانتو أمارو', 'Santo Amaro'),
  // Cells — ring, Linha 5-Lilás
  largo_treze: st('라르구 트레지', 'Largo Treze', 'ラルゴ・トレーゼ', '十三广场', '十三廣場', 'Ларгу-Трези', 'Largo Treze', 'लार्गू त्रेज़ी', 'Largo Treze', 'ลาร์กูเตรซี', 'Largo Treze', 'لارغو تريزي', 'Largo Treze'),
  alto_boa_vista: st('아우투 다 보아 비스타', 'Alto da Boa Vista', 'アルト・ダ・ボア・ヴィスタ', '美景高地', '美景高地', 'Алту-да-Боа-Виста', 'Alto da Boa Vista', 'आल्तू दा बोआ विस्ता', 'Alto da Boa Vista', 'อาวตูดาโบอาวิสตา', 'Alto da Boa Vista', 'ألتو دا بوا فيستا', 'Alto da Boa Vista'),
  borba_gato: st('보르바 가투', 'Borba Gato', 'ボルバ・ガト', '博尔巴·加托', '博爾巴·加托', 'Борба Гату', 'Borba Gato', 'बोर्बा गातू', 'Borba Gato', 'บอร์บากาตู', 'Borba Gato', 'بوربا غاتو', 'Borba Gato'),
  campo_belo: st('캄푸 벨루', 'Campo Belo', 'カンポ・ベロ', '坎波贝洛', '坎波貝洛', 'Кампу-Белу', 'Campo Belo', 'कैंपू बेलू', 'Campo Belo', 'กัมปูเบลู', 'Campo Belo', 'كامبو بيلو', 'Campo Belo'),
  eucaliptos: st('에우칼립투스', 'Eucaliptos', 'エウカリプトス', '桉树', '桉樹', 'Эукалиптус', 'Eucaliptos', 'एउकालिप्तुस', 'Eucaliptos', 'เอวกาลิปตุส', 'Eucaliptos', 'أوكاليبتوس', 'Eucaliptos'),
  moema: st('모에마', 'Moema', 'モエマ', '莫埃马', '莫埃馬', 'Моэма', 'Moema', 'मोएमा', 'Moema', 'โมเอมา', 'Moema', 'مويما', 'Moema'),
  hospital_sp: st('상파울루 병원', 'Hospital São Paulo', 'サンパウロ病院', '圣保罗医院', '聖保羅醫院', 'Больница Сан-Паулу', 'Hospital São Paulo', 'साओ पाउलो अस्पताल', 'Hospital São Paulo', 'โรงพยาบาลเซาเปาลู', 'Hospital São Paulo', 'مستشفى ساو باولو', 'Hospital São Paulo'),
  santa_cruz: st('산타 크루스', 'Santa Cruz', 'サンタ・クルス', '圣克鲁斯', '聖克魯斯', 'Санта-Крус', 'Santa Cruz', 'सांता क्रूज़', 'Santa Cruz', 'ซันตากรุซ', 'Santa Cruz', 'سانتا كروز', 'Santa Cruz'),
  // Cells — ring, Linha 1-Azul
  vila_mariana: st('빌라 마리아나', 'Vila Mariana', 'ヴィラ・マリアナ', '玛丽安娜镇', '瑪麗安娜鎮', 'Вила-Мариана', 'Vila Mariana', 'विला मारियाना', 'Vila Mariana', 'วีลามารีอานา', 'Vila Mariana', 'فيلا ماريانا', 'Vila Mariana'),
  ana_rosa: st('아나 호자', 'Ana Rosa', 'アナ・ホーザ', '安娜·罗莎', '安娜·羅莎', 'Ана Роза', 'Ana Rosa', 'आना रोज़ा', 'Ana Rosa', 'อานาโฮซา', 'Ana Rosa', 'آنا روزا', 'Ana Rosa'),
  paraiso: st('파라이주', 'Paraíso', 'パライーゾ', '帕拉伊索', '帕拉伊索', 'Параизу', 'Paraíso', 'पाराइज़ू', 'Paraíso', 'ปาราอีซู', 'Paraíso', 'بارايزو', 'Paraíso'),
  sao_joaquim: st('상 조아킹', 'São Joaquim', 'サン・ジョアキン', '圣若阿金', '聖若阿金', 'Сан-Жоакин', 'São Joaquim', 'साओ जोआकिं', 'São Joaquim', 'เซาโจอากิง', 'São Joaquim', 'ساو جواكيم', 'São Joaquim'),
  liberdade: full(
    st('리베르다지', 'Liberdade', 'リベルダージ', '自由', '自由', 'Либердади', 'Liberdade', 'लिबरदाजी', 'Liberdade', 'ลิเบร์ดาจี', 'Liberdade', 'ليبردادي', 'Liberdade'),
    '자팡-리베르다지', 'Japão-Liberdade', 'ジャポン＝リベルダージ', '日本-自由', '日本-自由', 'Жапан-Либердади', 'Japão-Liberdade', 'जापान-लिबरदाजी', 'Japão-Liberdade', 'ญี่ปุ่น-ลิเบร์ดาจี', 'Japão-Liberdade', 'اليابان-ليبردادي', 'Japão-Liberdade'
  ),
  se: full(
    st('세', 'Sé', 'セー', '主教座堂', '主教座堂', 'Се', 'Sé', 'सै', 'Sé', 'เซ', 'Sé', 'سيه', 'Sé'),
    '세 대성당', 'Sé Cathedral', 'セー大聖堂', '圣保罗主教座堂', '聖保羅主教座堂', 'Собор Се', 'Sé-Kathedrale', 'सै कैथेड्रल', 'Catedral de la Sé', 'อาสนวิหารเซ', 'Cathédrale de la Sé', 'كاتدرائية سيه', 'Catedral da Sé'
  ),
  // Cell — Linha 2-Verde inside the ring
  trianon: st('트리아농-MASP', 'Trianon-Masp', 'トリアノン＝MASP', '翠安农-MASP', '翠安農-MASP', 'Трианон-МАСП', 'Trianon-Masp', 'त्रियानोन-मास्प', 'Trianon-Masp', 'ตรีอานง-MASP', 'Trianon-Masp', 'تريانون-ماسب', 'Trianon-Masp'),
  // Cells — Linha 2-Verde east
  chacara_klabin: st('샤카라 클라빙', 'Chácara Klabin', 'シャカラ・クラビン', '克拉宾农场', '克拉賓農場', 'Шакара-Клабин', 'Chácara Klabin', 'शाकारा क्लाबिं', 'Chácara Klabin', 'ชาการากลาบิง', 'Chácara Klabin', 'شاكارا كلابين', 'Chácara Klabin'),
  santos_imigrantes: st('산투스-이미그란치스', 'Santos-Imigrantes', 'サントス＝イミグランテス', '桑托斯-移民', '桑托斯-移民', 'Сантус-Имигрантис', 'Santos-Imigrantes', 'सांतुस-इमिग्रांचिस', 'Santos-Imigrantes', 'ซันตุส-อีมีกรันจิส', 'Santos-Imigrantes', 'سانتوس-إيميغرانتس', 'Santos-Imigrantes'),
  alto_ipiranga: st('아우투 두 이피랑가', 'Alto do Ipiranga', 'アルト・ド・イピランガ', '伊皮兰加高地', '伊皮蘭加高地', 'Алту-ду-Ипиранга', 'Alto do Ipiranga', 'आल्तू दू इपिरांगा', 'Alto do Ipiranga', 'อาวตูดูอีปีรังกา', 'Alto do Ipiranga', 'ألتو دو إيبيرانغا', 'Alto do Ipiranga'),
  sacoma: st('사코망', 'Sacomã', 'サコマン', '萨科马', '薩科馬', 'Сакоман', 'Sacomã', 'साकोमाँ', 'Sacomã', 'ซาโกมัง', 'Sacomã', 'ساكوما', 'Sacomã'),
  tamanduatei: st('타만두아테이', 'Tamanduateí', 'タマンドゥアテイ', '塔曼杜阿泰', '塔曼杜阿泰', 'Тамандуатеи', 'Tamanduateí', 'तमांदुआतेई', 'Tamanduateí', 'ตามันดูอาเตย์', 'Tamanduateí', 'تاماندواتي', 'Tamanduateí'),
  // Cells — Linha 3-Vermelha
  barra_funda: full(
    st('바하 푼다', 'Barra Funda', 'バーハ・フンダ', '巴拉丰达', '巴拉豐達', 'Барра-Фунда', 'Barra Funda', 'बाहा फ़ुंदा', 'Barra Funda', 'บาฮาฟุนดา', 'Barra Funda', 'بارا فوندا', 'Barra Funda'),
    '파우메이라스-바하 푼다', 'Palmeiras-Barra Funda', 'パルメイラス＝バーハ・フンダ', '帕尔梅拉斯-巴拉丰达', '帕爾梅拉斯-巴拉豐達', 'Палмейрас-Барра-Фунда', 'Palmeiras-Barra Funda', 'पाउमेइरास-बाहा फ़ुंदा', 'Palmeiras-Barra Funda', 'ปาลเมย์รัส-บาฮาฟุนดา', 'Palmeiras-Barra Funda', 'بالميراس-بارا فوندا', 'Palmeiras-Barra Funda'
  ),
  marechal: st('마레샬 데오도루', 'Marechal Deodoro', 'マレシャル・デオドロ', '德奥多罗元帅', '德奧多羅元帥', 'Маршал Деодору', 'Marechal Deodoro', 'मारेशाल देओदोरू', 'Marechal Deodoro', 'มาเรชาลเดโอโดรู', 'Marechal Deodoro', 'المارشال ديودورو', 'Marechal Deodoro'),
  santa_cecilia: st('산타 세실리아', 'Santa Cecília', 'サンタ・セシリア', '圣塞西莉亚', '聖塞西莉亞', 'Санта-Сесилия', 'Santa Cecília', 'सांता सेसीलिया', 'Santa Cecília', 'ซันตาเซซีเลีย', 'Santa Cecília', 'سانتا سيسيليا', 'Santa Cecília'),
  anhangabau: st('안냥가바우', 'Anhangabaú', 'アニャンガバウー', '安加保', '安加保', 'Аньянгабау', 'Anhangabaú', 'अन्यांगाबाऊ', 'Anhangabaú', 'อาญังกาบาอู', 'Anhangabaú', 'أنهانغاباو', 'Anhangabaú'),
  pedro_ii: st('페드루 2세', 'Pedro II', 'ペドロ2世', '佩德罗二世', '佩德羅二世', 'Педру II', 'Pedro II', 'पेद्रू द्वितीय', 'Pedro II', 'เปดรูที่ 2', 'Pedro II', 'بيدرو الثاني', 'Pedro II'),
  bras: st('브라스', 'Brás', 'ブラス', '布拉斯', '布拉斯', 'Брас', 'Brás', 'ब्रास', 'Brás', 'บราส', 'Brás', 'براس', 'Brás'),
  // Cells — Linha 10-Turquesa
  juventus_mooca: st('주벤투스-모오카', 'Juventus-Mooca', 'ジュヴェントゥス＝モオカ', '尤文图斯-莫卡', '尤文圖斯-莫卡', 'Жувентус-Моока', 'Juventus-Mooca', 'जुवेंतुस-मोओका', 'Juventus-Mooca', 'จูเว็นตุส-โมโอกา', 'Juventus-Mooca', 'جوفنتوس-موكا', 'Juventus-Mooca'),
  ipiranga: st('이피랑가', 'Ipiranga', 'イピランガ', '伊皮兰加', '伊皮蘭加', 'Ипиранга', 'Ipiranga', 'इपिरांगा', 'Ipiranga', 'อีปีรังกา', 'Ipiranga', 'إيبيرانغا', 'Ipiranga'),

  // 11 Omitted Dots — ring (Linhas 4, 9, 5 and 1)
  fradique: st('프라지키 코치뉴', 'Fradique Coutinho', 'フラジケ・コウチーニョ', '弗拉迪克·科蒂尼奥', '弗拉迪克·科蒂尼奧', 'Фрадики Коутинью', 'Fradique Coutinho', 'फ़्राजिकी कोउचिन्यू', 'Fradique Coutinho', 'ฟราจีกีโกชีญู', 'Fradique Coutinho', 'فراديكي كوتينيو', 'Fradique Coutinho'),
  hebraica: st('에브라이카-헤보사스', 'Hebraica-Rebouças', 'ヘブライカ＝ヘボウサス', '希伯来-雷博萨斯', '希伯來-雷博薩斯', 'Эбраика-Ребусас', 'Hebraica-Rebouças', 'एब्राइका-हेबोसास', 'Hebraica-Rebouças', 'เอบราอีกา-เฮโบซัส', 'Hebraica-Rebouças', 'هبرايكا-ريبوساس', 'Hebraica-Rebouças'),
  granja_julieta: st('그랑자 줄리에타', 'Granja Julieta', 'グランジャ・ジュリエタ', '朱丽叶塔农庄', '茱麗葉塔農莊', 'Гранжа-Жульета', 'Granja Julieta', 'ग्रांजा जूलिएता', 'Granja Julieta', 'กรันจาจูลีเอตา', 'Granja Julieta', 'غرانجا جولييتا', 'Granja Julieta'),
  adolfo_pinheiro: st('아돌푸 피녜이루', 'Adolfo Pinheiro', 'アドルフォ・ピニェイロ', '阿道夫·皮涅罗', '阿道夫·皮涅羅', 'Адолфу Пиньейру', 'Adolfo Pinheiro', 'अडोल्फ़ू पिन्येइरू', 'Adolfo Pinheiro', 'อาโดลฟูปิเญย์รู', 'Adolfo Pinheiro', 'أدولفو بينيرو', 'Adolfo Pinheiro'),
  brooklin: st('브루클린', 'Brooklin', 'ブルックリン', '布鲁克林', '布魯克林', 'Бруклин', 'Brooklin', 'ब्रुकलिन', 'Brooklin', 'บรูคลิน', 'Brooklin', 'بروكلين', 'Brooklin'),
  aacd: st('AACD-세르비도르', 'AACD-Servidor', 'AACD＝セルヴィドール', 'AACD-公仆', 'AACD-公僕', 'AACD-Сервидор', 'AACD-Servidor', 'AACD-सेर्विदोर', 'AACD-Servidor', 'AACD-เซร์วีดอร์', 'AACD-Servidor', 'AACD-سيرفيدور', 'AACD-Servidor'),
  vergueiro: st('베르게이루', 'Vergueiro', 'ヴェルゲイロ', '韦尔盖罗', '韋爾蓋羅', 'Вергейру', 'Vergueiro', 'वेरगेइरू', 'Vergueiro', 'เวร์เกย์รู', 'Vergueiro', 'فيرغيرو', 'Vergueiro'),
  sao_bento: st('상 벤투', 'São Bento', 'サン・ベント', '圣本笃', '聖本篤', 'Сан-Бенту', 'São Bento', 'साओ बेंतू', 'São Bento', 'เซาเบนตู', 'São Bento', 'ساو بينتو', 'São Bento'),
  // Dots — Linha 2-Verde inside the ring
  brigadeiro: st('브리가데이루', 'Brigadeiro', 'ブリガデイロ', '布里加代罗', '布里加代羅', 'Бригадейру', 'Brigadeiro', 'ब्रिगादेइरू', 'Brigadeiro', 'บรีกาเดย์รู', 'Brigadeiro', 'بريغاديرو', 'Brigadeiro'),
  // Dots — Linha 17-Ouro
  chucri_zaidan: st('슈크리 자이당', 'Chucri Zaidan', 'シュクリ・ザイダン', '舒克里·扎伊丹', '舒克里·扎伊丹', 'Шукри Заидан', 'Chucri Zaidan', 'शुक्री ज़ैदान', 'Chucri Zaidan', 'ชุครีไซดาน', 'Chucri Zaidan', 'شكري زيدان', 'Chucri Zaidan'),
  vila_cordeiro: st('빌라 코르데이루', 'Vila Cordeiro', 'ヴィラ・コルデイロ', '科尔德罗镇', '科爾德羅鎮', 'Вила-Кордейру', 'Vila Cordeiro', 'विला कोर्देइरू', 'Vila Cordeiro', 'วีลากอร์เดย์รู', 'Vila Cordeiro', 'فيلا كورديرو', 'Vila Cordeiro'),
};

/** Non-breaking space, as `formatCurrency` writes it between symbol, number and scale word */
const NB = ' ';

/** A figure rounded the way `formatCurrency` rounds it (two decimals at most) */
const r2 = (n: number): number => Number(n.toFixed(2));

/**
 * Card amount (core units, 1 unit = R$ 300,000) as each locale's currency formatter writes it, in
 * the order en, ja, zh-CN, zh-TW, ru, de, hi, es, th, fr, ar, pt. Card amounts stay below R$ 100
 * million, so the CJK figures are in 万 / 萬 and the Hindi ones in lakh or crore.
 */
const money = (units: number): string[] => {
  const reais = units * 300_000;
  const millions = r2(reais / 1_000_000);
  const man = Math.round(reais / 10_000).toLocaleString('en-US');
  const hi =
    reais >= 10_000_000
      ? `R$${r2(reais / 10_000_000).toLocaleString('en-IN')} करोड़`
      : `R$${r2(reais / 100_000).toLocaleString('en-IN')} लाख`;
  return [
    `R$${millions.toLocaleString('en-US')}M`,
    `R$${man}万`,
    `R$${man}万`,
    `R$${man}萬`,
    `${millions.toLocaleString('ru-RU')}${NB}млн${NB}R$`,
    `${millions.toLocaleString('de-DE')}${NB}Mio.${NB}R$`,
    hi,
    `${millions.toLocaleString('es-ES')}${NB}M${NB}R$`,
    `R$${millions.toLocaleString('th-TH')} ล้าน`,
    `${millions.toLocaleString('fr-FR')}${NB}M${NB}R$`,
    `${millions.toLocaleString('en-US')} مليون R$`,
    `R$${NB}${millions.toLocaleString('pt-BR')}${NB}mi`,
  ];
};

/** Portuguese "Avance até …" target, with the article Portuguese puts before these names ("a Sé") */
const PT_GOTO: Record<string, string> = {
  se: 'a Sé',
  luz: 'a Luz',
  liberdade: 'a Liberdade',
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
  settle: (): L13 => [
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
    'Receba imediatamente um repasse tarifário extra.',
  ],
  /** Advance to a station, named as that locale names it in `SAOPAULO_STATION_I18N` */
  goto: (stationId: string): L13 => {
    const n = LOCALES.map((loc) => SAOPAULO_STATION_I18N[stationId][loc]?.name ?? '');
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
      `Avancez jusqu'à ${n[10]}. S'il y a un exploitant, payez la redevance.`,
      `انتقل إلى محطة ${n[11]}. إن كان لها مشغّل فادفع رسوم الاستخدام`,
      `Avance até ${PT_GOTO[stationId] ?? n[12]}. Se houver operadora, pague a taxa de uso.`,
    ];
  },
  hub: (): L13 => [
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
    'Avance até o polo de integração mais próximo. Se houver operadora, pague o dobro da taxa de uso.',
  ],
  landmark: (): L13 => [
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
    'Avance até o ponto turístico mais próximo. Se houver operadora, pague a soma dos dados × 10.',
  ],
  free: (): L13 => [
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
    'Passe de retomada. Guarde-o para sair de uma suspensão de serviço.',
  ],
  back3: (): L13 => [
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
    'Volte 3 estações pelo trajeto percorrido.',
  ],
  jail: (): L13 => [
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
    'Serviço suspenso.',
  ],
  collect: (units: number): L13 => {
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
      `Receba ${m[11]}.`,
    ];
  },
  pay: (units: number): L13 => {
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
      `Pague ${m[11]}.`,
    ];
  },
  payEach: (units: number): L13 => {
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
      `Pague ${m[11]} a cada outra operadora.`,
    ];
  },
  collectEach: (units: number): L13 => {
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
      `Receba ${m[11]} de cada outra operadora.`,
    ];
  },
  repairs: (level: number, complex: number): L13 => {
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
      `Pague ${a[11]} por nível de instalação e ${b[11]} por complexo.`,
    ];
  },
};

/** `titles` and `texts` in `LOCALES` order (ko … pt) */
const card = (titles: L13, texts: L13): LocalizedText<{ title: string; text: string }> => {
  const out: LocalizedText<{ title: string; text: string }> = {};
  LOCALES.forEach((loc, i) => {
    out[loc] = { title: titles[i], text: texts[i] };
  });
  return out;
};

export const SAOPAULO_CARD_I18N: Record<string, LocalizedText<{ title: string; text: string }>> = {
  'sp-news-1': card(
    [
      '비라다 쿨투라우 24시간 연장 운행',
      'Virada Cultural All-Night Service',
      'ヴィラダ・クルトゥラルの終夜運転',
      '文化不眠夜通宵运营',
      '文化不眠夜通宵營運',
      'Круглосуточная работа на «Вираде Културал»',
      'Nachtbetrieb zur Virada Cultural',
      'विराडा कल्चरल पर रात भर सेवा',
      'Servicio toda la noche por la Virada Cultural',
      'เดินรถตลอดคืนช่วงวีราดากูลตูราล',
      'Service toute la nuit pour la Virada Cultural',
      'تشغيل طوال الليل في فيرادا كولتورال',
      'Operação 24 horas na Virada Cultural',
    ],
    T.settle()
  ),
  'sp-news-2': card(
    [
      '도시 기념일 세 광장 기념 행사',
      'City Anniversary Celebration at Praça da Sé',
      'セー広場で市制記念日の祝典',
      '主教座堂广场城市纪念日庆典',
      '主教座堂廣場城市紀念日慶典',
      'Празднование дня города на площади Се',
      'Feier zum Stadtjubiläum auf der Praça da Sé',
      'प्रासा दा सै पर नगर स्थापना दिवस समारोह',
      'Celebración del aniversario de la ciudad en la Praça da Sé',
      'งานฉลองวันเกิดเมืองที่จัตุรัสเซ',
      "Fête de l'anniversaire de la ville sur la Praça da Sé",
      'احتفال ذكرى تأسيس المدينة في ساحة سيه',
      'Festa do aniversário da cidade na Praça da Sé',
    ],
    T.goto('se')
  ),
  'sp-news-3': card(
    [
      '리베르다지 칠석 축제',
      'Tanabata Festival in Liberdade',
      'リベルダージの七夕祭り',
      '自由区七夕节',
      '自由區七夕節',
      'Фестиваль Танабата в Либердади',
      'Tanabata-Fest in Liberdade',
      'लिबरदाजी में तानाबाता उत्सव',
      'Festival Tanabata en Liberdade',
      'เทศกาลทานาบาตะที่ลิเบร์ดาจี',
      'Festival Tanabata à Liberdade',
      'مهرجان تاناباتا في ليبردادي',
      'Festival Tanabata na Liberdade',
    ],
    T.goto('liberdade')
  ),
  'sp-news-4': card(
    [
      '여름 폭우로 강변 고속도로 침수',
      'Summer Storm Floods the Riverside Expressway',
      '夏の豪雨で川沿いの高速道路が冠水',
      '夏季暴雨淹没沿河快速路',
      '夏季暴雨淹沒沿河快速道路',
      'Летний ливень затопил набережную магистраль',
      'Sommergewitter flutet die Uferschnellstraße',
      'गर्मियों के तूफ़ान से नदी किनारे का एक्सप्रेसवे जलमग्न',
      'Una tormenta de verano inunda la autopista ribereña',
      'พายุฤดูร้อนทำให้ทางด่วนริมแม่น้ำน้ำท่วม',
      "Un orage d'été inonde la voie express des berges",
      'عاصفة صيفية تُغرق الطريق السريع على ضفة النهر',
      'Temporal de verão alaga a Marginal',
    ],
    T.hub()
  ),
  'sp-news-5': card(
    [
      '시내버스 파업으로 환승역 혼잡',
      'Bus Strike Crowds the Interchanges',
      'バスのストで乗換駅が混雑',
      '公交罢工致换乘站拥挤',
      '公車罷工致轉乘站擁擠',
      'Забастовка автобусников переполнила пересадочные станции',
      'Busstreik überfüllt die Umsteigebahnhöfe',
      'बस हड़ताल से इंटरचेंज स्टेशनों पर भीड़',
      'La huelga de autobuses satura los transbordos',
      'รถเมล์หยุดงานประท้วงจนสถานีเปลี่ยนสายแออัด',
      'Une grève des bus engorge les correspondances',
      'إضراب الحافلات يكدّس محطات التبديل',
      'Greve de ônibus lota as estações de integração',
    ],
    T.hub()
  ),
  'sp-news-6': card(
    [
      '일요일 차 없는 파울리스타 대로',
      'Car-Free Sunday on Avenida Paulista',
      'パウリスタ大通りの日曜歩行者天国',
      '保利斯塔大道周日无车日',
      '保利斯塔大道週日無車日',
      'Воскресенье без машин на авениде Паулиста',
      'Autofreier Sonntag auf der Avenida Paulista',
      'अवेनिदा पाउलिस्ता पर कार-मुक्त रविवार',
      'Domingo sin coches en la Avenida Paulista',
      'วันอาทิตย์ปลอดรถบนถนนเปาลิสตา',
      "Dimanche sans voitures sur l'Avenida Paulista",
      'أحد بلا سيارات في جادة باوليستا',
      'Domingo sem carros na Avenida Paulista',
    ],
    T.landmark()
  ),
  'sp-news-7': card(
    [
      '패션 위크 역사 광고 계약',
      'Fashion Week Station Advertising Deal',
      'ファッションウィークの駅広告契約',
      '时装周车站广告签约',
      '時裝週車站廣告簽約',
      'Рекламный контракт с Неделей моды на станциях',
      'Bahnhofswerbevertrag mit der Fashion Week',
      'फ़ैशन वीक स्टेशन विज्ञापन अनुबंध',
      'Contrato publicitario en estaciones con la Fashion Week',
      'สัญญาโฆษณาในสถานีกับแฟชั่นวีก',
      'Contrat publicitaire en station avec la Fashion Week',
      'عقد إعلاني في المحطات مع أسبوع الموضة',
      'Contrato de publicidade da Fashion Week',
    ],
    T.collect(50)
  ),
  'sp-news-8': card(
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
      'Prêmio da campanha de segurança nas plataformas',
    ],
    T.free()
  ),
  'sp-news-9': card(
    [
      '섣달그믐 상 시우베스트리 달리기 도로 통제',
      "New Year's Eve São Silvestre Race Closes Roads",
      '大晦日のサン・シルヴェストレ・マラソンで交通規制',
      '跨年圣西尔维斯特长跑封路',
      '跨年聖西爾維斯特長跑封路',
      'Новогодний забег Сан-Силвестри перекрыл улицы',
      'Silvesterlauf São Silvestre sperrt die Straßen',
      'नववर्ष की पूर्व संध्या पर साओ सिल्वेस्त्री दौड़ से सड़कें बंद',
      'La carrera de San Silvestre cierra las calles en Nochevieja',
      'วิ่งเซาซิลเวสตรีคืนส่งท้ายปีเก่าปิดถนน',
      'La course de la Saint-Sylvestre ferme les rues le soir du Nouvel An',
      'سباق ساو سيلفستري ليلة رأس السنة يغلق الطرق',
      'Corrida de São Silvestre fecha as ruas no Réveillon',
    ],
    T.back3()
  ),
  'sp-news-10': card(
    [
      '변전소 정전으로 운행 중단',
      'Substation Blackout Stops Trains',
      '変電所の停電で列車が運転見合わせ',
      '变电站停电致列车停运',
      '變電站停電致列車停駛',
      'Отключение подстанции остановило поезда',
      'Stromausfall im Umspannwerk stoppt die Züge',
      'सबस्टेशन में बिजली गुल होने से ट्रेनें रुकीं',
      'Un apagón en la subestación detiene los trenes',
      'ไฟดับที่สถานีไฟฟ้าย่อยจนรถไฟหยุดวิ่ง',
      'Une panne de courant à la sous-station arrête les trains',
      'انقطاع الكهرباء في محطة تحويل يوقف القطارات',
      'Apagão na subestação para os trens',
    ],
    T.jail()
  ),
  'sp-news-11': card(
    [
      '우기 대비 선로 배수로 정비',
      'Track Drainage Overhaul Before the Rains',
      '雨季に備えた線路排水路の整備',
      '雨季前轨道排水沟整修',
      '雨季前軌道排水溝整修',
      'Ремонт путевого дренажа перед сезоном дождей',
      'Überholung der Gleisentwässerung vor der Regenzeit',
      'बारिश से पहले ट्रैक जल-निकासी की मरम्मत',
      'Revisión del drenaje de las vías antes de las lluvias',
      'ปรับปรุงทางระบายน้ำข้างรางก่อนฤดูฝน',
      'Réfection du drainage des voies avant les pluies',
      'صيانة تصريف المياه على القضبان قبل موسم الأمطار',
      'Limpeza das drenagens da via antes das chuvas',
    ],
    T.repairs(25, 100)
  ),
  'sp-news-12': card(
    [
      '포르투갈어 박물관 새 전시 개막',
      'New Exhibition at the Museum of the Portuguese Language',
      'ポルトガル語博物館で新しい展示が開幕',
      '葡萄牙语博物馆新展开幕',
      '葡萄牙語博物館新展開幕',
      'Новая выставка в Музее португальского языка',
      'Neue Ausstellung im Museum der Portugiesischen Sprache',
      'पुर्तगाली भाषा संग्रहालय में नई प्रदर्शनी',
      'Nueva exposición en el Museo de la Lengua Portuguesa',
      'นิทรรศการใหม่ที่พิพิธภัณฑ์ภาษาโปรตุเกส',
      'Nouvelle exposition au musée de la Langue portugaise',
      'معرض جديد في متحف اللغة البرتغالية',
      'Nova exposição no Museu da Língua Portuguesa',
    ],
    T.goto('luz')
  ),
  'sp-news-13': card(
    [
      'MASP 특별전 개막',
      'Special Exhibition Opens at MASP',
      'MASPで特別展が開幕',
      '圣保罗艺术博物馆(MASP)特展开幕',
      '聖保羅藝術博物館(MASP)特展開幕',
      'В MASP открылась специальная выставка',
      'Sonderausstellung im MASP eröffnet',
      'MASP में विशेष प्रदर्शनी शुरू',
      'Se inaugura una exposición especial en el MASP',
      'MASP เปิดนิทรรศการพิเศษ',
      "Ouverture d'une exposition spéciale au MASP",
      'افتتاح معرض خاص في متحف ساو باولو للفن (MASP)',
      'Exposição especial abre no MASP',
    ],
    T.goto('trianon')
  ),
  'sp-news-14': card(
    [
      '도시철도 확장 국고 지원',
      'Federal Grant for Rail Expansion',
      '鉄道延伸への連邦補助金',
      '联邦政府拨款扩建轨道交通',
      '聯邦政府撥款擴建軌道交通',
      'Федеральная субсидия на расширение метро',
      'Bundeszuschuss für den Bahnausbau',
      'रेल विस्तार के लिए संघीय अनुदान',
      'Subvención federal para la expansión ferroviaria',
      'เงินอุดหนุนรัฐบาลกลางเพื่อขยายระบบราง',
      "Subvention fédérale pour l'extension du rail",
      'منحة اتحادية لتوسعة السكك الحديدية',
      'Verba federal para a expansão dos trilhos',
    ],
    T.collect(150)
  ),
  'sp-news-15': card(
    [
      '중남미 지하철 협의회 의장국',
      'Chairing the Latin American Metro Council',
      'ラテンアメリカ地下鉄協議会の議長に就任',
      '担任拉美地铁协会主席',
      '擔任拉美地鐵協會主席',
      'Председательство в Латиноамериканском совете метрополитенов',
      'Vorsitz im Lateinamerikanischen Metrorat',
      'लैटिन अमेरिकी मेट्रो परिषद की अध्यक्षता',
      'Presidencia del Consejo Latinoamericano de Metros',
      'ดำรงตำแหน่งประธานสภารถไฟฟ้าลาตินอเมริกา',
      'Présidence du conseil latino-américain des métros',
      'رئاسة مجلس المترو لأمريكا اللاتينية',
      'Presidência do conselho latino-americano de metrôs',
    ],
    T.payEach(50)
  ),
  'sp-news-16': card(
    [
      '열차 안 스피커 음악 과태료',
      'Fine for Loudspeaker Music on the Train',
      '車内でスピーカーから音楽を流した過料',
      '车厢内外放音乐罚款',
      '車廂內外放音樂罰款',
      'Штраф за музыку через динамик в поезде',
      'Bußgeld für Lautsprechermusik im Zug',
      'ट्रेन में स्पीकर पर संगीत बजाने पर जुर्माना',
      'Multa por poner música con altavoz en el tren',
      'ค่าปรับเปิดเพลงผ่านลำโพงบนรถไฟ',
      'Amende pour musique sur haut-parleur dans le train',
      'غرامة تشغيل الموسيقى بمكبر الصوت داخل القطار',
      'Multa por som alto no trem',
    ],
    T.pay(15)
  ),
  'sp-notice-1': card(
    [
      '통합 교통카드 정산',
      'Integrated Fare Card Settlement',
      '統合交通カードの精算',
      '一卡通统一结算',
      '一卡通統一結算',
      'Расчёт по единой транспортной карте',
      'Abrechnung der integrierten Fahrkarte',
      'एकीकृत किराया कार्ड निपटान',
      'Liquidación de la tarjeta de transporte integrada',
      'สรุปยอดบัตรโดยสารร่วม',
      'Règlement de la carte de transport intégrée',
      'تسوية بطاقة الأجرة الموحدة',
      'Acerto do cartão de transporte integrado',
    ],
    T.settle()
  ),
  'sp-notice-2': card(
    [
      '교통카드 운임 환급',
      'Fare Card Refund',
      '交通カード運賃の払い戻し',
      '交通卡票款退还',
      '交通卡票款退還',
      'Возврат платы по транспортной карте',
      'Fahrgelderstattung auf der Fahrkarte',
      'ट्रांज़िट कार्ड किराया वापसी',
      'Reembolso de tarifas de la tarjeta',
      'เงินคืนค่าโดยสารในบัตรเดินทาง',
      'Remboursement de trajets sur la carte de transport',
      'استرداد أجرة بطاقة النقل',
      'Reembolso de tarifas do cartão',
    ],
    T.collect(200)
  ),
  'sp-notice-3': card(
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
      'Inspeção de segurança em toda a rede',
    ],
    T.pay(50)
  ),
  'sp-notice-4': card(
    [
      '역사 상업 임대권 매각',
      'Station Retail Lease Sale',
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
      'Venda de concessões comerciais nas estações',
    ],
    T.collect(50)
  ),
  'sp-notice-5': card(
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
      'Prêmio de segurança sem acidentes',
    ],
    T.free()
  ),
  'sp-notice-6': card(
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
      'Auditoria especial de segurança',
    ],
    T.jail()
  ),
  'sp-notice-7': card(
    [
      '카니발 관광 수익 배분',
      'Carnival Tourism Revenue Share',
      'カーニバル観光収益の配分',
      '狂欢节旅游收益分配',
      '嘉年華旅遊收益分配',
      'Доля доходов от туристов карнавала',
      'Anteil an den Tourismuseinnahmen des Karnevals',
      'कार्निवल पर्यटन राजस्व हिस्सा',
      'Reparto de ingresos turísticos del Carnaval',
      'ส่วนแบ่งรายได้การท่องเที่ยวช่วงคาร์นิวัล',
      'Part des recettes touristiques du Carnaval',
      'حصة من إيرادات السياحة في الكرنفال',
      'Repasse da receita turística do Carnaval',
    ],
    T.collect(100)
  ),
  'sp-notice-8': card(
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
      'Economia de energia solar no pátio',
    ],
    T.collect(20)
  ),
  'sp-notice-9': card(
    [
      '1974년 9월 14일 지하철 개통 기념일',
      'Metro Anniversary: 14 September 1974',
      '1974年9月14日地下鉄開業記念日',
      '1974年9月14日地铁开通纪念日',
      '1974年9月14日地鐵通車紀念日',
      'Годовщина метро (14 сентября 1974)',
      'Jahrestag der Metro (14. September 1974)',
      'मेट्रो वर्षगाँठ (14 सितंबर 1974)',
      'Aniversario del metro (14 de septiembre de 1974)',
      'วันครบรอบรถไฟใต้ดิน (14 กันยายน 1974)',
      'Anniversaire du métro (14 septembre 1974)',
      'ذكرى افتتاح المترو (14 سبتمبر 1974)',
      'Aniversário do metrô: 14 de setembro de 1974',
    ],
    T.collectEach(10)
  ),
  'sp-notice-10': card(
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
      'Vencimento do seguro ferroviário',
    ],
    T.collect(100)
  ),
  'sp-notice-11': card(
    [
      '센트루 역사지구 외관 복원 분담금',
      'Centro Heritage Façade Restoration Levy',
      'セントロ歴史地区の外観修復負担金',
      '市中心历史街区外立面修复分摊费',
      '市中心歷史街區外立面修復分攤費',
      'Взнос на реставрацию исторических фасадов Центра',
      'Umlage für die Sanierung historischer Fassaden im Centro',
      'सेंट्रो के ऐतिहासिक अग्रभागों के जीर्णोद्धार का अंशदान',
      'Contribución a la restauración de fachadas históricas del Centro',
      'เงินสมทบบูรณะด้านหน้าอาคารเก่าย่านเซ็นตรู',
      'Contribution à la restauration des façades historiques du Centro',
      'مساهمة في ترميم الواجهات التاريخية في وسط المدينة',
      'Contribuição para restaurar as fachadas do Centro',
    ],
    T.pay(100)
  ),
  'sp-notice-12': card(
    [
      '모노레일 기관사 교육',
      'Monorail Driver Training',
      'モノレール運転士の研修',
      '单轨列车司机培训',
      '單軌列車司機培訓',
      'Обучение машинистов монорельса',
      'Schulung für Monorail-Fahrer',
      'मोनोरेल चालक प्रशिक्षण',
      'Formación de conductores del monorriel',
      'ฝึกอบรมพนักงานขับรถไฟฟ้าโมโนเรล',
      'Formation des conducteurs du monorail',
      'تدريب سائقي القطار الأحادي',
      'Treinamento de operadores do monotrilho',
    ],
    T.pay(50)
  ),
  'sp-notice-13': card(
    [
      '심야 운행 자문료',
      'Late-Night Service Consulting Fee',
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
      'Honorários de consultoria do serviço noturno',
    ],
    T.collect(25)
  ),
  'sp-notice-14': card(
    [
      '여름 폭우 대비 역사 방수 공사',
      'Station Waterproofing Before the Summer Storms',
      '夏の豪雨に備えた駅舎の防水工事',
      '夏季暴雨前车站防水工程',
      '夏季暴雨前車站防水工程',
      'Гидроизоляция станций перед летними ливнями',
      'Abdichtung der Stationen vor den Sommergewittern',
      'गर्मियों के तूफ़ानों से पहले स्टेशनों की जलरोधी मरम्मत',
      'Impermeabilización de estaciones antes de las tormentas de verano',
      'งานกันน้ำสถานีก่อนพายุฤดูร้อน',
      "Étanchéité des stations avant les orages d'été",
      'عزل المحطات ضد المياه قبل عواصف الصيف',
      'Impermeabilização das estações antes dos temporais',
    ],
    T.repairs(40, 115)
  ),
  'sp-notice-15': card(
    [
      '역사 건축 디자인상 2위',
      'Station Architecture Award, Second Place',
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
      'Segundo lugar no prêmio de arquitetura de estações',
    ],
    T.collect(10)
  ),
  'sp-notice-16': card(
    [
      '교통 기금 반환',
      'Transport Fund Refund',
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
      'Devolução do fundo de transporte',
    ],
    T.collect(100)
  ),
};

// ---- Italian (it) ---------------------------------------------------------------------------
// Added after the 13-locale positional helpers above, through id-keyed tables (see localeOverlay)
const IT_LINES: Record<string, string> = {
  RING: 'Anello (linee 4 · 9 · 5 · 1)',
  L2: 'Linea 2-Verde',
  L2E: 'Linea 2-Verde',
  L3: 'Linea 3-Rossa',
  L10: 'Linea 10-Turchese',
  L17: 'Linea 17-Oro',
};

const IT_SEGMENTS: Record<string, string> = {
  l4: 'Linea 4-Gialla',
  l9: 'Linea 9-Smeraldo',
  l5: 'Linea 5-Lilla',
  l1: 'Linea 1-Blu',
};

const IT_WATER: Record<string, string> = {
  pinheiros: 'fiume Pinheiros',
  tamanduatei: 'fiume Tamanduateí',
};

const IT_ZONES: Record<string, string> = {
  A: 'Mooca · Ipiranga',
  B: 'Sacomã',
  C: 'Barra Funda',
  D: 'Centro',
  E: 'Liberdade',
  F: 'Santo Amaro',
  G: 'Brooklin · Campo Belo',
  H: 'Moema',
  I: 'Vila Mariana',
  K: 'Higienópolis · Paulista',
  L: 'Faria Lima · Berrini',
};

/** The Portuguese names as signed, with Italian for the descriptive parts */
const IT_STATIONS: Record<string, string | readonly [string, string]> = {
  luz: 'Luz',
  republica: 'República',
  higienopolis: ['Higienópolis', 'Higienópolis-Mackenzie'],
  paulista: ['Paulista', 'Paulista · Consolação'],
  oscar_freire: 'Oscar Freire',
  faria_lima: 'Faria Lima',
  pinheiros: 'Pinheiros',
  cidade_jardim: 'Cidade Jardim',
  vila_olimpia: 'Vila Olímpia',
  berrini: 'Berrini',
  morumbi: 'Morumbi',
  joao_dias: 'João Dias',
  santo_amaro: 'Santo Amaro',
  largo_treze: 'Largo Treze',
  alto_boa_vista: 'Alto da Boa Vista',
  borba_gato: 'Borba Gato',
  campo_belo: 'Campo Belo',
  eucaliptos: 'Eucaliptos',
  moema: 'Moema',
  hospital_sp: 'Hospital São Paulo',
  santa_cruz: 'Santa Cruz',
  vila_mariana: 'Vila Mariana',
  ana_rosa: 'Ana Rosa',
  paraiso: 'Paraíso',
  sao_joaquim: 'São Joaquim',
  liberdade: ['Liberdade', 'Japão-Liberdade'],
  se: ['Sé', 'Cattedrale della Sé'],
  trianon: 'Trianon-Masp',
  chacara_klabin: 'Chácara Klabin',
  santos_imigrantes: 'Santos-Imigrantes',
  alto_ipiranga: 'Alto do Ipiranga',
  sacoma: 'Sacomã',
  tamanduatei: 'Tamanduateí',
  barra_funda: ['Barra Funda', 'Palmeiras-Barra Funda'],
  marechal: 'Marechal Deodoro',
  santa_cecilia: 'Santa Cecília',
  anhangabau: 'Anhangabaú',
  pedro_ii: 'Pedro II',
  bras: 'Brás',
  juventus_mooca: 'Juventus-Mooca',
  ipiranga: 'Ipiranga',
  fradique: 'Fradique Coutinho',
  hebraica: 'Hebraica-Rebouças',
  granja_julieta: 'Granja Julieta',
  adolfo_pinheiro: 'Adolfo Pinheiro',
  brooklin: 'Brooklin',
  aacd: 'AACD-Servidor',
  vergueiro: 'Vergueiro',
  sao_bento: 'São Bento',
  brigadeiro: 'Brigadeiro',
  chucri_zaidan: 'Chucri Zaidan',
  vila_cordeiro: 'Vila Cordeiro',
};

const IT_CARDS: Record<string, readonly [string, string]> = {
  'sp-news-1': ['Servizio notturno per la Virada Cultural', 'Ricevi subito un incasso tariffario extra.'],
  'sp-news-2': ['Festa per il compleanno della città in Praça da Sé', "Vai a Sé. Se ha un operatore, paga il canone d'uso."],
  'sp-news-3': ['Festival Tanabata a Liberdade', "Vai a Liberdade. Se ha un operatore, paga il canone d'uso."],
  'sp-news-4': ['Un temporale estivo allaga la Marginal', "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso."],
  'sp-news-5': ['Lo sciopero degli autobus affolla gli interscambi', "Vai al nodo di interscambio più vicino. Se ha un operatore, paga il doppio del canone d'uso."],
  'sp-news-6': ['Domenica senza auto in Avenida Paulista', "Vai all'attrazione più vicina. Se ha un operatore, paga la somma dei dadi × 10."],
  'sp-news-7': ['Contratto pubblicitario della Fashion Week nelle stazioni', 'Ricevi 15 mln R$.'],
  'sp-news-8': ['Premio per la campagna di sicurezza sulle banchine', 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.'],
  'sp-news-9': ['La corsa di San Silvestro chiude le strade a Capodanno', 'Torna indietro di 3 stazioni lungo il percorso fatto.'],
  'sp-news-10': ['Un blackout in una sottostazione ferma i treni', 'Servizio sospeso.'],
  'sp-news-11': ['Pulizia dei drenaggi dei binari prima delle piogge', 'Paga 7,5 mln R$ per livello di impianto e 30 mln R$ per complesso.'],
  'sp-news-12': ['Nuova mostra al Museo della Lingua Portoghese', "Vai a Luz. Se ha un operatore, paga il canone d'uso."],
  'sp-news-13': ['Apre una mostra speciale al MASP', "Vai a Trianon-Masp. Se ha un operatore, paga il canone d'uso."],
  'sp-news-14': ["Fondi federali per l'espansione della rete ferroviaria", 'Ricevi 45 mln R$.'],
  'sp-news-15': ['Presidenza del Consiglio latinoamericano delle metropolitane', 'Paga 15 mln R$ a ciascun altro operatore.'],
  'sp-news-16': ['Multa per musica ad alto volume in treno', 'Paga 4,5 mln R$.'],
  'sp-notice-1': ['Incasso della carta trasporti integrata', 'Ricevi subito un incasso tariffario extra.'],
  'sp-notice-2': ['Rimborso tariffe della carta trasporti', 'Ricevi 60 mln R$.'],
  'sp-notice-3': ['Ispezione di sicurezza su tutta la rete', 'Paga 15 mln R$.'],
  'sp-notice-4': ['Vendita delle concessioni commerciali nelle stazioni', 'Ricevi 15 mln R$.'],
  'sp-notice-5': ['Premio sicurezza zero incidenti', 'Pass di ripresa. Conservalo per uscire da una sospensione del servizio.'],
  'sp-notice-6': ['Ispezione straordinaria di sicurezza', 'Servizio sospeso.'],
  'sp-notice-7': ['Quota dei ricavi turistici del Carnevale', 'Ricevi 30 mln R$.'],
  'sp-notice-8': ['Risparmio con il fotovoltaico al deposito', 'Ricevi 6 mln R$.'],
  'sp-notice-9': ['Anniversario della metropolitana: 14 settembre 1974', 'Ricevi 3 mln R$ da ciascun altro operatore.'],
  'sp-notice-10': ['Scadenza della polizza assicurativa ferroviaria', 'Ricevi 30 mln R$.'],
  'sp-notice-11': ['Contributo per il restauro delle facciate storiche del Centro', 'Paga 30 mln R$.'],
  'sp-notice-12': ['Formazione dei conducenti della monorotaia', 'Paga 15 mln R$.'],
  'sp-notice-13': ['Compenso di consulenza per il servizio notturno', 'Ricevi 7,5 mln R$.'],
  'sp-notice-14': ['Impermeabilizzazione delle stazioni prima dei temporali estivi', 'Paga 12 mln R$ per livello di impianto e 34,5 mln R$ per complesso.'],
  'sp-notice-15': ['Secondo posto al premio di architettura delle stazioni', 'Ricevi 3 mln R$.'],
  'sp-notice-16': ['Rimborso dal fondo trasporti', 'Ricevi 30 mln R$.'],
};

addLocaleText(SAOPAULO_LINE_I18N, 'it', IT_LINES, 'saopaulo');
addLocaleText(SAOPAULO_SEGMENT_I18N, 'it', IT_SEGMENTS, 'saopaulo');
addLocaleText(SAOPAULO_WATER_I18N, 'it', IT_WATER, 'saopaulo');
addLocaleText(SAOPAULO_ZONE_I18N, 'it', IT_ZONES, 'saopaulo');
addLocaleStationNames(SAOPAULO_STATION_I18N, 'it', IT_STATIONS, 'saopaulo');
addLocaleCards(SAOPAULO_CARD_I18N, 'it', IT_CARDS, 'saopaulo');
