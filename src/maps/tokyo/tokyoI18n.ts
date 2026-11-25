import { CityOperatorNames, LocalizedText } from '../../core/types';

export const TOKYO_MAP_I18N: LocalizedText<{
  name: string;
  subtitle: string;
  currencyUnit?: string;
}> = {
  ko: {
    name: '도쿄',
    subtitle: '야마노테선 + 도쿄 메트로·도에이·유리카모메 16개 노선 · 56개 환승역',
    currencyUnit: '억',
  },
  en: {
    name: 'Tokyo',
    subtitle: 'Yamanote Loop + 16 Metro, Toei & Bay Lines · 56 Transfer Stations',
    currencyUnit: 'B',
  },
  ja: {
    name: '東京',
    subtitle: '山手線環状 + メトロ・都営・ゆりかもめ16路線 · 56乗換駅',
    currencyUnit: '億',
  },
  'zh-CN': {
    name: '东京',
    subtitle: '山手线环线 + 地铁·都营·百合海鸥16条线路 · 56座换乘站',
    currencyUnit: '亿',
  },
  'zh-TW': {
    name: '東京',
    subtitle: '山手線環線 + 地鐵·都營·百合海鷗16條路線 · 56座轉乘站',
    currencyUnit: '億',
  },
};

export const TOKYO_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = {
  ko: {
    defaultHuman: '도쿄메트로',
    defaultGuest: '야마노테레일',
    aiPool: [
      '야마노테레일',
      '긴자익스프레스',
      '시부야트랜짓',
      '신주쿠철도',
      '스미다라인',
      '아키바전철',
      '롯폰기모빌리티',
      '우에노운수',
      '시나가와코레일',
      '마루노우치메트로',
      '이케부쿠로레일',
      '오다이바트램',
    ],
  },
  en: {
    defaultHuman: 'Tokyo Metro',
    defaultGuest: 'Yamanote Rail',
    aiPool: [
      'Yamanote Rail',
      'Ginza Express',
      'Shibuya Transit',
      'Shinjuku Rail',
      'Sumida Line',
      'Akiba Electric',
      'Roppongi Mobility',
      'Ueno Transit',
      'Shinagawa Rail',
      'Marunouchi Metro',
      'Ikebukuro Line',
      'Odaiba Tram',
    ],
  },
  ja: {
    defaultHuman: '東京メトロ',
    defaultGuest: '山手レール',
    aiPool: [
      '山手レール',
      '銀座エクスプレス',
      '渋谷トランジット',
      '新宿鉄道',
      '隅田ライン',
      '秋葉電鉄',
      '六本木モビリティ',
      '上野運輸',
      '品川レール',
      '丸の内メトロ',
      '池袋ライン',
      'お台場トラム',
    ],
  },
  'zh-CN': {
    defaultHuman: '东京地铁',
    defaultGuest: '山手铁道',
    aiPool: [
      '山手铁道',
      '银座快线',
      '涩谷捷运',
      '新宿铁路',
      '隅田干线',
      '秋叶电铁',
      '六本木出行',
      '上野运业',
      '品川铁道',
      '丸之内地铁',
      '池袋快轨',
      '台场电车',
    ],
  },
  'zh-TW': {
    defaultHuman: '東京地鐵',
    defaultGuest: '山手鐵道',
    aiPool: [
      '山手鐵道',
      '銀座快線',
      '澀谷捷運',
      '新宿鐵路',
      '隅田幹線',
      '秋葉電鐵',
      '六本木出行',
      '上野運業',
      '品川鐵道',
      '丸之內地鐵',
      '池袋快軌',
      '台場電車',
    ],
  },
};

export const TOKYO_LINE_I18N: Record<string, LocalizedText<string>> = {
  JY: { ko: '야마노테선', en: 'Yamanote Line', ja: '山手線', 'zh-CN': '山手线', 'zh-TW': '山手線' },
  G: { ko: '긴자선', en: 'Ginza Line', ja: '銀座線', 'zh-CN': '银座线', 'zh-TW': '銀座線' },
  M: { ko: '마루노우치선', en: 'Marunouchi Line', ja: '丸ノ内線', 'zh-CN': '丸之内线', 'zh-TW': '丸之內線' },
  H: { ko: '히비야선', en: 'Hibiya Line', ja: '日比谷線', 'zh-CN': '日比谷线', 'zh-TW': '日比谷線' },
  C: { ko: '치요다선', en: 'Chiyoda Line', ja: '千代田線', 'zh-CN': '千代田线', 'zh-TW': '千代田線' },
  Z: { ko: '한조몬선', en: 'Hanzomon Line', ja: '半蔵門線', 'zh-CN': '半藏门线', 'zh-TW': '半藏門線' },
  N: { ko: '남보쿠선', en: 'Namboku Line', ja: '南北線', 'zh-CN': '南北线', 'zh-TW': '南北線' },
  Y: { ko: '유라쿠초선', en: 'Yurakucho Line', ja: '有楽町線', 'zh-CN': '有乐町线', 'zh-TW': '有樂町線' },
  T: { ko: '토자이선', en: 'Tozai Line', ja: '東西線', 'zh-CN': '东西线', 'zh-TW': '東西線' },
  A: { ko: '아사쿠사선', en: 'Asakusa Line', ja: '浅草線', 'zh-CN': '浅草线', 'zh-TW': '淺草線' },
  Ew: { ko: '오에도선(서)', en: 'Oedo Line (W)', ja: '大江戸線(西)', 'zh-CN': '大江户线(西)', 'zh-TW': '大江戶線(西)' },
  Ee: { ko: '오에도선(동)', en: 'Oedo Line (E)', ja: '大江戸線(東)', 'zh-CN': '大江户线(东)', 'zh-TW': '大江戶線(東)' },
  I: { ko: '미타선', en: 'Mita Line', ja: '三田線', 'zh-CN': '三田线', 'zh-TW': '三田線' },
  S: { ko: '신주쿠선', en: 'Shinjuku Line', ja: '新宿線', 'zh-CN': '新宿线', 'zh-TW': '新宿線' },
  JB: { ko: '주오·소부선', en: 'Chuo-Sobu Line', ja: '中央・総武線', 'zh-CN': '中央·总武线', 'zh-TW': '中央·總武線' },
  U: { ko: '유리카모메', en: 'Yurikamome', ja: 'ゆりかもめ', 'zh-CN': '百合海鸥号', 'zh-TW': '百合海鷗號' },
  R: { ko: '린카이선', en: 'Rinkai Line', ja: 'りんかい線', 'zh-CN': '临海线', 'zh-TW': '臨海線' },
};

export const TOKYO_ZONE_I18N: Record<string, LocalizedText<string>> = {
  A: { ko: '스가모·북부', en: 'Sugamo · North', ja: '巣鴨・北部', 'zh-CN': '巢鸭·北部', 'zh-TW': '巢鴨·北部' },
  B: { ko: '고탄다·메구로', en: 'Gotanda · Meguro', ja: '五反田・目黒', 'zh-CN': '五反田·目黑', 'zh-TW': '五反田·目黑' },
  C: { ko: '분쿄·오차노미즈', en: 'Bunkyo · Ochanomizu', ja: '文京・御茶ノ水', 'zh-CN': '文京·御茶之水', 'zh-TW': '文京·御茶之水' },
  D: { ko: '이이다바시·쿠단', en: 'Iidabashi · Kudan', ja: '飯田橋・九段', 'zh-CN': '饭田桥·九段', 'zh-TW': '飯田橋·九段' },
  E: { ko: '칸다·아키하바라', en: 'Kanda · Akihabara', ja: '神田・秋葉原', 'zh-CN': '神田·秋叶原', 'zh-TW': '神田·秋葉原' },
  F: { ko: '시나가와·베이', en: 'Shinagawa · Bay', ja: '品川・ベイ', 'zh-CN': '品川·海湾', 'zh-TW': '品川·海灣' },
  G: { ko: '요츠야·신주쿠동', en: 'Yotsuya · Shinjuku E', ja: '四ツ谷・新宿東', 'zh-CN': '四谷·新宿东', 'zh-TW': '四谷·新宿東' },
  H: { ko: '하라주쿠·오모테산도', en: 'Harajuku · Omotesando', ja: '原宿・表参道', 'zh-CN': '原宿·表参道', 'zh-TW': '原宿·表參道' },
  I: { ko: '롯폰기·아자부', en: 'Roppongi · Azabu', ja: '六本木・麻布', 'zh-CN': '六本木·麻布', 'zh-TW': '六本木·麻布' },
  J: { ko: '아카사카·나가타초', en: 'Akasaka · Nagatacho', ja: '赤坂・永田町', 'zh-CN': '赤坂·永田町', 'zh-TW': '赤坂·永田町' },
  K: { ko: '마루노우치·히비야', en: 'Marunouchi · Hibiya', ja: '丸の内・日比谷', 'zh-CN': '丸之内·日比谷', 'zh-TW': '丸之內·日比谷' },
  L: { ko: '긴자·니혼바시', en: 'Ginza · Nihombashi', ja: '銀座・日本橋', 'zh-CN': '银座·日本桥', 'zh-TW': '銀座·日本橋' },
  M: { ko: '스미다·몬젠', en: 'Sumida · Monzen', ja: '隅田・門前', 'zh-CN': '隅田·门前', 'zh-TW': '隅田·門前' },
  N: { ko: '아사쿠사·스카이트리', en: 'Asakusa · Skytree', ja: '浅草・スカイツリー', 'zh-CN': '浅草·晴空塔', 'zh-TW': '淺草·晴空塔' },
  O: { ko: '오다이바·토요스', en: 'Odaiba · Toyosu', ja: 'お台場・豊洲', 'zh-CN': '台场·丰洲', 'zh-TW': '台場·豐洲' },
};

type StationEntry = LocalizedText<{ name: string; fullName?: string }>;

const st = (
  ko: string,
  en: string,
  ja: string,
  zhCN: string,
  zhTW: string,
  enFull?: string
): StationEntry => ({
  ko: { name: ko },
  en: enFull ? { name: en, fullName: enFull } : { name: en },
  ja: { name: ja },
  'zh-CN': { name: zhCN },
  'zh-TW': { name: zhTW },
});

export const TOKYO_STATION_I18N: Record<string, StationEntry> = {
  // Yamanote Loop (21 cells)
  tokyo: st('도쿄', 'Tokyo', '東京', '东京', '東京'),
  yurakucho: st('유라쿠초', 'Yurakucho', '有楽町', '有乐町', '有樂町'),
  shimbashi: st('신바시', 'Shimbashi', '新橋', '新桥', '新橋'),
  hamamatsucho: st('하마마츠초', 'Hamamatsucho', '浜松町', '滨松町', '濱松町'),
  tamachi: st('타마치', 'Tamachi', '田町', '田町', '田町'),
  shinagawa: st('시나가와', 'Shinagawa', '品川', '品川', '品川'),
  gotanda: st('고탄다', 'Gotanda', '五反田', '五反田', '五反田'),
  meguro: st('메구로', 'Meguro', '目黒', '目黑', '目黑'),
  ebisu: st('에비스', 'Ebisu', '恵比寿', '惠比寿', '惠比壽'),
  shibuya: st('시부야', 'Shibuya', '渋谷', '涩谷', '澀谷'),
  harajuku: st('하라주쿠', 'Harajuku', '原宿', '原宿', '原宿'),
  yoyogi: st('요요기', 'Yoyogi', '代々木', '代代木', '代代木'),
  shinjuku: st('신주쿠', 'Shinjuku', '新宿', '新宿', '新宿'),
  takadanobaba: st('타카다노바바', 'Takadanobaba', '高田馬場', '高田马场', '高田馬場'),
  ikebukuro: st('이케부쿠로', 'Ikebukuro', '池袋', '池袋', '池袋'),
  sugamo: st('스가모', 'Sugamo', '巣鴨', '巢鸭', '巢鴨'),
  komagome: st('코마고메', 'Komagome', '駒込', '驹込', '駒込'),
  nishinippori: st('니시닛포리', 'Nishi-Nippori', '西日暮里', '西日暮里', '西日暮里'),
  ueno: st('우에노', 'Ueno', '上野', '上野', '上野'),
  akihabara: st('아키하바라', 'Akihabara', '秋葉原', '秋叶原', '秋葉原'),
  kanda: st('칸다', 'Kanda', '神田', '神田', '神田'),

  // Interior transfer stations (23 cells)
  omotesando: st('오모테산도', 'Omotesando', '表参道', '表参道', '表參道'),
  aoyama1: st('아오야마1초메', 'Aoyama-1', '青山一丁目', '青山一丁目', '青山一丁目', 'Aoyama-itchome'),
  roppongi: st('롯폰기', 'Roppongi', '六本木', '六本木', '六本木'),
  azabujuban: st('아자부주반', 'Azabu-Juban', '麻布十番', '麻布十番', '麻布十番'),
  akasakamitsuke: st('아카사카미츠케', 'Akasaka-m.', '赤坂見附', '赤坂见附', '赤坂見附', 'Akasaka-mitsuke'),
  tameikesanno: st('타메이케산노', 'Tameike-S.', '溜池山王', '溜池山王', '溜池山王', 'Tameike-Sanno'),
  nagatacho: st('나가타초', 'Nagatacho', '永田町', '永田町', '永田町'),
  kokkaigijidomae: st('국회의사당앞', 'Kokkai-g.', '国会議事堂前', '国会议事堂前', '國會議事堂前', 'Kokkai-gijidomae'),
  kasumigaseki: st('카스미가세키', 'Kasumigaseki', '霞ケ関', '霞关', '霞關'),
  hibiya: st('히비야', 'Hibiya', '日比谷', '日比谷', '日比谷'),
  ginza: st('긴자', 'Ginza', '銀座', '银座', '銀座'),
  nihombashi: st('니혼바시', 'Nihombashi', '日本橋', '日本桥', '日本橋'),
  kayabacho: st('카야바초', 'Kayabacho', '茅場町', '茅场町', '茅場町'),
  otemachi: st('오테마치', 'Otemachi', '大手町', '大手町', '大手町'),
  shinjuku3: st('신주쿠3초메', 'Shinjuku-3', '新宿三丁目', '新宿三丁目', '新宿三丁目', 'Shinjuku-sanchome'),
  yotsuya: st('요츠야', 'Yotsuya', '四ツ谷', '四谷', '四谷'),
  ichigaya: st('이치가야', 'Ichigaya', '市ケ谷', '市谷', '市谷'),
  iidabashi: st('이이다바시', 'Iidabashi', '飯田橋', '饭田桥', '飯田橋'),
  kudanshita: st('쿠단시타', 'Kudanshita', '九段下', '九段下', '九段下'),
  jimbocho: st('진보초', 'Jimbocho', '神保町', '神保町', '神保町'),
  ochanomizu: st('오차노미즈', 'Ochanomizu', '御茶ノ水', '御茶之水', '御茶之水'),
  hongo3: st('혼고3초메', 'Hongo-3', '本郷三丁目', '本乡三丁目', '本鄉三丁目', 'Hongo-sanchome'),
  korakuen: st('코라쿠엔', 'Korakuen', '後楽園', '后乐园', '後樂園'),

  // East Tokyo / Across Sumida River transfer stations (7 new playable cells)
  asakusa: st('아사쿠사', 'Asakusa', '浅草', '浅草', '淺草'),
  oshiage: st('오시아게', 'Oshiage', '押上', '押上', '押上', 'Oshiage (Skytree)'),
  kinshicho: st('긴시초', 'Kinshicho', '錦糸町', '锦糸町', '錦糸町'),
  morishita: st('모리시타', 'Morishita', '森下', '森下', '森下'),
  kiyosumishirakawa: st('기요스미시라카와', 'Kiyosumi-S.', '清澄白河', '清澄白河', '清澄白河', 'Kiyosumi-shirakawa'),
  monzennakacho: st('몬젠나카초', 'Monzen-N.', '門前仲町', '门前仲町', '門前仲町', 'Monzen-nakacho'),
  tsukishima: st('츠키시마', 'Tsukishima', '月島', '月岛', '月島'),

  // Intermediate omitted stops (dots — 51 real Tokyo stations)
  takanawagw: st('타카나와GW', 'Takanawa GW', '高輪ゲートウェイ', '高轮Gateway', '高輪Gateway'),
  osaki: st('오사키', 'Osaki', '大崎', '大崎', '大崎'),
  shinokubo: st('신오쿠보', 'Shin-Okubo', '新大久保', '新大久保', '新大久保'),
  mejiro: st('메지로', 'Mejiro', '目白', '目白', '目白'),
  otsuka: st('오츠카', 'Otsuka', '大塚', '大冢', '大塚'),
  tabata: st('타바타', 'Tabata', '田端', '田端', '田端'),
  nippori: st('닛포리', 'Nippori', '日暮里', '日暮里', '日暮里'),
  uguisudani: st('우구이스다니', 'Uguisudani', '鶯谷', '莺谷', '鶯谷'),
  okachimachi: st('오카치마치', 'Okachimachi', '御徒町', '御徒町', '御徒町'),
  gaiemmae: st('가이엔마에', 'Gaiemmae', '外苑前', '外苑前', '外苑前'),
  toranomon: st('토라노몬', 'Toranomon', '虎ノ門', '虎之门', '虎之門'),
  kyobashi: st('교바시', 'Kyobashi', '京橋', '京桥', '京橋'),
  mitsukoshimae: st('미츠코시마에', 'Mitsukoshimae', '三越前', '三越前', '三越前'),
  suehirocho: st('스에히로초', 'Suehirocho', '末広町', '末广町', '末廣町'),
  uenohirokoji: st('우에노히로코지', 'Ueno-hirokoji', '上野広小路', '上野广小路', '上野廣小路'),
  shinjukugyoemmae: st('신주쿠교엔마에', 'Shinjuku-gyoen', '新宿御苑前', '新宿御苑前', '新宿御苑前'),
  yotsuya3: st('요츠야3초메', 'Yotsuya-3', '四谷三丁目', '四谷三丁目', '四谷三丁目'),
  awajicho: st('아와지초', 'Awajicho', '淡路町', '淡路町', '淡路町'),
  myogadani: st('묘가다니', 'Myogadani', '茗荷谷', '茗荷谷', '茗荷谷'),
  shinotsuka: st('신오츠카', 'Shin-Otsuka', '新大塚', '新大冢', '新大塚'),
  hiroo: st('히로오', 'Hiro-o', '広尾', '广尾', '廣尾'),
  kamiyacho: st('카미야초', 'Kamiyacho', '神谷町', '神谷町', '神谷町'),
  toranomonhills: st('토라노몬힐스', 'Toranomon Hills', '虎ノ門ヒルズ', '虎之门之丘', '虎之門之丘'),
  higashiginza: st('히가시긴자', 'Higashi-Ginza', '東銀座', '东银座', '東銀座'),
  tsukiji: st('츠키지', 'Tsukiji', '築地', '筑地', '築地'),
  hatchobori: st('핫초보리', 'Hatchobori', '八丁堀', '八丁堀', '八丁堀'),
  ningyocho: st('닌교초', 'Ningyocho', '人形町', '人形町', '人形町'),
  kodemmacho: st('코덴마초', 'Kodemmacho', '小伝馬町', '小传马町', '小傳馬町'),
  nakaokachimachi: st('나카오카치마치', 'Naka-Okachimachi', '仲御徒町', '仲御徒町', '仲御徒町'),
  nogizaka: st('노기자카', 'Nogizaka', '乃木坂', '乃木坂', '乃木坂'),
  akasaka: st('아카사카', 'Akasaka', '赤坂', '赤坂', '赤坂'),
  nijubashimae: st('니주바시마에', 'Nijubashimae', '二重橋前', '二重桥前', '二重橋前'),
  shinochanomizu: st('신오차노미즈', 'Shin-Ochanomizu', '新御茶ノ水', '新御茶之水', '新御茶之水'),
  yushima: st('유시마', 'Yushima', '湯島', '汤岛', '湯島'),
  nezu: st('네즈', 'Nezu', '根津', '根津', '根津'),
  sendagi: st('센다기', 'Sendagi', '千駄木', '千驮木', '千駄木'),
  hanzomon: st('한조몬', 'Hanzomon', '半蔵門', '半藏门', '半藏門'),
  shirokanedai: st('시로카네다이', 'Shirokanedai', '白金台', '白金台', '白金台'),
  shirokanetakanawa: st('시로카네타카나와', 'Shirokane-T.', '白金高輪', '白金高轮', '白金高輪'),
  roppongi1: st('롯폰기1초메', 'Roppongi-1', '六本木一丁目', '六本木一丁目', '六本木一丁目'),
  todaimae: st('토다이마에', 'Todaimae', '東大前', '东大前', '東大前'),
  honkomagome: st('혼코마고메', 'Hon-Komagome', '本駒込', '本驹込', '本駒込'),
  higashiikebukuro: st('히가시이케부쿠로', 'Higashi-Ikebukuro', '東池袋', '东池袋', '東池袋'),
  gokokuji: st('고코쿠지', 'Gokokuji', '護国寺', '护国寺', '護國寺'),
  edogawabashi: st('에도가와바시', 'Edogawabashi', '江戸川橋', '江户川桥', '江戶川橋'),
  kojimachi: st('코지마치', 'Kojimachi', '麹町', '麹町', '麴町'),
  sakuradamon: st('사쿠라다몬', 'Sakuradamon', '桜田門', '樱田门', '櫻田門'),
  akabanebashi: st('아카바네바시', 'Akabanebashi', '赤羽橋', '赤羽桥', '赤羽橋'),
  kokuritsukyogijo: st('국립경기장', 'Kokuritsu-K.', '国立競技場', '国立竞技场', '國立競技場'),
  higashishinjuku: st('히가시신주쿠', 'Higashi-Shinjuku', '東新宿', '东新宿', '東新宿'),
  wakamatsukawada: st('와카마츠카와다', 'Wakamatsu-K.', '若松河田', '若松河田', '若松河田'),
  ushigomeyanagicho: st('우시고메야나기초', 'Ushigome-Y.', '牛込柳町', '牛込柳町', '牛込柳町'),
  ushigomekagurazaka: st('우시고메카구라자카', 'Ushigome-K.', '牛込神楽坂', '牛込神乐坂', '牛込神樂坂'),
  shibakoen: st('시바코엔', 'Shibakoen', '芝公園', '芝公园', '芝公園'),
  onarimon: st('오나리몬', 'Onarimon', '御成門', '御成门', '御成門'),
  uchisaiwaicho: st('우치사이와이초', 'Uchisaiwaicho', '内幸町', '内幸町', '內幸町'),
  suidobashi: st('스이도바시', 'Suidobashi', '水道橋', '水道桥', '水道橋'),
  hakusan: st('하쿠산', 'Hakusan', '白山', '白山', '白山'),
  sengoku: st('센고쿠', 'Sengoku', '千石', '千石', '千石'),
  akebonobashi: st('아케보노바시', 'Akebonobashi', '曙橋', '曙桥', '曙橋'),
  ogawamachi: st('오가와마치', 'Ogawamachi', '小川町', '小川町', '小川町'),
  sendagaya: st('센다가야', 'Sendagaya', '千駄ケ谷', '千驮谷', '千駄谷'),
  shinanomachi: st('시나노마치', 'Shinanomachi', '信濃町', '信浓町', '信濃町'),
  // East Tokyo intermediate stops
  inaricho: st('이나리초', 'Inaricho', '稲荷町', '稻荷町', '稻荷町'),
  tawaramachi: st('타와라마치', 'Tawaramachi', '田原町', '田原町', '田原町'),
  takanawadai: st('타카나와다이', 'Takanawadai', '高輪台', '高轮台', '高輪台'),
  sengakuji: st('센가쿠지', 'Sengakuji', '泉岳寺', '泉岳寺', '泉岳寺'),
  takaracho: st('타카라초', 'Takaracho', '宝町', '宝町', '寶町'),
  higashinihombashi: st('히가시니혼바시', 'Higashi-Nihombashi', '東日本橋', '东日本桥', '東日本橋'),
  asakusabashi: st('아사쿠사바시', 'Asakusabashi', '浅草橋', '浅草桥', '淺草橋'),
  kuramae: st('쿠라마에', 'Kuramae', '蔵前', '藏前', '藏前'),
  honjoazumabashi: st('혼조아즈마바시', 'Honjo-Azumabashi', '本所吾妻橋', '本所吾妻桥', '本所吾妻橋'),
  waseda: st('와세다', 'Waseda', '早稲田', '早稻田', '早稻田'),
  kagurazaka: st('카구라자카', 'Kagurazaka', '神楽坂', '神乐坂', '神樂坂'),
  takebashi: st('타케바시', 'Takebashi', '竹橋', '竹桥', '竹橋'),
  suitengumae: st('스이텐구마에', 'Suitengumae', '水天宮前', '水天宫前', '水天宮前'),
  sumiyoshi: st('스미요시', 'Sumiyoshi', '住吉', '住吉', '住吉'),
  ryogoku: st('료고쿠', 'Ryogoku', '両国', '两国', '兩國'),
  bakuroyokoyama: st('바쿠로요코야마', 'Bakuro-Yokoyama', '馬喰横山', '马喰横山', '馬喰橫山'),
  hamacho: st('하마초', 'Hamacho', '浜町', '滨町', '濱町'),
  shiodome: st('시오도메', 'Shiodome', '汐留', '汐留', '汐留'),
  tsukijishijo: st('츠키지시조', 'Tsukijishijo', '築地市場', '筑地市场', '築地市場'),
  kachidoki: st('카치도키', 'Kachidoki', '勝どき', '胜哄', '勝鬨'),
  shinokachimachi: st('신오카치마치', 'Shin-Okachimachi', '新御徒町', '新御徒町', '新御徒町'),
  ginza1: st('긴자1초메', 'Ginza-1', '銀座一丁目', '银座一丁目', '銀座一丁目'),
  shintomicho: st('신토미초', 'Shintomicho', '新富町', '新富町', '新富町'),
  // Tokyo Bay coastal loop (playable + intermediate stops)
  toyosu: st('토요스', 'Toyosu', '豊洲', '丰洲', '豐洲'),
  odaiba: st('오다이바', 'Odaiba', 'お台場', '台场', '台場', 'Odaiba / Tokyo Teleport'),
  ariake: st('아리아케', 'Ariake', '有明', '有明', '有明', 'Ariake / Int’l Exhibition'),
  takeshiba: st('타케시바', 'Takeshiba', '竹芝', '竹芝', '竹芝'),
  hinode: st('히노데', 'Hinode', '日の出', '日之出', '日之出'),
  shibaurafuto: st('시바우라부두', 'Shibaura-futo', '芝浦ふ頭', '芝浦埠头', '芝浦埠頭'),
  daiba: st('다이바', 'Daiba', '台場', '台场', '台場'),
  telecomcenter: st('텔레콤센터', 'Telecom Center', 'テレコムセンター', '电信中心', '電信中心'),
  aomi: st('아오미', 'Aomi', '青海', '青海', '青海'),
  tokyobigsight: st('도쿄빅사이트', 'Tokyo Big Sight', '東京ビッグサイト', '东京国际展示场', '東京國際展示場'),
  shijomae: st('시조마에', 'Shijomae', '市場前', '市场前', '市場前'),
  shintoyosu: st('신토요스', 'Shin-Toyosu', '新豊洲', '新丰洲', '新豐洲'),
  oimachi: st('오이마치', 'Oimachi', '大井町', '大井町', '大井町'),
  shinagawaseaside: st('시나가와시사이드', 'Shinagawa Seaside', '品川シーサイド', '品川海滨', '品川海濱'),
  tennozu: st('텐노즈아일', 'Tennozu Isle', '天王洲アイル', '天王洲岛', '天王洲島'),
};

type CardEntry = LocalizedText<{ title: string; text: string }>;

const card = (
  ko: [string, string],
  en: [string, string],
  ja: [string, string],
  zhCN: [string, string],
  zhTW: [string, string]
): CardEntry => ({
  ko: { title: ko[0], text: ko[1] },
  en: { title: en[0], text: en[1] },
  ja: { title: ja[0], text: ja[1] },
  'zh-CN': { title: zhCN[0], text: zhCN[1] },
  'zh-TW': { title: zhTW[0], text: zhTW[1] },
});

export const TOKYO_CARD_I18N: Record<string, CardEntry> = {
  't-news-1': card(
    ['골든위크 특별 수송', '운임 정산을 한 번 더 받는다'],
    ['Golden Week Express', 'Collect one extra fare settlement.'],
    ['ゴールデンウィーク特別輸送', '運賃精算をもう1回受け取る'],
    ['黄金周特别运输', '额外领取一次票价结算'],
    ['黃金週特別運輸', '額外領取一次票價結算']
  ),
  't-news-2': card(
    ['시부야 스크램블 축제', '시부야로 간다. 운영사가 있으면 사용료를 낸다'],
    ['Shibuya Scramble Fest', 'Go to Shibuya. Pay rent if owned.'],
    ['渋谷スクランブル祭', '渋谷へ移動。所有者がいれば使用料を支払う'],
    ['涩谷十字路口庆典', '前往涩谷站。若已有运营商则支付使用费'],
    ['澀谷十字路口慶典', '前往澀谷站。若已有營運商則支付使用費']
  ),
  't-news-3': card(
    ['아키하바라 테크 페스타', '아키하바라로 간다. 운영사가 있으면 사용료를 낸다'],
    ['Akihabara Tech Festa', 'Go to Akihabara. Pay rent if owned.'],
    ['秋葉原テックフェスタ', '秋葉原へ移動。所有者がいれば使用料を支払う'],
    ['秋叶原科技节', '前往秋叶原站。若已有运营商则支付使用费'],
    ['秋葉原科技節', '前往秋葉原站。若已有營運商則支付使用費']
  ),
  't-news-4': card(
    ['야마노테 출근 대란', '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배'],
    ['Yamanote Rush Hour', 'Advance to nearest Transfer Hub. Pay 2× rent if owned.'],
    ['山手線ラッシュ', '最寄りの乗換ハブへ移動。所有者がいれば使用料2倍'],
    ['山手线早高峰', '前往最近的换乘枢纽。若已有运营商则支付2倍使用费'],
    ['山手線早高峰', '前往最近的轉乘樞紐。若已有營運商則支付2倍使用費']
  ),
  't-news-5': card(
    ['야마노테 출근 대란', '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배'],
    ['Yamanote Rush Hour', 'Advance to nearest Transfer Hub. Pay 2× rent if owned.'],
    ['山手線ラッシュ', '最寄りの乗換ハブへ移動。所有者がいれば使用料2倍'],
    ['山手线早高峰', '前往最近的换乘枢纽。若已有运营商则支付2倍使用费'],
    ['山手線早高峰', '前往最近的轉乘樞紐。若已有營運商則支付2倍使用費']
  ),
  't-news-6': card(
    ['우에노 벚꽃 만개', '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10억'],
    ['Ueno Sakura Bloom', 'Advance to nearest Landmark. Pay 10× dice sum if owned.'],
    ['上野桜満開', '最寄りの名所へ移動。所有者がいればサイコロ合計×10億'],
    ['上野樱花盛开', '前往最近的地标站。若已有运营商则支付骰子点数×10亿'],
    ['上野櫻花盛開', '前往最近的地標站。若已有營運商則支付骰子點數×10億']
  ),
  't-news-7': card(
    ['역사 디지털 사이니지 계약', '50억을 받는다'],
    ['Digital Signage Deal', 'Collect 50B.'],
    ['駅構内デジタル広告契約', '50億を受け取る'],
    ['站内数字广告合同', '获得50亿'],
    ['站內數位廣告合約', '獲得50億']
  ),
  't-news-8': card(
    ['정시 운행 최우수상', '운행 재개권. 가지고 있다가 운행 정지 때 쓴다'],
    ['On-Time Excellence', 'Service Resume Pass. Keep to exit suspension.'],
    ['定時運行最優秀賞', '運行再開券。運行停止時に使用できる'],
    ['准点运行优胜奖', '复运通行证。可在停运时使用'],
    ['準點運行優勝獎', '復運通行證。可在停運時使用']
  ),
  't-news-9': card(
    ['신호 점검 지연', '지나온 길로 3걸음 되돌아간다'],
    ['Signal Check Delay', 'Move back 3 stops along your trail.'],
    ['信号点検遅延', '通った道を3駅戻る'],
    ['信号检修延误', '沿原路后退3站'],
    ['號誌檢修延誤', '沿原路後退3站']
  ),
  't-news-10': card(
    ['긴급 선로 점검', '운행 정지'],
    ['Emergency Track Check', 'Service suspended immediately.'],
    ['緊急線路点検', '運行停止'],
    ['紧急轨道检修', '立即停运'],
    ['緊急軌道檢修', '立即停運']
  ),
  't-news-11': card(
    ['내진 보강 공사', '시설 1단계마다 25억, 복합역사마다 100억을 낸다'],
    ['Seismic Retrofitting', 'Pay 25B per facility level, 100B per complex.'],
    ['耐震補強工事', '施設1段階ごとに25億、複合駅舎ごとに100億支払う'],
    ['抗震加固工程', '每级设施支付25亿，每座综合站支付100亿'],
    ['抗震加固工程', '每級設施支付25億，每座綜合站支付100億']
  ),
  't-news-12': card(
    ['신칸센 연계 특급', '도쿄역으로 간다. 운영사가 있으면 사용료를 낸다'],
    ['Shinkansen Transfer', 'Go to Tokyo Station. Pay rent if owned.'],
    ['新幹線連携特急', '東京駅へ移動。所有者がいれば使用料を支払う'],
    ['新干线联运接驳', '前往东京站。若已有运营商则支付使用费'],
    ['新幹線聯運接駁', '前往東京站。若已有營運商則支付使用費']
  ),
  't-news-13': card(
    ['긴자 쇼핑 특구 호황', '긴자로 간다. 운영사가 있으면 사용료를 낸다'],
    ['Ginza Shopping Boom', 'Go to Ginza. Pay rent if owned.'],
    ['銀座ショッピング特区好況', '銀座へ移動。所有者がいれば使用料を支払う'],
    ['银座购物热潮', '前往银座站。若已有运营商则支付使用费'],
    ['銀座購物熱潮', '前往銀座站。若已有營運商則支付使用費']
  ),
  't-news-14': card(
    ['도심 재개발 보조금', '150억을 받는다'],
    ['Urban Renewal Grant', 'Collect 150B.'],
    ['都心再開発補助金', '150億を受け取る'],
    ['市中心再开发补贴', '获得150亿'],
    ['市中心再開發補貼', '獲得150億']
  ),
  't-news-15': card(
    ['도쿄 철도협의회 의장 선출', '다른 운영사에 50억씩 낸다'],
    ['Tokyo Rail Council Chair', 'Pay 50B to each other operator.'],
    ['東京鉄道協議会議長選出', '他の運営会社へ各50億支払う'],
    ['当选东京铁路协会主席', '向其他每位运营商支付50亿'],
    ['當選東京鐵路協會主席', '向其他每位營運商支付50億']
  ),
  't-news-16': card(
    ['과속 운행 과태료', '15억을 낸다'],
    ['Speeding Fine', 'Pay 15B.'],
    ['速度超過過料', '15億支払う'],
    ['超速运营罚款', '支付15亿'],
    ['超速營運罰款', '支付15億']
  ),
  't-notice-1': card(
    ['운임 개편 승인', '운임 정산을 한 번 더 받는다'],
    ['Fare Revision Approved', 'Collect one extra fare settlement.'],
    ['運賃改定承認', '運賃精算をもう1回受け取る'],
    ['票价调整获批', '额外领取一次票价结算'],
    ['票價調整獲批', '額外領取一次票價結算']
  ),
  't-notice-2': card(
    ['IC카드 정산 환급', '200억을 받는다'],
    ['IC Card Settlement Refund', 'Collect 200B.'],
    ['ICカード精算還付', '200億を受け取る'],
    ['交通卡结算退还', '获得200亿'],
    ['交通卡結算退還', '獲得200億']
  ),
  't-notice-3': card(
    ['정밀 안전 점검', '50억을 낸다'],
    ['Precision Safety Check', 'Pay 50B.'],
    ['精密安全点検', '50億支払う'],
    ['精密安全检测', '支付50亿'],
    ['精密安全檢測', '支付50億']
  ),
  't-notice-4': card(
    ['역세권 지분 매각', '50억을 받는다'],
    ['Station Equity Sale', 'Collect 50B.'],
    ['駅勢圏持分売却', '50億を受け取る'],
    ['出售站区股份', '获得50亿'],
    ['出售站區股份', '獲得50億']
  ),
  't-notice-5': card(
    ['무사고 안전 표창', '운행 재개권. 가지고 있다가 운행 정지 때 쓴다'],
    ['Zero-Accident Award', 'Service Resume Pass. Keep to exit suspension.'],
    ['無事故安全表彰', '運行再開券。運行停止時に使用できる'],
    ['无事故安全表彰', '复运通行证。可在停运时使用'],
    ['無事故安全表彰', '復運通行證。可在停運時使用']
  ),
  't-notice-6': card(
    ['특별 안전 감사', '운행 정지'],
    ['Special Safety Audit', 'Service suspended immediately.'],
    ['特別安全監査', '運行停止'],
    ['特别安全审计', '立即停运'],
    ['特別安全審計', '立即停運']
  ),
  't-notice-7': card(
    ['관광 패스 수익 배분', '100억을 받는다'],
    ['Tourist Pass Revenue', 'Collect 100B.'],
    ['観光パス収益配分', '100億を受け取る'],
    ['观光通票收益分成', '获得100亿'],
    ['觀光通票收益分成', '獲得100億']
  ),
  't-notice-8': card(
    ['지방세 환급', '20억을 받는다'],
    ['Local Tax Refund', 'Collect 20B.'],
    ['地方税還付', '20億を受け取る'],
    ['地方税退还', '获得20亿'],
    ['地方稅退還', '獲得20億']
  ),
  't-notice-9': card(
    ['개통 기념일', '다른 운영사들에게서 10억씩 받는다'],
    ['Line Opening Anniversary', 'Collect 10B from each other operator.'],
    ['開業記念日', '他の運営会社から各10億受け取る'],
    ['线路开通纪念日', '向其他每位运营商收取10亿'],
    ['路線開通紀念日', '向其他每位營運商收取10億']
  ),
  't-notice-10': card(
    ['재해 보험 만기', '100억을 받는다'],
    ['Disaster Insurance Maturity', 'Collect 100B.'],
    ['災害保険満期', '100億を受け取る'],
    ['灾害保险到期', '获得100亿'],
    ['災害保險到期', '獲得100億']
  ),
  't-notice-11': card(
    ['홈도어 설치 의무', '100억을 낸다'],
    ['Platform Door Mandate', 'Pay 100B.'],
    ['ホームドア設置義務', '100億支払う'],
    ['站台屏蔽门安装义务', '支付100亿'],
    ['月台安全門安裝義務', '支付100億']
  ),
  't-notice-12': card(
    ['기관사 양성 교육', '50억을 낸다'],
    ['Driver Training Program', 'Pay 50B.'],
    ['運転士養成研修', '50億支払う'],
    ['列车司机培训', '支付50亿'],
    ['列車司機培訓', '支付50億']
  ),
  't-notice-13': card(
    ['해외 철도 자문료', '25억을 받는다'],
    ['Overseas Rail Advisory', 'Collect 25B.'],
    ['海外鉄道諮問料', '25億を受け取る'],
    ['海外铁路咨询费', '获得25亿'],
    ['海外鐵路諮詢費', '獲得25億']
  ),
  't-notice-14': card(
    ['배리어프리 개보수 명령', '시설 1단계마다 40억, 복합역사마다 115억을 낸다'],
    ['Accessibility Overhaul', 'Pay 40B per facility level, 115B per complex.'],
    ['バリアフリー改修命令', '施設1段階ごとに40億、複合駅舎ごとに115億支払う'],
    ['无障碍设施改造令', '每级设施支付40亿，每座综合站支付115亿'],
    ['無障礙設施改造令', '每級設施支付40億，每座綜合站支付115億']
  ),
  't-notice-15': card(
    ['친절 역 평가 2위', '10억을 받는다'],
    ['Service Award 2nd Place', 'Collect 10B.'],
    ['親切駅評価2位', '10億を受け取る'],
    ['服务模范站第二名', '获得10亿'],
    ['服務模範站第二名', '獲得10億']
  ),
  't-notice-16': card(
    ['공공기금 출자금 반환', '100억을 받는다'],
    ['Public Fund Return', 'Collect 100B.'],
    ['公共基金出資金返還', '100億を受け取る'],
    ['公共基金出资返还', '获得100亿'],
    ['公共基金出資返還', '獲得100億']
  ),
};
