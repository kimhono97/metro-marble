import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BuildRule,
  CLASSIC_START_ORDER_BONUS,
  CityMapSpec,
  DAILY_AI_DIFFICULTIES,
  DailyChallenge,
  getDailyChallenge,
  isPlayableDailyDate,
  LoopDirection,
  ReplayDailyInfo,
  ReplayRecord,
  RuleOptions,
  shuffleArray,
  toUtcDateKey,
  TransferMode,
} from '../../core';
import { AiDifficulty } from '../../ai/localAi';
import { AVAILABLE_LOCALES, LocaleCode, intlLocaleTag, useI18n } from '../../i18n';
import { CITY_MAPS, getCityMapById } from '../../maps';
import { computeMapComplexity, MapComplexityInfo, MapComplexityTier } from '../../maps/complexity';
import { RoomSeat, RoomSnapshot } from '../../multiplayer/protocol';
import {
  dailyVariantLabelKey,
  deleteReplayFromHistory,
  downloadReplayJson,
  formatShareableSummary,
  loadReplayHistory,
  parseReplayJson,
} from '../../storage/replayStorage';
import { loadRecentRoomCode } from '../../storage/recentRoomStorage';
import { getDailyStreak, loadDailyStore } from '../../storage/dailyStorage';
import { isTutorialDone } from '../../storage/tutorialStorage';
import { CityGlobePicker, GlobeCityPin } from './CityGlobePicker';
import { detectBrowserTimeZone, hasExplicitLangParam, pickDefaultCityId } from './defaultCity';
import { UiIcon, UiIconName } from '../icons';

const PRESET_ICONS: Record<'classic' | 'speed' | 'hyper', UiIconName> = {
  classic: 'presetClassic',
  speed: 'presetSpeed',
  hyper: 'presetHyper',
};

/** 16×16 metro-network glyph representing map complexity (loop / chord / cross / dense hub) */
const ComplexityNetworkIcon: React.FC<{ tier: MapComplexityTier }> = ({ tier }) => (
  <svg
    className={`complexity-icon tier-${tier}`}
    viewBox="0 0 16 16"
    width="15"
    height="15"
    aria-hidden="true"
  >
    {tier === 'simple' ? (
      <>
        <circle cx="8" cy="8" r="5.4" fill="none" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="8" cy="2.6" r="1.45" fill="currentColor" />
        <circle cx="8" cy="13.4" r="1.45" fill="currentColor" />
      </>
    ) : tier === 'moderate' ? (
      <>
        <circle cx="8" cy="8" r="5.4" fill="none" stroke="currentColor" strokeWidth="1.65" />
        <line x1="2.8" y1="8" x2="13.2" y2="8" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
        <circle cx="2.7" cy="8" r="1.5" fill="currentColor" />
        <circle cx="13.3" cy="8" r="1.5" fill="currentColor" />
      </>
    ) : tier === 'complex' ? (
      <>
        <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.55" />
        <line x1="2.6" y1="8" x2="13.4" y2="8" stroke="currentColor" strokeWidth="1.5" />
        <line x1="8" y1="2.6" x2="8" y2="13.4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="8" cy="8" r="1.75" fill="currentColor" />
      </>
    ) : (
      <>
        <circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <line x1="2.5" y1="8" x2="13.5" y2="8" stroke="currentColor" strokeWidth="1.35" />
        <line x1="8" y1="2.5" x2="8" y2="13.5" stroke="currentColor" strokeWidth="1.35" />
        <line x1="4.0" y1="4.0" x2="12.0" y2="12.0" stroke="currentColor" strokeWidth="1.25" />
        <line x1="12.0" y1="4.0" x2="4.0" y2="12.0" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="8" cy="8" r="2.2" fill="currentColor" />
      </>
    )}
  </svg>
);
import { AudioControlButton } from '../hud/AudioControlButton';
import { GraphicsControlButton } from '../hud/GraphicsControlButton';
import { ReportIssueButton } from '../hud/ReportIssueLinks';
import { soundEngine } from '../../audio/soundEngine';

/** Lobby sound room (music button on the globe); loaded only when opened */
const SoundRoom = React.lazy(() => import('./SoundRoom'));
// The manual holds every locale's full text; load it only when it is opened (initial bundle budget)
const GameManualModal = React.lazy(() =>
  import('../hud/GameManualModal').then((m) => ({ default: m.GameManualModal }))
);

export interface PlayerSlotConfig {
  id: string;
  name: string;
  color: string;
  kind: 'human' | 'ai';
  difficulty: AiDifficulty;
}

export type MarketVolatility = 'fixed' | 'standard' | 'dynamic';
export type RulePresetId = 'classic' | 'speed' | 'hyper' | 'custom';

/** Rule settings that carry an inline explanation (`lobby.settingHelp.<id>`) */
type SettingHelpId =
  | 'rounds'
  | 'turnTimeout'
  | 'loopDirection'
  | 'transferMode'
  | 'marketVolatility'
  | 'startingCash'
  | 'startOrderBonus'
  | 'buildRule'
  | 'maxBuildsPerTurn'
  | 'settlementInterval'
  | 'takeover'
  | 'trade';

export interface GameLaunchConfig {
  map: CityMapSpec;
  maxRounds: number;
  turnTimeoutSec: number;
  rules: Partial<RuleOptions>;
  slots: PlayerSlotConfig[];
  /** Fixed seed (daily challenge or tutorial); a random one otherwise */
  seed?: number;
  /** Daily seed challenge (P-004); App decides at start whether it is practice */
  daily?: Omit<ReplayDailyInfo, 'practice'>;
  /** Spotlight tutorial match (P-005): fast AI, excluded from replay history */
  isTutorial?: boolean;
}

/** Seat colours shared by the default single-play slots and the daily challenge */
const SLOT_COLORS = ['#ef4444', '#f59e0b', '#22c55e', '#a855f7'];

/** Daily challenge date from `?daily=YYYY-MM-DD` when it is playable, otherwise today (UTC) */
function initialDailyDate(): string {
  const today = toUtcDateKey(Date.now());
  const requested = new URLSearchParams(window.location.search).get('daily');
  return requested && isPlayableDailyDate(requested, today) ? requested : today;
}

export type LobbyView = 'hub' | 'setup' | 'join' | 'history';
export type SetupPlayMode = 'single' | 'online';

const FALLBACK_OPERATOR_NAMES: Record<
  LocaleCode,
  { defaultHuman: string; defaultGuest: string; aiPool: string[] }
> = {
  ko: {
    defaultHuman: '메트로 운영사',
    defaultGuest: '시티 레일',
    aiPool: ['센트럴메트로', '메트로익스프레스', '어반트랜짓', '시티레일', '루프라인', '스카이메트로'],
  },
  en: {
    defaultHuman: 'Metro Transit',
    defaultGuest: 'City Rail',
    aiPool: ['Central Metro', 'Metro Express', 'Urban Transit', 'City Rail', 'Loop Line', 'Sky Metro'],
  },
  ja: {
    defaultHuman: 'メトロ交通',
    defaultGuest: 'シティレール',
    aiPool: ['セントラルメトロ', 'メトロ急行', 'アーバントランジット', 'シティレール', 'ループライン', 'スカイメトロ'],
  },
  'zh-CN': {
    defaultHuman: '城市地铁',
    defaultGuest: '都市快轨',
    aiPool: ['中央地铁', '都市快线', '环线捷运', '城市铁道', '星光地铁', '天际快轨'],
  },
  'zh-TW': {
    defaultHuman: '城市地鐵',
    defaultGuest: '都市快軌',
    aiPool: ['中央地鐵', '都市快線', '環線捷運', '城市鐵道', '星光地鐵', '天際快軌'],
  },
  ru: {
    defaultHuman: 'Метро Транзит',
    defaultGuest: 'Сити Рейл',
    aiPool: ['Центральное метро', 'Метро Экспресс', 'Урбан Транзит', 'Сити Рейл', 'Кольцевая линия', 'Скай Метро'],
  },
  de: {
    defaultHuman: 'Metro Transit',
    defaultGuest: 'City Rail',
    aiPool: ['Zentralmetro', 'Metro Express', 'Urban Transit', 'City Rail', 'Ringlinie', 'Sky Metro'],
  },
  hi: {
    defaultHuman: 'मेट्रो ट्रांज़िट',
    defaultGuest: 'सिटी रेल',
    aiPool: ['सेंट्रल मेट्रो', 'मेट्रो एक्सप्रेस', 'अर्बन ट्रांज़िट', 'सिटी रेल', 'लूप लाइन', 'स्काई मेट्रो'],
  },
  es: {
    defaultHuman: 'Metro Tránsito',
    defaultGuest: 'Ferrocarril Urbano',
    aiPool: ['Metro Central', 'Expreso Urbano', 'Tránsito Metropolitano', 'Ferrocarril Urbano', 'Línea Circular', 'Metro Celeste'],
  },
  th: {
    defaultHuman: 'เมโทรทรานซิต',
    defaultGuest: 'ซิตี้เรล',
    aiPool: ['เซ็นทรัลเมโทร', 'เมโทรเอ็กซ์เพรส', 'เออร์เบินทรานซิต', 'ซิตี้เรล', 'สายวงแหวน', 'สกายเมโทร'],
  },
  fr: {
    defaultHuman: 'Métro Transit',
    defaultGuest: 'Rail Urbain',
    aiPool: ['Métro Central', 'Métro Express', 'Transit Urbain', 'Rail Urbain', 'Ligne Circulaire', 'Métro Céleste'],
  },
  ar: {
    defaultHuman: 'نقل المترو',
    defaultGuest: 'سكك المدينة',
    aiPool: ['المترو المركزي', 'المترو السريع', 'النقل الحضري', 'سكك المدينة', 'الخط الدائري', 'مترو السماء'],
  },
  pt: {
    defaultHuman: 'Transporte Metropolitano',
    defaultGuest: 'Ferrovia Urbana',
    aiPool: ['Metrô Central', 'Metrô Expresso', 'Trânsito Urbano', 'Ferrovia Urbana', 'Linha Circular', 'Metrô Celeste'],
  },
  it: {
    defaultHuman: 'Trasporti Metropolitani',
    defaultGuest: 'Ferrovia Urbana',
    aiPool: ['Metro Centrale', 'Metro Rapida', 'Transito Urbano', 'Ferrovia Urbana', 'Linea Circolare', 'Metro Celeste'],
  },
};

function getMapOperatorNames(map: CityMapSpec, locale: LocaleCode) {
  return (
    map.operatorNames?.[locale] ??
    map.operatorNames?.en ??
    map.operatorNames?.ko ??
    FALLBACK_OPERATOR_NAMES[locale] ??
    FALLBACK_OPERATOR_NAMES.ko
  );
}

function isKnownDefaultHumanName(name: string): boolean {
  for (const m of CITY_MAPS) {
    if (m.operatorNames && Object.values(m.operatorNames).some((o) => o?.defaultHuman === name)) {
      return true;
    }
  }
  return Object.values(FALLBACK_OPERATOR_NAMES).some((o) => o.defaultHuman === name);
}

function isKnownDefaultGuestName(name: string): boolean {
  for (const m of CITY_MAPS) {
    if (m.operatorNames && Object.values(m.operatorNames).some((o) => o?.defaultGuest === name)) {
      return true;
    }
  }
  return Object.values(FALLBACK_OPERATOR_NAMES).some((o) => o.defaultGuest === name);
}

function remapAiPoolName(name: string, targetMap: CityMapSpec, targetLocale: LocaleCode): string {
  const targetPool = getMapOperatorNames(targetMap, targetLocale).aiPool;
  for (const m of CITY_MAPS) {
    if (!m.operatorNames) continue;
    for (const entry of Object.values(m.operatorNames)) {
      const idx = entry?.aiPool.indexOf(name) ?? -1;
      if (idx !== -1) return targetPool[idx % targetPool.length] ?? name;
    }
  }
  for (const entry of Object.values(FALLBACK_OPERATOR_NAMES)) {
    const idx = entry.aiPool.indexOf(name);
    if (idx !== -1) return targetPool[idx % targetPool.length] ?? name;
  }
  return name;
}

export function pickRandomAiNames(
  count: number,
  locale: LocaleCode = 'ko',
  map: CityMapSpec = CITY_MAPS[0]
): string[] {
  const pool = [...getMapOperatorNames(map, locale).aiPool];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

function createInitialSlots(map: CityMapSpec, locale: LocaleCode): PlayerSlotConfig[] {
  const names = getMapOperatorNames(map, locale);
  const aiNames = pickRandomAiNames(3, locale, map);
  return [
    { id: 'human', name: names.defaultHuman, color: SLOT_COLORS[0], kind: 'human', difficulty: 'medium' },
    { id: 'ai-1', name: aiNames[0], color: SLOT_COLORS[1], kind: 'ai', difficulty: 'weak' },
    { id: 'ai-2', name: aiNames[1], color: SLOT_COLORS[2], kind: 'ai', difficulty: 'medium' },
    { id: 'ai-3', name: aiNames[2], color: SLOT_COLORS[3], kind: 'ai', difficulty: 'strong' },
  ];
}

/** Labels come from `ai.diff.<value>` i18n keys. */
const DIFF_OPTIONS: { value: AiDifficulty }[] = [
  { value: 'beginner' },
  { value: 'weak' },
  { value: 'medium' },
  { value: 'strong' },
];

interface GameSetupScreenProps {
  initialConfig?: GameLaunchConfig | null;
  initialRoomCode?: string;
  onStartSingle: (config: GameLaunchConfig) => void;
  // Online Host props
  hostSnapshot: RoomSnapshot | null;
  hostConnStatus: string;
  onCreateHostRoom: (params: {
    hostName: string;
    mapId: string;
    maxRounds: number;
    turnTimeoutSec: number;
    rules: Partial<RuleOptions>;
  }) => void;
  onUpdateHostSeats: (seats: RoomSeat[], mapId: string, maxRounds: number) => void;
  onStartHostGame: () => void;
  onCloseHostRoom: () => void;
  // Online Guest props
  guestSnapshot: RoomSnapshot | null;
  guestConnStatus: string;
  guestClientId: string | null;
  onJoinRoom: (roomCode: string, playerName: string) => void;
  onLeaveGuestRoom: () => void;
  // Replay playback
  onPlayReplay: (replay: ReplayRecord) => void;
  // Spotlight tutorial (P-005)
  tutorialActive?: boolean;
  tutorialPrepareSeq?: number;
  tutorialResetSeq?: number;
  tutorialSetupStep?: 2 | 3 | null;
  onStartTutorial?: () => void;
  onLobbyViewChange?: (view: LobbyView) => void;
}

export const GameSetupScreen: React.FC<GameSetupScreenProps> = ({
  initialConfig,
  initialRoomCode,
  onStartSingle,
  hostSnapshot,
  hostConnStatus,
  onCreateHostRoom,
  onUpdateHostSeats,
  onStartHostGame,
  onCloseHostRoom,
  guestSnapshot,
  guestConnStatus,
  guestClientId,
  onJoinRoom,
  onLeaveGuestRoom,
  onPlayReplay,
  tutorialActive = false,
  tutorialPrepareSeq = 0,
  tutorialResetSeq = 0,
  tutorialSetupStep = null,
  onStartTutorial,
  onLobbyViewChange,
}) => {
  const { t, locale, setLocale, mapName, mapSubtitle, money, stationName } = useI18n();
  const [view, setView] = useState<LobbyView>(() =>
    initialRoomCode ? 'join' : hostSnapshot ? 'setup' : 'hub'
  );
  const [playMode, setPlayMode] = useState<SetupPlayMode>(() =>
    hostSnapshot ? 'online' : 'single'
  );
  const [setupStep, setSetupStep] = useState<1 | 2 | 3>(() => (hostSnapshot ? 3 : 1));
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [openSettingHelp, setOpenSettingHelp] = useState<SettingHelpId | null>(null);
  const [showManualModal, setShowManualModal] = useState(false);
  const [showDailyDoneModal, setShowDailyDoneModal] = useState(false);
  const [soundRoomOpen, setSoundRoomOpen] = useState(false);
  const [tutorialDone] = useState(isTutorialDone);

  useEffect(() => {
    onLobbyViewChange?.(view);
  }, [view, onLobbyViewChange]);

  useEffect(() => {
    if (tutorialResetSeq > 0) {
      setView('hub');
      setShowRulesModal(false);
      setShowManualModal(false);
      setSoundRoomOpen(false);
    }
  }, [tutorialResetSeq]);

  useEffect(() => {
    if (tutorialActive && tutorialSetupStep) {
      setSetupStep(tutorialSetupStep);
    }
  }, [tutorialActive, tutorialSetupStep]);

  useEffect(() => {
    if (tutorialPrepareSeq > 0) {
      setPlayMode('single');
      setSetupStep(2);
      setSelectedMapId('singapore');
      setFocusedGlobeCityId('singapore');
      setMaxRounds(30);
      setTurnTimeoutSec(0);
      setLoopDirection('cw');
      setTransferMode('forced');
      setMarketVolatility('standard');
      setStartingCash(1500);
      setStartOrderBonusOn(true);
      setBuildRule('monopoly');
      setMaxBuildsPerTurn(2);
      setSettlementInterval(5);
      setEnableTakeover(false);
      setEnableTrade(false);
      const sgMap = getCityMapById('singapore');
      const ops = getMapOperatorNames(sgMap, locale);
      const aiNames = ops.aiPool.slice(0, 3);
      setSlots([
        { id: 'p1', name: ops.defaultHuman, color: SLOT_COLORS[0], kind: 'human', difficulty: 'medium' },
        { id: 'p2', name: aiNames[0] ?? 'AI 1', color: SLOT_COLORS[1], kind: 'ai', difficulty: 'beginner' },
        { id: 'p3', name: aiNames[1] ?? 'AI 2', color: SLOT_COLORS[2], kind: 'ai', difficulty: 'beginner' },
        { id: 'p4', name: aiNames[2] ?? 'AI 3', color: SLOT_COLORS[3], kind: 'ai', difficulty: 'beginner' },
      ]);
    }
  }, [tutorialPrepareSeq, locale]);

  const initialDefaultMapId = useMemo(
    () =>
      initialConfig?.map.id ??
      pickDefaultCityId({
        locale,
        timeZone: detectBrowserTimeZone(),
        availableIds: CITY_MAPS.map((m) => m.id),
        preferLocale: hasExplicitLangParam(),
      }),
    // Only computed once on mount so changing language later never overrides the player's pick (ISS-078)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const [selectedMapId, setSelectedMapId] = useState(initialDefaultMapId);
  const [focusedGlobeCityId, setFocusedGlobeCityId] = useState(initialDefaultMapId);
  const [complexityFilter, setComplexityFilter] = useState<'all' | 'simple' | 'moderate' | 'complex'>('all');
  const [maxRounds, setMaxRounds] = useState(initialConfig?.maxRounds ?? 30);
  const [turnTimeoutSec, setTurnTimeoutSec] = useState(initialConfig?.turnTimeoutSec ?? 0);
  const [loopDirection, setLoopDirection] = useState<LoopDirection>(
    initialConfig?.rules?.loopDirection ?? 'cw'
  );
  const [transferMode, setTransferMode] = useState<TransferMode>(
    initialConfig?.rules?.transferMode ?? 'forced'
  );
  const [marketVolatility, setMarketVolatility] = useState<MarketVolatility>(() => {
    const beta = initialConfig?.rules?.marketBeta;
    if (beta === 0) return 'fixed';
    if (beta && beta >= 0.18) return 'dynamic';
    return 'standard';
  });
  const [startingCash, setStartingCash] = useState<number>(
    initialConfig?.rules?.startingCash ?? 1500
  );
  // P-002: on in the Classic preset (the lobby's default rules); a launch config without the
  // field (a daily challenge, which is Speed / Hyper) means off
  const [startOrderBonusOn, setStartOrderBonusOn] = useState<boolean>(() =>
    initialConfig ? (initialConfig.rules?.startOrderBonus ?? 0) > 0 : true
  );
  const [buildRule, setBuildRule] = useState<BuildRule>(
    initialConfig?.rules?.buildRule ?? 'monopoly'
  );
  const [maxBuildsPerTurn, setMaxBuildsPerTurn] = useState<number>(
    initialConfig?.rules?.maxBuildsPerTurn ?? 2
  );
  const [settlementInterval, setSettlementInterval] = useState<number>(
    initialConfig?.rules?.settlementInterval ?? 5
  );
  const [enableTakeover, setEnableTakeover] = useState<boolean>(
    initialConfig?.rules?.enableTakeover ?? false
  );
  const [enableTrade, setEnableTrade] = useState<boolean>(
    initialConfig?.rules?.enableTrade ?? false
  );

  const [history, setHistory] = useState<ReplayRecord[]>(() => loadReplayHistory());
  const [importError, setImportError] = useState<string>('');
  const [copiedReplayId, setCopiedReplayId] = useState<string | null>(null);
  const initialMap = CITY_MAPS.find((m) => m.id === selectedMapId) ?? CITY_MAPS[0];
  const [slots, setSlots] = useState<PlayerSlotConfig[]>(
    initialConfig?.slots
      ? initialConfig.slots.map((s) => ({ ...s }))
      : createInitialSlots(initialMap, locale)
  );
  const [savedHumanName, setSavedHumanName] = useState<string>(
    initialConfig?.slots[0]?.kind === 'human'
      ? initialConfig.slots[0].name
      : getMapOperatorNames(initialMap, locale).defaultHuman
  );

  // Guest join form state
  const [joinCode, setJoinCode] = useState(initialRoomCode ?? '');
  const [recentRoomCode, setRecentRoomCode] = useState<string | null>(loadRecentRoomCode);
  const [guestName, setGuestName] = useState(getMapOperatorNames(initialMap, locale).defaultGuest);
  const [copied, setCopied] = useState(false);
  const [copiedAgent, setCopiedAgent] = useState(false);

  const selectedMap = CITY_MAPS.find((m) => m.id === selectedMapId) ?? CITY_MAPS[0];

  // Daily seed challenge (P-004)
  const todayKey = toUtcDateKey(Date.now());
  const [dailyDate, setDailyDate] = useState(initialDailyDate);
  const [dailyStore] = useState(loadDailyStore);
  const dailyCities = useMemo(() => CITY_MAPS.map((m) => ({ id: m.id, dailySince: m.dailySince })), []);
  const dailyChallenge = useMemo(() => getDailyChallenge(dailyDate, dailyCities), [dailyDate, dailyCities]);
  const dailyMap = dailyChallenge ? getCityMapById(dailyChallenge.mapId) : null;
  const dailyPractice = dailyDate !== todayKey;
  const dailyEntry = dailyPractice ? undefined : dailyStore[dailyDate];
  const dailyStreak = getDailyStreak(dailyStore, todayKey);

  const buildDailyLaunchConfig = (challenge: DailyChallenge): GameLaunchConfig => {
    const map = getCityMapById(challenge.mapId);
    const names = getMapOperatorNames(map, locale);
    const [aiNames] = shuffleArray(names.aiPool, challenge.seed);
    const typed = savedHumanName.trim();
    const humanName = typed && !isKnownDefaultHumanName(typed) ? typed : names.defaultHuman;
    return {
      map,
      maxRounds: challenge.rules.maxRounds ?? 20,
      turnTimeoutSec: 0,
      rules: challenge.rules,
      slots: [
        { id: 'human', name: humanName, color: SLOT_COLORS[0], kind: 'human', difficulty: 'medium' },
        ...DAILY_AI_DIFFICULTIES.map((difficulty, i) => ({
          id: `ai-${i + 1}`,
          name: aiNames[i] ?? t('lobby.slot.fallbackAi', { n: i + 1 }),
          color: SLOT_COLORS[i + 1],
          kind: 'ai' as const,
          difficulty,
        })),
      ],
      seed: challenge.seed,
      daily: { date: challenge.date, version: challenge.version, variant: challenge.variant },
    };
  };

  const handleStartDaily = () => {
    if (!dailyChallenge) return;
    if (!dailyPractice && dailyEntry) {
      setShowDailyDoneModal(true);
      return;
    }
    soundEngine.playSfx('gameStart');
    onStartSingle(buildDailyLaunchConfig(dailyChallenge));
  };

  const handleDailyToRegularSetup = () => {
    if (!dailyChallenge) return;
    const cfg = buildDailyLaunchConfig(dailyChallenge);
    const r = dailyChallenge.rules;
    setPlayMode('single');
    setSelectedMapId(dailyChallenge.mapId);
    setFocusedGlobeCityId(dailyChallenge.mapId);
    setMaxRounds(r.maxRounds ?? 20);
    setTurnTimeoutSec(0);
    setLoopDirection(r.loopDirection ?? 'cw');
    setTransferMode(r.transferMode ?? 'forced');
    setMarketVolatility(
      r.marketBeta === 0 ? 'fixed' : (r.marketBeta ?? 0.1) >= 0.18 ? 'dynamic' : 'standard'
    );
    setStartingCash(r.startingCash ?? 1500);
    setStartOrderBonusOn((r.startOrderBonus ?? 0) > 0);
    setBuildRule(r.buildRule ?? 'monopoly');
    setMaxBuildsPerTurn(r.maxBuildsPerTurn ?? 2);
    setSettlementInterval(r.settlementInterval ?? 5);
    setEnableTakeover(r.enableTakeover ?? false);
    setEnableTrade(r.enableTrade ?? false);
    setSlots(cfg.slots);
    setShowDailyDoneModal(false);
    setSetupStep(3);
    setView('setup');
  };

  // Sync city-themed AI & default operator names when map or UI language changes
  useEffect(() => {
    const opNames = getMapOperatorNames(selectedMap, locale);
    setSlots((prev) =>
      prev.map((slot) => {
        if (slot.kind === 'ai') {
          return { ...slot, name: remapAiPoolName(slot.name, selectedMap, locale) };
        }
        if (isKnownDefaultHumanName(slot.name)) {
          return { ...slot, name: opNames.defaultHuman };
        }
        return slot;
      })
    );
    setSavedHumanName((prev) => (isKnownDefaultHumanName(prev) ? opNames.defaultHuman : prev));
    setGuestName((prev) => (isKnownDefaultGuestName(prev) ? opNames.defaultGuest : prev));
  }, [locale, selectedMap]);

  useEffect(() => {
    if (initialRoomCode) {
      setView('join');
      setJoinCode(initialRoomCode);
    }
  }, [initialRoomCode]);

  // Re-read whenever the join form is (re)shown: a room joined earlier in this visit counts too.
  useEffect(() => {
    if (view === 'join' && !guestSnapshot) setRecentRoomCode(loadRecentRoomCode());
  }, [view, guestSnapshot]);

  const globeCities = useMemo<GlobeCityPin[]>(() => {
    const playableIds = new Set(CITY_MAPS.map((m) => m.id));
    const playable: GlobeCityPin[] = CITY_MAPS.map((m) => ({
      id: m.id,
      name: mapName(m),
      subtitle: mapSubtitle(m),
      lat: m.geoCenter?.lat ?? 37.5665,
      lng: m.geoCenter?.lng ?? 126.978,
      available: true,
    }));
    const upcoming: GlobeCityPin[] = [
      {
        id: 'taipei',
        name: t('city.taipei'),
        subtitle: t('city.taipeiSub'),
        lat: 25.033,
        lng: 121.5654,
        available: false,
      },
      {
        id: 'kualalumpur',
        name: t('city.kualalumpur'),
        subtitle: t('city.kualalumpurSub'),
        lat: 3.139,
        lng: 101.6869,
        available: false,
      },
      {
        id: 'milan',
        name: t('city.milan'),
        subtitle: t('city.milanSub'),
        lat: 45.4642,
        lng: 9.19,
        available: false,
      },
      // Tier-2 roadmap candidates (lower priority: tram, ferry, monorail & coastal rail hybrids)
      {
        id: 'istanbul',
        name: t('city.istanbul'),
        subtitle: t('city.istanbulSub'),
        lat: 41.0082,
        lng: 28.9784,
        available: false,
      },
    ].filter((c) => !playableIds.has(c.id));
    return [...playable, ...upcoming];
  }, [mapName, mapSubtitle, t]);

  const cityComplexityById = useMemo<Record<string, MapComplexityInfo>>(() => {
    const out: Record<string, MapComplexityInfo> = {};
    for (const m of CITY_MAPS) {
      out[m.id] = computeMapComplexity(m);
    }
    return out;
  }, []);

  const matchesComplexityFilter = (cityId: string, filter: 'all' | 'simple' | 'moderate' | 'complex') => {
    if (filter === 'all') return true;
    const tier = cityComplexityById[cityId]?.tier;
    if (!tier) return false;
    return filter === 'complex' ? tier === 'complex' || tier === 'extreme' : tier === filter;
  };

  const filteredGlobeCities = useMemo(() => {
    if (complexityFilter === 'all') return globeCities;
    return globeCities.filter((c) => c.available && matchesComplexityFilter(c.id, complexityFilter));
  }, [globeCities, complexityFilter, cityComplexityById]);

  const focusedCity = globeCities.find((c) => c.id === focusedGlobeCityId) ?? globeCities[0];

  const closeSoundRoom = React.useCallback(() => {
    setSoundRoomOpen(false);
    soundEngine.crossfadeBgm({ theme: 'lobby' });
  }, []);
  // Leaving the title hub closes the sound room and brings the lobby music back
  useEffect(() => {
    if (view !== 'hub' && soundRoomOpen) closeSoundRoom();
  }, [view, soundRoomOpen, closeSoundRoom]);

  // When an online room is opened, stay on step 3 (room lobby) and switch to online mode.
  useEffect(() => {
    if (hostSnapshot) {
      setPlayMode('online');
      setSetupStep(3);
    }
  }, [hostSnapshot]);

  // The city list scrolls on its own, so a city chosen on the title globe (or from timezone/locale
  // default, or from the last game) can sit far below the list's first rows when the setup page
  // opens. Bring the focused tile into view: at once when the page opens, smoothly when a globe pin
  // is picked later (ISS-077).
  const cityListRef = useRef<HTMLDivElement>(null);
  const cityListShown = useRef(false);
  useEffect(() => {
    const list = cityListRef.current;
    if (view !== 'setup' || !list) {
      cityListShown.current = false;
      return;
    }
    const tile = list.querySelector<HTMLElement>(`[data-map-id="${focusedGlobeCityId}"]`);
    if (!tile) return;
    const listRect = list.getBoundingClientRect();
    const tileRect = tile.getBoundingClientRect();
    if (listRect.height > 0 && (tileRect.top < listRect.top || tileRect.bottom > listRect.bottom)) {
      const top = list.scrollTop + (tileRect.top - listRect.top) - (list.clientHeight - tileRect.height) / 2;
      list.scrollTo({ top: Math.max(0, top), behavior: cityListShown.current ? 'smooth' : 'auto' });
    }
    cityListShown.current = true;
  }, [view, focusedGlobeCityId, setupStep]);

  // Sound room shuffle moved to another city's track: the globe and the room's list follow it like
  // a pick, without the pin SFX (it would play over the music).
  const followShuffleCity = React.useCallback((mapId: string) => {
    setFocusedGlobeCityId(mapId);
    setSelectedMapId(mapId);
  }, []);

  const handleSelectGlobeCity = (city: GlobeCityPin) => {
    soundEngine.playSfx('pinSelect', { pitchOffset: city.available ? 0 : -3 });
    setFocusedGlobeCityId(city.id);
    if (complexityFilter !== 'all' && (!city.available || !matchesComplexityFilter(city.id, complexityFilter))) {
      setComplexityFilter('all');
    }
    if (city.available) {
      setSelectedMapId(city.id);
    }
  };

  const applyPreset = (preset: 'classic' | 'speed' | 'hyper') => {
    if (preset === 'classic') {
      setMaxRounds(30);
      setLoopDirection('cw');
      setTransferMode('forced');
      setMarketVolatility('standard');
      setStartingCash(1500);
      setStartOrderBonusOn(true);
      setBuildRule('monopoly');
      setMaxBuildsPerTurn(2);
      setSettlementInterval(5);
      setEnableTakeover(false);
      setEnableTrade(false);
    } else if (preset === 'speed') {
      setMaxRounds(20);
      setLoopDirection('cw');
      setTransferMode('forced');
      setMarketVolatility('standard');
      setStartingCash(1500);
      setStartOrderBonusOn(false);
      setBuildRule('free');
      setMaxBuildsPerTurn(2);
      setSettlementInterval(3);
      setEnableTakeover(false);
      setEnableTrade(false);
    } else {
      setMaxRounds(30);
      setLoopDirection('ccw');
      setTransferMode('choice');
      setMarketVolatility('dynamic');
      setStartingCash(2200);
      setStartOrderBonusOn(false);
      setBuildRule('free');
      setMaxBuildsPerTurn(3);
      setSettlementInterval(3);
      setEnableTakeover(true);
      setEnableTrade(true);
    }
  };

  const activePreset: RulePresetId = useMemo(() => {
    if (
      maxRounds === 30 &&
      loopDirection === 'cw' &&
      transferMode === 'forced' &&
      marketVolatility === 'standard' &&
      startingCash === 1500 &&
      startOrderBonusOn &&
      buildRule === 'monopoly' &&
      maxBuildsPerTurn === 2 &&
      settlementInterval === 5 &&
      !enableTakeover &&
      !enableTrade
    ) {
      return 'classic';
    }
    if (
      maxRounds === 20 &&
      loopDirection === 'cw' &&
      transferMode === 'forced' &&
      marketVolatility === 'standard' &&
      startingCash === 1500 &&
      !startOrderBonusOn &&
      buildRule === 'free' &&
      maxBuildsPerTurn === 2 &&
      settlementInterval === 3 &&
      !enableTakeover &&
      !enableTrade
    ) {
      return 'speed';
    }
    if (
      maxRounds === 30 &&
      loopDirection === 'ccw' &&
      transferMode === 'choice' &&
      marketVolatility === 'dynamic' &&
      startingCash === 2200 &&
      !startOrderBonusOn &&
      buildRule === 'free' &&
      maxBuildsPerTurn === 3 &&
      settlementInterval === 3 &&
      enableTakeover &&
      enableTrade
    ) {
      return 'hyper';
    }
    return 'custom';
  }, [
    maxRounds,
    loopDirection,
    transferMode,
    marketVolatility,
    startingCash,
    startOrderBonusOn,
    buildRule,
    maxBuildsPerTurn,
    settlementInterval,
    enableTakeover,
    enableTrade,
  ]);

  const updateSlot = (idx: number, patch: Partial<PlayerSlotConfig>) => {
    if (idx === 0 && patch.name !== undefined && slots[0].kind === 'human') {
      setSavedHumanName(patch.name);
    }
    setSlots((prev) => prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  };

  const setSlotKind = (idx: number, kind: 'human' | 'ai') => {
    setSlots((prev) => {
      if (prev[idx]?.kind === kind) return prev;
      const opNames = getMapOperatorNames(selectedMap, locale);
      if (kind === 'ai') {
        const usedNames = new Set(prev.filter((_, i) => i !== idx).map((s) => s.name));
        const candidate =
          opNames.aiPool.find((n) => !usedNames.has(n)) ??
          pickRandomAiNames(1, locale, selectedMap)[0] ??
          opNames.defaultHuman;
        return prev.map((s, i) => (i === idx ? { ...s, kind: 'ai', name: candidate } : s));
      }
      const defaultName =
        idx === 0
          ? savedHumanName || opNames.defaultHuman
          : `${t('lobby.role.humanTag')} ${idx + 1}`;
      return prev.map((s, i) => (i === idx ? { ...s, kind: 'human', name: defaultName } : s));
    });
  };

  const isSpectateMode = slots.every((s) => s.kind === 'ai');
  const localHumanCount = slots.filter((s) => s.kind === 'human').length;

  /** Amounts quoted by the setting explanations (only the start-order bonus uses them) */
  const settingHelpParams = {
    startBonus2: money(CLASSIC_START_ORDER_BONUS, selectedMap),
    startBonus3: money(2 * CLASSIC_START_ORDER_BONUS, selectedMap),
    startBonus4: money(3 * CLASSIC_START_ORDER_BONUS, selectedMap),
  };

  /** Setting name plus a "?" toggle that shows a one-line explanation under the row */
  const renderSettingLabel = (id: SettingHelpId) => {
    const label = t(`lobby.setting.${id}`);
    const open = openSettingHelp === id;
    return (
      <span className="setting-label-row">
        <span className="setting-label">{label}</span>
        <button
          type="button"
          className="btn setting-help-btn"
          aria-label={t('lobby.settingHelpAria', { setting: label })}
          aria-expanded={open}
          aria-controls={`setting-help-${id}`}
          title={t(`lobby.settingHelp.${id}`, settingHelpParams)}
          onClick={() => setOpenSettingHelp(open ? null : id)}
        >
          <UiIcon name="help" pos="solo" />
        </button>
      </span>
    );
  };

  const renderSettingHelp = (id: SettingHelpId) =>
    openSettingHelp === id ? (
      <p id={`setting-help-${id}`} className="setting-help">
        {t(`lobby.settingHelp.${id}`, settingHelpParams)}
      </p>
    ) : null;

  const buildRuleOptions = (): Partial<RuleOptions> => {
    const market =
      marketVolatility === 'fixed'
        ? { marketBeta: 0, marketMinFactor: 1, marketMaxFactor: 1 }
        : marketVolatility === 'dynamic'
        ? { marketBeta: 0.2, marketMinFactor: 0.6, marketMaxFactor: 1.4 }
        : { marketBeta: 0.1, marketMinFactor: 0.8, marketMaxFactor: 1.2 };
    return {
      preset: activePreset === 'classic' ? 'classic' : 'custom',
      loopDirection,
      transferMode,
      buildRule,
      maxBuildsPerTurn,
      enableTakeover,
      enableTrade,
      startingCash,
      startOrderBonus: startOrderBonusOn ? CLASSIC_START_ORDER_BONUS : 0,
      settlementInterval,
      maxRounds,
      ...market,
    };
  };

  const startSingleGame = () => {
    soundEngine.playSfx('gameStart');
    if (tutorialActive) {
      const sgMap = getCityMapById('singapore');
      const ops = getMapOperatorNames(sgMap, locale);
      const aiNames = ops.aiPool.slice(0, 3);
      onStartSingle({
        map: sgMap,
        maxRounds: 30,
        turnTimeoutSec: 0,
        seed: 35,
        isTutorial: true,
        rules: {
          preset: 'classic',
          startOrderBonus: CLASSIC_START_ORDER_BONUS,
        },
        slots: [
          { id: 'p1', name: ops.defaultHuman, color: SLOT_COLORS[0], kind: 'human', difficulty: 'medium' },
          { id: 'p2', name: aiNames[0] ?? 'AI 1', color: SLOT_COLORS[1], kind: 'ai', difficulty: 'beginner' },
          { id: 'p3', name: aiNames[1] ?? 'AI 2', color: SLOT_COLORS[2], kind: 'ai', difficulty: 'beginner' },
          { id: 'p4', name: aiNames[2] ?? 'AI 3', color: SLOT_COLORS[3], kind: 'ai', difficulty: 'beginner' },
        ],
      });
      return;
    }
    const cleaned = slots.map((s, i) => ({
      ...s,
      name:
        s.name.trim() ||
        (s.kind === 'human' ? t('lobby.slot.fallbackHuman', { n: i + 1 }) : t('lobby.slot.fallbackAi', { n: i })),
    }));
    onStartSingle({
      map: selectedMap,
      maxRounds,
      turnTimeoutSec,
      rules: buildRuleOptions(),
      slots: cleaned,
    });
  };

  const handleSingleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startSingleGame();
  };

  const handleCreateHostRoom = () => {
    onCreateHostRoom({
      hostName: slots[0].name.trim() || getMapOperatorNames(selectedMap, locale).defaultHuman,
      mapId: selectedMapId,
      maxRounds,
      turnTimeoutSec: turnTimeoutSec || 45,
      rules: buildRuleOptions(),
    });
  };

  const handleCopyInvite = () => {
    if (!hostSnapshot) return;
    const url = `${window.location.origin}/?room=${hostSnapshot.roomId}`;
    void navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleCopyAgentPrompt = () => {
    if (!hostSnapshot) return;
    const origin = window.location.origin;
    const prompt = t('lobby.host.agentPrompt', { origin, room: hostSnapshot.roomId });
    void navigator.clipboard?.writeText(prompt);
    setCopiedAgent(true);
    setTimeout(() => setCopiedAgent(false), 1800);
  };

  const allRemoteSeatsReady =
    hostSnapshot !== null &&
    hostSnapshot.seats.every((s) => s.kind !== 'remote' || (s.clientId !== null && s.connected));

  const renderLangPicker = () => (
    <div className="header-right-tools">
      <ReportIssueButton mapId={selectedMap.id} />
      <button
        type="button"
        className="btn audio-toggle-btn"
        aria-label={t('common.manual')}
        title={t('common.manual')}
        onClick={() => setShowManualModal(true)}
      >
        <UiIcon name="help" pos="solo" />
      </button>
      <AudioControlButton />
      <GraphicsControlButton />
      <label className="lang-picker" aria-label="Language">
        <span className="lang-picker-icon" aria-hidden="true">
          <UiIcon name="language" pos="solo" />
        </span>
        <select
          className="lang-select"
          value={locale}
          onChange={(e) => setLocale(e.target.value as LocaleCode)}
        >
          {AVAILABLE_LOCALES.map((opt) => (
            <option key={opt.code} value={opt.code}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );

  const handleLobbyClickSound = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (target.closest('.audio-ctrl-wrap') || target.closest('.map-tile') || target.closest('.globe-pin-label')) {
      return;
    }
    const btn = target.closest('button');
    if (btn && !btn.disabled && btn.type !== 'submit') {
      soundEngine.playSfx('click');
    }
  };

  const activeMapForSummary = hostSnapshot ? getCityMapById(hostSnapshot.mapId) : selectedMap;
  const activeRoundsForSummary = hostSnapshot ? hostSnapshot.maxRounds : maxRounds;
  const stepCitySummary = mapName(activeMapForSummary);
  const stepRulesSummary = `${t(`lobby.preset.${activePreset}`)} · ${t('common.roundsShort', {
    rounds: activeRoundsForSummary,
  })}`;
  const stepPlayersSummary =
    playMode === 'online'
      ? t('lobby.seat.online')
      : isSpectateMode
      ? t('lobby.spectateBadge')
      : localHumanCount === 4
      ? '4P'
      : `${localHumanCount}P · AI ${4 - localHumanCount}`;

  return (
    <div className={`lobby-root ${view === 'setup' ? 'setup-wizard-root' : ''}`} onClick={handleLobbyClickSound}>
      <div
        className={`lobby-card ${view === 'hub' ? 'hub-mode' : ''} ${
          view === 'setup' ? 'setup-wizard-card' : ''
        }`}
      >
        {/* ================= HEADER ================= */}
        {view === 'hub' ? (
          <header className="lobby-header">
            <div className="lobby-top-row">
              <div className="lobby-brand">
                <img src="/favicon.svg" alt="Metro Marble" className="lobby-logo-img" />
                <div>
                  <h1>METRO MARBLE</h1>
                  <p>{t('lobby.subtitle')}</p>
                </div>
              </div>
              {renderLangPicker()}
            </div>
          </header>
        ) : (
          <header className="lobby-sub-header">
            <button
              type="button"
              className="btn"
              onClick={() => setView('hub')}
            >
              <UiIcon name="back" />{t('lobby.backHome')}
            </button>
            <h1 className="lobby-sub-title">
              {view === 'setup' ? (
                t('lobby.setupTitle')
              ) : view === 'join' ? (
                <>
                  <UiIcon name="link" />
                  {t('lobby.hub.joinRoom')}
                </>
              ) : (
                <>
                  <UiIcon name="history" />
                  {t('lobby.hub.history', { count: history.length })}
                </>
              )}
            </h1>
            {renderLangPicker()}
          </header>
        )}

        {/* ================= VIEW 1: TITLE HUB ================= */}
        {view === 'hub' && (
          <div className="hub-body">
            <div className="hub-globe-stage">
              <CityGlobePicker
                cities={globeCities}
                selectedId={focusedGlobeCityId}
                onSelect={handleSelectGlobeCity}
              />
              <button
                type="button"
                className={`btn hub-sound-room-btn ${soundRoomOpen ? 'active' : ''}`}
                aria-label={t('soundRoom.open')}
                title={t('soundRoom.open')}
                aria-pressed={soundRoomOpen}
                onClick={() => (soundRoomOpen ? closeSoundRoom() : setSoundRoomOpen(true))}
              >
                <UiIcon name="music" />
              </button>
              <div className="hub-city-caption">
                <span className="hub-city-name">{focusedCity.name}</span>
                <span className="muted" style={{ fontSize: 12 }}>
                  {focusedCity.available ? focusedCity.subtitle : `${focusedCity.subtitle} · ${t('lobby.citySoon')}`}
                </span>
              </div>
              {soundRoomOpen && (
                <React.Suspense fallback={null}>
                  <SoundRoom
                    cityName={focusedCity.name}
                    map={CITY_MAPS.find((m) => m.id === focusedCity.id)}
                    onClose={closeSoundRoom}
                    onShuffleCity={followShuffleCity}
                  />
                </React.Suspense>
              )}
            </div>

            <div className="hub-actions">
              <button
                type="button"
                className="hub-hero-btn"
                data-tutorial-id="hub-new-game"
                onClick={() => {
                  setSetupStep(hostSnapshot ? 3 : 1);
                  setView('setup');
                }}
              >
                <span className="hub-btn-title"><UiIcon name="newGame" />{t('lobby.hub.newGame')}</span>
                <span className="hub-btn-sub">{t('lobby.hub.newGameDesc')}</span>
              </button>

              {dailyChallenge && dailyMap && (
                <div className="hub-daily">
                  <button type="button" className="hub-card-btn hub-daily-btn" onClick={handleStartDaily}>
                    <span className="hub-btn-title">
                      <UiIcon name="daily" />
                      {t('daily.hubTitle')}
                      {dailyPractice && <span className="hub-daily-tag">{t('daily.practiceTag')}</span>}
                      {!dailyPractice && dailyEntry && (
                        <span className="hub-daily-tag done">{t('daily.doneTag')}</span>
                      )}
                    </span>
                    <span className="hub-btn-sub">
                      {t('daily.hubMeta', {
                        date: dailyChallenge.date,
                        map: mapName(dailyMap),
                        rules: `${t(dailyVariantLabelKey(dailyChallenge.variant))} ${t('common.roundsShort', {
                          rounds: dailyChallenge.rules.maxRounds ?? 20,
                        })}`,
                      })}
                    </span>
                    <span className="hub-daily-record">
                      {dailyPractice
                        ? t('daily.practiceNote')
                        : dailyEntry
                        ? t('daily.todayRecord', {
                            rank: dailyEntry.first.rank,
                            players: dailyEntry.first.players,
                            worth: money(dailyEntry.first.worth, dailyMap),
                            unit: '',
                          })
                        : t('daily.notPlayed')}
                    </span>
                    {dailyEntry && dailyEntry.attempts > 1 && (
                      <span className="hub-daily-record">
                        {t('daily.bestRecord', {
                          rank: dailyEntry.best.rank,
                          worth: money(dailyEntry.best.worth, dailyMap),
                          unit: '',
                          attempts: dailyEntry.attempts,
                        })}
                      </span>
                    )}
                    {dailyStreak > 0 && (
                      <span className="hub-daily-streak">
                        <UiIcon name="streak" />
                        {t('daily.streak', { days: dailyStreak })}
                      </span>
                    )}
                  </button>
                  {dailyPractice && (
                    <button type="button" className="btn hub-daily-today" onClick={() => setDailyDate(todayKey)}>
                      <UiIcon name="daily" />
                      {t('daily.backToToday')}
                    </button>
                  )}
                </div>
              )}

              <div className="hub-secondary-grid">
                <button
                  type="button"
                  className="hub-card-btn"
                  onClick={() => setView('join')}
                >
                  <span className="hub-btn-title"><UiIcon name="link" />{t('lobby.hub.joinRoom')}</span>
                  <span className="hub-btn-sub">{t('lobby.hub.joinRoomDesc')}</span>
                </button>
                <button
                  type="button"
                  className="hub-card-btn"
                  onClick={() => {
                    setHistory(loadReplayHistory());
                    setView('history');
                  }}
                >
                  <span className="hub-btn-title">
                    <UiIcon name="history" />{t('lobby.hub.history', { count: history.length })}
                  </span>
                  <span className="hub-btn-sub">{t('lobby.hub.historyDesc')}</span>
                </button>
              </div>

              {onStartTutorial && (
                <button
                  type="button"
                  className={`hub-card-btn hub-tutorial-btn ${!tutorialDone ? 'recommended' : ''}`}
                  data-qa="start-tutorial"
                  onClick={onStartTutorial}
                >
                  <span className="hub-btn-title">
                    <UiIcon name="help" />
                    {t('tutorial.hubTitle')}
                    {!tutorialDone && <span className="hub-tutorial-tag">{t('tutorial.recommendedTag')}</span>}
                  </span>
                  <span className="hub-btn-sub">{t('tutorial.hubDesc')}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* ================= VIEW 2: UNIFIED NEW GAME SETUP ================= */}
        {view === 'setup' && (
          <div className="lobby-form-body setup-wizard-body">
            {/* Mobile / Tablet 3-step stepper bar (hidden on desktop) */}
            <nav className="setup-stepper" role="tablist" aria-label={t('lobby.setupTitle')}>
              <button
                type="button"
                role="tab"
                data-qa="setup-step-1"
                aria-selected={setupStep === 1}
                disabled={hostSnapshot !== null}
                className={`setup-step-tab ${setupStep === 1 ? 'active' : ''} ${setupStep > 1 ? 'done' : ''}`}
                onClick={() => setSetupStep(1)}
              >
                <span className="setup-step-head">
                  <span className="setup-step-num">1</span>
                  <span className="setup-step-label">{t('lobby.step.city')}</span>
                </span>
                <span className="setup-step-value">{stepCitySummary}</span>
              </button>
              <button
                type="button"
                role="tab"
                data-qa="setup-step-2"
                aria-selected={setupStep === 2}
                disabled={hostSnapshot !== null}
                className={`setup-step-tab ${setupStep === 2 ? 'active' : ''} ${setupStep > 2 ? 'done' : ''}`}
                onClick={() => setSetupStep(2)}
              >
                <span className="setup-step-head">
                  <span className="setup-step-num">2</span>
                  <span className="setup-step-label">{t('lobby.step.rules')}</span>
                </span>
                <span className="setup-step-value">{stepRulesSummary}</span>
              </button>
              <button
                type="button"
                role="tab"
                data-qa="setup-step-3"
                aria-selected={setupStep === 3}
                className={`setup-step-tab ${setupStep === 3 ? 'active' : ''}`}
                onClick={() => setSetupStep(3)}
              >
                <span className="setup-step-head">
                  <span className="setup-step-num">3</span>
                  <span className="setup-step-label">{t('lobby.step.players')}</span>
                </span>
                <span className="setup-step-value">{stepPlayersSummary}</span>
              </button>
            </nav>

            <div className="setup-steps-container">
              {hostSnapshot !== null && (
                <div className="room-settings-summary">
                  <span className="rule-chip accent">
                    <UiIcon name="online" />
                    {stepCitySummary}
                  </span>
                  <span className="rule-chip">{stepRulesSummary}</span>
                </div>
              )}

              {/* 1. City Map (3D Interactive Globe + City Cards) */}
              {hostSnapshot === null && (
                <section
                  className={`lobby-section setup-step-panel setup-step-city ${
                    setupStep === 1 ? 'is-active' : ''
                  }`}
                >
                  <div className="section-row">
                    <h2>{t('lobby.section.map')}</h2>
                    <span className="muted setup-globe-hint" style={{ fontSize: 12 }}>
                      {t('lobby.globeHint')}
                    </span>
                  </div>
                  <div className="globe-picker-layout">
                    <CityGlobePicker
                      cities={globeCities}
                      selectedId={focusedGlobeCityId}
                      onSelect={handleSelectGlobeCity}
                      compact
                    />
                    <div className="globe-city-column">
                      <div
                        className="complexity-filter-bar"
                        role="group"
                        aria-label={t('lobby.complexity.label')}
                      >
                        {(['all', 'simple', 'moderate', 'complex'] as const).map((tier) => (
                          <button
                            type="button"
                            key={tier}
                            data-qa={`complexity-filter-${tier}`}
                            aria-pressed={complexityFilter === tier}
                            className={`complexity-filter-chip tier-${tier} ${
                              complexityFilter === tier ? 'active' : ''
                            }`}
                            onClick={() => setComplexityFilter(tier)}
                          >
                            {tier !== 'all' && <ComplexityNetworkIcon tier={tier} />}
                            <span>{t(`lobby.complexity.${tier}`)}</span>
                          </button>
                        ))}
                      </div>
                      <div className="globe-city-list" ref={cityListRef}>
                        {filteredGlobeCities.map((city) => {
                          const complexity = city.available ? cityComplexityById[city.id] : undefined;
                          const complexityText = complexity
                            ? `${t('lobby.complexity.label')}: ${t(`lobby.complexity.${complexity.tier}`)}`
                            : undefined;
                          return (
                            <button
                              type="button"
                              key={city.id}
                              data-map-id={city.id}
                              className={`map-tile ${selectedMapId === city.id ? 'selected' : ''} ${
                                !city.available ? 'disabled' : ''
                              }`}
                              onClick={() => handleSelectGlobeCity(city)}
                            >
                              <div className="map-tile-title">
                                <span className="map-tile-name">{city.name}</span>
                                {!city.available ? (
                                  <span className="city-soon-tag">{t('lobby.citySoon')}</span>
                                ) : complexity ? (
                                  <span
                                    className="complexity-badge-icon"
                                    title={complexityText}
                                    aria-label={complexityText}
                                  >
                                    <ComplexityNetworkIcon tier={complexity.tier} />
                                  </span>
                                ) : null}
                              </div>
                              <div className="map-tile-sub">{city.subtitle}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* 2. Game Rules (Presets + Summary Chips + Detail Modal) */}
              {hostSnapshot === null && (
                <section
                  data-tutorial-id="setup-rules"
                  className={`lobby-section setup-step-panel setup-step-rules ${
                    setupStep === 2 ? 'is-active' : ''
                  }`}
                >
                  <div className="section-row">
                    <h2>{t('lobby.section.settings')}</h2>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => setShowRulesModal(true)}
                    >
                      <UiIcon name="settings" />{t('lobby.rulesModalBtn')}
                    </button>
                  </div>
                  <div className="preset-grid">
                    {(['classic', 'speed', 'hyper'] as const).map((pid) => (
                      <button
                        type="button"
                        key={pid}
                        className={`preset-card ${activePreset === pid ? 'selected' : ''}`}
                        onClick={() => applyPreset(pid)}
                      >
                        <div className="preset-title">
                          <UiIcon name={PRESET_ICONS[pid]} />
                          {t(`lobby.preset.${pid}`)}
                        </div>
                        <div className="preset-desc">{t(`lobby.preset.${pid}Desc`)}</div>
                      </button>
                    ))}
                  </div>
                  <div className="rule-summary-chips">
                    <span className="rule-chip">{t('common.roundsShort', { rounds: maxRounds })}</span>
                    <span className="rule-chip">
                      {turnTimeoutSec === 0
                        ? `${t('lobby.setting.turnTimeout')} ${t('common.unlimited')}`
                        : `${t('lobby.setting.turnTimeout')} ${t('common.seconds', { sec: turnTimeoutSec })}`}
                    </span>
                    <span className="rule-chip">{t(`lobby.setting.loopDirection.${loopDirection}`)}</span>
                    <span className="rule-chip">
                      {t('lobby.setting.transferMode')} {t(`lobby.setting.transferMode.${transferMode}`)}
                    </span>
                    <span className="rule-chip">
                      {t('lobby.setting.marketVolatility')} {t(`lobby.setting.marketVolatility.${marketVolatility}`)}
                    </span>
                    <span className="rule-chip">
                      {money(startingCash, selectedMap)}
                    </span>
                    {startOrderBonusOn && (
                      <span className="rule-chip accent">
                        <UiIcon name="cash" />
                        {t('lobby.setting.startOrderBonus')}
                      </span>
                    )}
                    <span className="rule-chip">{t(`lobby.setting.buildRule.${buildRule}`)}</span>
                    <span className="rule-chip">
                      {maxBuildsPerTurn === 0
                        ? `${t('lobby.setting.maxBuildsPerTurn')} ${t('common.unlimited')}`
                        : t('lobby.setting.buildsChip', { count: maxBuildsPerTurn })}
                    </span>
                    <span className="rule-chip">
                      {t(
                        settlementInterval === 5
                          ? 'lobby.setting.settlementInterval.5'
                          : 'lobby.setting.settlementInterval.3'
                      )}
                    </span>
                    {enableTakeover && (
                      <span className="rule-chip accent">
                        <UiIcon name="takeover" />
                        {t('lobby.setting.takeover')}
                      </span>
                    )}
                    {enableTrade && (
                      <span className="rule-chip accent">
                        <UiIcon name="trade" />
                        {t('lobby.setting.trade')}
                      </span>
                    )}
                  </div>
                </section>
              )}

              {/* 3. Participants: Single Play OR Online Host */}
              <div
                className={`setup-step-panel setup-step-players ${
                  setupStep === 3 ? 'is-active' : ''
                }`}
              >
                <section className="lobby-section">
                  <div className="section-row">
                    <h2>{hostSnapshot ? t('lobby.host.seatsTitle') : t('lobby.section.players')}</h2>
                    {playMode === 'single' &&
                      (isSpectateMode ? (
                        <span className="spectate-pill">
                          <UiIcon name="spectate" />
                          {t('lobby.spectateBadge')}
                        </span>
                      ) : localHumanCount >= 2 ? (
                        <span className="spectate-pill" style={{ borderColor: '#38bdf8', color: '#7dd3fc' }}>
                          <UiIcon name="roster" />
                          {localHumanCount}P
                        </span>
                      ) : null)}
                  </div>

                  {/* Play Mode Switcher: Single vs Online Room (scoped to Step 3) */}
                  <div className="mode-switch-bar" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={playMode === 'single'}
                      className={`mode-switch-tab ${playMode === 'single' ? 'active' : ''}`}
                      disabled={hostSnapshot !== null}
                      onClick={() => setPlayMode('single')}
                    >
                      <UiIcon name="newGame" />{t('lobby.mode.single')}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={playMode === 'online'}
                      className={`mode-switch-tab ${playMode === 'online' ? 'active' : ''}`}
                      onClick={() => setPlayMode('online')}
                    >
                      <UiIcon name="online" />{t('lobby.mode.online')}
                    </button>
                  </div>

                  {playMode === 'single' ? (
                    <form id="single-setup-form" onSubmit={handleSingleSubmit} className="single-roster-form">
                      <div className="roster-list">
                        {slots.map((slot, idx) => (
                          <div
                            key={slot.id}
                            className={`roster-row ${slot.kind === 'human' ? 'is-human' : 'is-ai'}`}
                            style={{ borderLeftColor: slot.color }}
                          >
                            <div className="roster-badge" style={{ background: slot.color }}>
                              P{idx + 1}
                            </div>
                            <div className="role-switch" role="group" aria-label={`P${idx + 1} role`}>
                              <button
                                type="button"
                                className={`role-switch-btn ${slot.kind === 'human' ? 'active' : ''}`}
                                onClick={() => setSlotKind(idx, 'human')}
                              >
                                {idx === 0 ? t('lobby.role.me') : t('lobby.role.humanTag')}
                              </button>
                              <button
                                type="button"
                                className={`role-switch-btn ${slot.kind === 'ai' ? 'active' : ''}`}
                                onClick={() => setSlotKind(idx, 'ai')}
                              >
                                {t('lobby.role.localAi')}
                              </button>
                            </div>
                            {slot.kind === 'human' ? (
                              <input
                                type="text"
                                className="roster-input"
                                value={slot.name}
                                maxLength={14}
                                onChange={(e) => updateSlot(idx, { name: e.target.value })}
                                placeholder={t('lobby.playerNamePlaceholder')}
                                aria-label={t('lobby.slot.nameAria', { n: idx + 1 })}
                              />
                            ) : (
                              <div className="roster-ai-name" title={t('lobby.aiNameTooltip')}>
                                {slot.name}
                              </div>
                            )}
                            {slot.kind === 'human' ? (
                              <div className="roster-human-tag">{t('lobby.role.humanTag')}</div>
                            ) : (
                              <div className="diff-group">
                                {DIFF_OPTIONS.map((opt) => (
                                  <button
                                    type="button"
                                    key={opt.value}
                                    title={t(`ai.diff.${opt.value}`)}
                                    className={`diff-btn ${slot.difficulty === opt.value ? 'active' : ''}`}
                                    onClick={() => updateSlot(idx, { difficulty: opt.value })}
                                  >
                                    {t(`ai.diff.${opt.value}`)}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      <footer className="lobby-footer desktop-setup-footer">
                        <div className="lobby-hints desktop-only-hints">
                          <span>{t('lobby.hint.desktop1')}</span>
                          <span>{t('lobby.hint.desktop2')}</span>
                        </div>
                        <div className="lobby-hints touch-only-hints">
                          <span>{t('lobby.hint.touch')}</span>
                        </div>
                        <button
                          type="submit"
                          className="btn btn-primary btn-xl"
                          data-qa="start-single"
                          data-tutorial-id="setup-start-game"
                        >
                          {isSpectateMode ? (
                            <>
                              <UiIcon name="spectate" />
                              {t('lobby.startSpectate')}
                            </>
                          ) : (
                            <>
                              <UiIcon name="newGame" />
                              {t('lobby.startSingle')}
                            </>
                          )}
                        </button>
                      </footer>
                    </form>
                  ) : !hostSnapshot ? (
                    <div className="online-host-panel">
                      <p className="muted" style={{ fontSize: 13, margin: 0 }}>
                        {t('lobby.host.desc')}
                      </p>
                      <div className="online-setup-row">
                        <label className="online-field">
                          <span>{t('lobby.host.nameLabel')}</span>
                          <input
                            type="text"
                            className="roster-input"
                            value={slots[0].name}
                            maxLength={14}
                            onChange={(e) => updateSlot(0, { name: e.target.value })}
                          />
                        </label>
                      </div>
                      <p className="muted online-apply-note" style={{ fontSize: 12, margin: 0 }}>
                        {t('lobby.host.applyNote')}
                      </p>
                      <footer className="lobby-footer desktop-setup-footer">
                        <div className="lobby-hints">
                          <span>{t('lobby.host.applyNote')}</span>
                        </div>
                        <button
                          type="button"
                          className="btn btn-primary btn-xl"
                          onClick={handleCreateHostRoom}
                        >
                          <UiIcon name="online" />{t('lobby.host.openRoom')}
                        </button>
                      </footer>
                    </div>
                  ) : (
                    <div className="online-host-panel">
                      <div className="room-code-banner">
                        <div>
                          <div className="muted" style={{ fontSize: 12 }}>
                            {t('lobby.host.roomCodeLabel', { status: hostConnStatus })}
                          </div>
                          <div className="room-code-text">{hostSnapshot.roomId}</div>
                        </div>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                          <button type="button" className="btn btn-primary" onClick={handleCopyInvite}>
                            {copied ? (
                              <>
                                <UiIcon name="check" />
                                {t('lobby.host.copiedInvite')}
                              </>
                            ) : (
                              <>
                                <UiIcon name="link" />
                                {t('lobby.host.copyInvite')}
                              </>
                            )}
                          </button>
                          <button type="button" className="btn btn-success" onClick={handleCopyAgentPrompt}>
                            {copiedAgent ? (
                              <>
                                <UiIcon name="check" />
                                {t('lobby.host.copiedAgent')}
                              </>
                            ) : (
                              <>
                                <UiIcon name="agent" />
                                {t('lobby.host.copyAgent')}
                              </>
                            )}
                          </button>
                          <button type="button" className="btn btn-danger" onClick={onCloseHostRoom}>
                            {t('lobby.host.closeRoom')}
                          </button>
                        </div>
                      </div>

                      <div className="roster-list">
                        {hostSnapshot.seats.map((seat, idx) => (
                          <div key={seat.id} className="roster-row" style={{ borderLeftColor: seat.color }}>
                            <div className="roster-badge" style={{ background: seat.color }}>
                              P{idx + 1}
                            </div>
                            <div className="roster-role">
                              {seat.kind === 'host' ? (
                                t('lobby.host.hostMe')
                              ) : seat.kind === 'remote' ? (
                                seat.connected ? (
                                  <>
                                    <UiIcon name="connected" color="#22c55e" size="0.72em" />
                                    {t('lobby.host.onlineJoined')}
                                  </>
                                ) : (
                                  <>
                                    <UiIcon name="waiting" />
                                    {t('lobby.host.waitingJoin')}
                                  </>
                                )
                              ) : (
                                t('lobby.role.localAi')
                              )}
                            </div>
                            <div className="roster-ai-name">
                              {seat.kind === 'remote' && !seat.connected
                                ? t('lobby.host.waitingCode')
                                : seat.name}
                            </div>
                            {seat.kind === 'host' ? (
                              <div className="roster-human-tag">{t('lobby.host.hostTag')}</div>
                            ) : (
                              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                                <button
                                  type="button"
                                  className={`diff-btn ${seat.kind === 'remote' ? 'active' : ''}`}
                                  onClick={() => {
                                    const next = hostSnapshot.seats.map((s, i) =>
                                      i === idx
                                        ? {
                                            ...s,
                                            kind: 'remote' as const,
                                            clientId: null,
                                            connected: false,
                                          }
                                        : s
                                    );
                                    onUpdateHostSeats(next, hostSnapshot.mapId, hostSnapshot.maxRounds);
                                  }}
                                >
                                  {t('lobby.seat.online')}
                                </button>
                                <button
                                  type="button"
                                  className={`diff-btn ${seat.kind === 'local_ai' ? 'active' : ''}`}
                                  onClick={() => {
                                    const randName = pickRandomAiNames(1, locale, selectedMap)[0];
                                    const next = hostSnapshot.seats.map((s, i) =>
                                      i === idx
                                        ? {
                                            ...s,
                                            kind: 'local_ai' as const,
                                            name: randName,
                                            clientId: null,
                                            connected: true,
                                          }
                                        : s
                                    );
                                    onUpdateHostSeats(next, hostSnapshot.mapId, hostSnapshot.maxRounds);
                                  }}
                                >
                                  {t('lobby.role.localAi')}
                                </button>
                                {seat.kind === 'local_ai' && (
                                  <select
                                    className="select-btn"
                                    value={seat.difficulty}
                                    onChange={(e) => {
                                      const next = hostSnapshot.seats.map((s, i) =>
                                        i === idx ? { ...s, difficulty: e.target.value as AiDifficulty } : s
                                      );
                                      onUpdateHostSeats(next, hostSnapshot.mapId, hostSnapshot.maxRounds);
                                    }}
                                  >
                                    {DIFF_OPTIONS.map((o) => (
                                      <option key={o.value} value={o.value}>
                                        {t(`ai.diff.${o.value}`)}
                                      </option>
                                    ))}
                                  </select>
                                )}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      <footer className="lobby-footer desktop-setup-footer">
                        <div className="lobby-hints">
                          <span>
                            {allRemoteSeatsReady ? (
                              <>
                                <UiIcon name="check" />
                                {t('lobby.host.allReady')}
                              </>
                            ) : (
                              <>
                                <UiIcon name="waiting" />
                                {t('lobby.host.waitingSeats')}
                              </>
                            )}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="btn btn-success btn-xl"
                          disabled={!allRemoteSeatsReady}
                          onClick={onStartHostGame}
                        >
                          <UiIcon name="newGame" />{t('lobby.host.startOnline')}
                        </button>
                      </footer>
                    </div>
                  )}
                </section>
              </div>
            </div>

            {/* Mobile / Tablet sticky wizard navigation footer (hidden on desktop) */}
            <footer className="setup-wizard-footer">
              {setupStep === 1 && (
                <>
                  {playMode === 'single' && !hostSnapshot && (
                    <button
                      type="button"
                      className="btn setup-quick-start-btn"
                      data-qa="quick-start"
                      onClick={startSingleGame}
                    >
                      <UiIcon name="newGame" />
                      {t('lobby.step.quickStart')}
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-primary setup-next-btn"
                    data-qa="setup-next"
                    onClick={() => setSetupStep(2)}
                  >
                    {t('lobby.step.next')} · {t('lobby.step.rules')}
                    <UiIcon name="next" pos="trail" />
                  </button>
                </>
              )}
              {setupStep === 2 && (
                <>
                  <button
                    type="button"
                    className="btn setup-prev-btn"
                    data-qa="setup-prev"
                    onClick={() => setSetupStep(1)}
                  >
                    <UiIcon name="prev" />
                    {t('lobby.step.prev')}
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary setup-next-btn"
                    data-qa="setup-next"
                    onClick={() => setSetupStep(3)}
                  >
                    {t('lobby.step.next')} · {t('lobby.step.players')}
                    <UiIcon name="next" pos="trail" />
                  </button>
                </>
              )}
              {setupStep === 3 && (
                <>
                  {!hostSnapshot && (
                    <button
                      type="button"
                      className="btn setup-prev-btn"
                      data-qa="setup-prev"
                      onClick={() => setSetupStep(2)}
                    >
                      <UiIcon name="prev" />
                      {t('lobby.step.prev')}
                    </button>
                  )}
                  {playMode === 'single' ? (
                    <button
                      type="submit"
                      form="single-setup-form"
                      className="btn btn-primary setup-next-btn"
                      data-qa="wizard-start-single"
                      data-tutorial-id="setup-start-game"
                    >
                      {isSpectateMode ? (
                        <>
                          <UiIcon name="spectate" />
                          {t('lobby.startSpectate')}
                        </>
                      ) : (
                        <>
                          <UiIcon name="newGame" />
                          {t('lobby.startSingle')}
                        </>
                      )}
                    </button>
                  ) : !hostSnapshot ? (
                    <button
                      type="button"
                      className="btn btn-primary setup-next-btn"
                      onClick={handleCreateHostRoom}
                    >
                      <UiIcon name="online" />
                      {t('lobby.host.openRoom')}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-success setup-next-btn"
                      disabled={!allRemoteSeatsReady}
                      onClick={onStartHostGame}
                    >
                      <UiIcon name="newGame" />
                      {t('lobby.host.startOnline')}
                    </button>
                  )}
                </>
              )}
            </footer>
          </div>
        )}

        {/* ================= VIEW 3: JOIN ROOM (GUEST) ================= */}
        {view === 'join' && (
          <div className="lobby-form-body">
            {!guestSnapshot ? (
              <section className="lobby-section">
                <p className="muted" style={{ fontSize: 14, marginTop: 0 }}>
                  {t('lobby.join.desc')}
                </p>
                <div className="online-setup-row">
                  <label className="online-field">
                    <span>{t('lobby.join.codeLabel')}</span>
                    <input
                      type="text"
                      className="roster-input"
                      value={joinCode}
                      maxLength={8}
                      onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                      placeholder={t('lobby.join.codePlaceholder')}
                    />
                  </label>
                  <label className="online-field">
                    <span>{t('lobby.join.nameLabel')}</span>
                    <input
                      type="text"
                      className="roster-input"
                      value={guestName}
                      maxLength={14}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder={t('lobby.playerNamePlaceholder')}
                    />
                  </label>
                </div>
                {recentRoomCode && (
                  <button
                    type="button"
                    className="btn recent-room-btn"
                    onClick={() => setJoinCode(recentRoomCode)}
                  >
                    <UiIcon name="recentRoom" />
                    {t('lobby.join.recentRoom', { code: recentRoomCode })}
                  </button>
                )}
                <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-xl"
                    disabled={joinCode.trim().length < 4}
                    onClick={() =>
                      onJoinRoom(
                        joinCode.trim().toUpperCase(),
                        guestName.trim() || getMapOperatorNames(selectedMap, locale).defaultGuest
                      )
                    }
                  >
                    <UiIcon name="link" />{t('lobby.join.submit')}
                  </button>
                  {guestConnStatus && (
                    <span className="muted">{t('lobby.join.status', { status: guestConnStatus })}</span>
                  )}
                </div>
              </section>
            ) : (
              <>
                <div className="room-code-banner">
                  <div>
                    <div className="muted" style={{ fontSize: 12 }}>
                      {t('lobby.join.roomCodeLabel', { status: guestConnStatus })}
                    </div>
                    <div className="room-code-text">{guestSnapshot.roomId}</div>
                  </div>
                  <button type="button" className="btn btn-danger" onClick={onLeaveGuestRoom}>
                    {t('lobby.join.leaveRoom')}
                  </button>
                </div>

                <section className="lobby-section">
                  <h2>{t('lobby.join.waitingTitle')}</h2>
                  <div className="roster-list">
                    {guestSnapshot.seats.map((seat, idx) => {
                      const isMe = seat.clientId === guestClientId;
                      return (
                        <div key={seat.id} className="roster-row" style={{ borderLeftColor: seat.color }}>
                          <div className="roster-badge" style={{ background: seat.color }}>
                            P{idx + 1}
                          </div>
                          <div className="roster-role">
                            {isMe
                              ? <><UiIcon name="me" />{t('lobby.seat.me')}</>
                              : seat.kind === 'host'
                              ? t('lobby.seat.host')
                              : seat.kind === 'remote'
                              ? seat.connected
                                ? <><UiIcon name="connected" color="#22c55e" size="0.72em" />{t('lobby.seat.connected')}</>
                                : <><UiIcon name="waiting" />{t('lobby.seat.waiting')}</>
                              : t('lobby.role.localAi')}
                          </div>
                          <div className="roster-ai-name">
                            {seat.kind === 'remote' && !seat.connected
                              ? t('lobby.seat.waitingJoin')
                              : seat.name}
                          </div>
                          <div className="roster-human-tag">
                            {seat.kind === 'local_ai'
                              ? `AI(${t(`ai.diff.${seat.difficulty}`)})`
                              : seat.connected
                              ? t('lobby.seat.ready')
                              : t('lobby.seat.waitShort')}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </>
            )}
          </div>
        )}

        {/* ================= VIEW 4: HISTORY & REPLAYS ================= */}
        {view === 'history' && (
          <div className="lobby-form-body">
            <section className="lobby-section">
              <div className="section-row">
                <h2>{t('history.title')}</h2>
                <label className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <UiIcon name="openFile" />{t('history.openFile')}
                  <input
                    type="file"
                    accept=".json,.mmreplay.json"
                    style={{ display: 'none' }}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        const text = await file.text();
                        const rec = parseReplayJson(text);
                        setImportError('');
                        onPlayReplay(rec);
                      } catch {
                        setImportError(t('history.invalidFile'));
                      }
                    }}
                  />
                </label>
              </div>
              {importError && <div style={{ color: '#f87171', fontSize: 13, marginBottom: 10 }}>{importError}</div>}
              {history.length === 0 ? (
                <p className="muted" style={{ fontSize: 14 }}>
                  {t('history.empty')}
                </p>
              ) : (
                <div className="history-list">
                  {history.map((rec) => {
                    const m = getCityMapById(rec.mapId);
                    const mName = mapName(m);
                    const winner = rec.ranking[0];
                    return (
                      <div key={rec.id} className="history-row">
                        <div>
                          <div style={{ fontWeight: 800, fontSize: 15 }}>
                            🥇 {winner?.name ?? '-'} ({winner ? money(winner.worth, m) : '-'})
                            <span className="muted" style={{ fontWeight: 500, fontSize: 12, marginInlineStart: 8 }}>
                              {mName} · {t('common.roundsShort', { rounds: rec.rules.maxRounds })} ·{' '}
                              {t('history.moves', { count: rec.actions.length })} ·{' '}
                              {new Date(rec.playedAt).toLocaleString(intlLocaleTag(locale))}
                            </span>
                          </div>
                          <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>
                            {rec.ranking
                              .map((r) =>
                                t('history.rankItem', {
                                  rank: r.rank,
                                  name: r.name,
                                  worth: money(r.worth, m),
                                  unit: '',
                                })
                              )
                              .join(' · ')}
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <button type="button" className="btn btn-primary" onClick={() => onPlayReplay(rec)}>
                            <UiIcon name="replay" />{t('history.play')}
                          </button>
                          <button
                            type="button"
                            className="btn"
                            onClick={() => {
                              void navigator.clipboard?.writeText(
                                formatShareableSummary(rec, mName, m.currency?.symbol ?? m.currencyUnit, locale, (id) =>
                                  stationName(m, id)
                                )
                              );
                              setCopiedReplayId(rec.id);
                              setTimeout(() => setCopiedReplayId(null), 1500);
                            }}
                          >
                            {copiedReplayId === rec.id ? <><UiIcon name="check" />{t('history.copied')}</> : <><UiIcon name="share" />{t('history.share')}</>}
                          </button>
                          <button type="button" className="btn" onClick={() => downloadReplayJson(rec)}>
                            <UiIcon name="save" />{t('history.save')}
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() => setHistory(deleteReplayFromHistory(rec.id))}
                          >
                            {t('history.delete')}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}
      </div>

      {/* ================= DETAILED RULES MODAL ================= */}
      {showRulesModal && (
        <div className="modal-backdrop" onClick={() => setShowRulesModal(false)}>
          <div
            className="modal-card rules-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3>{t('lobby.rulesModalTitle')}</h3>
                <p className="muted" style={{ margin: '4px 0 0', fontSize: 13 }}>
                  {t('lobby.rulesModalDesc')}
                </p>
              </div>
              <button
                type="button"
                className="btn"
                onClick={() => setShowRulesModal(false)}
              >
                {t('common.close')}
              </button>
            </div>

            <div className="settings-grid" style={{ marginTop: 14 }}>
              <div className="setting-item">
                {renderSettingLabel('rounds')}
                <div className="picker-group">
                  {[20, 30, 40].map((r) => (
                    <button
                      type="button"
                      key={r}
                      className={`btn ${maxRounds === r ? 'btn-primary' : ''}`}
                      onClick={() => setMaxRounds(r)}
                    >
                      {t('common.roundsShort', { rounds: r })}
                    </button>
                  ))}
                </div>
                {renderSettingHelp('rounds')}
              </div>
              <div className="setting-item">
                {renderSettingLabel('turnTimeout')}
                <div className="picker-group">
                  {[0, 30, 60].map((sec) => (
                    <button
                      type="button"
                      key={sec}
                      className={`btn ${turnTimeoutSec === sec ? 'btn-primary' : ''}`}
                      onClick={() => setTurnTimeoutSec(sec)}
                    >
                      {sec === 0 ? t('common.unlimited') : t('common.seconds', { sec })}
                    </button>
                  ))}
                </div>
                {renderSettingHelp('turnTimeout')}
              </div>
              <div className="setting-item">
                {renderSettingLabel('loopDirection')}
                <div className="picker-group">
                  {(['cw', 'ccw'] as LoopDirection[]).map((dir) => (
                    <button
                      type="button"
                      key={dir}
                      className={`btn ${loopDirection === dir ? 'btn-primary' : ''}`}
                      onClick={() => setLoopDirection(dir)}
                    >
                      {t(`lobby.setting.loopDirection.${dir}`)}
                    </button>
                  ))}
                </div>
                {renderSettingHelp('loopDirection')}
              </div>
              <div className="setting-item">
                {renderSettingLabel('transferMode')}
                <div className="picker-group">
                  {(['forced', 'choice', 'random'] as TransferMode[]).map((mode) => (
                    <button
                      type="button"
                      key={mode}
                      className={`btn ${transferMode === mode ? 'btn-primary' : ''}`}
                      onClick={() => setTransferMode(mode)}
                    >
                      {t(`lobby.setting.transferMode.${mode}`)}
                    </button>
                  ))}
                </div>
                {renderSettingHelp('transferMode')}
              </div>
              <div className="setting-item">
                {renderSettingLabel('marketVolatility')}
                <div className="picker-group">
                  {(['fixed', 'standard', 'dynamic'] as MarketVolatility[]).map((vol) => (
                    <button
                      type="button"
                      key={vol}
                      className={`btn ${marketVolatility === vol ? 'btn-primary' : ''}`}
                      onClick={() => setMarketVolatility(vol)}
                    >
                      {t(`lobby.setting.marketVolatility.${vol}`)}
                    </button>
                  ))}
                </div>
                {renderSettingHelp('marketVolatility')}
              </div>
              <div className="setting-item">
                {renderSettingLabel('startingCash')}
                <div className="picker-group">
                  {[1000, 1500, 2200].map((cash) => (
                    <button
                      type="button"
                      key={cash}
                      className={`btn ${startingCash === cash ? 'btn-primary' : ''}`}
                      onClick={() => setStartingCash(cash)}
                    >
                      {money(cash, selectedMap)}
                    </button>
                  ))}
                </div>
                {renderSettingHelp('startingCash')}
              </div>
              <div className="setting-item">
                {renderSettingLabel('startOrderBonus')}
                <div className="picker-group">
                  {[false, true].map((flag) => (
                    <button
                      type="button"
                      key={String(flag)}
                      className={`btn ${startOrderBonusOn === flag ? 'btn-primary' : ''}`}
                      onClick={() => setStartOrderBonusOn(flag)}
                    >
                      {t(flag ? 'lobby.setting.on' : 'lobby.setting.off')}
                    </button>
                  ))}
                </div>
                {renderSettingHelp('startOrderBonus')}
              </div>
              <div className="setting-item">
                {renderSettingLabel('buildRule')}
                <div className="picker-group">
                  {(['monopoly', 'free'] as BuildRule[]).map((br) => (
                    <button
                      type="button"
                      key={br}
                      className={`btn ${buildRule === br ? 'btn-primary' : ''}`}
                      onClick={() => setBuildRule(br)}
                    >
                      {t(`lobby.setting.buildRule.${br}`)}
                    </button>
                  ))}
                </div>
                {renderSettingHelp('buildRule')}
              </div>
              <div className="setting-item">
                {renderSettingLabel('maxBuildsPerTurn')}
                <div className="picker-group">
                  {[0, 1, 2, 3].map((lim) => (
                    <button
                      type="button"
                      key={lim}
                      className={`btn ${maxBuildsPerTurn === lim ? 'btn-primary' : ''}`}
                      onClick={() => setMaxBuildsPerTurn(lim)}
                    >
                      {lim === 0
                        ? t('common.unlimited')
                        : t('lobby.setting.buildsPerTurn', { count: lim })}
                    </button>
                  ))}
                </div>
                {renderSettingHelp('maxBuildsPerTurn')}
              </div>
              <div className="setting-item">
                {renderSettingLabel('settlementInterval')}
                <div className="picker-group">
                  {[5, 3].map((iv) => (
                    <button
                      type="button"
                      key={iv}
                      className={`btn ${settlementInterval === iv ? 'btn-primary' : ''}`}
                      onClick={() => setSettlementInterval(iv)}
                    >
                      {t(
                        iv === 5
                          ? 'lobby.setting.settlementInterval.5'
                          : 'lobby.setting.settlementInterval.3'
                      )}
                    </button>
                  ))}
                </div>
                {renderSettingHelp('settlementInterval')}
              </div>
              <div className="setting-item">
                {renderSettingLabel('takeover')}
                <div className="picker-group">
                  {[false, true].map((flag) => (
                    <button
                      type="button"
                      key={String(flag)}
                      className={`btn ${enableTakeover === flag ? 'btn-primary' : ''}`}
                      onClick={() => setEnableTakeover(flag)}
                    >
                      {t(flag ? 'lobby.setting.on' : 'lobby.setting.off')}
                    </button>
                  ))}
                </div>
                {renderSettingHelp('takeover')}
              </div>
              <div className="setting-item">
                {renderSettingLabel('trade')}
                <div className="picker-group">
                  {[false, true].map((flag) => (
                    <button
                      type="button"
                      key={String(flag)}
                      className={`btn ${enableTrade === flag ? 'btn-primary' : ''}`}
                      onClick={() => setEnableTrade(flag)}
                    >
                      {t(flag ? 'lobby.setting.on' : 'lobby.setting.off')}
                    </button>
                  ))}
                </div>
                {renderSettingHelp('trade')}
              </div>
            </div>

            <div className="modal-footer-end">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => setShowRulesModal(false)}
              >
                {t('lobby.rulesApply')}
              </button>
            </div>
          </div>
        </div>
      )}
      {showDailyDoneModal && dailyChallenge && dailyMap && (
        <div className="modal-backdrop" onClick={() => setShowDailyDoneModal(false)}>
          <div className="modal-card confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3>
                  <UiIcon name="daily" />
                  {t('daily.doneModalTitle')}
                </h3>
                <p className="muted keep-words">{t('daily.doneModalDesc')}</p>
              </div>
            </div>
            <div className="result-actions">
              <button
                type="button"
                className="btn btn-primary"
                data-qa="daily-to-regular"
                onClick={handleDailyToRegularSetup}
              >
                <UiIcon name="newGame" />
                {t('daily.doneModalConfirm')}
              </button>
              <button type="button" className="btn" onClick={() => setShowDailyDoneModal(false)}>
                {t('daily.doneModalCancel')}
              </button>
            </div>
          </div>
        </div>
      )}

      {showManualModal && (
        <React.Suspense fallback={null}>
          <GameManualModal map={selectedMap} reportSource="manual (lobby)" onClose={() => setShowManualModal(false)} />
        </React.Suspense>
      )}
    </div>
  );
};
