export type LocaleCode = 'ko' | 'ja' | 'en' | 'zh-CN' | 'zh-TW' | 'ru' | 'de' | 'hi' | 'es' | 'th' | 'fr' | 'ar' | 'pt' | 'it';

export type LocalizedText<T = string> = Partial<Record<LocaleCode, T>>;

export type StationKind = 'street' | 'hub' | 'landmark';

export interface DeedSpec {
  kind: StationKind;
  groupId?: string;
  price: number;
  rent: number[];
  houseCost?: number;
}

export interface StationSpec {
  id: string;
  name: string;
  fullName: string;
  i18n?: LocalizedText<{ name: string; fullName?: string }>;
  lat: number;
  lng: number;
  /** Normalized 3D world coordinates (x: east, z: south) */
  x: number;
  z: number;
  /** True if playable stop cell; false if omitted intermediate stop (dot) */
  isCell: boolean;
  deed?: DeedSpec;
}

export interface SubwayLineSpec {
  id: string;
  name: string;
  i18n?: LocalizedText<string>;
  color: string;
  /** True for the outer loop line (one-way clockwise) */
  isLoop: boolean;
  /** Ordered station IDs along the line */
  stations: string[];
  /**
   * Render-only: a loop stitched from several real lines (e.g. New York's 7 · G · A/C ring) is drawn
   * in each line's own colour. Segment k runs from its `from` station to the next segment's `from`
   * (the last one wraps to the first). Game logic never reads this field.
   */
  segments?: SubwayLineSegmentSpec[];
  /** Render-only: the kind of transit the line is (`metro` when absent). Game logic never reads it. */
  mode?: TransitMode;
}

/** Render-only transit kind of a line or segment, for drawing each mode its own way */
export type TransitMode = 'metro' | 'tram' | 'lrt' | 'monorail' | 'brt' | 'ferry';

export interface SubwayLineSegmentSpec {
  id: string;
  /** First station of the segment (must be on the line) */
  from: string;
  name: string;
  i18n?: LocalizedText<string>;
  color: string;
  /** Render-only: the segment's transit kind, overriding the line's `mode`. Game logic never reads it. */
  mode?: TransitMode;
}

export interface ZoneSpec {
  id: string;
  name: string;
  i18n?: LocalizedText<string>;
  color: string;
  stations: string[];
}

export interface WaterwaySpec {
  id: string;
  name: string;
  i18n?: LocalizedText<string>;
  /** Centerline points in world (x, z) coordinates (a closed ring repeats its first point last) */
  points: [number, number][];
  width: number;
  /** Render as a closed ring (e.g. a palace moat) instead of an open river */
  closed?: boolean;
}

export interface WaterBodySpec {
  id: string;
  name: string;
  i18n?: LocalizedText<string>;
  /** Closed polygon outline in world (x, z) coordinates */
  polygon: [number, number][];
}

export interface LandIslandSpec {
  id: string;
  name?: string;
  /** Closed polygon outline of reclaimed land / island sitting above water bodies */
  polygon: [number, number][];
}

export type CardDeck = 'news' | 'notice';

export type CardEffect =
  | { do: 'settle' }
  | { do: 'goto'; to: string }
  | { do: 'nearest'; kind: 'hub'; rentMult: number }
  | { do: 'nearest'; kind: 'landmark'; diceMult: number }
  | { do: 'collect'; amount: number }
  | { do: 'pay'; amount: number }
  | { do: 'free_card' }
  | { do: 'back'; steps: number }
  | { do: 'jail' }
  | { do: 'repairs'; perLevel: number; perComplex: number }
  | { do: 'pay_each'; amount: number }
  | { do: 'collect_each'; amount: number };

export interface CardSpec {
  id: string;
  deck: CardDeck;
  title: string;
  text: string;
  i18n?: LocalizedText<{ title: string; text: string }>;
  effect: CardEffect;
}

export interface CityOperatorNames {
  defaultHuman: string;
  defaultGuest: string;
  aiPool: string[];
}

export interface CityCurrencySpec {
  /** ISO currency code (e.g. 'KRW', 'JPY', 'CNY') */
  code: string;
  /** Short currency symbol (e.g. '₩', '¥', '$') */
  symbol: string;
  /** Real-world currency value represented by 1 internal core unit (display-only) */
  unitValue: number;
}

/** Credit for third-party data used by a map (shown in-app where the map is viewed). */
export interface MapAttribution {
  /** Credit text exactly as the data licence asks for it (e.g. "© OpenStreetMap contributors") */
  text: string;
  /** Licence / copyright page for the data */
  url: string;
  /** Short licence name (e.g. "ODbL") */
  license?: string;
}

/** Procedural BGM themes a map can reference (rendered by src/audio/soundEngine.ts) */
export type BgmThemeId =
  | 'seoul'
  | 'tokyo'
  | 'beijing'
  | 'moscow'
  | 'singapore'
  | 'london'
  | 'berlin'
  | 'delhi'
  | 'madrid'
  | 'newyork'
  | 'mexicocity'
  | 'bangkok'
  | 'paris'
  | 'default'
  | 'tokyoA'
  | 'tokyoB'
  | 'tokyoC'
  | 'seoulA'
  | 'seoulB'
  | 'seoulC'
  | 'beijingA'
  | 'beijingB'
  | 'beijingC'
  | 'moscowA'
  | 'moscowB'
  | 'moscowC'
  | 'singaporeA'
  | 'singaporeB'
  | 'singaporeC'
  | 'londonA'
  | 'londonB'
  | 'londonC'
  | 'berlinA'
  | 'berlinB'
  | 'berlinC'
  | 'delhiA'
  | 'delhiB'
  | 'delhiC'
  | 'madridA'
  | 'madridB'
  | 'madridC'
  | 'newyorkA'
  | 'newyorkB'
  | 'newyorkC'
  | 'mexicocityA'
  | 'mexicocityB'
  | 'mexicocityC'
  | 'bangkokA'
  | 'bangkokB'
  | 'bangkokC'
  | 'parisA'
  | 'parisB'
  | 'parisC'
  | 'riyadh'
  | 'riyadhA'
  | 'riyadhB'
  | 'riyadhC'
  | 'cairo'
  | 'cairoA'
  | 'cairoB'
  | 'cairoC'
  | 'casablanca'
  | 'casablancaA'
  | 'casablancaB'
  | 'casablancaC'
  | 'saopaulo'
  | 'saopauloA'
  | 'saopauloB'
  | 'saopauloC'
  | 'sydney'
  | 'sydneyA'
  | 'sydneyB'
  | 'sydneyC'
  | 'santiago'
  | 'santiagoA'
  | 'santiagoB'
  | 'santiagoC'
  | 'taipei'
  | 'taipeiA'
  | 'taipeiB'
  | 'taipeiC'
  | 'milan'
  | 'milanA'
  | 'milanB'
  | 'milanC';

/** Acts of a city's three-act BGM (P-009): A traditional, B modern, C finale */
export type BgmAct = 'A' | 'B' | 'C';

export interface CityMapSpec {
  id: string;
  name: string;
  subtitle: string;
  currencyUnit: string;
  /** Display-only local currency scaling (never alters core game math or AI) */
  currency?: CityCurrencySpec;
  /** Native/local language of this city (e.g. 'ko' for Seoul, 'ja' for Tokyo) */
  nativeLocale?: LocaleCode;
  i18n?: LocalizedText<{ name: string; subtitle: string; currencyUnit?: string }>;
  /** City-themed operator names per locale for default player, guest, and AI roster */
  operatorNames?: LocalizedText<CityOperatorNames>;
  /** Real-world lat/lng center for 3D Globe pin placement & GPS nearest-city selection */
  geoCenter?: { lat: number; lng: number };
  /**
   * First UTC date (`YYYY-MM-DD`) on which the daily challenge may pick this city. Leave unset for
   * cities that were in the rotation at the daily epoch; a city added later sets it to a date
   * after its release so the challenges of earlier dates stay the same (src/core/daily.ts).
   */
  dailySince?: string;
  /** Optional city-themed BGM spec (real-instrument audio URL with procedural theme fallback) */
  bgm?: {
    url?: string;
    theme: BgmThemeId;
    /** Three-act score (P-009): traditional, modern and finale tracks for this city */
    acts?: Record<BgmAct, BgmThemeId>;
    /** Musical style of each act, shown in the lobby sound room (every locale, `ko` included) */
    actStyles?: LocalizedText<Record<BgmAct, string>>;
  };
  loopLineId: string;
  lines: SubwayLineSpec[];
  stations: Record<string, StationSpec>;
  zones: ZoneSpec[];
  hqCandidates: string[];
  waterways: WaterwaySpec[];
  /** Optional polygonal water bodies (bays, oceans, lakes) rendered beneath rivers/lines */
  waterBodies?: WaterBodySpec[];
  /** Optional reclaimed land / islands rendered above waterBodies (e.g. Odaiba, Toyosu) */
  islands?: LandIslandSpec[];
  /** Third-party data credits (e.g. OpenStreetMap-derived geometry); omit when all data is project-owned */
  attributions?: MapAttribution[];
  cards: CardSpec[];
}

export type LoopDirection = 'cw' | 'ccw';
export type TransferMode = 'forced' | 'choice' | 'random';
export type BuildRule = 'monopoly' | 'free';

export interface RuleOptions {
  preset: 'classic' | 'custom';
  loopDirection: LoopDirection;
  transferMode: TransferMode;
  buildRule: BuildRule;
  /** Maximum facility/complex builds allowed per turn (0 = unlimited) */
  maxBuildsPerTurn: number;
  enableTrade: boolean;
  enableTakeover: boolean;
  maxRounds: number;
  settlementInterval: number;
  settlementAmount: number;
  startingCash: number;
  /**
   * Start-order bonus (P-002): the k-th player to move (from `firstPlayer`, in turn order) starts
   * with (k − 1) × this much extra cash. 0 = off (the default, so older replays are unchanged);
   * the lobby's Classic preset uses `CLASSIC_START_ORDER_BONUS`.
   */
  startOrderBonus: number;
  hqPrice: number;
  bailAmount: number;
  facilityStock: number;
  complexStock: number;
  marketPriorA: number;
  marketBeta: number;
  marketMinFactor: number;
  marketMaxFactor: number;
}

export interface PlayerInit {
  id: string;
  name: string;
  color: string;
}

export interface PlayerState {
  index: number;
  id: string;
  name: string;
  color: string;
  cash: number;
  hqStationId: string | null;
  stationId: string | null;
  lineId: string;
  dir: 1 | -1;
  /** Recent station IDs traversed (for "go back N steps" card) */
  trail: string[];
  turnsUntilSettlement: number;
  nextDeck: CardDeck;
  suspended: boolean;
  suspendTurns: number;
  releaseCards: number;
  bankrupt: boolean;
  doublesCount: number;
  hasRolledThisTurn: boolean;
}

export interface CellState {
  stationId: string;
  ownerIndex: number | null;
  /** 0..4 = facilities, 5 = complex */
  level: number;
  mortgaged: boolean;
  stops: number;
}

export interface AuctionBidRecord {
  playerIndex: number;
  type: 'bid' | 'fold';
  amount?: number;
}

export interface AuctionState {
  stationId: string;
  initiatorIndex: number;
  currentBid: number;
  highestBidder: number | null;
  activeBidders: number[];
  turnCursor: number;
  history: AuctionBidRecord[];
}

export type DebtReason =
  | { kind: 'rent'; stationId: string }
  | { kind: 'bail' }
  | { kind: 'card'; cardId: string };

export type SuspendReason =
  | { kind: 'triple_double' }
  | { kind: 'card'; cardId: string };

export interface DebtState {
  debtorIndex: number;
  creditorIndex: number | null; // null = bank
  amount: number;
  reason: DebtReason;
}

export interface TradeOffer {
  proposerIndex: number;
  targetIndex: number;
  offerStations: string[];
  offerCash: number;
  requestStations: string[];
  requestCash: number;
  resumePhase: 'PRE_ROLL' | 'POST_ROLL';
}

export interface RoundOhlc {
  round: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

export type TurnPhase =
  | 'CHOOSE_HQ'
  | 'PUBLIC_OFFERING'
  | 'PRE_ROLL'
  | 'BUY_OR_AUCTION'
  | 'TAKEOVER_OFFER'
  | 'AUCTION'
  | 'TRADE_OFFER'
  | 'POST_ROLL'
  | 'DEBT'
  | 'GAME_OVER';

export interface GameState {
  mapId: string;
  seed: number;
  rngState: number;
  rules: RuleOptions;
  round: number;
  turnCount: number;
  activePlayerIndex: number;
  hqPickOrder: number[];
  hqPickCursor: number;
  phase: TurnPhase;
  players: PlayerState[];
  cells: Record<string, CellState>;
  totalStops: number;
  facilityStock: number;
  complexStock: number;
  newsDeck: string[];
  noticeDeck: string[];
  lastDice: [number, number] | null;
  lastMovePath: string[];
  pendingBuyStationId: string | null;
  pendingTakeoverStationId: string | null;
  pendingTrade: TradeOffer | null;
  /** Target player indices already offered a trade during the current turn */
  tradeUsedThisTurn: number[];
  /** Number of facility builds performed during the current turn */
  buildsUsedThisTurn: number;
  auction: AuctionState | null;
  lastAuctionResult: {
    stationId: string;
    winnerIndex: number | null;
    price: number;
    history: AuctionBidRecord[];
  } | null;
  debt: DebtState | null;
  /** Resume phase after resolving debt */
  resumeAfterDebt: TurnPhase | null;
  /** Value history per player index */
  valueHistory: RoundOhlc[][];
  winnerOrder: number[];
}

export type PlayerAction =
  | { type: 'CHOOSE_HQ'; stationId: string }
  | { type: 'SET_ROUTE'; lineId: string; dir: 1 | -1 }
  | { type: 'ROLL' }
  | { type: 'PAY_BAIL' }
  | { type: 'USE_RELEASE_CARD' }
  | { type: 'BUY_STATION' }
  | { type: 'START_AUCTION' }
  | { type: 'TAKEOVER_STATION' }
  | { type: 'SKIP_TAKEOVER' }
  | { type: 'BID'; amount: number }
  | { type: 'FOLD_AUCTION' }
  | { type: 'PUBLIC_OFFERING_BUY'; stationId: string }
  | { type: 'PUBLIC_OFFERING_SKIP' }
  | { type: 'BUILD_FACILITY'; stationId: string }
  | { type: 'SELL_FACILITY'; stationId: string }
  | { type: 'MORTGAGE'; stationId: string }
  | { type: 'REDEEM'; stationId: string }
  | {
      type: 'PROPOSE_TRADE';
      targetIndex: number;
      offerStations: string[];
      offerCash: number;
      requestStations: string[];
      requestCash: number;
    }
  | { type: 'ACCEPT_TRADE' }
  | { type: 'REJECT_TRADE' }
  | { type: 'DECLARE_BANKRUPT' }
  | { type: 'END_TURN' };

export type DomainEvent =
  | { type: 'GAME_STARTED'; mapId: string; seed: number }
  /** Start-order bonus (P-002), one per player who gets one: `order` is 1-based (2 = second to move) */
  | { type: 'START_ORDER_BONUS'; playerIndex: number; order: number; amount: number }
  | { type: 'HQ_CHOSEN'; playerIndex: number; stationId: string; price: number }
  | { type: 'TURN_STARTED'; round: number; playerIndex: number }
  | { type: 'SETTLEMENT_PAID'; playerIndex: number; amount: number }
  | { type: 'CARD_DRAWN'; playerIndex: number; deck: CardDeck; cardId: string; title: string; text: string; cashDelta?: number }
  | { type: 'PUBLIC_OFFERING_BOUGHT'; playerIndex: number; stationId: string; price: number }
  | { type: 'PUBLIC_OFFERING_SKIPPED'; playerIndex: number }
  | { type: 'DICE_ROLLED'; playerIndex: number; dice: [number, number]; isDouble: boolean; fromSuspension: boolean }
  | { type: 'SUSPENDED'; playerIndex: number; reason: SuspendReason }
  | { type: 'SUSPENSION_RELEASED'; playerIndex: number; method: 'bail' | 'card' | 'double' | 'third_fail' }
  | { type: 'ROUTE_CHANGED'; playerIndex: number; stationId: string; lineId: string; dir: 1 | -1 }
  | { type: 'TRAIN_MOVED'; playerIndex: number; path: string[]; fromStationId: string; toStationId: string; nextLineId: string; nextDir: 1 | -1; viaCard?: boolean }
  | { type: 'STATION_BOUGHT'; playerIndex: number; stationId: string; price: number }
  | { type: 'STATION_TAKEN_OVER'; buyerIndex: number; prevOwnerIndex: number; stationId: string; price: number }
  | { type: 'AUCTION_STARTED'; stationId: string; initiatorIndex: number }
  | { type: 'AUCTION_BID'; playerIndex: number; stationId: string; amount: number }
  | { type: 'AUCTION_FOLD'; playerIndex: number; stationId: string }
  | { type: 'AUCTION_ENDED'; stationId: string; winnerIndex: number | null; price: number }
  | { type: 'RENT_PAID'; payerIndex: number; ownerIndex: number; stationId: string; amount: number }
  | { type: 'FACILITY_BUILT'; playerIndex: number; stationId: string; newLevel: number; cost: number }
  | { type: 'FACILITY_SOLD'; playerIndex: number; stationId: string; newLevel: number; refund: number }
  | { type: 'STATION_MORTGAGED'; playerIndex: number; stationId: string; amount: number }
  | { type: 'STATION_REDEEMED'; playerIndex: number; stationId: string; cost: number }
  | {
      type: 'TRADE_PROPOSED';
      proposerIndex: number;
      targetIndex: number;
      offerStations: string[];
      offerCash: number;
      requestStations: string[];
      requestCash: number;
    }
  | {
      type: 'TRADE_ACCEPTED';
      proposerIndex: number;
      targetIndex: number;
      offerStations: string[];
      offerCash: number;
      requestStations: string[];
      requestCash: number;
    }
  | { type: 'TRADE_REJECTED'; proposerIndex: number; targetIndex: number }
  | { type: 'PLAYER_BANKRUPT'; playerIndex: number; creditorIndex: number | null }
  | { type: 'GAME_ENDED'; ranking: number[] };

/** Fog-of-war view delivered to PlayerPort adapters (hides deck order & rngState) */
export interface PlayerView {
  viewerIndex: number;
  deciderIndex: number;
  mapId: string;
  rules: RuleOptions;
  round: number;
  turnCount: number;
  activePlayerIndex: number;
  phase: TurnPhase;
  players: PlayerState[];
  cells: Record<string, CellState>;
  totalStops: number;
  facilityStock: number;
  complexStock: number;
  lastDice: [number, number] | null;
  lastMovePath: string[];
  pendingBuyStationId: string | null;
  pendingTakeoverStationId: string | null;
  pendingTrade: TradeOffer | null;
  /** Target player indices already offered a trade during the current turn */
  tradeUsedThisTurn: number[];
  /** Number of facility builds performed during the current turn */
  buildsUsedThisTurn: number;
  auction: AuctionState | null;
  lastAuctionResult: GameState['lastAuctionResult'];
  debt: DebtState | null;
  valueHistory: RoundOhlc[][];
  winnerOrder: number[];
}

export type PlayerAdapterKind = 'human' | 'ai' | 'remote' | 'llm';

/** Hexagonal Inbound Port: core is completely agnostic to who controls a player slot */
export interface PlayerPort {
  readonly id: string;
  readonly name: string;
  readonly kind: PlayerAdapterKind;
  requestAction(view: PlayerView, legalActions: PlayerAction[]): Promise<PlayerAction>;
}

/** Hexagonal Outbound Port: renderer, audio, logger, or network broadcaster */
export interface PresentationPort {
  onEvents(events: DomainEvent[], state: GameState): Promise<void> | void;
}
