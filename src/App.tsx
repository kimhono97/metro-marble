import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CityMapSpec,
  DomainEvent,
  GameSession,
  GameState,
  PlayerAction,
  PlayerInit,
  PlayerPort,
  ReplayRecord,
  RuleOptions,
  buildReplayRecord,
  canProposeTrade,
  getCurrentPrice,
  getMortgageValue,
  getPlayerNetWorth,
  getTakeoverCost,
  reconstructReplayState,
} from './core';
import { LocalAiAdapter } from './ai/localAi';
import { getCityMapById } from './maps';
import { HumanUiAdapter, PendingHumanDecision } from './ui/adapters/humanUiAdapter';
import {
  ActiveTrainMove,
  CameraMode,
  MetroScene,
  STEP_DURATION_SEC,
} from './ui/scene/MetroScene';
import { CornerMinimap, FullMapOverlay } from './ui/overview/FullMapOverlay';
import { StationInspector } from './ui/hud/StationInspector';
import { ValueChartModal } from './ui/hud/ValueChartModal';
import { CenterFeedbackItem, CenterFeedbackOverlay } from './ui/hud/CenterFeedbackOverlay';
import { GameOverModal } from './ui/hud/GameOverModal';
import { MyStationsPanel } from './ui/hud/MyStationsPanel';
import { TradeProposeModal, TradeResponseModal } from './ui/hud/TradeModal';
import { saveReplayToHistory } from './storage/replayStorage';
import {
  GameLaunchConfig,
  GameSetupScreen,
  pickRandomAiNames,
} from './ui/lobby/GameSetupScreen';
import { AblyGuestRoom, AblyHostRoom } from './multiplayer/ablyRoom';
import { formatSuspendReason, translate, useI18n } from './i18n';
import {
  DecisionRequestMsg,
  RoomSeat,
  RoomSnapshot,
  generateClientId,
  generateRoomCode,
} from './multiplayer/protocol';
import { RemotePlayerAdapter } from './multiplayer/remotePlayerAdapter';

function formatEventLine(ev: DomainEvent, state: GameState, map: CityMapSpec): string | null {
  const pName = (idx: number) => state.players[idx]?.name ?? `P${idx + 1}`;
  const stName = (id: string) => map.stations[id]?.name ?? id;

  switch (ev.type) {
    case 'HQ_CHOSEN':
      return `${pName(ev.playerIndex)} 본사 설립 → ${stName(ev.stationId)} (${ev.price}${map.currencyUnit})`;
    case 'SETTLEMENT_PAID':
      return `[정산일] ${pName(ev.playerIndex)} 운임 정산 +${ev.amount}${map.currencyUnit}`;
    case 'CARD_DRAWN':
      return `[${ev.deck === 'news' ? '뉴스' : '공문'}] ${pName(ev.playerIndex)}: 「${ev.title}」 ${
        ev.cashDelta
          ? ev.cashDelta > 0
            ? `+${ev.cashDelta}${map.currencyUnit}`
            : `${ev.cashDelta}${map.currencyUnit}`
          : ''
      }`;
    case 'PUBLIC_OFFERING_BOUGHT':
      return `[공모] ${pName(ev.playerIndex)} → ${stName(ev.stationId)} 인수 (${ev.price}${map.currencyUnit})`;
    case 'DICE_ROLLED':
      return `${pName(ev.playerIndex)} 주사위 ${ev.dice[0]}+${ev.dice[1]}=${ev.dice[0] + ev.dice[1]}${
        ev.isDouble ? ' (더블!)' : ''
      }`;
    case 'TRAIN_MOVED':
      return `${pName(ev.playerIndex)} 이동 → ${stName(ev.toStationId)} (다음: ${
        map.lines.find((l) => l.id === ev.nextLineId)?.name ?? ev.nextLineId
      })`;
    case 'ROUTE_CHANGED':
      return translate('ko', 'event.routeChanged', {
        player: pName(ev.playerIndex),
        line: map.lines.find((l) => l.id === ev.lineId)?.name ?? ev.lineId,
      });
    case 'STATION_BOUGHT':
      return `${pName(ev.playerIndex)} → ${stName(ev.stationId)} 운영권 인수 (${ev.price}${map.currencyUnit})`;
    case 'STATION_TAKEN_OVER':
      return translate('ko', 'event.stationTakenOver', {
        buyer: pName(ev.buyerIndex),
        prevOwner: pName(ev.prevOwnerIndex),
        station: stName(ev.stationId),
        price: ev.price,
        unit: map.currencyUnit,
      });
    case 'AUCTION_STARTED':
      return `[입찰 개시] ${stName(ev.stationId)} 운영권 경매 시작`;
    case 'AUCTION_BID':
      return `[입찰] ${pName(ev.playerIndex)} → ${ev.amount}${map.currencyUnit}`;
    case 'AUCTION_ENDED':
      return ev.winnerIndex !== null
        ? `[낙찰] ${pName(ev.winnerIndex)} → ${stName(ev.stationId)} (${ev.price}${map.currencyUnit})`
        : `[유찰] ${stName(ev.stationId)} 은행 잔류`;
    case 'RENT_PAID':
      return `${pName(ev.payerIndex)} → ${pName(ev.ownerIndex)} 사용료 ${ev.amount}${map.currencyUnit} (${stName(ev.stationId)})`;
    case 'FACILITY_BUILT':
      return `${pName(ev.playerIndex)} → ${stName(ev.stationId)} ${
        ev.newLevel === 5 ? '복합역사 완공 ★' : `시설 ${ev.newLevel}단계`
      } (-${ev.cost}${map.currencyUnit})`;
    case 'STATION_MORTGAGED':
      return `${pName(ev.playerIndex)} → ${stName(ev.stationId)} 담보 대출 (+${ev.amount}${map.currencyUnit})`;
    case 'TRADE_PROPOSED':
      return translate('ko', 'event.tradeProposed', {
        proposer: pName(ev.proposerIndex),
        target: pName(ev.targetIndex),
      });
    case 'TRADE_ACCEPTED': {
      const giveParts = [
        ...ev.offerStations.map((id) => stName(id)),
        ...(ev.offerCash > 0 ? [`${ev.offerCash}${map.currencyUnit}`] : []),
      ];
      const getParts = [
        ...ev.requestStations.map((id) => stName(id)),
        ...(ev.requestCash > 0 ? [`${ev.requestCash}${map.currencyUnit}`] : []),
      ];
      return translate('ko', 'event.tradeAccepted', {
        proposer: pName(ev.proposerIndex),
        target: pName(ev.targetIndex),
        summary: `${giveParts.join('+') || '-'} ⇄ ${getParts.join('+') || '-'}`,
      });
    }
    case 'TRADE_REJECTED':
      return translate('ko', 'event.tradeRejected', {
        proposer: pName(ev.proposerIndex),
        target: pName(ev.targetIndex),
      });
    case 'SUSPENDED':
      return translate('ko', 'event.suspended', {
        player: pName(ev.playerIndex),
        reason: formatSuspendReason(ev.reason, map, 'ko'),
      });
    case 'PLAYER_BANKRUPT':
      return `[파산] ${pName(ev.playerIndex)} 탈락!`;
    case 'GAME_ENDED':
      return `[게임 종료] 1위: ${pName(ev.ranking[0])}`;
    default:
      return null;
  }
}

function buildFeedbackForEvent(
  ev: DomainEvent,
  state: GameState,
  map: CityMapSpec,
  id: number
): CenterFeedbackItem | null {
  const player = (idx: number) => state.players[idx];
  const stName = (stId: string) => map.stations[stId]?.name ?? stId;

  switch (ev.type) {
    case 'DICE_ROLLED': {
      const p = player(ev.playerIndex);
      return {
        id,
        kind: 'dice',
        actorName: p.name,
        actorColor: p.color,
        title: ev.isDouble ? '더블! 한 번 더 굴립니다' : `${ev.dice[0] + ev.dice[1]}칸 전진`,
        dice: ev.dice,
        isDouble: ev.isDouble,
      };
    }
    case 'CARD_DRAWN': {
      const p = player(ev.playerIndex);
      return {
        id,
        kind: 'card',
        actorName: `${p.name} · ${ev.deck === 'news' ? '뉴스' : '공문'}`,
        actorColor: p.color,
        title: `「${ev.title}」`,
        subtitle: ev.text,
        amountText: ev.cashDelta
          ? `${ev.cashDelta > 0 ? '+' : ''}${ev.cashDelta}${map.currencyUnit}`
          : undefined,
        positive: (ev.cashDelta ?? 0) > 0,
      };
    }
    case 'SETTLEMENT_PAID': {
      const p = player(ev.playerIndex);
      return {
        id,
        kind: 'money',
        actorName: p.name,
        actorColor: p.color,
        title: '운임 정산일',
        amountText: `+${ev.amount}${map.currencyUnit}`,
        positive: true,
      };
    }
    case 'STATION_BOUGHT':
    case 'PUBLIC_OFFERING_BOUGHT': {
      const p = player(ev.playerIndex);
      return {
        id,
        kind: 'money',
        actorName: p.name,
        actorColor: p.color,
        title: `${stName(ev.stationId)} ${ev.type === 'PUBLIC_OFFERING_BOUGHT' ? '공모 인수' : '운영권 인수'}`,
        amountText: `-${ev.price}${map.currencyUnit}`,
        positive: false,
      };
    }
    case 'STATION_TAKEN_OVER': {
      const buyer = player(ev.buyerIndex);
      const prevOwner = player(ev.prevOwnerIndex);
      return {
        id,
        kind: 'auction',
        actorName: `${buyer.name} ⚡ ${prevOwner.name}`,
        actorColor: buyer.color,
        title: `${translate('ko', 'feedback.stationTakenOver')} ${stName(ev.stationId)}`,
        amountText: `-${ev.price}${map.currencyUnit}`,
        positive: true,
      };
    }
    case 'RENT_PAID': {
      const payer = player(ev.payerIndex);
      const owner = player(ev.ownerIndex);
      return {
        id,
        kind: 'money',
        actorName: `${payer.name} → ${owner.name}`,
        actorColor: owner.color,
        title: `${stName(ev.stationId)} 역 사용료`,
        amountText: `-${ev.amount}${map.currencyUnit}`,
        positive: false,
      };
    }
    case 'AUCTION_STARTED': {
      const init = player(ev.initiatorIndex);
      return {
        id,
        kind: 'auction',
        actorName: `경매 개시 · ${init.name}`,
        actorColor: '#f59e0b',
        title: `🔨 ${stName(ev.stationId)} 공개 입찰 시작!`,
        auctionVisual: {
          stage: 'start',
          stationName: stName(ev.stationId),
        },
      };
    }
    case 'AUCTION_BID': {
      const b = player(ev.playerIndex);
      return {
        id,
        kind: 'auction',
        actorName: `${b.name} 응찰`,
        actorColor: b.color,
        title: `${stName(ev.stationId)} 입찰가 갱신!`,
        auctionVisual: {
          stage: 'bid',
          stationName: stName(ev.stationId),
          bidAmount: ev.amount,
          currencyUnit: map.currencyUnit,
        },
      };
    }
    case 'AUCTION_ENDED': {
      if (ev.winnerIndex === null) {
        return {
          id,
          kind: 'auction',
          actorName: '경매 종료',
          actorColor: '#64748b',
          title: `${stName(ev.stationId)} 유찰`,
          subtitle: '응찰자가 없어 은행에 잔류합니다',
          auctionVisual: {
            stage: 'nosale',
            stationName: stName(ev.stationId),
          },
        };
      }
      const w = player(ev.winnerIndex);
      return {
        id,
        kind: 'auction',
        actorName: w.name,
        actorColor: w.color,
        title: `🔨 ${stName(ev.stationId)} 낙찰!`,
        auctionVisual: {
          stage: 'won',
          stationName: stName(ev.stationId),
          bidAmount: ev.price,
          currencyUnit: map.currencyUnit,
        },
      };
    }
    case 'FACILITY_BUILT': {
      const p = player(ev.playerIndex);
      return {
        id,
        kind: 'build',
        actorName: p.name,
        actorColor: p.color,
        title:
          ev.newLevel === 5
            ? `★ ${stName(ev.stationId)} 복합역사 완공!`
            : `${stName(ev.stationId)} 시설 ${ev.newLevel}단계 개발`,
        amountText: `-${ev.cost}${map.currencyUnit}`,
        positive: false,
      };
    }
    case 'SUSPENDED': {
      const p = player(ev.playerIndex);
      return {
        id,
        kind: 'alert',
        actorName: p.name,
        actorColor: '#ef4444',
        title: `🚫 ${translate('ko', 'feedback.suspended')}`,
        subtitle: formatSuspendReason(ev.reason, map, 'ko'),
      };
    }
    case 'TRADE_PROPOSED': {
      const p = player(ev.proposerIndex);
      const tgt = player(ev.targetIndex);
      const leftSummary =
        [
          ...ev.offerStations.map((s) => stName(s)),
          ...(ev.offerCash > 0 ? [`${ev.offerCash.toLocaleString()}${map.currencyUnit}`] : []),
        ].join(' + ') || '없음';
      const rightSummary =
        [
          ...ev.requestStations.map((s) => stName(s)),
          ...(ev.requestCash > 0 ? [`${ev.requestCash.toLocaleString()}${map.currencyUnit}`] : []),
        ].join(' + ') || '없음';
      return {
        id,
        kind: 'trade',
        actorName: `${p.name} → ${tgt.name}`,
        actorColor: '#38bdf8',
        title: '🤝 역 거래 협상 제안',
        tradeVisual: {
          stage: 'proposed',
          leftName: p.name,
          leftColor: p.color,
          leftSummary,
          rightName: tgt.name,
          rightColor: tgt.color,
          rightSummary,
        },
      };
    }
    case 'TRADE_ACCEPTED': {
      const p = player(ev.proposerIndex);
      const tgt = player(ev.targetIndex);
      const leftSummary =
        [
          ...ev.offerStations.map((s) => stName(s)),
          ...(ev.offerCash > 0 ? [`${ev.offerCash.toLocaleString()}${map.currencyUnit}`] : []),
        ].join(' + ') || '없음';
      const rightSummary =
        [
          ...ev.requestStations.map((s) => stName(s)),
          ...(ev.requestCash > 0 ? [`${ev.requestCash.toLocaleString()}${map.currencyUnit}`] : []),
        ].join(' + ') || '없음';
      return {
        id,
        kind: 'trade',
        actorName: `${p.name} ⇄ ${tgt.name}`,
        actorColor: '#22c55e',
        title: translate('ko', 'feedback.tradeAccepted'),
        tradeVisual: {
          stage: 'accepted',
          leftName: p.name,
          leftColor: p.color,
          leftSummary,
          rightName: tgt.name,
          rightColor: tgt.color,
          rightSummary,
        },
      };
    }
    case 'TRADE_REJECTED': {
      const p = player(ev.proposerIndex);
      const tgt = player(ev.targetIndex);
      return {
        id,
        kind: 'trade',
        actorName: `${tgt.name} ✕ ${p.name}`,
        actorColor: '#ef4444',
        title: translate('ko', 'feedback.tradeRejected'),
        tradeVisual: {
          stage: 'rejected',
          leftName: p.name,
          leftColor: p.color,
          leftSummary: '제안 취소',
          rightName: tgt.name,
          rightColor: tgt.color,
          rightSummary: '거절함',
        },
      };
    }
    default:
      return null;
  }
}

export function App() {
  const { t, debtReason } = useI18n();
  const initialUrlRoom = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('room')?.trim().toUpperCase() || '';
  }, []);

  const [screen, setScreen] = useState<'lobby' | 'game' | 'replay'>('lobby');
  const [sessionMode, setSessionMode] = useState<'single' | 'host' | 'guest'>('single');
  const [launchConfig, setLaunchConfig] = useState<GameLaunchConfig | null>(null);
  const [activeMap, setActiveMap] = useState<CityMapSpec | null>(null);
  const [activeRoomCode, setActiveRoomCode] = useState<string | null>(null);
  const [activeTimeoutSec, setActiveTimeoutSec] = useState<number>(0);
  const [timeLeftSec, setTimeLeftSec] = useState<number | null>(null);
  const [completedReplay, setCompletedReplay] = useState<ReplayRecord | null>(null);
  const [showResultModal, setShowResultModal] = useState<boolean>(false);

  // 3D Replay viewer state
  const [replayRecord, setReplayRecord] = useState<ReplayRecord | null>(null);
  const [replayStep, setReplayStep] = useState<number>(0);
  const [replayPlaying, setReplayPlaying] = useState<boolean>(false);
  const hostTimeoutSecRef = useRef<number>(45);

  // Online Host state
  const [hostSnapshot, setHostSnapshot] = useState<RoomSnapshot | null>(null);
  const [hostConnStatus, setHostConnStatus] = useState<string>('');
  const hostRoomRef = useRef<AblyHostRoom | null>(null);
  const remoteAdaptersRef = useRef<RemotePlayerAdapter[]>([]);

  // Online Guest state
  const [guestSnapshot, setGuestSnapshot] = useState<RoomSnapshot | null>(null);
  const [guestConnStatus, setGuestConnStatus] = useState<string>('');
  const [guestClientId, setGuestClientId] = useState<string | null>(null);
  const guestRoomRef = useRef<AblyGuestRoom | null>(null);
  const guestPlaybackQueueRef = useRef<Promise<void>>(Promise.resolve());

  // Mobile & Tablet responsive state
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 900px)').matches : false
  );
  const [isSmallMobile, setIsSmallMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  );
  const [mobileSheet, setMobileSheet] = useState<'none' | 'stations' | 'inspector' | 'logs'>('none');
  const [hideDesktopSidebars, setHideDesktopSidebars] = useState<boolean>(false);
  const [logCollapsed, setLogCollapsed] = useState<boolean>(false);
  const [showExitConfirm, setShowExitConfirm] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const mqSm = window.matchMedia('(max-width: 639px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const onChangeSm = (e: MediaQueryListEvent) => setIsSmallMobile(e.matches);
    setIsMobile(mq.matches);
    setIsSmallMobile(mqSm.matches);
    mq.addEventListener('change', onChange);
    mqSm.addEventListener('change', onChangeSm);
    return () => {
      mq.removeEventListener('change', onChange);
      mqSm.removeEventListener('change', onChangeSm);
    };
  }, []);

  // Game UI state
  const [cameraMode, setCameraMode] = useState<CameraMode>('focus');
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [showFullMap, setShowFullMap] = useState(false);
  const [showChart, setShowChart] = useState(false);
  const [showTradeModal, setShowTradeModal] = useState(false);
  const [selectedStationId, setSelectedStationId] = useState<string | null>(null);
  const [manualFocus, setManualFocus] = useState<[number, number] | null>(null);
  const [activeMove, setActiveMove] = useState<ActiveTrainMove | null>(null);
  const [centerFeedback, setCenterFeedback] = useState<CenterFeedbackItem | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [banner, setBanner] = useState<string>('본사 역(주황색 표시)을 선택해 게임을 시작하세요.');
  const [pendingDecision, setPendingDecision] = useState<PendingHumanDecision | null>(null);
  const [gameState, setGameState] = useState<GameState | null>(null);

  const sessionRef = useRef<GameSession | null>(null);
  const humanAdapterRef = useRef<HumanUiAdapter | null>(null);
  const feedbackSeqRef = useRef(0);
  const feedbackTimerRef = useRef<number | null>(null);
  const moveSeqRef = useRef(0);

  const showFeedback = useCallback((item: CenterFeedbackItem, durationMs = 1250) => {
    setCenterFeedback(item);
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setCenterFeedback((cur) => (cur?.id === item.id ? null : cur));
    }, durationMs);
  }, []);

  /** Shared sequential event playback pipeline for Single, Host, and Guest! */
  const playEventsSequentially = useCallback(
    async (events: DomainEvent[], nextState: GameState, map: CityMapSpec) => {
      const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));
      for (const ev of events) {
        const line = formatEventLine(ev, nextState, map);
        if (line) {
          setBanner(line);
          setLogs((prev) => [line, ...prev].slice(0, 80));
        }

        if (ev.type === 'DICE_ROLLED') {
          const fb = buildFeedbackForEvent(ev, nextState, map, ++feedbackSeqRef.current);
          if (fb) showFeedback(fb, 950);
          await delay(650);
          continue;
        }

        if (ev.type === 'SETTLEMENT_PAID' || ev.type === 'CARD_DRAWN') {
          const fb = buildFeedbackForEvent(ev, nextState, map, ++feedbackSeqRef.current);
          if (fb) showFeedback(fb, ev.type === 'CARD_DRAWN' ? 1500 : 1000);
          await delay(ev.type === 'CARD_DRAWN' ? 1050 : 620);
          continue;
        }

        if (ev.type === 'TRAIN_MOVED' && ev.path.length >= 2) {
          setGameState(nextState);
          setManualFocus(null);
          setFocusTrigger((n) => n + 1);
          moveSeqRef.current += 1;
          setActiveMove({
            playerIndex: ev.playerIndex,
            path: ev.path,
            key: moveSeqRef.current,
          });
          const animDuration = (ev.path.length - 1) * STEP_DURATION_SEC * 1000 + 240;
          await delay(animDuration);
          continue;
        }

        const fb = buildFeedbackForEvent(ev, nextState, map, ++feedbackSeqRef.current);
        if (fb) {
          setGameState(nextState);
          const isFast =
            ev.type === 'AUCTION_BID' || ev.type === 'TRADE_PROPOSED' || ev.type === 'TRADE_REJECTED';
          const isHighlight = ev.type === 'AUCTION_ENDED' || ev.type === 'TRADE_ACCEPTED';
          showFeedback(fb, isFast ? 750 : isHighlight ? 1550 : 1250);
          await delay(isFast ? 460 : isHighlight ? 1050 : 820);
        }
      }
      setGameState(nextState);
    },
    [showFeedback]
  );

  const teardownAll = useCallback(() => {
    sessionRef.current?.abort();
    humanAdapterRef.current?.cancel();
    for (const r of remoteAdaptersRef.current) r.cancel();
    remoteAdaptersRef.current = [];
    sessionRef.current = null;
    humanAdapterRef.current = null;
    setPendingDecision(null);
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }
    if (hostRoomRef.current) {
      void hostRoomRef.current.close();
      hostRoomRef.current = null;
      setHostSnapshot(null);
      setHostConnStatus('');
    }
    if (guestRoomRef.current) {
      void guestRoomRef.current.close();
      guestRoomRef.current = null;
      setGuestSnapshot(null);
      setGuestConnStatus('');
      setGuestClientId(null);
    }
  }, []);

  useEffect(() => {
    return () => teardownAll();
  }, [teardownAll]);

  const resetBoardUi = useCallback(() => {
    setLogs([]);
    setSelectedStationId(null);
    setManualFocus(null);
    setActiveMove(null);
    setCenterFeedback(null);
    setCompletedReplay(null);
    setShowResultModal(false);
    setCameraMode('focus');
    setBanner('본사 역(주황색 표시)을 클릭해 본사를 설립하세요. (균일 230억)');
  }, []);

  // Countdown timer for human decision when turnTimeoutSec > 0
  useEffect(() => {
    if (!pendingDecision || activeTimeoutSec <= 0) {
      setTimeLeftSec(null);
      return;
    }
    setTimeLeftSec(activeTimeoutSec);
    const id = window.setInterval(() => {
      setTimeLeftSec((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [pendingDecision, activeTimeoutSec]);

  // Auto-advance 3D replay playback
  useEffect(() => {
    if (screen !== 'replay' || !replayPlaying || !replayRecord) return;
    if (replayStep >= replayRecord.actions.length) {
      setReplayPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setReplayStep((s) => Math.min(replayRecord.actions.length, s + 1));
    }, 480);
    return () => window.clearTimeout(timer);
  }, [screen, replayPlaying, replayRecord, replayStep]);

  const handleOpenReplay = useCallback(
    (rec: ReplayRecord) => {
      teardownAll();
      const map = getCityMapById(rec.mapId);
      setActiveMap(map);
      setReplayRecord(rec);
      setReplayStep(0);
      setReplayPlaying(false);
      setShowResultModal(false);
      setSelectedStationId(null);
      setManualFocus(null);
      setCameraMode('overview');
      setScreen('replay');
    },
    [teardownAll]
  );

  // ================= MODE 1: SINGLE PLAY =================
  const startSingleSession = useCallback(
    (config: GameLaunchConfig) => {
      teardownAll();
      setLaunchConfig(config);
      setSessionMode('single');
      setActiveMap(config.map);
      setActiveRoomCode(null);
      setActiveTimeoutSec(config.turnTimeoutSec);
      setScreen('game');
      resetBoardUi();

      const map = config.map;
      const seed = Math.floor(Math.random() * 9000000) + 100000;
      const playerInits: PlayerInit[] = config.slots.map((s) => ({
        id: s.id,
        name: s.name,
        color: s.color,
      }));

      const ports: PlayerPort[] = config.slots.map((slot) => {
        if (slot.kind === 'human') {
          const human = new HumanUiAdapter(slot.id, slot.name, (dec) => setPendingDecision(dec));
          humanAdapterRef.current = human;
          return human;
        }
        return new LocalAiAdapter({
          id: slot.id,
          name: slot.name,
          difficulty: slot.difficulty,
          map,
          thinkDelayMs: 320,
        });
      });

      const session = new GameSession({
        map,
        players: playerInits,
        ports,
        seed,
        rules: { ...config.rules, maxRounds: config.maxRounds },
        turnTimeoutSec: config.turnTimeoutSec,
        onTimeout: (pIdx) => {
          const msg = `⏱ [시간 초과] ${playerInits[pIdx]?.name ?? `P${pIdx + 1}`} 기본 행동으로 자동 진행`;
          setBanner(msg);
          setLogs((prev) => [msg, ...prev].slice(0, 80));
        },
        presentation: {
          onEvents: async (events, nextState) => {
            await playEventsSequentially(events, nextState, map);
          },
        },
      });

      sessionRef.current = session;
      setGameState(session.getState());
      void session
        .runToEnd()
        .then((finalState) => {
          if (finalState.phase === 'GAME_OVER') {
            const rep = buildReplayRecord({ map, state: finalState, actions: session.getActionLog() });
            saveReplayToHistory(rep);
            setCompletedReplay(rep);
            setShowResultModal(true);
          }
        })
        .catch(() => {});
    },
    [teardownAll, resetBoardUi, playEventsSequentially]
  );

  // ================= MODE 2: ONLINE HOST =================
  const handleCreateHostRoom = useCallback(
    async (params: {
      hostName: string;
      mapId: string;
      maxRounds: number;
      turnTimeoutSec: number;
      rules: Partial<RuleOptions>;
    }) => {
      teardownAll();
      hostTimeoutSecRef.current = params.turnTimeoutSec;
      const roomId = generateRoomCode();
      const clientId = generateClientId('host');
      const aiNames = pickRandomAiNames(2);
      const seats: RoomSeat[] = [
        {
          index: 0,
          id: 'seat-0',
          name: params.hostName,
          color: '#ef4444',
          kind: 'host',
          difficulty: 'medium',
          clientId,
          connected: true,
        },
        {
          index: 1,
          id: 'seat-1',
          name: '온라인 플레이어',
          color: '#f59e0b',
          kind: 'remote',
          difficulty: 'medium',
          clientId: null,
          connected: false,
        },
        {
          index: 2,
          id: 'seat-2',
          name: aiNames[0],
          color: '#22c55e',
          kind: 'local_ai',
          difficulty: 'medium',
          clientId: null,
          connected: true,
        },
        {
          index: 3,
          id: 'seat-3',
          name: aiNames[1],
          color: '#a855f7',
          kind: 'local_ai',
          difficulty: 'strong',
          clientId: null,
          connected: true,
        },
      ];

      const hostRoom = new AblyHostRoom({
        roomId,
        clientId,
        mapId: params.mapId,
        maxRounds: params.maxRounds,
        rules: params.rules,
        seats,
        callbacks: {
          onSnapshot: (snap) => setHostSnapshot(snap),
          onStatusChange: (st) => setHostConnStatus(st),
          onPlayerAction: (msg) => {
            for (const adapter of remoteAdaptersRef.current) {
              if (adapter.handleIncomingAction(msg)) break;
            }
          },
        },
      });

      hostRoomRef.current = hostRoom;
      await hostRoom.connect();
    },
    [teardownAll]
  );

  const handleUpdateHostSeats = useCallback((seats: RoomSeat[], mapId: string, maxRounds: number) => {
    hostRoomRef.current?.updateLobbyConfig({ seats, mapId, maxRounds });
  }, []);

  const handleStartHostGame = useCallback(() => {
    const hostRoom = hostRoomRef.current;
    if (!hostRoom) return;
    const snap = hostRoom.getSnapshot();
    const map = getCityMapById(snap.mapId);

    setSessionMode('host');
    setActiveMap(map);
    setActiveRoomCode(snap.roomId);
    setActiveTimeoutSec(hostTimeoutSecRef.current);
    setScreen('game');
    resetBoardUi();

    const seed = Math.floor(Math.random() * 9000000) + 100000;
    const playerInits: PlayerInit[] = snap.seats.map((s) => ({
      id: s.id,
      name: s.name,
      color: s.color,
    }));

    const remoteAdapters: RemotePlayerAdapter[] = [];
    const ports: PlayerPort[] = snap.seats.map((seat) => {
      if (seat.kind === 'host') {
        const human = new HumanUiAdapter(seat.id, seat.name, (dec) => setPendingDecision(dec));
        humanAdapterRef.current = human;
        return human;
      }
      if (seat.kind === 'remote' && seat.clientId) {
        const remote = new RemotePlayerAdapter({
          id: seat.id,
          name: seat.name,
          seatIndex: seat.index,
          targetClientId: seat.clientId,
          sendDecisionRequest: (msg) => hostRoom.sendDecisionRequest(msg),
        });
        remoteAdapters.push(remote);
        return remote;
      }
      return new LocalAiAdapter({
        id: seat.id,
        name: seat.name,
        difficulty: seat.difficulty,
        map,
        thinkDelayMs: 320,
      });
    });
    remoteAdaptersRef.current = remoteAdapters;

    const session = new GameSession({
      map,
      players: playerInits,
      ports,
      seed,
      rules: { ...snap.rules, maxRounds: snap.maxRounds },
      turnTimeoutSec: hostTimeoutSecRef.current,
      onTimeout: (pIdx) => {
        const msg = `⏱ [시간 초과] ${playerInits[pIdx]?.name ?? `P${pIdx + 1}`} 기본 행동으로 자동 진행`;
        setBanner(msg);
        setLogs((prev) => [msg, ...prev].slice(0, 80));
      },
      presentation: {
        onEvents: async (events, nextState) => {
          // Broadcast immediately so guests animate in parallel with host!
          void hostRoom.broadcastEvents(events, nextState);
          await playEventsSequentially(events, nextState, map);
        },
      },
    });

    sessionRef.current = session;
    const initState = session.getState();
    setGameState(initState);
    hostRoom.markGameStarted(initState);
    void session
      .runToEnd()
      .then((finalState) => {
        if (finalState.phase === 'GAME_OVER') {
          const rep = buildReplayRecord({ map, state: finalState, actions: session.getActionLog() });
          saveReplayToHistory(rep);
          setCompletedReplay(rep);
          setShowResultModal(true);
        }
      })
      .catch(() => {});
  }, [resetBoardUi, playEventsSequentially]);

  // ================= MODE 3: ONLINE GUEST =================
  const handleJoinRoom = useCallback(
    async (roomCode: string, playerName: string) => {
      teardownAll();
      const clientId = generateClientId('guest');
      setGuestClientId(clientId);

      const guestRoom = new AblyGuestRoom({
        roomId: roomCode,
        clientId,
        playerName,
        callbacks: {
          onStatusChange: (st) => setGuestConnStatus(st),
          onSnapshot: (snap) => {
            setGuestSnapshot(snap);
            if (snap.status === 'playing' && snap.state) {
              const map = getCityMapById(snap.mapId);
              setSessionMode('guest');
              setActiveMap(map);
              setActiveRoomCode(snap.roomId);
              setGameState(snap.state);
              setScreen('game');
            }
          },
          onGameEvents: (msg) => {
            guestPlaybackQueueRef.current = guestPlaybackQueueRef.current.then(async () => {
              const map = getCityMapById(msg.state.mapId);
              await playEventsSequentially(msg.events, msg.state, map);
            });
          },
          onDecisionRequest: (req: DecisionRequestMsg) => {
            setPendingDecision({
              view: req.view,
              legalActions: req.legalActions,
              submit: (action: PlayerAction) => {
                setPendingDecision(null);
                void guestRoom.submitAction(req.reqId, req.seatIndex, action);
              },
            });
          },
        },
      });

      guestRoomRef.current = guestRoom;
      await guestRoom.connect();
    },
    [teardownAll, playEventsSequentially]
  );

  // Keyboard shortcuts
  useEffect(() => {
    if (screen !== 'game') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowFullMap(false);
        setShowChart(false);
        setShowTradeModal(false);
        return;
      }
      if (e.key === 'm' || e.key === 'M') {
        setShowFullMap((v) => !v);
        return;
      }
      if (e.code === 'Space' && pendingDecision && !showFullMap && !showChart && !showTradeModal) {
        const roll = pendingDecision.legalActions.find((a) => a.type === 'ROLL');
        if (roll) {
          e.preventDefault();
          pendingDecision.submit(roll);
          return;
        }
        const end = pendingDecision.legalActions.find((a) => a.type === 'END_TURN');
        if (end) {
          e.preventDefault();
          pendingDecision.submit(end);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, pendingDecision, showFullMap, showChart, showTradeModal]);

  const map = activeMap;
  const legalActions = useMemo(() => pendingDecision?.legalActions ?? [], [pendingDecision]);

  const highlightStationIds = useMemo(() => {
    const set = new Set<string>();
    for (const a of legalActions) {
      if (
        a.type === 'CHOOSE_HQ' ||
        a.type === 'PUBLIC_OFFERING_BUY' ||
        (gameState?.phase === 'DEBT' && (a.type === 'MORTGAGE' || a.type === 'SELL_FACILITY'))
      ) {
        set.add(a.stationId);
      }
    }
    return set;
  }, [legalActions, gameState?.phase]);

  const isSpectatingSingle =
    sessionMode === 'single' &&
    launchConfig !== null &&
    launchConfig.slots.every((s) => s.kind === 'ai');

  const myPlayerIndex = useMemo(() => {
    if (isSpectatingSingle) return -1;
    if (sessionMode === 'guest' && guestSnapshot && guestClientId) {
      const seat = guestSnapshot.seats.find((s) => s.clientId === guestClientId);
      return seat ? seat.index : 0;
    }
    return 0;
  }, [isSpectatingSingle, sessionMode, guestSnapshot, guestClientId]);

  const replayState = useMemo(() => {
    if (screen !== 'replay' || !replayRecord || !activeMap) return null;
    return reconstructReplayState(replayRecord, activeMap, replayStep);
  }, [screen, replayRecord, activeMap, replayStep]);

  const focusTarget = useMemo<[number, number] | null>(() => {
    if (!map) return null;
    if (manualFocus) return manualFocus;
    if (!gameState || gameState.phase === 'CHOOSE_HQ') return null;
    const active = gameState.players[gameState.activePlayerIndex];
    if (active?.stationId && map.stations[active.stationId]) {
      const st = map.stations[active.stationId];
      return [st.x, st.z];
    }
    return null;
  }, [gameState, manualFocus, map]);

  const handleSelectStation = useCallback(
    (stationId: string) => {
      if (!map) return;
      setSelectedStationId(stationId);
      if (isMobile) {
        setMobileSheet('inspector');
      }
      const st = map.stations[stationId];
      if (st) {
        setCameraMode('focus');
        setManualFocus([st.x, st.z]);
        setFocusTrigger((n) => n + 1);
      }
    },
    [map, isMobile]
  );

  const handleAction = useCallback(
    (action: PlayerAction) => {
      if (!pendingDecision) return;
      setManualFocus(null);
      pendingDecision.submit(action);
    },
    [pendingDecision]
  );

  // ================= 3D REPLAY PLAYER SCREEN =================
  if (screen === 'replay' && replayRecord && activeMap && replayState) {
    const curAction = replayStep > 0 ? replayRecord.actions[replayStep - 1] : null;
    return (
      <div className="app-root">
        <div className="viewport-3d">
          <MetroScene
            map={activeMap}
            state={replayState}
            cameraMode={cameraMode}
            focusTarget={manualFocus}
            focusTrigger={focusTrigger}
            activeMove={null}
            selectedStationId={selectedStationId}
            highlightStationIds={new Set()}
            onSelectStation={handleSelectStation}
            isMobile={isMobile}
          />
        </div>
        <div className={isMobile ? 'mobile-top-shell' : ''}>
          <header className="top-bar">
            <div className="brand">
              <span className="brand-badge">▶</span>
              <div>
                <div className="brand-title">
                  {isSmallMobile ? `리플레이 · ${activeMap.name}` : `METRO MARBLE · 3D 리플레이 (${activeMap.name})`}
                </div>
                <div className="brand-sub">
                  R{replayState.round}/{replayRecord.rules.maxRounds} · {replayStep}/{replayRecord.actions.length}수
                  {!isSmallMobile && ` · 시드 #${replayRecord.seed}`}
                </div>
              </div>
            </div>
            <div className="top-actions">
              <button className="btn" onClick={() => setShowChart(true)} aria-label="주가 차트">
                {isSmallMobile ? '📈' : '주가 차트'}
              </button>
              <button
                className="btn btn-danger"
                onClick={() => {
                  setReplayPlaying(false);
                  setScreen('lobby');
                }}
              >
                {isSmallMobile ? '나가기' : '로비로 돌아가기'}
              </button>
            </div>
          </header>

          {isMobile && (
            <div className="mobile-scorebar">
              {replayState.players.map((p) => {
                const worth = getPlayerNetWorth(replayState, activeMap, p.index);
                return (
                  <div
                    key={p.id}
                    className={`mobile-score-cell ${p.bankrupt ? 'bankrupt' : ''}`}
                    style={{ borderTopColor: p.color }}
                  >
                    <div className="ms-name" style={{ color: p.color }}>
                      {p.name}
                    </div>
                    <div className="ms-cash">
                      {p.cash.toLocaleString()}
                      {activeMap.currencyUnit}
                    </div>
                    <div className="ms-worth">
                      총 {worth.toLocaleString()}
                      {activeMap.currencyUnit}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <aside className="left-hud">
          {replayState.players.map((p) => {
            const worth = getPlayerNetWorth(replayState, activeMap, p.index);
            return (
              <div key={p.id} className="player-card" style={{ borderLeftColor: p.color }}>
                <div className="player-head">
                  <span className="player-name" style={{ color: p.color }}>
                    P{p.index + 1}. {p.name}
                  </span>
                  <span className="turn-badge">{p.bankrupt ? '파산' : `정산 ${p.turnsUntilSettlement}턴`}</span>
                </div>
                <div className="player-stats">
                  <div>
                    <span className="muted">현금</span>
                    <b>
                      {p.cash.toLocaleString()}
                      {activeMap.currencyUnit}
                    </b>
                  </div>
                  <div>
                    <span className="muted">기업가치</span>
                    <b>
                      {worth.toLocaleString()}
                      {activeMap.currencyUnit}
                    </b>
                  </div>
                </div>
              </div>
            );
          })}
        </aside>

        <div className="action-dock replay-dock">
          <div className="dock-content">
            <span style={{ fontSize: 14 }}>
              🎬 {replayStep} / {replayRecord.actions.length}수
              {curAction
                ? ` · ${replayState.players[curAction.p]?.name ?? ''}: ${curAction.a.type}`
                : ' · 시작 전'}
            </span>
            <input
              type="range"
              className="replay-slider"
              min={0}
              max={replayRecord.actions.length}
              value={replayStep}
              onChange={(e) => {
                setReplayPlaying(false);
                setReplayStep(Number(e.target.value));
              }}
            />
            <div className="dock-buttons">
              <button className="btn" onClick={() => { setReplayPlaying(false); setReplayStep(0); }}>
                ⏮
              </button>
              <button
                className="btn"
                onClick={() => { setReplayPlaying(false); setReplayStep((s) => Math.max(0, s - 1)); }}
              >
                ◀
              </button>
              <button
                className="btn btn-primary"
                onClick={() => setReplayPlaying((v) => !v)}
              >
                {replayPlaying ? '⏸ 일시정지' : '▶ 자동 재생'}
              </button>
              <button
                className="btn"
                onClick={() => {
                  setReplayPlaying(false);
                  setReplayStep((s) => Math.min(replayRecord.actions.length, s + 1));
                }}
              >
                ▶
              </button>
              <button
                className="btn"
                onClick={() => { setReplayPlaying(false); setReplayStep(replayRecord.actions.length); }}
              >
                ⏭
              </button>
            </div>
          </div>
        </div>

        {showChart && (
          <ValueChartModal map={activeMap} state={replayState} onClose={() => setShowChart(false)} />
        )}
      </div>
    );
  }

  if (screen === 'lobby' || !map || !gameState) {
    return (
      <GameSetupScreen
        initialConfig={launchConfig}
        initialRoomCode={initialUrlRoom}
        onStartSingle={startSingleSession}
        hostSnapshot={hostSnapshot}
        hostConnStatus={hostConnStatus}
        onCreateHostRoom={handleCreateHostRoom}
        onUpdateHostSeats={handleUpdateHostSeats}
        onStartHostGame={handleStartHostGame}
        onCloseHostRoom={teardownAll}
        guestSnapshot={guestSnapshot}
        guestConnStatus={guestConnStatus}
        guestClientId={guestClientId}
        onJoinRoom={handleJoinRoom}
        onLeaveGuestRoom={teardownAll}
        onPlayReplay={handleOpenReplay}
      />
    );
  }

  const isHumanTurn = pendingDecision !== null;
  const rollAct = legalActions.find((a) => a.type === 'ROLL');
  const buyAct = legalActions.find((a) => a.type === 'BUY_STATION');
  const aucAct = legalActions.find((a) => a.type === 'START_AUCTION');
  const takeoverAct = legalActions.find((a) => a.type === 'TAKEOVER_STATION');
  const skipTakeoverAct = legalActions.find((a) => a.type === 'SKIP_TAKEOVER');
  const setRouteActs = legalActions.filter(
    (a): a is Extract<PlayerAction, { type: 'SET_ROUTE' }> => a.type === 'SET_ROUTE'
  );
  const endAct = legalActions.find((a) => a.type === 'END_TURN');
  const skipPubAct = legalActions.find((a) => a.type === 'PUBLIC_OFFERING_SKIP');
  const bailAct = legalActions.find((a) => a.type === 'PAY_BAIL');
  const releaseAct = legalActions.find((a) => a.type === 'USE_RELEASE_CARD');
  const bankruptAct = legalActions.find((a) => a.type === 'DECLARE_BANKRUPT');
  const bidActs = legalActions.filter((a): a is Extract<PlayerAction, { type: 'BID' }> => a.type === 'BID');
  const foldAct = legalActions.find((a) => a.type === 'FOLD_AUCTION');
  const acceptTradeAct = legalActions.find((a) => a.type === 'ACCEPT_TRADE');
  const rejectTradeAct = legalActions.find((a) => a.type === 'REJECT_TRADE');
  const canOpenTrade =
    isHumanTurn &&
    canProposeTrade(gameState, map, gameState.activePlayerIndex);

  return (
    <div className="app-root">
      <div className="viewport-3d">
        <MetroScene
          map={map}
          state={gameState}
          cameraMode={cameraMode}
          focusTarget={focusTarget}
          focusTrigger={focusTrigger}
          activeMove={activeMove}
          selectedStationId={selectedStationId}
          highlightStationIds={highlightStationIds}
          onSelectStation={handleSelectStation}
          isMobile={isMobile}
        />
      </div>

      <CenterFeedbackOverlay item={centerFeedback} />

      <div className={isMobile ? 'mobile-top-shell' : ''}>
      <header className="top-bar">
        <div className="brand">
          <img src="/favicon.svg" alt="Metro Marble" className="brand-badge-img" />
          <div>
            <div className="brand-title">
              {isSmallMobile ? map.name : `METRO MARBLE · ${map.name}`}
              {!isSmallMobile && activeRoomCode && <span className="room-pill">🌐 {activeRoomCode}</span>}
            </div>
            <div className="brand-sub">
              R{gameState.round}/{gameState.rules.maxRounds} ·{' '}
              {sessionMode === 'single'
                ? isSpectatingSingle
                  ? t('mode.spectate')
                  : t('mode.single')
                : sessionMode === 'host'
                ? t('mode.host')
                : t('mode.guest')}
              {isSmallMobile && activeRoomCode && (
                <span className="room-pill-sm">🌐 {activeRoomCode}</span>
              )}
            </div>
          </div>
        </div>

        <div className="top-actions">
          <button
            className={`btn ${cameraMode === 'focus' ? 'btn-primary' : ''}`}
            onClick={() => {
              const next: CameraMode = isMobile ? (cameraMode === 'focus' ? 'overview' : 'focus') : 'focus';
              setCameraMode(next);
              setManualFocus(null);
              setFocusTrigger((n) => n + 1);
            }}
          >
            {isSmallMobile ? (cameraMode === 'focus' ? '🎯' : '🌐') : isMobile ? (cameraMode === 'focus' ? '🎯 포커스' : '🌐 전체') : '턴 포커스'}
          </button>
          {!isMobile && (
            <button
              className={`btn ${cameraMode === 'overview' ? 'btn-primary' : ''}`}
              onClick={() => {
                setCameraMode('overview');
                setFocusTrigger((n) => n + 1);
              }}
            >
              전체 조망 3D
            </button>
          )}
          <button className="btn" onClick={() => setShowFullMap(true)} aria-label="전체 맵">
            {isSmallMobile ? (
              '🗺️'
            ) : isMobile ? (
              '🗺️ 전체 맵'
            ) : (
              <>
                전체 맵
                <kbd className="kbd-hint">M</kbd>
              </>
            )}
          </button>
          <button className="btn" onClick={() => setShowChart(true)} aria-label="주가 차트">
            {isSmallMobile ? '📈' : isMobile ? '📈 차트' : '주가 차트'}
          </button>
          {!isMobile && (
            <button
              className={`btn ${hideDesktopSidebars ? 'btn-primary' : ''}`}
              onClick={() => setHideDesktopSidebars((v) => !v)}
            >
              {hideDesktopSidebars ? '패널 보기' : '패널 숨김'}
            </button>
          )}
          {!isMobile && sessionMode === 'single' && launchConfig && (
            <button className="btn" onClick={() => startSingleSession(launchConfig)}>
              재시작
            </button>
          )}
          <button
            className="btn btn-danger"
            onClick={() => {
              if (gameState.phase === 'GAME_OVER') {
                teardownAll();
                setScreen('lobby');
              } else {
                setShowExitConfirm(true);
              }
            }}
          >
            {isSmallMobile ? '나가기' : '나가기'}
          </button>
        </div>
      </header>

      {/* Mobile & Tablet 4-Player Compact Scorebar */}
      {isMobile && (
        <div className="mobile-scorebar">
          {gameState.players.map((p) => {
            const worth = getPlayerNetWorth(gameState, map, p.index);
            const isActive = gameState.activePlayerIndex === p.index && gameState.phase !== 'CHOOSE_HQ';
            return (
              <button
                key={p.id}
                type="button"
                className={`mobile-score-cell ${isActive ? 'active' : ''} ${p.bankrupt ? 'bankrupt' : ''}`}
                style={{ borderTopColor: p.color }}
                onClick={() => {
                  if (p.stationId) handleSelectStation(p.stationId);
                }}
              >
                <div className="ms-name" style={{ color: p.color }}>
                  {p.name}
                </div>
                <div className="ms-cash">
                  {p.cash.toLocaleString()}
                  {map.currencyUnit}
                </div>
                <div className="ms-worth">
                  총 {worth.toLocaleString()}
                  {map.currencyUnit}
                </div>
              </button>
            );
          })}
        </div>
      )}
      </div>

      <div className="status-banner">
        {gameState.lastDice && (
          <span className="dice-pill">
            🎲 {gameState.lastDice[0]} + {gameState.lastDice[1]}
          </span>
        )}
        <span>{banner}</span>
      </div>

      {!hideDesktopSidebars && (
      <aside className="left-hud">
        {gameState.players.map((p) => {
          const worth = getPlayerNetWorth(gameState, map, p.index);
          const isActive = gameState.activePlayerIndex === p.index && gameState.phase !== 'CHOOSE_HQ';
          return (
            <div
              key={p.id}
              className={`player-card ${isActive ? 'active' : ''} ${p.bankrupt ? 'bankrupt' : ''}`}
              style={{ borderLeftColor: p.color }}
              onClick={() => {
                if (p.stationId) handleSelectStation(p.stationId);
              }}
            >
              <div className="player-head">
                <span className="player-name" style={{ color: p.color }}>
                  P{p.index + 1}. {p.name}
                </span>
                <span className="turn-badge">
                  {p.bankrupt ? '파산' : p.suspended ? '운행정지' : `정산 ${p.turnsUntilSettlement}턴`}
                </span>
              </div>
              <div className="player-stats">
                <div>
                  <span className="muted">현금</span>
                  <b>
                    {p.cash.toLocaleString()}
                    {map.currencyUnit}
                  </b>
                </div>
                <div>
                  <span className="muted">기업가치</span>
                  <b>
                    {worth.toLocaleString()}
                    {map.currencyUnit}
                  </b>
                </div>
              </div>
              <div className="player-foot muted">
                본사: {p.hqStationId ? map.stations[p.hqStationId].name : '미정'}
                {p.releaseCards > 0 ? ` · 재개권 ${p.releaseCards}` : ''}
              </div>
            </div>
          );
        })}

        {myPlayerIndex >= 0 && (
          <MyStationsPanel
            map={map}
            state={gameState}
            myPlayerIndex={myPlayerIndex}
            selectedStationId={selectedStationId}
            legalActions={legalActions}
            onSelectStation={handleSelectStation}
          />
        )}
      </aside>
      )}

      {!hideDesktopSidebars && (
      <aside className="right-hud">
        <CornerMinimap
          map={map}
          state={gameState}
          selectedStationId={selectedStationId}
          highlightStationIds={highlightStationIds}
          onSelectStation={handleSelectStation}
          onExpand={() => setShowFullMap(true)}
        />
        <StationInspector
          map={map}
          state={gameState}
          stationId={selectedStationId}
          legalActions={legalActions}
          onAction={handleAction}
          onFocusStation={handleSelectStation}
        />
        <div className={`panel-card log-panel ${logCollapsed ? 'collapsed' : ''}`}>
          <div className="panel-title-row">
            <span className="panel-title">실시간 운행 기록 {logs.length > 0 ? `(${logs.length})` : ''}</span>
            <button
              type="button"
              className="btn-xs"
              onClick={() => setLogCollapsed((v) => !v)}
              aria-expanded={!logCollapsed}
            >
              {logCollapsed ? '펼치기 ▾' : '접기 ▴'}
            </button>
          </div>
          {!logCollapsed && (
            <div className="log-list">
              {logs.length === 0 ? (
                <div className="muted" style={{ fontSize: 13 }}>
                  게임 시작 대기 중...
                </div>
              ) : (
                logs.map((line, i) => (
                  <div key={i} className="log-item">
                    {line}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </aside>
      )}

      {/* Mobile Quick Drawer Tabs + Slide-Up Sheet + Action Dock Stack */}
      <div className={isMobile ? 'mobile-bottom-stack' : ''}>
        {isMobile && mobileSheet !== 'none' && (
          <div className="mobile-sheet">
            <div className="mobile-sheet-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <strong>
                  {mobileSheet === 'stations'
                    ? '내 보유 역'
                    : mobileSheet === 'inspector'
                    ? '역 상세 정보'
                    : '실시간 운행 기록'}
                </strong>
                {mobileSheet === 'stations' &&
                  legalActions.filter((a) => a.type === 'BUILD_FACILITY').length > 0 && (
                    <span className="mini-tag build">
                      개발 가능 {legalActions.filter((a) => a.type === 'BUILD_FACILITY').length}
                    </span>
                  )}
              </div>
              <button className="btn-xs" onClick={() => setMobileSheet('none')}>
                ✕ 닫기
              </button>
            </div>
            <div className="mobile-sheet-body">
              {mobileSheet === 'stations' && (
                <MyStationsPanel
                  map={map}
                  state={gameState}
                  myPlayerIndex={myPlayerIndex}
                  selectedStationId={selectedStationId}
                  legalActions={legalActions}
                  onSelectStation={handleSelectStation}
                  hideHeader
                />
              )}
              {mobileSheet === 'inspector' && (
                <StationInspector
                  map={map}
                  state={gameState}
                  stationId={selectedStationId}
                  legalActions={legalActions}
                  onAction={(act) => {
                    handleAction(act);
                    setMobileSheet('none');
                  }}
                  onFocusStation={handleSelectStation}
                />
              )}
              {mobileSheet === 'logs' && (
                <div className="log-list" style={{ maxHeight: '32dvh' }}>
                  {logs.length === 0 ? (
                    <div className="muted" style={{ fontSize: 13 }}>
                      게임 시작 대기 중...
                    </div>
                  ) : (
                    logs.map((line, i) => (
                      <div key={i} className="log-item">
                        {line}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {isMobile && (
          <div className="mobile-drawer-tabs">
            {myPlayerIndex >= 0 && (
              <button
                type="button"
                className={`m-tab ${mobileSheet === 'stations' ? 'active' : ''}`}
                onClick={() => setMobileSheet((s) => (s === 'stations' ? 'none' : 'stations'))}
              >
                🚉 내 역
              </button>
            )}
            <button
              type="button"
              className={`m-tab ${mobileSheet === 'inspector' ? 'active' : ''}`}
              onClick={() => setMobileSheet((s) => (s === 'inspector' ? 'none' : 'inspector'))}
            >
              ℹ️ 역 상세
            </button>
            <button
              type="button"
              className={`m-tab ${mobileSheet === 'logs' ? 'active' : ''}`}
              onClick={() => setMobileSheet((s) => (s === 'logs' ? 'none' : 'logs'))}
            >
              📋 기록
            </button>
          </div>
        )}

      <div className="action-dock">
        {gameState.phase === 'GAME_OVER' ? (
          <div className="dock-content">
            <strong>
              🏆 게임 종료! 우승: {gameState.players[gameState.winnerOrder[0]]?.name} (
              {getPlayerNetWorth(gameState, map, gameState.winnerOrder[0]).toLocaleString()}
              {map.currencyUnit})
            </strong>
            {completedReplay && (
              <button className="btn btn-primary btn-lg" onClick={() => setShowResultModal(true)}>
                🏆 결과 / 리플레이 보기
              </button>
            )}
            <button
              className="btn btn-lg"
              onClick={() => {
                teardownAll();
                setScreen('lobby');
              }}
            >
              로비로 돌아가기
            </button>
          </div>
        ) : !isHumanTurn ? (
          <div className="dock-content muted">
            {isSpectatingSingle ? '👁️ AI 관전 중 · ' : '⏳ '}
            {gameState.players[gameState.activePlayerIndex]?.name} 차례 진행 중...
          </div>
        ) : gameState.phase === 'CHOOSE_HQ' ? (
          <div className="dock-content">
            <span>
              🏢 본사 후보 역을 선택하세요 (균일 {gameState.rules.hqPrice}
              {map.currencyUnit}):
            </span>
            <div className="dock-buttons">
              {legalActions
                .filter((a): a is Extract<PlayerAction, { type: 'CHOOSE_HQ' }> => a.type === 'CHOOSE_HQ')
                .map((a) => (
                  <button key={a.stationId} className="btn btn-primary" onClick={() => handleAction(a)}>
                    {map.stations[a.stationId].name}
                  </button>
                ))}
            </div>
          </div>
        ) : gameState.phase === 'PUBLIC_OFFERING' ? (
          (() => {
            const selectedPubBuy = selectedStationId
              ? legalActions.find(
                  (a): a is Extract<PlayerAction, { type: 'PUBLIC_OFFERING_BUY' }> =>
                    a.type === 'PUBLIC_OFFERING_BUY' && a.stationId === selectedStationId
                )
              : undefined;
            const selectedPrice = selectedPubBuy
              ? getCurrentPrice(gameState, map, selectedPubBuy.stationId)
              : 0;
            return (
              <div className="dock-content">
                {selectedPubBuy ? (
                  <span>
                    📢 정산일 공모 · <b>{map.stations[selectedPubBuy.stationId].name}</b> (
                    {selectedPrice}
                    {map.currencyUnit})
                  </span>
                ) : (
                  <span>📢 정산일 공모! 지도에서 주황색 미분양 역을 클릭하세요.</span>
                )}
                <div className="dock-buttons">
                  {selectedPubBuy && (
                    <button
                      className="btn btn-success btn-lg"
                      onClick={() => handleAction(selectedPubBuy)}
                    >
                      {map.stations[selectedPubBuy.stationId].name} 공모 인수 ({selectedPrice}
                      {map.currencyUnit})
                    </button>
                  )}
                  {skipPubAct && (
                    <button className="btn btn-lg" onClick={() => handleAction(skipPubAct)}>
                      공모 건너뛰기
                    </button>
                  )}
                </div>
              </div>
            );
          })()
        ) : gameState.phase === 'BUY_OR_AUCTION' && gameState.pendingBuyStationId ? (
          <div className="dock-content">
            <span>
              🚉 <b>{map.stations[gameState.pendingBuyStationId].name}</b> (
              {getCurrentPrice(gameState, map, gameState.pendingBuyStationId)}
              {map.currencyUnit})
            </span>
            <div className="dock-buttons">
              {buyAct && (
                <button className="btn btn-success btn-lg" onClick={() => handleAction(buyAct)}>
                  운영권 인수 ({getCurrentPrice(gameState, map, gameState.pendingBuyStationId)}
                  {map.currencyUnit})
                </button>
              )}
              {aucAct && (
                <button className="btn btn-warn btn-lg" onClick={() => handleAction(aucAct)}>
                  입찰로 넘기기
                </button>
              )}
            </div>
          </div>
        ) : gameState.phase === 'AUCTION' && gameState.auction ? (
          <div className="dock-content">
            <span>
              🔨 <b>{map.stations[gameState.auction.stationId].name}</b> 입찰 · 현재가:{' '}
              <b>
                {gameState.auction.highestBidder !== null
                  ? `${gameState.auction.currentBid}${map.currencyUnit} (${gameState.players[gameState.auction.highestBidder].name})`
                  : `없음 (최소 10${map.currencyUnit})`}
              </b>
            </span>
            <div className="dock-buttons">
              {bidActs.map((b) => (
                <button key={b.amount} className="btn btn-primary" onClick={() => handleAction(b)}>
                  {b.amount}
                  {map.currencyUnit} 입찰
                </button>
              ))}
              {foldAct && (
                <button className="btn btn-danger" onClick={() => handleAction(foldAct)}>
                  포기
                </button>
              )}
            </div>
          </div>
        ) : gameState.phase === 'TAKEOVER_OFFER' && gameState.pendingTakeoverStationId ? (
          (() => {
            const stId = gameState.pendingTakeoverStationId;
            const st = map.stations[stId];
            const cell = gameState.cells[stId];
            const ownerName = cell?.ownerIndex !== null ? gameState.players[cell.ownerIndex]?.name ?? '' : '';
            const cost = getTakeoverCost(gameState, map, stId);
            return (
              <div className="dock-content">
                <span>
                  {t('dock.takeoverTitle', { station: st.name, owner: ownerName })}
                </span>
                <div className="dock-buttons">
                  {takeoverAct && (
                    <button className="btn btn-warn btn-lg" onClick={() => handleAction(takeoverAct)}>
                      {t('dock.takeoverBuy', { cost: cost.toLocaleString(), unit: map.currencyUnit })}
                    </button>
                  )}
                  {skipTakeoverAct && (
                    <button className="btn btn-lg" onClick={() => handleAction(skipTakeoverAct)}>
                      {t('dock.takeoverSkip')}
                    </button>
                  )}
                </div>
              </div>
            );
          })()
        ) : gameState.phase === 'TRADE_OFFER' && gameState.pendingTrade ? (
          <div className="dock-content">
            <span>
              {t('dock.tradeOfferTitle', {
                proposer: gameState.players[gameState.pendingTrade.proposerIndex]?.name ?? '',
              })}
            </span>
            <div className="dock-buttons">
              {acceptTradeAct && (
                <button className="btn btn-success btn-lg" onClick={() => handleAction(acceptTradeAct)}>
                  {t('dock.tradeAccept')}
                </button>
              )}
              {rejectTradeAct && (
                <button className="btn btn-danger btn-lg" onClick={() => handleAction(rejectTradeAct)}>
                  {t('dock.tradeReject')}
                </button>
              )}
            </div>
          </div>
        ) : gameState.phase === 'DEBT' && gameState.debt ? (
          (() => {
            const debtor = gameState.players[gameState.debt.debtorIndex];
            const shortage = Math.max(0, gameState.debt.amount - (debtor?.cash ?? 0));
            const mortActs = legalActions.filter(
              (a): a is Extract<PlayerAction, { type: 'MORTGAGE' }> => a.type === 'MORTGAGE'
            );
            const sellActs = legalActions.filter(
              (a): a is Extract<PlayerAction, { type: 'SELL_FACILITY' }> => a.type === 'SELL_FACILITY'
            );
            const hasLiquidation = mortActs.length > 0 || sellActs.length > 0;
            return (
              <div className="dock-content">
                {timeLeftSec !== null && (
                  <span className={`timer-pill ${timeLeftSec <= 10 ? 'urgent' : ''}`}>⏱ {timeLeftSec}초</span>
                )}
                <span style={{ color: '#fcd34d' }}>
                  ⚠️ 빚 청산 ({debtReason(gameState.debt.reason, map)}) · 부족액{' '}
                  <b>
                    {shortage}
                    {map.currencyUnit}
                  </b>
                </span>
                <div className="dock-buttons">
                  {sellActs.slice(0, 4).map((a) => {
                    const st = map.stations[a.stationId];
                    const refund = Math.floor((st.deed?.houseCost ?? 0) / 2);
                    return (
                      <button key={`sell-${a.stationId}`} className="btn btn-warn" onClick={() => handleAction(a)}>
                        📉 {st.name} 시설 매각 (+{refund}
                        {map.currencyUnit})
                      </button>
                    );
                  })}
                  {mortActs.slice(0, 5).map((a) => {
                    const st = map.stations[a.stationId];
                    const mv = getMortgageValue(map, a.stationId);
                    return (
                      <button key={`mort-${a.stationId}`} className="btn btn-primary" onClick={() => handleAction(a)}>
                        🏦 {st.name} 담보 대출 (+{mv}
                        {map.currencyUnit})
                      </button>
                    );
                  })}
                  {bankruptAct && (
                    <button
                      className={hasLiquidation ? 'btn btn-xs btn-danger-subtle' : 'btn btn-danger btn-lg'}
                      onClick={() => handleAction(bankruptAct)}
                      title={hasLiquidation ? '먼저 위 담보 대출이나 시설 매각으로 파산을 막을 수 있습니다' : undefined}
                    >
                      파산 선언
                    </button>
                  )}
                </div>
              </div>
            );
          })()
        ) : (
          <div className="dock-content">
            {timeLeftSec !== null && (
              <span className={`timer-pill ${timeLeftSec <= 10 ? 'urgent' : ''}`}>⏱ {timeLeftSec}초</span>
            )}
            {rollAct && setRouteActs.length > 0 && (() => {
              const activeP = gameState.players[gameState.activePlayerIndex];
              const curLine = map.lines.find((l) => l.id === activeP.lineId);
              const nextStop = (lineId: string, dir: 1 | -1) => {
                const ln = map.lines.find((l) => l.id === lineId);
                if (!ln || !activeP.stationId) return '';
                const i = ln.stations.indexOf(activeP.stationId);
                if (i === -1) return '';
                const ni = ln.isLoop
                  ? (i + dir + ln.stations.length) % ln.stations.length
                  : i + dir;
                const stId = ln.stations[ni];
                return stId ? map.stations[stId]?.name ?? stId : '';
              };
              return (
                <div className="route-picker-bar">
                  <span className="muted" style={{ fontSize: 12 }}>{t('dock.routeSelect')}</span>
                  <span
                    className="route-pill current"
                    style={{ borderColor: curLine?.color ?? '#38bdf8' }}
                  >
                    <span className="dot" style={{ background: curLine?.color ?? '#38bdf8' }} />
                    {curLine?.name ?? activeP.lineId} → {nextStop(activeP.lineId, activeP.dir)}
                  </span>
                  {setRouteActs.map((act) => {
                    const ln = map.lines.find((l) => l.id === act.lineId);
                    return (
                      <button
                        key={`${act.lineId}:${act.dir}`}
                        type="button"
                        className="route-pill"
                        style={{ borderColor: ln?.color ?? '#64748b' }}
                        onClick={() => handleAction(act)}
                      >
                        <span className="dot" style={{ background: ln?.color ?? '#64748b' }} />
                        {ln?.name ?? act.lineId} → {nextStop(act.lineId, act.dir)}
                      </button>
                    );
                  })}
                </div>
              );
            })()}
            <div className="dock-buttons">
              {releaseAct && (
                <button className="btn btn-success btn-lg" onClick={() => handleAction(releaseAct)}>
                  운행 재개권 사용
                </button>
              )}
              {bailAct && (
                <button className="btn btn-warn btn-lg" onClick={() => handleAction(bailAct)}>
                  정지 해제 ({gameState.rules.bailAmount}
                  {map.currencyUnit})
                </button>
              )}
              {canOpenTrade && (
                <button
                  type="button"
                  className="btn btn-lg"
                  onClick={() => setShowTradeModal(true)}
                >
                  {t('dock.tradeBtn')}
                </button>
              )}
              {rollAct && (
                <button className="btn btn-primary btn-lg" onClick={() => handleAction(rollAct)}>
                  {t('dock.rollDice')}
                  {!isMobile && <kbd className="kbd-hint">Space</kbd>}
                </button>
              )}
              {endAct && (
                <button className="btn btn-success btn-lg" onClick={() => handleAction(endAct)}>
                  {t('dock.endTurn')}
                  {!isMobile && <kbd className="kbd-hint">Space</kbd>}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      </div>

      {showFullMap && (
        <FullMapOverlay
          map={map}
          state={gameState}
          selectedStationId={selectedStationId}
          highlightStationIds={highlightStationIds}
          onSelectStation={handleSelectStation}
          onClose={() => setShowFullMap(false)}
        />
      )}
      {showChart && (
        <ValueChartModal map={map} state={gameState} onClose={() => setShowChart(false)} />
      )}
      {showTradeModal && canOpenTrade && (
        <TradeProposeModal
          map={map}
          state={gameState}
          proposerIndex={gameState.activePlayerIndex}
          onSubmit={(act) => handleAction(act)}
          onClose={() => setShowTradeModal(false)}
        />
      )}
      {gameState.phase === 'TRADE_OFFER' && isHumanTurn && gameState.pendingTrade && (
        <TradeResponseModal
          map={map}
          state={gameState}
          offer={gameState.pendingTrade}
          onAccept={() => handleAction({ type: 'ACCEPT_TRADE' })}
          onReject={() => handleAction({ type: 'REJECT_TRADE' })}
        />
      )}
      {showResultModal && completedReplay && (
        <GameOverModal
          map={map}
          replay={completedReplay}
          onOpenChart={() => {
            setShowResultModal(false);
            setShowChart(true);
          }}
          onStartReplay={handleOpenReplay}
          onBackToLobby={() => {
            teardownAll();
            setScreen('lobby');
          }}
          onClose={() => setShowResultModal(false)}
        />
      )}
      {showExitConfirm && (
        <div className="modal-backdrop" onClick={() => setShowExitConfirm(false)}>
          <div className="modal-card confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3>경기를 나가시겠어요?</h3>
                <p className="muted" style={{ wordBreak: 'keep-all' }}>
                  진행 중인 경기(R{gameState.round}/{gameState.rules.maxRounds})는 저장되지 않고 종료됩니다.
                </p>
              </div>
            </div>
            <div className="result-actions">
              <button className="btn btn-primary" onClick={() => setShowExitConfirm(false)}>
                계속 플레이
              </button>
              <button
                className="btn btn-danger"
                onClick={() => {
                  setShowExitConfirm(false);
                  teardownAll();
                  setScreen('lobby');
                }}
              >
                로비로 나가기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
