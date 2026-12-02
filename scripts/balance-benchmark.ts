/**
 * Balance & AI gate for city maps (AGENTS.md §2.3): multi-scenario LocalAiAdapter self-play.
 *
 *   npx tsx scripts/balance-benchmark.ts                         # moscow vs seoul, all scenarios
 *   npx tsx scripts/balance-benchmark.ts --maps seoul,moscow --games 120 --seed 1
 *   npx tsx scripts/balance-benchmark.ts --scenarios classic,hyper --json out.json
 *   npx tsx scripts/balance-benchmark.ts --maps london --series mirror,draft,price --price-deltas 100,200
 *   npx tsx scripts/balance-benchmark.ts --maps seoul --scenarios classic --series mirror,order --start-bonus 50,100
 *
 * Full runs take minutes (≈0.07 s per game; 5 scenarios × 3 maps × 200 games × 2 series
 * ≈ 10 min), so run them in the background. Progress is written to a small text file
 * (default docs/qa/balance-progress.txt, git-ignored; --progress <file> to change):
 * status, games done / total, ETA, the series in flight, and the finished rows of the
 * summary table. It is replaced atomically every few seconds, so read it at any time to
 * answer "how far along is it?". With --json, finished scenarios are also flushed to the
 * JSON after each one (`partial: true`), so a crash keeps the results so far.
 *
 * For every map × scenario it plays two deterministic series (seed + game index):
 *   - mirror: 4 × medium AI. Measures traffic distribution (CV of cumulative stops over
 *     playable cells) and HQ fairness: HQs are assigned round-robin over the six
 *     candidates (the AI would otherwise always pick the same favourites), so every
 *     candidate is played equally often from every seat.
 *     It also measures how often the net-worth leader at 25% / 50% / 75% of the round limit
 *     ends up winning ("lead holds"; 25% would be pure chance with four equal players).
 *     Games that end before a checkpoint (bankruptcies) are left out of that checkpoint.
 *   - ladder: beginner / weak / medium / strong, seats rotated every game so seat order
 *     cancels out. Measures win-rate separation between difficulty tiers.
 * Optional HQ-fairness series (P-002), chosen with --series (default: mirror,ladder):
 *   - draft: 4 × medium pick their HQs themselves, in the engine's reverse pick order (the last
 *     picker moves first). Measures the win rate of the 1st…4th picker (25% would be fair) in two
 *     policies: `ai` (LocalAiAdapter's own HQ heuristic, what the game does today) and `informed`
 *     (each picker takes the free candidate with the best mirror-series win rate, i.e. players
 *     who know the map). Needs the mirror series in the same run.
 *   - price: the mirror series again (same seeds, so the comparison is paired) with the best
 *     mirror HQ costing +Δ and the worst −Δ for each Δ in --price-deltas (default 100,200).
 *     A price change is a cash change at game start (the HQ deed counts at its own value in net
 *     worth), so it is applied as cash on HQ_CHOSEN without touching the rules. Measures how far
 *     a price moves an HQ's win rate. Needs the mirror series in the same run.
 *   - order: the start-order bonus rule (`startOrderBonus`), for each b in --start-bonus (default
 *     0,50,100; it replaces the scenario's own value): the k-th player to move gets (k − 1) × b
 *     extra cash at game start (the first mover nothing, the last 3b). Replays the mirror (turn
 *     order only), ai-draft and informed-draft games on their own seeds, so runs with different b
 *     are paired. Needs the mirror series in the same run (informed ranking). Until the rule was
 *     adopted (P-002, 2026-12-02) this series added the cash on HQ_CHOSEN instead; the AI's HQ pick
 *     does not look at cash, so both give the same games.
 * The first map listed is the reference (Seoul by default); others are reported against it.
 */
import {
  CLASSIC_START_ORDER_BONUS,
  GameSession,
  DomainEvent,
  getPlayerNetWorth,
  HYPER_RULE_OVERRIDES,
  MapGraph,
  PlayerAction,
  PlayerPort,
  PlayerView,
  RuleOptions,
  SPEED_RULE_OVERRIDES,
} from '../src/core';
import { AiDifficulty, LocalAiAdapter } from '../src/ai/localAi';
import { CITY_MAPS, getCityMapById } from '../src/maps';
import type { CityMapSpec, GameState } from '../src/core';
import { mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

type ScenarioId =
  | 'classic'
  | 'speed'
  | 'hyper'
  | 'trade'
  | 'takeover'
  | 'speed-choice'
  | 'speed-monopoly'
  | 'classic-b0'
  | 'trade-b0'
  | 'takeover-b0';

/**
 * Mirrors the lobby presets in GameSetupScreen.applyPreset (+ Trade / Takeover custom modes, which
 * the lobby reaches from Classic, so they keep its start-order bonus).
 * `speed-choice` (Speed before P-017, with choice transfers) and `speed-monopoly` (Speed with
 * Classic's monopoly build rule, to see what free build does in a 20-round game) are references,
 * not lobby presets; they only run when asked for with --scenarios. (While P-017 was measured they
 * were `speed` and `speed-forced-monopoly`, and today's `speed` was `speed-forced`.)
 * `classic-b0`, `trade-b0` and `takeover-b0` are the same without the start-order bonus, i.e. as
 * they were before P-002's bonus was adopted (2026-12-02); also references, run only when asked for.
 */
const SCENARIOS: Record<ScenarioId, Partial<RuleOptions>> = {
  classic: { preset: 'classic', startOrderBonus: CLASSIC_START_ORDER_BONUS },
  speed: SPEED_RULE_OVERRIDES,
  hyper: HYPER_RULE_OVERRIDES,
  trade: { preset: 'custom', enableTrade: true, startOrderBonus: CLASSIC_START_ORDER_BONUS },
  takeover: { preset: 'custom', enableTakeover: true, startOrderBonus: CLASSIC_START_ORDER_BONUS },
  'speed-choice': { ...SPEED_RULE_OVERRIDES, transferMode: 'choice' },
  'speed-monopoly': { ...SPEED_RULE_OVERRIDES, buildRule: 'monopoly' },
  'classic-b0': { preset: 'classic', startOrderBonus: 0 },
  'trade-b0': { preset: 'custom', enableTrade: true, startOrderBonus: 0 },
  'takeover-b0': { preset: 'custom', enableTakeover: true, startOrderBonus: 0 },
};
const DEFAULT_SCENARIOS: ScenarioId[] = ['classic', 'speed', 'hyper', 'trade', 'takeover'];

const LADDER: AiDifficulty[] = ['beginner', 'weak', 'medium', 'strong'];
const PLAYERS = [0, 1, 2, 3].map((i) => ({ id: `p${i}`, name: `P${i}`, color: '#888888' }));

type SeriesId = 'mirror' | 'ladder' | 'draft' | 'price' | 'order';
const SERIES: SeriesId[] = ['mirror', 'ladder', 'draft', 'price', 'order'];

interface Args {
  maps: string[];
  scenarios: ScenarioId[];
  series: SeriesId[];
  priceDeltas: number[];
  startBonuses: number[];
  games: number;
  seed: number;
  json?: string;
  progress: string;
}

function parseArgs(argv: string[]): Args {
  const get = (flag: string) => {
    const i = argv.indexOf(flag);
    return i >= 0 ? argv[i + 1] : undefined;
  };
  const maps = (get('--maps') ?? 'seoul,moscow').split(',').map((s) => s.trim());
  for (const id of maps) getCityMapById(id); // throws on typos
  const scenarios = (get('--scenarios') ?? DEFAULT_SCENARIOS.join(',')).split(',') as ScenarioId[];
  for (const s of scenarios) if (!SCENARIOS[s]) throw new Error(`Unknown scenario: ${s}`);
  const series = (get('--series') ?? 'mirror,ladder').split(',').map((s) => s.trim()) as SeriesId[];
  for (const s of series) if (!SERIES.includes(s)) throw new Error(`Unknown series: ${s}`);
  if (['draft', 'price', 'order'].some((x) => series.includes(x as SeriesId)) && !series.includes('mirror')) {
    throw new Error('--series draft / price / order need mirror in the same run (they use its HQ win rates)');
  }
  const startBonuses = (get('--start-bonus') ?? '0,50,100').split(',').map(Number);
  if (startBonuses.some((d) => !Number.isFinite(d) || d < 0)) throw new Error('--start-bonus: numbers ≥ 0');
  const priceDeltas = (get('--price-deltas') ?? '100,200').split(',').map(Number);
  if (priceDeltas.some((d) => !Number.isFinite(d) || d <= 0)) throw new Error('--price-deltas: positive numbers');
  return {
    maps,
    scenarios,
    series,
    priceDeltas,
    startBonuses,
    games: Number(get('--games') ?? 80),
    seed: Number(get('--seed') ?? 20261126),
    json: get('--json'),
    progress: get('--progress') ?? 'docs/qa/balance-progress.txt',
  };
}

/**
 * Route-choice exposure (P-017), counted per turn start (PRE_ROLL, not suspended):
 * - turns: turn starts seen
 * - atJunction: turns that start where another line or direction leaves the station, i.e. where
 *   the lobby's choice-transfer mode shows route chips. Counted in both transfer modes, so a
 *   forced-transfer run still says how often a choice would have been offered.
 * - offered: turns whose legal actions actually contain SET_ROUTE (choice mode only)
 * - switched: of those, turns where the AI changed its route
 * Decision load (any seat, any phase; a proxy for how much a preset asks of a player):
 * - prompts: requests with more than one legal action (a real choice)
 * - actions: actions taken other than ROLL / END_TURN / CHOOSE_HQ (taps beyond "roll")
 * - buildTurns: turn starts whose PRE_ROLL offers BUILD_FACILITY
 */
interface RouteCounts {
  turns: number;
  atJunction: number;
  offered: number;
  switched: number;
  prompts: number;
  actions: number;
  buildTurns: number;
}
const emptyRouteCounts = (): RouteCounts => ({
  turns: 0,
  atJunction: 0,
  offered: 0,
  switched: 0,
  prompts: 0,
  actions: 0,
  buildTurns: 0,
});

/** Delegates to the AI except for the HQ pick, which is forced to a benchmark-assigned station */
class ForcedHqPort implements PlayerPort {
  readonly id: string;
  readonly name: string;
  readonly kind: PlayerPort['kind'];
  private lastTurn = -1;
  private switchedThisTurn = false;
  constructor(
    private readonly inner: LocalAiAdapter,
    private readonly hqStationId: string,
    private readonly map: CityMapSpec,
    private readonly routes?: RouteCounts
  ) {
    this.id = inner.id;
    this.name = inner.name;
    this.kind = inner.kind;
  }
  async requestAction(view: PlayerView, legalActions: PlayerAction[]): Promise<PlayerAction> {
    const forced = legalActions.find((a) => a.type === 'CHOOSE_HQ' && a.stationId === this.hqStationId);
    if (forced) return forced;
    const action = await this.inner.requestAction(view, legalActions);
    if (this.routes) this.countRoute(view, legalActions, action, this.routes);
    return action;
  }
  private countRoute(view: PlayerView, legal: PlayerAction[], action: PlayerAction, routes: RouteCounts): void {
    if (legal.length > 1) routes.prompts += 1;
    if (action.type !== 'ROLL' && action.type !== 'END_TURN' && action.type !== 'CHOOSE_HQ') routes.actions += 1;
    const me = view.players[view.deciderIndex];
    if (view.phase !== 'PRE_ROLL' || view.deciderIndex !== view.activePlayerIndex || me.suspended || !me.stationId) {
      return;
    }
    const offered = legal.some((a) => a.type === 'SET_ROUTE');
    if (view.turnCount !== this.lastTurn) {
      this.lastTurn = view.turnCount;
      this.switchedThisTurn = false;
      routes.turns += 1;
      const arms = routeGraph(this.map, view.rules.loopDirection).getValidOutgoingArms(me.stationId);
      if (arms.some((arm) => arm.lineId !== me.lineId || arm.dir !== me.dir)) routes.atJunction += 1;
      if (offered) routes.offered += 1;
      if (legal.some((a) => a.type === 'BUILD_FACILITY')) routes.buildTurns += 1;
    }
    if (action.type === 'SET_ROUTE' && !this.switchedThisTurn) {
      this.switchedThisTurn = true;
      routes.switched += 1;
    }
  }
}

/** Delegates to the AI except for the HQ pick: the free candidate ranked best by `rank` */
class InformedHqPort implements PlayerPort {
  readonly id: string;
  readonly name: string;
  readonly kind: PlayerPort['kind'];
  constructor(
    private readonly inner: LocalAiAdapter,
    private readonly rank: Record<string, number>
  ) {
    this.id = inner.id;
    this.name = inner.name;
    this.kind = inner.kind;
  }
  async requestAction(view: PlayerView, legalActions: PlayerAction[]): Promise<PlayerAction> {
    const hqs = legalActions.filter(
      (a): a is Extract<PlayerAction, { type: 'CHOOSE_HQ' }> => a.type === 'CHOOSE_HQ'
    );
    if (hqs.length > 0) {
      return hqs.reduce((best, a) => ((this.rank[a.stationId] ?? 0) > (this.rank[best.stationId] ?? 0) ? a : best));
    }
    return this.inner.requestAction(view, legalActions);
  }
}

const graphCache = new Map<string, MapGraph>();
function routeGraph(map: CityMapSpec, dir: RuleOptions['loopDirection']): MapGraph {
  const key = `${map.id}/${dir}`;
  let g = graphCache.get(key);
  if (!g) {
    g = new MapGraph(map, dir);
    graphCache.set(key, g);
  }
  return g;
}

/** Checkpoints for the "lead holds" metric, as fractions of the round limit */
const LEAD_CHECKPOINTS = [0.25, 0.5, 0.75];

interface PlayedGame {
  state: GameState;
  /** Net-worth leader once each checkpoint's rounds are complete (null: the game ended before) */
  leaders: (number | null)[];
}

/** Seat with the highest net worth (lowest seat on ties) */
function netWorthLeader(state: GameState, map: CityMapSpec): number {
  let best = 0;
  let bestWorth = -Infinity;
  for (const p of state.players) {
    const worth = getPlayerNetWorth(state, map, p.index);
    if (worth > bestWorth) {
      best = p.index;
      bestWorth = worth;
    }
  }
  return best;
}

interface PlayOptions {
  /** HQ of each seat (mirror / price series) */
  forcedHqs?: string[];
  routes?: RouteCounts;
  /** Every seat picks the free HQ ranked best here (informed draft) */
  hqRank?: Record<string, number>;
  /** Extra HQ price per station (price series): taken from the picker's cash on HQ_CHOSEN */
  hqPriceDelta?: Record<string, number>;
}

async function playGame(
  map: CityMapSpec,
  rules: Partial<RuleOptions>,
  seats: AiDifficulty[],
  seed: number,
  opts: PlayOptions = {}
): Promise<PlayedGame> {
  const { forcedHqs, routes, hqRank, hqPriceDelta } = opts;
  const ports: PlayerPort[] = seats.map((difficulty, i) => {
    const ai = new LocalAiAdapter({ id: `p${i}`, name: `P${i}`, difficulty, map });
    if (forcedHqs) return new ForcedHqPort(ai, forcedHqs[i], map, routes);
    if (hqRank) return new InformedHqPort(ai, hqRank);
    return ai;
  });
  const leaders: (number | null)[] = LEAD_CHECKPOINTS.map(() => null);
  // state.round becomes k + 1 once round k is complete; snapshot the leader at that moment
  const presentation = {
    onEvents: (events: DomainEvent[], s: GameState) => {
      // The session keeps this state object and clones it for the next action, so a cash change
      // here carries into the game (benchmark-only HQ pricing, no rule change)
      if (hqPriceDelta) {
        for (const e of events) {
          if (e.type === 'HQ_CHOSEN') s.players[e.playerIndex].cash -= hqPriceDelta[e.stationId] ?? 0;
        }
      }
      LEAD_CHECKPOINTS.forEach((f, i) => {
        if (leaders[i] === null && s.phase !== 'GAME_OVER' && s.round > Math.round(f * s.rules.maxRounds)) {
          leaders[i] = netWorthLeader(s, map);
        }
      });
    },
  };
  const session = new GameSession({ map, players: PLAYERS, ports, seed, rules, presentation });
  const state = await session.runToEnd(20000);
  if (state.phase !== 'GAME_OVER') throw new Error(`${map.id} seed ${seed} did not finish`);
  return { state, leaders };
}

const fmtDuration = (ms: number) => {
  const s = Math.round(ms / 1000);
  return s >= 60 ? `${Math.floor(s / 60)}m${String(s % 60).padStart(2, '0')}s` : `${s}s`;
};

/** A small progress file, replaced atomically (tmp + rename) so readers never see a partial write */
class ProgressFile {
  private done = 0;
  private current = '';
  private lastWrite = 0;
  private readonly started = Date.now();
  private tableLines: string[] = [];

  constructor(
    private readonly path: string,
    private readonly total: number,
    private readonly header: string
  ) {
    mkdirSync(dirname(path), { recursive: true });
    this.write('running', true);
  }

  game(current: string): void {
    this.done += 1;
    this.current = current;
    this.write('running');
  }

  scenarioDone(tableLines: string[]): void {
    this.tableLines = tableLines;
    this.write('running', true);
  }

  finish(status: 'done' | 'failed', note = ''): void {
    this.current = note;
    this.write(status, true);
  }

  private write(status: string, force = false): void {
    const now = Date.now();
    if (!force && now - this.lastWrite < 3000) return;
    this.lastWrite = now;
    const elapsed = now - this.started;
    const eta = this.done > 0 && status === 'running' ? ((this.total - this.done) * elapsed) / this.done : 0;
    const label = status === 'running' ? 'now' : 'note';
    const lines = [
      `status: ${status}`,
      `updated: ${new Date(now).toISOString()}  elapsed ${fmtDuration(elapsed)}${eta ? `  eta ~${fmtDuration(eta)}` : ''}`,
      `progress: ${this.done}/${this.total} games (${((this.done / this.total) * 100).toFixed(0)}%)` +
        (this.current ? `  ${label}: ${this.current}` : ''),
      this.header,
      '',
      ...(this.tableLines.length ? ['finished scenarios:', ...this.tableLines] : ['finished scenarios: none yet']),
      '',
    ];
    const tmp = `${this.path}.tmp`;
    // On Windows the rename fails (EPERM/EBUSY) while another process is reading the file.
    // Progress is advisory: a running update is skipped and retried with the next game; the
    // final status is retried a few times before giving up (the results are already printed).
    const attempts = status === 'running' ? 1 : 10;
    for (let i = 0; i < attempts; i++) {
      try {
        writeFileSync(tmp, lines.join('\n'));
        renameSync(tmp, this.path);
        return;
      } catch (err) {
        this.lastWrite = 0;
        if (i === attempts - 1) {
          if (status !== 'running') console.error(`progress file not updated: ${String(err)}`);
          return;
        }
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 200);
      }
    }
  }
}

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / (xs.length || 1);
const cv = (xs: number[]) => {
  const m = mean(xs);
  return m === 0 ? 0 : Math.sqrt(mean(xs.map((x) => (x - m) ** 2))) / m;
};
const pct = (x: number) => `${(x * 100).toFixed(1)}%`;

interface ScenarioResult {
  map: string;
  scenario: ScenarioId;
  games: number;
  trafficCv: number;
  zoneTrafficCv: number;
  busiest: string[];
  quietest: string[];
  hq: { station: string; picks: number; winRate: number }[];
  hqWinSpread: number;
  hqMaxDeviation: number;
  ladder: Record<AiDifficulty, number>;
  ladderMonotonic: boolean;
  ladderMinGap: number;
  avgRounds: number;
  bankruptRate: number;
  /** Mirror series: share of games whose net-worth leader at a checkpoint won (`games` reached it) */
  leadHolds: { at: number; games: number; rate: number }[];
  /** Mirror series: route-choice exposure per turn start (see RouteCounts) */
  routes: RouteCounts;
  /**
   * Mirror series: win rate of the 1st…4th HQ picker. HQs are forced there, so this is the pure
   * turn-order effect of the pick order (the 4th picker moves first)
   */
  mirrorByPick: number[];
  /** Draft series (P-002): who wins when the players pick their own HQs */
  draft?: { ai: DraftResult; informed: DraftResult };
  /** Price series (P-002): best mirror HQ +Δ, worst −Δ; Δ = 0 is the mirror series itself */
  price?: { top: string; bottom: string; rows: PriceRow[] };
  /** Order series (P-002): win rate of the 1st…4th HQ picker with a start-order bonus b */
  order?: OrderRow[];
}

interface OrderRow {
  bonus: number;
  /** by picker (1st…4th; the 4th moves first) */
  forced: number[];
  ai: number[];
  informed: number[];
  bankruptRate: number;
}

interface DraftResult {
  games: number;
  /** Win rate of the 1st, 2nd, 3rd and 4th HQ picker (the 4th moves first) */
  byPick: number[];
  /** How often each candidate was taken, and its win rate when taken */
  hq: { station: string; picks: number; winRate: number }[];
  /** Share of games where the first picker took the best mirror HQ */
  firstTookBest: number;
}

interface PriceRow {
  delta: number;
  topWinRate: number;
  bottomWinRate: number;
  hqWinSpread: number;
  bankruptRate: number;
}

async function runScenario(
  map: CityMapSpec,
  scenario: ScenarioId,
  args: Args,
  onGame: (series: string, gamesDone: number) => void
): Promise<ScenarioResult> {
  const rules = SCENARIOS[scenario];
  const cellIds = Object.values(map.stations)
    .filter((s) => s.isCell)
    .map((s) => s.id);
  const stops: Record<string, number> = Object.fromEntries(cellIds.map((id) => [id, 0]));
  const hqPicks: Record<string, number> = {};
  const hqWins: Record<string, number> = {};
  let rounds = 0;
  let bankrupt = 0;
  const leadReached = LEAD_CHECKPOINTS.map(() => 0);
  const leadHeld = LEAD_CHECKPOINTS.map(() => 0);
  const routes = emptyRouteCounts();
  const MIRROR: AiDifficulty[] = ['medium', 'medium', 'medium', 'medium'];
  const mirrorByPick = [0, 0, 0, 0];
  const mirrorHqs = (g: number) => [0, 1, 2, 3].map((i) => map.hqCandidates[(g + i) % map.hqCandidates.length]);

  for (let g = 0; g < (args.series.includes('mirror') ? args.games : 0); g++) {
    const { state, leaders } = await playGame(map, rules, MIRROR, args.seed + g, {
      forcedHqs: mirrorHqs(g),
      routes,
    });
    mirrorByPick[state.hqPickOrder.indexOf(state.winnerOrder[0])] += 1;
    leaders.forEach((leader, i) => {
      if (leader === null) return;
      leadReached[i] += 1;
      if (leader === state.winnerOrder[0]) leadHeld[i] += 1;
    });
    for (const id of cellIds) stops[id] += state.cells[id]?.stops ?? 0;
    for (const p of state.players) {
      if (!p.hqStationId) continue;
      hqPicks[p.hqStationId] = (hqPicks[p.hqStationId] ?? 0) + 1;
      if (state.winnerOrder[0] === p.index) hqWins[p.hqStationId] = (hqWins[p.hqStationId] ?? 0) + 1;
      if (p.bankrupt) bankrupt += 1;
    }
    rounds += state.round;
    onGame('mirror', g + 1);
  }

  const ladderWins: Record<AiDifficulty, number> = { beginner: 0, weak: 0, medium: 0, strong: 0 };
  for (let g = 0; g < (args.series.includes('ladder') ? args.games : 0); g++) {
    const seats = LADDER.map((_, i) => LADDER[(i + g) % LADDER.length]);
    const { state } = await playGame(map, rules, seats, args.seed + 100_000 + g);
    ladderWins[seats[state.winnerOrder[0]]] += 1;
    onGame('ladder', g + 1);
  }
  const ladder = Object.fromEntries(
    LADDER.map((d) => [d, ladderWins[d] / (args.games || 1)])
  ) as Record<AiDifficulty, number>;
  const ladderRates = LADDER.map((d) => ladder[d]);
  const gaps = ladderRates.slice(1).map((r, i) => r - ladderRates[i]);

  const byStops = [...cellIds].sort((a, b) => stops[b] - stops[a]);
  const zoneStops = map.zones.map((z) => mean(z.stations.map((s) => stops[s])));
  const hq = map.hqCandidates.map((station) => ({
    station,
    picks: hqPicks[station] ?? 0,
    winRate: hqPicks[station] ? (hqWins[station] ?? 0) / hqPicks[station] : 0,
  }));
  const picked = hq.filter((h) => h.picks > 0);
  const hqRates = picked.map((h) => h.winRate);
  const mirrorRank = Object.fromEntries(hq.map((h) => [h.station, h.winRate]));
  const ranked = [...hq].sort((a, b) => b.winRate - a.winRate);

  let draft: ScenarioResult['draft'];
  let order: ScenarioResult['order'];
  {
    const play = async (policy: 'ai' | 'informed', seedBase: number, startBonus?: number): Promise<DraftResult> => {
      const playRules = startBonus === undefined ? rules : { ...rules, startOrderBonus: startBonus };
      const byPick = [0, 0, 0, 0];
      const picks: Record<string, number> = {};
      const wins: Record<string, number> = {};
      let firstTookBest = 0;
      for (let g = 0; g < args.games; g++) {
        const { state } = await playGame(map, playRules, MIRROR, args.seed + seedBase + g, {
          hqRank: policy === 'informed' ? mirrorRank : undefined,
        });
        const winner = state.winnerOrder[0];
        byPick[state.hqPickOrder.indexOf(winner)] += 1;
        if (state.players[state.hqPickOrder[0]].hqStationId === ranked[0].station) firstTookBest += 1;
        for (const p of state.players) {
          if (!p.hqStationId) continue;
          picks[p.hqStationId] = (picks[p.hqStationId] ?? 0) + 1;
          if (p.index === winner) wins[p.hqStationId] = (wins[p.hqStationId] ?? 0) + 1;
        }
        onGame(startBonus !== undefined ? `order+${startBonus} ${policy}` : `draft-${policy}`, g + 1);
      }
      return {
        games: args.games,
        byPick: byPick.map((w) => w / args.games),
        hq: map.hqCandidates.map((station) => ({
          station,
          picks: picks[station] ?? 0,
          winRate: picks[station] ? (wins[station] ?? 0) / picks[station] : 0,
        })),
        firstTookBest: firstTookBest / args.games,
      };
    };
    if (args.series.includes('draft')) {
      draft = { ai: await play('ai', 200_000), informed: await play('informed', 300_000) };
    }
    if (args.series.includes('order')) {
      order = [];
      for (const bonus of args.startBonuses) {
        const forcedWins = [0, 0, 0, 0];
        let bankruptO = 0;
        for (let g = 0; g < args.games; g++) {
          const { state } = await playGame(map, { ...rules, startOrderBonus: bonus }, MIRROR, args.seed + g, {
            forcedHqs: mirrorHqs(g),
          });
          forcedWins[state.hqPickOrder.indexOf(state.winnerOrder[0])] += 1;
          bankruptO += state.players.filter((p) => p.bankrupt).length;
          onGame(`order+${bonus} forced`, g + 1);
        }
        const ai = await play('ai', 200_000, bonus);
        const informed = await play('informed', 300_000, bonus);
        order.push({
          bonus,
          forced: forcedWins.map((w) => w / args.games),
          ai: ai.byPick,
          informed: informed.byPick,
          bankruptRate: bankruptO / (args.games * 4),
        });
      }
    }
  }

  let price: ScenarioResult['price'];
  if (args.series.includes('price')) {
    const top = ranked[0].station;
    const bottom = ranked[ranked.length - 1].station;
    const rows: PriceRow[] = [
      {
        delta: 0,
        topWinRate: mirrorRank[top],
        bottomWinRate: mirrorRank[bottom],
        hqWinSpread: hqRates.length ? Math.max(...hqRates) - Math.min(...hqRates) : 0,
        bankruptRate: bankrupt / (args.games * 4),
      },
    ];
    for (const delta of args.priceDeltas) {
      const picksP: Record<string, number> = {};
      const winsP: Record<string, number> = {};
      let bankruptP = 0;
      for (let g = 0; g < args.games; g++) {
        const { state } = await playGame(map, rules, MIRROR, args.seed + g, {
          forcedHqs: mirrorHqs(g),
          hqPriceDelta: { [top]: delta, [bottom]: -delta },
        });
        for (const p of state.players) {
          if (!p.hqStationId) continue;
          picksP[p.hqStationId] = (picksP[p.hqStationId] ?? 0) + 1;
          if (state.winnerOrder[0] === p.index) winsP[p.hqStationId] = (winsP[p.hqStationId] ?? 0) + 1;
          if (p.bankrupt) bankruptP += 1;
        }
        onGame(`price+${delta}`, g + 1);
      }
      const rate = (st: string) => (picksP[st] ? (winsP[st] ?? 0) / picksP[st] : 0);
      const rates = map.hqCandidates.filter((st) => picksP[st]).map(rate);
      rows.push({
        delta,
        topWinRate: rate(top),
        bottomWinRate: rate(bottom),
        hqWinSpread: Math.max(...rates) - Math.min(...rates),
        bankruptRate: bankruptP / (args.games * 4),
      });
    }
    price = { top, bottom, rows };
  }

  return {
    map: map.id,
    scenario,
    games: args.games,
    trafficCv: cv(cellIds.map((id) => stops[id])),
    zoneTrafficCv: cv(zoneStops),
    busiest: byStops.slice(0, 3),
    quietest: byStops.slice(-3),
    hq,
    hqWinSpread: hqRates.length ? Math.max(...hqRates) - Math.min(...hqRates) : 0,
    hqMaxDeviation: hqRates.length ? Math.max(...hqRates.map((r) => Math.abs(r - 0.25))) : 0,
    ladder,
    ladderMonotonic: gaps.every((g) => g >= 0),
    ladderMinGap: Math.min(...gaps),
    avgRounds: rounds / (args.games || 1),
    bankruptRate: bankrupt / (args.games * 4),
    leadHolds: LEAD_CHECKPOINTS.map((at, i) => ({
      at,
      games: leadReached[i],
      rate: leadReached[i] ? leadHeld[i] / leadReached[i] : 0,
    })),
    routes,
    mirrorByPick: mirrorByPick.map((w) => w / (args.games || 1)),
    ...(draft ? { draft } : {}),
    ...(price ? { price } : {}),
    ...(order ? { order } : {}),
  };
}

function formatSummaryTable(results: ScenarioResult[], reference: string): string[] {
  const header = [
    'scenario',
    'map',
    'trafficCV',
    'zoneCV',
    'HQ win spread',
    'HQ max |Δ25%|',
    'ladder b/w/m/s',
    'monotonic',
    'min gap',
    'rounds',
    'bankrupt',
    'lead holds 25/50/75%',
  ];
  const rows = results.map((r) => [
    r.scenario,
    r.map === reference ? `${r.map} (ref)` : r.map,
    r.trafficCv.toFixed(3),
    r.zoneTrafficCv.toFixed(3),
    pct(r.hqWinSpread),
    pct(r.hqMaxDeviation),
    LADDER.map((d) => pct(r.ladder[d])).join(' / '),
    r.ladderMonotonic ? 'yes' : 'NO',
    pct(r.ladderMinGap),
    r.avgRounds.toFixed(1),
    pct(r.bankruptRate),
    r.leadHolds.map((h) => pct(h.rate)).join(' / '),
  ]);
  const widths = header.map((h, i) => Math.max(h.length, ...rows.map((row) => row[i].length)));
  const line = (cells: string[]) => cells.map((c, i) => c.padEnd(widths[i])).join(' | ');
  return [line(header), widths.map((w) => '-'.repeat(w)).join('-|-'), ...rows.map(line)];
}

function printTable(results: ScenarioResult[], reference: string): void {
  for (const l of formatSummaryTable(results, reference)) console.log(l);

  console.log('\nHQ candidates (mirror series: picks, win rate)');
  for (const r of results) {
    const parts = r.hq.map((h) => `${h.station} ${h.picks}/${pct(h.winRate)}`).join(', ');
    console.log(`  ${r.scenario.padEnd(8)} ${r.map.padEnd(8)} ${parts}`);
  }
  console.log('\nTraffic extremes (busiest → quietest cells)');
  for (const r of results) {
    console.log(`  ${r.scenario.padEnd(8)} ${r.map.padEnd(8)} ${r.busiest.join(', ')}  …  ${r.quietest.join(', ')}`);
  }
  console.log('\nRoute choice (mirror series, per turn start: at a junction / SET_ROUTE offered / switched of offered)');
  for (const r of results) {
    const t = r.routes.turns || 1;
    const switched = r.routes.offered ? pct(r.routes.switched / r.routes.offered) : '-';
    console.log(
      `  ${r.scenario.padEnd(12)} ${r.map.padEnd(10)} turns ${r.routes.turns}  junction ${pct(r.routes.atJunction / t)}` +
        `  offered ${pct(r.routes.offered / t)}  switched ${switched}`
    );
  }
  if (results.some((r) => r.draft)) {
    console.log('\nHQ draft (win rate of the 1st / 2nd / 3rd / 4th picker; the 4th moves first; 25% = fair)');
    for (const r of results) {
      if (!r.draft) continue;
      console.log(
        `  ${r.scenario.padEnd(12)} ${r.map.padEnd(10)} forced   ${r.mirrorByPick.map(pct).join(' / ')}  (mirror: turn order only)`
      );
      for (const policy of ['ai', 'informed'] as const) {
        const d = r.draft[policy];
        const taken = d.hq
          .filter((h) => h.picks > 0)
          .sort((a, b) => b.picks - a.picks)
          .map((h) => `${h.station} ${h.picks}/${pct(h.winRate)}`)
          .join(', ');
        console.log(
          `  ${r.scenario.padEnd(12)} ${r.map.padEnd(10)} ${policy.padEnd(8)} ${d.byPick.map(pct).join(' / ')}` +
            `  first took best ${pct(d.firstTookBest)}  taken: ${taken}`
        );
      }
    }
  }
  if (results.some((r) => r.price)) {
    console.log('\nHQ price (best mirror HQ +Δ, worst −Δ; paired with the mirror seeds)');
    for (const r of results) {
      if (!r.price) continue;
      const rows = r.price.rows
        .map((row) => `Δ${row.delta}: ${pct(row.topWinRate)} / ${pct(row.bottomWinRate)} spread ${pct(row.hqWinSpread)}`)
        .join('  ');
      console.log(`  ${r.scenario.padEnd(12)} ${r.map.padEnd(10)} ${r.price.top} / ${r.price.bottom}  ${rows}`);
    }
  }
  if (results.some((r) => r.order)) {
    console.log('\nStart-order bonus (win rate of the 1st / 2nd / 3rd / 4th picker; the 4th moves first and gets 0, the 1st gets 3b)');
    for (const r of results) {
      if (!r.order) continue;
      for (const row of r.order) {
        console.log(
          `  ${r.scenario.padEnd(12)} ${r.map.padEnd(10)} b=${String(row.bonus).padEnd(4)} forced ${row.forced.map(pct).join(' / ')}` +
            `  ai ${row.ai.map(pct).join(' / ')}  informed ${row.informed.map(pct).join(' / ')}  bankrupt ${pct(row.bankruptRate)}`
        );
      }
    }
  }
  console.log('\nDecision load (mirror series, per turn start: prompts with a choice / actions beyond roll / build offered)');
  for (const r of results) {
    const t = r.routes.turns || 1;
    console.log(
      `  ${r.scenario.padEnd(12)} ${r.map.padEnd(10)} prompts ${(r.routes.prompts / t).toFixed(2)}` +
        `  actions ${(r.routes.actions / t).toFixed(2)}  build offered ${pct(r.routes.buildTurns / t)}`
    );
  }
}

async function main(): Promise<void> {
  const args = parseArgs(process.argv.slice(2));
  const started = Date.now();
  const header =
    `Balance benchmark: maps=${args.maps.join(',')} scenarios=${args.scenarios.join(',')} ` +
    `games=${args.games} series=${args.series.join(',')}` +
    (args.series.includes('price') ? ` price-deltas=${args.priceDeltas.join(',')}` : '') +
    (args.series.includes('order') ? ` start-bonus=${args.startBonuses.join(',')}` : '') +
    ` seed=${args.seed}`;
  console.log(`${header} (available maps: ${CITY_MAPS.map((m) => m.id).join(', ')})`);
  console.log(`Progress file: ${args.progress}\n`);
  const runsPerScenario = args.series.reduce(
    (n, s) =>
      n + (s === 'draft' ? 2 : s === 'price' ? args.priceDeltas.length : s === 'order' ? 3 * args.startBonuses.length : 1),
    0
  );
  const progress = new ProgressFile(
    args.progress,
    args.scenarios.length * args.maps.length * args.games * runsPerScenario,
    header
  );
  const results: ScenarioResult[] = [];
  try {
    for (const scenario of args.scenarios) {
      for (const id of args.maps) {
        const t0 = Date.now();
        results.push(
          await runScenario(getCityMapById(id), scenario, args, (series, n) =>
            progress.game(`${scenario}/${id} ${series} ${n}/${args.games}`)
          )
        );
        console.error(`  done ${scenario}/${id} in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
        progress.scenarioDone(formatSummaryTable(results, args.maps[0]));
        if (args.json) writeFileSync(args.json, JSON.stringify({ args, partial: true, results }, null, 2));
      }
    }
  } catch (err) {
    progress.finish('failed', err instanceof Error ? err.message : String(err));
    throw err;
  }
  progress.finish('done');
  console.log('');
  printTable(results, args.maps[0]);
  console.log(`\nTotal ${((Date.now() - started) / 1000).toFixed(1)}s`);
  if (args.json) {
    writeFileSync(args.json, JSON.stringify({ args, partial: false, results }, null, 2));
    console.log(`JSON written to ${args.json}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
