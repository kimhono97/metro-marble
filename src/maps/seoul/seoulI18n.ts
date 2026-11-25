import { CityOperatorNames, LocalizedText } from '../../core/types';

export const SEOUL_OPERATOR_NAMES: LocalizedText<CityOperatorNames> = {
  ko: {
    defaultHuman: '서울메트로',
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
      '용산코레일',
      '강남익스프레스',
    ],
  },
  en: {
    defaultHuman: 'Seoul Metro',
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
    defaultHuman: 'ソウルメトロ',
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
    defaultHuman: '首尔地铁',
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
    defaultHuman: '首爾地鐵',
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
};

export const SEOUL_LINE_I18N: Record<string, LocalizedText<string>> = {
  '2': { en: 'Line 2', ja: '2号線', 'zh-CN': '2号线', 'zh-TW': '2號線' },
  '1': { en: 'Line 1', ja: '1号線', 'zh-CN': '1号线', 'zh-TW': '1號線' },
  '3': { en: 'Line 3', ja: '3号線', 'zh-CN': '3号线', 'zh-TW': '3號線' },
  '4': { en: 'Line 4', ja: '4号線', 'zh-CN': '4号线', 'zh-TW': '4號線' },
  '5w': { en: 'Line 5 (W)', ja: '5号線(西)', 'zh-CN': '5号线(西)', 'zh-TW': '5號線(西)' },
  '5e': { en: 'Line 5 (E)', ja: '5号線(東)', 'zh-CN': '5号线(东)', 'zh-TW': '5號線(東)' },
  '6': { en: 'Line 6', ja: '6号線', 'zh-CN': '6号线', 'zh-TW': '6號線' },
  '7': { en: 'Line 7', ja: '7号線', 'zh-CN': '7号线', 'zh-TW': '7號線' },
  '9': { en: 'Line 9', ja: '9号線', 'zh-CN': '9号线', 'zh-TW': '9號線' },
  SB: { en: 'Suin-Bundang', ja: '水仁・盆唐線', 'zh-CN': '水仁·盆唐线', 'zh-TW': '水仁·盆唐線' },
  KJ: { en: 'Gyeongui-Jungang', ja: '京義・中央線', 'zh-CN': '京义·中央线', 'zh-TW': '京義·中央線' },
  SL: { en: 'Sillim Line', ja: '新林線', 'zh-CN': '新林线', 'zh-TW': '新林線' },
  DX: { en: 'Shinbundang', ja: '新盆唐線', 'zh-CN': '新盆唐线', 'zh-TW': '新盆唐線' },
  AR: { en: 'AREX', ja: '空港鉄道', 'zh-CN': '机场铁路', 'zh-TW': '機場鐵路' },
};

export const SEOUL_ZONE_I18N: Record<string, LocalizedText<string>> = {
  A: { en: 'Gwanak', ja: '冠岳', 'zh-CN': '冠岳', 'zh-TW': '冠岳' },
  B: { en: 'Guro · Yeongdeungpo', ja: '九老・永登浦', 'zh-CN': '九老·永登浦', 'zh-TW': '九老·永登浦' },
  C: { en: 'Dongjak', ja: '銅雀', 'zh-CN': '铜雀', 'zh-TW': '銅雀' },
  D: { en: 'Dangsan · Saetgang', ja: '堂山・セッカン', 'zh-CN': '堂山·赛江', 'zh-TW': '堂山·賽江' },
  E: { en: 'Dongdaemun', ja: '東大門', 'zh-CN': '东大门', 'zh-TW': '東大門' },
  F: { en: 'Downtown', ja: '都心', 'zh-CN': '市中心', 'zh-TW': '市中心' },
  G: { en: 'Yaksu · Oksu', ja: '薬水・玉水', 'zh-CN': '药水·玉水', 'zh-TW': '藥水·玉水' },
  H: { en: 'Sinchon · Mapo', ja: '新村・麻浦', 'zh-CN': '新村·麻浦', 'zh-TW': '新村·麻浦' },
  I: { en: 'Yongsan', ja: '龍山', 'zh-CN': '龙山', 'zh-TW': '龍山' },
  J: { en: 'Seongsu · Jamsil', ja: '聖水・蚕室', 'zh-CN': '圣水·蚕室', 'zh-TW': '聖水·蠶室' },
  K: { en: 'Gangnam', ja: '江南駅', 'zh-CN': '江南站', 'zh-TW': '江南站' },
  L: { en: 'Samseong · Sinsa', ja: '三成・新沙', 'zh-CN': '三成·新沙', 'zh-TW': '三成·新沙' },
};

type StationEntry = LocalizedText<{ name: string; fullName?: string }>;

const st = (
  en: string,
  ja: string,
  zhCN: string,
  zhTW: string,
  enFull?: string
): StationEntry => ({
  en: enFull ? { name: en, fullName: enFull } : { name: en },
  ja: { name: ja },
  'zh-CN': { name: zhCN },
  'zh-TW': { name: zhTW },
});

export const SEOUL_STATION_I18N: Record<string, StationEntry> = {
  // Line 2 Loop (22)
  시청: st('City Hall', '市庁', '市厅', '市廳'),
  을3: st('Euljiro 3', '乙支路3街', '乙支路3街', '乙支路3街', 'Euljiro 3-ga'),
  을4: st('Euljiro 4', '乙支路4街', '乙支路4街', '乙支路4街', 'Euljiro 4-ga'),
  동역사: st('DDP', '東大門歴史文化公園', '东大门历史文化公园', '東大門歷史文化公園', 'Dongdaemun History & Culture Park'),
  신당: st('Sindang', '新堂', '新堂', '新堂'),
  왕십리: st('Wangsimni', '往十里', '往十里', '往十里'),
  성수: st('Seongsu', '聖水', '圣水', '聖水'),
  건대: st('Konkuk Univ.', '建大入口', '建大入口', '建大入口'),
  잠실: st('Jamsil', '蚕室', '蚕室', '蠶室'),
  종운장: st('Sports Complex', '総合運動場', '综合运动场', '綜合運動場'),
  선릉: st('Seolleung', '宣陵', '宣陵', '宣陵'),
  강남: st('Gangnam', '江南', '江南', '江南'),
  교대: st('Gyodae', '教大', '教大', '教大', 'Seoul Nat’l Univ. of Education'),
  사당: st('Sadang', '舎堂', '舍堂', '舍堂'),
  신림: st('Sillim', '新林', '新林', '新林'),
  대림: st('Daerim', '大林', '大林', '大林'),
  신도림: st('Sindorim', '新道林', '新道林', '新道林'),
  영구청: st('Yeongdeungpo-gu Off.', '永登浦区庁', '永登浦区厅', '永登浦區廳', 'Yeongdeungpo-gu Office'),
  당산: st('Dangsan', '堂山', '堂山', '堂山'),
  합정: st('Hapjeong', '合井', '合井', '合井'),
  홍대: st('Hongik Univ.', '弘大入口', '弘大入口', '弘大入口'),
  충정로: st('Chungjeongno', '忠正路', '忠正路', '忠正路'),

  // Interior transfer stations (24)
  서울역: st('Seoul Stn.', 'ソウル駅', '首尔站', '首爾站', 'Seoul Station'),
  충무로: st('Chungmuro', '忠武路', '忠武路', '忠武路'),
  약수: st('Yaksu', '薬水', '药水', '藥水'),
  청구: st('Cheonggu', '青丘', '青丘', '青丘'),
  옥수: st('Oksu', '玉水', '玉水', '玉水'),
  공덕: st('Gongdeok', '孔徳', '孔德', '孔德'),
  효창: st('Hyochang Park', '孝昌公園前', '孝昌公园前', '孝昌公園前'),
  용산: st('Yongsan', '龍山', '龙山', '龍山'),
  삼각지: st('Samgakji', '三角地', '三角地', '三角地'),
  이촌: st('Ichon', '二村', '二村', '二村'),
  여의도: st('Yeouido', '汝矣島', '汝矣岛', '汝矣島'),
  샛강: st('Saetgang', 'セッカン', '赛江', '賽江'),
  신길: st('Singil', '新吉', '新吉', '新吉'),
  대방: st('Daebang', '大方', '大方', '大方'),
  노량진: st('Noryangjin', '鷺梁津', '鹭梁津', '鷺梁津'),
  동작: st('Dongjak', '銅雀', '铜雀', '銅雀'),
  이수: st('Isu', '梨水', '梨水', '梨水', 'Chongshin Univ. (Isu)'),
  보라매: st('Boramae', 'ポラメ', '波拉美', '波拉美'),
  고터: st('Express Bus Term.', '高速ターミナル', '高速巴士客运站', '高速巴士客運站', 'Express Bus Terminal'),
  신사: st('Sinsa', '新沙', '新沙', '新沙'),
  논현: st('Nonhyeon', '論峴', '论岘', '論峴'),
  신논현: st('Sinnonhyeon', '新論峴', '新论岘', '新論峴'),
  강남구청: st('Gangnam-gu Off.', '江南区庁', '江南区厅', '江南區廳', 'Gangnam-gu Office'),
  선정릉: st('Seonjeongneung', '宣靖陵', '宣靖陵', '宣靖陵'),
};

type CardEntry = LocalizedText<{ title: string; text: string }>;

const card = (
  en: [string, string],
  ja: [string, string],
  zhCN: [string, string],
  zhTW: [string, string]
): CardEntry => ({
  en: { title: en[0], text: en[1] },
  ja: { title: ja[0], text: ja[1] },
  'zh-CN': { title: zhCN[0], text: zhCN[1] },
  'zh-TW': { title: zhTW[0], text: zhTW[1] },
});

export const SEOUL_CARD_I18N: Record<string, CardEntry> = {
  'news-1': card(
    ['Holiday Express', 'Collect one extra fare settlement.'],
    ['名節特別輸送', '運賃精算をもう1回受け取る'],
    ['节日特别运输', '额外领取一次票价结算'],
    ['節日特別運輸', '額外領取一次票價結算']
  ),
  'news-2': card(
    ['Hongdae Street Festival', 'Go to Hongik Univ. Pay rent if owned.'],
    ['弘大ストリート祭', '弘大入口へ移動。所有者がいれば使用料を支払う'],
    ['弘大街区庆典', '前往弘大入口站。若已有运营商则支付使用费'],
    ['弘大街區慶典', '前往弘大入口站。若已有營運商則支付使用費']
  ),
  'news-3': card(
    ['Saetgang Eco-Park Opening', 'Go to Saetgang. Pay rent if owned.'],
    ['セッカン生態公園開園', 'セッカンへ移動。所有者がいれば使用料を支払う'],
    ['赛江生态公园开园', '前往赛江站。若已有运营商则支付使用费'],
    ['賽江生態公園開園', '前往賽江站。若已有營運商則支付使用費']
  ),
  'news-4': card(
    ['Transfer Rush', 'Advance to nearest Transfer Hub. Pay 2× rent if owned.'],
    ['乗換ラッシュ', '最寄りの乗換ハブへ移動。所有者がいれば使用料2倍'],
    ['换乘高峰', '前往最近的换乘枢纽。若已有运营商则支付2倍使用费'],
    ['轉乘高峰', '前往最近的轉乘樞紐。若已有營運商則支付2倍使用費']
  ),
  'news-5': card(
    ['Transfer Rush', 'Advance to nearest Transfer Hub. Pay 2× rent if owned.'],
    ['乗換ラッシュ', '最寄りの乗換ハブへ移動。所有者がいれば使用料2倍'],
    ['换乘高峰', '前往最近的换乘枢纽。若已有运营商则支付2倍使用费'],
    ['轉乘高峰', '前往最近的轉乘樞紐。若已有營運商則支付2倍使用費']
  ),
  'news-6': card(
    ['Mega Concert', 'Advance to nearest Landmark. Pay 10× dice sum if owned.'],
    ['大型コンサート', '最寄りの名所へ移動。所有者がいればサイコロ合計×10億'],
    ['大型演唱会', '前往最近的地标站。若已有运营商则支付骰子点数×10亿'],
    ['大型演唱會', '前往最近的地標站。若已有營運商則支付骰子點數×10億']
  ),
  'news-7': card(
    ['Station Ad Deal', 'Collect 50B.'],
    ['駅構内広告契約', '50億を受け取る'],
    ['站内广告合同', '获得50亿'],
    ['站內廣告合約', '獲得50億']
  ),
  'news-8': card(
    ['Safety Excellence', 'Service Resume Pass. Keep to exit suspension.'],
    ['安全認証優秀', '運行再開券。運行停止時に使用できる'],
    ['安全认证优秀', '复运通行证。可在停运时使用'],
    ['安全認證優秀', '復運通行證。可在停運時使用']
  ),
  'news-9': card(
    ['Signal Glitch', 'Move back 3 stops along your trail.'],
    ['信号障害', '通った道を3駅戻る'],
    ['信号故障', '沿原路后退3站'],
    ['號誌故障', '沿原路後退3站']
  ),
  'news-10': card(
    ['Rail Crack Found', 'Service suspended immediately.'],
    ['線路亀裂発見', '運行停止'],
    ['发现轨道裂纹', '立即停运'],
    ['發現軌道裂紋', '立即停運']
  ),
  'news-11': card(
    ['Aging Equipment Overhaul', 'Pay 25B per facility level, 100B per complex.'],
    ['老朽設備交換', '施設1段階ごとに25億、複合駅舎ごとに100億支払う'],
    ['老旧设备更换', '每级设施支付25亿，每座综合站支付100亿'],
    ['老舊設備更換', '每級設施支付25億，每座綜合站支付100億']
  ),
  'news-12': card(
    ['KTX Rail Link', 'Go to Seoul Station. Pay rent if owned.'],
    ['KTX連携輸送', 'ソウル駅へ移動。所有者がいれば使用料を支払う'],
    ['KTX联运接驳', '前往首尔站。若已有运营商则支付使用费'],
    ['KTX聯運接駁', '前往首爾站。若已有營運商則支付使用費']
  ),
  'news-13': card(
    ['Teheran-ro Rush Hour', 'Go to Seolleung. Pay rent if owned.'],
    ['テヘラン路通勤ラッシュ', '宣陵へ移動。所有者がいれば使用料を支払う'],
    ['德黑兰路早高峰', '前往宣陵站。若已有运营商则支付使用费'],
    ['德黑蘭路早高峰', '前往宣陵站。若已有營運商則支付使用費']
  ),
  'news-14': card(
    ['Transit Development Grant', 'Collect 150B.'],
    ['駅勢圏開発支援金', '150億を受け取る'],
    ['站区开发补贴', '获得150亿'],
    ['站區開發補貼', '獲得150億']
  ),
  'news-15': card(
    ['Line Council Chair', 'Pay 50B to each other operator.'],
    ['路線協議会議長選出', '他の運営会社へ各50億支払う'],
    ['当选线路协会主席', '向其他每位运营商支付50亿'],
    ['當選路線協會主席', '向其他每位營運商支付50億']
  ),
  'news-16': card(
    ['Speeding Fine', 'Pay 15B.'],
    ['速度超過摘発', '15億支払う'],
    ['超速运营罚款', '支付15亿'],
    ['超速營運罰款', '支付15億']
  ),
  'notice-1': card(
    ['Fare Hike Approved', 'Collect one extra fare settlement.'],
    ['運賃値上げ承認', '運賃精算をもう1回受け取る'],
    ['票价上调获批', '额外领取一次票价结算'],
    ['票價上調獲批', '額外領取一次票價結算']
  ),
  'notice-2': card(
    ['Settlement Refund', 'Collect 200B.'],
    ['運賃精算誤り還付', '200億を受け取る'],
    ['票价结算误差退还', '获得200亿'],
    ['票價結算誤差退還', '獲得200億']
  ),
  'notice-3': card(
    ['Precision Safety Check', 'Pay 50B.'],
    ['精密安全診断', '50億支払う'],
    ['精密安全检测', '支付50亿'],
    ['精密安全檢測', '支付50億']
  ),
  'notice-4': card(
    ['Equity Stake Sale', 'Collect 50B.'],
    ['保有持分売却', '50億を受け取る'],
    ['出售持有股份', '获得50亿'],
    ['出售持有股份', '獲得50億']
  ),
  'notice-5': card(
    ['Zero-Accident Award', 'Service Resume Pass. Keep to exit suspension.'],
    ['無事故運行表彰', '運行再開券。運行停止時に使用できる'],
    ['无事故运营表彰', '复运通行证。可在停运时使用'],
    ['無事故營運表彰', '復運通行證。可在停運時使用']
  ),
  'notice-6': card(
    ['Special Safety Audit', 'Service suspended immediately.'],
    ['特別安全監査', '運行停止'],
    ['特别安全审计', '立即停运'],
    ['特別安全審計', '立即停運']
  ),
  'notice-7': card(
    ['Holiday Fare Reserve', 'Collect 100B.'],
    ['名節特別運賃積立金', '100億を受け取る'],
    ['节日特别票价储备金', '获得100亿'],
    ['節日特別票價儲備金', '獲得100億']
  ),
  'notice-8': card(
    ['Tax Refund', 'Collect 20B.'],
    ['税金還付', '20億を受け取る'],
    ['税务退还', '获得20亿'],
    ['稅務退還', '獲得20億']
  ),
  'notice-9': card(
    ['Founding Anniversary', 'Collect 10B from each other operator.'],
    ['創立記念日', '他の運営会社から各10億受け取る'],
    ['成立纪念日', '向其他每位运营商收取10亿'],
    ['成立紀念日', '向其他每位營運商收取10億']
  ),
  'notice-10': card(
    ['Fire Insurance Maturity', 'Collect 100B.'],
    ['火災保険満期', '100億を受け取る'],
    ['火灾保险到期', '获得100亿'],
    ['火災保險到期', '獲得100億']
  ),
  'notice-11': card(
    ['Platform Screen Doors', 'Pay 100B.'],
    ['ホームドア設置義務', '100億支払う'],
    ['站台屏蔽门安装义务', '支付100亿'],
    ['月台安全門安裝義務', '支付100億']
  ),
  'notice-12': card(
    ['Driver Training', 'Pay 50B.'],
    ['運転士養成教育', '50億支払う'],
    ['列车司机培训', '支付50亿'],
    ['列車司機培訓', '支付50億']
  ),
  'notice-13': card(
    ['Advisory Fee', 'Collect 25B.'],
    ['運営諮問料', '25億を受け取る'],
    ['运营咨询费', '获得25亿'],
    ['營運諮詢費', '獲得25億']
  ),
  'notice-14': card(
    ['Elevator Repair Order', 'Pay 40B per facility level, 115B per complex.'],
    ['エレベーター補修命令', '施設1段階ごとに40億、複合駅舎ごとに115億支払う'],
    ['电梯维修令', '每级设施支付40亿，每座综合站支付115亿'],
    ['電梯維修令', '每級設施支付40億，每座綜合站支付115億']
  ),
  'notice-15': card(
    ['Service Award 2nd Place', 'Collect 10B.'],
    ['親切駅評価2位', '10億を受け取る'],
    ['服务模范站第二名', '获得10亿'],
    ['服務模範站第二名', '獲得10億']
  ),
  'notice-16': card(
    ['Public Fund Return', 'Collect 100B.'],
    ['公共基金出資金返還', '100億を受け取る'],
    ['公共基金出资返还', '获得100亿'],
    ['公共基金出資返還', '獲得100億']
  ),
};
