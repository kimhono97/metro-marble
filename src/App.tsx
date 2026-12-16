import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CityMapSpec,
  DomainEvent,
  GameSession,
  GameState,
  PlayerAction,
  PlayerInit,
  PlayerPort,
  PlayerView,
  ReplayActionEntry,
  ReplayAwardId,
  ReplayRecord,
  RuleOptions,
  analyzeReplayHighlights,
  buildReplayRecord,
  canProposeTrade,
  getCurrentPrice,
  getMortgageValue,
  getPlayerNetWorth,
  getTakeoverCost,
  reconstructReplayState,
  replayStepStationId,
  toUtcDateKey,
} from './core';
import { LocalAiAdapter } from './ai/localAi';
import { getCityMapById } from './maps';
import { HumanUiAdapter, PendingHumanDecision } from './ui/adapters/humanUiAdapter';
import { UiIcon } from './ui/icons';
import {
  ActiveTrainMove,
  CameraMode,
  MetroScene,
  STEP_DURATION_SEC,
} from './ui/scene/MetroScene';
import { boardPingKind, eventFocusStations, type BoardPing, type EventFrameApi } from './ui/scene/eventFraming';
import { CornerMinimap, FullMapOverlay } from './ui/overview/FullMapOverlay';
import { StationInspector } from './ui/hud/StationInspector';
import { ValueChartModal } from './ui/hud/ValueChartModal';
import { CenterFeedbackItem, CenterFeedbackOverlay } from './ui/hud/CenterFeedbackOverlay';
import { AWARD_LABEL_KEY, GameOverModal } from './ui/hud/GameOverModal';
import { MyStationsPanel, SeatPill } from './ui/hud/MyStationsPanel';
import { TradeProposeModal, TradeResponseModal } from './ui/hud/TradeModal';
import { AudioControlButton } from './ui/hud/AudioControlButton';
import { GraphicsControlButton } from './ui/hud/GraphicsControlButton';
import { MobileToolsMenu } from './ui/hud/MobileToolsMenu';
import { useTopBarFit } from './ui/hud/useTopBarFit';
import { FirstTimeHintCard, useFirstTimeHints } from './ui/hud/FirstTimeHints';
import { describeBuyCandidate } from './ui/hud/buyInfo';
import { BgmStyle, soundEngine } from './audio/soundEngine';
import { bgmThemesToPrefetch, selectBgmTheme } from './audio/bgmFlow';
import { saveReplayToHistory } from './storage/replayStorage';
import {
  dailyResultFromReplay,
  getDailyStreak,
  loadDailyStore,
  recordDailyResult,
} from './storage/dailyStorage';
import type { DailyOutcome } from './ui/hud/GameOverModal';
import { saveRecentRoomCode } from './storage/recentRoomStorage';
import {
  GameLaunchConfig,
  GameSetupScreen,
  LobbyView,
  pickRandomAiNames,
} from './ui/lobby/GameSetupScreen';
import type { OnlineRole, OnlineRoom, OnlineRoomDeps } from './multiplayer/onlineRoom';
import type { RoomTransport } from './multiplayer/transport';
import { diffRoomSnapshots } from './multiplayer/roomEvents';
import { getRoomClientId } from './storage/roomClientStorage';
import {
  LocaleCode,
  formatCurrency,
  formatSuspendReason,
  getLocalizedCard,
  getLocalizedCurrencyUnit,
  getLocalizedLineName,
  getLocalizedStationName,
  translate,
  useI18n,
} from './i18n';
import { RoomSeat, RoomSnapshot, generateClientId, generateRoomCode } from './multiplayer/protocol';
import { lineViewAt } from './ui/lineSegments';
import { isAiOnlyAuction, shouldCollapseAuctionBid, summarizeAuction } from './ui/auctionPacing';
import { RouteModeIcon } from './ui/transitModes';

// The manual holds every locale's full text; load it only when it is opened (initial bundle budget)
const GameManualModal = React.lazy(() =>
  import('./ui/hud/GameManualModal').then((m) => ({ default: m.GameManualModal }))
);
// Spotlight tutorial (P-005): loaded only when the user starts the tutorial (0 initial bundle cost)
const TutorialController = React.lazy(() => import('./ui/tutorial/TutorialController'));

type AblyRoomModule = typeof import('./multiplayer/ablyRoom');
let ablyRoomModulePromise: Promise<AblyRoomModule> | null = null;

/** Loads the Ably room module (and the Ably SDK) on demand; single-player never pays for it. */
function loadAblyRoomModule(): Promise<AblyRoomModule> {
  if (!ablyRoomModulePromise) {
    ablyRoomModulePromise = import('./multiplayer/ablyRoom').catch((err: unknown) => {
      ablyRoomModulePromise = null; // allow a retry after a failed (e.g. offline) chunk load
      throw err;
    });
  }
  return ablyRoomModulePromise;
}

function formatEventLine(
  ev: DomainEvent,
  state: GameState,
  map: CityMapSpec,
  locale: LocaleCode
): string | null {
  const pName = (idx: number) => state.players[idx]?.name ?? `P${idx + 1}`;
  const stName = (id: string) => getLocalizedStationName(map.stations[id], locale) || id;
  const lnName = (id: string) =>
    getLocalizedLineName(map.lines.find((l) => l.id === id), locale) || id;
  const fmt = (n: number, showSign = false) => formatCurrency(n, map, locale, { showSign });

  switch (ev.type) {
    case 'START_ORDER_BONUS':
      return translate(locale, 'event.startOrderBonus', {
        player: pName(ev.playerIndex),
        order: ev.order,
        amount: fmt(ev.amount),
      });
    case 'HQ_CHOSEN':
      return translate(locale, 'event.hqChosen', {
        player: pName(ev.playerIndex),
        station: stName(ev.stationId),
        price: fmt(ev.price),
        unit: '',
      });
    case 'SETTLEMENT_PAID':
      return translate(locale, 'event.settlementPaid', {
        player: pName(ev.playerIndex),
        amount: fmt(ev.amount),
        unit: '',
      });
    case 'CARD_DRAWN': {
      const cardSpec = map.cards.find((c) => c.id === ev.cardId);
      const locCard = getLocalizedCard(cardSpec, locale);
      const deckLabel = translate(locale, ev.deck === 'news' ? 'event.deck.news' : 'event.deck.notice');
      const delta = ev.cashDelta ? ` ${fmt(ev.cashDelta, true)}` : '';
      return translate(locale, 'event.cardDrawn', {
        player: pName(ev.playerIndex),
        deck: deckLabel,
        title: locCard.title || ev.title,
        delta,
      });
    }
    case 'PUBLIC_OFFERING_BOUGHT':
      return translate(locale, 'event.publicOfferingBought', {
        player: pName(ev.playerIndex),
        station: stName(ev.stationId),
        price: fmt(ev.price),
        unit: '',
      });
    case 'DICE_ROLLED':
      return translate(locale, 'event.diceRolled', {
        player: pName(ev.playerIndex),
        d1: ev.dice[0],
        d2: ev.dice[1],
        sum: ev.dice[0] + ev.dice[1],
        doubleTag: ev.isDouble ? translate(locale, 'event.doubleTag') : '',
      });
    case 'TRAIN_MOVED':
      return translate(locale, 'event.trainMoved', {
        player: pName(ev.playerIndex),
        station: stName(ev.toStationId),
      });
    case 'ROUTE_CHANGED':
      return translate(locale, 'event.routeChanged', {
        player: pName(ev.playerIndex),
        line: lnName(ev.lineId),
      });
    case 'STATION_BOUGHT':
      return translate(locale, 'event.stationBought', {
        player: pName(ev.playerIndex),
        station: stName(ev.stationId),
        price: fmt(ev.price),
        unit: '',
      });
    case 'STATION_TAKEN_OVER':
      return translate(locale, 'event.stationTakenOver', {
        buyer: pName(ev.buyerIndex),
        prevOwner: pName(ev.prevOwnerIndex),
        station: stName(ev.stationId),
        price: fmt(ev.price),
        unit: '',
      });
    case 'AUCTION_STARTED':
      return translate(locale, 'event.auctionStarted', {
        station: stName(ev.stationId),
        player: pName(ev.initiatorIndex),
      });
    case 'AUCTION_BID':
      return translate(locale, 'event.auctionBid', {
        player: pName(ev.playerIndex),
        amount: fmt(ev.amount),
        unit: '',
      });
    case 'AUCTION_ENDED':
      return ev.winnerIndex !== null
        ? translate(locale, 'event.auctionWon', {
            player: pName(ev.winnerIndex),
            station: stName(ev.stationId),
            price: fmt(ev.price),
            unit: '',
          })
        : translate(locale, 'event.auctionNoSale', { station: stName(ev.stationId) });
    case 'RENT_PAID':
      return translate(locale, 'event.rentPaid', {
        payer: pName(ev.payerIndex),
        owner: pName(ev.ownerIndex),
        amount: fmt(ev.amount),
        unit: '',
        station: stName(ev.stationId),
      });
    case 'FACILITY_BUILT':
      return translate(locale, 'event.facilityBuilt', {
        player: pName(ev.playerIndex),
        station: stName(ev.stationId),
        level:
          ev.newLevel === 5
            ? translate(locale, 'level.complex')
            : translate(locale, 'level.facility', { level: ev.newLevel }),
        cost: fmt(ev.cost),
        unit: '',
      });
    case 'STATION_MORTGAGED':
      return translate(locale, 'event.mortgaged', {
        player: pName(ev.playerIndex),
        station: stName(ev.stationId),
        amount: fmt(ev.amount),
        unit: '',
      });
    case 'TRADE_PROPOSED':
      return translate(locale, 'event.tradeProposed', {
        proposer: pName(ev.proposerIndex),
        target: pName(ev.targetIndex),
      });
    case 'TRADE_ACCEPTED': {
      const giveParts = [
        ...ev.offerStations.map((id) => stName(id)),
        ...(ev.offerCash > 0 ? [fmt(ev.offerCash)] : []),
      ];
      const getParts = [
        ...ev.requestStations.map((id) => stName(id)),
        ...(ev.requestCash > 0 ? [fmt(ev.requestCash)] : []),
      ];
      return translate(locale, 'event.tradeAccepted', {
        proposer: pName(ev.proposerIndex),
        target: pName(ev.targetIndex),
        summary: `${giveParts.join('+') || '-'} ⇄ ${getParts.join('+') || '-'}`,
      });
    }
    case 'TRADE_REJECTED':
      return translate(locale, 'event.tradeRejected', {
        proposer: pName(ev.proposerIndex),
        target: pName(ev.targetIndex),
      });
    case 'SUSPENDED':
      return translate(locale, 'event.suspended', {
        player: pName(ev.playerIndex),
        reason: formatSuspendReason(ev.reason, map, locale),
      });
    case 'PLAYER_BANKRUPT':
      return translate(locale, 'event.bankrupt', { player: pName(ev.playerIndex) });
    case 'GAME_ENDED':
      return translate(locale, 'event.gameEnded', { winner: pName(ev.ranking[0]) });
    default:
      return null;
  }
}

function buildFeedbackForEvent(
  ev: DomainEvent,
  state: GameState,
  map: CityMapSpec,
  id: number,
  locale: LocaleCode
): CenterFeedbackItem | null {
  const player = (idx: number) => state.players[idx];
  const stName = (stId: string) => getLocalizedStationName(map.stations[stId], locale) || stId;
  const fmt = (n: number, showSign = false) => formatCurrency(n, map, locale, { showSign });
  const unit = getLocalizedCurrencyUnit(map, locale);

  switch (ev.type) {
    case 'DICE_ROLLED': {
      const p = player(ev.playerIndex);
      return {
        id,
        kind: 'dice',
        actorName: p.name,
        actorColor: p.color,
        title: ev.isDouble
          ? translate(locale, 'event.doubleTag').trim()
          : `${ev.dice[0]} + ${ev.dice[1]} = ${ev.dice[0] + ev.dice[1]}`,
        dice: ev.dice,
        isDouble: ev.isDouble,
      };
    }
    case 'CARD_DRAWN': {
      const p = player(ev.playerIndex);
      const cardSpec = map.cards.find((c) => c.id === ev.cardId);
      const locCard = getLocalizedCard(cardSpec, locale);
      const deckLabel = translate(locale, ev.deck === 'news' ? 'event.deck.news' : 'event.deck.notice');
      return {
        id,
        kind: 'card',
        actorName: `${p.name} · ${deckLabel}`,
        actorColor: p.color,
        title: `「${locCard.title || ev.title}」`,
        subtitle: locCard.text || ev.text,
        amountText: ev.cashDelta ? fmt(ev.cashDelta, true) : undefined,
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
        title: translate(locale, 'feedback.settlement'),
        amountText: fmt(ev.amount, true),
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
        title: `${stName(ev.stationId)} · ${translate(
          locale,
          ev.type === 'PUBLIC_OFFERING_BOUGHT' ? 'feedback.publicOffering' : 'feedback.stationBought'
        )}`,
        amountText: fmt(-ev.price),
        positive: false,
      };
    }
    case 'STATION_TAKEN_OVER': {
      const buyer = player(ev.buyerIndex);
      const prevOwner = player(ev.prevOwnerIndex);
      return {
        id,
        kind: 'auction',
        actorName: `${buyer.name} → ${prevOwner.name}`,
        actorColor: buyer.color,
        icon: 'takeover',
        title: `${translate(locale, 'feedback.stationTakenOver')} ${stName(ev.stationId)}`,
        amountText: fmt(-ev.price),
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
        title: `${stName(ev.stationId)} · ${translate(locale, 'feedback.rentPaid')}`,
        amountText: fmt(-ev.amount),
        positive: false,
      };
    }
    case 'AUCTION_STARTED': {
      const init = player(ev.initiatorIndex);
      return {
        id,
        kind: 'auction',
        actorName: init.name,
        actorColor: '#f59e0b',
        title: translate(locale, 'event.auctionStarted', {
          station: stName(ev.stationId),
          player: init.name,
        }),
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
        actorName: b.name,
        actorColor: b.color,
        title: translate(locale, 'event.auctionBid', {
          player: b.name,
          amount: fmt(ev.amount),
          unit: '',
        }),
        auctionVisual: {
          stage: 'bid',
          stationName: stName(ev.stationId),
          bidAmount: ev.amount,
          bidText: fmt(ev.amount),
          currencyUnit: unit,
        },
      };
    }
    case 'AUCTION_ENDED': {
      if (ev.winnerIndex === null) {
        return {
          id,
          kind: 'auction',
          actorName: stName(ev.stationId),
          actorColor: '#64748b',
          title: translate(locale, 'event.auctionNoSale', { station: stName(ev.stationId) }),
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
        icon: 'auction',
        title: `${stName(ev.stationId)} · ${translate(locale, 'feedback.auctionWon')}`,
        auctionVisual: {
          stage: 'won',
          stationName: stName(ev.stationId),
          bidAmount: ev.price,
          bidText: fmt(ev.price),
          currencyUnit: unit,
        },
      };
    }
    case 'FACILITY_BUILT': {
      const p = player(ev.playerIndex);
      const lvLabel =
        ev.newLevel === 5
          ? translate(locale, 'level.complex')
          : translate(locale, 'level.facility', { level: ev.newLevel });
      return {
        id,
        kind: 'build',
        actorName: p.name,
        actorColor: p.color,
        title: `${stName(ev.stationId)} · ${lvLabel}`,
        amountText: fmt(-ev.cost),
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
        icon: 'suspended',
        title: translate(locale, 'feedback.suspended'),
        subtitle: formatSuspendReason(ev.reason, map, locale),
      };
    }
    case 'TRADE_PROPOSED': {
      const p = player(ev.proposerIndex);
      const tgt = player(ev.targetIndex);
      const noneTxt = translate(locale, 'trade.none');
      const leftSummary =
        [
          ...ev.offerStations.map((s) => stName(s)),
          ...(ev.offerCash > 0 ? [fmt(ev.offerCash)] : []),
        ].join(' + ') || noneTxt;
      const rightSummary =
        [
          ...ev.requestStations.map((s) => stName(s)),
          ...(ev.requestCash > 0 ? [fmt(ev.requestCash)] : []),
        ].join(' + ') || noneTxt;
      return {
        id,
        kind: 'trade',
        actorName: `${p.name} → ${tgt.name}`,
        actorColor: '#38bdf8',
        icon: 'trade',
        title: translate(locale, 'trade.title'),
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
      const noneTxt = translate(locale, 'trade.none');
      const leftSummary =
        [
          ...ev.offerStations.map((s) => stName(s)),
          ...(ev.offerCash > 0 ? [fmt(ev.offerCash)] : []),
        ].join(' + ') || noneTxt;
      const rightSummary =
        [
          ...ev.requestStations.map((s) => stName(s)),
          ...(ev.requestCash > 0 ? [fmt(ev.requestCash)] : []),
        ].join(' + ') || noneTxt;
      return {
        id,
        kind: 'trade',
        actorName: `${p.name} ⇄ ${tgt.name}`,
        actorColor: '#22c55e',
        icon: 'trade',
        title: translate(locale, 'feedback.tradeAccepted'),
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
        icon: 'trade',
        title: translate(locale, 'feedback.tradeRejected'),
        tradeVisual: {
          stage: 'rejected',
          leftName: p.name,
          leftColor: p.color,
          leftSummary: translate(locale, 'common.cancel'),
          rightName: tgt.name,
          rightColor: tgt.color,
          rightSummary: translate(locale, 'dock.tradeReject'),
        },
      };
    }
    default:
      return null;
  }
}

export function App() {
  const { t, locale, debtReason, stationName, lineName, zoneName, mapName, money } = useI18n();
  const localeRef = useRef<LocaleCode>(locale);
  useEffect(() => {
    localeRef.current = locale;
  }, [locale]);

  const initialUrlRoom = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('room')?.trim().toUpperCase() || '';
  }, []);

  const [screen, setScreen] = useState<'lobby' | 'game' | 'replay'>('lobby');
  const [sessionMode, setSessionMode] = useState<'single' | 'host' | 'guest'>('single');
  const [launchConfig, setLaunchConfig] = useState<GameLaunchConfig | null>(null);
  const [activeMap, setActiveMap] = useState<CityMapSpec | null>(null);

  // In-game music style (P-009): flow follows the game through three acts, or one act is held
  const [bgmStyle, setBgmStyle] = useState<BgmStyle>(() => soundEngine.getPrefs().bgmStyle);
  const bgmStyleRef = useRef(bgmStyle);
  bgmStyleRef.current = bgmStyle;
  useEffect(() => soundEngine.subscribe((p) => setBgmStyle(p.bgmStyle)), []);

  // Manage lobby & city-themed BGM lifecycle cleanly across screens
  useEffect(() => {
    if (screen === 'lobby') {
      soundEngine.startBgm({ theme: 'lobby' });
    } else if ((screen === 'game' || screen === 'replay') && activeMap) {
      // Start on the act the style begins with (act A for flow) so HQ choice already has the score;
      // the act-flow effect below then crossfades as the game moves on
      const opening = activeMap.bgm?.url ? null : selectBgmTheme(activeMap.bgm, bgmStyleRef.current, null);
      soundEngine.startBgm(opening ? { theme: opening } : activeMap.bgm ?? { theme: 'default' });
      // Keep only this city's rendered loops (and the lobby's) to bound memory
      const bgm = activeMap.bgm;
      soundEngine.retainBgmCache(['lobby', ...(bgm ? [bgm.theme, ...Object.values(bgm.acts ?? {})] : [])]);
    } else {
      soundEngine.stopBgm();
    }
  }, [screen, activeMap]);
  const [activeRoomCode, setActiveRoomCode] = useState<string | null>(null);
  const [activeTimeoutSec, setActiveTimeoutSec] = useState<number>(0);
  const [timeLeftSec, setTimeLeftSec] = useState<number | null>(null);
  const [completedReplay, setCompletedReplay] = useState<ReplayRecord | null>(null);
  const [dailyOutcome, setDailyOutcome] = useState<DailyOutcome | null>(null);
  const [showResultModal, setShowResultModal] = useState<boolean>(false);

  // 3D Replay viewer state
  const [replayRecord, setReplayRecord] = useState<ReplayRecord | null>(null);
  const [replayStep, setReplayStep] = useState<number>(0);
  const [replayPlaying, setReplayPlaying] = useState<boolean>(false);
  const [replaySpeed, setReplaySpeed] = useState<number>(1);
  const [showReplayResult, setShowReplayResult] = useState<boolean>(false);
  const hostTimeoutSecRef = useRef<number>(45);

  // Online Host state
  const [hostSnapshot, setHostSnapshot] = useState<RoomSnapshot | null>(null);
  const [hostConnStatus, setHostConnStatus] = useState<string>('');
  const roomGenerationRef = useRef(0);

  // Online Guest state
  const [guestSnapshot, setGuestSnapshot] = useState<RoomSnapshot | null>(null);
  const [guestConnStatus, setGuestConnStatus] = useState<string>('');

  // Shared online room (host or guest; a guest may take over as host, P-006)
  const onlineRoomRef = useRef<OnlineRoom | null>(null);
  const onlineSnapshotRef = useRef<RoomSnapshot | null>(null);
  const onlineInGameRef = useRef(false);
  const [onlineSnapshot, setOnlineSnapshot] = useState<RoomSnapshot | null>(null);
  const [onlineClientId, setOnlineClientId] = useState<string | null>(null);

  // Mobile & Tablet responsive state
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 900px)').matches : false
  );
  const [isSmallMobile, setIsSmallMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  );
  const [mobileSheet, setMobileSheet] = useState<'none' | 'stations' | 'inspector' | 'logs'>('none');
  const [hideDesktopSidebars, setHideDesktopSidebars] = useState<boolean>(false);
  /** Tutorial: board station the coach card currently asks the player to tap */
  const [tutorialMapStationId, setTutorialMapStationId] = useState<string | null>(null);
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
  const [showManual, setShowManual] = useState(false);
  const [selectedStationId, setSelectedStationId] = useState<string | null>(null);
  const [manualFocus, setManualFocus] = useState<[number, number] | null>(null);
  const [activeMove, setActiveMove] = useState<ActiveTrainMove | null>(null);
  const [centerFeedback, setCenterFeedback] = useState<CenterFeedbackItem | null>(null);
  const [isPlayingEvents, setIsPlayingEvents] = useState(false);
  const playingEventsDepthRef = useRef(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [banner, setBanner] = useState<string>('');
  const [pendingDecision, setPendingDecision] = useState<PendingHumanDecision | null>(null);
  const hints = useFirstTimeHints();
  // Spotlight tutorial (P-005)
  const [tutorialActive, setTutorialActive] = useState(false);
  const [tutorialStepIndex, setTutorialStepIndex] = useState(0);
  const [tutorialPrepareSeq, setTutorialPrepareSeq] = useState(0);
  const [tutorialResetSeq, setTutorialResetSeq] = useState(0);
  const [lobbyView, setLobbyView] = useState<LobbyView>('hub');
  /** Assigned each render once the viewer's seat is known; called for every played event */
  const hintEventRef = useRef<((ev: DomainEvent) => void) | null>(null);
  const [gameState, setGameState] = useState<GameState | null>(null);
  const gameStateRef = useRef<GameState | null>(null);
  gameStateRef.current = gameState;
  /** ISS-111: the camera's event framing, and markers for board events off screen */
  const frameApiRef = useRef<EventFrameApi | null>(null);
  const [boardPings, setBoardPings] = useState<BoardPing[]>([]);
  const boardPingSeqRef = useRef(0);
  /** Assigned each render: did a person on this device make this seat's decisions (no framing for their own moves) */
  const isLocalDeciderRef = useRef<(seat: number) => boolean>(() => false);

  const sessionRef = useRef<GameSession | null>(null);
  const humanAdaptersRef = useRef<HumanUiAdapter[]>([]);
  const [lastLocalHumanIndex, setLastLocalHumanIndex] = useState<number>(0);
  const feedbackSeqRef = useRef(0);
  const feedbackTimerRef = useRef<number | null>(null);
  const moveSeqRef = useRef(0);
  /** Seat indices played by a local AI (single play slots, or online `local_ai` seats) */
  const aiSeatsRef = useRef<ReadonlySet<number>>(new Set());
  /** ISS-106: bids of the current auction played without showing them, and the last amount shown */
  const auctionPaceRef = useRef({ collapsedBids: 0, shownBid: 0 });
  /** Local AIs answer at once in an auction only local AIs are still in (ISS-106) */
  const skipAiThinkDelay = useCallback(
    (view: PlayerView) => view.phase === 'AUCTION' && isAiOnlyAuction(view.auction, aiSeatsRef.current),
    []
  );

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
      playingEventsDepthRef.current += 1;
      setIsPlayingEvents(true);
      try {
      const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));
      // Who owned what before this batch, to find the stations a bankruptcy gives back (ISS-111)
      const ownersBefore: Record<string, number | null> = {};
      for (const [id, cell] of Object.entries((gameStateRef.current ?? nextState).cells)) ownersBefore[id] = cell.ownerIndex;
      for (const ev of events) {
        hintEventRef.current?.(ev);
        if (ev.type === 'AUCTION_STARTED') {
          auctionPaceRef.current = { collapsedBids: 0, shownBid: 0 };
        } else if (ev.type === 'AUCTION_BID') {
          // ISS-106: nobody watching is still in the bidding, so play the AI raises instantly
          // and summarise them at the hammer instead of showing each one
          if (shouldCollapseAuctionBid(ev.playerIndex, nextState.auction, aiSeatsRef.current)) {
            auctionPaceRef.current.collapsedBids += 1;
            continue;
          }
          auctionPaceRef.current.shownBid = ev.amount;
        }
        const curLoc = localeRef.current;
        const line = formatEventLine(ev, nextState, map, curLoc);
        if (line) {
          setBanner(line);
          setLogs((prev) => [line, ...prev].slice(0, 80));
        }

        if (ev.type === 'DICE_ROLLED') {
          soundEngine.playSfx('dice');
          if (ev.isDouble) {
            window.setTimeout(() => soundEngine.playSfx('double'), 340);
          }
          const fb = buildFeedbackForEvent(ev, nextState, map, ++feedbackSeqRef.current, curLoc);
          if (fb) showFeedback(fb, 950);
          await delay(650);
          continue;
        }

        if (ev.type === 'SETTLEMENT_PAID' || ev.type === 'CARD_DRAWN') {
          soundEngine.playSfx(ev.type === 'SETTLEMENT_PAID' ? 'cashIn' : 'card');
          const fb = buildFeedbackForEvent(ev, nextState, map, ++feedbackSeqRef.current, curLoc);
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
          const steps = ev.path.length - 1;
          for (let s = 0; s < Math.min(steps, 14); s++) {
            window.setTimeout(
              () => soundEngine.playSfx('trainStep', { pitchOffset: (s % 5) * 0.6 }),
              Math.round(s * STEP_DURATION_SEC * 1000)
            );
          }
          const animDuration = steps * STEP_DURATION_SEC * 1000 + 240;
          window.setTimeout(
            () => soundEngine.playSfx('arrive', { cityId: map.id }),
            Math.max(80, animDuration - 180)
          );
          await delay(animDuration);
          continue;
        }

        // ISS-111: an event off screen (someone else's build, offering, trade, bankruptcy) pulls the
        // camera back to show it next to the focused player before the board changes, and gets
        // a marker on the minimap and at the screen edge
        const located = eventFocusStations(ev, ownersBefore);
        if (located && !(located.actor >= 0 && isLocalDeciderRef.current(located.actor))) {
          const kind = boardPingKind(ev);
          const colorSeat =
            ev.type === 'PLAYER_BANKRUPT' ? ev.playerIndex : ev.type === 'TRADE_ACCEPTED' ? ev.proposerIndex : located.actor;
          const color = nextState.players[colorSeat]?.color ?? '#facc15';
          if (kind) {
            const added = located.stations.map((stationId) => ({ key: ++boardPingSeqRef.current, stationId, color, kind }));
            const keys = new Set(added.map((p) => p.key));
            setBoardPings((prev) => [...prev, ...added].slice(-12));
            window.setTimeout(() => setBoardPings((prev) => prev.filter((p) => !keys.has(p.key))), 3400);
          }
          if (located.mode === 'frame') {
            const points = located.stations.flatMap((id) => (map.stations[id] ? [{ x: map.stations[id].x, z: map.stations[id].z }] : []));
            const wait = frameApiRef.current?.frame(points) ?? 0;
            if (wait > 0) await delay(wait);
          }
        }

        // Play event-matched SFX for post-arrival & interactive events
        switch (ev.type) {
          case 'HQ_CHOSEN':
          case 'STATION_BOUGHT':
          case 'PUBLIC_OFFERING_BOUGHT':
            soundEngine.playSfx('buy');
            break;
          case 'STATION_TAKEN_OVER':
            soundEngine.playSfx('auctionWon');
            break;
          case 'RENT_PAID':
            soundEngine.playSfx('cashOut');
            break;
          case 'FACILITY_BUILT':
            soundEngine.playSfx(ev.newLevel === 5 ? 'complex' : 'build', {
              pitchOffset: ev.newLevel,
            });
            break;
          case 'STATION_MORTGAGED':
          case 'FACILITY_SOLD':
            soundEngine.playSfx('cashIn');
            break;
          case 'STATION_REDEEMED':
            soundEngine.playSfx('cashOut');
            break;
          case 'AUCTION_STARTED':
            soundEngine.playSfx('auctionStart');
            break;
          case 'AUCTION_BID':
            soundEngine.playSfx('auctionBid', {
              pitchOffset: Math.min(8, Math.floor(ev.amount / 80)),
            });
            break;
          case 'AUCTION_ENDED':
            soundEngine.playSfx(ev.winnerIndex !== null ? 'auctionWon' : 'tradeReject');
            break;
          case 'TRADE_PROPOSED':
            soundEngine.playSfx('tradeOffer');
            break;
          case 'TRADE_ACCEPTED':
            soundEngine.playSfx('tradeAccept');
            break;
          case 'TRADE_REJECTED':
            soundEngine.playSfx('tradeReject');
            break;
          case 'SUSPENDED':
            soundEngine.playSfx('suspend');
            break;
          case 'PLAYER_BANKRUPT':
            soundEngine.playSfx('bankrupt');
            break;
          case 'GAME_ENDED':
            soundEngine.playSfx('victory');
            break;
        }

        const fb = buildFeedbackForEvent(ev, nextState, map, ++feedbackSeqRef.current, curLoc);
        let collapsedSummary = false;
        if (ev.type === 'AUCTION_ENDED') {
          const pace = auctionPaceRef.current;
          const result = nextState.lastAuctionResult;
          if (fb && pace.collapsedBids > 0 && result?.stationId === ev.stationId) {
            const { bids, bidders } = summarizeAuction(result.history);
            fb.subtitle = translate(curLoc, 'feedback.auctionSummary', { bids, bidders });
            if (fb.auctionVisual && ev.winnerIndex !== null) {
              // Count up from the last bid shown, or from the opening bid when none was shown
              const opening = result.history.find((h) => h.type === 'bid')?.amount ?? 0;
              fb.auctionVisual.countFrom = pace.shownBid > 0 ? pace.shownBid : opening;
              fb.auctionVisual.formatAmount = (n) => formatCurrency(n, map, curLoc);
            }
            collapsedSummary = true;
          }
          auctionPaceRef.current = { collapsedBids: 0, shownBid: 0 };
        }
        if (fb) {
          setGameState(nextState);
          if (collapsedSummary) {
            showFeedback(fb, 2000);
            await delay(1450);
            continue;
          }
          const isFast =
            ev.type === 'AUCTION_BID' || ev.type === 'TRADE_PROPOSED' || ev.type === 'TRADE_REJECTED';
          const isHighlight =
            ev.type === 'AUCTION_ENDED' || ev.type === 'TRADE_ACCEPTED' || ev.type === 'PLAYER_BANKRUPT';
          showFeedback(fb, isFast ? 750 : ev.type === 'PLAYER_BANKRUPT' ? 1850 : isHighlight ? 1550 : 1250);
          await delay(isFast ? 460 : ev.type === 'PLAYER_BANKRUPT' ? 1400 : isHighlight ? 1050 : 820);
        }
      }
      setGameState(nextState);
      } finally {
        playingEventsDepthRef.current = Math.max(0, playingEventsDepthRef.current - 1);
        if (playingEventsDepthRef.current === 0) {
          setIsPlayingEvents(false);
        }
      }
    },
    [showFeedback]
  );

  const teardownAll = useCallback(() => {
    // Invalidate any room create/join still awaiting the lazily loaded Ably module.
    roomGenerationRef.current += 1;
    sessionRef.current?.abort();
    for (const h of humanAdaptersRef.current) h.cancel();
    humanAdaptersRef.current = [];
    sessionRef.current = null;
    setPendingDecision(null);
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }
    if (onlineRoomRef.current) {
      void onlineRoomRef.current.close();
      onlineRoomRef.current = null;
    }
    onlineSnapshotRef.current = null;
    onlineInGameRef.current = false;
    setOnlineSnapshot(null);
    setOnlineClientId(null);
    setHostSnapshot(null);
    setHostConnStatus('');
    setGuestSnapshot(null);
    setGuestConnStatus('');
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
    playingEventsDepthRef.current = 0;
    setIsPlayingEvents(false);
    setCompletedReplay(null);
    setShowResultModal(false);
    setCameraMode('focus');
    setBanner(translate(localeRef.current, 'banner.chooseHqStart'));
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
    const intervalMs = Math.max(80, Math.round(480 / replaySpeed));
    const timer = window.setTimeout(() => {
      setReplayStep((s) => Math.min(replayRecord.actions.length, s + 1));
    }, intervalMs);
    return () => window.clearTimeout(timer);
  }, [screen, replayPlaying, replayRecord, replayStep, replaySpeed]);

  /** Replay step whose camera a highlight jump set; any other step follows the play (ISS-113) */
  const replayHeldStepRef = useRef<number | null>(null);

  const focusReplayHighlightStep = useCallback(
    (rec: ReplayRecord, map: CityMapSpec, step: number) => {
      const clampedStep = Math.max(0, Math.min(step, rec.actions.length));
      // This step keeps the highlight's own camera; the next step goes back to following the play
      replayHeldStepRef.current = clampedStep;
      setReplayStep(clampedStep);
      setReplayPlaying(false);
      setShowReplayResult(false);

      if (clampedStep <= 0) {
        setSelectedStationId(null);
        setManualFocus(null);
        setCameraMode('overview');
        return;
      }

      const hl = analyzeReplayHighlights(rec, map);
      let stationId: string | null = null;
      let sfx: 'cashOut' | 'auctionWon' | 'victory' | null = null;
      if (hl.biggestRent && hl.biggestRent.step === clampedStep) {
        stationId = hl.biggestRent.stationId;
        sfx = 'cashOut';
      } else if (hl.turningPoint && hl.turningPoint.step === clampedStep) {
        if (hl.turningPoint.kind === 'biggestAuction') {
          stationId = hl.turningPoint.stationId;
          sfx = 'auctionWon';
        } else {
          const stAtStep = reconstructReplayState(rec, map, clampedStep);
          stationId = stAtStep.players[hl.turningPoint.leaderIndex]?.stationId ?? null;
          sfx = 'victory';
        }
      }

      const st = stationId ? map.stations[stationId] : undefined;
      if (st && stationId) {
        setSelectedStationId(stationId);
        setManualFocus([st.x, st.z]);
        setCameraMode('focus');
        setFocusTrigger((n) => n + 1);
      } else {
        setSelectedStationId(null);
        setManualFocus(null);
        setCameraMode('overview');
      }
      if (sfx) {
        soundEngine.unlock();
        soundEngine.playSfx(sfx);
      }
    },
    []
  );

  const handleOpenReplay = useCallback(
    (rec: ReplayRecord, initialStep = 0) => {
      teardownAll();
      const map = getCityMapById(rec.mapId);
      setActiveMap(map);
      setReplayRecord(rec);
      setShowResultModal(false);
      setScreen('replay');
      focusReplayHighlightStep(rec, map, initialStep);
    },
    [teardownAll, focusReplayHighlightStep]
  );

  // ================= MODE 1: SINGLE PLAY =================
  const startSingleSession = useCallback(
    (config: GameLaunchConfig, resumeActions?: readonly ReplayActionEntry[]) => {
      teardownAll();
      setLaunchConfig(config);
      setSessionMode('single');
      setActiveMap(config.map);
      setActiveRoomCode(null);
      setActiveTimeoutSec(config.turnTimeoutSec);
      setScreen('game');
      resetBoardUi();

      const map = config.map;
      const seed = config.seed ?? Math.floor(Math.random() * 9000000) + 100000;
      // Daily challenge (P-004): official only when started on its own UTC date
      const daily = config.daily
        ? { ...config.daily, practice: config.daily.date !== toUtcDateKey(Date.now()) }
        : undefined;
      setDailyOutcome(null);
      const playerInits: PlayerInit[] = config.slots.map((s) => ({
        id: s.id,
        name: s.name,
        color: s.color,
      }));

      const humanAdapters: HumanUiAdapter[] = [];
      const firstHumanIdx = config.slots.findIndex((s) => s.kind === 'human');
      setLastLocalHumanIndex(firstHumanIdx >= 0 ? firstHumanIdx : 0);

      const ports: PlayerPort[] = config.slots.map((slot) => {
        if (slot.kind === 'human') {
          const human = new HumanUiAdapter(slot.id, slot.name, (dec) => {
            if (dec) setLastLocalHumanIndex(dec.view.deciderIndex);
            setPendingDecision(dec);
          });
          humanAdapters.push(human);
          return human;
        }
        return new LocalAiAdapter({
          id: slot.id,
          name: slot.name,
          difficulty: slot.difficulty,
          map,
          thinkDelayMs: config.isTutorial ? 80 : 320,
          skipThinkDelay: skipAiThinkDelay,
        });
      });
      humanAdaptersRef.current = humanAdapters;
      aiSeatsRef.current = new Set(config.slots.flatMap((s, i) => (s.kind === 'human' ? [] : [i])));

      const session = new GameSession({
        map,
        players: playerInits,
        ports,
        seed,
        rules: { ...config.rules, maxRounds: config.maxRounds },
        turnTimeoutSec: config.turnTimeoutSec,
        resume: resumeActions ? { actions: [...resumeActions] } : undefined,
        onTimeout: (pIdx) => {
          const msg = translate(localeRef.current, 'event.timeoutAuto', {
            player: playerInits[pIdx]?.name ?? `P${pIdx + 1}`,
          });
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
          if (finalState.phase === 'GAME_OVER' && !config.isTutorial) {
            const rep = buildReplayRecord({ map, state: finalState, actions: session.getActionLog(), daily });
            saveReplayToHistory(rep);
            if (daily) {
              const result = dailyResultFromReplay(rep, 0);
              if (!daily.practice && result) {
                const first = !loadDailyStore()[daily.date];
                const store = recordDailyResult(daily.date, result);
                setDailyOutcome({ official: true, first, streak: getDailyStreak(store, daily.date) });
              } else {
                setDailyOutcome({ official: false, first: false, streak: 0 });
              }
            }
            setCompletedReplay(rep);
            setShowResultModal(true);
          }
        })
        .catch(() => {});
    },
    [teardownAll, resetBoardUi, playEventsSequentially, skipAiThinkDelay]
  );

  // ================= ONLINE ROOMS (host and guests share one controller, P-006) =================
  /** Adds a connection message to the live log, and to the banner when everyone should notice */
  const announceOnline = useCallback((text: string, banner: boolean) => {
    setLogs((prev) => [text, ...prev].slice(0, 80));
    if (banner) setBanner(text);
  }, []);

  const buildOnlineDeps = useCallback(
    (transport: RoomTransport, roomId: string, playerName: string, initialRole: OnlineRole): OnlineRoomDeps => {
      // Remembered only once the host answers, so a mistyped code never becomes the "recent room".
      let recentRoomSaved = initialRole === 'host';
      return {
        transport,
        roomId,
        appVersion: __APP_VERSION__,
        playerName,
        getMap: getCityMapById,
        makeLocalPort: (seat) => {
          const human = new HumanUiAdapter(seat.id, seat.name, (dec) => setPendingDecision(dec));
          humanAdaptersRef.current = [human];
          return human;
        },
        makeAiPort: (seat, map, difficulty) =>
          new LocalAiAdapter({
            id: seat.id,
            name: seat.name,
            difficulty,
            map,
            thinkDelayMs: 320,
            skipThinkDelay: skipAiThinkDelay,
          }),
        presentEvents: (events, state, map) => playEventsSequentially(events, state, map),
        formatRemoteName: (seatIndex) =>
          translate(localeRef.current, 'lobby.seat.remoteFallback', { n: seatIndex + 1 }),
        callbacks: {
          onSnapshot: (snap, role) => {
            if (!recentRoomSaved) {
              recentRoomSaved = true;
              saveRecentRoomCode(snap.roomId);
            }
            const prev = onlineSnapshotRef.current;
            onlineSnapshotRef.current = snap;
            aiSeatsRef.current = new Set(snap.seats.flatMap((s, i) => (s.kind === 'local_ai' ? [i] : [])));
            setOnlineSnapshot(snap);
            for (const change of diffRoomSnapshots(prev, snap)) {
              // Our own takeover is announced by the becameHost notice instead
              if (change.code === 'hostChanged' && snap.hostClientId === transport.clientId) continue;
              announceOnline(
                translate(localeRef.current, `online.change.${change.code}`, { name: change.name }),
                change.code === 'hostChanged'
              );
            }
            if (role === 'host') setHostSnapshot(snap);
            else setGuestSnapshot(snap);
            if (role === 'guest' && snap.status === 'playing' && snap.state && !onlineInGameRef.current) {
              onlineInGameRef.current = true;
              setSessionMode('guest');
              setActiveMap(getCityMapById(snap.mapId));
              setActiveRoomCode(snap.roomId);
              setActiveTimeoutSec(snap.turnTimeoutSec ?? 0);
              resetBoardUi();
              setGameState(snap.state);
              setScreen('game');
            }
          },
          onDecisionRequest: (msg, submit) => {
            setPendingDecision({
              view: msg.view,
              legalActions: msg.legalActions,
              submit: (action: PlayerAction) => {
                setPendingDecision(null);
                submit(action);
              },
            });
          },
          onRoleChange: (role) => {
            setSessionMode(role);
            // A request from the previous host (or our own session's) is void after a handover
            setPendingDecision(null);
            if (role === 'guest') {
              for (const h of humanAdaptersRef.current) h.cancel();
              humanAdaptersRef.current = [];
            }
          },
          onNotice: (notice) => {
            if (notice.code === 'stateRebuildMismatch') {
              console.warn('[P-006] Rebuilt state differs from the last received state; continuing from the move list.');
              return;
            }
            announceOnline(translate(localeRef.current, `online.notice.${notice.code}`), true);
            if (notice.code === 'gameEndedNoHost') {
              const record = onlineRoomRef.current?.buildReplay();
              if (record) {
                saveReplayToHistory(record);
                setCompletedReplay(record);
                setShowResultModal(true);
              }
            }
          },
          onGameOver: (record) => {
            saveReplayToHistory(record);
            setCompletedReplay(record);
            setShowResultModal(true);
          },
          onStatusChange: (st) => (initialRole === 'host' ? setHostConnStatus(st) : setGuestConnStatus(st)),
          onTimeout: (pIdx) => {
            const msg = translate(localeRef.current, 'event.timeoutAuto', {
              player: onlineSnapshotRef.current?.seats[pIdx]?.name ?? `P${pIdx + 1}`,
            });
            setBanner(msg);
            setLogs((prev) => [msg, ...prev].slice(0, 80));
          },
        },
      };
    },
    [announceOnline, playEventsSequentially, resetBoardUi, skipAiThinkDelay]
  );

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
      const clientId = getRoomClientId(roomId, () => generateClientId('host'));
      setOnlineClientId(clientId);
      const aiNames = pickRandomAiNames(2, localeRef.current, getCityMapById(params.mapId));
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
          name: translate(localeRef.current, 'lobby.seat.remoteDefault'),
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

      const generation = roomGenerationRef.current;
      let ablyRoom: AblyRoomModule;
      try {
        ablyRoom = await loadAblyRoomModule();
      } catch {
        if (generation === roomGenerationRef.current) setHostConnStatus('failed');
        return;
      }
      if (generation !== roomGenerationRef.current) return; // closed or replaced while loading

      const transport = new ablyRoom.AblyTransport(roomId, clientId);
      const room = ablyRoom.OnlineRoom.host(buildOnlineDeps(transport, roomId, params.hostName, 'host'), {
        mapId: params.mapId,
        maxRounds: params.maxRounds,
        rules: params.rules,
        turnTimeoutSec: params.turnTimeoutSec,
        seats,
      });
      onlineRoomRef.current = room;
      await room.connect();
    },
    [teardownAll, buildOnlineDeps]
  );

  const handleUpdateHostSeats = useCallback((seats: RoomSeat[], mapId: string, maxRounds: number) => {
    onlineRoomRef.current?.updateLobbyConfig({ seats, mapId, maxRounds });
  }, []);

  const handleStartHostGame = useCallback(() => {
    const room = onlineRoomRef.current;
    const snap = room?.getSnapshot();
    if (!room || !snap || room.getRole() !== 'host') return;
    setSessionMode('host');
    setActiveMap(getCityMapById(snap.mapId));
    setActiveRoomCode(snap.roomId);
    setActiveTimeoutSec(hostTimeoutSecRef.current);
    setScreen('game');
    resetBoardUi();
    onlineInGameRef.current = true;
    setGameState(room.startGame());
  }, [resetBoardUi]);

  const handleJoinRoom = useCallback(
    async (roomCode: string, playerName: string) => {
      teardownAll();
      const code = roomCode.trim().toUpperCase();
      // Same device + same room code → same clientId, so a reload gets the seat back
      const clientId = getRoomClientId(code, () => generateClientId('guest'));
      setOnlineClientId(clientId);

      const generation = roomGenerationRef.current;
      let ablyRoom: AblyRoomModule;
      try {
        ablyRoom = await loadAblyRoomModule();
      } catch {
        if (generation === roomGenerationRef.current) setGuestConnStatus('failed');
        return;
      }
      if (generation !== roomGenerationRef.current) return; // left or replaced while loading

      const transport = new ablyRoom.AblyTransport(code, clientId);
      const room = ablyRoom.OnlineRoom.guest(buildOnlineDeps(transport, code, playerName, 'guest'));
      onlineRoomRef.current = room;
      await room.connect();
    },
    [teardownAll, buildOnlineDeps]
  );

  // Set below once the offering candidates are known; read by the arrow-key shortcut
  const cycleOfferRef = useRef<((dir: 1 | -1) => boolean) | null>(null);

  // Keyboard shortcuts
  useEffect(() => {
    if (screen !== 'game') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        (e.key === 'ArrowLeft' || e.key === 'ArrowRight') &&
        !showFullMap &&
        !showChart &&
        !showTradeModal &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement)
      ) {
        // Settlement offering: step through the candidate stations (reading direction follows the locale)
        const rtl = document.documentElement.dir === 'rtl';
        const forward = (e.key === 'ArrowRight') !== rtl;
        if (cycleOfferRef.current?.(forward ? 1 : -1)) e.preventDefault();
        return;
      }
      if (e.key === 'Escape') {
        setShowFullMap(false);
        setShowChart(false);
        setShowTradeModal(false);
        return;
      }
      if (tutorialActive) return;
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
  }, [screen, pendingDecision, showFullMap, showChart, showTradeModal, tutorialActive]);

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

  // Settlement offering candidates in board order (the loop line first, then the other lines)
  const offerCandidateIds = useMemo(() => {
    const ids = legalActions
      .filter((a): a is Extract<PlayerAction, { type: 'PUBLIC_OFFERING_BUY' }> => a.type === 'PUBLIC_OFFERING_BUY')
      .map((a) => a.stationId);
    if (ids.length < 2 || !map) return ids;
    const order = new Map<string, number>();
    const loop = map.lines.find((l) => l.id === map.loopLineId);
    const lines = loop ? [loop, ...map.lines.filter((l) => l !== loop)] : map.lines;
    for (const line of lines) {
      for (const id of line.stations) if (!order.has(id)) order.set(id, order.size);
    }
    return [...ids].sort((a, b) => (order.get(a) ?? Infinity) - (order.get(b) ?? Infinity));
  }, [legalActions, map]);

  const localHumanIndices = useMemo(() => {
    if (sessionMode !== 'single' || !launchConfig) return [];
    return launchConfig.slots
      .map((s, idx) => (s.kind === 'human' ? idx : -1))
      .filter((idx) => idx >= 0);
  }, [sessionMode, launchConfig]);

  const isSpectatingSingle =
    sessionMode === 'single' &&
    launchConfig !== null &&
    localHumanIndices.length === 0;

  const isHotSeat =
    sessionMode === 'single' &&
    (localHumanIndices.length >= 2 ||
      (localHumanIndices.length === 1 && localHumanIndices[0] !== 0));

  const myPlayerIndex = useMemo(() => {
    if (isSpectatingSingle) return -1;
    if ((sessionMode === 'guest' || sessionMode === 'host') && onlineSnapshot && onlineClientId) {
      const seat = onlineSnapshot.seats.find((s) => s.clientId === onlineClientId);
      return seat ? seat.index : 0;
    }
    if (sessionMode === 'single') {
      if (pendingDecision) return pendingDecision.view.deciderIndex;
      if (gameState && localHumanIndices.includes(gameState.activePlayerIndex)) {
        return gameState.activePlayerIndex;
      }
      if (localHumanIndices.includes(lastLocalHumanIndex)) return lastLocalHumanIndex;
      return localHumanIndices[0] ?? 0;
    }
    return 0;
  }, [
    isSpectatingSingle,
    sessionMode,
    onlineSnapshot,
    onlineClientId,
    pendingDecision,
    gameState,
    localHumanIndices,
    lastLocalHumanIndex,
  ]);

  // Desktop top bar: 0 full labels · 1 icon + short label · 2 icons only, picked so it stays on one row (ISS-070)
  const topBarRef = useRef<HTMLElement>(null);
  const topBarLevel = useTopBarFit(
    topBarRef,
    screen === 'game' && !isMobile,
    2,
    [locale, map?.id, sessionMode, activeRoomCode, isSpectatingSingle, hideDesktopSidebars, !!launchConfig].join('|')
  );
  const compactTopBar = topBarLevel >= 1;
  const iconTopBar = topBarLevel >= 2;

  /** Online seat state next to a player's name: dropped, or played by the stand-in AI (P-006) */
  const renderSeatNetBadge = (seatIndex: number, compact = false) => {
    if (sessionMode === 'single' || !onlineSnapshot || onlineSnapshot.status !== 'playing') return null;
    const seat = onlineSnapshot.seats[seatIndex];
    if (!seat || seat.kind === 'local_ai') return null;
    const delegated = !!seat.delegated;
    if (seat.connected && !delegated) return null;
    const label = t(delegated ? 'online.badge.delegated' : 'online.badge.disconnected');
    return (
      <span
        className={`seat-net-badge ${delegated ? 'delegated' : 'offline'}`}
        title={label}
        aria-label={compact ? label : undefined}
      >
        <UiIcon name={delegated ? 'standIn' : 'offline'} pos={compact ? 'solo' : 'lead'} />
        {!compact && label}
      </span>
    );
  };

  isLocalDeciderRef.current = (seat: number) =>
    sessionMode === 'single' ? localHumanIndices.includes(seat) : seat === myPlayerIndex;

  // First-time hints: events that involve the viewer (any seat while spectating)...
  const isViewerSeat = (p: number) =>
    isSpectatingSingle || p === myPlayerIndex || localHumanIndices.includes(p);
  hintEventRef.current = (ev: DomainEvent) => {
    switch (ev.type) {
      case 'ROUTE_CHANGED':
        if (isViewerSeat(ev.playerIndex)) hints.trigger('transfer');
        break;
      case 'RENT_PAID':
        if (isViewerSeat(ev.payerIndex) || isViewerSeat(ev.ownerIndex)) hints.trigger('rent');
        break;
      case 'SETTLEMENT_PAID':
        if (isViewerSeat(ev.playerIndex)) hints.trigger('settlement');
        break;
      case 'CARD_DRAWN':
        if (isViewerSeat(ev.playerIndex)) hints.trigger('card');
        break;
      // Spectators never see the decision docks, so explain those from the AI's actions
      case 'HQ_CHOSEN':
        if (isSpectatingSingle) hints.trigger('hq');
        break;
      case 'STATION_BOUGHT':
      case 'AUCTION_STARTED':
        if (isSpectatingSingle) hints.trigger('buy');
        break;
      case 'FACILITY_BUILT':
        if (isSpectatingSingle) hints.trigger('build');
        break;
    }
  };

  // ...and decisions the viewer is about to make
  const hintPhase = pendingDecision ? gameState?.phase : undefined;
  const canBuildNow = legalActions.some((a) => a.type === 'BUILD_FACILITY');
  useEffect(() => {
    if (hintPhase === 'CHOOSE_HQ') hints.trigger('hq');
    if (hintPhase === 'BUY_OR_AUCTION') hints.trigger('buy');
    if (canBuildNow) hints.trigger('build');
  }, [hintPhase, canBuildNow, hints.trigger]);

  const replayState = useMemo(() => {
    if (screen !== 'replay' || !replayRecord || !activeMap) return null;
    return reconstructReplayState(replayRecord, activeMap, replayStep);
  }, [screen, replayRecord, activeMap, replayStep]);

  /** Where the replay camera follows: the station of the step just played (ISS-113) */
  const replayFocus = useMemo<[number, number] | null>(() => {
    if (!replayRecord || !replayState || !activeMap) return null;
    const id = replayStepStationId(replayRecord, replayState, replayStep);
    const st = id ? activeMap.stations[id] : undefined;
    return st ? [st.x, st.z] : null;
  }, [replayRecord, replayState, activeMap, replayStep]);

  // Each new step (playback, step buttons, scrubbing) drops a highlight or station-click focus and
  // follows the play again; going back to the start shows the whole board as when the replay opens
  useEffect(() => {
    if (screen !== 'replay') return;
    if (replayHeldStepRef.current === replayStep) return;
    replayHeldStepRef.current = null;
    setManualFocus(null);
    setCameraMode(replayStep > 0 ? 'focus' : 'overview');
  }, [screen, replayStep]);

  const replayHighlights = useMemo(() => {
    if (screen !== 'replay' || !replayRecord || !activeMap) return null;
    return analyzeReplayHighlights(replayRecord, activeMap);
  }, [screen, replayRecord, activeMap]);

  const replayAwardByPlayer = useMemo(() => {
    const m = new Map<number, ReplayAwardId>();
    if (!replayHighlights) return m;
    for (const a of replayHighlights.awards) m.set(a.playerIndex, a.award);
    return m;
  }, [replayHighlights]);

  // P-009: three-act BGM that follows the game (or holds one act, per the audio settings)
  const flowState = screen === 'replay' ? replayState : screen === 'game' ? gameState : null;
  const flowActive = !!flowState;
  const flowStarted = flowActive && flowState.phase !== 'CHOOSE_HQ';
  const flowRound = flowState?.round ?? 0;
  const flowMaxRounds = flowState?.rules.maxRounds ?? 0;
  const flowAlive = flowState ? flowState.players.filter((p) => !p.bankrupt).length : 0;
  const flowTotal = flowState?.players.length ?? 0;
  const flowTheme = useMemo(() => {
    if (!activeMap || !flowActive || activeMap.bgm?.url) return null;
    const progress = flowStarted
      ? { round: flowRound, maxRounds: flowMaxRounds, alivePlayers: flowAlive, totalPlayers: flowTotal }
      : null;
    return selectBgmTheme(activeMap.bgm, bgmStyle, progress);
    // flowState only matters through the primitives listed here (it changes on every event)
  }, [activeMap, flowActive, bgmStyle, flowStarted, flowRound, flowMaxRounds, flowAlive, flowTotal]);
  useEffect(() => {
    // Runs after the screen-level BGM effect above, so it also wins when the screen changes
    if (!flowTheme || !activeMap) return;
    soundEngine.crossfadeBgm({ theme: flowTheme });
    soundEngine.prefetchBgm(bgmThemesToPrefetch(activeMap.bgm, bgmStyle));
  }, [flowTheme, screen, activeMap, bgmStyle]);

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

  /** Select the previous / next offering candidate and fly the camera to it; false when there is none */
  const cycleOfferCandidate = useCallback(
    (dir: 1 | -1): boolean => {
      if (!map || offerCandidateIds.length === 0) return false;
      const cur = selectedStationId ? offerCandidateIds.indexOf(selectedStationId) : -1;
      const n = offerCandidateIds.length;
      const nextIdx = cur < 0 ? (dir === 1 ? 0 : n - 1) : (cur + dir + n) % n;
      const id = offerCandidateIds[nextIdx];
      // Unlike a board click, this keeps the mobile sheet closed so the board and dock stay visible
      setSelectedStationId(id);
      const st = map.stations[id];
      if (st) {
        setCameraMode('focus');
        setManualFocus([st.x, st.z]);
        setFocusTrigger((k) => k + 1);
      }
      return true;
    },
    [map, offerCandidateIds, selectedStationId]
  );
  cycleOfferRef.current = cycleOfferCandidate;

  const handleAction = useCallback(
    (action: PlayerAction) => {
      if (!pendingDecision) return;
      setManualFocus(null);
      pendingDecision.submit(action);
    },
    [pendingDecision]
  );

  const handleStartTutorial = useCallback(() => {
    teardownAll();
    setScreen('lobby');
    setTutorialStepIndex(0);
    setTutorialResetSeq((n) => n + 1);
    setTutorialActive(true);
  }, [teardownAll]);

  const handleExitTutorial = useCallback(() => {
    setTutorialActive(false);
    setTutorialStepIndex(0);
    setShowChart(false);
    setShowFullMap(false);
    setMobileSheet('none');
    teardownAll();
    setScreen('lobby');
    setTutorialResetSeq((n) => n + 1);
  }, [teardownAll]);

  const handleStartClassicAfterTutorial = useCallback(() => {
    setTutorialActive(false);
    setTutorialStepIndex(0);
    setShowChart(false);
    setShowFullMap(false);
    setMobileSheet('none');
    if (launchConfig) {
      startSingleSession({
        ...launchConfig,
        seed: undefined,
        isTutorial: false,
      });
    } else {
      teardownAll();
      setScreen('lobby');
    }
  }, [launchConfig, startSingleSession, teardownAll]);

  const handleJumpToTutorialCheckpoint = useCallback(
    (seed: number, checkpoint: readonly ReplayActionEntry[]) => {
      if (!launchConfig) return;
      setMobileSheet('none');
      startSingleSession({ ...launchConfig, seed }, checkpoint);
    },
    [launchConfig, startSingleSession]
  );

  const handleTutorialPrepareSetup = useCallback(() => {
    setTutorialPrepareSeq((n) => n + 1);
  }, []);

  /** Tutorial: fly the camera to a station without selecting it, so the player can tap it themselves */
  const handleTutorialFocusCamera = useCallback(
    (stationId: string) => {
      const st = map?.stations[stationId];
      if (st) {
        setCameraMode('focus');
        setManualFocus([st.x, st.z]);
        setFocusTrigger((n) => n + 1);
      }
    },
    [map]
  );

  const handleTutorialRevealPanels = useCallback(() => {
    setHideDesktopSidebars(false);
  }, []);

  const handleTutorialClearSelection = useCallback(() => {
    setSelectedStationId(null);
  }, []);

  const handleTutorialSelectStation = useCallback(
    (stationId: string) => {
      setSelectedStationId(stationId);
      const st = map?.stations[stationId];
      if (st) {
        setCameraMode('focus');
        setManualFocus([st.x, st.z]);
        setFocusTrigger((n) => n + 1);
      }
    },
    [map]
  );

  const handleTutorialCloseMobileSheet = useCallback(() => {
    setMobileSheet('none');
  }, []);

  const tutorialOverlayNode = tutorialActive ? (
    <React.Suspense fallback={null}>
      <TutorialController
        stepIndex={tutorialStepIndex}
        onStepIndexChange={setTutorialStepIndex}
        screen={screen}
        lobbyView={lobbyView}
        gameState={gameState}
        hasPendingDecision={pendingDecision !== null}
        isAnimatingMove={activeMove !== null}
        isShowingFeedback={centerFeedback !== null}
        isPlayingEvents={isPlayingEvents}
        showChart={showChart}
        showFullMap={showFullMap}
        onPrepareSetup={handleTutorialPrepareSetup}
        isMobile={isMobile}
        mobileSheet={mobileSheet}
        map={map}
        onFocusCamera={handleTutorialFocusCamera}
        onRevealPanels={handleTutorialRevealPanels}
        onClearSelection={handleTutorialClearSelection}
        onMapTargetChange={setTutorialMapStationId}
        onSelectStation={handleTutorialSelectStation}
        onCloseMobileSheet={handleTutorialCloseMobileSheet}
        onJumpToCheckpoint={handleJumpToTutorialCheckpoint}
        selectedStationId={selectedStationId}
        onCloseChart={() => setShowChart(false)}
        onCloseFullMap={() => setShowFullMap(false)}
        onExit={handleExitTutorial}
        onStartClassic={handleStartClassicAfterTutorial}
      />
    </React.Suspense>
  ) : null;

  // ================= 3D REPLAY PLAYER SCREEN =================
  if (screen === 'replay' && replayRecord && activeMap && replayState) {
    const curAction = replayStep > 0 ? replayRecord.actions[replayStep - 1] : null;
    const playerLabel = (idx: number) => replayRecord.players[idx]?.name ?? `P${idx + 1}`;
    const totalSteps = Math.max(1, replayRecord.actions.length);

    // Build active highlight banner & highlighted station ring whenever replayStep lands on a highlight
    let activeHighlightBanner: { icon: 'money' | 'trophy' | 'auction'; text: string } | null = null;
    let activeHighlightStationId: string | null = null;
    if (replayHighlights?.biggestRent && replayStep === replayHighlights.biggestRent.step) {
      const br = replayHighlights.biggestRent;
      activeHighlightStationId = br.stationId;
      activeHighlightBanner = {
        icon: 'money',
        text: t('gameover.biggestRent', {
          round: br.round,
          payer: playerLabel(br.payerIndex),
          owner: playerLabel(br.ownerIndex),
          station: stationName(activeMap, br.stationId),
          amount: money(br.amount, activeMap),
        }),
      };
    } else if (replayHighlights?.turningPoint && replayStep === replayHighlights.turningPoint.step) {
      const tp = replayHighlights.turningPoint;
      if (tp.kind === 'leadChange') {
        activeHighlightStationId = replayState.players[tp.leaderIndex]?.stationId ?? null;
        activeHighlightBanner = {
          icon: 'trophy',
          text: t('gameover.leadChange', {
            round: tp.round,
            leader: playerLabel(tp.leaderIndex),
            prevLeader: playerLabel(tp.prevLeaderIndex),
          }),
        };
      } else {
        activeHighlightStationId = tp.stationId;
        activeHighlightBanner = {
          icon: 'auction',
          text: t('gameover.biggestAuction', {
            round: tp.round,
            winner: playerLabel(tp.winnerIndex),
            station: stationName(activeMap, tp.stationId),
            price: money(tp.price, activeMap),
          }),
        };
      }
    }

    const highlightChips: Array<{
      key: string;
      step: number;
      icon: 'money' | 'trophy' | 'auction';
      label: string;
    }> = [];
    if (replayHighlights?.biggestRent) {
      highlightChips.push({
        key: 'rent',
        step: replayHighlights.biggestRent.step,
        icon: 'money',
        label: t('replay.chipBigHit', { round: replayHighlights.biggestRent.round }),
      });
    }
    if (
      replayHighlights?.turningPoint &&
      replayHighlights.turningPoint.step !== replayHighlights.biggestRent?.step
    ) {
      const tp = replayHighlights.turningPoint;
      highlightChips.push({
        key: tp.kind,
        step: tp.step,
        icon: tp.kind === 'leadChange' ? 'trophy' : 'auction',
        label:
          tp.kind === 'leadChange'
            ? t('replay.chipLeadChange', { round: tp.round })
            : t('replay.chipTopAuction', { round: tp.round }),
      });
    }

    return (
      <div className="app-root">
        <div className="viewport-3d">
          <MetroScene
            map={activeMap}
            state={replayState}
            cameraMode={cameraMode}
            focusTarget={manualFocus ?? replayFocus}
            focusTrigger={focusTrigger}
            activeMove={null}
            selectedStationId={selectedStationId}
            highlightStationIds={activeHighlightStationId ? new Set([activeHighlightStationId]) : new Set()}
            onSelectStation={handleSelectStation}
            isMobile={isMobile}
          />
        </div>
        <div className={isMobile ? 'mobile-top-shell' : ''}>
          <header className="top-bar">
            <div className="brand">
              <span className="brand-badge"><UiIcon name="play" pos="solo" /></span>
              <div>
                <div className="brand-title">
                  {isSmallMobile
                    ? t('replay.titleShort', { mapName: mapName(activeMap) })
                    : t('replay.titleFull', { mapName: mapName(activeMap) })}
                </div>
                <div className="brand-sub">
                  {t('replay.sub', {
                    round: replayState.round,
                    maxRounds: replayRecord.rules.maxRounds,
                    step: replayStep,
                    total: replayRecord.actions.length,
                  })}
                  {!isSmallMobile && ` · ${t('replay.seed', { seed: replayRecord.seed })}`}
                </div>
              </div>
            </div>
            <div className="top-actions">
              <button
                className="btn"
                onClick={() => setShowReplayResult(true)}
                aria-label={t('dock.viewResult')}
                title={t('dock.viewResult')}
              >
                {isSmallMobile ? <UiIcon name="trophy" pos="solo" /> : <><UiIcon name="trophy" />{t('dock.viewResult')}</>}
              </button>
              <button className="btn" onClick={() => setShowChart(true)} aria-label={t('topbar.valueChart')}>
                {isSmallMobile ? <UiIcon name="chart" pos="solo" /> : <><UiIcon name="chart" />{t('topbar.valueChart')}</>}
              </button>
              <button
                className="btn btn-danger"
                onClick={() => {
                  setReplayPlaying(false);
                  setShowReplayResult(false);
                  setScreen('lobby');
                }}
              >
                {isSmallMobile ? t('common.exit') : t('common.backToLobby')}
              </button>
            </div>
          </header>

          {isMobile && (
            <div className="mobile-scorebar">
              {replayState.players.map((p) => {
                const worth = getPlayerNetWorth(replayState, activeMap, p.index);
                const awardId = replayAwardByPlayer.get(p.index);
                return (
                  <div
                    key={p.id}
                    className={`mobile-score-cell ${p.bankrupt ? 'bankrupt' : ''}`}
                    style={{ borderTopColor: p.color }}
                  >
                    <div className="ms-name" style={{ color: p.color }}>
                      {p.name}
                    </div>
                    {awardId && <div className="ms-award">{t(AWARD_LABEL_KEY[awardId])}</div>}
                    <div className="ms-cash">{money(p.cash, activeMap)}</div>
                    <div className="ms-worth">{money(worth, activeMap)}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {activeHighlightBanner && (
          <div className="replay-highlight-banner" role="status" aria-live="polite">
            <UiIcon name={activeHighlightBanner.icon} />
            <span>{activeHighlightBanner.text}</span>
          </div>
        )}

        <aside className="left-hud">
          {replayState.players.map((p) => {
            const worth = getPlayerNetWorth(replayState, activeMap, p.index);
            const awardId = replayAwardByPlayer.get(p.index);
            return (
              <div key={p.id} className="player-card" style={{ borderLeftColor: p.color }}>
                <div className="player-head">
                  <span className="player-name" style={{ color: p.color }}>
                    P{p.index + 1}. {p.name}
                  </span>
                  <span
                    className="turn-badge"
                    title={p.bankrupt ? undefined : t('hud.settleInHelp', { turns: p.turnsUntilSettlement })}
                  >
                    {p.bankrupt ? t('hud.bankrupt') : t('hud.settleIn', { turns: p.turnsUntilSettlement })}
                  </span>
                </div>
                {awardId && (
                  <div className="player-award-row">
                    <span className="tag-award">
                      <UiIcon name="me" size="0.95em" />
                      {t(AWARD_LABEL_KEY[awardId])}
                    </span>
                  </div>
                )}
                <div className="player-stats">
                  <div>
                    <span className="muted">{t('hud.cash')}</span>
                    <b>{money(p.cash, activeMap)}</b>
                  </div>
                  <div>
                    <span className="muted">{t('hud.netWorth')}</span>
                    <b>{money(worth, activeMap)}</b>
                  </div>
                </div>
              </div>
            );
          })}
        </aside>

        <div className="action-dock replay-dock">
          <div className="replay-console">
            {/* Row 1: Fixed-width Step Counter + Separated Action Caption */}
            <div className="replay-meta-row">
              <span className="replay-step-badge">
                <UiIcon name="replay" />
                {replayStep} / {t('history.moves', { count: replayRecord.actions.length })}
              </span>
              <span className="replay-caption" title={curAction ? `${replayState.players[curAction.p]?.name ?? ''}: ${curAction.a.type}` : t('replay.initialState')}>
                {curAction ? (
                  <>
                    <span
                      className="replay-actor-dot"
                      style={{ background: replayState.players[curAction.p]?.color ?? '#94a3b8' }}
                    />
                    <strong style={{ color: replayState.players[curAction.p]?.color ?? '#f8fafc' }}>
                      {replayState.players[curAction.p]?.name ?? `P${curAction.p + 1}`}
                    </strong>
                    <span className="muted">·</span>
                    <span>{curAction.a.type}</span>
                  </>
                ) : (
                  <span className="muted">{t('replay.initialState')}</span>
                )}
              </span>
            </div>

            {highlightChips.length > 0 && (
              <div className="replay-highlight-chips">
                {highlightChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    className={`replay-highlight-chip ${replayStep === chip.step ? 'active' : ''}`}
                    onClick={() => focusReplayHighlightStep(replayRecord, activeMap, chip.step)}
                  >
                    <UiIcon name={chip.icon} size="0.95em" />
                    {chip.label}
                  </button>
                ))}
              </div>
            )}

            {/* Row 2: Dedicated Full-Width Scrub Bar with Highlight Markers */}
            <div className="replay-scrub-row">
              <div className="replay-scrub-wrap">
                {highlightChips.map((chip) => (
                  <span
                    key={chip.key}
                    className="replay-scrub-marker"
                    style={{ insetInlineStart: `${(chip.step / totalSteps) * 100}%` }}
                    title={chip.label}
                  />
                ))}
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
              </div>
            </div>

            {/* Row 3: Transport Controls + Playback Speed */}
            <div className="replay-controls-row">
              <div className="dock-buttons">
                <button
                  className="btn"
                  onClick={() => { setReplayPlaying(false); setReplayStep(0); }}
                  aria-label={t('replay.first')}
                  title={t('replay.first')}
                >
                  <UiIcon name="first" pos="solo" />
                </button>
                <button
                  className="btn"
                  onClick={() => { setReplayPlaying(false); setReplayStep((s) => Math.max(0, s - 1)); }}
                  aria-label={t('replay.prev')}
                  title={t('replay.prev')}
                >
                  <UiIcon name="prev" pos="solo" />
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => setReplayPlaying((v) => !v)}
                >
                  {replayPlaying ? <><UiIcon name="pause" />{t('replay.pause')}</> : <><UiIcon name="play" />{t('replay.play')}</>}
                </button>
                <button
                  className="btn"
                  onClick={() => {
                    setReplayPlaying(false);
                    setReplayStep((s) => Math.min(replayRecord.actions.length, s + 1));
                  }}
                  aria-label={t('replay.next')}
                  title={t('replay.next')}
                >
                  <UiIcon name="next" pos="solo" />
                </button>
                <button
                  className="btn"
                  onClick={() => { setReplayPlaying(false); setReplayStep(replayRecord.actions.length); }}
                  aria-label={t('replay.last')}
                  title={t('replay.last')}
                >
                  <UiIcon name="last" pos="solo" />
                </button>
              </div>
              <div className="replay-speed-group" role="group" aria-label="Playback speed">
                {[0.5, 1, 2, 4].map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    className={`replay-speed-btn ${replaySpeed === spd ? 'active' : ''}`}
                    onClick={() => setReplaySpeed(spd)}
                  >
                    {spd}×
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {showChart && (
          <ValueChartModal map={activeMap} state={replayState} onClose={() => setShowChart(false)} />
        )}
        {showReplayResult && (
          <GameOverModal
            map={activeMap}
            replay={replayRecord}
            onOpenChart={() => {
              setShowReplayResult(false);
              setShowChart(true);
            }}
            onStartReplay={(_rec, step = 0) => focusReplayHighlightStep(replayRecord, activeMap, step)}
            onBackToLobby={() => {
              setReplayPlaying(false);
              setShowReplayResult(false);
              setScreen('lobby');
            }}
            onClose={() => setShowReplayResult(false)}
          />
        )}
      </div>
    );
  }

  if (screen === 'lobby' || !map || !gameState) {
    return (
      <>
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
          guestClientId={onlineClientId}
          onJoinRoom={handleJoinRoom}
          onLeaveGuestRoom={teardownAll}
          onPlayReplay={handleOpenReplay}
          tutorialActive={tutorialActive}
          tutorialPrepareSeq={tutorialPrepareSeq}
          tutorialResetSeq={tutorialResetSeq}
          tutorialSetupStep={tutorialActive ? (tutorialStepIndex === 3 ? 3 : tutorialStepIndex === 2 ? 2 : null) : null}
          onStartTutorial={handleStartTutorial}
          onLobbyViewChange={setLobbyView}
        />
        {tutorialOverlayNode}
      </>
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
          frameApiRef={frameApiRef}
          boardPings={boardPings}
          tutorialStationId={tutorialActive ? tutorialMapStationId : null}
        />
      </div>

      <CenterFeedbackOverlay item={centerFeedback} />

      <div className={isMobile ? 'mobile-top-shell' : ''}>
      <header className="top-bar" ref={topBarRef}>
        <div className="brand">
          <img src="/favicon.svg" alt="Metro Marble" className="brand-badge-img" />
          <div>
            <div className="brand-title">
              {isSmallMobile ? mapName(map) : `METRO MARBLE · ${mapName(map)}`}
              {!isSmallMobile && activeRoomCode && <span className="room-pill"><UiIcon name="online" />{activeRoomCode}</span>}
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
                <span className="room-pill-sm"><UiIcon name="online" />{activeRoomCode}</span>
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
            aria-label={
              isMobile
                ? cameraMode === 'focus'
                  ? t('hud.focusShort')
                  : t('hud.overviewShort')
                : compactTopBar
                ? t('topbar.turnFocus')
                : undefined
            }
            title={!isMobile && compactTopBar ? t('topbar.turnFocus') : undefined}
          >
            {isSmallMobile ? (
              <UiIcon name={cameraMode === 'focus' ? 'focus' : 'overview'} pos="solo" />
            ) : isMobile ? (
              cameraMode === 'focus' ? (
                <>
                  <UiIcon name="focus" />
                  {t('hud.focusShort')}
                </>
              ) : (
                <>
                  <UiIcon name="overview" />
                  {t('hud.overviewShort')}
                </>
              )
            ) : iconTopBar ? (
              <UiIcon name="focus" pos="solo" />
            ) : compactTopBar ? (
              <>
                <UiIcon name="focus" />
                {t('hud.focusShort')}
              </>
            ) : (
              t('topbar.turnFocus')
            )}
          </button>
          {!isMobile && (
            <button
              className={`btn ${cameraMode === 'overview' ? 'btn-primary' : ''}`}
              onClick={() => {
                setCameraMode('overview');
                setFocusTrigger((n) => n + 1);
              }}
              aria-label={compactTopBar ? t('topbar.overview3d') : undefined}
              title={compactTopBar ? t('topbar.overview3d') : undefined}
            >
              {iconTopBar ? (
                <UiIcon name="overview" pos="solo" />
              ) : compactTopBar ? (
                <>
                  <UiIcon name="overview" />
                  {t('hud.overviewShort')}
                </>
              ) : (
                t('topbar.overview3d')
              )}
            </button>
          )}
          <button
            className="btn"
            data-qa="open-full-map"
            data-tutorial-id="topbar-full-map"
            onClick={() => setShowFullMap(true)}
            aria-label={t('topbar.fullMap')}
            title={!isMobile && compactTopBar ? t('topbar.fullMap') : undefined}
          >
            {isSmallMobile || iconTopBar ? (
              <UiIcon name="fullMap" pos="solo" />
            ) : isMobile || compactTopBar ? (
              <>
                <UiIcon name="fullMap" />
                {t('topbar.fullMap')}
              </>
            ) : (
              <>
                {t('topbar.fullMap')}
                <kbd className="kbd-hint">M</kbd>
              </>
            )}
          </button>
          <button
            className="btn"
            data-tutorial-id="topbar-chart"
            onClick={() => setShowChart(true)}
            aria-label={t('topbar.valueChart')}
            title={!isMobile && compactTopBar ? t('topbar.valueChart') : undefined}
          >
            {isSmallMobile || iconTopBar ? (
              <UiIcon name="chart" pos="solo" />
            ) : isMobile || compactTopBar ? (
              <>
                <UiIcon name="chart" />
                {t('hud.chartShort')}
              </>
            ) : (
              t('topbar.valueChart')
            )}
          </button>
          <div
            className="topbar-tools-group"
            data-tutorial-id="topbar-tools"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            {isSmallMobile ? (
              <MobileToolsMenu onOpenManual={() => setShowManual(true)} />
            ) : (
              <>
                <button
                  type="button"
                  className="btn audio-toggle-btn"
                  aria-label={t('common.manual')}
                  title={t('common.manual')}
                  onClick={() => setShowManual(true)}
                >
                  <UiIcon name="help" pos="solo" />
                </button>
                <AudioControlButton />
                <GraphicsControlButton />
              </>
            )}
          </div>
          {!isMobile && (
            <button
              className={`btn ${hideDesktopSidebars ? 'btn-primary' : ''}`}
              data-qa="toggle-sidebars"
              onClick={() => setHideDesktopSidebars((v) => !v)}
              aria-label={compactTopBar ? (hideDesktopSidebars ? t('topbar.showPanels') : t('topbar.hidePanels')) : undefined}
              title={compactTopBar ? (hideDesktopSidebars ? t('topbar.showPanels') : t('topbar.hidePanels')) : undefined}
            >
              {compactTopBar ? (
                <UiIcon name={hideDesktopSidebars ? 'showPanels' : 'hidePanels'} pos="solo" />
              ) : hideDesktopSidebars ? (
                t('topbar.showPanels')
              ) : (
                t('topbar.hidePanels')
              )}
            </button>
          )}
          {!isMobile && sessionMode === 'single' && launchConfig && (
            <button
              className="btn"
              onClick={() => startSingleSession(launchConfig)}
              aria-label={compactTopBar ? t('common.restart') : undefined}
              title={compactTopBar ? t('common.restart') : undefined}
            >
              {compactTopBar ? <UiIcon name="restart" pos="solo" /> : t('common.restart')}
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
            {t('common.exit')}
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
                data-tutorial-id={`player-card-${p.index}`}
                className={`mobile-score-cell ${isActive ? 'active' : ''} ${p.bankrupt ? 'bankrupt' : ''}`}
                style={{ borderTopColor: p.color }}
                onClick={() => {
                  if (p.stationId) handleSelectStation(p.stationId);
                }}
              >
                <div className="ms-name" style={{ color: p.color }}>
                  {renderSeatNetBadge(p.index, true)}
                  {p.name}
                </div>
                <div className="ms-cash">{money(p.cash, map)}</div>
                <div className="ms-worth">
                  {t('hud.totalShort')} {money(worth, map)}
                </div>
              </button>
            );
          })}
        </div>
      )}
      </div>

      <div className="status-banner" data-city={map.id}>
        <span className="banner-city-emblem" aria-hidden="true" />
        {gameState.lastDice && (
          <span className="dice-pill">
            <UiIcon name="dice" />
            {gameState.lastDice[0]} + {gameState.lastDice[1]}
          </span>
        )}
        <span>{banner}</span>
      </div>

      {!hideDesktopSidebars && (
      <aside className={`left-hud ${gameState.phase !== 'CHOOSE_HQ' ? 'has-active' : ''}`}>
        {gameState.players.map((p) => {
          const worth = getPlayerNetWorth(gameState, map, p.index);
          const isActive = gameState.activePlayerIndex === p.index && gameState.phase !== 'CHOOSE_HQ';
          return (
            <div
              key={p.id}
              data-tutorial-id={`player-card-${p.index}`}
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
                {renderSeatNetBadge(p.index, true)}
                <span
                  className="turn-badge"
                  title={
                    p.bankrupt || p.suspended
                      ? undefined
                      : t('hud.settleInHelp', { turns: p.turnsUntilSettlement })
                  }
                >
                  {p.bankrupt
                    ? t('hud.bankrupt')
                    : p.suspended
                    ? t('hud.suspended')
                    : t('hud.settleIn', { turns: p.turnsUntilSettlement })}
                </span>
              </div>
              <div className="player-stats">
                <div>
                  <span className="muted">{t('hud.cash')}</span>
                  <b>{money(p.cash, map)}</b>
                </div>
                <div>
                  <span className="muted">{t('hud.netWorth')}</span>
                  <b>{money(worth, map)}</b>
                </div>
              </div>
              <div className="player-foot muted">
                {t('hud.hq')}: {p.hqStationId ? stationName(map, p.hqStationId) : t('hud.unassigned')}
                {p.releaseCards > 0 ? ` · ${t('hud.releasePass', { count: p.releaseCards })}` : ''}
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
            showOwnerBadge={isHotSeat}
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
          pings={boardPings}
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
            <span className="panel-title">
              {t('hud.liveLog')} {logs.length > 0 ? `(${logs.length})` : ''}
            </span>
            <button
              type="button"
              className="btn-xs"
              onClick={() => setLogCollapsed((v) => !v)}
              aria-expanded={!logCollapsed}
            >
              {logCollapsed ? <>{t('hud.expand')}<UiIcon name="expand" pos="trail" /></> : <>{t('hud.collapse')}<UiIcon name="collapse" pos="trail" /></>}
            </button>
          </div>
          {!logCollapsed && (
            <div className="log-list">
              {logs.length === 0 ? (
                <div className="muted" style={{ fontSize: 13 }}>
                  {t('hud.waitingStart')}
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
                  {mobileSheet === 'stations' && <UiIcon name="myStations" />}
                  {mobileSheet === 'inspector' && <UiIcon name="stationInfo" />}
                  {mobileSheet === 'stations'
                    ? isHotSeat && myPlayerIndex >= 0 && gameState.players[myPlayerIndex]
                      ? `P${myPlayerIndex + 1}. ${gameState.players[myPlayerIndex].name} · ${t('hud.mobileMyStations')}`
                      : t('hud.mobileMyStations')
                    : mobileSheet === 'inspector'
                    ? t('hud.mobileDetail')
                    : t('hud.liveLog')}
                </strong>
                {mobileSheet === 'stations' &&
                  legalActions.filter((a) => a.type === 'BUILD_FACILITY').length > 0 && (
                    <span className="mini-tag build" title={t('hud.buildableHelp')}>
                      {t('hud.buildable', {
                        count: legalActions.filter((a) => a.type === 'BUILD_FACILITY').length,
                      })}
                    </span>
                  )}
              </div>
              <button className="btn-xs" onClick={() => setMobileSheet('none')}>
                <UiIcon name="close" />
                {t('common.close')}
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
                      {t('hud.waitingStart')}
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
                data-tutorial-id="m-tab-stations"
                onClick={() => setMobileSheet((s) => (s === 'stations' ? 'none' : 'stations'))}
              >
                <UiIcon name="myStations" />{t('hud.mobileMyStations')}
              </button>
            )}
            <button
              type="button"
              className={`m-tab ${mobileSheet === 'inspector' ? 'active' : ''}`}
              data-tutorial-id="m-tab-inspector"
              onClick={() => setMobileSheet((s) => (s === 'inspector' ? 'none' : 'inspector'))}
            >
              <UiIcon name="stationInfo" />
              {t('hud.mobileDetail')}
            </button>
            <button
              type="button"
              className={`m-tab ${mobileSheet === 'logs' ? 'active' : ''}`}
              onClick={() => setMobileSheet((s) => (s === 'logs' ? 'none' : 'logs'))}
            >
              <UiIcon name="log" />{t('hud.mobileLog')}
            </button>
          </div>
        )}

      <div className="action-dock">
        {!tutorialActive && hints.current && (
          <FirstTimeHintCard id={hints.current} onDismiss={hints.dismiss} onTurnOff={hints.turnOff} />
        )}
        {isHotSeat && isHumanTurn && pendingDecision && (() => {
          const decider = gameState.players[pendingDecision.view.deciderIndex];
          if (!decider) return null;
          return (
            <div className="dock-seat-row">
              <SeatPill index={decider.index} name={decider.name} color={decider.color} />
            </div>
          );
        })()}
        {gameState.phase === 'GAME_OVER' ? (
          <div className="dock-content">
            <strong>
              <UiIcon name="trophy" />
              {t('dock.gameOver', {
                winner: gameState.players[gameState.winnerOrder[0]]?.name ?? '',
                worth: money(getPlayerNetWorth(gameState, map, gameState.winnerOrder[0]), map),
                unit: '',
              })}
            </strong>
            {completedReplay && (
              <button className="btn btn-primary btn-lg" onClick={() => setShowResultModal(true)}>
                <UiIcon name="trophy" />{t('dock.viewResult')}
              </button>
            )}
            <button
              className="btn btn-lg"
              onClick={() => {
                teardownAll();
                setScreen('lobby');
              }}
            >
              {t('common.backToLobby')}
            </button>
          </div>
        ) : !isHumanTurn ? (
          <div className="dock-content muted">
            <span>
              <UiIcon name={isSpectatingSingle ? 'spectate' : 'waiting'} />
              {isSpectatingSingle
                ? t('dock.spectatingTurn', {
                    player: gameState.players[gameState.activePlayerIndex]?.name ?? '',
                  })
                : t('dock.waitingTurn', {
                    player: gameState.players[gameState.activePlayerIndex]?.name ?? '',
                  })}
            </span>
          </div>
        ) : gameState.phase === 'CHOOSE_HQ' ? (
          <div className="dock-content">
            <span>
              <UiIcon name="hq" />{t('dock.chooseHq', { price: money(gameState.rules.hqPrice, map), unit: '' })}
            </span>
            <div className="dock-buttons">
              {legalActions
                .filter((a): a is Extract<PlayerAction, { type: 'CHOOSE_HQ' }> => a.type === 'CHOOSE_HQ')
                .map((a) => (
                  <button
                    key={a.stationId}
                    className="btn btn-primary"
                    data-tutorial-id={`hq-${a.stationId}`}
                    onClick={() => handleAction(a)}
                  >
                    {stationName(map, a.stationId)}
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
                    <UiIcon name="publicOffering" />
                    {t('dock.publicOfferingSelected', {
                      station: stationName(map, selectedPubBuy.stationId),
                      price: money(selectedPrice, map),
                      unit: '',
                    })}
                  </span>
                ) : (
                  <span><UiIcon name="publicOffering" />{t('dock.publicOfferingSelect')}</span>
                )}
                {offerCandidateIds.length > 0 && (() => {
                  const idx = selectedStationId ? offerCandidateIds.indexOf(selectedStationId) : -1;
                  return (
                    <div className="offer-nav">
                      <button
                        type="button"
                        className="btn offer-nav-btn"
                        aria-label={t('dock.offerPrev')}
                        title={t('dock.offerPrev')}
                        onClick={() => cycleOfferCandidate(-1)}
                      >
                        <UiIcon name="prev" pos="solo" />
                      </button>
                      <span className="offer-nav-count">
                        {t('dock.offerCount', {
                          index: idx >= 0 ? idx + 1 : '–',
                          total: offerCandidateIds.length,
                        })}
                      </span>
                      <button
                        type="button"
                        className="btn offer-nav-btn"
                        aria-label={t('dock.offerNext')}
                        title={t('dock.offerNext')}
                        onClick={() => cycleOfferCandidate(1)}
                      >
                        <UiIcon name="next" pos="solo" />
                      </button>
                      {!isMobile && <kbd className="kbd-hint">← →</kbd>}
                    </div>
                  );
                })()}
                <div className="dock-buttons">
                  {selectedPubBuy && (
                    <button
                      className="btn btn-success btn-lg"
                      data-tutorial-id="action-pub-buy"
                      onClick={() => handleAction(selectedPubBuy)}
                    >
                      {t('dock.publicOfferingBuy', {
                        station: stationName(map, selectedPubBuy.stationId),
                        price: money(selectedPrice, map),
                        unit: '',
                      })}
                    </button>
                  )}
                  {skipPubAct && (
                    <button className="btn btn-lg" onClick={() => handleAction(skipPubAct)}>
                      {t('dock.publicOfferingSkip')}
                    </button>
                  )}
                </div>
              </div>
            );
          })()
        ) : gameState.phase === 'BUY_OR_AUCTION' && gameState.pendingBuyStationId ? (
          <div className="dock-content">
            <span className="dock-buy-label">
              <span>
                <UiIcon name="myStations" />
                <b>{stationName(map, gameState.pendingBuyStationId)}</b> (
                {money(getCurrentPrice(gameState, map, gameState.pendingBuyStationId), map)})
              </span>
              <small className="dock-buy-info">
                {describeBuyCandidate(gameState, map, gameState.pendingBuyStationId, gameState.activePlayerIndex, {
                  t,
                  money,
                  zoneName,
                })}
              </small>
            </span>
            <div className="dock-buttons">
              {buyAct && (
                <button className="btn btn-success btn-lg" data-tutorial-id="action-buy" onClick={() => handleAction(buyAct)}>
                  {t('dock.buyStation', {
                    price: money(getCurrentPrice(gameState, map, gameState.pendingBuyStationId), map),
                    unit: '',
                  })}
                </button>
              )}
              {aucAct && (
                <button
                  className="btn btn-warn btn-lg"
                  data-tutorial-id="action-start-auction"
                  onClick={() => handleAction(aucAct)}
                >
                  {t('dock.startAuction')}
                </button>
              )}
            </div>
          </div>
        ) : gameState.phase === 'AUCTION' && gameState.auction ? (
          <div className="dock-content">
            <span>
              <UiIcon name="auction" />{t('dock.auctionLabel', { station: stationName(map, gameState.auction.stationId) })}{' '}
              <b>
                {gameState.auction.highestBidder !== null
                  ? `${money(gameState.auction.currentBid, map)} (${gameState.players[gameState.auction.highestBidder].name})`
                  : t('dock.auctionNone', { unit: '' })}
              </b>
            </span>
            <div className="dock-buttons">
              {bidActs.map((b, idx) => (
                <button
                  key={b.amount}
                  className="btn btn-primary"
                  data-tutorial-id={idx === 0 ? 'action-bid-first' : undefined}
                  onClick={() => handleAction(b)}
                >
                  {t('dock.auctionBid', { amount: money(b.amount, map), unit: '' })}
                </button>
              ))}
              {foldAct && (
                <button
                  className="btn btn-danger"
                  data-tutorial-id="action-fold"
                  onClick={() => handleAction(foldAct)}
                >
                  {t('dock.auctionFold')}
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
                  <UiIcon name="takeover" />{t('dock.takeoverTitle', { station: stationName(map, stId), owner: ownerName })}
                </span>
                <div className="dock-buttons">
                  {takeoverAct && (
                    <button className="btn btn-warn btn-lg" onClick={() => handleAction(takeoverAct)}>
                      <UiIcon name="takeover" />{t('dock.takeoverBuy', { cost: money(cost, map), unit: '' })}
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
              <UiIcon name="trade" />
              {t('dock.tradeOfferTitle', {
                proposer: gameState.players[gameState.pendingTrade.proposerIndex]?.name ?? '',
              })}
            </span>
            <div className="dock-buttons">
              {acceptTradeAct && (
                <button className="btn btn-success btn-lg" onClick={() => handleAction(acceptTradeAct)}>
                  <UiIcon name="check" />{t('dock.tradeAccept')}
                </button>
              )}
              {rejectTradeAct && (
                <button className="btn btn-danger btn-lg" onClick={() => handleAction(rejectTradeAct)}>
                  <UiIcon name="reject" />{t('dock.tradeReject')}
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
                  <span className={`timer-pill ${timeLeftSec <= 10 ? 'urgent' : ''}`}>
                    <UiIcon name="timer" />
                    {timeLeftSec}
                    {t('hud.secShort')}
                  </span>
                )}
                <span style={{ color: '#fcd34d' }}>
                  <UiIcon name="warning" />{t('debt.title', { reason: debtReason(gameState.debt.reason, map) })}{' '}
                  <b>{money(shortage, map)}</b>
                </span>
                <div className="dock-buttons">
                  {sellActs.slice(0, 4).map((a) => {
                    const st = map.stations[a.stationId];
                    const refund = Math.floor((st.deed?.houseCost ?? 0) / 2);
                    return (
                      <button key={`sell-${a.stationId}`} className="btn btn-warn" onClick={() => handleAction(a)}>
                        <UiIcon name="sellFacility" />
                        {t('debt.sellFacility', {
                          station: stationName(map, a.stationId),
                          refund: money(refund, map),
                        })}
                      </button>
                    );
                  })}
                  {mortActs.slice(0, 5).map((a) => {
                    const mv = getMortgageValue(map, a.stationId);
                    return (
                      <button key={`mort-${a.stationId}`} className="btn btn-primary" onClick={() => handleAction(a)}>
                        <UiIcon name="mortgage" />
                        {t('debt.mortgage', {
                          station: stationName(map, a.stationId),
                          amount: money(mv, map),
                        })}
                      </button>
                    );
                  })}
                  {bankruptAct && (
                    <button
                      className={hasLiquidation ? 'btn btn-xs btn-danger-subtle' : 'btn btn-danger btn-lg'}
                      onClick={() => handleAction(bankruptAct)}
                      title={hasLiquidation ? t('debt.bankruptHint') : undefined}
                    >
                      {t('debt.declareBankrupt')}
                    </button>
                  )}
                </div>
              </div>
            );
          })()
        ) : (
          <div className="dock-content">
            {timeLeftSec !== null && (
              <span className={`timer-pill ${timeLeftSec <= 10 ? 'urgent' : ''}`}>
                <UiIcon name="timer" />
                {timeLeftSec}
                {t('hud.secShort')}
              </span>
            )}
            {rollAct && setRouteActs.length > 0 && (() => {
              const activeP = gameState.players[gameState.activePlayerIndex];
              const curLine = lineViewAt(
                map.lines.find((l) => l.id === activeP.lineId),
                activeP.stationId,
                activeP.dir
              );
              const nextStop = (lineId: string, dir: 1 | -1) => {
                const ln = map.lines.find((l) => l.id === lineId);
                if (!ln || !activeP.stationId) return '';
                const i = ln.stations.indexOf(activeP.stationId);
                if (i === -1) return '';
                const ni = ln.isLoop
                  ? (i + dir + ln.stations.length) % ln.stations.length
                  : i + dir;
                const stId = ln.stations[ni];
                return stId ? stationName(map, stId) : '';
              };
              return (
                <div className="route-picker-bar">
                  <span className="muted" style={{ fontSize: 12 }}>{t('dock.routeSelect')}</span>
                  <span
                    className="route-pill current"
                    style={{ borderColor: curLine?.color ?? '#38bdf8' }}
                  >
                    <span className="dot" style={{ background: curLine?.color ?? '#38bdf8' }} />
                    <RouteModeIcon mode={curLine?.mode} />
                    {lineName(curLine) || activeP.lineId} → {nextStop(activeP.lineId, activeP.dir)}
                  </span>
                  {setRouteActs.map((act) => {
                    const ln = lineViewAt(
                      map.lines.find((l) => l.id === act.lineId),
                      activeP.stationId,
                      act.dir
                    );
                    return (
                      <button
                        key={`${act.lineId}:${act.dir}`}
                        type="button"
                        className="route-pill"
                        style={{ borderColor: ln?.color ?? '#64748b' }}
                        onClick={() => handleAction(act)}
                      >
                        <span className="dot" style={{ background: ln?.color ?? '#64748b' }} />
                        <RouteModeIcon mode={ln?.mode} />
                        {lineName(ln) || act.lineId} → {nextStop(act.lineId, act.dir)}
                      </button>
                    );
                  })}
                </div>
              );
            })()}
            <div className="dock-buttons">
              {releaseAct && (
                <button className="btn btn-success btn-lg" onClick={() => handleAction(releaseAct)}>
                  {t('dock.useReleaseCard')}
                </button>
              )}
              {bailAct && (
                <button className="btn btn-warn btn-lg" onClick={() => handleAction(bailAct)}>
                  {t('dock.payBail', { amount: money(gameState.rules.bailAmount, map), unit: '' })}
                </button>
              )}
              {canOpenTrade && (
                <button
                  type="button"
                  className="btn btn-lg"
                  onClick={() => setShowTradeModal(true)}
                >
                  <UiIcon name="trade" />{t('dock.tradeBtn')}
                </button>
              )}
              {rollAct && (
                <button className="btn btn-primary btn-lg" data-tutorial-id="action-roll" onClick={() => handleAction(rollAct)}>
                  <UiIcon name="dice" />{t('dock.rollDice')}
                  {!isMobile && <kbd className="kbd-hint">Space</kbd>}
                </button>
              )}
              {endAct && (
                <button className="btn btn-success btn-lg" data-tutorial-id="action-end-turn" onClick={() => handleAction(endAct)}>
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
      {showManual && (
        <React.Suspense fallback={null}>
          <GameManualModal
            map={map}
            rules={gameState?.rules}
            reportSource="manual (in game)"
            onClose={() => setShowManual(false)}
          />
        </React.Suspense>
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
          dailyOutcome={completedReplay.daily ? dailyOutcome : null}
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
                <h3>{t('exitConfirm.title')}</h3>
                <p className="muted keep-words">
                  {sessionMode === 'single' || !onlineSnapshot
                    ? t('exitConfirm.desc', {
                        round: gameState.round,
                        maxRounds: gameState.rules.maxRounds,
                      })
                    : sessionMode === 'guest'
                    ? t('online.exitGuest')
                    : onlineSnapshot.seats.some((s) => s.kind === 'remote' && s.connected && s.clientId)
                    ? t('online.exitHostHandover')
                    : t('online.exitHostEnds')}
                </p>
              </div>
            </div>
            <div className="result-actions">
              <button className="btn btn-primary" onClick={() => setShowExitConfirm(false)}>
                {t('exitConfirm.continue')}
              </button>
              <button
                className="btn btn-danger"
                onClick={() => {
                  setShowExitConfirm(false);
                  teardownAll();
                  setScreen('lobby');
                }}
              >
                {t('exitConfirm.leave')}
              </button>
            </div>
          </div>
        </div>
      )}
      {tutorialOverlayNode}
    </div>
  );
}

export default App;
