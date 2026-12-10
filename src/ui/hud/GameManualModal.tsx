import React, { useEffect, useMemo, useState } from 'react';
import { CLASSIC_RULES, CLASSIC_START_ORDER_BONUS, CityMapSpec, RuleOptions } from '../../core';
import { LocaleCode, useI18n } from '../../i18n';
import { UiIcon, UiIconName } from '../icons';
import { resetFirstTimeHints } from './FirstTimeHints';
import { MapAttribution } from './MapAttribution';
import { ReportIssueLinks } from './ReportIssueLinks';

type ManualTabId = 'basics' | 'economy' | 'options' | 'controls';

const MANUAL_TAB_ICONS: Record<ManualTabId, UiIconName> = {
  basics: 'newGame',
  economy: 'money',
  options: 'settings',
  controls: 'controls',
};

interface ManualSection {
  title: string;
  items: string[];
}

interface ManualLocaleContent {
  modalTitle: string;
  modalSubtitle: string;
  closeLabel: string;
  tabs: Record<ManualTabId, string>;
  sections: Record<ManualTabId, ManualSection[]>;
}

const MANUAL_CONTENT: Record<LocaleCode, ManualLocaleContent> = {
  ko: {
    modalTitle: 'Metro Marble 게임 매뉴얼',
    modalSubtitle: '실제 도시 지하철 노선망 위에서 펼치는 3D 역세권 전략 보드게임',
    closeLabel: '닫기',
    tabs: {
      basics: '기본 진행',
      economy: '역 & 경제',
      options: '세부 규칙',
      controls: '조작 & 멀티',
    },
    sections: {
      basics: [
        {
          title: '1. 본사 설립 & 출발',
          items: [
            '게임 시작 시 마지막 순서부터 역순으로 {hqCount}개 본사 후보 역 중 1곳을 균일가({hqPrice})로 매입해 본사로 삼습니다.',
            '출발 순서 보정이 켜져 있으면(클래식 기본) 늦게 출발할수록 시작 현금을 더 받습니다: 2번째 +{startBonus2}, 3번째 +{startBonus3}, 4번째 +{startBonus4}.',
            '모든 열차는 각자의 본사 역에서 출발하며, 순환선({loops})과 내부 지선 노선망을 따라 주사위 2개의 합만큼 이동합니다.',
          ],
        },
        {
          title: '2. 환승 & 정차 규칙',
          items: [
            '플레이 가능한 {cells}개 환승역뿐만 아니라 노선 위의 일반역(점)도 1칸으로 계산해 이동합니다. 단, 일반역에 떨어지면 다음 환승역까지 계속 진행합니다.',
            '기본(강제 환승) 규칙에서는 환승역 도착 시 진행 방향 기준 우회전(시계)으로 갈아탑니다.',
          ],
        },
        {
          title: '3. 정산일 & 승리 조건',
          items: [
            '매 5턴(또는 설정된 정산 주기)마다 운임 정산(+{settlement})을 받고 뉴스/공문 카드를 뽑습니다. 미분양 역이 있으면 정산일 공모로 원하는 빈 역을 1곳 살 수 있습니다.',
            '지정된 라운드가 종료되거나 마지막 1명이 남으면 게임이 끝나며, 기업가치(현금 + 역 시세 + 시설 투자금) 1위가 우승합니다.',
          ],
        },
      ],
      economy: [
        {
          title: '역 종류 & 사용료',
          items: [
            '일반역(색상 구역): 같은 색 구역의 역을 모두 독점하면 기본 사용료가 2배가 되며, 시설 1~4단계 → 복합역사(Lv5 ★)까지 개발할 수 있습니다.',
            '환승 허브({hubCount}곳): 보유한 허브 수에 따라 사용료가 {hubRents}으로 급증합니다.',
            '명소({landmarkCount}곳): 1곳 보유 시 주사위 합 × {landmarkOne}, 2곳 모두 보유 시 주사위 합 × {landmarkTwo}을 받습니다.',
          ],
        },
        {
          title: '동적 시세 변동 & 경매',
          items: [
            '열차가 자주 정차하는 인기 역은 시세 배수가 상승하고, 덜 밟히는 역은 하락합니다(표준 ±20%, 급변 ±40%, 고정 0%).',
            '빈 역에 도착했을 때 매입을 포기하면 모든 생존 운영사가 참여하는 공개 경매가 열립니다.',
          ],
        },
        {
          title: '담보 대출 · 매각 · 파산',
          items: [
            '현금이 부족해 사용료나 비용을 못 내면 보유 시설을 반값에 매각하거나 역을 담보(기본가의 50%)로 잡혀 청산할 수 있습니다.',
            '담보 역은 사용료를 받지 못하며, 담보가의 110%를 내면 언제든 해제할 수 있습니다. 모든 자산을 청산해도 부족하면 파산합니다.',
          ],
        },
      ],
      options: [
        {
          title: '운행 & 환승 옵션',
          items: [
            '진행 방향: 정방향(시계·우회전) 또는 역방향(반시계·좌회전)으로 노선 흐름을 바꿀 수 있습니다.',
            '환승 모드: 강제(기본), 선택(주사위 전 출발 노선 직접 선택), 랜덤(도착 시 무작위 노선 배정) 중 선택합니다.',
          ],
        },
        {
          title: '건설 & 협상 옵션',
          items: [
            '건설 조건 & 턴당 제한: 독점 필수 vs 자유 건설(단독 역 즉시 개발), 그리고 턴당 총 건설 횟수(무제한 / 1~3회)를 설정합니다.',
            '적대적 인수: 상대의 일반역(Lv5 복합역사·담보 제외)에 도착해 사용료를 낸 뒤 (현재 시세 + 시설비) × 2로 강제 인수할 수 있습니다.',
            '역 거래 협상: 내 차례에 건물이 없는 역과 현금을 조합해 상대와 1:1 거래를 제안할 수 있습니다(턴당 상대별 1회).',
          ],
        },
      ],
      controls: [
        {
          title: '3D 카메라 & 단축키',
          items: [
            '마우스: 좌클릭 드래그(회전) · 휠(확대/축소) · 우클릭 드래그(이동) · 역 클릭(상세 정보 & 포커스).',
            '터치: 한 손 드래그(회전) · 두 손 핀치(확대/축소) · 역 터치(상세 시트 열기).',
            '단축키: Space(주사위 굴리기 / 차례 끝) · M(전체 전략 노선도 토글) · Esc(열린 모달 닫기).',
          ],
        },
        {
          title: '싱글 관전 & 온라인 멀티플레이',
          items: [
            '싱글 설정에서 P1을 [로컬 AI]로 바꾸면 4-AI 관전 모드로 경기를 감상할 수 있습니다.',
            '온라인 방 만들기에서 6자리 방 코드·초대 링크를 공유하거나, 에이전트 초대 프롬프트를 복사해 외부 LLM 에이전트와 대결할 수 있습니다.',
          ],
        },
      ],
    },
  },
  en: {
    modalTitle: 'Metro Marble Game Manual',
    modalSubtitle: '3D Real-Geography Subway Transit Strategy Board Game',
    closeLabel: 'Close',
    tabs: {
      basics: 'Basics',
      economy: 'Economy',
      options: 'Rule Options',
      controls: 'Controls & Online',
    },
    sections: {
      basics: [
        {
          title: '1. HQ Founding & Departure',
          items: [
            'At game start, operators pick 1 of {hqCount} HQ candidate stations in reverse turn order at a flat price ({hqPrice}).',
            'With the start-order bonus on (the Classic default), later movers start with extra cash: 2nd +{startBonus2}, 3rd +{startBonus3}, 4th +{startBonus4}.',
            'Trains depart from their HQ and travel along the loop line ({loops}) and interior branches by the sum of 2 dice.',
          ],
        },
        {
          title: '2. Transfers & Stops',
          items: [
            'Both the {cells} playable transfer stations and intermediate dots count as 1 step. Landing on a dot continues to the next playable station.',
            'Under default Forced Transfer, trains switch lines clockwise (right turn) at transfer junctions.',
          ],
        },
        {
          title: '3. Settlement Day & Victory',
          items: [
            'Every 5 turns (or configured interval), collect a {settlement} fare settlement and draw a News/Notice card. If unowned stations remain, you may buy 1 via Public Offering.',
            'The match ends when max rounds finish or only 1 operator survives. Highest Net Worth (Cash + Station Value + Facilities) wins.',
          ],
        },
      ],
      economy: [
        {
          title: 'Station Types & Rent',
          items: [
            'Color Zones: Owning all stations in a color zone doubles base rent and unlocks Facility Lv1–4 up to a Complex (Lv5 ★).',
            'Transfer Hubs ({hubCount}): Rent scales sharply with hubs owned: {hubRents}.',
            'Landmarks ({landmarkCount}): Rent is dice sum × {landmarkOne} (1 owned) or dice sum × {landmarkTwo} (both owned).',
          ],
        },
        {
          title: 'Dynamic Market & Auctions',
          items: [
            'Frequently visited stations gain higher market multipliers, while quiet stations drop (Standard ±20%, Dynamic ±40%, Fixed 0%).',
            'Declining to buy an unowned station immediately triggers an open auction among all active operators.',
          ],
        },
        {
          title: 'Mortgage, Liquidation & Bankruptcy',
          items: [
            'When short on cash, sell facilities at 50% refund or mortgage undeveloped stations for 50% of base price.',
            'Mortgaged stations collect no rent and can be redeemed for 110% of mortgage value. Failing to cover debt results in bankruptcy.',
          ],
        },
      ],
      options: [
        {
          title: 'Transit & Transfer Options',
          items: [
            'Loop Direction: Play Clockwise (right-turn) or Counter-Clockwise (left-turn).',
            'Transfer Mode: Forced (default), Choice (pick departure line before rolling), or Random (deterministic branch selection).',
          ],
        },
        {
          title: 'Building & Negotiation Options',
          items: [
            'Build Rule & Limit: Choose Monopoly Only or Free Build, plus a per-turn build cap (Unlimited or 1–3/turn).',
            'Hostile Takeover: After paying rent on an opponent’s street station (below Lv5 Complex, unmortgaged), buy it out for 2× (market price + facility cost).',
            'Station Trading: On your turn, propose 1:1 trades combining undeveloped stations and cash (once per opponent per turn).',
          ],
        },
      ],
      controls: [
        {
          title: '3D Camera & Shortcuts',
          items: [
            'Mouse: Left-drag (rotate) · Wheel (zoom) · Right-drag (pan) · Click station (inspect & focus).',
            'Touch: 1-finger drag (rotate) · Pinch (zoom) · Tap station (open detail sheet).',
            'Keyboard: Space (Roll / End Turn) · M (Full Strategy Map) · Esc (Close modal).',
          ],
        },
        {
          title: 'AI Spectate & Online Multiplayer',
          items: [
            'Switch P1 to [Local AI] in Single Setup to watch a 4-AI spectate match.',
            'Create an Online Room to share a 6-character code/invite link with friends or invite external LLM agents via the agent prompt.',
          ],
        },
      ],
    },
  },
  ja: {
    modalTitle: 'Metro Marble ゲームマニュアル',
    modalSubtitle: '実在都市の地下鉄路線網で競う 3D 駅勢圏ボードゲーム',
    closeLabel: '閉じる',
    tabs: {
      basics: '基本進行',
      economy: '駅と経済',
      options: '詳細ルール',
      controls: '操作・マルチ',
    },
    sections: {
      basics: [
        {
          title: '1. 本社設立と出発',
          items: [
            '開始時に逆順で{hqCount}つの本社候補駅から1駅を一律価格({hqPrice})で買収し本社にします。',
            '出発順の補正がオンなら(クラシックの初期設定)、後に出発するほど初期資金が増えます:2番目 +{startBonus2}、3番目 +{startBonus3}、4番目 +{startBonus4}。',
            '各列車は本社駅から出発し、環状線({loops})と内部路線網をサイコロ2個の合計分進みます。',
          ],
        },
        {
          title: '2. 乗換と停車ルール',
          items: [
            '{cells}の乗換駅だけでなく途中の一般駅(ドット)も1マスとして数えます。一般駅に止まった場合は次の乗換駅まで進みます。',
            '標準(強制乗換)では、乗換駅に到着すると進行方向基準で右折(時計回り)に乗り換えます。',
          ],
        },
        {
          title: '3. 精算日と勝利条件',
          items: [
            '5ターンごと(または設定周期)に運賃精算(+{settlement})を受け取り、ニュース/通達カードを引きます。未所有駅があれば公募で1駅購入可能です。',
            '規定ラウンド終了または最後の1社が残ると終了し、企業価値(現金+駅評価額+施設投資)1位が優勝します。',
          ],
        },
      ],
      economy: [
        {
          title: '駅の種類と使用料',
          items: [
            '一般駅(カラー区域): 同じ区域を独占すると基本使用料が2倍になり、施設1〜4段階→複合駅舎(Lv5 ★)まで開発できます。',
            '乗換ハブ({hubCount}駅): 保有数に応じて使用料が {hubRents} へ上昇します。',
            '名所({landmarkCount}駅): 1駅保有でサイコロ合計×{landmarkOne}、2駅保有で×{landmarkTwo}を受け取れます。',
          ],
        },
        {
          title: '動的相場と競売',
          items: [
            '停車回数が多い人気駅は相場倍率が上昇し、少ない駅は下落します(標準±20%、急変±40%、固定0%)。',
            '未所有駅を見送ると、全生存会社が参加する公開競売が始まります。',
          ],
        },
        {
          title: '担保・売却・破産',
          items: [
            '現金が不足したら施設を半額売却するか、駅を担保(基本価格の50%)に入れて精算できます。',
            '担保駅は使用料を得られず、担保額の110%で解除できます。全資産を処分しても不足すると破産します。',
          ],
        },
      ],
      options: [
        {
          title: '運行・乗換オプション',
          items: [
            '進行方向: 時計回り(右折)または反時計回り(左折)を切り替えられます。',
            '乗換モード: 強制(標準)、選択(サイコロ前に出発路線を選択)、ランダムから選べます。',
          ],
        },
        {
          title: '建設・交渉オプション',
          items: [
            '建設条件と上限: 独占必須／自由建設、および1ターンあたりの建設回数上限(無制限 / 1〜3回)を設定できます。',
            '敵対的買収: 相手の一般駅(複合駅舎・担保除く)に使用料を払った後、(現在価格+施設費)×2で強制買収できます。',
            '駅取引交渉: 自分のターンに施設のない駅と現金を組み合わせて1対1の取引を提案できます(1ターン相手別1回)。',
          ],
        },
      ],
      controls: [
        {
          title: '3Dカメラとショートカット',
          items: [
            'マウス: 左ドラッグ(回転) · ホイール(拡大縮小) · 右ドラッグ(移動) · 駅クリック(詳細&フォーカス)。',
            'タッチ: 1本指ドラッグ(回転) · ピンチ(拡大縮小) · 駅タップ(詳細表示)。',
            'キーボード: Space(サイコロ/ターン終了) · M(全体戦略路線図) · Esc(モーダルを閉じる)。',
          ],
        },
        {
          title: 'AI観戦とオンライン対戦',
          items: [
            'シングル設定でP1を[ローカルAI]にすると4-AI観戦モードになります。',
            'オンライン部屋を作成して6桁コードや招待リンクを共有したり、外部LLMエージェントを招待して対戦できます。',
          ],
        },
      ],
    },
  },
  'zh-CN': {
    modalTitle: 'Metro Marble 游戏手册',
    modalSubtitle: '基于真实城市地铁网络的 3D 站区经营策略桌游',
    closeLabel: '关闭',
    tabs: {
      basics: '基本流程',
      economy: '车站与经济',
      options: '详细规则',
      controls: '操作与联机',
    },
    sections: {
      basics: [
        {
          title: '1. 设立总部与出发',
          items: [
            '开局按逆序从 {hqCount} 座总部候选站中各以统一价（{hqPrice}）购入 1 座作为总部。',
            '开启出发顺序补偿时（经典默认开启），越晚出发初始资金越多：第 2 位 +{startBonus2}，第 3 位 +{startBonus3}，第 4 位 +{startBonus4}。',
            '所有列车从总部出发，按两颗骰子点数之和沿环线（{loops}）与内部线路网行驶。',
          ],
        },
        {
          title: '2. 换乘与停靠规则',
          items: [
            '{cells} 座可交易换乘站及沿途普通站（圆点）均计为 1 步；若停在普通站则继续行驶至下一座换乘站。',
            '默认（强制换乘）规则下，到达换乘站时按行进方向右转（顺时针）换乘。',
          ],
        },
        {
          title: '3. 结算日与胜利条件',
          items: [
            '每 5 回合（或设定周期）领取票价结算（+{settlement}）并抽取新闻/公文卡；若仍有未认购车站，可通过公募直接购买 1 座。',
            '达到回合上限或仅剩 1 家存活时结束，企业市值（现金 + 车站现价 + 设施投入）第 1 名获胜。',
          ],
        },
      ],
      economy: [
        {
          title: '车站类型与使用费',
          items: [
            '普通站（色块区域）：集齐同色区域全部车站后基础使用费翻倍，可建造 1~4 级设施直至综合站（Lv5 ★）。',
            '换乘枢纽（{hubCount} 座）：按持有数量递增使用费：{hubRents}。',
            '地标站（{landmarkCount} 座）：持有 1 座收骰子点数 × {landmarkOne}，持有 2 座收 × {landmarkTwo}。',
          ],
        },
        {
          title: '动态行情与拍卖',
          items: [
            '停靠次数越多的热门站行情倍率越高，冷门站则下跌（标准 ±20%，剧烈 ±40%，固定 0%）。',
            '抵达空站放弃直购时，将立刻开启全员参与的公开拍卖。',
          ],
        },
        {
          title: '抵押 · 出售 · 破产',
          items: [
            '现金不足时可半价出售设施，或将无设施车站抵押（基础价 50%）筹资清偿。',
            '抵押站无法收取使用费，支付抵押额 110% 可随时赎回；清偿全部资产仍不足则破产。',
          ],
        },
      ],
      options: [
        {
          title: '运行与换乘选项',
          items: [
            '运行方向：可选择顺时针（右转）或逆时针（左转）。',
            '换乘模式：支持强制（默认）、自选（掷骰前自选出发线路）、随机。',
          ],
        },
        {
          title: '建设与协商选项',
          items: [
            '建设条件与上限：垄断建设或自由建设，并可设置单回合建设次数上限（无限制 / 1~3次）。',
            '强制收购：支付对手普通站（非 Lv5 综合站、非抵押）使用费后，可按（现价 + 设施费）× 2 强制收购。',
            '车站交易协商：己方回合可组合无设施车站与现金发起 1 对 1 交易（每回合每对手限 1 次）。',
          ],
        },
      ],
      controls: [
        {
          title: '3D 视角与快捷键',
          items: [
            '鼠标：左键拖动（旋转）· 滚轮（缩放）· 右键拖动（平移）· 点击车站（查看详情与聚焦）。',
            '触屏：单指拖动（旋转）· 双指捏合（缩放）· 点击车站（打开详情抽屉）。',
            '快捷键：Space（掷骰 / 结束回合）· M（全局战略线路图）· Esc（关闭弹窗）。',
          ],
        },
        {
          title: 'AI 观战与在线联机',
          items: [
            '单人设置中将 P1 切换为 [本地AI] 即可进入 4-AI 观战模式。',
            '创建联机房间后可分享 6 位房间码或邀请链接，也可复制智能体提示词邀请外部 LLM 参赛。',
          ],
        },
      ],
    },
  },
  'zh-TW': {
    modalTitle: 'Metro Marble 遊戲手冊',
    modalSubtitle: '基於真實城市地鐵路網的 3D 站區經營策略桌遊',
    closeLabel: '關閉',
    tabs: {
      basics: '基本流程',
      economy: '車站與經濟',
      options: '詳細規則',
      controls: '操作與連線',
    },
    sections: {
      basics: [
        {
          title: '1. 設立總部與出發',
          items: [
            '開局按逆序從 {hqCount} 座總部候選站中各以統一價（{hqPrice}）購入 1 座作為總部。',
            '開啟出發順序補償時（經典預設開啟），越晚出發初始資金越多：第 2 位 +{startBonus2}，第 3 位 +{startBonus3}，第 4 位 +{startBonus4}。',
            '所有列車從總部出發，按兩顆骰子點數總和沿環線（{loops}）與內部路線網行駛。',
          ],
        },
        {
          title: '2. 轉乘與停靠規則',
          items: [
            '{cells} 座可交易轉乘站及沿途普通站（圓點）均計為 1 步；若停在普通站則繼續行駛至下一座轉乘站。',
            '預設（強制轉乘）規則下，到達轉乘站時按行進方向右轉（順時針）轉乘。',
          ],
        },
        {
          title: '3. 結算日與勝利條件',
          items: [
            '每 5 回合（或設定週期）領取票價結算（+{settlement}）並抽取新聞/公文卡；若仍有未認購車站，可透過公募直接購買 1 座。',
            '達到回合上限或僅剩 1 家存活時結束，企業市值（現金 + 車站現價 + 設施投入）第 1 名獲勝。',
          ],
        },
      ],
      economy: [
        {
          title: '車站類型與使用費',
          items: [
            '普通站（色塊區域）：集齊同色區域全部車站後基礎使用費翻倍，可建造 1~4 級設施直至綜合站（Lv5 ★）。',
            '轉乘樞紐（{hubCount} 座）：按持有數量遞增使用費：{hubRents}。',
            '地標站（{landmarkCount} 座）：持有 1 座收骰子點數 × {landmarkOne}，持有 2 座收 × {landmarkTwo}。',
          ],
        },
        {
          title: '動態行情與拍賣',
          items: [
            '停靠次數越多的熱門站行情倍率越高，冷門站則下跌（標準 ±20%，劇烈 ±40%，固定 0%）。',
            '抵達空站放棄直購時，將立刻開啟全員參與的公開拍賣。',
          ],
        },
        {
          title: '抵押 · 出售 · 破產',
          items: [
            '現金不足時可半價出售設施，或將無設施車站抵押（基礎價 50%）籌資清償。',
            '抵押站無法收取使用費，支付抵押額 110% 可隨時贖回；清償全部資產仍不足則破產。',
          ],
        },
      ],
      options: [
        {
          title: '行進與轉乘選項',
          items: [
            '行進方向：可選擇順時針（右轉）或逆時針（左轉）。',
            '轉乘模式：支援強制（預設）、自選（擲骰前自選出發路線）、隨機。',
          ],
        },
        {
          title: '建設與協商選項',
          items: [
            '建設條件與上限：獨佔建設或自由建設，並可設定單回合建設次數上限（無限制 / 1~3次）。',
            '強制收購：支付對手普通站（非 Lv5 綜合站、非抵押）使用費後，可按（現價 + 設施費）× 2 強制收購。',
            '車站交易協商：己方回合可組合無設施車站與現金發起 1 對 1 交易（每回合每對手限 1 次）。',
          ],
        },
      ],
      controls: [
        {
          title: '3D 視角與快捷鍵',
          items: [
            '滑鼠：左鍵拖曳（旋轉）· 滾輪（縮放）· 右鍵拖曳（平移）· 點擊車站（檢視詳情與聚焦）。',
            '觸控：單指拖曳（旋轉）· 雙指縮放 · 點擊車站（開啟詳情抽屜）。',
            '快捷鍵：Space（擲骰 / 結束回合）· M（全域戰略路線圖）· Esc（關閉彈窗）。',
          ],
        },
        {
          title: 'AI 觀戰與線上連線',
          items: [
            '單人設定中將 P1 切換為 [本機AI] 即可進入 4-AI 觀戰模式。',
            '建立連線房間後可分享 6 碼房間代碼或邀請連結，也可複製代理人提示詞邀請外部 LLM 參賽。',
          ],
        },
      ],
    },
  },
  ru: {
    modalTitle: 'Metro Marble: руководство',
    modalSubtitle: 'Стратегическая 3D-настолка о метро на реальных картах городов',
    closeLabel: 'Закрыть',
    tabs: {
      basics: 'Основы',
      economy: 'Экономика',
      options: 'Правила',
      controls: 'Управление',
    },
    sections: {
      basics: [
        {
          title: '1. Штаб-квартира и старт',
          items: [
            'В начале игры операторы в обратном порядке ходов выбирают 1 из {hqCount} станций-кандидатов для штаб-квартиры по единой цене ({hqPrice}).',
            'С бонусом за очерёдность (по умолчанию в «Классике») те, кто ходит позже, получают больше стартовых средств: 2-й +{startBonus2}, 3-й +{startBonus3}, 4-й +{startBonus4}.',
            'Поезда отправляются от своих штаб-квартир и движутся по кольцевой линии ({loops}) и внутренним веткам на сумму двух кубиков.',
          ],
        },
        {
          title: '2. Пересадки и остановки',
          items: [
            'Шагом считаются как {cells} игровых пересадочных станций, так и промежуточные станции (точки). Остановившись на точке, поезд едет дальше до следующей игровой станции.',
            'По умолчанию (обязательная пересадка) поезд на пересадочной станции переходит на линию по часовой стрелке (поворот направо).',
          ],
        },
        {
          title: '3. Расчётный день и победа',
          items: [
            'Каждые 5 ходов (или с заданной периодичностью) вы получаете расчёт выручки ({settlement}) и тянете карту «Новости» или «Приказ». Если остались свободные станции, одну из них можно купить по размещению.',
            'Партия заканчивается после последнего раунда или когда остаётся 1 оператор. Побеждает наибольший капитал (наличные + стоимость станций + постройки).',
          ],
        },
      ],
      economy: [
        {
          title: 'Типы станций и аренда',
          items: [
            'Цветовые зоны: монополия на все станции зоны удваивает базовую аренду и открывает постройки ур. 1–4 вплоть до комплекса (ур. 5 ★).',
            'Пересадочные узлы ({hubCount}): аренда резко растёт с их числом во владении: {hubRents}.',
            'Достопримечательности ({landmarkCount}): аренда равна сумме кубиков × {landmarkOne} (во владении одна) или × {landmarkTwo} (обе).',
          ],
        },
        {
          title: 'Динамический рынок и аукционы',
          items: [
            'У популярных станций, где часто останавливаются поезда, рыночный множитель растёт, у редко посещаемых падает (станд. ±20%, динам. ±40%, фикс. 0%).',
            'Отказ от покупки свободной станции сразу запускает открытый аукцион среди всех оставшихся операторов.',
          ],
        },
        {
          title: 'Залог, продажа и банкротство',
          items: [
            'При нехватке наличных можно продать постройки за полцены или заложить незастроенные станции за 50% базовой цены.',
            'Заложенные станции не приносят аренду; их можно выкупить из залога за 110% залоговой суммы. Если долг не покрыть, наступает банкротство.',
          ],
        },
      ],
      options: [
        {
          title: 'Движение и пересадки',
          items: [
            'Направление: по часовой стрелке (поворот направо) или против часовой (поворот налево).',
            'Пересадка: обязательная (по умолчанию), по выбору (линия отправления выбирается до броска) или случайная (детерминированный выбор ветки).',
          ],
        },
        {
          title: 'Стройка и переговоры',
          items: [
            'Правило и лимит стройки: «Только монополия» или «Свободная стройка», а также лимит построек за ход (без лимита или 1–3 за ход).',
            'Враждебное поглощение: заплатив аренду на обычной станции соперника (кроме комплекса ур. 5 и заложенных), можно поглотить её за 2× (рыночная цена + стоимость построек).',
            'Обмен станциями: в свой ход предложите обмен 1:1 из незастроенных станций и наличных (1 раз за ход на каждого соперника).',
          ],
        },
      ],
      controls: [
        {
          title: '3D-камера и горячие клавиши',
          items: [
            'Мышь: перетаскивание левой кнопкой (вращение) · колесо (масштаб) · правой кнопкой (сдвиг) · нажатие на станцию (сведения и фокус).',
            'Сенсор: один палец (вращение) · щипок (масштаб) · касание станции (карточка станции).',
            'Клавиатура: Space (бросок / конец хода) · M (полная схема линий) · Esc (закрыть окно).',
          ],
        },
        {
          title: 'Наблюдение за ИИ и онлайн-игра',
          items: [
            'Переключите P1 на [Локальный ИИ] в настройках одиночной игры, чтобы наблюдать за партией 4 ИИ.',
            'Создайте онлайн-комнату, чтобы поделиться 6-символьным кодом или ссылкой-приглашением с друзьями, либо пригласите внешних LLM-агентов через промпт для агента.',
          ],
        },
      ],
    },
  },
  de: {
    modalTitle: 'Metro Marble – Spielanleitung',
    modalSubtitle: '3D-U-Bahn-Strategiebrettspiel mit echter Geografie',
    closeLabel: 'Schließen',
    tabs: {
      basics: 'Grundlagen',
      economy: 'Wirtschaft',
      options: 'Regeloptionen',
      controls: 'Steuerung & Online',
    },
    sections: {
      basics: [
        {
          title: '1. Zentrale gründen & Abfahrt',
          items: [
            'Zu Spielbeginn wählen die Betreiber in umgekehrter Zugreihenfolge 1 von {hqCount} Kandidatenstationen als Zentrale zum Einheitspreis ({hqPrice}).',
            'Mit dem Ausgleich der Startreihenfolge (Standard in Klassisch) starten spätere Betreiber mit mehr Geld: 2. +{startBonus2}, 3. +{startBonus3}, 4. +{startBonus4}.',
            'Die Bahnen starten an ihrer Zentrale und fahren auf der Ringlinie ({loops}) und den inneren Linien so viele Felder, wie die Summe von 2 Würfeln zeigt.',
          ],
        },
        {
          title: '2. Umstiege & Halte',
          items: [
            'Sowohl die {cells} spielbaren Umsteigestationen als auch die Zwischenhalte (Punkte) zählen je 1 Feld. Landest du auf einem Punkt, fährst du bis zur nächsten spielbaren Station weiter.',
            'Beim Standard-Pflichtumstieg wechseln die Bahnen an Umsteigestationen im Uhrzeigersinn (nach rechts) die Linie.',
          ],
        },
        {
          title: '3. Abrechnungstag & Sieg',
          items: [
            'Alle 5 Züge (oder im eingestellten Abstand) kassierst du eine Fahrgeldabrechnung von {settlement} und ziehst eine Nachrichten-/Bekanntmachungskarte. Sind noch freie Stationen übrig, darfst du 1 davon per Ausschreibung kaufen.',
            'Die Partie endet nach der letzten Runde oder wenn nur noch 1 Betreiber übrig ist. Der höchste Gesamtwert (Bargeld + Stationswert + Anlagen) gewinnt.',
          ],
        },
      ],
      economy: [
        {
          title: 'Stationsarten & Nutzungsgebühr',
          items: [
            'Farbzonen: Besitzt du alle Stationen einer Farbzone, verdoppelt sich die Grundgebühr und du kannst Anlagen der Stufen 1–4 bis zum Großbahnhof (Stufe 5 ★) bauen.',
            'Umsteigeknoten ({hubCount}): Die Gebühr steigt stark mit der Zahl deiner Knoten: {hubRents}.',
            'Sehenswürdigkeiten ({landmarkCount}): Die Gebühr beträgt Augensumme × {landmarkOne} (1 im Besitz) oder Augensumme × {landmarkTwo} (beide im Besitz).',
          ],
        },
        {
          title: 'Dynamischer Markt & Auktionen',
          items: [
            'Häufig angefahrene Stationen erhalten höhere Marktfaktoren, ruhige Stationen fallen (Standard ±20%, Dynamisch ±40%, Fest 0%).',
            'Lehnst du den Kauf einer freien Station ab, startet sofort eine offene Auktion unter allen aktiven Betreibern.',
          ],
        },
        {
          title: 'Hypothek, Verkauf & Bankrott',
          items: [
            'Fehlt dir Bargeld, kannst du Anlagen für 50% verkaufen oder unbebaute Stationen für 50% des Grundpreises beleihen.',
            'Beliehene Stationen bringen keine Nutzungsgebühr und lassen sich für 110% des Hypothekenwerts auslösen. Kannst du deine Schulden nicht decken, bist du bankrott.',
          ],
        },
      ],
      options: [
        {
          title: 'Fahrt- & Umstiegsoptionen',
          items: [
            'Ringrichtung: Spiele im Uhrzeigersinn (Wechsel nach rechts) oder gegen den Uhrzeigersinn (Wechsel nach links).',
            'Umstiegsmodus: Pflichtumstieg (Standard), Wahlumstieg (Abfahrtslinie vor dem Würfeln wählen) oder Zufallsumstieg (deterministische Linienwahl).',
          ],
        },
        {
          title: 'Bau- & Verhandlungsoptionen',
          items: [
            'Bauregel & Limit: Wähle Nur Monopol oder Freier Bau sowie ein Baulimit pro Zug (unbegrenzt oder 1–3 pro Zug).',
            'Feindliche Übernahme: Nach Zahlung der Nutzungsgebühr auf einer normalen Station eines Gegners (unter Großbahnhof-Stufe 5, nicht beliehen) kannst du sie für 2× (Marktpreis + Anlagenkosten) übernehmen.',
            'Stationstausch: Schlage in deinem Zug einen 1:1-Tausch aus unbebauten Stationen und Bargeld vor (einmal pro Gegner und Zug).',
          ],
        },
      ],
      controls: [
        {
          title: '3D-Kamera & Tastenkürzel',
          items: [
            'Maus: Links ziehen (drehen) · Mausrad (zoomen) · Rechts ziehen (verschieben) · Station anklicken (Details & Fokus).',
            'Touch: Mit 1 Finger ziehen (drehen) · Zwei Finger (zoomen) · Station antippen (Detailansicht öffnen).',
            'Tastatur: Leertaste (Würfeln / Zug beenden) · M (Strategiekarte) · Esc (Fenster schließen).',
          ],
        },
        {
          title: 'KI zuschauen & Online-Mehrspieler',
          items: [
            'Stell P1 in der Einzelspiel-Einrichtung auf [Lokale KI], um einer Partie mit 4 KIs zuzuschauen.',
            'Erstelle einen Online-Raum, um einen 6-stelligen Code oder Einladungslink mit Freunden zu teilen, oder lade externe LLM-Agenten über den Agenten-Prompt ein.',
          ],
        },
      ],
    },
  },
  hi: {
    modalTitle: 'Metro Marble गेम मैनुअल',
    modalSubtitle: 'असली भूगोल पर 3D मेट्रो रणनीति बोर्ड गेम',
    closeLabel: 'बंद करें',
    tabs: {
      basics: 'बुनियादी बातें',
      economy: 'अर्थव्यवस्था',
      options: 'नियम विकल्प',
      controls: 'नियंत्रण और ऑनलाइन',
    },
    sections: {
      basics: [
        {
          title: '1. मुख्यालय की स्थापना और प्रस्थान',
          items: [
            'गेम की शुरुआत में ऑपरेटर उलटे क्रम में {hqCount} संभावित स्टेशनों में से 1 को एक समान कीमत ({hqPrice}) पर अपना मुख्यालय चुनते हैं।',
            'चाल क्रम बोनस चालू हो (क्लासिक में डिफ़ॉल्ट) तो बाद में चलने वालों को ज़्यादा शुरुआती नकद मिलता है: दूसरे को +{startBonus2}, तीसरे को +{startBonus3}, चौथे को +{startBonus4}।',
            'ट्रेनें अपने मुख्यालय से चलती हैं और 2 पासों के योग जितने कदम लूप लाइन ({loops}) और अंदर की लाइनों पर आगे बढ़ती हैं।',
          ],
        },
        {
          title: '2. इंटरचेंज और ठहराव',
          items: [
            '{cells} खेलने योग्य इंटरचेंज स्टेशन और बीच के छोटे बिंदु, दोनों 1-1 कदम गिने जाते हैं। किसी बिंदु पर पहुँचने पर ट्रेन अगले खेलने योग्य स्टेशन तक चलती रहती है।',
            'डिफ़ॉल्ट अनिवार्य इंटरचेंज नियम में ट्रेनें इंटरचेंज पर दक्षिणावर्त (दाईं ओर) लाइन बदलती हैं।',
          ],
        },
        {
          title: '3. निपटान दिवस और जीत',
          items: [
            'हर 5 बारी (या तय अंतराल) पर {settlement} का भाड़ा निपटान पाएँ और समाचार/सूचना कार्ड निकालें। बिना मालिक वाले स्टेशन बचे हों तो सार्वजनिक पेशकश से 1 ख़रीद सकते हैं।',
            'आख़िरी राउंड पूरा होने पर या सिर्फ़ 1 ऑपरेटर बचने पर मैच खत्म होता है। सबसे अधिक कुल संपत्ति (नकद + स्टेशन मूल्य + सुविधाएँ) वाला जीतता है।',
          ],
        },
      ],
      economy: [
        {
          title: 'स्टेशन के प्रकार और किराया',
          items: [
            'रंग ज़ोन: किसी रंग ज़ोन के सभी स्टेशन आपके हों तो मूल किराया दोगुना हो जाता है और सुविधा Lv1–4 से कॉम्प्लेक्स (Lv5 ★) तक निर्माण खुल जाता है।',
            'इंटरचेंज हब ({hubCount}): जितने हब आपके पास, किराया उतनी तेज़ी से बढ़ता है: {hubRents}।',
            'लैंडमार्क ({landmarkCount}): किराया पासों का योग × {landmarkOne} (1 पास में) या पासों का योग × {landmarkTwo} (दोनों पास में) होता है।',
          ],
        },
        {
          title: 'बदलता बाज़ार और नीलामी',
          items: [
            'जिन स्टेशनों पर ट्रेनें अक्सर रुकती हैं उनका बाज़ार गुणक बढ़ता है, शांत स्टेशनों का घटता है (मानक ±20%, तेज़ ±40%, स्थिर 0%)।',
            'बिना मालिक वाला स्टेशन ख़रीदने से मना करने पर सभी सक्रिय ऑपरेटरों के बीच तुरंत खुली नीलामी शुरू होती है।',
          ],
        },
        {
          title: 'गिरवी, बिक्री और दिवालियापन',
          items: [
            'नकद कम पड़ने पर सुविधाएँ आधी कीमत पर बेचें या बिना सुविधा वाले स्टेशन मूल कीमत के 50% पर गिरवी रखें।',
            'गिरवी स्टेशन किराया नहीं कमाते और गिरवी राशि का 110% देकर छुड़ाए जा सकते हैं। सब कुछ बेचकर भी कर्ज़ न चुके तो आप दिवालिया हो जाते हैं।',
          ],
        },
      ],
      options: [
        {
          title: 'चलने और इंटरचेंज के विकल्प',
          items: [
            'लूप की दिशा: दक्षिणावर्त (दाईं ओर मुड़ें) या वामावर्त (बाईं ओर मुड़ें) खेलें।',
            'इंटरचेंज मोड: अनिवार्य (डिफ़ॉल्ट), पसंद से (पासा फेंकने से पहले प्रस्थान लाइन चुनें) या यादृच्छिक (शाखा का तय क्रम से चुनाव)।',
          ],
        },
        {
          title: 'निर्माण और बातचीत के विकल्प',
          items: [
            'निर्माण नियम और सीमा: केवल पूरा ज़ोन या मुक्त निर्माण, और हर बारी की निर्माण सीमा (असीमित या 1–3 प्रति बारी) चुनें।',
            'जबरन अधिग्रहण: प्रतिद्वंद्वी के सामान्य स्टेशन (Lv5 कॉम्प्लेक्स और गिरवी को छोड़कर) पर किराया देने के बाद उसे 2× (बाज़ार मूल्य + सुविधा लागत) में ख़रीद लें।',
            'स्टेशन अदला-बदली: अपनी बारी में बिना सुविधा वाले स्टेशन और नकद मिलाकर 1:1 अदला-बदली का प्रस्ताव दें (हर प्रतिद्वंद्वी को हर बारी एक बार)।',
          ],
        },
      ],
      controls: [
        {
          title: '3D कैमरा और शॉर्टकट',
          items: [
            'माउस: बायाँ-खींचें (घुमाएँ) · व्हील (ज़ूम) · दायाँ-खींचें (सरकाएँ) · स्टेशन पर क्लिक (विवरण और फ़ोकस)।',
            'टच: एक उँगली से खींचें (घुमाएँ) · पिंच (ज़ूम) · स्टेशन टैप करें (विवरण शीट खोलें)।',
            'कीबोर्ड: Space (पासा / बारी खत्म) · M (पूरा रणनीति नक्शा) · Esc (विंडो बंद करें)।',
          ],
        },
        {
          title: 'AI दर्शक मोड और ऑनलाइन मल्टीप्लेयर',
          items: [
            'सिंगल सेटिंग में P1 को [लोकल AI] पर करें और 4 AI का मैच देखें।',
            'ऑनलाइन रूम बनाकर दोस्तों के साथ 6 अक्षरों का कोड या आमंत्रण लिंक साझा करें, या एजेंट प्रॉम्प्ट से बाहरी LLM एजेंटों को बुलाएँ।',
          ],
        },
      ],
    },
  },
  es: {
    modalTitle: 'Manual de Metro Marble',
    modalSubtitle: 'Juego de mesa estratégico 3D sobre redes reales de metro urbano',
    closeLabel: 'Cerrar',
    tabs: {
      basics: 'Reglas básicas',
      economy: 'Estaciones y economía',
      options: 'Reglas opcionales',
      controls: 'Controles y en línea',
    },
    sections: {
      basics: [
        {
          title: '1. Sede inicial y salida',
          items: [
            'Al comenzar, en orden inverso de turno cada operador compra 1 de las {hqCount} estaciones candidatas a precio fijo ({hqPrice}) como sede.',
            'Con la compensación por orden de salida (activa en Clásico), quien sale más tarde empieza con más efectivo: 2.º +{startBonus2}, 3.º +{startBonus3}, 4.º +{startBonus4}.',
            'Todos los trenes parten de su sede y avanzan la suma de 2 dados por la línea circular ({loops}) y las líneas interiores.',
          ],
        },
        {
          title: '2. Transbordos y paradas',
          items: [
            'Tanto las {cells} estaciones de transbordo como las paradas intermedias (puntos) cuentan como 1 paso. Si caes en un punto, sigues hasta la siguiente estación de transbordo.',
            'En el modo estándar (transbordo forzado), al llegar cambias automáticamente a la línea situada a tu derecha según el sentido horario.',
          ],
        },
        {
          title: '3. Liquidación y victoria',
          items: [
            'Cada 5 turnos (o el intervalo elegido) cobras la liquidación (+{settlement}), robas una carta de Noticias/Aviso y puedes comprar 1 estación libre en oferta pública.',
            'La partida termina al cumplirse las rondas o quedar un solo operador; gana el mayor patrimonio (efectivo + valor de estaciones + inversión en obras).',
          ],
        },
      ],
      economy: [
        {
          title: 'Tipos de estación y tarifas',
          items: [
            'Estaciones normales (zonas de color): poseer toda una zona duplica la tarifa base y permite construir de Nv.1–4 hasta Complejo (Nv.5).',
            'Nodos de transbordo ({hubCount}): la tarifa escala según cuántos poseas ({hubRents}).',
            'Lugares emblemáticos ({landmarkCount}): con 1 cobras dados × {landmarkOne}; con ambos, dados × {landmarkTwo}.',
          ],
        },
        {
          title: 'Mercado dinámico y subastas',
          items: [
            'Las estaciones más transitadas suben de cotización y las menos visitadas bajan (Estándar ±20%, Dinámico ±40%, Fijo 0%).',
            'Si renuncias a comprar una estación libre, se abre una subasta pública entre todos los operadores activos.',
          ],
        },
        {
          title: 'Hipoteca, venta y quiebra',
          items: [
            'Si te falta efectivo para pagar, puedes vender instalaciones a mitad de coste o hipotecar estaciones al 50% de su precio base.',
            'Las estaciones hipotecadas no cobran tarifa y se rescatan al 110%. Si aun liquidando todo no cubres la deuda, quiebras.',
          ],
        },
      ],
      options: [
        {
          title: 'Sentido y transbordo',
          items: [
            'Sentido circular: cambia entre horario (giro a la derecha) y antihorario (giro a la izquierda).',
            'Modo de transbordo: Forzado (estándar), Elección (eliges línea antes de tirar) o Aleatorio (línea al azar al llegar).',
          ],
        },
        {
          title: 'Construcción y negociación',
          items: [
            'Construcción y límite por turno: elige Solo monopolio u Obra libre, y el máximo de mejoras por turno (Ilimitado o 1–3).',
            'OPA hostil: tras pagar tarifa en una estación normal rival (excepto Nv.5 e hipotecadas), puedes adquirirla por (cotización + coste de obras) × 2.',
            'Intercambio: en tu turno puedes proponer un trueque 1:1 de estaciones sin obras y efectivo (una vez por rival y turno).',
          ],
        },
      ],
      controls: [
        {
          title: 'Cámara 3D y atajos',
          items: [
            'Ratón: arrastrar (girar) · rueda (zoom) · clic derecho (mover) · clic en estación (detalles y enfoque).',
            'Táctil: arrastrar con 1 dedo (girar) · pellizcar (zoom) · tocar estación (panel de detalles).',
            'Teclado: Espacio (tirar dados / fin de turno) · M (mapa estratégico) · Esc (cerrar ventana).',
          ],
        },
        {
          title: 'Espectador IA y multijugador',
          items: [
            'Cambia P1 a [IA local] en la configuración individual para ver una partida de 4 IA.',
            'Crea una sala en línea para compartir el código de 6 caracteres o el enlace, o copia el prompt para invitar agentes LLM.',
          ],
        },
      ],
    },
  },
  th: {
    modalTitle: 'คู่มือเกม Metro Marble',
    modalSubtitle: 'บอร์ดเกมกลยุทธ์รถไฟฟ้า 3D บนภูมิศาสตร์จริง',
    closeLabel: 'ปิด',
    tabs: {
      basics: 'พื้นฐาน',
      economy: 'เศรษฐกิจ',
      options: 'ตัวเลือกกติกา',
      controls: 'การควบคุมและออนไลน์',
    },
    sections: {
      basics: [
        {
          title: '1. ตั้งสำนักงานใหญ่และออกเดินทาง',
          items: [
            'เมื่อเริ่มเกม ผู้เดินรถแต่ละรายเลือกสถานีสำนักงานใหญ่ 1 แห่งจาก {hqCount} สถานีที่เลือกได้ โดยเลือกย้อนลำดับตา ในราคาเดียวกัน ({hqPrice})',
            'เมื่อเปิดโบนัสลำดับออกตัว (ค่าเริ่มต้นของโหมดคลาสสิก) ผู้ที่ออกตัวทีหลังจะได้เงินสดเริ่มต้นเพิ่ม: ลำดับที่ 2 +{startBonus2} ลำดับที่ 3 +{startBonus3} ลำดับที่ 4 +{startBonus4}',
            'รถไฟออกเดินทางจากสำนักงานใหญ่ของตน และเคลื่อนที่ไปตามสายวงแหวน ({loops}) และสายย่อยด้านในตามผลรวมของลูกเต๋า 2 ลูก',
          ],
        },
        {
          title: '2. การเปลี่ยนสายและการหยุด',
          items: [
            'ทั้งสถานีเปลี่ยนสายที่เล่นได้ {cells} แห่งและจุดสถานีทั่วไประหว่างทางนับเป็น 1 ช่อง หากตกที่จุดสถานีทั่วไป จะเคลื่อนที่ต่อไปยังสถานีที่เล่นได้ถัดไป',
            'ภายใต้กฎบังคับเปลี่ยนสาย (ค่าเริ่มต้น) รถไฟจะเปลี่ยนสายตามเข็มนาฬิกา (เลี้ยวขวา) ที่สถานีเปลี่ยนสาย',
          ],
        },
        {
          title: '3. วันสรุปรายได้และการชนะ',
          items: [
            'ทุก 5 ตา (หรือตามรอบที่ตั้งไว้) รับรายได้ค่าโดยสาร {settlement} และจั่วการ์ดข่าว/ประกาศ หากยังมีสถานีว่าง ซื้อได้ 1 แห่งผ่านการเสนอขายสาธารณะ',
            'เกมจบเมื่อเล่นครบจำนวนรอบหรือเหลือผู้เดินรถเพียงรายเดียว ผู้ที่มีทรัพย์สินสุทธิสูงสุด (เงินสด + มูลค่าสถานี + การพัฒนา) เป็นผู้ชนะ',
          ],
        },
      ],
      economy: [
        {
          title: 'ประเภทสถานีและค่าใช้สถานี',
          items: [
            'โซนสี: การเป็นเจ้าของทุกสถานีในโซนสีเดียวกันทำให้ค่าใช้สถานีพื้นฐานเพิ่มเป็น 2 เท่า และพัฒนาได้ตั้งแต่ระดับ 1–4 จนถึงคอมเพล็กซ์ (Lv5 ★)',
            'สถานีชุมทาง ({hubCount} แห่ง): ค่าใช้สถานีเพิ่มขึ้นอย่างมากตามจำนวนที่ครอง: {hubRents}',
            'แลนด์มาร์ก ({landmarkCount} แห่ง): ค่าใช้สถานีคือผลรวมลูกเต๋า × {landmarkOne} (ครอง 1 แห่ง) หรือผลรวมลูกเต๋า × {landmarkTwo} (ครองทั้ง 2 แห่ง)',
          ],
        },
        {
          title: 'ตลาดผันผวนและการประมูล',
          items: [
            'สถานีที่มีคนแวะบ่อยจะได้ตัวคูณราคาตลาดสูงขึ้น ส่วนสถานีที่เงียบจะลดลง (ปกติ ±20%, ผันผวน ±40%, คงที่ 0%)',
            'หากไม่ซื้อสถานีว่างที่หยุด จะเปิดประมูลทันทีระหว่างผู้เดินรถทุกรายที่ยังอยู่ในเกม',
          ],
        },
        {
          title: 'การจำนอง การขาย และการล้มละลาย',
          items: [
            'เมื่อเงินสดไม่พอ ขายการพัฒนาได้โดยรับเงินคืน 50% หรือจำนองสถานีที่ยังไม่พัฒนาได้ 50% ของราคาพื้นฐาน',
            'สถานีที่จำนองอยู่จะไม่ได้รับค่าใช้สถานี และไถ่ถอนได้ด้วย 110% ของมูลค่าจำนอง หากชำระหนี้ไม่ได้จะล้มละลาย',
          ],
        },
      ],
      options: [
        {
          title: 'ตัวเลือกการเดินรถและการเปลี่ยนสาย',
          items: [
            'ทิศทางวงแหวน: เล่นตามเข็มนาฬิกา (เลี้ยวขวา) หรือทวนเข็มนาฬิกา (เลี้ยวซ้าย)',
            'โหมดเปลี่ยนสาย: บังคับ (ค่าเริ่มต้น) เลือกเอง (เลือกสายที่จะออกเดินทางก่อนทอยลูกเต๋า) หรือสุ่ม (สุ่มสายเมื่อมาถึง)',
          ],
        },
        {
          title: 'ตัวเลือกการพัฒนาและการเจรจา',
          items: [
            'กฎและขีดจำกัดการพัฒนา: เลือกต้องครบโซนหรือพัฒนาอิสระ และจำนวนครั้งที่พัฒนาได้ต่อตา (ไม่จำกัด หรือ 1–3 ครั้งต่อตา)',
            'เทกโอเวอร์: หลังจ่ายค่าใช้สถานีที่สถานีปกติของคู่แข่ง (ต่ำกว่าคอมเพล็กซ์ Lv5 และไม่ได้จำนอง) บังคับซื้อได้ในราคา 2 เท่าของ (ราคาตลาด + ค่าการพัฒนา)',
            'แลกเปลี่ยนสถานี: ในตาของคุณ เสนอแลกเปลี่ยนแบบ 1:1 โดยรวมสถานีที่ยังไม่พัฒนาและเงินสด (คู่แข่งละ 1 ครั้งต่อตา)',
          ],
        },
      ],
      controls: [
        {
          title: 'กล้อง 3D และปุ่มลัด',
          items: [
            'เมาส์: ลากคลิกซ้าย (หมุน) · ล้อเมาส์ (ซูม) · ลากคลิกขวา (เลื่อน) · คลิกสถานี (ดูรายละเอียดและโฟกัส)',
            'สัมผัส: ลาก 1 นิ้ว (หมุน) · ถ่างนิ้ว (ซูม) · แตะสถานี (เปิดแผงรายละเอียด)',
            'แป้นพิมพ์: Space (ทอยลูกเต๋า / จบตา) · M (แผนที่กลยุทธ์ทั้งหมด) · Esc (ปิดหน้าต่าง)',
          ],
        },
        {
          title: 'ชม AI แข่งและผู้เล่นหลายคนออนไลน์',
          items: [
            'เปลี่ยน P1 เป็น [AI ในเครื่อง] ในการตั้งค่าเล่นคนเดียวเพื่อชมการแข่งขันของ AI 4 ราย',
            'สร้างห้องออนไลน์เพื่อแชร์รหัส 6 ตัวอักษรหรือลิงก์เชิญกับเพื่อน หรือเชิญเอเจนต์ LLM ภายนอกผ่านพรอมต์เชิญเอเจนต์',
          ],
        },
      ],
    },
  },
  fr: {
    modalTitle: 'Manuel de Metro Marble',
    modalSubtitle: 'Jeu de plateau stratégique de métro en 3D sur une géographie réelle',
    closeLabel: 'Fermer',
    tabs: {
      basics: 'Bases',
      economy: 'Économie',
      options: 'Options de règles',
      controls: 'Commandes et en ligne',
    },
    sections: {
      basics: [
        {
          title: '1. Fondation du siège et départ',
          items: [
            'En début de partie, chaque exploitant choisit, dans l’ordre inverse du tour, 1 des {hqCount} stations candidates comme siège, à prix unique ({hqPrice}).',
            'Avec le bonus d’ordre de départ (actif par défaut en Classique), les exploitants qui jouent plus tard commencent avec plus de liquidités : 2e +{startBonus2}, 3e +{startBonus3}, 4e +{startBonus4}.',
            'Les trains partent de leur siège et avancent sur la ligne circulaire ({loops}) et les branches intérieures selon la somme de 2 dés.',
          ],
        },
        {
          title: '2. Correspondances et arrêts',
          items: [
            'Les {cells} stations de correspondance jouables comme les points intermédiaires comptent chacun pour 1 pas. Un train qui s’arrête sur un point continue jusqu’à la station jouable suivante.',
            'Avec la règle par défaut (correspondance forcée), les trains changent de ligne en sens horaire (virage à droite) aux correspondances.',
          ],
        },
        {
          title: '3. Jour de règlement et victoire',
          items: [
            'Tous les 5 tours (ou selon l’intervalle choisi), encaissez un règlement des recettes de {settlement} et tirez une carte Actualité/Avis. S’il reste des stations libres, vous pouvez en acheter 1 via l’Offre publique.',
            'La partie s’arrête à la dernière manche ou quand il ne reste qu’un exploitant. Le meilleur patrimoine net (liquidités + valeur des stations + équipements) l’emporte.',
          ],
        },
      ],
      economy: [
        {
          title: 'Types de stations et redevances',
          items: [
            'Zones de couleur : posséder toutes les stations d’une zone double la redevance de base et débloque les équipements niv. 1–4 jusqu’au complexe (niv. 5 ★).',
            'Pôles d’échanges ({hubCount}) : la redevance grimpe fortement avec le nombre de pôles détenus : {hubRents}.',
            'Sites emblématiques ({landmarkCount}) : la redevance vaut la somme des dés × {landmarkOne} (1 détenu) ou × {landmarkTwo} (les deux détenus).',
          ],
        },
        {
          title: 'Marché dynamique et enchères',
          items: [
            'Les stations très fréquentées voient leur multiplicateur de marché monter, les stations calmes le voient baisser (Standard ±20 %, Dynamique ±40 %, Fixe 0 %).',
            'Renoncer à acheter une station libre déclenche aussitôt des enchères ouvertes à tous les exploitants en lice.',
          ],
        },
        {
          title: 'Hypothèque, liquidation et faillite',
          items: [
            'À court de liquidités, vendez des équipements remboursés à 50 % ou hypothéquez des stations non équipées pour 50 % de leur prix de base.',
            'Une station hypothéquée ne perçoit aucune redevance ; l’hypothèque se lève pour 110 % de sa valeur. Faute de pouvoir couvrir la dette, c’est la faillite.',
          ],
        },
      ],
      options: [
        {
          title: 'Options de circulation et de correspondance',
          items: [
            'Sens de circulation : sens horaire (virage à droite) ou sens antihoraire (virage à gauche).',
            'Mode de correspondance : forcée (par défaut), au choix (ligne de départ choisie avant le lancer) ou aléatoire (branche tirée de façon déterministe).',
          ],
        },
        {
          title: 'Options de construction et de négociation',
          items: [
            'Règle et limite de construction : monopole requis ou construction libre, plus un plafond par tour (illimité ou 1 à 3 par tour).',
            'OPA hostile : après avoir payé la redevance sur une station ordinaire d’un adversaire (hors complexe niv. 5, non hypothéquée), rachetez-la pour 2 × (prix du marché + coût des équipements).',
            'Échange de stations : pendant votre tour, proposez des échanges 1:1 combinant stations non équipées et liquidités (une fois par adversaire et par tour).',
          ],
        },
      ],
      controls: [
        {
          title: 'Caméra 3D et raccourcis',
          items: [
            'Souris : glisser clic gauche (pivoter) · molette (zoom) · glisser clic droit (déplacer) · clic sur une station (détails et centrage).',
            'Tactile : glisser à 1 doigt (pivoter) · pincer (zoom) · toucher une station (fiche détaillée).',
            'Clavier : Espace (lancer / fin du tour) · M (carte stratégique) · Échap (fermer la fenêtre).',
          ],
        },
        {
          title: 'Spectateur IA et multijoueur en ligne',
          items: [
            'Passez P1 en [IA locale] dans la configuration solo pour regarder une partie à 4 IA.',
            'Créez une salle en ligne pour partager un code à 6 caractères ou un lien d’invitation avec vos amis, ou invitez des agents LLM externes grâce au prompt d’invitation agent.',
          ],
        },
      ],
    },
  },
  ar: {
    modalTitle: 'دليل لعبة Metro Marble',
    modalSubtitle: 'لعبة لوحية استراتيجية ثلاثية الأبعاد لشبكات المترو على خرائط حقيقية',
    closeLabel: 'إغلاق',
    tabs: {
      basics: 'الأساسيات',
      economy: 'الاقتصاد',
      options: 'خيارات القواعد',
      controls: 'التحكم واللعب عبر الإنترنت',
    },
    sections: {
      basics: [
        {
          title: '1. تأسيس المقر الرئيسي والانطلاق',
          items: [
            'في بداية اللعبة يختار كل مشغّل محطة واحدة من {hqCount} محطات مرشّحة لتكون مقره الرئيسي، بترتيب عكسي للأدوار وبسعر موحّد ({hqPrice}).',
            'عند تفعيل تعويض ترتيب الانطلاق (مفعّل افتراضيًا في الكلاسيكي) يحصل من ينطلق لاحقًا على نقد ابتدائي إضافي: الثاني +{startBonus2} والثالث +{startBonus3} والرابع +{startBonus4}.',
            'تنطلق القطارات من مقارّها الرئيسية وتسير على الخط الدائري ({loops}) والفروع الداخلية بعدد خطوات يساوي مجموع حجرَي النرد.',
          ],
        },
        {
          title: '2. تبديل الخط والتوقف',
          items: [
            'تُحسب كل محطة من المحطات الصالحة للعب ({cells}) وكل نقطة وسيطة خطوةً واحدة. إذا توقفت على نقطة وسيطة تتابع السير حتى المحطة الصالحة للعب التالية.',
            'في وضع تبديل الخط الإجباري (الافتراضي) تنتقل القطارات إلى الخط التالي مع عقارب الساعة (انعطاف يمينًا) عند نقاط التبديل.',
          ],
        },
        {
          title: '3. يوم التسوية والفوز',
          items: [
            'كل 5 أدوار (أو حسب الفترة المحددة) تحصل على تسوية أجرة بقيمة {settlement} وتسحب بطاقة أخبار/إشعار. إن بقيت محطات بلا مشغّل يمكنك شراء واحدة منها عبر الطرح العام.',
            'تنتهي المباراة عند اكتمال العدد الأقصى من الجولات أو عند بقاء مشغّل واحد فقط. يفوز صاحب أعلى صافي ثروة (النقد + قيمة المحطات + التطويرات).',
          ],
        },
      ],
      economy: [
        {
          title: 'أنواع المحطات ورسوم الاستخدام',
          items: [
            'المناطق الملونة: امتلاك جميع محطات منطقة ملونة يضاعف رسوم الاستخدام الأساسية ويتيح التطوير من المستوى 1–4 حتى المجمّع (Lv5 ★).',
            'محطات التبادل ({hubCount}): ترتفع رسوم الاستخدام بحدة مع عدد ما تملكه منها: {hubRents}.',
            'المعالم ({landmarkCount}): رسوم الاستخدام هي مجموع النرد × {landmarkOne} (عند امتلاك معلم واحد) أو مجموع النرد × {landmarkTwo} (عند امتلاك المعلمين كليهما).',
          ],
        },
        {
          title: 'السوق المتغيرة والمزادات',
          items: [
            'ترتفع مضاعفات سعر السوق للمحطات التي يكثر التوقف فيها، وتنخفض للمحطات الهادئة (قياسي ±20%، ديناميكي ±40%، ثابت 0%).',
            'رفض شراء محطة بلا مشغّل يفتح فورًا مزادًا علنيًا بين جميع المشغّلين النشطين.',
          ],
        },
        {
          title: 'الرهن والتصفية والإفلاس',
          items: [
            'عند نقص النقد، بِع التطويرات واسترد 50% من كلفتها، أو ارهن المحطات غير المطوَّرة مقابل 50% من سعرها الأساسي.',
            'لا تحصّل المحطات المرهونة رسوم الاستخدام، ويمكن فكّ رهنها بدفع 110% من قيمة الرهن. العجز عن سداد الدين يؤدي إلى الإفلاس.',
          ],
        },
      ],
      options: [
        {
          title: 'خيارات التشغيل وتبديل الخط',
          items: [
            'اتجاه الخط الدائري: العب مع عقارب الساعة (انعطاف يمينًا) أو عكس عقارب الساعة (انعطاف يسارًا).',
            'وضع تبديل الخط: إجباري (الافتراضي)، أو اختياري (اختر خط الانطلاق قبل رمي النرد)، أو عشوائي (يُحدَّد الخط عشوائيًا عند الوصول).',
          ],
        },
        {
          title: 'خيارات البناء والتفاوض',
          items: [
            'قاعدة البناء وحدّه: اختر بين اشتراط الاحتكار أو البناء الحر، مع حد لعدد مرات البناء في الدور (بلا حد أو 1–3 في الدور).',
            'الاستحواذ العدائي: بعد دفع رسوم الاستخدام في محطة عادية لمنافس (دون المجمّع Lv5 وغير مرهونة)، يمكنك شراؤها قسرًا مقابل 2 × (سعر السوق + كلفة التطوير).',
            'مبادلة المحطات: في دورك، اقترح مبادلة 1:1 تجمع بين محطات غير مطوَّرة ونقد (مرة واحدة لكل منافس في الدور).',
          ],
        },
      ],
      controls: [
        {
          title: 'الكاميرا ثلاثية الأبعاد والاختصارات',
          items: [
            'الفأرة: السحب بالزر الأيسر (تدوير) · العجلة (تكبير/تصغير) · السحب بالزر الأيمن (تحريك) · النقر على محطة (عرض التفاصيل والتركيز).',
            'اللمس: السحب بإصبع واحد (تدوير) · القرص بإصبعين (تكبير/تصغير) · النقر على محطة (فتح لوحة التفاصيل).',
            'لوحة المفاتيح: Space (رمي النرد / إنهاء الدور) · M (خريطة الاستراتيجية الكاملة) · Esc (إغلاق النافذة).',
          ],
        },
        {
          title: 'مشاهدة الذكاء الاصطناعي واللعب الجماعي عبر الإنترنت',
          items: [
            'غيّر P1 إلى [ذكاء اصطناعي محلي] في إعداد اللعب الفردي لمشاهدة مباراة بين 4 لاعبين يديرهم الذكاء الاصطناعي.',
            'أنشئ غرفة على الإنترنت لمشاركة رمز من 6 أحرف أو رابط دعوة مع الأصدقاء، أو ادعُ وكلاء LLM خارجيين عبر موجّه دعوة الوكيل.',
          ],
        },
      ],
    },
  },
  pt: {
    modalTitle: 'Manual do Metro Marble',
    modalSubtitle: 'Jogo de tabuleiro estratégico 3D de metrô com geografia real',
    closeLabel: 'Fechar',
    tabs: {
      basics: 'Básico',
      economy: 'Economia',
      options: 'Opções de regras',
      controls: 'Controles e on-line',
    },
    sections: {
      basics: [
        {
          title: '1. Fundação da sede e partida',
          items: [
            'No início da partida, cada operadora escolhe, em ordem inversa de jogada, 1 das {hqCount} estações candidatas a sede, a preço fixo ({hqPrice}).',
            'Com o bônus por ordem de partida ativado (padrão no Clássico), quem joga depois começa com caixa extra: 2ª +{startBonus2}, 3ª +{startBonus3}, 4ª +{startBonus4}.',
            'Cada operadora parte da sua sede e percorre a linha circular ({loops}) e os ramais internos conforme a soma de 2 dados.',
          ],
        },
        {
          title: '2. Baldeações e paradas',
          items: [
            'Tanto as {cells} estações de baldeação jogáveis quanto os pontinhos intermediários contam como 1 passo. Quem para em um pontinho segue até a próxima estação jogável.',
            'Na regra padrão (baldeação obrigatória), a troca de linha nas estações de baldeação é feita no sentido horário (virando à direita).',
          ],
        },
        {
          title: '3. Dia do Repasse e vitória',
          items: [
            'A cada 5 vezes (ou no intervalo configurado), receba um repasse tarifário de {settlement} e tire uma carta de Notícia/Comunicado. Se ainda houver estações sem dono, você pode comprar 1 pela Oferta Pública.',
            'A partida termina ao fim das rodadas ou quando resta só 1 operadora. Vence o maior patrimônio líquido (caixa + valor das estações + instalações).',
          ],
        },
      ],
      economy: [
        {
          title: 'Tipos de estação e taxa de uso',
          items: [
            'Zonas de cor: ter todas as estações de uma zona de cor dobra a taxa de uso básica e libera as instalações Nv.1–4 até o complexo (Nv.5 ★).',
            'Polos de integração ({hubCount}): a taxa de uso sobe muito com o número de polos em posse: {hubRents}.',
            'Pontos turísticos ({landmarkCount}): a taxa de uso é a soma dos dados × {landmarkOne} (1 em posse) ou × {landmarkTwo} (ambos em posse).',
          ],
        },
        {
          title: 'Mercado dinâmico e leilões',
          items: [
            'Estações muito visitadas ganham multiplicadores de mercado maiores, e as tranquilas caem (Padrão ±20%, Dinâmico ±40%, Fixo 0%).',
            'Recusar a compra de uma estação sem dono abre na hora um leilão entre todas as operadoras ativas.',
          ],
        },
        {
          title: 'Hipoteca, liquidação e falência',
          items: [
            'Sem caixa suficiente, venda instalações com reembolso de 50% ou hipoteque estações sem instalações por 50% do preço-base.',
            'Estações hipotecadas não cobram taxa de uso, e a hipoteca pode ser quitada por 110% do seu valor. Quem não consegue cobrir a dívida vai à falência.',
          ],
        },
      ],
      options: [
        {
          title: 'Opções de circulação e baldeação',
          items: [
            'Sentido da linha circular: horário (virando à direita) ou anti-horário (virando à esquerda).',
            'Modo de baldeação: obrigatória (padrão), escolha (a linha de partida é escolhida antes de rolar os dados) ou aleatória (ramal sorteado de forma determinística).',
          ],
        },
        {
          title: 'Opções de construção e negociação',
          items: [
            'Regra e limite de construção: só com monopólio ou construção livre, mais um limite por vez (ilimitado ou 1–3 por vez).',
            'Aquisição hostil: depois de pagar a taxa de uso em uma estação comum de uma operadora rival (abaixo do complexo Nv.5, sem hipoteca), compre-a por 2 × (preço de mercado + custo das instalações).',
            'Negociação de estações: na sua vez, proponha trocas 1:1 combinando estações sem instalações e dinheiro (uma vez por rival a cada vez).',
          ],
        },
      ],
      controls: [
        {
          title: 'Câmera 3D e atalhos',
          items: [
            'Mouse: arrastar com o botão esquerdo (girar) · roda (zoom) · arrastar com o botão direito (mover) · clicar em uma estação (detalhes e foco).',
            'Toque: arrastar com 1 dedo (girar) · pinçar (zoom) · tocar em uma estação (abrir a ficha de detalhes).',
            'Teclado: Espaço (rolar dados / encerrar vez) · M (mapa estratégico completo) · Esc (fechar a janela).',
          ],
        },
        {
          title: 'Assistir à IA e multijogador on-line',
          items: [
            'Mude P1 para [IA local] na configuração solo para assistir a uma partida entre 4 IAs.',
            'Crie uma sala on-line para compartilhar um código de 6 caracteres ou um link de convite com amigos, ou convide agentes LLM externos com o prompt de convite para agente.',
          ],
        },
      ],
    },
  },
  it: {
    modalTitle: 'Manuale di Metro Marble',
    modalSubtitle: 'Gioco da tavolo strategico 3D sulla metropolitana con geografia reale',
    closeLabel: 'Chiudi',
    tabs: {
      basics: 'Nozioni di base',
      economy: 'Economia',
      options: 'Opzioni di regole',
      controls: 'Comandi e online',
    },
    sections: {
      basics: [
        {
          title: '1. Fondazione della sede e partenza',
          items: [
            'All\'inizio della partita, gli operatori scelgono in ordine di turno inverso 1 delle {hqCount} stazioni candidate a sede, a prezzo fisso ({hqPrice}).',
            'Con il bonus per ordine di partenza attivo (predefinito nel Classico), chi parte dopo riceve contanti extra: 2° +{startBonus2}, 3° +{startBonus3}, 4° +{startBonus4}.',
            'I treni partono dalla propria sede e percorrono la linea circolare ({loops}) e le diramazioni interne per la somma di 2 dadi.',
          ],
        },
        {
          title: '2. Interscambi e fermate',
          items: [
            'Sia le {cells} stazioni di interscambio giocabili sia i puntini intermedi contano come 1 passo. Chi si ferma su un puntino prosegue fino alla stazione giocabile successiva.',
            'Con la regola predefinita (interscambio obbligatorio), ai nodi di interscambio i treni cambiano linea in senso orario (svoltando a destra).',
          ],
        },
        {
          title: '3. Giorno dell\'incasso e vittoria',
          items: [
            'Ogni 5 turni (o all\'intervallo impostato), ricevi un incasso tariffario di {settlement} e pesca una carta Notizia/Avviso. Se restano stazioni senza operatore, puoi acquistarne 1 tramite l\'Offerta pubblica.',
            'La partita finisce al termine dei round previsti o quando resta un solo operatore. Vince chi ha il patrimonio netto più alto (contanti + valore delle stazioni + impianti).',
          ],
        },
      ],
      economy: [
        {
          title: 'Tipi di stazione e canone d\'uso',
          items: [
            'Zone di colore: possedere tutte le stazioni di una zona raddoppia il canone d\'uso base e sblocca gli impianti Lv1–4 fino al complesso (Lv5 ★).',
            'Nodi di interscambio ({hubCount}): il canone d\'uso cresce molto con il numero di nodi posseduti: {hubRents}.',
            'Attrazioni ({landmarkCount}): il canone d\'uso è la somma dei dadi × {landmarkOne} (1 posseduta) o × {landmarkTwo} (entrambe possedute).',
          ],
        },
        {
          title: 'Mercato dinamico e aste',
          items: [
            'Le stazioni più frequentate ottengono moltiplicatori di mercato più alti, mentre quelle poco visitate scendono (Standard ±20%, Dinamico ±40%, Fisso 0%).',
            'Se rinunci ad acquistare una stazione senza operatore, si apre subito un\'asta pubblica tra tutti gli operatori in gioco.',
          ],
        },
        {
          title: 'Ipoteca, liquidazione e bancarotta',
          items: [
            'Se sei a corto di contanti, vendi impianti con un rimborso del 50% o ipoteca stazioni senza impianti per il 50% del prezzo base.',
            'Le stazioni ipotecate non riscuotono canone d\'uso e puoi riscattare l\'ipoteca pagando il 110% del suo valore. Chi non riesce a coprire il debito va in bancarotta.',
          ],
        },
      ],
      options: [
        {
          title: 'Opzioni di circolazione e interscambio',
          items: [
            'Senso della linea circolare: orario (svolta a destra) o antiorario (svolta a sinistra).',
            'Modalità di interscambio: obbligatorio (predefinito), a scelta (scegli la linea di partenza prima di tirare i dadi) o casuale (diramazione estratta in modo deterministico).',
          ],
        },
        {
          title: 'Opzioni di costruzione e trattativa',
          items: [
            'Regola e limite di costruzione: solo con monopolio o costruzione libera, più un limite per turno (illimitato o 1–3 per turno).',
            'Acquisizione ostile: dopo aver pagato il canone d\'uso in una stazione ordinaria di un avversario (sotto il complesso Lv5, non ipotecata), acquistala per 2 × (prezzo di mercato + costo degli impianti).',
            'Scambio di stazioni: nel tuo turno, proponi scambi 1:1 combinando stazioni senza impianti e contanti (una volta per avversario a turno).',
          ],
        },
      ],
      controls: [
        {
          title: 'Telecamera 3D e scorciatoie',
          items: [
            'Mouse: trascina con il tasto sinistro (ruota) · rotellina (zoom) · trascina con il tasto destro (sposta) · clic su una stazione (dettagli e messa a fuoco).',
            'Tocco: trascina con 1 dito (ruota) · pizzica (zoom) · tocca una stazione (apri la scheda dei dettagli).',
            'Tastiera: Spazio (tira i dadi / termina il turno) · M (mappa strategica completa) · Esc (chiudi la finestra).',
          ],
        },
        {
          title: 'Guarda l\'IA e multigiocatore online',
          items: [
            'Imposta P1 su [IA locale] nella configurazione a giocatore singolo per guardare una partita tra 4 IA.',
            'Crea una stanza online per condividere un codice di 6 caratteri o un link d\'invito con gli amici, oppure invita agenti LLM esterni con il prompt d\'invito per agenti.',
          ],
        },
      ],
    },
  },
};

/**
 * Manual text is shared by every city, so map-specific counts, loop names and amounts are
 * `{placeholders}` filled from the map being played (or selected in the lobby) and the
 * rules, with amounts in that city's display currency, like the rest of the UI.
 */
export const GameManualModal: React.FC<{
  onClose: () => void;
  map: CityMapSpec;
  rules?: Pick<RuleOptions, 'hqPrice' | 'settlementAmount'>;
  /** Where the manual was opened, passed on to the issue report links (English, for maintainers) */
  reportSource?: string;
}> = ({ onClose, map, rules = CLASSIC_RULES, reportSource = 'manual' }) => {
  const { t, locale, money, lineName } = useI18n();
  const [hintsReset, setHintsReset] = useState(false);
  const content = MANUAL_CONTENT[locale] ?? MANUAL_CONTENT.ko;
  const [tab, setTab] = useState<ManualTabId>('basics');

  const fill = useMemo(() => {
    const deeds = Object.values(map.stations).flatMap((s) => (s.deed ? [s.deed] : []));
    const hub = deeds.find((d) => d.kind === 'hub');
    const landmark = deeds.find((d) => d.kind === 'landmark');
    const values: Record<string, string> = {
      hqCount: String(map.hqCandidates.length),
      hqPrice: money(rules.hqPrice, map),
      // The manual describes the lobby setting, so it quotes the Classic preset's amounts
      startBonus2: money(CLASSIC_START_ORDER_BONUS, map),
      startBonus3: money(2 * CLASSIC_START_ORDER_BONUS, map),
      startBonus4: money(3 * CLASSIC_START_ORDER_BONUS, map),
      cells: String(Object.values(map.stations).filter((s) => s.isCell).length),
      loops: map.lines
        .filter((l) => l.isLoop)
        .map((l) => lineName(l))
        .join(' · '),
      settlement: money(rules.settlementAmount, map),
      hubCount: String(deeds.filter((d) => d.kind === 'hub').length),
      hubRents: (hub?.rent ?? []).map((r) => money(r, map)).join(' → '),
      landmarkCount: String(deeds.filter((d) => d.kind === 'landmark').length),
      landmarkOne: money(landmark?.rent[0] ?? 0, map),
      landmarkTwo: money(landmark?.rent[1] ?? 0, map),
    };
    return (line: string) => line.replace(/\{(\w+)\}/g, (m, key: string) => values[key] ?? m);
  }, [map, rules, money, lineName]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card manual-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>
              <UiIcon name="manual" />
              {content.modalTitle}
            </h3>
            <p className="muted" style={{ margin: '4px 0 0', fontSize: 13 }}>
              {content.modalSubtitle}
            </p>
          </div>
          <button type="button" className="btn" onClick={onClose}>
            {content.closeLabel}
          </button>
        </div>

        <div className="manual-tabs" role="tablist">
          {(['basics', 'economy', 'options', 'controls'] as ManualTabId[]).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={`manual-tab ${tab === id ? 'active' : ''}`}
              onClick={() => setTab(id)}
            >
              <UiIcon name={MANUAL_TAB_ICONS[id]} />
              {content.tabs[id]}
            </button>
          ))}
        </div>

        <div className="manual-body">
          {content.sections[tab].map((sec) => (
            <section key={sec.title} className="manual-section">
              <h4>{sec.title}</h4>
              <ul>
                {sec.items.map((line, i) => (
                  <li key={i}>{fill(line)}</li>
                ))}
              </ul>
            </section>
          ))}
          {tab === 'controls' && (
            <section className="manual-section manual-report">
              <h4>
                <UiIcon name="report" />
                {t('report.label')}
              </h4>
              <ReportIssueLinks mapId={map.id} source={reportSource} />
            </section>
          )}
          {tab === 'controls' && <MapAttribution map={map} />}
          {tab === 'controls' && (
            <div className="manual-footer">
              <button
                type="button"
                className="btn"
                disabled={hintsReset}
                onClick={() => {
                  resetFirstTimeHints();
                  setHintsReset(true);
                }}
              >
                <UiIcon name="help" />
                {hintsReset ? t('hint.resetDone') : t('hint.reset')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
