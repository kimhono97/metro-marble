import type { DailyRuleVariant } from './daily';
import { applyAction, createGame } from './engine';
import { getMortgageValue, getPlayerNetWorth } from './rules';
import { CityMapSpec, GameState, PlayerAction, PlayerInit, RuleOptions } from './types';

export interface ReplayActionEntry {
  p: number;
  a: PlayerAction;
  c?: string;
}

export interface ReplayRankingEntry {
  rank: number;
  /** Seat index in `players` (absent in records saved before v0.7) */
  playerIndex?: number;
  name: string;
  color: string;
  worth: number;
  cash: number;
  bankrupt: boolean;
  /** HQ station name in the map's base language, as recorded (kept for older records) */
  hq: string | null;
  /** HQ station id, so viewers see the HQ in their own language (absent in records saved before v0.7.1) */
  hqStationId?: string;
  ownedCount: number;
}

export interface ReplayRecord {
  format: 'metro-marble-replay/v1';
  id: string;
  playedAt: string;
  mapId: string;
  seed: number;
  rules: RuleOptions;
  players: PlayerInit[];
  actions: ReplayActionEntry[];
  ranking: ReplayRankingEntry[];
  /** Set when the game was a daily seed challenge (P-004) */
  daily?: ReplayDailyInfo;
}

export interface ReplayDailyInfo {
  /** UTC date key of the challenge, `YYYY-MM-DD` */
  date: string;
  version: string;
  variant: DailyRuleVariant;
  /** Played on a later day (from a link): not an official record */
  practice: boolean;
}

export function buildReplayRecord(params: {
  map: CityMapSpec;
  state: GameState;
  actions: ReplayActionEntry[];
  daily?: ReplayDailyInfo;
}): ReplayRecord {
  const { map, state, actions, daily } = params;
  const players: PlayerInit[] = state.players.map((p) => ({
    id: p.id,
    name: p.name,
    color: p.color,
  }));

  const ranking: ReplayRankingEntry[] = (
    state.winnerOrder.length > 0 ? state.winnerOrder : state.players.map((p) => p.index)
  ).map((idx, rankIdx) => {
    const p = state.players[idx];
    return {
      rank: rankIdx + 1,
      playerIndex: idx,
      name: p.name,
      color: p.color,
      worth: getPlayerNetWorth(state, map, idx),
      cash: p.cash,
      bankrupt: p.bankrupt,
      hq: p.hqStationId ? map.stations[p.hqStationId]?.name ?? p.hqStationId : null,
      ...(p.hqStationId ? { hqStationId: p.hqStationId } : {}),
      ownedCount: Object.values(state.cells).filter((c) => c.ownerIndex === idx).length,
    };
  });

  return {
    format: 'metro-marble-replay/v1',
    id: `rep-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    playedAt: new Date().toISOString(),
    mapId: state.mapId,
    seed: state.seed,
    rules: state.rules,
    players,
    actions,
    ranking,
    ...(daily ? { daily } : {}),
  };
}

/** Deterministically reconstruct GameState up to `upToStep` (inclusive, 0 = initial state) */
export function reconstructReplayState(
  replay: ReplayRecord,
  map: CityMapSpec,
  upToStep = replay.actions.length
): GameState {
  let { state } = createGame(map, replay.players, replay.seed, replay.rules);
  const limit = Math.max(0, Math.min(upToStep, replay.actions.length));
  for (let i = 0; i < limit; i++) {
    const res = applyAction(state, replay.actions[i].a, map);
    state = res.state;
  }
  return state;
}

/**
 * The station a replay step is about, for the viewer's camera: the station the action names, otherwise
 * where the acting player stands once the action is applied. Null at step 0 or past the end.
 */
export function replayStepStationId(replay: ReplayRecord, stateAfter: GameState, step: number): string | null {
  if (step <= 0 || step > replay.actions.length) return null;
  const { p, a } = replay.actions[step - 1];
  if ('stationId' in a && typeof a.stationId === 'string') return a.stationId;
  return stateAfter.players[p]?.stationId ?? null;
}

/** Safe, least-regret default action when a player's turn timer expires */
export function getTimeoutDefaultAction(
  state: GameState,
  legalActions: PlayerAction[],
  map: CityMapSpec
): PlayerAction {
  if (legalActions.length === 1) return legalActions[0];

  switch (state.phase) {
    case 'CHOOSE_HQ':
      return legalActions[0];
    case 'PUBLIC_OFFERING':
      return legalActions.find((a) => a.type === 'PUBLIC_OFFERING_SKIP') ?? legalActions[0];
    case 'PRE_ROLL':
      return legalActions.find((a) => a.type === 'ROLL') ?? legalActions[0];
    case 'BUY_OR_AUCTION':
      return legalActions.find((a) => a.type === 'START_AUCTION') ?? legalActions[0];
    case 'TAKEOVER_OFFER':
      return legalActions.find((a) => a.type === 'SKIP_TAKEOVER') ?? legalActions[0];
    case 'AUCTION':
      return legalActions.find((a) => a.type === 'FOLD_AUCTION') ?? legalActions[0];
    case 'TRADE_OFFER':
      return legalActions.find((a) => a.type === 'REJECT_TRADE') ?? legalActions[0];
    case 'POST_ROLL':
      return legalActions.find((a) => a.type === 'END_TURN') ?? legalActions[0];
    case 'DEBT': {
      // Auto-liquidate smallest mortgage or facility before ever declaring bankruptcy
      const mortgages = legalActions
        .filter((a): a is Extract<PlayerAction, { type: 'MORTGAGE' }> => a.type === 'MORTGAGE')
        .sort((a, b) => getMortgageValue(map, a.stationId) - getMortgageValue(map, b.stationId));
      if (mortgages.length > 0) return mortgages[0];
      const sells = legalActions.filter((a) => a.type === 'SELL_FACILITY');
      if (sells.length > 0) return sells[0];
      return legalActions.find((a) => a.type === 'DECLARE_BANKRUPT') ?? legalActions[0];
    }
    default:
      return legalActions[0];
  }
}
