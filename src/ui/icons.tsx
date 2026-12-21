import React from 'react';
import {
  Accessibility,
  ArrowLeft,
  AudioLines,
  ArrowLeftRight,
  BadgeMinus,
  Ban,
  Banknote,
  BookOpen,
  Bug,
  CalendarCheck,
  Cpu,
  CalendarDays,
  Music,
  Bot,
  Building2,
  BusFront,
  ChartCandlestick,
  ChartLine,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Circle,
  CircleHelp,
  Clapperboard,
  Clock,
  ClipboardList,
  Coins,
  Copy,
  Crosshair,
  Dices,
  Eye,
  Flame,
  FolderOpen,
  Gamepad2,
  Gavel,
  Globe,
  HandCoins,
  Info,
  Handshake,
  History,
  Hammer,
  Hourglass,
  Landmark,
  Languages,
  Link,
  Map as MapIcon,
  Megaphone,
  MessageCircleQuestion,
  MessageSquareWarning,
  Monitor,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Pause,
  Play,
  Save,
  Scan,
  ScrollText,
  Settings,
  Ship,
  Share2,
  SkipBack,
  SkipForward,
  Shuffle,
  Star,
  Swords,
  Timer,
  Train,
  TrainFront,
  TrainTrack,
  TramFront,
  TrendingDown,
  TrendingUp,
  TriangleAlert,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  X,
  Zap,
  ZoomIn,
  ZoomOut,
  CircleOff,
  LockOpen,
  type LucideIcon,
  WifiOff,
} from 'lucide-react';

/**
 * Semantic UI icon registry. Components refer to icons by meaning (not by glyph),
 * so one lucide icon never silently carries two meanings (e.g. language vs. online).
 */
export const UI_ICONS = {
  newGame: TrainFront,
  link: Link,
  recentRoom: History,
  history: ScrollText,
  back: ArrowLeft,
  online: Globe,
  language: Languages,
  presetClassic: Landmark,
  presetSpeed: Zap,
  presetHyper: Flame,
  takeover: Swords,
  settings: Settings,
  spectate: Eye,
  agent: Bot,
  me: Star,
  connected: Circle,
  roster: Users,
  dice: Dices,
  hq: Building2,
  publicOffering: Megaphone,
  waiting: Hourglass,
  timer: Timer,
  warning: TriangleAlert,
  auction: Gavel,
  trophy: Trophy,
  focus: Crosshair,
  overview: Scan,
  myStations: TrainTrack,
  stationInfo: Info,
  log: ClipboardList,
  share: Share2,
  copy: Copy,
  fullMap: MapIcon,
  help: CircleHelp,
  suspended: Ban,
  trade: Handshake,
  swap: ArrowLeftRight,
  cash: Banknote,
  sellFacility: BadgeMinus,
  mortgage: HandCoins,
  chart: ChartLine,
  candle: ChartCandlestick,
  money: Coins,
  check: Check,
  reject: X,
  close: X,
  replay: Clapperboard,
  save: Save,
  openFile: FolderOpen,
  first: SkipBack,
  prev: ChevronLeft,
  pause: Pause,
  play: Play,
  next: ChevronRight,
  last: SkipForward,
  collapse: ChevronUp,
  expand: ChevronDown,
  soundOn: Volume2,
  soundOff: VolumeX,
  manual: BookOpen,
  controls: Gamepad2,
  trendUp: TrendingUp,
  trendDown: TrendingDown,
  complex: Star,
  music: Music,
  nowPlaying: AudioLines,
  shuffle: Shuffle,
  skipTrack: SkipForward,
  daily: CalendarDays,
  offline: WifiOff,
  standIn: Cpu,
  streak: CalendarCheck,
  graphics: Monitor,
  hidePanels: PanelLeftClose,
  showPanels: PanelLeftOpen,
  restart: RotateCcw,
  report: MessageSquareWarning,
  bug: Bug,
  question: MessageCircleQuestion,
  modeLightRail: TramFront,
  modeMonorail: Train,
  modeBus: BusFront,
  modeFerry: Ship,
  zoomIn: ZoomIn,
  zoomOut: ZoomOut,
  /** P-020 city clock of the ghost trains */
  clock: Clock,
  build: Hammer,
  bankrupt: CircleOff,
  redeem: LockOpen,
  /** OS reduced-motion preference is holding the board still (ISS-117) */
  reducedMotion: Accessibility,
} satisfies Record<string, LucideIcon>;

export type UiIconName = keyof typeof UI_ICONS;

/** Icons drawn as solid shapes rather than outlines. */
const FILLED: ReadonlySet<UiIconName> = new Set<UiIconName>(['connected', 'complex']);

/**
 * Icons that point along the reading direction (back, step through a replay, the side panels).
 * They mirror in right-to-left locales (`[dir='rtl'] .ui-icon-directional`); media and symmetric
 * icons do not.
 */
const DIRECTIONAL: ReadonlySet<UiIconName> = new Set<UiIconName>([
  'back',
  'first',
  'prev',
  'next',
  'last',
  'hidePanels',
  'showPanels',
]);

export interface UiIconProps {
  name: UiIconName;
  /** `lead` (default): icon before text · `trail`: icon after text · `solo`: icon-only */
  pos?: 'lead' | 'trail' | 'solo';
  /** CSS size; defaults to slightly larger than the surrounding text */
  size?: number | string;
  color?: string;
  className?: string;
  strokeWidth?: number;
}

export const UiIcon: React.FC<UiIconProps> = ({
  name,
  pos = 'lead',
  size = '1.15em',
  color,
  className,
  strokeWidth = 2.25,
}) => {
  const Icon = UI_ICONS[name];
  return (
    <Icon
      aria-hidden="true"
      focusable="false"
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      fill={FILLED.has(name) ? 'currentColor' : 'none'}
      className={`ui-icon ui-icon--${pos}${DIRECTIONAL.has(name) ? ' ui-icon-directional' : ''}${className ? ` ${className}` : ''}`}
    />
  );
};
