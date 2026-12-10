import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  BEIJING_CARD_I18N,
  BEIJING_LINE_I18N,
  BEIJING_MAP_I18N,
  BEIJING_OPERATOR_NAMES,
  BEIJING_BGM_ACT_STYLES,
  BEIJING_STATION_I18N,
  BEIJING_ZONE_I18N,
} from './beijingI18n';

/**
 * Real-world latitude/longitude coordinates for 48 playable transfer stations
 * across Beijing's Double Loop (Line 10 Outer Loop + Line 2 Inner Loop)
 * and 11 radial/cross lines (1, 4, 5, 6, 7, 8, 9, 13W, 13E, 14, 19).
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Line 10 Outer Loop (21 playable cells, clockwise from NW)
  bagou: { name: '바거우', fullName: '바거우', lat: 39.9742, lng: 116.2943 },
  haidianhuangzhuang: { name: '하이뎬황좡', fullName: '하이뎬황좡', lat: 39.9760, lng: 116.3176 },
  zhichunlu: { name: '즈춘루', fullName: '즈춘루', lat: 39.9765, lng: 116.3399 },
  mudanyuan: { name: '무단위안', fullName: '무단위안', lat: 39.9763, lng: 116.3698 },
  beitucheng: { name: '베이투청', fullName: '베이투청', lat: 39.9767, lng: 116.3941 },
  huixinxijienankou: { name: '후이신시제난커우', fullName: '후이신시제난커우', lat: 39.9770, lng: 116.4175 },
  shaoyaoju: { name: '사오야오쥐', fullName: '사오야오쥐', lat: 39.9779, lng: 116.4360 },
  sanyuanqiao: { name: '싼위안차오', fullName: '싼위안차오', lat: 39.9613, lng: 116.4568 },
  hujialou: { name: '후자러우', fullName: '후자러우', lat: 39.9234, lng: 116.4616 },
  guomao: { name: '궈마오', fullName: '궈마오', lat: 39.9091, lng: 116.4618 },
  shuangjing: { name: '솽징', fullName: '솽징', lat: 39.8935, lng: 116.4616 },
  shilihe: { name: '스리허', fullName: '스리허', lat: 39.8659, lng: 116.4581 },
  songjiazhuang: { name: '쑹자좡', fullName: '쑹자좡', lat: 39.8458, lng: 116.4284 },
  dahongmen: { name: '다훙먼', fullName: '다훙먼', lat: 39.8454, lng: 116.3989 },
  jiaomenxi: { name: '자오먼시', fullName: '자오먼시', lat: 39.8458, lng: 116.3712 },
  caoqiao: { name: '차오차오', fullName: '차오차오', lat: 39.8459, lng: 116.3512 },
  fengtaizhan: { name: '펑타이잔', fullName: '펑타이잔', lat: 39.8501, lng: 116.3052 },
  xiju: { name: '시쥐', fullName: '시쥐', lat: 39.8664, lng: 116.3037 },
  liuliqiao: { name: '류리차오', fullName: '류리차오', lat: 39.8803, lng: 116.3027 },
  gongzhufen: { name: '궁주펀', fullName: '궁주펀', lat: 39.9075, lng: 116.3099 },
  cishousi: { name: '츠서우스', fullName: '츠서우스', lat: 39.9333, lng: 116.2954 },

  // Line 2 Inner Loop (12 playable cells, clockwise from NW)
  xizhimen: { name: '시즈먼', fullName: '시즈먼', lat: 39.9405, lng: 116.3554 },
  jishuitan: { name: '지수이탄', fullName: '지수이탄', lat: 39.9486, lng: 116.3731 },
  guloudajie: { name: '구러우다제', fullName: '구러우다제', lat: 39.9489, lng: 116.3938 },
  yonghegong: { name: '융허궁', fullName: '융허궁', lat: 39.9493, lng: 116.4170 },
  dongzhimen: { name: '둥즈먼', fullName: '둥즈먼', lat: 39.9412, lng: 116.4336 },
  chaoyangmen: { name: '차오양먼', fullName: '차오양먼', lat: 39.9245, lng: 116.4346 },
  jianguomen: { name: '젠궈먼', fullName: '젠궈먼', lat: 39.9085, lng: 116.4358 },
  chongwenmen: { name: '충원먼', fullName: '충원먼', lat: 39.9011, lng: 116.4171 },
  qianmen: { name: '첸먼', fullName: '첸먼', lat: 39.9002, lng: 116.3979 },
  xuanwumen: { name: '쉬안우먼', fullName: '쉬안우먼', lat: 39.8998, lng: 116.3743 },
  fuxingmen: { name: '푸싱먼', fullName: '푸싱먼', lat: 39.9072, lng: 116.3569 },
  chegongzhuang: { name: '처궁좡', fullName: '처궁좡', lat: 39.9324, lng: 116.3543 },

  // Interior Imperial Core & Mid-Ring Transfer Cells (17 playable cells)
  xidan: { name: '시단', fullName: '시단', lat: 39.9073, lng: 116.3741 },
  wangfujing: { name: '왕푸징', fullName: '왕푸징', lat: 39.9081, lng: 116.4116 },
  dongdan: { name: '둥단', fullName: '둥단', lat: 39.9083, lng: 116.4185 },
  pinganli: { name: '핑안리', fullName: '핑안리', lat: 39.9339, lng: 116.3729 },
  nanluoguxiang: { name: '난뤄구샹', fullName: '난뤄구샹', lat: 39.9338, lng: 116.4031 },
  dongsi: { name: '둥쓰', fullName: '둥쓰', lat: 39.9244, lng: 116.4175 },
  caishikou: { name: '차이시커우', fullName: '차이시커우', lat: 39.8893, lng: 116.3744 },
  zhushikou: { name: '주시커우', fullName: '주시커우', lat: 39.8913, lng: 116.3982 },
  ciqikou: { name: '츠치커우', fullName: '츠치커우', lat: 39.8931, lng: 116.4188 },
  beijingnanzhan: { name: '베이징난잔', fullName: '베이징난잔', lat: 39.8651, lng: 116.3789 },
  yongdingmenwai: { name: '융딩먼와이', fullName: '융딩먼와이', lat: 39.8663, lng: 116.3994 },
  puhuangyu: { name: '푸황위', fullName: '푸황위', lat: 39.8656, lng: 116.4212 },
  jingfengmen: { name: '징펑먼', fullName: '징펑먼', lat: 39.8626, lng: 116.3554 },
  beijingxizhan: { name: '베이징시잔', fullName: '베이징시잔', lat: 39.8947, lng: 116.3213 },
  junshibowuguan: { name: '군사박물관', fullName: '군사박물관', lat: 39.9074, lng: 116.3215 },
  baishiqiaonan: { name: '바이시차오난', fullName: '바이시차오난', lat: 39.9330, lng: 116.3257 },
  guojiatushuguan: { name: '국가도서관', fullName: '국가도서관', lat: 39.9431, lng: 116.3252 },
};

const LINES_RAW: SubwayLineSpec[] = [
  {
    id: '10',
    name: '10호선(외순환)',
    color: '#0092BC',
    isLoop: true,
    stations: [
      'haidianhuangzhuang', 'zhichunli', 'zhichunlu', 'xitucheng', 'mudanyuan',
      'jiandemen', 'beitucheng', 'anzhenmen', 'huixinxijienankou', 'shaoyaoju',
      'taiyanggong', 'sanyuanqiao', 'liangmaqiao', 'nongyezhanlanguan', 'tuanjiehu',
      'hujialou', 'jintaixizhao', 'guomao', 'shuangjing', 'jinsong',
      'panjiayuan', 'shilihe', 'fenzhongsi', 'chengshousi', 'songjiazhuang',
      'shiliuzhuang', 'dahongmen', 'jiaomendong', 'jiaomenxi', 'caoqiao',
      'jijiamiao', 'shoujingmao', 'fengtaizhan', 'niwa', 'xiju',
      'liuliqiao', 'lianhuaqiao', 'gongzhufen', 'xidiaoyutai', 'cishousi',
      'chedaogou', 'changchunqiao', 'huoqiying', 'bagou', 'suzhoujie',
    ],
  },
  {
    id: '2',
    name: '2호선(내순환)',
    color: '#004B87',
    isLoop: true,
    stations: [
      'xizhimen', 'jishuitan', 'guloudajie', 'andingmen', 'yonghegong',
      'dongzhimen', 'dongsishitiao', 'chaoyangmen', 'jianguomen', 'beijingzhan',
      'chongwenmen', 'qianmen', 'hepingmen', 'xuanwumen', 'changchunjie',
      'fuxingmen', 'fuchengmen', 'chegongzhuang',
    ],
  },
  {
    id: '1',
    name: '1호선',
    color: '#A4343A',
    isLoop: false,
    stations: [
      'gongzhufen', 'junshibowuguan', 'muxidi', 'nanlishilu', 'fuxingmen',
      'xidan', 'tiananmenxi', 'tiananmendong', 'wangfujing', 'dongdan',
      'jianguomen', 'yonganli', 'guomao',
    ],
  },
  {
    id: '4',
    name: '4호선',
    color: '#008C95',
    isLoop: false,
    stations: [
      'haidianhuangzhuang', 'renmindaxue', 'weigongcun', 'guojiatushuguan', 'dongwuyuan',
      'xizhimen', 'xinjiekou', 'pinganli', 'xisi', 'lingjinghutong',
      'xidan', 'xuanwumen', 'caishikou', 'taoranting', 'beijingnanzhan',
      'majiapu', 'jiaomenxi',
    ],
  },
  {
    id: '5',
    name: '5호선',
    color: '#AA0061',
    isLoop: false,
    stations: [
      'huixinxijienankou', 'hepingxiqiao', 'hepinglibeijie', 'yonghegong', 'beixinqiao',
      'zhangzizhonglu', 'dongsi', 'dengshikou', 'dongdan', 'chongwenmen',
      'ciqikou', 'tiantandongmen', 'puhuangyu', 'liujiayao', 'songjiazhuang',
    ],
  },
  {
    id: '6',
    name: '6호선',
    color: '#B58500',
    isLoop: false,
    stations: [
      'cishousi', 'huayuanqiao', 'baishiqiaonan', 'chegongzhuangxi', 'chegongzhuang',
      'pinganli', 'beihaibei', 'nanluoguxiang', 'dongsi', 'chaoyangmen',
      'dongdaqiao', 'hujialou',
    ],
  },
  {
    id: '7',
    name: '7호선',
    color: '#FFC56E',
    isLoop: false,
    stations: [
      'beijingxizhan', 'wanzi', 'daguanying', 'guanganmennei', 'caishikou',
      'hufangqiao', 'zhushikou', 'qiaowan', 'ciqikou', 'guangqumennei',
      'guangqumenwai', 'shuangjing',
    ],
  },
  {
    id: '8',
    name: '8호선',
    color: '#009B77',
    isLoop: false,
    stations: [
      'beitucheng', 'anhuaqiao', 'andelibeijie', 'guloudajie', 'shichahai',
      'nanluoguxiang', 'zhongguomeishuguan', 'jinyuhutong', 'wangfujing', 'qianmen',
      'zhushikou', 'tianqiao', 'yongdingmenwai', 'muxiyuan', 'haihutun',
      'dahongmen',
    ],
  },
  {
    id: '9',
    name: '9호선',
    color: '#97D700',
    isLoop: false,
    stations: [
      'guojiatushuguan', 'baishiqiaonan', 'baiduizi', 'junshibowuguan', 'beijingxizhan',
      'liuliqiaodong', 'liuliqiao',
    ],
  },
  {
    id: '14',
    name: '14호선',
    color: '#CA9A8E',
    isLoop: false,
    stations: [
      'xiju', 'dongguantou', 'lizeshangwuqu', 'caihuaying', 'xitieying',
      'jingfengmen', 'beijingnanzhan', 'yongdingmenwai', 'jingtai', 'puhuangyu',
      'fangzhuang', 'shilihe',
    ],
  },
  {
    id: '19',
    name: '19호선(급행)',
    color: '#D3A3B7',
    isLoop: false,
    stations: [
      'mudanyuan', 'beitaipingzhuang', 'jishuitan', 'pinganli', 'taipingqiao',
      'niujie', 'jingfengmen', 'caoqiao',
    ],
  },
  {
    id: '13w',
    name: '13호선(서)',
    color: '#F4DA40',
    isLoop: false,
    stations: ['zhichunlu', 'dazhongsi', 'xizhimen'],
  },
  {
    id: '13e',
    name: '13호선(동)',
    color: '#F4DA40',
    isLoop: false,
    stations: ['shaoyaoju', 'guangximen', 'liufang', 'dongzhimen'],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '자오먼·다훙먼', color: '#8B5A2B', stations: ['dahongmen', 'jiaomenxi', 'caoqiao'] },
  { id: 'B', name: '시쥐·류리차오', color: '#5BA4CF', stations: ['fengtaizhan', 'xiju', 'liuliqiao', 'jingfengmen'] },
  { id: 'C', name: '쑹자좡·스리허', color: '#E06D94', stations: ['songjiazhuang', 'shilihe', 'puhuangyu'] },
  { id: 'D', name: '베이투청·후이신', color: '#F08C2E', stations: ['beitucheng', 'huixinxijienankou', 'shaoyaoju'] },
  { id: 'E', name: '중관춘·즈춘루', color: '#D94343', stations: ['bagou', 'haidianhuangzhuang', 'zhichunlu', 'mudanyuan'] },
  { id: 'F', name: '궁주펀·츠서우스', color: '#E8C53A', stations: ['cishousi', 'gongzhufen', 'junshibowuguan'] },
  { id: 'G', name: '국가도서관·처궁좡', color: '#3FA36C', stations: ['guojiatushuguan', 'baishiqiaonan', 'chegongzhuang'] },
  { id: 'H', name: '융딩먼·츠치커우', color: '#8E5AD1', stations: ['yongdingmenwai', 'ciqikou', 'zhushikou'] },
  { id: 'I', name: '차이시커우·쉬안우먼', color: '#2F8F9D', stations: ['caishikou', 'xuanwumen', 'chongwenmen'] },
  { id: 'J', name: '지수이탄·구러우', color: '#4A7BD0', stations: ['jishuitan', 'guloudajie', 'nanluoguxiang'] },
  { id: 'K', name: '핑안리·둥쓰', color: '#0EA5E9', stations: ['pinganli', 'dongsi', 'chaoyangmen'] },
  { id: 'L', name: '싼위안차오·둥즈먼', color: '#EC4899', stations: ['sanyuanqiao', 'dongzhimen', 'hujialou'] },
  { id: 'M', name: '푸싱먼·시단', color: '#3949AB', stations: ['fuxingmen', 'xidan', 'jianguomen'] },
  { id: 'N', name: '왕푸징·CBD', color: '#1E2A78', stations: ['shuangjing', 'dongdan', 'wangfujing'] },
];

const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  dahongmen: { kind: 'street', groupId: 'A', price: 60, rent: [1, 5, 20, 65, 110, 175], houseCost: 50 },
  jiaomenxi: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 35, 100, 180, 255], houseCost: 50 },
  caoqiao: { kind: 'street', groupId: 'A', price: 70, rent: [3, 15, 45, 135, 235, 325], houseCost: 50 },
  // Zone B (4-station zone)
  fengtaizhan: { kind: 'street', groupId: 'B', price: 80, rent: [3, 16, 45, 145, 230, 325], houseCost: 50 },
  xiju: { kind: 'street', groupId: 'B', price: 85, rent: [4, 18, 50, 160, 250, 350], houseCost: 50 },
  liuliqiao: { kind: 'street', groupId: 'B', price: 90, rent: [4, 20, 55, 175, 265, 370], houseCost: 50 },
  jingfengmen: { kind: 'street', groupId: 'B', price: 100, rent: [4, 20, 65, 190, 280, 385], houseCost: 50 },
  // Zone C
  songjiazhuang: { kind: 'street', groupId: 'C', price: 110, rent: [6, 30, 85, 255, 380, 520], houseCost: 50 },
  shilihe: { kind: 'street', groupId: 'C', price: 120, rent: [7, 35, 95, 280, 420, 550], houseCost: 50 },
  puhuangyu: { kind: 'street', groupId: 'C', price: 130, rent: [8, 40, 120, 360, 510, 630], houseCost: 50 },
  // Zone D
  beitucheng: { kind: 'street', groupId: 'D', price: 130, rent: [12, 60, 180, 540, 760, 920], houseCost: 100 },
  huixinxijienankou: { kind: 'street', groupId: 'D', price: 140, rent: [13, 65, 195, 585, 810, 975], houseCost: 100 },
  shaoyaoju: { kind: 'street', groupId: 'D', price: 140, rent: [13, 65, 195, 585, 810, 975], houseCost: 100 },
  // Zone E (4-station zone)
  bagou: { kind: 'street', groupId: 'E', price: 145, rent: [12, 60, 180, 540, 760, 940], houseCost: 100 },
  haidianhuangzhuang: { kind: 'street', groupId: 'E', price: 150, rent: [13, 65, 190, 565, 785, 970], houseCost: 100 },
  zhichunlu: { kind: 'street', groupId: 'E', price: 160, rent: [14, 70, 215, 600, 840, 1080], houseCost: 100 },
  mudanyuan: { kind: 'street', groupId: 'E', price: 170, rent: [16, 80, 230, 635, 875, 1115], houseCost: 100 },
  // Zone F
  cishousi: { kind: 'street', groupId: 'F', price: 180, rent: [18, 90, 260, 715, 975, 1235], houseCost: 100 },
  gongzhufen: { kind: 'street', groupId: 'F', price: 180, rent: [18, 90, 260, 715, 975, 1235], houseCost: 100 },
  junshibowuguan: { kind: 'street', groupId: 'F', price: 190, rent: [20, 100, 265, 735, 995, 1255], houseCost: 100 },
  // Zone G
  guojiatushuguan: { kind: 'street', groupId: 'G', price: 200, rent: [24, 120, 330, 900, 1200, 1500], houseCost: 150 },
  baishiqiaonan: { kind: 'street', groupId: 'G', price: 210, rent: [26, 130, 355, 960, 1280, 1600], houseCost: 150 },
  chegongzhuang: { kind: 'street', groupId: 'G', price: 220, rent: [28, 140, 380, 1040, 1350, 1650], houseCost: 150 },
  // Zone H
  yongdingmenwai: { kind: 'street', groupId: 'H', price: 220, rent: [26, 130, 360, 980, 1300, 1610], houseCost: 150 },
  ciqikou: { kind: 'street', groupId: 'H', price: 230, rent: [28, 140, 390, 1060, 1370, 1660], houseCost: 150 },
  zhushikou: { kind: 'street', groupId: 'H', price: 240, rent: [30, 150, 420, 1130, 1420, 1700], houseCost: 150 },
  // Zone I
  caishikou: { kind: 'street', groupId: 'I', price: 250, rent: [34, 170, 495, 1230, 1510, 1790], houseCost: 150 },
  xuanwumen: { kind: 'street', groupId: 'I', price: 260, rent: [35, 175, 530, 1280, 1560, 1840], houseCost: 150 },
  chongwenmen: { kind: 'street', groupId: 'I', price: 260, rent: [35, 175, 535, 1295, 1575, 1855], houseCost: 150 },
  // Zone J
  jishuitan: { kind: 'street', groupId: 'J', price: 280, rent: [38, 190, 560, 1350, 1650, 1950], houseCost: 200 },
  guloudajie: { kind: 'street', groupId: 'J', price: 290, rent: [40, 200, 590, 1400, 1700, 2000], houseCost: 200 },
  nanluoguxiang: { kind: 'street', groupId: 'J', price: 300, rent: [42, 210, 625, 1440, 1760, 2040], houseCost: 200 },
  // Zone K
  pinganli: { kind: 'street', groupId: 'K', price: 300, rent: [42, 210, 625, 1440, 1760, 2040], houseCost: 200 },
  dongsi: { kind: 'street', groupId: 'K', price: 310, rent: [44, 225, 670, 1510, 1830, 2140], houseCost: 200 },
  chaoyangmen: { kind: 'street', groupId: 'K', price: 320, rent: [46, 240, 710, 1580, 1900, 2220], houseCost: 200 },
  // Zone L
  sanyuanqiao: { kind: 'street', groupId: 'L', price: 310, rent: [43, 230, 690, 1545, 1865, 2175], houseCost: 200 },
  dongzhimen: { kind: 'street', groupId: 'L', price: 320, rent: [46, 240, 715, 1600, 1920, 2240], houseCost: 200 },
  hujialou: { kind: 'street', groupId: 'L', price: 330, rent: [48, 250, 735, 1640, 1960, 2280], houseCost: 200 },
  // Zone M
  fuxingmen: { kind: 'street', groupId: 'M', price: 330, rent: [50, 260, 760, 1690, 2010, 2320], houseCost: 200 },
  xidan: { kind: 'street', groupId: 'M', price: 350, rent: [56, 275, 810, 1800, 2150, 2500], houseCost: 200 },
  jianguomen: { kind: 'street', groupId: 'M', price: 360, rent: [60, 285, 840, 1880, 2250, 2620], houseCost: 200 },
  // Zone N
  shuangjing: { kind: 'street', groupId: 'N', price: 350, rent: [56, 275, 800, 1780, 2120, 2460], houseCost: 200 },
  dongdan: { kind: 'street', groupId: 'N', price: 370, rent: [66, 295, 865, 1960, 2345, 2735], houseCost: 200 },
  wangfujing: { kind: 'street', groupId: 'N', price: 400, rent: [80, 320, 960, 2240, 2720, 3200], houseCost: 200 },

  // 4 Major Transfer Hubs
  guomao: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  xizhimen: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  beijingxizhan: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  beijingnanzhan: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },

  // 2 Landmarks
  qianmen: { kind: 'landmark', price: 150, rent: [4, 10] },
  yonghegong: { kind: 'landmark', price: 150, rent: [4, 10] },
};

const CARDS: CardSpec[] = [
  { id: 'b-news-1', deck: 'news', title: '국경절 특별 수송', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'b-news-2', deck: 'news', title: '첸먼 등불 축제', text: '첸먼으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'qianmen' } },
  { id: 'b-news-3', deck: 'news', title: '융허궁 참배 인파', text: '융허궁으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'yonghegong' } },
  { id: 'b-news-4', deck: 'news', title: '이중 순환선 출근 대란', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'b-news-5', deck: 'news', title: '이중 순환선 퇴근 대란', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'b-news-6', deck: 'news', title: '베이징 중축선 관광 특구', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10억', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'b-news-7', deck: 'news', title: '역사 디지털 광고 계약', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'b-news-8', deck: 'news', title: '정시 운행 모범상', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'b-news-9', deck: 'news', title: '신호 조정 임시 회차', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'b-news-10', deck: 'news', title: '긴급 선로 점검', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'b-news-11', deck: 'news', title: '동절기 방한 설비 보강', text: '시설 1단계마다 25억, 복합역사마다 100억을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'b-news-12', deck: 'news', title: '궈마오 CBD 국제 포럼', text: '궈마오로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'guomao' } },
  { id: 'b-news-13', deck: 'news', title: '왕푸징 쇼핑 특구 호황', text: '왕푸징으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'wangfujing' } },
  { id: 'b-news-14', deck: 'news', title: 'TOD 역세권 개발 보조금', text: '150억을 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'b-news-15', deck: 'news', title: '수도 궤도교통협의회 의장 선출', text: '다른 운영사에 50억씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'b-news-16', deck: 'news', title: '과속 운행 과태료', text: '15억을 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'b-notice-1', deck: 'notice', title: '운임 체계 개편 승인', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'b-notice-2', deck: 'notice', title: '이카퉁 정산 환급', text: '200억을 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'b-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'b-notice-4', deck: 'notice', title: '역사 상업 지분 매각', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'b-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'b-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'b-notice-7', deck: 'notice', title: '관광 패스 수익 배분', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'b-notice-8', deck: 'notice', title: '친환경 교통 세금 환급', text: '20억을 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'b-notice-9', deck: 'notice', title: '순환선 개통 기념일', text: '다른 운영사들에게서 10억씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'b-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'b-notice-11', deck: 'notice', title: '스크린도어 전면 교체', text: '100억을 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'b-notice-12', deck: 'notice', title: '관제사 양성 교육', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'b-notice-13', deck: 'notice', title: '고속철 연계 자문료', text: '25억을 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'b-notice-14', deck: 'notice', title: '배리어프리 개보수 명령', text: '시설 1단계마다 40억, 복합역사마다 115억을 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'b-notice-15', deck: 'notice', title: '친절 역 평가 2위', text: '10억을 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'b-notice-16', deck: 'notice', title: '궤도교통 기금 반환', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = 39.910;
const CENTER_LNG = 116.385;
const SCALE_X = 200;
const SCALE_Z = 240;

function projectGeo(lat: number, lng: number): [number, number] {
  return [(lng - CENTER_LNG) * SCALE_X, -(lat - CENTER_LAT) * SCALE_Z];
}

function relaxCellPositions(
  positions: Record<string, [number, number]>,
  minDist = 2.75,
  iterations = 110
): void {
  const keys = Object.keys(positions);
  const orig: Record<string, [number, number]> = {};
  for (const k of keys) orig[k] = [...positions[k]];

  for (let iter = 0; iter < iterations; iter++) {
    for (let i = 0; i < keys.length; i++) {
      for (let j = i + 1; j < keys.length; j++) {
        const a = positions[keys[i]];
        const b = positions[keys[j]];
        const dx = b[0] - a[0];
        const dz = b[1] - a[1];
        const dist = Math.hypot(dx, dz) || 0.001;
        if (dist < minDist) {
          const push = (minDist - dist) * 0.48;
          const nx = dx / dist;
          const nz = dz / dist;
          a[0] -= nx * push;
          a[1] -= nz * push;
          b[0] += nx * push;
          b[1] += nz * push;
        }
      }
    }
    if (iter < iterations - 25) {
      for (const k of keys) {
        positions[k][0] += (orig[k][0] - positions[k][0]) * 0.025;
        positions[k][1] += (orig[k][1] - positions[k][1]) * 0.025;
      }
    }
  }
}

/** Tonghui River (通惠河) — historic Grand Canal branch flowing east from south of Jianguomen & Guomao */
const TONGHUI_RIVER_GEO: [number, number][] = [
  [39.9015, 116.439],
  [39.9012, 116.453],
  [39.9010, 116.467],
  [39.9020, 116.485],
  [39.9035, 116.505],
];
const TONGHUI_WORLD: [number, number][] = TONGHUI_RIVER_GEO.map(([lat, lng]) => projectGeo(lat, lng));
const TONGHUI_WIDTH = 0.95;

/** Beihai & Zhongnanhai Imperial Lake (北海·中南海) sitting peacefully inside Line 2 between Ping'anli & Tiananmen */
const BEIHAI_LAKE_GEO: [number, number][] = [
  [39.930, 116.384],
  [39.930, 116.391],
  [39.921, 116.391],
  [39.915, 116.389],
  [39.915, 116.383],
  [39.922, 116.382],
];
const BEIHAI_LAKE_POLYGON: [number, number][] = BEIHAI_LAKE_GEO.map(([lat, lng]) => projectGeo(lat, lng));

function pointToSegmentDist(
  px: number,
  pz: number,
  ax: number,
  az: number,
  bx: number,
  bz: number
): { dist: number; cx: number; cz: number } {
  const dx = bx - ax;
  const dz = bz - az;
  const lenSq = dx * dx + dz * dz || 1e-6;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
  const cx = ax + t * dx;
  const cz = az + t * dz;
  return { dist: Math.hypot(px - cx, pz - cz), cx, cz };
}

function pushOffRiver(x: number, z: number, minClearance: number): [number, number] {
  let px = x;
  let pz = z;
  for (let pass = 0; pass < 4; pass++) {
    let bestDist = Infinity;
    let bestCx = px;
    let bestCz = pz;
    for (let i = 0; i < TONGHUI_WORLD.length - 1; i++) {
      const [ax, az] = TONGHUI_WORLD[i];
      const [bx, bz] = TONGHUI_WORLD[i + 1];
      const res = pointToSegmentDist(px, pz, ax, az, bx, bz);
      if (res.dist < bestDist) {
        bestDist = res.dist;
        bestCx = res.cx;
        bestCz = res.cz;
      }
    }
    if (bestDist < minClearance) {
      const vx = px - bestCx;
      const vz = pz - bestCz;
      const len = Math.hypot(vx, vz);
      const nx = len > 1e-4 ? vx / len : 0;
      const nz = len > 1e-4 ? vz / len : -1;
      const push = minClearance - bestDist + 0.15;
      px += nx * push;
      pz += nz * push;
    } else {
      break;
    }
  }
  return [px, pz];
}

/**
 * Gameplay readability allowance (world units, applied last to the final x/z).
 *
 * Line 19 runs straight from 平安里 to 牛街 through the Line 1 / 2 / 7 knot west of 西单,
 * and the omitted stops (dots) are interpolated straight between kept cells, so some of them
 * land on another line's track or on top of each other. These small offsets — at most 1.0
 * for dots and 0.5 for cells — separate the nodes and foreign tracks while keeping each
 * station on the correct side of its real neighbours. They only change rendering; topology
 * and gameplay are untouched.
 *
 * Offsets were solved against the positions produced above (projection → relaxation →
 * river push → interpolation). Re-solve them if CELL_GEO, LINES_RAW or the relaxation
 * parameters change (solved with a 0.2 safety margin on the test thresholds);
 * `tests/core.test.ts` checks every Beijing node stays clear.
 */
export const BEIJING_READABILITY_NUDGES: Record<string, [number, number]> = {
  // 太平桥 (Line 19) sat on the Line 1 track between 复兴门 and 西单; moving it north-west
  // also bends Line 19 off 长椿街 (Line 2), which sat right on that track
  taipingqiao: [-0.65, -0.2],
  // 广安门内 (Line 7) sat on the Line 19 track and stacked with 牛街
  guanganmennei: [-0.45, -0.4],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(BEIJING_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) throw new Error(`Beijing readability nudge for unknown station: ${id}`);
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildBeijingStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    const [rx, rz] = pushOffRiver(cellCoords[id][0], cellCoords[id][1], TONGHUI_WIDTH * 0.72);
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: BEIJING_STATION_I18N[id],
      lat: info.lat,
      lng: info.lng,
      x: Number(rx.toFixed(3)),
      z: Number(rz.toFixed(3)),
      isCell: true,
      deed: DEEDS[id],
    };
  }

  for (const line of LINES_RAW) {
    const seq = line.stations;
    const len = seq.length;
    const keptIndices: number[] = [];
    for (let i = 0; i < len; i++) {
      if (CELL_GEO[seq[i]]) keptIndices.push(i);
    }

    const segmentCount = line.isLoop ? keptIndices.length : keptIndices.length - 1;
    for (let s = 0; s < segmentCount; s++) {
      const i0 = keptIndices[s];
      const i1 = keptIndices[(s + 1) % keptIndices.length];
      const st0 = stations[seq[i0]];
      const st1 = stations[seq[i1]];
      const stepSpan = i1 > i0 ? i1 - i0 : len - i0 + i1;
      for (let k = 1; k < stepSpan; k++) {
        const idx = (i0 + k) % len;
        const stId = seq[idx];
        if (!stations[stId]) {
          const t = k / stepSpan;
          const rawX = st0.x + (st1.x - st0.x) * t;
          const rawZ = st0.z + (st1.z - st0.z) * t;
          const [cx, cz] = pushOffRiver(rawX, rawZ, TONGHUI_WIDTH * 0.68);
          const dotI18n = BEIJING_STATION_I18N[stId];
          const koName = dotI18n?.ko?.name ?? stId;
          stations[stId] = {
            id: stId,
            name: koName,
            fullName: koName,
            i18n: dotI18n,
            lat: st0.lat + (st1.lat - st0.lat) * t,
            lng: st0.lng + (st1.lng - st0.lng) * t,
            x: Number(cx.toFixed(3)),
            z: Number(cz.toFixed(3)),
            isCell: false,
          };
        }
      }
    }
  }

  applyReadabilityNudges(stations);
  return stations;
}

export const BEIJING_MAP: CityMapSpec = {
  id: 'beijing',
  name: '베이징',
  subtitle: '10호선·2호선 이중 순환선 + 11개 간선 · 50개 환승역',
  currencyUnit: '억',
  currency: { code: 'CNY', symbol: '¥', unitValue: 1_000_000 },
  nativeLocale: 'zh-CN',
  i18n: BEIJING_MAP_I18N,
  operatorNames: BEIJING_OPERATOR_NAMES,
  geoCenter: { lat: 39.9042, lng: 116.4074 },
  bgm: {
    theme: 'beijing',
    // Three-act score (P-009): in-game acts follow the music style in the audio settings
    acts: { A: 'beijingA', B: 'beijingB', C: 'beijingC' },
    actStyles: BEIJING_BGM_ACT_STYLES,
  },
  loopLineId: '10',
  lines: LINES_RAW.map((l) => ({ ...l, i18n: BEIJING_LINE_I18N[l.id] })),
  stations: buildBeijingStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: BEIJING_ZONE_I18N[z.id] })),
  hqCandidates: [
    'mudanyuan',
    'huixinxijienankou',
    'sanyuanqiao',
    'shuangjing',
    'songjiazhuang',
    'gongzhufen',
  ],
  waterways: [
    {
      id: 'tonghui-river',
      name: '퉁후이허',
      i18n: {
        en: 'Tonghui River',
        ja: '通恵河',
        'zh-CN': '通惠河',
        'zh-TW': '通惠河',
        ru: 'Река Тунхуэйхэ',
        de: 'Tonghui-Fluss',
        hi: 'तोंगहुइ नदी',
        es: 'Río Tonghui',
        th: 'แม่น้ำทงฮุ่ย',
        fr: 'Rivière Tonghui',
        ar: 'نهر تونغهوي',
        pt: 'Rio Tonghui',
        it: 'Fiume Tonghui',
      },
      points: TONGHUI_WORLD,
      width: TONGHUI_WIDTH,
    },
  ],
  waterBodies: [
    {
      id: 'beihai-lake',
      name: '베이하이·중난하이',
      i18n: {
        en: 'Beihai & Zhongnanhai',
        ja: '北海・中南海',
        'zh-CN': '北海·中南海',
        'zh-TW': '北海·中南海',
        ru: 'Бэйхай и Чжуннаньхай',
        de: 'Beihai und Zhongnanhai',
        hi: 'बेइहाई और झोंगनानहाई',
        es: 'Beihai y Zhongnanhai',
        th: 'เป่ยไห่และจงหนานไห่',
        fr: 'Beihai et Zhongnanhai',
        ar: 'بيهاي وتشونغنانهاي',
        pt: 'Beihai e Zhongnanhai',
        it: 'Beihai e Zhongnanhai',
      },
      polygon: BEIHAI_LAKE_POLYGON,
    },
  ],
  cards: CARDS.map((c) => ({ ...c, i18n: BEIJING_CARD_I18N[c.id] })),
};
