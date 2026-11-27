import { BgmAct, CityOperatorNames, LocalizedText } from '../../core/types';

/** Styles of Seoul's three BGM acts (lobby sound room) */
export const SEOUL_BGM_ACT_STYLES: LocalizedText<Record<BgmAct, string>> = {
  ko: { A: '가야금 · 세마치장단', B: '90년대 가요 · 시티팝', C: '가야금 × 90년대 가요' },
  en: { A: 'Gayageum · Semachi rhythm', B: '90s Gayo · City Pop', C: 'Gayageum × 90s Gayo' },
  ja: { A: '伽耶琴・セマチ長短', B: '90年代歌謡・シティポップ', C: '伽耶琴 × 90年代歌謡' },
  'zh-CN': { A: '伽倻琴 · 世麻其长短', B: '90年代韩国歌谣 · 城市流行乐', C: '伽倻琴 × 90年代韩国歌谣' },
  'zh-TW': { A: '伽倻琴 · 世麻其長短', B: '90年代韓國歌謠 · 城市流行樂', C: '伽倻琴 × 90年代韓國歌謠' },
  ru: { A: 'Каягым · ритм семачи', B: 'Каё 90-х · сити-поп', C: 'Каягым × каё 90-х' },
  de: { A: 'Gayageum · Semachi-Rhythmus', B: '90er-Gayo · City-Pop', C: 'Gayageum × 90er-Gayo' },
  hi: { A: 'गायागम · सेमाची ताल', B: '90 के दशक का गायो · सिटी पॉप', C: 'गायागम × 90 के दशक का गायो' },
};

export const SEOUL_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = {
  ko: {
    defaultHuman: '종로메트로',
    defaultGuest: '한강철도',
    aiPool: [
      '한강레일',
      '남산트랜짓',
      '여의도익스프레스',
      '광화문철도',
      '잠실모빌리티',
      '서초메트로',
      '마포전철',
      '동대문운수',
      '청계라인',
      '성수트램',
      '용산레일',
      '강남익스프레스',
    ],
  },
  en: {
    defaultHuman: 'Jongno Metro',
    defaultGuest: 'Han River Rail',
    aiPool: [
      'Han River Line',
      'Namsan Transit',
      'Yeouido Express',
      'Gwanghwamun Rail',
      'Jamsil Mobility',
      'Seocho Metro',
      'Mapo Transit',
      'Dongdaemun Rail',
      'Cheonggye Line',
      'Seongsu Tram',
      'Yongsan Rail',
      'Gangnam Express',
    ],
  },
  ja: {
    defaultHuman: '鍾路メトロ',
    defaultGuest: '漢江鉄道',
    aiPool: [
      '漢江レール',
      '南山トランジット',
      '汝矣島急行',
      '光化門鉄道',
      '蚕室モビリティ',
      '瑞草メトロ',
      '麻浦電鉄',
      '東大門運輸',
      '清渓ライン',
      '聖水トラム',
      '龍山レール',
      '江南エクスプレス',
    ],
  },
  'zh-CN': {
    defaultHuman: '钟路地铁',
    defaultGuest: '汉江铁路',
    aiPool: [
      '汉江快轨',
      '南山捷运',
      '汝矣岛快线',
      '光化门铁道',
      '蚕室出行',
      '瑞草地铁',
      '麻浦电铁',
      '东大门运业',
      '清溪干线',
      '圣水电车',
      '龙山铁道',
      '江南快线',
    ],
  },
  'zh-TW': {
    defaultHuman: '鍾路地鐵',
    defaultGuest: '漢江鐵路',
    aiPool: [
      '漢江快軌',
      '南山捷運',
      '汝矣島快線',
      '光化門鐵道',
      '蠶室出行',
      '瑞草地鐵',
      '麻浦電鐵',
      '東大門運業',
      '清溪幹線',
      '聖水電車',
      '龍山鐵道',
      '江南快線',
    ],
  },
  ru: {
    defaultHuman: 'Чонно Метро',
    defaultGuest: 'Ханган Рейл',
    aiPool: [
      'Линия Ханган',
      'Намсан Транзит',
      'Ёыйдо Экспресс',
      'Кванхвамун Рейл',
      'Чамсиль Мобилити',
      'Сочхо Метро',
      'Мапхо Транзит',
      'Тондэмун Рейл',
      'Линия Чхонге',
      'Трамвай Сонсу',
      'Ёнсан Рейл',
      'Каннам Экспресс',
    ],
  },
  de: {
    defaultHuman: 'Jongno-Metro',
    defaultGuest: 'Han-Flussbahn',
    aiPool: [
      'Han-Linie',
      'Namsan-Nahverkehr',
      'Yeouido-Express',
      'Gwanghwamun-Bahn',
      'Jamsil-Mobil',
      'Seocho-Metro',
      'Mapo-Verkehr',
      'Dongdaemun-Bahn',
      'Cheonggye-Linie',
      'Seongsu-Tram',
      'Yongsan-Bahn',
      'Gangnam-Express',
    ],
  },
  hi: {
    defaultHuman: 'जोंगनो मेट्रो',
    defaultGuest: 'हान नदी रेल',
    aiPool: [
      'हान नदी लाइन',
      'नामसान ट्रांज़िट',
      'योइदो एक्सप्रेस',
      'ग्वांगह्वामुन रेल',
      'जामसिल मोबिलिटी',
      'सोचो मेट्रो',
      'मापो ट्रांज़िट',
      'दोंगदेमुन रेल',
      'चोंगगे लाइन',
      'सोंगसु ट्राम',
      'योंगसान रेल',
      'गंगनम एक्सप्रेस',
    ],
  },
};

export const SEOUL_MAP_I18N: LocalizedText<{
  name: string;
  subtitle: string;
  currencyUnit?: string;
}> = {
  en: {
    name: 'Seoul',
    subtitle: 'Line 2 Loop + 12 Interior Lines · 46 Transfer Stations',
    currencyUnit: 'B',
  },
  ja: {
    name: 'ソウル',
    subtitle: '2号線循環線 + 内部12路線 · 46乗換駅',
    currencyUnit: '億',
  },
  'zh-CN': {
    name: '首尔',
    subtitle: '2号线环线 + 内部12条线路 · 46座换乘站',
    currencyUnit: '亿',
  },
  'zh-TW': {
    name: '首爾',
    subtitle: '2號線環線 + 內部12條路線 · 46座轉乘站',
    currencyUnit: '億',
  },
  ru: {
    name: 'Сеул',
    subtitle: 'Кольцевая линия 2 + 12 внутренних линий · 46 пересадочных станций',
    currencyUnit: 'млрд',
  },
  de: {
    name: 'Seoul',
    subtitle: 'Ringlinie 2 + 12 innere Linien · 46 Umsteigestationen',
    currencyUnit: 'Mrd.',
  },
  hi: {
    name: 'सियोल',
    subtitle: 'लाइन 2 लूप + 12 आंतरिक लाइनें · 46 इंटरचेंज स्टेशन',
    currencyUnit: 'अरब',
  },
};

export const SEOUL_LINE_I18N: Record<string, LocalizedText<string>> = {
  '2': { en: 'Line 2', ja: '2号線', 'zh-CN': '2号线', 'zh-TW': '2號線', ru: 'Линия 2', de: 'Linie 2', hi: 'लाइन 2' },
  '1': { en: 'Line 1', ja: '1号線', 'zh-CN': '1号线', 'zh-TW': '1號線', ru: 'Линия 1', de: 'Linie 1', hi: 'लाइन 1' },
  '3': { en: 'Line 3', ja: '3号線', 'zh-CN': '3号线', 'zh-TW': '3號線', ru: 'Линия 3', de: 'Linie 3', hi: 'लाइन 3' },
  '4': { en: 'Line 4', ja: '4号線', 'zh-CN': '4号线', 'zh-TW': '4號線', ru: 'Линия 4', de: 'Linie 4', hi: 'लाइन 4' },
  '5w': { en: 'Line 5 (W)', ja: '5号線(西)', 'zh-CN': '5号线(西)', 'zh-TW': '5號線(西)', ru: 'Линия 5 (З)', de: 'Linie 5 (W)', hi: 'लाइन 5 (पश्चिम)' },
  '5e': { en: 'Line 5 (E)', ja: '5号線(東)', 'zh-CN': '5号线(东)', 'zh-TW': '5號線(東)', ru: 'Линия 5 (В)', de: 'Linie 5 (O)', hi: 'लाइन 5 (पूर्व)' },
  '6': { en: 'Line 6', ja: '6号線', 'zh-CN': '6号线', 'zh-TW': '6號線', ru: 'Линия 6', de: 'Linie 6', hi: 'लाइन 6' },
  '7': { en: 'Line 7', ja: '7号線', 'zh-CN': '7号线', 'zh-TW': '7號線', ru: 'Линия 7', de: 'Linie 7', hi: 'लाइन 7' },
  '9': { en: 'Line 9', ja: '9号線', 'zh-CN': '9号线', 'zh-TW': '9號線', ru: 'Линия 9', de: 'Linie 9', hi: 'लाइन 9' },
  SB: { en: 'Suin-Bundang', ja: '水仁・盆唐線', 'zh-CN': '水仁·盆唐线', 'zh-TW': '水仁·盆唐線', ru: 'Суин-Пундан', de: 'Suin-Bundang', hi: 'सुइन-बुंदांग' },
  KJ: { en: 'Gyeongui-Jungang', ja: '京義・中央線', 'zh-CN': '京义·中央线', 'zh-TW': '京義·中央線', ru: 'Кёнъый-Чунан', de: 'Gyeongui-Jungang', hi: 'ग्योंगुई-जुंगांग' },
  SL: { en: 'Sillim Line', ja: '新林線', 'zh-CN': '新林线', 'zh-TW': '新林線', ru: 'Линия Силлим', de: 'Sillim-Linie', hi: 'सिल्लिम लाइन' },
  DX: { en: 'Shinbundang', ja: '新盆唐線', 'zh-CN': '新盆唐线', 'zh-TW': '新盆唐線', ru: 'Синбундан', de: 'Shinbundang', hi: 'शिनबुंदांग' },
  AR: { en: 'AREX', ja: '空港鉄道', 'zh-CN': '机场铁路', 'zh-TW': '機場鐵路', ru: 'AREX', de: 'AREX', hi: 'एरेक्स' },
};

export const SEOUL_ZONE_I18N: Record<string, LocalizedText<string>> = {
  A: { en: 'Gwanak', ja: '冠岳', 'zh-CN': '冠岳', 'zh-TW': '冠岳', ru: 'Кванак', de: 'Gwanak', hi: 'ग्वानाक' },
  B: { en: 'Guro · Yeongdeungpo', ja: '九老・永登浦', 'zh-CN': '九老·永登浦', 'zh-TW': '九老·永登浦', ru: 'Куро · Ёндынпхо', de: 'Guro · Yeongdeungpo', hi: 'गुरो · योंगदुंगपो' },
  C: { en: 'Dongjak', ja: '銅雀', 'zh-CN': '铜雀', 'zh-TW': '銅雀', ru: 'Тонджак', de: 'Dongjak', hi: 'दोंगजाक' },
  D: { en: 'Dangsan · Saetgang', ja: '堂山・セッカン', 'zh-CN': '堂山·赛江', 'zh-TW': '堂山·賽江', ru: 'Тансан · Сэткан', de: 'Dangsan · Saetgang', hi: 'दांगसान · सेतगांग' },
  E: { en: 'Dongdaemun', ja: '東大門', 'zh-CN': '东大门', 'zh-TW': '東大門', ru: 'Тондэмун', de: 'Dongdaemun', hi: 'दोंगदेमुन' },
  F: { en: 'Downtown', ja: '都心', 'zh-CN': '市中心', 'zh-TW': '市中心', ru: 'Центр', de: 'Innenstadt', hi: 'शहर केंद्र' },
  G: { en: 'Yaksu · Oksu', ja: '薬水・玉水', 'zh-CN': '药水·玉水', 'zh-TW': '藥水·玉水', ru: 'Яксу · Оксу', de: 'Yaksu · Oksu', hi: 'याक्सु · ओक्सु' },
  H: { en: 'Sinchon · Mapo', ja: '新村・麻浦', 'zh-CN': '新村·麻浦', 'zh-TW': '新村·麻浦', ru: 'Синчхон · Мапхо', de: 'Sinchon · Mapo', hi: 'सिनचोन · मापो' },
  I: { en: 'Yongsan', ja: '龍山', 'zh-CN': '龙山', 'zh-TW': '龍山', ru: 'Ёнсан', de: 'Yongsan', hi: 'योंगसान' },
  J: { en: 'Seongsu · Jamsil', ja: '聖水・蚕室', 'zh-CN': '圣水·蚕室', 'zh-TW': '聖水·蠶室', ru: 'Сонсу · Чамсиль', de: 'Seongsu · Jamsil', hi: 'सोंगसु · जामसिल' },
  K: { en: 'Gangnam', ja: '江南駅', 'zh-CN': '江南站', 'zh-TW': '江南站', ru: 'Каннам', de: 'Gangnam', hi: 'गंगनम' },
  L: { en: 'Samseong · Sinsa', ja: '三成・新沙', 'zh-CN': '三成·新沙', 'zh-TW': '三成·新沙', ru: 'Самсон · Синса', de: 'Samseong · Sinsa', hi: 'साम्सोंग · सिनसा' },
};

type StationEntry = LocalizedText<{ name: string; fullName?: string }>;

const st = (
  en: string,
  ja: string,
  zhCN: string,
  zhTW: string,
  ru: string,
  de: string,
  hi: string,
  enFull?: string,
  ruFull?: string,
  deFull?: string,
  hiFull?: string
): StationEntry => ({
  en: enFull ? { name: en, fullName: enFull } : { name: en },
  ja: { name: ja },
  'zh-CN': { name: zhCN },
  'zh-TW': { name: zhTW },
  ru: ruFull ? { name: ru, fullName: ruFull } : { name: ru },
  de: deFull ? { name: de, fullName: deFull } : { name: de },
  hi: hiFull ? { name: hi, fullName: hiFull } : { name: hi },
});

export const SEOUL_STATION_I18N: Record<string, StationEntry> = {
  // Line 2 Loop (22)
  시청: st('City Hall', '市庁', '市厅', '市廳', 'Мэрия', 'Rathaus', 'सिटी हॉल'),
  을3: st('Euljiro 3', '乙支路3街', '乙支路3街', '乙支路3街', 'Ыльчжиро 3', 'Euljiro 3', 'उल्जिरो 3', 'Euljiro 3-ga', 'Ыльчжиро 3-га', 'Euljiro 3-ga', 'उल्जिरो 3-गा'),
  을4: st('Euljiro 4', '乙支路4街', '乙支路4街', '乙支路4街', 'Ыльчжиро 4', 'Euljiro 4', 'उल्जिरो 4', 'Euljiro 4-ga', 'Ыльчжиро 4-га', 'Euljiro 4-ga', 'उल्जिरो 4-गा'),
  동역사: st('DDP', '東大門歴史文化公園', '东大门历史文化公园', '東大門歷史文化公園', 'DDP', 'DDP', 'डीडीपी', 'Dongdaemun History & Culture Park', 'Парк истории и культуры Тондэмун', 'Dongdaemun-Geschichts- und Kulturpark', 'दोंगदेमुन इतिहास और संस्कृति पार्क'),
  신당: st('Sindang', '新堂', '新堂', '新堂', 'Синдан', 'Sindang', 'सिनदांग'),
  왕십리: st('Wangsimni', '往十里', '往十里', '往十里', 'Вансимни', 'Wangsimni', 'वांगसिम्नी'),
  성수: st('Seongsu', '聖水', '圣水', '聖水', 'Сонсу', 'Seongsu', 'सोंगसु'),
  건대: st('Konkuk Univ.', '建大入口', '建大入口', '建大入口', 'Кондэ ипку', 'Konkuk-Univ.', 'गोंदे इपगु', undefined, undefined, 'Konkuk-Universität'),
  잠실: st('Jamsil', '蚕室', '蚕室', '蠶室', 'Чамсиль', 'Jamsil', 'जामसिल'),
  종운장: st('Sports Complex', '総合運動場', '综合运动场', '綜合運動場', 'Спорткомплекс', 'Sportkomplex', 'खेल परिसर', undefined, 'Спортивный комплекс'),
  선릉: st('Seolleung', '宣陵', '宣陵', '宣陵', 'Соллын', 'Seolleung', 'सोल्लुंग'),
  강남: st('Gangnam', '江南', '江南', '江南', 'Каннам', 'Gangnam', 'गंगनम'),
  교대: st('Gyodae', '教大', '教大', '教大', 'Кёдэ', 'Gyodae', 'ग्योदे', 'Seoul Nat’l Univ. of Education', 'Сеульский национальный университет образования', 'Pädagogische Nationaluniversität Seoul', 'सियोल राष्ट्रीय शिक्षा विश्वविद्यालय'),
  사당: st('Sadang', '舎堂', '舍堂', '舍堂', 'Садан', 'Sadang', 'सादांग'),
  신림: st('Sillim', '新林', '新林', '新林', 'Силлим', 'Sillim', 'सिल्लिम'),
  대림: st('Daerim', '大林', '大林', '大林', 'Тэрим', 'Daerim', 'देरिम'),
  신도림: st('Sindorim', '新道林', '新道林', '新道林', 'Синдорим', 'Sindorim', 'सिनदोरिम'),
  영구청: st('Yeongdeungpo-gu Off.', '永登浦区庁', '永登浦区厅', '永登浦區廳', 'Управа Ёндынпхо', 'Bezirksamt Yeongdeungpo', 'योंगदुंगपो-गु कार्यालय', 'Yeongdeungpo-gu Office', 'Районная управа Ёндынпхо-гу', 'Bezirksamt Yeongdeungpo-gu'),
  당산: st('Dangsan', '堂山', '堂山', '堂山', 'Тансан', 'Dangsan', 'दांगसान'),
  합정: st('Hapjeong', '合井', '合井', '合井', 'Хапчжон', 'Hapjeong', 'हपजोंग'),
  홍대: st('Hongik Univ.', '弘大入口', '弘大入口', '弘大入口', 'Хондэ ипку', 'Hongik-Univ.', 'होंगदे इपगु', undefined, undefined, 'Hongik-Universität'),
  충정로: st('Chungjeongno', '忠正路', '忠正路', '忠正路', 'Чхунджонно', 'Chungjeongno', 'चुंगजोंगनो'),

  // Interior transfer stations (24)
  서울역: st('Seoul Stn.', 'ソウル駅', '首尔站', '首爾站', 'Вокзал Сеул', 'Bhf. Seoul', 'सियोल स्टेशन', 'Seoul Station', 'Сеульский вокзал', 'Bahnhof Seoul'),
  충무로: st('Chungmuro', '忠武路', '忠武路', '忠武路', 'Чхунмуро', 'Chungmuro', 'चुंगमुरो'),
  약수: st('Yaksu', '薬水', '药水', '藥水', 'Яксу', 'Yaksu', 'याक्सु'),
  청구: st('Cheonggu', '青丘', '青丘', '青丘', 'Чхонгу', 'Cheonggu', 'चोंगगु'),
  옥수: st('Oksu', '玉水', '玉水', '玉水', 'Оксу', 'Oksu', 'ओक्सु'),
  공덕: st('Gongdeok', '孔徳', '孔德', '孔德', 'Кондок', 'Gongdeok', 'गोंगदोक'),
  효창: st('Hyochang Park', '孝昌公園前', '孝昌公园前', '孝昌公園前', 'Парк Хёчхан', 'Hyochang-Park', 'ह्योचांग पार्क'),
  용산: st('Yongsan', '龍山', '龙山', '龍山', 'Ёнсан', 'Yongsan', 'योंगसान'),
  삼각지: st('Samgakji', '三角地', '三角地', '三角地', 'Самгакчи', 'Samgakji', 'सामगाकजी'),
  이촌: st('Ichon', '二村', '二村', '二村', 'Ичхон', 'Ichon', 'इचोन'),
  여의도: st('Yeouido', '汝矣島', '汝矣岛', '汝矣島', 'Ёыйдо', 'Yeouido', 'योइदो'),
  샛강: st('Saetgang', 'セッカン', '赛江', '賽江', 'Сэткан', 'Saetgang', 'सेतगांग'),
  신길: st('Singil', '新吉', '新吉', '新吉', 'Сингиль', 'Singil', 'सिनगिल'),
  대방: st('Daebang', '大方', '大方', '大方', 'Тэбан', 'Daebang', 'देबांग'),
  노량진: st('Noryangjin', '鷺梁津', '鹭梁津', '鷺梁津', 'Норянджин', 'Noryangjin', 'नोर्यांगजिन'),
  동작: st('Dongjak', '銅雀', '铜雀', '銅雀', 'Тонджак', 'Dongjak', 'दोंगजाक'),
  이수: st('Isu', '梨水', '梨水', '梨水', 'Ису', 'Isu', 'इसु', 'Chongshin Univ. (Isu)', 'Университет Чхонсин (Ису)', 'Chongshin-Univ. (Isu)', 'चोंगशिन विश्वविद्यालय (इसु)'),
  보라매: st('Boramae', 'ポラメ', '波拉美', '波拉美', 'Порамэ', 'Boramae', 'बोरामे'),
  고터: st('Express Bus Term.', '高速ターミナル', '高速巴士客运站', '高速巴士客運站', 'Автовокзал', 'Expressbus-Term.', 'एक्सप्रेस बस टर्मिनल', 'Express Bus Terminal', 'Экспресс-автовокзал', 'Expressbus-Terminal'),
  신사: st('Sinsa', '新沙', '新沙', '新沙', 'Синса', 'Sinsa', 'सिनसा'),
  논현: st('Nonhyeon', '論峴', '论岘', '論峴', 'Нонхён', 'Nonhyeon', 'नोनह्योन'),
  신논현: st('Sinnonhyeon', '新論峴', '新论岘', '新論峴', 'Синнонхён', 'Sinnonhyeon', 'सिननोनह्योन'),
  강남구청: st('Gangnam-gu Off.', '江南区庁', '江南区厅', '江南區廳', 'Управа Каннам', 'Bezirksamt Gangnam', 'गंगनम-गु कार्यालय', 'Gangnam-gu Office', 'Районная управа Каннам-гу', 'Bezirksamt Gangnam-gu'),
  선정릉: st('Seonjeongneung', '宣靖陵', '宣靖陵', '宣靖陵', 'Сонджоннын', 'Seonjeongneung', 'सोनजोंगनुंग'),

  // Intermediate omitted stops (dots — 74 real Seoul stations), keyed by their Korean id
  // Line 2
  을입: st('Euljiro 1-ga', '乙支路入口', '乙支路入口', '乙支路入口', 'Ыльчжиро ипку', 'Euljiro 1-ga', 'उल्जिरो 1-गा'),
  상왕십리: st('Sangwangsimni', '上往十里', '上往十里', '上往十里', 'Санвансимни', 'Sangwangsimni', 'सांगवांगसिम्नी'),
  한양대: st('Hanyang Univ.', '漢陽大', '汉阳大', '漢陽大', 'Ханъяндэ', 'Hanyang-Univ.', 'हान्यांगदे'),
  뚝섬: st('Ttukseom', 'トゥクソム', '纛岛', '纛島', 'Ттуксом', 'Ttukseom', 'तुकसोम'),
  구의: st('Guui', '九宜', '九宜', '九宜', 'Куый', 'Guui', 'गुई'),
  강변: st('Gangbyeon', '江辺', '江边', '江邊', 'Канбён', 'Gangbyeon', 'गांगब्योन'),
  잠실나루: st('Jamsillaru', '蚕室ナル', '蚕室渡口', '蠶室渡口', 'Чамсиллару', 'Jamsillaru', 'जामसिल्लारु'),
  잠실새내: st('Jamsilsaenae', '蚕室セネ', '蚕室新川', '蠶室新川', 'Чамсильсэнэ', 'Jamsilsaenae', 'जामसिलसेने'),
  삼성: st('Samseong', '三成', '三成', '三成', 'Самсон', 'Samseong', 'साम्सोंग'),
  역삼: st('Yeoksam', '駅三', '驿三', '驛三', 'Ёксам', 'Yeoksam', 'योक्साम'),
  서초: st('Seocho', '瑞草', '瑞草', '瑞草', 'Сочхо', 'Seocho', 'सोचो'),
  방배: st('Bangbae', '方背', '方背', '方背', 'Панбэ', 'Bangbae', 'बांगबे'),
  낙성대: st('Nakseongdae', '落星垈', '落星垈', '落星垈', 'Наксондэ', 'Nakseongdae', 'नाकसोंगदे'),
  설입: st('Seoul Nat’l Univ.', 'ソウル大入口', '首尔大入口', '首爾大入口', 'Сеульдэ ипку', 'Seoul-Nationaluniv.', 'सियोलदे इपगु', undefined, undefined, 'Seoul-Nationaluniversität'),
  봉천: st('Bongcheon', '奉天', '奉天', '奉天', 'Пончхон', 'Bongcheon', 'बोंगचोन'),
  신대방: st('Sindaebang', '新大方', '新大方', '新大方', 'Синдэбан', 'Sindaebang', 'सिनदेबांग'),
  구디: st('Guro Digital Cplx.', '九老デジタル団地', '九老数码园区', '九老數位園區', 'Куро диджитхол танджи', 'Guro Digital Cplx.', 'गुरो डिजिटल कॉम्प्लेक्स', 'Guro Digital Complex', undefined, 'Guro Digital Complex'),
  문래: st('Mullae', '文来', '文来', '文來', 'Муллэ', 'Mullae', 'मुल्ले'),
  신촌: st('Sinchon', '新村', '新村', '新村', 'Синчхон', 'Sinchon', 'सिनचोन'),
  이대: st('Ewha Womans Univ.', '梨大', '梨大', '梨大', 'Идэ', 'Ewha-Frauenuniv.', 'इदे', undefined, undefined, 'Ewha-Frauenuniversität'),
  아현: st('Ahyeon', '阿峴', '阿岘', '阿峴', 'Ахён', 'Ahyeon', 'आह्योन'),
  // Line 1
  남영: st('Namyeong', '南営', '南营', '南營', 'Намён', 'Namyeong', 'नाम्योंग'),
  영등포: st('Yeongdeungpo', '永登浦', '永登浦', '永登浦', 'Ёндынпхо', 'Yeongdeungpo', 'योंगदुंगपो'),
  // Line 3
  동대입구: st('Dongguk Univ.', '東大入口', '东大入口', '東大入口', 'Тондэ ипку', 'Dongguk-Univ.', 'दोंगदे इपगु'),
  금호: st('Geumho', '金湖', '金湖', '金湖', 'Кымхо', 'Geumho', 'गुमहो'),
  압구정: st('Apgujeong', '狎鴎亭', '狎鸥亭', '狎鷗亭', 'Апкуджон', 'Apgujeong', 'अपगुजोंग'),
  잠원: st('Jamwon', '蚕院', '蚕院', '蠶院', 'Чамвон', 'Jamwon', 'जामवोन'),
  // Line 4
  명동: st('Myeong-dong', '明洞', '明洞', '明洞', 'Мёндон', 'Myeong-dong', 'म्योंगदोंग'),
  회현: st('Hoehyeon', '会賢', '会贤', '會賢', 'Хвехён', 'Hoehyeon', 'होह्योन'),
  숙대입구: st('Sookmyung Women’s Univ.', '淑大入口', '淑大入口', '淑大入口', 'Суктэ ипку', 'Sookmyung-Frauenuniv.', 'सुकदे इपगु', undefined, undefined, 'Sookmyung-Frauenuniversität'),
  신용산: st('Sinyongsan', '新龍山', '新龙山', '新龍山', 'Синъёнсан', 'Sinyongsan', 'सिन्योंगसान'),
  // Line 5
  영등포시장: st('Yeongdeungpo Market', '永登浦市場', '永登浦市场', '永登浦市場', 'Рынок Ёндынпхо', 'Yeongdeungpo-Markt', 'योंगदुंगपो बाज़ार'),
  여의나루: st('Yeouinaru', '汝矣ナル', '汝矣渡口', '汝矣渡口', 'Ёыйнару', 'Yeouinaru', 'योइनारु'),
  마포: st('Mapo', '麻浦', '麻浦', '麻浦', 'Мапхо', 'Mapo', 'मापो'),
  애오개: st('Aeogae', 'エオゲ', '儿岭', '兒嶺', 'Эогэ', 'Aeogae', 'एओगे'),
  신금호: st('Singeumho', '新金湖', '新金湖', '新金湖', 'Синкымхо', 'Singeumho', 'सिनगुमहो'),
  행당: st('Haengdang', '杏堂', '杏堂', '杏堂', 'Хэндан', 'Haengdang', 'हेंगदांग'),
  // Line 6
  상수: st('Sangsu', '上水', '上水', '上水', 'Сансу', 'Sangsu', 'सांगसु'),
  광흥창: st('Gwangheungchang', '広興倉', '广兴仓', '廣興倉', 'Кванхынчхан', 'Gwangheungchang', 'ग्वांगहुंगचांग'),
  대흥: st('Daeheung', '大興', '大兴', '大興', 'Тэхын', 'Daeheung', 'देहुंग'),
  녹사평: st('Noksapyeong', '緑莎坪', '绿莎坪', '綠莎坪', 'Ноксапхён', 'Noksapyeong', 'नोकसाप्योंग'),
  이태원: st('Itaewon', '梨泰院', '梨泰院', '梨泰院', 'Итхэвон', 'Itaewon', 'इतेवोन'),
  한강진: st('Hangangjin', '漢江鎮', '汉江镇', '漢江鎮', 'Хангангджин', 'Hangangjin', 'हानगांगजिन'),
  버티고개: st('Beotigogae', 'ポティコゲ', '波提岭', '波提嶺', 'Потхигогэ', 'Beotigogae', 'बोतिगोगे'),
  // Line 7
  신풍: st('Sinpung', '新豊', '新丰', '新豐', 'Синпхун', 'Sinpung', 'सिनपुंग'),
  신대방삼거리: st('Sindaebang Samgeori', '新大方三叉路', '新大方三岔路', '新大方三岔路', 'Синдэбан самгори', 'Sindaebang Samgeori', 'सिनदेबांग सामगोरी'),
  장승배기: st('Jangseungbaegi', 'チャンスンベギ', '长丞拜基', '長丞拜基', 'Чансынбэги', 'Jangseungbaegi', 'जांगसुंगबेगी'),
  상도: st('Sangdo', '上道', '上道', '上道', 'Сандо', 'Sangdo', 'सांगदो'),
  숭실대입구: st('Soongsil Univ.', '崇実大入口', '崇实大入口', '崇實大入口', 'Сунсильдэ ипку', 'Soongsil-Univ.', 'सुंगसिलदे इपगु'),
  남성: st('Namseong', '南城', '南城', '南城', 'Намсон', 'Namseong', 'नामसोंग'),
  내방: st('Naebang', '内方', '内方', '內方', 'Нэбан', 'Naebang', 'नेबांग'),
  반포: st('Banpo', '盤浦', '盘浦', '盤浦', 'Панпхо', 'Banpo', 'बानपो'),
  학동: st('Hakdong', '鶴洞', '鹤洞', '鶴洞', 'Хактон', 'Hakdong', 'हाकदोंग'),
  청담: st('Cheongdam', '清潭', '清潭', '清潭', 'Чхондам', 'Cheongdam', 'चोंगदाम'),
  자양: st('Jayang', '紫陽', '紫阳', '紫陽', 'Чаян', 'Jayang', 'जायांग'),
  // Line 9
  국회의사당: st('National Assembly', '国会議事堂', '国会议事堂', '國會議事堂', 'Национальное собрание', 'Nationalversammlung', 'राष्ट्रीय सभा'),
  노들: st('Nodeul', 'ノドゥル', '鹭得', '鷺得', 'Нодыль', 'Nodeul', 'नोदुल'),
  흑석: st('Heukseok', '黒石', '黑石', '黑石', 'Хыксок', 'Heukseok', 'हुकसोक'),
  구반포: st('Gubanpo', '旧盤浦', '旧盘浦', '舊盤浦', 'Кубанпхо', 'Gubanpo', 'गुबानपो'),
  신반포: st('Sinbanpo', '新盤浦', '新盘浦', '新盤浦', 'Синбанпхо', 'Sinbanpo', 'सिनबानपो'),
  사평: st('Sapyeong', '沙坪', '沙坪', '沙坪', 'Сапхён', 'Sapyeong', 'साप्योंग'),
  언주: st('Eonju', '彦州', '彦州', '彥州', 'Онджу', 'Eonju', 'ओनजु'),
  삼성중앙: st('Samseong Jungang', '三成中央', '三成中央', '三成中央', 'Самсон чунъан', 'Samseong Jungang', 'साम्सोंग जुंगआंग'),
  봉은사: st('Bongeunsa', '奉恩寺', '奉恩寺', '奉恩寺', 'Понынса', 'Bongeunsa', 'बोंगउनसा'),
  // Suin-Bundang Line
  서울숲: st('Seoul Forest', 'ソウルの森', '首尔林', '首爾林', 'Сеульский лес', 'Seoul-Wald', 'सियोल वन'),
  압구정로데오: st('Apgujeong Rodeo', '狎鴎亭ロデオ', '狎鸥亭罗德奥', '狎鷗亭羅德奧', 'Апкуджон Родео', 'Apgujeong Rodeo', 'अपगुजोंग रोडियो'),
  // Gyeongui-Jungang Line
  서강대: st('Sogang Univ.', '西江大', '西江大', '西江大', 'Согандэ', 'Sogang-Univ.', 'सोगांगदे'),
  서빙고: st('Seobinggo', '西氷庫', '西冰库', '西冰庫', 'Собинго', 'Seobinggo', 'सोबिंगगो'),
  한남: st('Hannam', '漢南', '汉南', '漢南', 'Ханнам', 'Hannam', 'हाननाम'),
  응봉: st('Eungbong', '鷹峰', '鹰峰', '鷹峰', 'Ынбон', 'Eungbong', 'उंगबोंग'),
  // Sillim Line
  당곡: st('Danggok', '堂谷', '堂谷', '堂谷', 'Тангок', 'Danggok', 'दांगगोक'),
  보라매병원: st('Boramae Medical Ctr.', 'ポラメ病院', '波拉美医院', '波拉美醫院', 'Больница Порамэ', 'Boramae-Klinikum', 'बोरामे अस्पताल', 'Boramae Medical Center'),
  보라매공원: st('Boramae Park', 'ポラメ公園', '波拉美公园', '波拉美公園', 'Парк Порамэ', 'Boramae-Park', 'बोरामे पार्क'),
  서울지방병무청: st(
    'Seoul Manpower Admin.',
    'ソウル地方兵務庁',
    '首尔地方兵务厅',
    '首爾地方兵務廳',
    'Военкомат Сеула',
    'Wehrersatzamt Seoul',
    'सियोल सैन्य जनशक्ति कार्यालय',
    'Seoul Regional Military Manpower Administration',
    'Сеульское региональное управление военной службы',
    'Regionales Wehrersatzamt Seoul',
    'सियोल क्षेत्रीय सैन्य जनशक्ति प्रशासन'
  ),
};

type CardEntry = LocalizedText<{ title: string; text: string }>;

const card = (
  en: [string, string],
  ja: [string, string],
  zhCN: [string, string],
  zhTW: [string, string],
  ru: [string, string],
  de: [string, string],
  hi: [string, string]
): CardEntry => ({
  en: { title: en[0], text: en[1] },
  ja: { title: ja[0], text: ja[1] },
  'zh-CN': { title: zhCN[0], text: zhCN[1] },
  'zh-TW': { title: zhTW[0], text: zhTW[1] },
  ru: { title: ru[0], text: ru[1] },
  de: { title: de[0], text: de[1] },
  hi: { title: hi[0], text: hi[1] },
});

export const SEOUL_CARD_I18N: Record<string, CardEntry> = {
  'news-1': card(
    ['Holiday Express', 'Collect one extra fare settlement.'],
    ['名節特別輸送', '運賃精算をもう1回受け取る'],
    ['节日特别运输', '额外领取一次票价结算'],
    ['節日特別運輸', '額外領取一次票價結算'],
    ['Праздничные перевозки', 'Получите ещё один расчёт выручки.'],
    ['Feiertags-Sonderverkehr', 'Erhalte eine zusätzliche Fahrgeldabrechnung.'],
    ['त्योहार विशेष सेवा', 'भाड़ा निपटान एक बार और पाएँ।']
  ),
  'news-2': card(
    ['Hongdae Street Festival', 'Go to Hongik Univ. Pay rent if owned.'],
    ['弘大ストリート祭', '弘大入口へ移動。所有者がいれば使用料を支払う'],
    ['弘大街区庆典', '前往弘大入口站。若已有运营商则支付使用费'],
    ['弘大街區慶典', '前往弘大入口站。若已有營運商則支付使用費'],
    ['Уличный фестиваль Хондэ', 'Отправляйтесь на Хондэ ипку. Если станция занята, заплатите аренду.'],
    ['Straßenfest in Hongdae', 'Fahre nach Hongik-Univ. Gehört die Station einem anderen Betreiber, zahle die Nutzungsgebühr.'],
    ['होंगदे स्ट्रीट फ़ेस्टिवल', 'होंगदे इपगु जाएँ। उस पर किसी दूसरे ऑपरेटर का स्वामित्व हो तो किराया दें।']
  ),
  'news-3': card(
    ['Saetgang Eco-Park Opening', 'Go to Saetgang. Pay rent if owned.'],
    ['セッカン生態公園開園', 'セッカンへ移動。所有者がいれば使用料を支払う'],
    ['赛江生态公园开园', '前往赛江站。若已有运营商则支付使用费'],
    ['賽江生態公園開園', '前往賽江站。若已有營運商則支付使用費'],
    ['Открытие экопарка Сэткан', 'Отправляйтесь на Сэткан. Если станция занята, заплатите аренду.'],
    ['Eröffnung des Ökoparks Saetgang', 'Fahre nach Saetgang. Gehört die Station einem anderen Betreiber, zahle die Nutzungsgebühr.'],
    ['सेतगांग इको-पार्क का उद्घाटन', 'सेतगांग जाएँ। उस पर किसी दूसरे ऑपरेटर का स्वामित्व हो तो किराया दें।']
  ),
  'news-4': card(
    ['Transfer Rush', 'Advance to nearest Transfer Hub. Pay 2× rent if owned.'],
    ['乗換ラッシュ', '最寄りの乗換ハブへ移動。所有者がいれば使用料2倍'],
    ['换乘高峰', '前往最近的换乘枢纽。若已有运营商则支付2倍使用费'],
    ['轉乘高峰', '前往最近的轉乘樞紐。若已有營運商則支付2倍使用費'],
    ['Пересадочный час пик', 'Отправляйтесь к ближайшему пересадочному узлу. Если он занят, заплатите аренду ×2.'],
    ['Umsteige-Ansturm', 'Fahre zum nächsten Umsteigeknoten. Hat er einen Betreiber, zahle 2× die Nutzungsgebühr.'],
    ['इंटरचेंज पर भारी भीड़', 'सबसे नज़दीकी इंटरचेंज हब जाएँ। उस पर किसी दूसरे ऑपरेटर का स्वामित्व हो तो दोगुना किराया दें।']
  ),
  'news-5': card(
    ['Transfer Rush', 'Advance to nearest Transfer Hub. Pay 2× rent if owned.'],
    ['乗換ラッシュ', '最寄りの乗換ハブへ移動。所有者がいれば使用料2倍'],
    ['换乘高峰', '前往最近的换乘枢纽。若已有运营商则支付2倍使用费'],
    ['轉乘高峰', '前往最近的轉乘樞紐。若已有營運商則支付2倍使用費'],
    ['Пересадочный час пик', 'Отправляйтесь к ближайшему пересадочному узлу. Если он занят, заплатите аренду ×2.'],
    ['Umsteige-Ansturm', 'Fahre zum nächsten Umsteigeknoten. Hat er einen Betreiber, zahle 2× die Nutzungsgebühr.'],
    ['इंटरचेंज पर भारी भीड़', 'सबसे नज़दीकी इंटरचेंज हब जाएँ। उस पर किसी दूसरे ऑपरेटर का स्वामित्व हो तो दोगुना किराया दें।']
  ),
  'news-6': card(
    ['Mega Concert', 'Advance to nearest Landmark. Pay 10× dice sum if owned.'],
    ['大型コンサート', '最寄りの名所へ移動。所有者がいればサイコロ合計×10億'],
    ['大型演唱会', '前往最近的地标站。若已有运营商则支付骰子点数×10亿'],
    ['大型演唱會', '前往最近的地標站。若已有營運商則支付骰子點數×10億'],
    ['Мегаконцерт', 'Отправляйтесь к ближайшей достопримечательности. Если она занята, заплатите сумму кубиков ×10.'],
    ['Megakonzert', 'Fahre zur nächsten Sehenswürdigkeit. Hat sie einen Betreiber, zahle die Augensumme × 10.'],
    ['मेगा कॉन्सर्ट', 'सबसे नज़दीकी लैंडमार्क जाएँ। उस पर किसी दूसरे ऑपरेटर का स्वामित्व हो तो पासों का योग × 10 अरब दें।']
  ),
  'news-7': card(
    ['Station Ad Deal', 'Collect 50B.'],
    ['駅構内広告契約', '50億を受け取る'],
    ['站内广告合同', '获得50亿'],
    ['站內廣告合約', '獲得50億'],
    ['Реклама на станции', 'Получите 50 млрд.'],
    ['Werbevertrag für die Station', 'Erhalte 50 Mrd.'],
    ['स्टेशन विज्ञापन अनुबंध', '50 अरब पाएँ।']
  ),
  'news-8': card(
    ['Safety Excellence', 'Service Resume Pass. Keep to exit suspension.'],
    ['安全認証優秀', '運行再開券。運行停止時に使用できる'],
    ['安全认证优秀', '复运通行证。可在停运时使用'],
    ['安全認證優秀', '復運通行證。可在停運時使用'],
    ['Образцовая безопасность', 'Талон возобновления движения. Сохраните, чтобы выйти из приостановки.'],
    ['Vorbildliche Sicherheit', 'Freigabeschein. Behalte ihn, bis du ihn brauchst, um eine Betriebseinstellung zu beenden.'],
    ['सुरक्षा में उत्कृष्टता', 'सेवा बहाली पास। इसे रखें और सेवा निलंबन से निकलने के लिए इस्तेमाल करें।']
  ),
  'news-9': card(
    ['Signal Glitch', 'Move back 3 stops along your trail.'],
    ['信号障害', '通った道を3駅戻る'],
    ['信号故障', '沿原路后退3站'],
    ['號誌故障', '沿原路後退3站'],
    ['Сбой сигнализации', 'Вернитесь на 3 станции назад по своему маршруту.'],
    ['Signalstörung', 'Fahre 3 Stationen auf deinem zurückgelegten Weg zurück.'],
    ['सिग्नल में गड़बड़ी', 'पिछले रास्ते पर 3 स्टेशन पीछे जाएँ।']
  ),
  'news-10': card(
    ['Rail Crack Found', 'Service suspended immediately.'],
    ['線路亀裂発見', '運行停止'],
    ['发现轨道裂纹', '立即停运'],
    ['發現軌道裂紋', '立即停運'],
    ['Трещина в рельсе', 'Движение немедленно приостановлено.'],
    ['Schienenriss entdeckt', 'Betrieb eingestellt.'],
    ['पटरी में दरार मिली', 'सेवा निलंबित।']
  ),
  'news-11': card(
    ['Aging Equipment Overhaul', 'Pay 25B per facility level, 100B per complex.'],
    ['老朽設備交換', '施設1段階ごとに25億、複合駅舎ごとに100億支払う'],
    ['老旧设备更换', '每级设施支付25亿，每座综合站支付100亿'],
    ['老舊設備更換', '每級設施支付25億，每座綜合站支付100億'],
    ['Замена старого оборудования', 'Заплатите 25 млрд за каждый уровень постройки и 100 млрд за каждый комплекс.'],
    ['Erneuerung veralteter Anlagen', 'Zahle 25 Mrd. pro Anlagenstufe und 100 Mrd. pro Großbahnhof.'],
    ['पुराने उपकरणों का नवीनीकरण', 'हर सुविधा स्तर के लिए 25 अरब और हर कॉम्प्लेक्स के लिए 100 अरब दें।']
  ),
  'news-12': card(
    ['KTX Rail Link', 'Go to Seoul Station. Pay rent if owned.'],
    ['KTX連携輸送', 'ソウル駅へ移動。所有者がいれば使用料を支払う'],
    ['KTX联运接驳', '前往首尔站。若已有运营商则支付使用费'],
    ['KTX聯運接駁', '前往首爾站。若已有營運商則支付使用費'],
    ['Стыковка с KTX', 'Отправляйтесь на Сеульский вокзал. Если станция занята, заплатите аренду.'],
    ['KTX-Anschluss', 'Fahre zum Bahnhof Seoul. Gehört die Station einem anderen Betreiber, zahle die Nutzungsgebühr.'],
    ['केटीएक्स रेल कनेक्शन', 'सियोल स्टेशन जाएँ। उस पर किसी दूसरे ऑपरेटर का स्वामित्व हो तो किराया दें।']
  ),
  'news-13': card(
    ['Teheran-ro Rush Hour', 'Go to Seolleung. Pay rent if owned.'],
    ['テヘラン路通勤ラッシュ', '宣陵へ移動。所有者がいれば使用料を支払う'],
    ['德黑兰路早高峰', '前往宣陵站。若已有运营商则支付使用费'],
    ['德黑蘭路早高峰', '前往宣陵站。若已有營運商則支付使用費'],
    ['Час пик на Тегеран-ро', 'Отправляйтесь на Соллын. Если станция занята, заплатите аренду.'],
    ['Rushhour auf der Teheran-ro', 'Fahre nach Seolleung. Gehört die Station einem anderen Betreiber, zahle die Nutzungsgebühr.'],
    ['तेहरान-रो पर रश आवर', 'सोल्लुंग जाएँ। उस पर किसी दूसरे ऑपरेटर का स्वामित्व हो तो किराया दें।']
  ),
  'news-14': card(
    ['Transit Development Grant', 'Collect 150B.'],
    ['駅勢圏開発支援金', '150億を受け取る'],
    ['站区开发补贴', '获得150亿'],
    ['站區開發補貼', '獲得150億'],
    ['Грант на развитие транспорта', 'Получите 150 млрд.'],
    ['Zuschuss für Verkehrsentwicklung', 'Erhalte 150 Mrd.'],
    ['परिवहन विकास अनुदान', '150 अरब पाएँ।']
  ),
  'news-15': card(
    ['Line Council Chair', 'Pay 50B to each other operator.'],
    ['路線協議会議長選出', '他の運営会社へ各50億支払う'],
    ['当选线路协会主席', '向其他每位运营商支付50亿'],
    ['當選路線協會主席', '向其他每位營運商支付50億'],
    ['Председатель совета линий', 'Заплатите по 50 млрд каждому другому оператору.'],
    ['Vorsitz im Linienrat', 'Zahle jedem anderen Betreiber 50 Mrd.'],
    ['लाइन परिषद के अध्यक्ष चुने गए', 'हर दूसरे ऑपरेटर को 50 अरब दें।']
  ),
  'news-16': card(
    ['Speeding Fine', 'Pay 15B.'],
    ['速度超過摘発', '15億支払う'],
    ['超速运营罚款', '支付15亿'],
    ['超速營運罰款', '支付15億'],
    ['Штраф за превышение скорости', 'Заплатите 15 млрд.'],
    ['Bußgeld wegen Tempoverstoß', 'Zahle 15 Mrd.'],
    ['तेज़ रफ़्तार पर जुर्माना', '15 अरब दें।']
  ),
  'notice-1': card(
    ['Fare Hike Approved', 'Collect one extra fare settlement.'],
    ['運賃値上げ承認', '運賃精算をもう1回受け取る'],
    ['票价上调获批', '额外领取一次票价结算'],
    ['票價上調獲批', '額外領取一次票價結算'],
    ['Повышение тарифа одобрено', 'Получите ещё один расчёт выручки.'],
    ['Fahrpreiserhöhung genehmigt', 'Erhalte eine zusätzliche Fahrgeldabrechnung.'],
    ['भाड़ा वृद्धि मंज़ूर', 'भाड़ा निपटान एक बार और पाएँ।']
  ),
  'notice-2': card(
    ['Settlement Refund', 'Collect 200B.'],
    ['運賃精算誤り還付', '200億を受け取る'],
    ['票价结算误差退还', '获得200亿'],
    ['票價結算誤差退還', '獲得200億'],
    ['Возврат по расчётам', 'Получите 200 млрд.'],
    ['Rückerstattung aus der Abrechnung', 'Erhalte 200 Mrd.'],
    ['भाड़ा निपटान रिफ़ंड', '200 अरब पाएँ।']
  ),
  'notice-3': card(
    ['Precision Safety Check', 'Pay 50B.'],
    ['精密安全診断', '50億支払う'],
    ['精密安全检测', '支付50亿'],
    ['精密安全檢測', '支付50億'],
    ['Углублённая проверка безопасности', 'Заплатите 50 млрд.'],
    ['Gründliche Sicherheitsprüfung', 'Zahle 50 Mrd.'],
    ['गहन सुरक्षा जाँच', '50 अरब दें।']
  ),
  'notice-4': card(
    ['Equity Stake Sale', 'Collect 50B.'],
    ['保有持分売却', '50億を受け取る'],
    ['出售持有股份', '获得50亿'],
    ['出售持有股份', '獲得50億'],
    ['Продажа доли', 'Получите 50 млрд.'],
    ['Verkauf einer Beteiligung', 'Erhalte 50 Mrd.'],
    ['हिस्सेदारी की बिक्री', '50 अरब पाएँ।']
  ),
  'notice-5': card(
    ['Zero-Accident Award', 'Service Resume Pass. Keep to exit suspension.'],
    ['無事故運行表彰', '運行再開券。運行停止時に使用できる'],
    ['无事故运营表彰', '复运通行证。可在停运时使用'],
    ['無事故營運表彰', '復運通行證。可在停運時使用'],
    ['Премия за безаварийность', 'Талон возобновления движения. Сохраните, чтобы выйти из приостановки.'],
    ['Auszeichnung für Unfallfreiheit', 'Freigabeschein. Behalte ihn, bis du ihn brauchst, um eine Betriebseinstellung zu beenden.'],
    ['शून्य दुर्घटना पुरस्कार', 'सेवा बहाली पास। इसे रखें और सेवा निलंबन से निकलने के लिए इस्तेमाल करें।']
  ),
  'notice-6': card(
    ['Special Safety Audit', 'Service suspended immediately.'],
    ['特別安全監査', '運行停止'],
    ['特别安全审计', '立即停运'],
    ['特別安全審計', '立即停運'],
    ['Внеплановый аудит безопасности', 'Движение немедленно приостановлено.'],
    ['Außerordentliches Sicherheitsaudit', 'Betrieb eingestellt.'],
    ['विशेष सुरक्षा ऑडिट', 'सेवा निलंबित।']
  ),
  'notice-7': card(
    ['Holiday Fare Reserve', 'Collect 100B.'],
    ['名節特別運賃積立金', '100億を受け取る'],
    ['节日特别票价储备金', '获得100亿'],
    ['節日特別票價儲備金', '獲得100億'],
    ['Праздничный тарифный резерв', 'Получите 100 млрд.'],
    ['Feiertags-Tarifrücklage', 'Erhalte 100 Mrd.'],
    ['त्योहार भाड़ा रिज़र्व', '100 अरब पाएँ।']
  ),
  'notice-8': card(
    ['Tax Refund', 'Collect 20B.'],
    ['税金還付', '20億を受け取る'],
    ['税务退还', '获得20亿'],
    ['稅務退還', '獲得20億'],
    ['Возврат налога', 'Получите 20 млрд.'],
    ['Steuerrückerstattung', 'Erhalte 20 Mrd.'],
    ['कर वापसी', '20 अरब पाएँ।']
  ),
  'notice-9': card(
    ['Founding Anniversary', 'Collect 10B from each other operator.'],
    ['創立記念日', '他の運営会社から各10億受け取る'],
    ['成立纪念日', '向其他每位运营商收取10亿'],
    ['成立紀念日', '向其他每位營運商收取10億'],
    ['Годовщина основания', 'Получите по 10 млрд от каждого другого оператора.'],
    ['Gründungsjubiläum', 'Erhalte von jedem anderen Betreiber 10 Mrd.'],
    ['स्थापना वर्षगाँठ', 'हर दूसरे ऑपरेटर से 10 अरब पाएँ।']
  ),
  'notice-10': card(
    ['Fire Insurance Maturity', 'Collect 100B.'],
    ['火災保険満期', '100億を受け取る'],
    ['火灾保险到期', '获得100亿'],
    ['火災保險到期', '獲得100億'],
    ['Выплата по страховке от пожара', 'Получите 100 млрд.'],
    ['Feuerversicherung ausgezahlt', 'Erhalte 100 Mrd.'],
    ['अग्नि बीमा की परिपक्वता', '100 अरब पाएँ।']
  ),
  'notice-11': card(
    ['Platform Screen Doors', 'Pay 100B.'],
    ['ホームドア設置義務', '100億支払う'],
    ['站台屏蔽门安装义务', '支付100亿'],
    ['月台安全門安裝義務', '支付100億'],
    ['Платформенные двери', 'Заплатите 100 млрд.'],
    ['Bahnsteigtüren', 'Zahle 100 Mrd.'],
    ['प्लेटफ़ॉर्म स्क्रीन डोर', '100 अरब दें।']
  ),
  'notice-12': card(
    ['Driver Training', 'Pay 50B.'],
    ['運転士養成教育', '50億支払う'],
    ['列车司机培训', '支付50亿'],
    ['列車司機培訓', '支付50億'],
    ['Обучение машинистов', 'Заплатите 50 млрд.'],
    ['Ausbildung der Zugführer', 'Zahle 50 Mrd.'],
    ['चालक प्रशिक्षण', '50 अरब दें।']
  ),
  'notice-13': card(
    ['Advisory Fee', 'Collect 25B.'],
    ['運営諮問料', '25億を受け取る'],
    ['运营咨询费', '获得25亿'],
    ['營運諮詢費', '獲得25億'],
    ['Плата за консультации', 'Получите 25 млрд.'],
    ['Beraterhonorar', 'Erhalte 25 Mrd.'],
    ['सलाहकार शुल्क', '25 अरब पाएँ।']
  ),
  'notice-14': card(
    ['Elevator Repair Order', 'Pay 40B per facility level, 115B per complex.'],
    ['エレベーター補修命令', '施設1段階ごとに40億、複合駅舎ごとに115億支払う'],
    ['电梯维修令', '每级设施支付40亿，每座综合站支付115亿'],
    ['電梯維修令', '每級設施支付40億，每座綜合站支付115億'],
    ['Предписание о ремонте лифтов', 'Заплатите 40 млрд за каждый уровень постройки и 115 млрд за каждый комплекс.'],
    ['Anordnung zur Aufzugsreparatur', 'Zahle 40 Mrd. pro Anlagenstufe und 115 Mrd. pro Großbahnhof.'],
    ['लिफ़्ट मरम्मत आदेश', 'हर सुविधा स्तर के लिए 40 अरब और हर कॉम्प्लेक्स के लिए 115 अरब दें।']
  ),
  'notice-15': card(
    ['Service Award 2nd Place', 'Collect 10B.'],
    ['親切駅評価2位', '10億を受け取る'],
    ['服务模范站第二名', '获得10亿'],
    ['服務模範站第二名', '獲得10億'],
    ['2-е место за качество сервиса', 'Получите 10 млрд.'],
    ['Servicepreis: 2. Platz', 'Erhalte 10 Mrd.'],
    ['सेवा पुरस्कार में दूसरा स्थान', '10 अरब पाएँ।']
  ),
  'notice-16': card(
    ['Public Fund Return', 'Collect 100B.'],
    ['公共基金出資金返還', '100億を受け取る'],
    ['公共基金出资返还', '获得100亿'],
    ['公共基金出資返還', '獲得100億'],
    ['Возврат из общественного фонда', 'Получите 100 млрд.'],
    ['Rückzahlung aus öffentlichem Fonds', 'Erhalte 100 Mrd.'],
    ['सार्वजनिक कोष से वापसी', '100 अरब पाएँ।']
  ),
};
