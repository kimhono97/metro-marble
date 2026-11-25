/**
 * Master Korean (ko) translation dictionary.
 * Stage 3 will translate these exact keys into ja, en, zh-CN, zh-TW.
 */
export const KO_MESSAGES = {
  // Common
  'common.close': '닫기',
  'common.cancel': '취소',
  'common.confirm': '확인',
  'common.exit': '나가기',
  'common.backToLobby': '로비로 돌아가기',
  'common.restart': '재시작',
  'common.unlimited': '무제한',
  'common.seconds': '{sec}초',
  'common.roundsShort': '{rounds}R',
  'common.copied': '복사됨!',

  // Lobby header & tabs
  'lobby.subtitle': '실제 도시 순환선 기반 3D 지하철 역세권 보드게임',
  'lobby.tab.single': '싱글 플레이',
  'lobby.tab.host': '🌐 온라인 방 만들기',
  'lobby.tab.join': '🔗 방 코드로 참가',
  'lobby.tab.history': '📜 전적 / 리플레이 ({count})',

  // Single play setup
  'lobby.section.map': '1. 도시 맵',
  'lobby.section.settings': '2. 게임 설정',
  'lobby.section.players': '3. 참가 운영사 설정',
  'lobby.setting.rounds': '라운드',
  'lobby.setting.turnTimeout': '턴 제한',
  'lobby.spectateBadge': '👁️ 4-AI 관전 모드',
  'lobby.role.me': '나',
  'lobby.role.localAi': '로컬 AI',
  'lobby.role.localAiN': '로컬 AI {n}',
  'lobby.role.humanTag': '직접 조종',
  'lobby.playerNamePlaceholder': '운영사 이름',
  'lobby.aiNameTooltip': '로컬 AI 이름은 랜덤 배정됩니다',
  'lobby.startSingle': '🚇 싱글 게임 시작하기',
  'lobby.startSpectate': '👁️ AI 관전 시작하기',
  'lobby.hint.desktop1': '• 마우스 드래그: 회전 · 휠: 자유 확대/축소 · 우클릭: 이동',
  'lobby.hint.desktop2': '• Space: 주사위/차례 끝 · M: 전체 전략 노선도',
  'lobby.hint.touch': '• 한 손 드래그: 회전 · 두 손 핀치: 확대/축소 · 역 터치: 상세',

  // AI difficulties
  'ai.diff.beginner': '입문',
  'ai.diff.beginner.desc': '공모·개발 미사용',
  'ai.diff.weak': '약',
  'ai.diff.weak.desc': '기본 개발·입찰',
  'ai.diff.medium': '중',
  'ai.diff.medium.desc': '공모·균형 투자',
  'ai.diff.strong': '강',
  'ai.diff.strong.desc': '적극 담보·독점 개발',

  // Online host & join
  'lobby.host.title': '온라인 멀티플레이 방 만들기',
  'lobby.host.desc': '방을 만들면 6자리 방 코드와 초대 링크가 생성됩니다. 친구 브라우저나 외부 에이전트가 참가할 수 있습니다.',
  'lobby.host.nameLabel': '내 운영사 이름 (방장)',
  'lobby.host.openRoom': '🌐 온라인 방 열기',
  'lobby.host.roomCodeLabel': '방 코드 (연결 상태: {status})',
  'lobby.host.copyInvite': '🔗 초대 링크 복사',
  'lobby.host.copiedInvite': '✅ 초대 링크 복사됨!',
  'lobby.host.copyAgent': '🤖 에이전트 초대 프롬프트',
  'lobby.host.copiedAgent': '✅ 에이전트 프롬프트 복사됨!',
  'lobby.host.closeRoom': '방 닫기',
  'lobby.host.seatsTitle': '좌석 구성 (온라인 초대 / 로컬 AI 혼합 가능)',
  'lobby.join.roomCodeLabel': '참가 중인 방 (연결 상태: {status})',
  'lobby.join.leaveRoom': '방 나가기',
  'lobby.join.waitingTitle': '대기실 현황 — 방장이 게임을 시작하면 자동으로 입장합니다',

  // In-game modes & topbar
  'mode.single': '싱글',
  'mode.spectate': 'AI 관전',
  'mode.host': '호스트',
  'mode.guest': '참가자',
  'mode.replay': '3D 리플레이',
  'topbar.turnFocus': '턴 포커스',
  'topbar.overview3d': '전체 조망 3D',
  'topbar.fullMap': '전체 맵',
  'topbar.valueChart': '주가 차트',
  'topbar.hidePanels': '패널 숨김',
  'topbar.showPanels': '패널 보기',

  // Action dock & gameplay
  'dock.rollDice': '🎲 주사위 굴리기',
  'dock.endTurn': '차례 끝',
  'dock.useReleaseCard': '운행 재개권 사용',
  'dock.payBail': '정지 해제 ({amount}{unit})',
  'dock.chooseHq': '🏢 본사 후보 역을 선택하세요 (균일 {price}{unit}):',
  'dock.publicOfferingSelect': '📢 정산일 공모! 지도에서 주황색 미분양 역을 클릭하세요.',
  'dock.publicOfferingSelected': '📢 정산일 공모 · {station} ({price}{unit})',
  'dock.waitingTurn': '⏳ {player} 차례 진행 중...',
  'dock.spectatingTurn': '👁️ AI 관전 중 · {player} 차례 진행 중...',
  'dock.debtHeader': '⚠️ 빚 청산 ({reason}) · 부족액 {shortfall}{unit}',
  'dock.gameOver': '🏆 게임 종료! 우승: {winner} ({worth}{unit})',
  'dock.viewResult': '🏆 결과 / 리플레이 보기',

  // Core structured reason codes
  'reason.debt.rent': '{station} 사용료',
  'reason.debt.bail': '운행 정지 해제 비용',
  'reason.suspend.tripleDouble': '3연속 더블(과속 운행)',

  // Domain events (logs & center feedback)
  'event.hqChosen': '{player} 본사 설립 → {station} ({price}{unit})',
  'event.settlementPaid': '{player} 운임 정산 +{amount}{unit}',
  'event.cardDrawn': '{player} [{deck}] 「{title}」{delta}',
  'event.deck.news': '뉴스',
  'event.deck.notice': '공문',
  'event.publicOfferingBought': '{player} 공모 매입 → {station} ({price}{unit})',
  'event.diceRolled': '{player} 주사위 {d1}+{d2}={sum}{doubleTag}',
  'event.doubleTag': ' (더블!)',
  'event.suspended': '[운행 정지] {player} ({reason})',
  'event.suspensionReleased.bail': '{player} 정지 해제 비용 납부',
  'event.suspensionReleased.card': '{player} 운행 재개권 사용',
  'event.suspensionReleased.double': '{player} 더블로 운행 재개!',
  'event.suspensionReleased.third_fail': '{player} 3턴 만료 자동 해제',
  'event.trainMoved': '{player} 열차 이동 → {station}',
  'event.stationBought': '{player} 역 인수 → {station} ({price}{unit})',
  'event.auctionStarted': '[경매 시작] {station} (개시: {player})',
  'event.auctionBid': '경매 응찰: {player} → {amount}{unit}',
  'event.auctionFold': '경매 포기: {player}',
  'event.auctionWon': '[낙찰] {player} → {station} ({price}{unit})',
  'event.auctionNoSale': '[유찰] {station}',
  'event.rentPaid': '{payer} → {owner} 사용료 {amount}{unit} ({station})',
  'event.facilityBuilt': '{player} {station} → {level} (-{cost}{unit})',
  'event.facilitySold': '{player} {station} 매각 (+{refund}{unit})',
  'event.mortgaged': '{player} {station} 담보 (+{amount}{unit})',
  'event.redeemed': '{player} {station} 담보 해제 (-{cost}{unit})',
  'event.bankrupt': '[파산] {player} 운영 중단',
  'event.gameEnded': '게임 종료! 우승: {winner}',
  'event.timeout': '⏱ [시간 초과] {player} 기본 행동으로 자동 진행',

  // Facility levels
  'level.complex': '복합역사',
  'level.facility': '시설 {level}단계',

  // Center feedback titles
  'feedback.settlement': '운임 정산!',
  'feedback.rentPaid': '역 사용료 납부',
  'feedback.stationBought': '역 운영권 인수',
  'feedback.auctionWon': '경매 낙찰!',
  'feedback.publicOffering': '공모 매입 완료',
  'feedback.facilityBuilt': '역세권 개발!',
  'feedback.suspended': '운행 정지!',
  'feedback.bankrupt': '파산!',
  'feedback.card': '[{deck}] {title}',

  // Exit confirm modal
  'exitConfirm.title': '경기를 나가시겠어요?',
  'exitConfirm.desc': '진행 중인 경기(R{round}/{maxRounds})는 저장되지 않고 종료됩니다.',
  'exitConfirm.leave': '로비로 나가기',

  // Map overlay & minimap
  'map.minimapTitle': '전체 노선 미니맵',
  'map.expand': '확대',
  'map.fullTitle': '{mapName} — 전체 전략 노선도',
  'map.fullHint': '역을 클릭하면 3D 카메라가 포커스됩니다. (휠/+/- 확대, 드래그 이동)',
  'map.zoomIn': '+ 확대',
  'map.zoomOut': '- 축소',
} as const;

export type MessageKey = keyof typeof KO_MESSAGES;
export type MessageDict = Record<MessageKey, string>;
