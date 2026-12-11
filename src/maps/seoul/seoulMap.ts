import { CardSpec, CityMapSpec, DeedSpec, StationSpec, SubwayLineSpec, ZoneSpec } from '../../core/types';
import {
  SEOUL_CARD_I18N,
  SEOUL_LINE_I18N,
  SEOUL_MAP_I18N,
  SEOUL_OPERATOR_NAMES,
  SEOUL_BGM_ACT_STYLES,
  SEOUL_STATION_I18N,
  SEOUL_ZONE_I18N,
} from './seoulI18n';

/**
 * Real-world latitude/longitude coordinates for the 46 playable transfer stations
 * in Seoul Line 2 loop + interior lines
 * (1, 3, 4, 5, 6, 7, 9, Suin-Bundang, Gyeongui-Jungang, Sillim, Shinbundang, AREX).
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Line 2 Loop (22 transfer/kept stations)
  시청: { name: '시청', fullName: '시청', lat: 37.5657, lng: 126.9769 },
  을3: { name: '을지로3가', fullName: '을지로3가', lat: 37.5663, lng: 126.9910 },
  을4: { name: '을지로4가', fullName: '을지로4가', lat: 37.5669, lng: 126.9981 },
  동역사: { name: '동대문역사문화공원', fullName: '동대문역사문화공원', lat: 37.5651, lng: 127.0079 },
  신당: { name: '신당', fullName: '신당', lat: 37.5659, lng: 127.0178 },
  왕십리: { name: '왕십리', fullName: '왕십리', lat: 37.5615, lng: 127.0377 },
  성수: { name: '성수', fullName: '성수', lat: 37.5446, lng: 127.0560 },
  건대: { name: '건대입구', fullName: '건대입구', lat: 37.5404, lng: 127.0692 },
  잠실: { name: '잠실', fullName: '잠실', lat: 37.5133, lng: 127.1001 },
  종운장: { name: '종합운동장', fullName: '종합운동장', lat: 37.5109, lng: 127.0736 },
  선릉: { name: '선릉', fullName: '선릉', lat: 37.5045, lng: 127.0489 },
  강남: { name: '강남', fullName: '강남', lat: 37.4979, lng: 127.0276 },
  교대: { name: '교대', fullName: '교대', lat: 37.4934, lng: 127.0141 },
  사당: { name: '사당', fullName: '사당', lat: 37.4765, lng: 126.9816 },
  신림: { name: '신림', fullName: '신림', lat: 37.4842, lng: 126.9297 },
  대림: { name: '대림', fullName: '대림', lat: 37.4933, lng: 126.8958 },
  신도림: { name: '신도림', fullName: '신도림', lat: 37.5088, lng: 126.8913 },
  영구청: { name: '영등포구청', fullName: '영등포구청', lat: 37.5250, lng: 126.8966 },
  당산: { name: '당산', fullName: '당산', lat: 37.5344, lng: 126.9022 },
  합정: { name: '합정', fullName: '합정', lat: 37.5495, lng: 126.9138 },
  홍대: { name: '홍대입구', fullName: '홍대입구', lat: 37.5572, lng: 126.9238 },
  충정로: { name: '충정로', fullName: '충정로', lat: 37.5600, lng: 126.9637 },

  // Interior transfer stations (24 kept stations)
  서울역: { name: '서울역', fullName: '서울역', lat: 37.5547, lng: 126.9707 },
  충무로: { name: '충무로', fullName: '충무로', lat: 37.5612, lng: 126.9943 },
  약수: { name: '약수', fullName: '약수', lat: 37.5543, lng: 127.0106 },
  청구: { name: '청구', fullName: '청구', lat: 37.5602, lng: 127.0138 },
  옥수: { name: '옥수', fullName: '옥수', lat: 37.5407, lng: 127.0185 },
  공덕: { name: '공덕', fullName: '공덕', lat: 37.5440, lng: 126.9516 },
  효창: { name: '효창공원앞', fullName: '효창공원앞', lat: 37.5393, lng: 126.9613 },
  용산: { name: '용산', fullName: '용산', lat: 37.5298, lng: 126.9648 },
  삼각지: { name: '삼각지', fullName: '삼각지', lat: 37.5347, lng: 126.9731 },
  이촌: { name: '이촌', fullName: '이촌', lat: 37.5223, lng: 126.9743 },
  여의도: { name: '여의도', fullName: '여의도', lat: 37.5216, lng: 126.9242 },
  샛강: { name: '샛강', fullName: '샛강', lat: 37.5126, lng: 126.9295 },
  신길: { name: '신길', fullName: '신길', lat: 37.5124, lng: 126.9165 },
  대방: { name: '대방', fullName: '대방', lat: 37.5066, lng: 126.9255 },
  노량진: { name: '노량진', fullName: '노량진', lat: 37.5096, lng: 126.9435 },
  동작: { name: '동작', fullName: '동작', lat: 37.5029, lng: 126.9793 },
  이수: { name: '이수', fullName: '총신대입구(이수)', lat: 37.4863, lng: 126.9819 },
  보라매: { name: '보라매', fullName: '보라매', lat: 37.4970, lng: 126.9203 },
  고터: { name: '고속터미널', fullName: '고속터미널', lat: 37.5049, lng: 127.0049 },
  신사: { name: '신사', fullName: '신사', lat: 37.5163, lng: 127.0201 },
  논현: { name: '논현', fullName: '논현', lat: 37.5111, lng: 127.0215 },
  신논현: { name: '신논현', fullName: '신논현', lat: 37.5045, lng: 127.0254 },
  강남구청: { name: '강남구청', fullName: '강남구청', lat: 37.5172, lng: 127.0413 },
  선정릉: { name: '선정릉', fullName: '선정릉', lat: 37.5103, lng: 127.0439 },
};

const LINES_RAW: SubwayLineSpec[] = [
  {
    id: '2',
    name: '2호선',
    color: '#00A84D',
    isLoop: true,
    stations: [
      '시청', '을입', '을3', '을4', '동역사', '신당', '상왕십리', '왕십리', '한양대', '뚝섬',
      '성수', '건대', '구의', '강변', '잠실나루', '잠실', '잠실새내', '종운장', '삼성', '선릉',
      '역삼', '강남', '교대', '서초', '방배', '사당', '낙성대', '설입', '봉천', '신림', '신대방',
      '구디', '대림', '신도림', '문래', '영구청', '당산', '합정', '홍대', '신촌', '이대', '아현', '충정로',
    ],
  },
  {
    id: '1',
    name: '1호선',
    color: '#0052A4',
    isLoop: false,
    stations: ['시청', '서울역', '남영', '용산', '노량진', '대방', '신길', '영등포', '신도림'],
  },
  {
    id: '3',
    name: '3호선',
    color: '#EF7C1C',
    isLoop: false,
    stations: ['을3', '충무로', '동대입구', '약수', '금호', '옥수', '압구정', '신사', '잠원', '고터', '교대'],
  },
  {
    id: '4',
    name: '4호선',
    color: '#00A5DE',
    isLoop: false,
    stations: ['동역사', '충무로', '명동', '회현', '서울역', '숙대입구', '삼각지', '신용산', '이촌', '동작', '이수', '사당'],
  },
  {
    id: '5w',
    name: '5호선(서)',
    color: '#996CAC',
    isLoop: false,
    stations: ['영구청', '영등포시장', '신길', '여의도', '여의나루', '마포', '공덕', '애오개', '충정로'],
  },
  {
    id: '5e',
    name: '5호선(동)',
    color: '#996CAC',
    isLoop: false,
    stations: ['동역사', '청구', '신금호', '행당', '왕십리'],
  },
  {
    id: '6',
    name: '6호선',
    color: '#CD7C2F',
    isLoop: false,
    stations: ['합정', '상수', '광흥창', '대흥', '공덕', '효창', '삼각지', '녹사평', '이태원', '한강진', '버티고개', '약수', '청구', '신당'],
  },
  {
    id: '7',
    name: '7호선',
    color: '#747F00',
    isLoop: false,
    stations: ['대림', '신풍', '보라매', '신대방삼거리', '장승배기', '상도', '숭실대입구', '남성', '이수', '내방', '고터', '반포', '논현', '학동', '강남구청', '청담', '자양', '건대'],
  },
  {
    id: '9',
    name: '9호선',
    color: '#BDB092',
    isLoop: false,
    stations: ['당산', '국회의사당', '여의도', '샛강', '노량진', '노들', '흑석', '동작', '구반포', '신반포', '고터', '사평', '신논현', '언주', '선정릉', '삼성중앙', '봉은사', '종운장'],
  },
  {
    id: 'SB',
    name: '수인분당선',
    color: '#F5A200',
    isLoop: false,
    stations: ['왕십리', '서울숲', '압구정로데오', '강남구청', '선정릉', '선릉'],
  },
  {
    id: 'KJ',
    name: '경의·중앙선',
    color: '#77C4A3',
    isLoop: false,
    stations: ['홍대', '서강대', '공덕', '효창', '용산', '이촌', '서빙고', '한남', '옥수', '응봉', '왕십리'],
  },
  {
    id: 'SL',
    name: '신림선',
    color: '#6789CA',
    isLoop: false,
    stations: ['신림', '당곡', '보라매병원', '보라매공원', '보라매', '서울지방병무청', '대방', '샛강'],
  },
  {
    id: 'DX',
    name: '신분당선',
    color: '#D4003B',
    isLoop: false,
    stations: ['강남', '신논현', '논현', '신사'],
  },
  {
    id: 'AR',
    name: '공항철도',
    color: '#0090D2',
    isLoop: false,
    stations: ['홍대', '공덕', '서울역'],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '관악', color: '#8B5A2B', stations: ['보라매', '신림', '사당'] },
  { id: 'B', name: '구로·영등포', color: '#5BA4CF', stations: ['신길', '대림', '영구청'] },
  { id: 'C', name: '동작', color: '#E06D94', stations: ['노량진', '동작', '이수'] },
  { id: 'D', name: '당산·샛강', color: '#F08C2E', stations: ['대방', '샛강', '당산'] },
  { id: 'E', name: '동대문', color: '#D94343', stations: ['신당', '동역사', '충무로'] },
  { id: 'F', name: '도심', color: '#E8C53A', stations: ['을4', '을3', '시청'] },
  { id: 'G', name: '약수·옥수', color: '#3FA36C', stations: ['청구', '약수', '옥수'] },
  { id: 'H', name: '신촌·마포', color: '#8E5AD1', stations: ['충정로', '합정', '홍대', '공덕'] },
  { id: 'I', name: '용산', color: '#2F8F9D', stations: ['효창', '용산', '삼각지', '이촌'] },
  { id: 'J', name: '성수·잠실', color: '#4A7BD0', stations: ['건대', '성수', '잠실'] },
  { id: 'K', name: '강남역', color: '#3949AB', stations: ['논현', '신논현', '교대', '강남'] },
  { id: 'L', name: '삼성·신사', color: '#1E2A78', stations: ['신사', '강남구청', '선정릉', '선릉'] },
];

const DEEDS: Record<string, DeedSpec> = {
  보라매: { kind: 'street', groupId: 'A', price: 60, rent: [1, 5, 20, 65, 110, 175], houseCost: 50 },
  신림: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 35, 100, 180, 255], houseCost: 50 },
  사당: { kind: 'street', groupId: 'A', price: 70, rent: [3, 15, 45, 135, 235, 325], houseCost: 50 },
  신길: { kind: 'street', groupId: 'B', price: 90, rent: [4, 20, 55, 175, 265, 370], houseCost: 50 },
  대림: { kind: 'street', groupId: 'B', price: 100, rent: [4, 20, 65, 190, 280, 385], houseCost: 50 },
  영구청: { kind: 'street', groupId: 'B', price: 100, rent: [4, 20, 65, 190, 280, 385], houseCost: 50 },
  노량진: { kind: 'street', groupId: 'C', price: 110, rent: [6, 30, 85, 255, 380, 520], houseCost: 50 },
  동작: { kind: 'street', groupId: 'C', price: 120, rent: [7, 35, 95, 280, 420, 550], houseCost: 50 },
  이수: { kind: 'street', groupId: 'C', price: 130, rent: [8, 40, 120, 360, 510, 630], houseCost: 50 },
  대방: { kind: 'street', groupId: 'D', price: 130, rent: [12, 60, 180, 540, 760, 920], houseCost: 100 },
  샛강: { kind: 'street', groupId: 'D', price: 140, rent: [13, 65, 195, 585, 810, 975], houseCost: 100 },
  당산: { kind: 'street', groupId: 'D', price: 140, rent: [13, 65, 195, 585, 810, 975], houseCost: 100 },
  신당: { kind: 'street', groupId: 'E', price: 150, rent: [13, 65, 190, 565, 785, 970], houseCost: 100 },
  동역사: { kind: 'street', groupId: 'E', price: 160, rent: [14, 70, 215, 600, 840, 1080], houseCost: 100 },
  충무로: { kind: 'street', groupId: 'E', price: 170, rent: [16, 80, 230, 635, 875, 1115], houseCost: 100 },
  을4: { kind: 'street', groupId: 'F', price: 180, rent: [18, 90, 260, 715, 975, 1235], houseCost: 100 },
  을3: { kind: 'street', groupId: 'F', price: 180, rent: [18, 90, 260, 715, 975, 1235], houseCost: 100 },
  시청: { kind: 'street', groupId: 'F', price: 190, rent: [20, 100, 265, 735, 995, 1255], houseCost: 100 },
  청구: { kind: 'street', groupId: 'G', price: 200, rent: [26, 130, 350, 950, 1270, 1590], houseCost: 150 },
  약수: { kind: 'street', groupId: 'G', price: 210, rent: [27, 135, 375, 1040, 1345, 1640], houseCost: 150 },
  옥수: { kind: 'street', groupId: 'G', price: 220, rent: [29, 145, 400, 1120, 1400, 1680], houseCost: 150 },
  충정로: { kind: 'street', groupId: 'H', price: 220, rent: [14, 70, 200, 560, 700, 840], houseCost: 150 },
  합정: { kind: 'street', groupId: 'H', price: 220, rent: [14, 70, 210, 570, 710, 850], houseCost: 150 },
  홍대: { kind: 'street', groupId: 'H', price: 240, rent: [16, 80, 230, 590, 730, 870], houseCost: 150 },
  공덕: { kind: 'street', groupId: 'H', price: 260, rent: [35, 175, 530, 1280, 1560, 1840], houseCost: 150 },
  효창: { kind: 'street', groupId: 'I', price: 250, rent: [34, 170, 495, 1230, 1510, 1790], houseCost: 150 },
  용산: { kind: 'street', groupId: 'I', price: 260, rent: [35, 175, 530, 1280, 1560, 1840], houseCost: 150 },
  삼각지: { kind: 'street', groupId: 'I', price: 260, rent: [35, 175, 530, 1280, 1560, 1840], houseCost: 150 },
  이촌: { kind: 'street', groupId: 'I', price: 260, rent: [35, 175, 535, 1295, 1575, 1855], houseCost: 150 },
  건대: { kind: 'street', groupId: 'J', price: 280, rent: [19, 95, 280, 670, 810, 950], houseCost: 200 },
  성수: { kind: 'street', groupId: 'J', price: 290, rent: [20, 100, 295, 690, 840, 980], houseCost: 200 },
  잠실: { kind: 'street', groupId: 'J', price: 300, rent: [21, 105, 310, 715, 875, 1015], houseCost: 200 },
  논현: { kind: 'street', groupId: 'K', price: 300, rent: [42, 210, 625, 1440, 1760, 2040], houseCost: 200 },
  신논현: { kind: 'street', groupId: 'K', price: 300, rent: [42, 210, 630, 1455, 1775, 2055], houseCost: 200 },
  교대: { kind: 'street', groupId: 'K', price: 310, rent: [43, 230, 690, 1545, 1865, 2175], houseCost: 200 },
  강남: { kind: 'street', groupId: 'K', price: 330, rent: [48, 250, 735, 1640, 1960, 2280], houseCost: 200 },
  신사: { kind: 'street', groupId: 'L', price: 330, rent: [50, 260, 760, 1690, 2010, 2320], houseCost: 200 },
  강남구청: { kind: 'street', groupId: 'L', price: 340, rent: [54, 270, 785, 1735, 2055, 2375], houseCost: 200 },
  선정릉: { kind: 'street', groupId: 'L', price: 370, rent: [66, 295, 865, 1960, 2345, 2735], houseCost: 200 },
  선릉: { kind: 'street', groupId: 'L', price: 400, rent: [80, 320, 960, 2240, 2720, 3200], houseCost: 200 },
  서울역: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  고터: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  왕십리: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  신도림: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  여의도: { kind: 'landmark', price: 150, rent: [4, 10] },
  종운장: { kind: 'landmark', price: 150, rent: [4, 10] },
};

const CARDS: CardSpec[] = [
  { id: 'news-1', deck: 'news', title: '명절 특별 수송', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'news-2', deck: 'news', title: '홍대 거리 축제', text: '홍대입구로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: '홍대' } },
  { id: 'news-3', deck: 'news', title: '샛강 생태공원 개장', text: '샛강으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: '샛강' } },
  { id: 'news-4', deck: 'news', title: '환승 대란', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'news-5', deck: 'news', title: '환승 대란', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'news-6', deck: 'news', title: '대형 콘서트', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10억', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'news-7', deck: 'news', title: '역사 광고 계약', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'news-8', deck: 'news', title: '안전 인증 우수', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'news-9', deck: 'news', title: '신호 장애', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'news-10', deck: 'news', title: '선로 균열 발견', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'news-11', deck: 'news', title: '노후 설비 교체', text: '시설 1단계마다 25억, 복합역사마다 100억을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'news-12', deck: 'news', title: 'KTX 연계 수송', text: '서울역으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: '서울역' } },
  { id: 'news-13', deck: 'news', title: '테헤란로 출근 특수', text: '선릉으로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: '선릉' } },
  { id: 'news-14', deck: 'news', title: '역세권 개발 지원금', text: '150억을 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'news-15', deck: 'news', title: '노선 협의회 의장 선출', text: '다른 운영사에 50억씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'news-16', deck: 'news', title: '과속 운행 적발', text: '15억을 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'notice-1', deck: 'notice', title: '운임 인상 승인', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'notice-2', deck: 'notice', title: '운임 정산 착오 환급', text: '200억을 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'notice-3', deck: 'notice', title: '정밀 안전 진단', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'notice-4', deck: 'notice', title: '보유 지분 매각', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'notice-5', deck: 'notice', title: '무사고 운행 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'notice-7', deck: 'notice', title: '명절 특별 운임 적립금', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'notice-8', deck: 'notice', title: '세금 환급', text: '20억을 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'notice-9', deck: 'notice', title: '창립 기념일', text: '다른 운영사들에게서 10억씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'notice-10', deck: 'notice', title: '화재 보험 만기', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'notice-11', deck: 'notice', title: '승강장 안전문 설치 의무', text: '100억을 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'notice-12', deck: 'notice', title: '기관사 양성 교육', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'notice-13', deck: 'notice', title: '운영 자문료', text: '25억을 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'notice-14', deck: 'notice', title: '엘리베이터 보수 명령', text: '시설 1단계마다 40억, 복합역사마다 115억을 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'notice-15', deck: 'notice', title: '친절 역 평가 2위', text: '10억을 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'notice-16', deck: 'notice', title: '공공기금 출자금 반환', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
];

/** Project real lat/lng (around Seoul center) to 3D world (x: east, z: south) */
const CENTER_LAT = 37.526;
const CENTER_LNG = 126.988;
const SCALE_X = 165; // degrees lng -> world units
const SCALE_Z = 210; // degrees lat -> world units (cos(37.5°) ≈ 0.793)

function projectGeo(lat: number, lng: number): [number, number] {
  const x = (lng - CENTER_LNG) * SCALE_X;
  const z = -(lat - CENTER_LAT) * SCALE_Z;
  return [x, z];
}

/** Gentle repulsion on playable cells so tight transfer clusters stay legible in 3D while preserving geography */
function relaxCellPositions(positions: Record<string, [number, number]>, minDist = 2.05, iterations = 40): void {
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
          const push = (minDist - dist) * 0.42;
          const nx = dx / dist;
          const nz = dz / dist;
          a[0] -= nx * push;
          a[1] -= nz * push;
          b[0] += nx * push;
          b[1] += nz * push;
        }
      }
    }
    // Gentle spring back toward real geographic coordinates
    for (const k of keys) {
      positions[k][0] += (orig[k][0] - positions[k][0]) * 0.08;
      positions[k][1] += (orig[k][1] - positions[k][1]) * 0.08;
    }
  }
}

/**
 * Real Han River centerline lat/lng projected to world coordinates (main channel north of Yeouido).
 * Both ends run well past the edge of the board (Haengju / Ilsan to the west, Misa / Paldang to the
 * east) so the river leaves the view instead of stopping square in the middle of the ground.
 */
const HAN_RIVER_GEO: [number, number][] = [
  // West, off the board: Ilsan Bridge → Gimpo Bridge → Haengju Bridge → Banghwa Bridge
  [37.640, 126.715],
  [37.615, 126.770],
  [37.598, 126.805],
  [37.575, 126.835],
  [37.552, 126.865],
  [37.542, 126.898],
  [37.537, 126.915],
  [37.531, 126.932],
  [37.519, 126.952],
  [37.514, 126.976],
  [37.515, 127.001],
  [37.531, 127.018],
  [37.534, 127.042],
  [37.529, 127.068],
  [37.525, 127.095],
  [37.532, 127.125],
  // East, off the board: Gangdong Bridge → Misa → Paldang Bridge
  [37.550, 127.150],
  [37.568, 127.185],
  [37.556, 127.225],
  [37.545, 127.265],
];

const HAN_RIVER_WORLD: [number, number][] = HAN_RIVER_GEO.map(([lat, lng]) => projectGeo(lat, lng));
const HAN_RIVER_WIDTH = 1.9;

/** Saetgang (샛강) southern branch forming Yeouido island between Han River and south bank */
const SAETGANG_GEO: [number, number][] = [
  [37.537, 126.909],
  [37.526, 126.912],
  [37.519, 126.919],
  [37.519, 126.931],
  [37.520, 126.943],
];
const SAETGANG_WORLD: [number, number][] = SAETGANG_GEO.map(([lat, lng]) => projectGeo(lat, lng));

/**
 * Jungnangcheon (중랑천) from the north edge of the board down past Wangsimni to the Han near
 * Seoul Forest. The course bends slightly east of the real centreline around Hanyang Univ. so the
 * relaxed station dots keep clear water (render-only; no node moves).
 */
const JUNGNANGCHEON_GEO: [number, number][] = [
  [37.700, 127.080],
  [37.650, 127.075],
  [37.600, 127.071],
  [37.585, 127.061],
  [37.572, 127.053],
  [37.560, 127.0505],
  [37.552, 127.0465],
  [37.545, 127.039],
  [37.534, 127.036],
];
const JUNGNANGCHEON_WIDTH = 0.6;

/** Tancheon (탄천) from the south edge of the board up past Sports Complex to the Han */
const TANCHEON_GEO: [number, number][] = [
  [37.380, 127.130],
  [37.420, 127.125],
  [37.450, 127.118],
  [37.470, 127.114],
  [37.490, 127.099],
  [37.505, 127.084],
  [37.515, 127.077],
  [37.527, 127.076],
];
const TANCHEON_WIDTH = 0.6;

/** Seokchon Lake (석촌호수) south-east of Jamsil station, as a small ellipse */
const SEOKCHON_LAKE_GEO: [number, number][] = Array.from({ length: 16 }, (_, k) => {
  const a = (2 * Math.PI * k) / 16;
  return [37.5085 + 0.0018 * Math.sin(a), 127.1025 + 0.0035 * Math.cos(a)];
});
// Wide enough to read as the channel that makes Yeouido an island (0.45 was barely visible)
const SAETGANG_WIDTH = 0.75;

/** Real geographic coords for river-adjacent omitted stations so crossings span cleanly over water */
const OMITTED_GEO: Record<string, [number, number]> = {
  // Line 2 river crossings
  강변: [37.5351, 127.0947],
  잠실나루: [37.5207, 127.1038],
  // Line 1 crossing (Yongsan north, Noryangjin south)
  남영: [37.5410, 126.9713],
  // Line 3 crossing (Oksu north, Apgujeong south)
  압구정: [37.5270, 127.0285],
  잠원: [37.5127, 127.0112],
  // Line 4 crossing (Ichon north, Dongjak south)
  신용산: [37.5284, 126.9746],
  // Line 5w crossing (Yeouinaru south/island, Mapo north)
  여의나루: [37.5271, 126.9328],
  마포: [37.5396, 126.9459],
  // Line 7 crossing (Cheongdam south, Jayang/Ttukseom Park north)
  청담: [37.5193, 127.0533],
  자양: [37.5315, 127.0667],
  // Line 9 (all south of main Han channel)
  국회의사당: [37.5281, 126.9178],
  노들: [37.5128, 126.9532],
  흑석: [37.5088, 126.9637],
  구반포: [37.5014, 126.9874],
  신반포: [37.5034, 126.9959],
  // Suin-Bundang crossing (Seoul Forest north, Apgujeongrodeo south)
  서울숲: [37.5436, 127.0447],
  압구정로데오: [37.5274, 127.0405],
  // Gyeongui-Jungang north bank of Han River (서강대 nudged north to separate from AREX)
  서강대: [37.5562, 126.9382],
  서빙고: [37.5196, 126.9885],
  한남: [37.5294, 127.0091],
  응봉: [37.5499, 127.0345],
};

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

/** Ensure no station (playable cell or omitted dot) sits inside any waterway (Han River or Saetgang) */
function pushOffRiver(x: number, z: number, minClearance: number): [number, number] {
  let px = x;
  let pz = z;
  const waterways: { pts: [number, number][]; clearance: number }[] = [
    { pts: HAN_RIVER_WORLD, clearance: minClearance },
    { pts: SAETGANG_WORLD, clearance: SAETGANG_WIDTH * 0.72 },
  ];
  for (let pass = 0; pass < 4; pass++) {
    let moved = false;
    for (const w of waterways) {
      let bestDist = Infinity;
      let bestCx = px;
      let bestCz = pz;
      for (let i = 0; i < w.pts.length - 1; i++) {
        const [ax, az] = w.pts[i];
        const [bx, bz] = w.pts[i + 1];
        const res = pointToSegmentDist(px, pz, ax, az, bx, bz);
        if (res.dist < bestDist) {
          bestDist = res.dist;
          bestCx = res.cx;
          bestCz = res.cz;
        }
      }
      if (bestDist < w.clearance) {
        const vx = px - bestCx;
        const vz = pz - bestCz;
        const len = Math.hypot(vx, vz);
        const nx = len > 1e-4 ? vx / len : 0;
        const nz = len > 1e-4 ? vz / len : 1;
        const push = w.clearance - bestDist + 0.12;
        px += nx * push;
        pz += nz * push;
        moved = true;
      }
    }
    if (!moved) break;
  }
  return [px, pz];
}

function buildSeoulStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    const [rx, rz] = pushOffRiver(cellCoords[id][0], cellCoords[id][1], HAN_RIVER_WIDTH * 0.65);
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: SEOUL_STATION_I18N[id],
      lat: info.lat,
      lng: info.lng,
      x: Number(rx.toFixed(3)),
      z: Number(rz.toFixed(3)),
      isCell: true,
      deed: DEEDS[id],
    };
  }

  // Place omitted intermediate stations using real geo when river-adjacent, else interpolate, then clear river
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
          const geo = OMITTED_GEO[stId];
          const [rawX, rawZ] = geo
            ? projectGeo(geo[0], geo[1])
            : [st0.x + (st1.x - st0.x) * t, st0.z + (st1.z - st0.z) * t];
          const [cx, cz] = pushOffRiver(rawX, rawZ, HAN_RIVER_WIDTH * 0.62);
          stations[stId] = {
            id: stId,
            name: stId,
            fullName: stId,
            i18n: SEOUL_STATION_I18N[stId],
            lat: geo ? geo[0] : st0.lat + (st1.lat - st0.lat) * t,
            lng: geo ? geo[1] : st0.lng + (st1.lng - st0.lng) * t,
            x: Number(cx.toFixed(3)),
            z: Number(cz.toFixed(3)),
            isCell: false,
          };
        }
      }
    }
  }

  return stations;
}

export const SEOUL_MAP: CityMapSpec = {
  id: 'seoul',
  name: '서울',
  subtitle: '2호선 순환선 + 내부 12개 노선 · 46개 환승역',
  currencyUnit: '억',
  currency: { code: 'KRW', symbol: '₩', unitValue: 100_000_000 },
  nativeLocale: 'ko',
  i18n: SEOUL_MAP_I18N,
  operatorNames: SEOUL_OPERATOR_NAMES,
  geoCenter: { lat: 37.5665, lng: 126.978 },
  // Set url: '/audio/bgm-seoul.mp3' once a real-instrument loop file is placed in public/audio/
  bgm: {
    theme: 'seoul',
    // Three-act score (P-009): in-game acts follow the music style in the audio settings
    acts: { A: 'seoulA', B: 'seoulB', C: 'seoulC' },
    actStyles: SEOUL_BGM_ACT_STYLES,
  },
  loopLineId: '2',
  lines: LINES_RAW.map((l) => ({ ...l, i18n: SEOUL_LINE_I18N[l.id] })),
  stations: buildSeoulStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: SEOUL_ZONE_I18N[z.id] })),
  hqCandidates: ['을4', '성수', '잠실', '강남', '신림', '홍대'],
  waterways: [
    {
      id: 'han-river',
      name: '한강',
      points: HAN_RIVER_WORLD,
      width: HAN_RIVER_WIDTH,
    },
    {
      id: 'saetgang',
      name: '샛강',
      points: SAETGANG_WORLD,
      width: SAETGANG_WIDTH,
    },
    {
      id: 'jungnangcheon',
      name: '중랑천',
      i18n: { en: 'Jungnangcheon Stream', ja: '中浪川', 'zh-CN': '中浪川', 'zh-TW': '中浪川', ru: 'Чуннанчхон', de: 'Jungnangcheon-Bach', hi: 'जुंगनांगचोन धारा', es: 'Arroyo Jungnangcheon', th: 'ลำธารจุงนังช็อน', fr: 'Ruisseau Jungnangcheon', ar: 'جدول جونغنانغتشون', pt: 'Riacho Jungnangcheon', it: 'Torrente Jungnangcheon' },
      points: JUNGNANGCHEON_GEO.map(([lat, lng]) => projectGeo(lat, lng)),
      width: JUNGNANGCHEON_WIDTH,
    },
    {
      id: 'tancheon',
      name: '탄천',
      i18n: { en: 'Tancheon Stream', ja: '炭川', 'zh-CN': '炭川', 'zh-TW': '炭川', ru: 'Танчхон', de: 'Tancheon-Bach', hi: 'तानचोन धारा', es: 'Arroyo Tancheon', th: 'ลำธารทันช็อน', fr: 'Ruisseau Tancheon', ar: 'جدول تانتشون', pt: 'Riacho Tancheon', it: 'Torrente Tancheon' },
      points: TANCHEON_GEO.map(([lat, lng]) => projectGeo(lat, lng)),
      width: TANCHEON_WIDTH,
    },
  ],
  waterBodies: [
    {
      id: 'seokchon-lake',
      name: '석촌호수',
      i18n: { en: 'Seokchon Lake', ja: '石村湖', 'zh-CN': '石村湖', 'zh-TW': '石村湖', ru: 'Озеро Сокчхон', de: 'Seokchon-See', hi: 'सोकचोन झील', es: 'Lago Seokchon', th: 'ทะเลสาบซ็อกชน', fr: 'Lac Seokchon', ar: 'بحيرة سوكتشون', pt: 'Lago Seokchon', it: 'Lago Seokchon' },
      polygon: SEOKCHON_LAKE_GEO.map(([lat, lng]) => projectGeo(lat, lng)),
    },
  ],
  attributions: [
    // P-020 city life: station glow from daily boardings and alightings
    {
      text: '서울 열린데이터광장 · 서울시 지하철호선별 역별 승하차 인원 정보',
      url: 'https://data.seoul.go.kr/dataList/OA-12914/S/1/datasetView.do',
      license: '공공누리 · 이용 제한 없음',
    },
  ],
  cards: CARDS.map((c) => ({ ...c, i18n: SEOUL_CARD_I18N[c.id] })),
};
