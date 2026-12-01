import { BgmAct, CityOperatorNames, LocalizedText } from '../../core/types';

export const MADRID_MAP_I18N: LocalizedText<{
  name: string;
  subtitle: string;
  currencyUnit?: string;
}> = {
  ko: { name: '마드리드', subtitle: '6호선 순환 + 9개 노선 · 42개 역', currencyUnit: '억' },
  en: { name: 'Madrid', subtitle: 'Line 6 Circular + 9 Metro Lines · 42 Stations', currencyUnit: 'M' },
  ja: { name: 'マドリード', subtitle: '6号線環状 + 9路線 · 42駅', currencyUnit: '億' },
  'zh-CN': { name: '马德里', subtitle: '6号线环线 + 9条线路 · 42座车站', currencyUnit: '亿' },
  'zh-TW': { name: '馬德里', subtitle: '6號線環線 + 9條路線 · 42座車站', currencyUnit: '億' },
  ru: { name: 'Мадрид', subtitle: 'Кольцевая линия 6 + 9 линий · 42 станции', currencyUnit: 'млн' },
  de: { name: 'Madrid', subtitle: 'Ringlinie 6 + 9 Linien · 42 Stationen', currencyUnit: 'Mio.' },
  hi: { name: 'मैड्रिड', subtitle: 'लाइन 6 सर्कुलर + 9 लाइनें · 42 स्टेशन', currencyUnit: 'करोड़' },
  es: { name: 'Madrid', subtitle: 'Línea 6 Circular + 9 líneas · 42 estaciones', currencyUnit: 'M' },
  th: { name: 'มาดริด', subtitle: 'สาย 6 วงแหวน + 9 สาย · 42 สถานี', currencyUnit: 'ล้าน' },
};

// Strictly fictional operators (never Metro de Madrid, Renfe, EMT Madrid, CRTM)
export const MADRID_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = {
  ko: {
    defaultHuman: '카스티야레일',
    defaultGuest: '이베리아트랜짓',
    aiPool: [
      '이베리아트랜짓', '시벨레스철도', '솔익스프레스', '레티로라인',
      '만사나레스운수', '그란비아레일', '아토차모빌리티', '살라망카전철',
      '마요르트램', '카스테야나철도', '알칼라익스프레스', '시에라레일',
    ],
  },
  en: {
    defaultHuman: 'Castilla Rail',
    defaultGuest: 'Iberia Transit',
    aiPool: [
      'Iberia Transit', 'Cibeles Rail', 'Sol Express', 'Retiro Line',
      'Manzanares Mobility', 'Gran Vía Rail', 'Atocha Transit', 'Salamanca Electric',
      'Mayor Tramway', 'Castellana Rail', 'Alcalá Express', 'Sierra Line',
    ],
  },
  ja: {
    defaultHuman: 'カスティーリャ鉄道',
    defaultGuest: 'イベリア交通',
    aiPool: [
      'イベリア交通', 'シベレス鉄道', 'ソル急行', 'レティーロ線',
      'マンサナレス運輸', 'グランビア鉄道', 'アトーチャ交通', 'サラマンカ電鉄',
      'マヨール軌道', 'カステリャーナ鉄道', 'アルカラ急行', 'シエラライン',
    ],
  },
  'zh-CN': {
    defaultHuman: '卡斯蒂利亚铁路',
    defaultGuest: '伊比利亚捷运',
    aiPool: [
      '伊比利亚捷运', '西贝莱斯铁路', '太阳门快线', '丽池干线',
      '曼萨纳雷斯交运', '格兰大道轨交', '阿托查快轨', '萨拉曼卡电铁',
      '马约尔电车', '卡斯蒂利亚快线', '阿尔卡拉铁道', '谢拉轨道',
    ],
  },
  'zh-TW': {
    defaultHuman: '卡斯提亞鐵路',
    defaultGuest: '伊比利亞捷運',
    aiPool: [
      '伊比利亞捷運', '西貝萊斯鐵路', '太陽門快線', '麗池幹線',
      '曼薩納雷斯交運', '格蘭大道軌交', '阿托查快軌', '薩拉曼卡電鐵',
      '馬約爾電車', '卡斯提亞快線', '阿爾卡拉鐵道', '謝拉軌道',
    ],
  },
  ru: {
    defaultHuman: 'Кастилия Рейл',
    defaultGuest: 'Иберия Транзит',
    aiPool: [
      'Иберия Транзит', 'Сибелес Рейл', 'Соль Экспресс', 'Ретиро Лайн',
      'Мансанарес Транс', 'Гран-Виа Рейл', 'Аточа Транзит', 'Саламанка Электро',
      'Майор Трам', 'Кастельяна Рейл', 'Алькала Экспресс', 'Сьерра Лайн',
    ],
  },
  de: {
    defaultHuman: 'Kastilien Rail',
    defaultGuest: 'Iberia Transit',
    aiPool: [
      'Iberia Transit', 'Cibeles Bahn', 'Sol Express', 'Retiro Linie',
      'Manzanares Verkehr', 'Gran Vía Rail', 'Atocha Transit', 'Salamanca Elektrisch',
      'Mayor Tram', 'Castellana Bahn', 'Alcalá Express', 'Sierra Linie',
    ],
  },
  hi: {
    defaultHuman: 'कैस्टिला रेल',
    defaultGuest: 'इबेरिया ट्रांज़िट',
    aiPool: [
      'इबेरिया ट्रांज़िट', 'सिबेलेस रेल', 'सोल एक्सप्रेस', 'रेतीरो लाइन',
      'मंज़ानारेस परिवहन', 'ग्रान विया रेल', 'अटोचा ट्रांज़िट', 'सलामांका इलेक्ट्रिक',
      'मायोर ट्राम', 'कास्तेयाना रेल', 'अल्काला एक्सप्रेस', 'सिएरा लाइन',
    ],
  },
  es: {
    defaultHuman: 'Ferrocarril Castilla',
    defaultGuest: 'Iberia Tránsito',
    aiPool: [
      'Iberia Tránsito', 'Cibeles Rail', 'Sol Expreso', 'Línea Retiro',
      'Manzanares Movilidad', 'Gran Vía Rail', 'Atocha Tránsito', 'Salamanca Eléctrico',
      'Tranvía Mayor', 'Castellana Rail', 'Alcalá Expreso', 'Línea Sierra',
    ],
  },
  th: {
    defaultHuman: 'กัสติยาเรล',
    defaultGuest: 'ไอบีเรียทรานซิต',
    aiPool: [
      'ไอบีเรียทรานซิต', 'ซิเบเลสเรล', 'ซอลเอ็กซ์เพรส', 'เรตีโรไลน์',
      'มันซานาเรสโมบิลิตี', 'กรันบีอาเรล', 'อาโตชาทรานซิต', 'ซาลามังกาอิเล็กทริก',
      'มายอร์แทรมเวย์', 'กัสเตยานาเรล', 'อัลกาลาเอ็กซ์เพรส', 'เซียร์ราไลน์',
    ],
  },
};

export const MADRID_BGM_ACT_STYLES: LocalizedText<Record<BgmAct, string>> = {
  ko: { A: '스페인 기타 룸바', B: '마드리드 인디 일렉트로', C: '일렉트로 플라멩코 피날레' },
  en: { A: 'Spanish Guitar Rumba', B: 'Madrid Indie Electro', C: 'Electro Flamenco Finale' },
  ja: { A: 'スパニッシュ・ギター・ルンバ', B: 'マドリード・インディ・エレクトロ', C: 'エレクトロ・フラメンコ・フィナーレ' },
  'zh-CN': { A: '西班牙吉他伦巴', B: '马德里独立电音', C: '电音弗拉门戈终章' },
  'zh-TW': { A: '西班牙吉他倫巴', B: '馬德里獨立電音', C: '電音佛朗明哥終章' },
  ru: { A: 'Испанская гитарная румба', B: 'Мадридский инди-электро', C: 'Электро-фламенко финал' },
  de: { A: 'Spanische Gitarren-Rumba', B: 'Madrider Indie-Electro', C: 'Electro-Flamenco-Finale' },
  hi: { A: 'स्पेनिश गिटार रुम्बा', B: 'मैड्रिड इंडी इलेक्ट्रो', C: 'इलेक्ट्रो फ़्लेमेंको फिनाले' },
  es: { A: 'Rumba de guitarra española', B: 'Indie electro madrileño', C: 'Final electro flamenco' },
  th: { A: 'รุมบ้ากีตาร์สเปน', B: 'อินดี้อิเล็กโทรมาดริด', C: 'ฟินาเลอิเล็กโทรฟลาเมงโก' },
};

export const MADRID_WATER_I18N: Record<string, LocalizedText<string>> = {
  manzanares: {
    ko: '만사나레스 강',
    en: 'Manzanares River',
    ja: 'マンサナレス川',
    'zh-CN': '曼萨纳雷斯河',
    'zh-TW': '曼薩納雷斯河',
    ru: 'Река Мансанарес',
    de: 'Manzanares',
    hi: 'मंज़ानारेस नदी',
    es: 'Río Manzanares',
    th: 'แม่น้ำมันซานาเรส',
  },
};

export const MADRID_LINE_I18N: Record<string, LocalizedText<string>> = {
  L6: { ko: '6호선(순환)', en: 'Line 6 (Circular)', ja: '6号線(環状)', 'zh-CN': '6号线(环线)', 'zh-TW': '6號線(環線)', ru: 'Линия 6 (Кольцевая)', de: 'Linie 6 (Ring)', hi: 'लाइन 6 (सर्कुलर)', es: 'Línea 6 (Circular)', th: 'สาย 6 (วงแหวน)' },
  L1: { ko: '1호선', en: 'Line 1', ja: '1号線', 'zh-CN': '1号线', 'zh-TW': '1號線', ru: 'Линия 1', de: 'Linie 1', hi: 'लाइन 1', es: 'Línea 1', th: 'สาย 1' },
  L2: { ko: '2호선', en: 'Line 2', ja: '2号線', 'zh-CN': '2号线', 'zh-TW': '2號線', ru: 'Линия 2', de: 'Linie 2', hi: 'लाइन 2', es: 'Línea 2', th: 'สาย 2' },
  L3: { ko: '3호선', en: 'Line 3', ja: '3号線', 'zh-CN': '3号线', 'zh-TW': '3號線', ru: 'Линия 3', de: 'Linie 3', hi: 'लाइन 3', es: 'Línea 3', th: 'สาย 3' },
  L4: { ko: '4호선', en: 'Line 4', ja: '4号線', 'zh-CN': '4号线', 'zh-TW': '4號線', ru: 'Линия 4', de: 'Linie 4', hi: 'लाइन 4', es: 'Línea 4', th: 'สาย 4' },
  L5: { ko: '5호선', en: 'Line 5', ja: '5号線', 'zh-CN': '5号线', 'zh-TW': '5號線', ru: 'Линия 5', de: 'Linie 5', hi: 'लाइन 5', es: 'Línea 5', th: 'สาย 5' },
  L7: { ko: '7호선', en: 'Line 7', ja: '7号線', 'zh-CN': '7号线', 'zh-TW': '7號線', ru: 'Линия 7', de: 'Linie 7', hi: 'लाइन 7', es: 'Línea 7', th: 'สาย 7' },
  L9: { ko: '9호선', en: 'Line 9', ja: '9号線', 'zh-CN': '9号线', 'zh-TW': '9號線', ru: 'Линия 9', de: 'Linie 9', hi: 'लाइन 9', es: 'Línea 9', th: 'สาย 9' },
  L10: { ko: '10호선', en: 'Line 10', ja: '10号線', 'zh-CN': '10号线', 'zh-TW': '10號線', ru: 'Линия 10', de: 'Linie 10', hi: 'लाइन 10', es: 'Línea 10', th: 'สาย 10' },
  R: { ko: '라말 셔틀', en: 'Ramal Shuttle', ja: 'ラマル支線', 'zh-CN': '拉马尔支线', 'zh-TW': '拉馬爾支線', ru: 'Линия Рамаль', de: 'Ramal', hi: 'रामाल शटल', es: 'Ramal (R)', th: 'สายรามัล (ชัตเทิล)' },
};

export const MADRID_ZONE_I18N: Record<string, LocalizedText<string>> = {
  A: { ko: '카라반첼·오포르토', en: 'Carabanchel · Oporto', ja: 'カラバンチェル・オポルト', 'zh-CN': '卡拉班切尔·奥波尔托', 'zh-TW': '卡拉班切爾·奧波爾托', ru: 'Карабанчель · Опорто', de: 'Carabanchel · Oporto', hi: 'काराबांचेल · ओपोर्तो', es: 'Carabanchel · Oporto', th: 'การาบันเชล · โอปอร์โต' },
  B: { ko: '라티나·엑스트레마두라', en: 'Latina · Extremadura', ja: 'ラティーナ・エストレマドゥーラ', 'zh-CN': '拉丁区·埃斯特雷马杜拉', 'zh-TW': '拉丁區·埃斯特雷馬杜拉', ru: 'Латина · Эстремадура', de: 'Latina · Extremadura', hi: 'लातीना · एक्सत्रेमादुरा', es: 'Latina · Extremadura', th: 'ลาตีนา · เอซเตรมาดูรา' },
  C: { ko: '아르간수엘라·델리시아스', en: 'Arganzuela · Delicias', ja: 'アルガンスエラ・デリシアス', 'zh-CN': '阿尔甘苏埃拉·德利西亚斯', 'zh-TW': '阿爾甘蘇埃拉·德利西亞斯', ru: 'Аргансуэла · Делисьяс', de: 'Arganzuela · Delicias', hi: 'आर्गांज़ुएला · देलीसियास', es: 'Arganzuela · Delicias', th: 'อาร์กันซูเอลา · เดลิเซียส' },
  D: { ko: '파시피코·사인스', en: 'Pacífico · Sainz', ja: 'パシフィコ・サインス', 'zh-CN': '帕西菲科·赛因斯', 'zh-TW': '帕西菲科·賽因斯', ru: 'Пасифико · Саинс', de: 'Pacífico · Sainz', hi: 'पासीफ़िको · साइंज़', es: 'Pacífico · Sainz', th: 'ปาซีฟีโก · ไซนซ์' },
  E: { ko: '몽클로아·대학도시', en: 'Moncloa · University', ja: 'モンクロア・大学都市', 'zh-CN': '蒙克洛亚·大学城', 'zh-TW': '蒙克洛亞·大學城', ru: 'Монклоа · Университет', de: 'Moncloa · Universität', hi: 'मोंक्लोआ · विश्वविद्यालय', es: 'Moncloa · Universitaria', th: 'มองโกลอา · มหาวิทยาลัย' },
  F: { ko: '참베리·콰트로 카미노스', en: 'Chamberí · Cuatro Caminos', ja: 'チャンベリ・クアトロ・カミノス', 'zh-CN': '钱贝里·四路广场', 'zh-TW': '錢貝里·四路廣場', ru: 'Чамбери · Куатро-Каминос', de: 'Chamberí · Cuatro Caminos', hi: 'चाम्बेरी · क्वात्रो कामिनोस', es: 'Chamberí · Cuatro Caminos', th: 'ชัมเบรี · กวาโตรกามีโนส' },
  G: { ko: '엠바하도레스·아토차', en: 'Embajadores · Atocha', ja: 'エンバハドーレス・アトーチャ', 'zh-CN': '大使区·阿托查', 'zh-TW': '大使區·阿托查', ru: 'Эмбахадорес · Аточа', de: 'Embajadores · Atocha', hi: 'एम्बाहादोरेस · अटोचा', es: 'Embajadores · Atocha', th: 'เอมบาฆาโดเรส · อาโตชา' },
  H: { ko: '아르궤예스·라 라티나', en: 'Argüelles · La Latina', ja: 'アルグエリェス・ラ・ラティーナ', 'zh-CN': '阿尔圭耶斯·拉丁老城', 'zh-TW': '阿爾圭耶斯·拉丁老城', ru: 'Аргуэльес · Ла-Латина', de: 'Argüelles · La Latina', hi: 'आर्गुएयेस · ला लातीना', es: 'Argüelles · La Latina', th: 'อาร์กูเอเยส · ลาลาตีนา' },
  I: { ko: '말라사냐·빌바오', en: 'Malasaña · Bilbao', ja: 'マラサーニャ・ビルバオ', 'zh-CN': '马拉萨尼亚·毕尔巴鄂', 'zh-TW': '馬拉薩尼亞·畢爾包', ru: 'Маласанья · Бильбао', de: 'Malasaña · Bilbao', hi: 'मालासान्या · बिलबाओ', es: 'Malasaña · Bilbao', th: 'มาลาซาญา · บิลบาโอ' },
  J: { ko: '카스테야나·디에고 데 레온', en: 'Castellana · Diego de León', ja: 'カステリャーナ・ディエゴ', 'zh-CN': '卡斯蒂利亚·莱昂', 'zh-TW': '卡斯提亞·萊昂', ru: 'Кастельяна · Диего-де-Леон', de: 'Castellana · Diego de León', hi: 'कास्तेयाना · दिएगो दे लेओन', es: 'Castellana · Diego de León', th: 'กัสเตยานา · ดิเอโกเดเลออน' },
  K: { ko: '살라망카·고야', en: 'Salamanca · Goya', ja: 'サラマンカ・ゴヤ', 'zh-CN': '萨拉曼卡·戈雅', 'zh-TW': '薩拉曼卡·戈雅', ru: 'Саламанка · Гойя', de: 'Salamanca · Goya', hi: 'सलामांका · गोया', es: 'Salamanca · Goya', th: 'ซาลามังกา · โกยา' },
  L: { ko: '그란 비아·세라노', en: 'Gran Vía · Serrano', ja: 'グラン・ビア・セラーノ', 'zh-CN': '格兰大道·塞拉诺', 'zh-TW': '格蘭大道·塞拉諾', ru: 'Гран-Виа · Серрано', de: 'Gran Vía · Serrano', hi: 'ग्रान विया · सेरानो', es: 'Gran Vía · Serrano', th: 'กรันบีอา · เซร์ราโน' },
};

/** Helper to keep compact 10-locale station entries clean */
const st = (
  ko: string,
  es: string,
  ja: string,
  zhCN: string,
  zhTW: string,
  ru: string,
  hi: string,
  th: string,
  en = es,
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
});

export const MADRID_STATION_I18N: Record<string, LocalizedText<{ name: string; fullName?: string }>> = {
  // 42 Playable Cells
  cuatro_caminos: st('콰트로 카미노스', 'Cuatro Caminos', 'クアトロ・カミノス', '四路广场', '四路廣場', 'Куатро-Каминос', 'क्वात्रो कामिनोस', 'กวาโตรกามีโนส'),
  nuevos_ministerios: st('누에보스 미니스테리오스', 'Nuevos Ministerios', 'ヌエボス・ミニステリオス', '新部委', '新部委', 'Нуэвос-Министериос', 'नुएवोस मिनिस्तेरियोस', 'นูเอโบสมินิสเตริโอส'),
  avenida_de_america: st('아베니다 데 아메리카', 'Avenida de América', 'アベニダ・デ・アメリカ', '美洲大道', '美洲大道', 'Авенида-де-Америка', 'अवेनिदा दे अमेरिका', 'อาเบนิดาเดอาเมริกา'),
  diego_de_leon: st('디에고 데 레온', 'Diego de León', 'ディエゴ・デ・レオン', '迭戈·德莱昂', '迭戈·德萊昂', 'Диего-де-Леон', 'दिएगो दे लेओन', 'ดิเอโกเดเลออน'),
  manuel_becerra: st('마누엘 베세라', 'Manuel Becerra', 'マヌエル・ベセラ', '曼努埃尔·贝塞拉', '曼努埃爾·貝塞拉', 'Мануэль-Бесерра', 'मानुएल बेसेरा', 'มานูเอลเบเซร์รา'),
  sainz_de_baranda: st('사인스 데 바란다', 'Sainz de Baranda', 'サインス・デ・バランダ', '赛因斯·德巴兰达', '賽因斯·德巴蘭達', 'Саинс-де-Баранда', 'साइंज़ दे बारांदा', 'ไซนซ์เดบารันดา'),
  conde_de_casal: st('콘데 데 카살', 'Conde de Casal', 'コンデ・デ・カサル', '卡萨尔伯爵', '卡薩爾伯爵', 'Конде-де-Касаль', 'कोंदे दे कासाल', 'กอนเดเดกาซัล'),
  pacifico: st('파시피코', 'Pacífico', 'パシフィコ', '帕西菲科', '帕西菲科', 'Пасифико', 'पासीफ़िको', 'ปาซีฟีโก'),
  mendez_alvaro: st('멘데스 알바로', 'Méndez Álvaro', 'メンデス・アルバロ', '门德斯·阿尔瓦罗', '門德斯·阿爾瓦羅', 'Мендес-Альваро', 'मेंदेज़ अल्वारो', 'เมนเดซอัลบาโร'),
  legazpi: st('레가스피', 'Legazpi', 'レガスピ', '莱加斯皮', '萊加斯皮', 'Легаспи', 'लेगाज़पी', 'เลกัซปี'),
  plaza_eliptica: st('플라사 엘립티카', 'Plaza Elíptica', 'プラサ・エリプティカ', '椭圆广场', '橢圓廣場', 'Пласа-Элиптика', 'प्लाज़ा एलिप्तिका', 'ปลาซาเอลีปติกา'),
  oporto: st('오포르토', 'Oporto', 'オポルト', '奥波尔托', '奧波爾托', 'Опорто', 'ओपोर्तो', 'โอปอร์โต'),
  laguna: st('라구나', 'Laguna', 'ラグナ', '拉古纳', '拉古納', 'Лагуна', 'लागुना', 'ลากูนา'),
  alto_de_extremadura: st('알토 데 엑스트레마두라', 'Alto de Extremadura', 'アルト・デ・エストレマドゥーラ', '埃斯特雷马杜拉高地', '埃斯特雷馬杜拉高地', 'Альто-де-Эстремадура', 'आल्तो दे एक्सत्रेमादुरा', 'อัลโตเดเอซเตรมาดูรา'),
  principe_pio: st('프린시페 피오', 'Príncipe Pío', 'プリンシペ・ピオ', '皮奥王子', '皮奧王子', 'Принсипе-Пио', 'प्रिंसिपे पियो', 'ปรินซิเปปีโอ'),
  arguelles: st('아르궤예스', 'Argüelles', 'アルグエリェス', '阿尔圭耶斯', '阿爾圭耶斯', 'Аргуэльес', 'आर्गुएयेस', 'อาร์กูเอเยส'),
  moncloa: st('몽클로아', 'Moncloa', 'モンクロア', '蒙克洛亚', '蒙克洛亞', 'Монклоа', 'मोंक्लोआ', 'มองโกลอา'),
  ciudad_universitaria: st('시우다드 우니베르시타리아', 'Ciudad Universitaria', '大学都市', '大学城', '大學城', 'Сьюдад-Университариа', 'सियुदाद उनिवेर्सितारिया', 'เมืองมหาวิทยาลัย'),
  guzman_el_bueno: st('구스만 엘 부에노', 'Guzmán el Bueno', 'グスマン・エル・ブエノ', '古斯曼·埃尔布埃诺', '古斯曼·埃爾布埃諾', 'Гусман-эль-Буэно', 'गुज़्मान एल बुएनो', 'กุซมันเอลบูเอโน'),
  canal: st('카날', 'Canal', 'カナル', '运河', '運河', 'Каналь', 'कानाल', 'กานัล'),
  gregorio_maranon: st('그레고리오 마라뇬', 'Gregorio Marañón', 'グレゴリオ・マラニョン', '格雷戈里奥·马拉尼翁', '格雷戈里奧·馬拉尼翁', 'Грегорио-Мараньон', 'ग्रेगोरियो मारान्योन', 'เกรโกริโอมาราญอน'),
  san_bernardo: st('산 베르나르도', 'San Bernardo', 'サン・ベルナルド', '圣贝尔纳多', '聖貝爾納多', 'Сан-Бернардо', 'सान बेर्नार्दो', 'ซานเบร์นาร์โด'),
  bilbao: st('빌바오', 'Bilbao', 'ビルバオ', '毕尔巴鄂', '畢爾包', 'Бильбао', 'बिलबाओ', 'บิลบาโอ'),
  alonso_martinez: st('알론소 마르티네스', 'Alonso Martínez', 'アロンソ・マルティネス', '阿隆索·马丁内斯', '阿隆索·馬丁內斯', 'Алонсо-Мартинес', 'अलोंसो मार्तिनेज़', 'อาลอนโซมาร์ตีเนซ'),
  tribunal: st('트리부날', 'Tribunal', 'トリブナル', '法院', '法院', 'Трибуналь', 'त्रिबुनाल', 'ตริบูนัล'),
  serrano: st('세라노', 'Serrano', 'セラーノ', '塞拉诺', '塞拉諾', 'Серрано', 'सेरानो', 'เซร์ราโน'),
  nunez_de_balboa: st('누녜스 데 발보아', 'Núñez de Balboa', 'ヌニェス・デ・バルボア', '努涅斯·德巴尔博亚', '努涅斯·德巴爾博亞', 'Нуньес-де-Бальбоа', 'नुन्येज़ दे बाल्बोआ', 'นูเญซเดบัลโบอา'),
  goya: st('고야', 'Goya', 'ゴヤ', '戈雅', '戈雅', 'Гойя', 'गोया', 'โกยา'),
  principe_de_vergara: {
    ...st('프린시페 데 베르가라', 'Príncipe de Vergara', 'プリンシペ・デ・ベルガラ', '贝尔加拉王子', '貝爾加拉王子', 'Пр. де Вергара', 'प्रिंसिपे दे वेर्गारा', 'ปรินซิเปเดเบร์การา'),
    ru: { name: 'Пр. де Вергара', fullName: 'Принсипе-де-Вергара' },
  },
  retiro: st('레티로', 'Retiro', 'レティーロ', '丽池公园', '麗池公園', 'Ретиро', 'रेतीरो', 'เรตีโร'),
  plaza_de_espana: st('스페인 광장', 'Plaza de España', 'スペイン広場', '西班牙广场', '西班牙廣場', 'Пласа-де-Эспанья', 'प्लाज़ा दे एस्पान्या', 'ปลาซาเดเอสปาญา'),
  callao: st('카야오', 'Callao', 'カリャオ', '卡亚俄', '卡亞俄', 'Кальяо', 'कायाओ', 'กายาโอ'),
  gran_via: st('그란 비아', 'Gran Vía', 'グラン・ビア', '格兰大道', '格蘭大道', 'Гран-Виа', 'ग्रान विया', 'กรันบีอา'),
  opera: st('오페라', 'Ópera', 'オペラ', '歌剧院', '歌劇院', 'Опера', 'ओपेरा', 'โอเปรา'),
  sol: st('솔', 'Sol', 'ソル', '太阳门', '太陽門', 'Соль', 'सोल', 'ซอล'),
  estacion_del_arte: st('에스타시온 델 아르테', 'Estación del Arte', '芸術駅', '艺术站', '藝術站', 'Эстасьон-дель-Арте', 'एस्तासियोन देल आर्ते', 'เอสตาซิออนเดลอาร์เต'),
  atocha: st('아토차', 'Atocha', 'アトーチャ', '阿托查', '阿托查', 'Аточа', 'अटोचा', 'อาโตชา'),
  la_latina: st('라 라티나', 'La Latina', 'ラ・ラティーナ', '拉丁老城', '拉丁老城', 'Ла-Латина', 'ला लातीना', 'ลาลาตีนา'),
  embajadores: st('엠바하도레스', 'Embajadores', 'エンバハドーレス', '大使站', '大使站', 'Эмбахадорес', 'एम्बाहादोरेस', 'เอมบาฆาโดเรส'),
  delicias: st('델리시아스', 'Delicias', 'デリシアス', '德利西亚斯', '德利西亞斯', 'Делисьяс', 'देलीसियास', 'เดลิเซียส'),
  piramides: st('피라미데스', 'Pirámides', 'ピラミデス', '金字塔', '金字塔', 'Пирамидес', 'पिरामिदेस', 'ปีรามิเดส'),
  marques_de_vadillo: st('마르케스 데 바디요', 'Marqués de Vadillo', 'マルケス・デ・バディージョ', '巴迪略侯爵', '巴迪略侯爵', 'Маркес-де-Вадильо', 'मार्केस दे वादीयो', 'มาร์เกสเดบาดิโย'),

  // 31 Omitted Intermediate Stops (Dots)
  republica_argentina: st('레푸블리카 아르헨티나', 'República Argentina', 'アルゼンチン共和国', '阿根廷共和国', '阿根廷共和國', 'Република-Архентина', 'रेपुब्लिका आर्हेंतीना', 'เรปูบลิกาอาร์เฆนตีนา'),
  odonnell: st('오도넬', "O'Donnell", 'オドネル', '奥唐奈', '奧唐奈', 'О’Доннелл', 'ओडॉनेल', 'โอดอนเนล'),
  arganzuela_planetario: st('아르간수엘라·플라네타리오', 'Arganzuela-Planetario', 'アルガンスエラ天文館', '天文馆', '天文館', 'Аргансуэла-Планетарио', 'आर्गांज़ुएला-प्लानेतारियो', 'อาร์กันซูเอลา-ปลาเนตาริโอ'),
  usera: st('우세라', 'Usera', 'ウセラ', '乌塞拉', '烏塞拉', 'Усера', 'उसेरा', 'อูเซรา'),
  opanel: st('오파녤', 'Opañel', 'オパニェル', '奥帕涅尔', '奧帕涅爾', 'Опаньель', 'ओपान्येल', 'โอปาเญล'),
  carpetana: st('카르페타나', 'Carpetana', 'カルペタナ', '卡尔佩塔纳', '卡爾佩塔納', 'Карпетана', 'कार्पेताना', 'การ์เปตานา'),
  lucero: st('루세로', 'Lucero', 'ルセロ', '卢塞罗', '盧塞羅', 'Лусеро', 'लुसेरो', 'ลูเซโร'),
  puerta_del_angel: st('푸에르타 델 앙헬', 'Puerta del Ángel', '天使之門', '天使之门', '天使之門', 'Пуэрта-дель-Анхель', 'पुएर्ता देल आंगेल', 'ปูเอร์ตาเดลอันเฆล'),
  vicente_aleixandre: st('비센테 알레익산드레', 'Vicente Aleixandre', 'ビセンテ・アレイクサンドレ', '阿莱克桑德雷', '阿萊克桑德雷', 'Висенте-Алейксандре', 'विसेंते अलेक्सान्द्रे', 'บิเซนเตอาเลย์ซันเดร'),
  rios_rosas: st('리오스 로사스', 'Ríos Rosas', 'リオス・ロサス', '里奥斯·罗萨斯', '里奧斯·羅薩斯', 'Риос-Росас', 'रियोस रोसास', 'รีโอสโรซัส'),
  iglesia: st('이글레시아', 'Iglesia', 'イグレシア', '教堂站', '教堂站', 'Иглесия', 'इग्लेसिया', 'อิเกลเซีย'),
  tirso_de_molina: st('티르소 데 몰리나', 'Tirso de Molina', 'ティルソ・デ・モリーナ', '蒂尔索·德莫利纳', '蒂爾索·德莫利納', 'Тирсо-де-Молина', 'तिर्सो दे मोलीना', 'ติร์โซเดโมลีนา'),
  anton_martin: st('안톤 마르틴', 'Antón Martín', 'アントン・マルティン', '安东·马丁', '安東·馬丁', 'Антон-Мартин', 'अंतोन मार्तिन', 'อันโตนมาร์ติน'),
  menendez_pelayo: st('메넨데스 펠라요', 'Menéndez Pelayo', 'メネンデス・ペラヨ', '梅嫩德斯·佩拉约', '梅嫩德斯·佩拉約', 'Менендес-Пелайо', 'मेनेंदेज़ पेलायो', 'เมเนนเดซเปลาโย'),
  quevedo: st('케베도', 'Quevedo', 'ケベド', '克维多', '克維多', 'Кеведо', 'केवेदो', 'เกเบโด'),
  santo_domingo: st('산토 도밍고', 'Santo Domingo', 'サント・ドミンゴ', '圣多明各', '聖多明各', 'Санто-Доминго', 'सांतो दोमिंगो', 'ซานโตโดมิงโก'),
  sevilla: st('세비야', 'Sevilla', 'セビリア', '塞维利亚', '塞維利亞', 'Севилья', 'सेविया', 'เซบิยา'),
  banco_de_espana: st('스페인 은행', 'Banco de España', 'スペイン銀行', '西班牙银行', '西班牙銀行', 'Банко-де-Эспанья', 'बांको दे एस्पान्या', 'บังโกเดเอสปาญา'),
  ventura_rodriguez: st('벤투라 로드리게스', 'Ventura Rodríguez', 'ベントゥーラ・ロドリゲス', '文图拉·罗德里格斯', '文圖拉·羅德里格斯', 'Вентура-Родригес', 'वेंतुरा रोद्रिगेज़', 'เบนตูราโรดริเกซ'),
  lavapies: st('라바피에스', 'Lavapiés', 'ラバピエス', '拉瓦皮耶斯', '拉瓦皮耶斯', 'Лавапьес', 'लावापिएस', 'ลาบาปิเอส'),
  palos_de_la_frontera: st('팔로스 데 라 프론테라', 'Palos de la Frontera', '帕洛斯', '帕洛斯边境', '帕洛斯邊境', 'Палос-де-ла-Фронтера', 'पालोस दे ला फ्रोंतेरा', 'ปาโลสเดลาฟรอนเตรา'),
  colon: st('콜론', 'Colón', 'コロン', '哥伦布', '哥倫布', 'Колон', 'कोलोन', 'โกลอน'),
  velazquez: st('벨라스케스', 'Velázquez', 'ベラスケス', '委拉斯开兹', '委拉斯開茲', 'Веласкес', 'वेलाज़्केज़', 'เบลัซเกซ'),
  lista: st('리스타', 'Lista', 'リスタ', '利斯塔', '利斯塔', 'Листа', 'लिस्ता', 'ลิสตา'),
  ruben_dario: st('루벤 다리오', 'Rubén Darío', 'ルベン・ダリオ', '鲁本·达里奥', '魯本·達里奧', 'Рубен-Дарио', 'रुबेन दारियो', 'รูเบนดาริโอ'),
  chueca: st('추에카', 'Chueca', 'チュエカ', '丘埃卡', '丘埃卡', 'Чуэка', 'चुएका', 'ชูเอกา'),
  puerta_de_toledo: st('푸에르타 데 톨레도', 'Puerta de Toledo', 'トレド門', '托莱多门', '托萊多門', 'Пуэрта-де-Толедо', 'पुएर्ता दे तोलेदो', 'ปูเอร์ตาเดโตเลโด'),
  urgel: st('우르헬', 'Urgel', 'ウルヘル', '乌尔赫尔', '烏爾赫爾', 'Урхель', 'उर्हेल', 'อูร์เฆล'),
  islas_filipinas: st('이슬라스 필리피나스', 'Islas Filipinas', 'フィリピン諸島', '菲律宾群岛', '菲律賓群島', 'Ислас-Филипинас', 'इस्लास फ़िलिपीनास', 'อิสลัสฟิลิปินัส'),
  alonso_cano: st('알론소 카노', 'Alonso Cano', 'アロンソ・カノ', '阿隆索·卡诺', '阿隆索·卡諾', 'Алонсо-Кано', 'अलोंसो कानो', 'อาลอนโซกาโน'),
  ibiza: st('이비사', 'Ibiza', 'イビサ', '伊维萨', '伊維薩', 'Ибиса', 'इबीज़ा', 'อิบิซา'),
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
  th: [string, string]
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
});

export const MADRID_CARD_I18N: Record<string, LocalizedText<{ title: string; text: string }>> = {
  'es-news-1': card(
    ['San Isidro Festival Service', 'Receive an extra fare settlement immediately.'],
    ['サン・イシドロ祭特別輸送', '運賃精算をもう1回受け取る。'],
    ['圣伊西德罗节加开专列', '额外领取一次票款结算。'],
    ['聖伊西德羅節加開專列', '額外領取一次票款結算。'],
    ['Праздник Сан-Исидро', 'Получите дополнительную выплату сборов немедленно.'],
    ['San-Isidro-Sonderverkehr', 'Erhalte sofort eine zusätzliche Fahrgeldabrechnung.'],
    ['सैन इसिद्रो उत्सव विशेष सेवा', 'तुरंत एक अतिरिक्त किराया निपटान प्राप्त करें।'],
    ['Servicio especial de San Isidro', 'Cobra de inmediato una liquidación de tarifas adicional.'],
    ['เดินรถพิเศษเทศกาลซานอิซิดโร', 'รับรายได้ค่าโดยสารเพิ่มอีก 1 รอบทันที']
  ),
  'es-news-2': card(
    ['Atocha High-Speed Rail Surge', 'Advance to Atocha. Pay rent if operated by another player.'],
    ['アトーチャ高速鉄道連携', 'アトーチャへ移動する。運営社がいれば使用料を支払う。'],
    ['阿托查高铁客流高峰', '前往阿托查站。如有运营方须支付使用费。'],
    ['阿托查高鐵客流高峰', '前往阿托查站。如有營運方須支付使用費。'],
    ['Высокоскоростной поток в Аточе', 'Перейдите на Аточу. Если есть оператор, заплатите сбор.'],
    ['Hochgeschwindigkeitswelle in Atocha', 'Rücke nach Atocha vor. Zahle Gebühr, falls vergeben.'],
    ['अटोचा हाई-स्पीड रेल भीड़', 'अटोचा पर जाएँ। यदि किसी का है तो किराया दें।'],
    ['Enlace de alta velocidad en Atocha', 'Avanza hasta Atocha. Si tiene operador, paga la tarifa.'],
    ['ผู้โดยสารรถไฟความเร็วสูงล้นอาโตชา', 'ไปที่สถานีอาโตชา หากมีผู้เดินรถ ให้จ่ายค่าใช้สถานี']
  ),
  'es-news-3': card(
    ['El Rastro Sunday Market', 'Advance to La Latina. Pay rent if operated by another player.'],
    ['ラ・ラティーナ日曜市', 'ラ・ラティーナへ移動する。運営社がいれば使用料を支払う。'],
    ['拉丁老城周日跳蚤市场', '前往拉丁老城站。如有运营方须支付使用费。'],
    ['拉丁老城週日跳蚤市場', '前往拉丁老城站。如有營運方須支付使用費。'],
    ['Воскресный рынок Эль-Растро', 'Перейдите на Ла-Латину. Если есть оператор, заплатите сбор.'],
    ['Sonntagsmarkt El Rastro', 'Rücke nach La Latina vor. Zahle Gebühr, falls vergeben.'],
    ['एल रास्त्रो रविवार बाज़ार', 'ला लातीना पर जाएँ। यदि किसी का है तो किराया दें।'],
    ['Domingo de El Rastro', 'Avanza hasta La Latina. Si tiene operador, paga la tarifa.'],
    ['ตลาดนัดวันอาทิตย์เอลรัสโตร', 'ไปที่สถานีลาลาตีนา หากมีผู้เดินรถ ให้จ่ายค่าใช้สถานี']
  ),
  'es-news-4': card(
    ['Circular Line Morning Rush', 'Advance to the nearest Transfer Hub. Pay 2× rent if owned.'],
    ['6号線環状朝ラッシュ', '最寄りの乗換ハブへ移動する。運営社がいれば使用料2倍。'],
    ['6号环线早高峰大客流', '前往最近的换乘枢纽。如有运营方须支付2倍使用费。'],
    ['6號環線早高峰大客流', '前往最近的轉乘樞紐。如有營運方須支付2倍使用費。'],
    ['Утренний час пик на Кольцевой', 'Перейдите к ближайшему узлу пересадки. Сбор вдвойне.'],
    ['Morgenverkehr auf der Ringlinie', 'Rücke zum nächsten Knoten vor. Zahle doppelte Gebühr.'],
    ['सर्कुलर लाइन सुबह की भीड़', 'निकटतम ट्रांसफ़र हब पर जाएँ। मालिक होने पर दोगुना किराया दें।'],
    ['Hora punta en la Circular', 'Avanza hasta el nodo de transbordo más cercano. Si tiene operador, paga el doble de la tarifa.'],
    ['ชั่วโมงเร่งด่วนเช้าบนสายวงแหวน', 'ไปยังสถานีชุมทางที่ใกล้ที่สุด หากมีผู้เดินรถ จ่ายค่าใช้สถานี 2 เท่า']
  ),
  'es-news-5': card(
    ['Circular Line Evening Rush', 'Advance to the nearest Transfer Hub. Pay 2× rent if owned.'],
    ['6号線環状帰宅ラッシュ', '最寄りの乗換ハブへ移動する。運営社がいれば使用料2倍。'],
    ['6号环线晚高峰大客流', '前往最近的换乘枢纽。如有运营方须支付2倍使用费。'],
    ['6號環線晚高峰大客流', '前往最近的轉乘樞紐。如有營運方須支付2倍使用費。'],
    ['Вечерний час пик на Кольцевой', 'Перейдите к ближайшему узлу пересадки. Сбор вдвойне.'],
    ['Abendverkehr auf der Ringlinie', 'Rücke zum nächsten Knoten vor. Zahle doppelte Gebühr.'],
    ['सर्कुलर लाइन शाम की भीड़', 'निकटतम ट्रांसफ़र हब पर जाएँ। मालिक होने पर दोगुना किराया दें।'],
    ['Hora punta de tarde en la Circular', 'Avanza hasta el nodo de transbordo más cercano. Si tiene operador, paga el doble de la tarifa.'],
    ['ชั่วโมงเร่งด่วนเย็นบนสายวงแหวน', 'ไปยังสถานีชุมทางที่ใกล้ที่สุด หากมีผู้เดินรถ จ่ายค่าใช้สถานี 2 เท่า']
  ),
  'es-news-6': card(
    ['Retiro & Royal Opera Night', 'Advance to the nearest Landmark. If owned, pay dice sum × 10.'],
    ['レティーロ・王立劇場の夜', '最寄りの名所へ移動する。運営社がいればサイコロ合計×10を支払う。'],
    ['丽池与皇家剧院文化夜', '前往最近的地标站。如有运营方须支付骰子点数×10。'],
    ['麗池與皇家劇院文化夜', '前往最近的地標站。如有營運方須支付骰子點數×10。'],
    ['Культурная ночь Ретиро и Оперы', 'Перейдите к ближайшей достопримечательности. Оплата: кубики × 10.'],
    ['Kulturnacht Retiro & Oper', 'Rücke zum nächsten Wahrzeichen vor. Zahle Augensumme × 10.'],
    ['रेतीरो और ओपेरा सांस्कृतिक रात', 'निकटतम लैंडमार्क पर जाएँ। मालिक होने पर पासे का योग × 10 दें।'],
    ['Noche cultural en Retiro y Ópera', 'Avanza hasta el lugar emblemático más cercano. Si tiene operador, paga la suma de los dados × 10.'],
    ['ค่ำคืนเรตีโรและโรงอุปรากรหลวง', 'ไปยังแลนด์มาร์กที่ใกล้ที่สุด หากมีผู้เดินรถ จ่ายผลรวมลูกเต๋า × 10']
  ),
  'es-news-7': card(
    ['Station Digital Signage Deal', 'Collect €3M.'],
    ['駅デジタル広告契約', '300万€を受け取る。'],
    ['车站数字广告签约', '获得300万€。'],
    ['車站數位廣告簽約', '獲得300萬€。'],
    ['Контракт на цифровую рекламу', 'Получите 3 млн €.'],
    ['Vertrag für digitale Bahnhofswerbung', 'Erhalte 3 Mio. €.'],
    ['स्टेशन डिजिटल विज्ञापन अनुबंध', '€3M प्राप्त करें।'],
    ['Contrato de publicidad digital', 'Cobra 3 M €.'],
    ['สัญญาป้ายโฆษณาดิจิทัลในสถานี', 'รับ €3 ล้าน']
  ),
  'es-news-8': card(
    ['Punctuality Excellence Award', 'Service Resume Pass. Keep until needed to leave suspension.'],
    ['定時運行最優秀賞', '運行再開権。運行停止時に使用できる。'],
    ['准点运营示范奖', '复运通行证。停运时可使用。'],
    ['準點營運示範獎', '復運通行證。停運時可使用。'],
    ['Премия за пунктуальность', 'Пропуск возобновления. Сохраните до приостановки.'],
    ['Preis für Pünktlichkeit', 'Freigabeschein. Für eine Betriebssperre aufheben.'],
    ['समयबद्धता उत्कृष्टता पुरस्कार', 'सेवा बहाली पास। निलंबन हटने तक सुरक्षित रखें।'],
    ['Premio de puntualidad', 'Pase de reanudación. Consérvalo hasta necesitarlo para salir de una suspensión.'],
    ['รางวัลเดินรถตรงเวลายอดเยี่ยม', 'บัตรกลับมาเดินรถ เก็บไว้ใช้เมื่อถูกระงับการเดินรถ']
  ),
  'es-news-9': card(
    ['Signal Adjustment Delay', 'Move back 3 stations along your recent trail.'],
    ['信号調整による折り返し', '通ってきた道を3駅分戻る。'],
    ['信号调试临时折返', '沿途后退3站。'],
    ['訊號調試臨時折返', '沿途後退3站。'],
    ['Задержка из-за настройки сигналов', 'Вернитесь на 3 станции назад по маршруту.'],
    ['Signalstörung — Rücksetzung', 'Gehe 3 Stationen auf deiner Strecke zurück.'],
    ['सिग्नल समायोजन देरी', 'अपने हाल के मार्ग पर 3 स्टेशन पीछे जाएँ।'],
    ['Retraso por ajuste de señales', 'Retrocede 3 estaciones por tu recorrido reciente.'],
    ['ล่าช้าจากการปรับระบบอาณัติสัญญาณ', 'ถอยกลับไปตามทางเดิม 3 ช่อง']
  ),
  'es-news-10': card(
    ['Emergency Track Inspection', 'Service Suspended.'],
    ['緊急線路点検', '運行停止。'],
    ['紧急线路检修', '暂停运营。'],
    ['緊急線路檢修', '暫停營運。'],
    ['Экстренная проверка путей', 'Движение приостановлено.'],
    ['Notfall-Gleisprüfung', 'Betrieb ausgesetzt.'],
    ['आपातकालीन ट्रैक निरीक्षण', 'सेवा निलंबित।'],
    ['Inspección urgente de vías', 'Servicio suspendido.'],
    ['ตรวจสอบรางฉุกเฉิน', 'ระงับการเดินรถ']
  ),
  'es-news-11': card(
    ['Summer Cooling Retrofit', 'Pay €1.5M per facility level and €6M per complex.'],
    ['夏季冷房設備改修', '施設1段階ごとに150万€、複合駅ごとに600万€を支払う。'],
    ['夏季制冷设备升级', '每级设施支付150万€，每座综合体支付600万€。'],
    ['夏季製冷設備升級', '每級設施支付150萬€，每座綜合體支付600萬€。'],
    ['Модернизация охлаждения', 'Заплатите 1,5 млн € за уровень и 6 млн € за комплекс.'],
    ['Klimaanlagen-Nachrüstung', 'Zahle 1,5 Mio. € pro Stufe und 6 Mio. € pro Komplex.'],
    ['ग्रीष्मकालीन कूलिंग उन्नयन', 'प्रति स्तर €1.5M और प्रति कॉम्प्लेक्स €6M दें।'],
    ['Renovación de climatización', 'Paga 1,5 M € por cada nivel de instalación y 6 M € por cada complejo.'],
    ['ปรับปรุงระบบทำความเย็นรับฤดูร้อน', 'จ่ายระดับการพัฒนาละ €1.5 ล้าน และคอมเพล็กซ์ละ €6 ล้าน']
  ),
  'es-news-12': card(
    ['New Year Countdown at Sol', 'Advance to Sol. Pay rent if operated by another player.'],
    ['プエルタ・デル・ソルの年越し', 'ソルへ移動する。運営社がいれば使用料を支払う。'],
    ['太阳门广场跨年盛典', '前往太阳门站。如有运营方须支付使用费。'],
    ['太陽門廣場跨年盛典', '前往太陽門站。如有營運方須支付使用費。'],
    ['Новогодний отсчёт на Соль', 'Перейдите на Соль. Если есть оператор, заплатите сбор.'],
    ['Silvester auf der Puerta del Sol', 'Rücke nach Sol vor. Zahle Gebühr, falls vergeben.'],
    ['सोल में नववर्ष उत्सव', 'सोल पर जाएँ। यदि किसी का है तो किराया दें।'],
    ['Campanadas en la Puerta del Sol', 'Avanza hasta Sol. Si tiene operador, paga la tarifa.'],
    ['เคานต์ดาวน์ปีใหม่ที่ซอล', 'ไปที่สถานีซอล หากมีผู้เดินรถ ให้จ่ายค่าใช้สถานี']
  ),
  'es-news-13': card(
    ['Serrano Shopping Season', 'Advance to Serrano. Pay rent if operated by another player.'],
    ['セラーノ通りショッピング特需', 'セラーノへ移動する。運営社がいれば使用料を支払う。'],
    ['塞拉诺购物季热潮', '前往塞拉诺站。如有运营方须支付使用费。'],
    ['塞拉諾購物季熱潮', '前往塞拉諾站。如有營運方須支付使用費。'],
    ['Сезон покупок на Серрано', 'Перейдите на Серрано. Если есть оператор, заплатите сбор.'],
    ['Einkaufssaison auf der Serrano', 'Rücke nach Serrano vor. Zahle Gebühr, falls vergeben.'],
    ['सेरानो शॉपिंग सीज़न', 'सेरानो पर जाएँ। यदि किसी का है तो किराया दें।'],
    ['Temporada comercial en Serrano', 'Avanza hasta Serrano. Si tiene operador, paga la tarifa.'],
    ['เทศกาลช็อปปิงย่านเซร์ราโน', 'ไปที่สถานีเซร์ราโน หากมีผู้เดินรถ ให้จ่ายค่าใช้สถานี']
  ),
  'es-news-14': card(
    ['Green Transit Grant', 'Collect €9M.'],
    ['環境交通補助金', '900万€を受け取る。'],
    ['绿色轨交发展补贴', '获得900万€。'],
    ['綠色軌交發展補貼', '獲得900萬€。'],
    ['Грант на зелёный транспорт', 'Получите 9 млн €.'],
    ['Förderung für grünen Nahverkehr', 'Erhalte 9 Mio. €.'],
    ['हरित परिवहन अनुदान', '€9M प्राप्त करें।'],
    ['Subvención de movilidad verde', 'Cobra 9 M €.'],
    ['เงินอุดหนุนการขนส่งสีเขียว', 'รับ €9 ล้าน']
  ),
  'es-news-15': card(
    ['Elected Iberian Transit Chair', 'Pay €3M to every other operator.'],
    ['イベリア鉄道協議会議長選出', '他の全運営社に300万€ずつ支払う。'],
    ['当选伊比利亚轨交联盟主席', '向其他每位运营方支付300万€。'],
    ['當選伊比利亞軌交聯盟主席', '向其他每位營運方支付300萬€。'],
    ['Избран главой Иберийского союза', 'Заплатите по 3 млн € каждому другому оператору.'],
    ['Vorsitz im Iberischen Verkehrsrat', 'Zahle jedem anderen Betreiber 3 Mio. €.'],
    ['इबेरियन ट्रांज़िट अध्यक्ष निर्वाचित', 'अन्य प्रत्येक ऑपरेटर को €3M दें।'],
    ['Elegido presidente del consorcio ibérico', 'Paga 3 M € a cada otro operador.'],
    ['ได้รับเลือกเป็นประธานการขนส่งไอบีเรีย', 'จ่ายให้ผู้เดินรถรายอื่นรายละ €3 ล้าน']
  ),
  'es-news-16': card(
    ['Speeding Violation Fine', 'Pay €900K.'],
    ['速度超過の過料', '90万€を支払う。'],
    ['超速运行违章罚款', '支付90万€。'],
    ['超速運行違章罰款', '支付90萬€。'],
    ['Штраф за превышение скорости', 'Заплатите 900 тыс. €.'],
    ['Bußgeld wegen Tempoüberschreitung', 'Zahle 900.000 €.'],
    ['अतिगति जुर्माना', '€900K दें।'],
    ['Multa por exceso de velocidad', 'Paga 900.000 €.'],
    ['ค่าปรับขับรถเร็วเกินกำหนด', 'จ่าย €900,000']
  ),
  'es-notice-1': card(
    ['Fare Revision Approved', 'Receive an extra fare settlement immediately.'],
    ['運賃改定認可', '運賃精算をもう1回受け取る。'],
    ['票制优化获批', '额外领取一次票款结算。'],
    ['票制優化獲批', '額外領取一次票款結算。'],
    ['Обновление тарифов утверждено', 'Получите дополнительную выплату сборов немедленно.'],
    ['Tarifreform genehmigt', 'Erhalte sofort eine zusätzliche Fahrgeldabrechnung.'],
    ['किराया संशोधन स्वीकृत', 'तुरंत एक अतिरिक्त किराया निपटान प्राप्त करें।'],
    ['Revisión tarifaria aprobada', 'Cobra de inmediato una liquidación de tarifas adicional.'],
    ['อนุมัติปรับอัตราค่าโดยสาร', 'รับรายได้ค่าโดยสารเพิ่มอีก 1 รอบทันที']
  ),
  'es-notice-2': card(
    ['Transit Card Clearing Rebate', 'Collect €12M.'],
    ['交通カード精算還付', '1,200万€を受け取る。'],
    ['交通卡清算返还', '获得1,200万€。'],
    ['交通卡清算返還', '獲得1,200萬€。'],
    ['Возврат клиринга транспортных карт', 'Получите 12 млн €.'],
    ['Rückerstattung aus Zeitkartenabrechnung', 'Erhalte 12 Mio. €.'],
    ['ट्रांज़िट कार्ड क्लियरिंग रिबेट', '€12M प्राप्त करें।'],
    ['Devolución de abono transporte', 'Cobra 12 M €.'],
    ['เงินคืนจากการหักบัญชีบัตรโดยสาร', 'รับ €12 ล้าน']
  ),
  'es-notice-3': card(
    ['Precision Safety Audit', 'Pay €3M.'],
    ['精密安全点検', '300万€を支払う。'],
    ['全线精密安全评估', '支付300万€。'],
    ['全線精密安全評估', '支付300萬€。'],
    ['Внеплановый аудит безопасности', 'Заплатите 3 млн €.'],
    ['Sicherheitsprüfung', 'Zahle 3 Mio. €.'],
    ['गहन सुरक्षा ऑडिट', '€3M दें।'],
    ['Auditoría de seguridad', 'Paga 3 M €.'],
    ['ตรวจสอบความปลอดภัยอย่างละเอียด', 'จ่าย €3 ล้าน']
  ),
  'es-notice-4': card(
    ['Station Retail Stake Sale', 'Collect €3M.'],
    ['駅ナカ商業持分売却', '300万€を受け取る。'],
    ['站内商业股权转让', '获得300万€。'],
    ['站內商業股權轉讓', '獲得300萬€。'],
    ['Продажа доли в торговле на станциях', 'Получите 3 млн €.'],
    ['Verkauf von Bahnhofsflächen', 'Erhalte 3 Mio. €.'],
    ['स्टेशन खुदरा हिस्सेदारी बिक्री', '€3M प्राप्त करें।'],
    ['Venta de participación comercial', 'Cobra 3 M €.'],
    ['ขายหุ้นพื้นที่ค้าปลีกในสถานี', 'รับ €3 ล้าน']
  ),
  'es-notice-5': card(
    ['Zero-Incident Commendation', 'Service Resume Pass. Keep until needed to leave suspension.'],
    ['無事故安全表彰', '運行再開権。運行停止時に使用できる。'],
    ['安全生产标兵表彰', '复运通行证。停运时可使用。'],
    ['安全生產標兵表彰', '復運通行證。停運時可使用。'],
    ['Благодарность за безаварийность', 'Пропуск возобновления. Сохраните до приостановки.'],
    ['Auszeichnung für Unfallfreiheit', 'Freigabeschein. Für eine Betriebssperre aufheben.'],
    ['शून्य-दुर्घटना प्रशस्ति पत्र', 'सेवा बहाली पास। निलंबन हटने तक सुरक्षित रखें।'],
    ['Mención por cero incidentes', 'Pase de reanudación. Consérvalo hasta necesitarlo para salir de una suspensión.'],
    ['คำชมเชยไร้เหตุขัดข้อง', 'บัตรกลับมาเดินรถ เก็บไว้ใช้เมื่อถูกระงับการเดินรถ']
  ),
  'es-notice-6': card(
    ['Special Safety Inspection', 'Service Suspended.'],
    ['特別安全監査', '運行停止。'],
    ['专项安全督查', '暂停运营。'],
    ['專項安全督查', '暫停營運。'],
    ['Специальная проверка безопасности', 'Движение приостановлено.'],
    ['Sonderprüfung der Sicherheit', 'Betrieb ausgesetzt.'],
    ['विशेष सुरक्षा निरीक्षण', 'सेवा निलंबित।'],
    ['Inspección especial de seguridad', 'Servicio suspendido.'],
    ['ตรวจความปลอดภัยเป็นกรณีพิเศษ', 'ระงับการเดินรถ']
  ),
  'es-notice-7': card(
    ['Tourist Pass Revenue Share', 'Collect €6M.'],
    ['観光パス収益配分', '600万€を受け取る。'],
    ['旅游通票收益分成', '获得600万€。'],
    ['旅遊通票收益分成', '獲得600萬€。'],
    ['Доля от туристических проездных', 'Получите 6 млн €.'],
    ['Anteil an Touristenpässen', 'Erhalte 6 Mio. €.'],
    ['टूरिस्ट पास राजस्व हिस्सा', '€6M प्राप्त करें।'],
    ['Reparto del abono turístico', 'Cobra 6 M €.'],
    ['ส่วนแบ่งรายได้บัตรนักท่องเที่ยว', 'รับ €6 ล้าน']
  ),
  'es-notice-8': card(
    ['Municipal Tax Refund', 'Collect €1.2M.'],
    ['地方税還付', '120万€を受け取る。'],
    ['市政税收返还', '获得120万€。'],
    ['市政稅收返還', '獲得120萬€。'],
    ['Возврат городского налога', 'Получите 1,2 млн €.'],
    ['Erstattung der Gemeindesteuer', 'Erhalte 1,2 Mio. €.'],
    ['नगर कर रिफंड', '€1.2M प्राप्त करें।'],
    ['Devolución de impuestos municipales', 'Cobra 1,2 M €.'],
    ['เงินคืนภาษีท้องถิ่น', 'รับ €1.2 ล้าน']
  ),
  'es-notice-9': card(
    ['Line Opening Anniversary', 'Collect €600K from every other operator.'],
    ['環状線開通記念日', '他の全運営社から60万€ずつ受け取る。'],
    ['环线开通周年庆', '向其他每位运营方收取60万€。'],
    ['環線開通週年慶', '向其他每位營運方收取60萬€。'],
    ['Юбилей открытия Кольцевой', 'Получите по 600 тыс. € с каждого другого оператора.'],
    ['Jubiläum der Ringlinie', 'Erhalte von jedem anderen Betreiber 600.000 €.'],
    ['लाइन उद्घाटन वर्षगाँठ', 'अन्य प्रत्येक ऑपरेटर से €600K प्राप्त करें।'],
    ['Aniversario de la Circular', 'Cobra 600.000 € de cada otro operador.'],
    ['วันครบรอบเปิดเดินรถ', 'รับจากผู้เดินรถรายอื่นรายละ €600,000']
  ),
  'es-notice-10': card(
    ['Transit Insurance Maturity', 'Collect €6M.'],
    ['鉄道保険満期金', '600万€を受け取る。'],
    ['轨交保险到期赔付', '获得600万€。'],
    ['軌交保險到期理賠', '獲得600萬€。'],
    ['Выплата по страховке', 'Получите 6 млн €.'],
    ['Ablauf der Verkehrsversicherung', 'Erhalte 6 Mio. €.'],
    ['परिवहन बीमा परिपक्वता', '€6M प्राप्त करें।'],
    ['Vencimiento del seguro ferroviario', 'Cobra 6 M €.'],
    ['ประกันภัยการขนส่งครบกำหนด', 'รับ €6 ล้าน']
  ),
  'es-notice-11': card(
    ['Platform Screen Door Mandate', 'Pay €6M.'],
    ['ホームドア設置義務', '600万€を支払う。'],
    ['屏蔽门加装工程', '支付600万€。'],
    ['月台門加裝工程', '支付600萬€。'],
    ['Установка платформенных дверей', 'Заплатите 6 млн €.'],
    ['Pflicht zu Bahnsteigtüren', 'Zahle 6 Mio. €.'],
    ['प्लेटफ़ॉर्म स्क्रीन डोर आदेश', '€6M दें।'],
    ['Instalación obligatoria de mamparas', 'Paga 6 M €.'],
    ['คำสั่งติดตั้งประตูกั้นชานชาลา', 'จ่าย €6 ล้าน']
  ),
  'es-notice-12': card(
    ['Driver Academy Training', 'Pay €3M.'],
    ['運転士養成研修', '300万€を支払う。'],
    ['列车调度员培训费', '支付300万€。'],
    ['列車調度員培訓費', '支付300萬€。'],
    ['Обучение машинистов', 'Заплатите 3 млн €.'],
    ['Ausbildung der Triebfahrzeugführer', 'Zahle 3 Mio. €.'],
    ['चालक अकादमी प्रशिक्षण', '€3M दें।'],
    ['Formación de maquinistas', 'Paga 3 M €.'],
    ['ฝึกอบรมสถาบันพนักงานขับรถ', 'จ่าย €3 ล้าน']
  ),
  'es-notice-13': card(
    ['High-Speed Rail Advisory Fee', 'Collect €1.5M.'],
    ['高速鉄道連携諮問料', '150万€を受け取る。'],
    ['高铁衔接技术咨询费', '获得150万€。'],
    ['高鐵銜接技術諮詢費', '獲得150萬€。'],
    ['Консультация по высокоскоростной сети', 'Получите 1,5 млн €.'],
    ['Honorar für Schnellbahnberatung', 'Erhalte 1,5 Mio. €.'],
    ['हाई-स्पीड रेल परामर्श शुल्क', '€1.5M प्राप्त करें।'],
    ['Honorarios de asesoría ferroviaria', 'Cobra 1,5 M €.'],
    ['ค่าที่ปรึกษารถไฟความเร็วสูง', 'รับ €1.5 ล้าน']
  ),
  'es-notice-14': card(
    ['Accessibility Retrofit Order', 'Pay €2.4M per facility level and €6.9M per complex.'],
    ['バリアフリー改修命令', '施設1段階ごとに240万€、複合駅ごとに690万€を支払う。'],
    ['无障碍通道改造令', '每级设施支付240万€，每座综合体支付690万€。'],
    ['無障礙通道改造令', '每級設施支付240萬€，每座綜合體支付690萬€。'],
    ['Модернизация доступности', 'Заплатите 2,4 млн € за уровень и 6,9 млн € за комплекс.'],
    ['Barrierefreier Umbau', 'Zahle 2,4 Mio. € pro Stufe und 6,9 Mio. € pro Komplex.'],
    ['सुगम्यता सुधार आदेश', 'प्रति स्तर €2.4M और प्रति कॉम्प्लेक्स €6.9M दें।'],
    ['Reforma de accesibilidad', 'Paga 2,4 M € por cada nivel de instalación y 6,9 M € por cada complejo.'],
    ['คำสั่งปรับปรุงเพื่อการเข้าถึงของทุกคน', 'จ่ายระดับการพัฒนาละ €2.4 ล้าน และคอมเพล็กซ์ละ €6.9 ล้าน']
  ),
  'es-notice-15': card(
    ['Passenger Service Award Runner-up', 'Collect €600K.'],
    ['親切駅評価2位', '60万€を受け取る。'],
    ['文明车站评比二等奖', '获得60万€。'],
    ['文明車站評比二等獎', '獲得60萬€。'],
    ['2-е место за сервис на станциях', 'Получите 600 тыс. €.'],
    ['2. Platz für Fahrgastservice', 'Erhalte 600.000 €.'],
    ['यात्री सेवा पुरस्कार उपविजेता', '€600K प्राप्त करें।'],
    ['2.º premio de atención al viajero', 'Cobra 600.000 €.'],
    ['รองชนะเลิศรางวัลบริการผู้โดยสาร', 'รับ €600,000']
  ),
  'es-notice-16': card(
    ['Public Transit Fund Rebate', 'Collect €6M.'],
    ['公共基金出資金返還', '600万€を受け取る。'],
    ['公共交通基金返还', '获得600万€。'],
    ['公共交通基金返還', '獲得600萬€。'],
    ['Возврат из фонда транспорта', 'Получите 6 млн €.'],
    ['Rückzahlung aus dem Verkehrsfonds', 'Erhalte 6 Mio. €.'],
    ['सार्वजनिक परिवहन निधि वापसी', '€6M प्राप्त करें।'],
    ['Reembolso del fondo de transporte', 'Cobra 6 M €.'],
    ['เงินคืนจากกองทุนขนส่งสาธารณะ', 'รับ €6 ล้าน']
  ),
};
