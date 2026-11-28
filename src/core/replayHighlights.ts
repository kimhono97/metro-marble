import { applyAction, createGame } from './engine';
import { ReplayRankingEntry, ReplayRecord } from './replay';
import { getMarketFactor, getPlayerNetWorth, ownsFullZone } from './rules';
import { CityMapSpec } from './types';

export type ReplayAwardId =
  | 'monopolist'
  | 'auctionSniper'
  | 'survivor'
  | 'transferMaster'
  | 'rentCollector'
  | 'bigSpender';

export interface ReplayHotStation {
  stationId: string;
  stops: number;
  factor: number;
}

export interface ReplayBiggestRent {
  /** 1-based replay step (reconstructReplayState upToStep) right after this rent event */
  step: number;
  round: number;
  payerIndex: number;
  ownerIndex: number;
  stationId: string;
  amount: number;
}

export type ReplayTurningPoint =
  | {
      kind: 'leadChange';
      step: number;
      round: number;
      leaderIndex: number;
      prevLeaderIndex: number;
    }
  | {
      kind: 'biggestAuction';
      step: number;
      round: number;
      winnerIndex: number;
      stationId: string;
      price: number;
    };

export interface ReplayPlayerAward {
  playerIndex: number;
  award: ReplayAwardId;
  value: number;
}

export interface ReplayHighlights {
  hotStation: ReplayHotStation | null;
  biggestRent: ReplayBiggestRent | null;
  turningPoint: ReplayTurningPoint | null;
  awards: ReplayPlayerAward[];
  /** False when an older/incompatible replay threw during reconstruction */
  complete: boolean;
}

/**
 * Resolve a ranking row back to its seat index, falling back to player name matching for
 * records saved before v0.7 (which did not store `playerIndex`).
 */
export function resolveRankingPlayerIndex(
  replay: ReplayRecord,
  entry: ReplayRankingEntry
): number {
  if (
    typeof entry.playerIndex === 'number' &&
    entry.playerIndex >= 0 &&
    entry.playerIndex < replay.players.length
  ) {
    return entry.playerIndex;
  }
  return replay.players.findIndex((p) => p.name === entry.name);
}

/**
 * Deterministically extract match highlights and per-player awards from a `ReplayRecord`
 * without mutating core rules or requiring any extra fields in `metro-marble-replay/v1`.
 */
export function analyzeReplayHighlights(
  replay: ReplayRecord,
  map: CityMapSpec
): ReplayHighlights {
  const playerCount = replay.players.length;
  if (playerCount === 0 || replay.actions.length === 0) {
    return {
      hotStation: null,
      biggestRent: null,
      turningPoint: null,
      awards: [],
      complete: true,
    };
  }

  let state = createGame(map, replay.players, replay.seed, replay.rules).state;
  const auctionsWon = new Array<number>(playerCount).fill(0);
  const mortgages = new Array<number>(playerCount).fill(0);
  const transfers = new Array<number>(playerCount).fill(0);
  const rentCollected = new Array<number>(playerCount).fill(0);
  const rentPaid = new Array<number>(playerCount).fill(0);

  let biggestRent: ReplayBiggestRent | null = null;
  let biggestAuction: Extract<ReplayTurningPoint, { kind: 'biggestAuction' }> | null = null;
  let lastLeadChange: Extract<ReplayTurningPoint, { kind: 'leadChange' }> | null = null;
  let prevLeader: number | null = null;
  let complete = true;

  for (let i = 0; i < replay.actions.length; i++) {
    const prevLines = state.players.map((p) => p.lineId);
    let res;
    try {
      res = applyAction(state, replay.actions[i].a, map);
    } catch {
      complete = false;
      break;
    }
    state = res.state;
    const step = i + 1;

    for (const ev of res.events) {
      if (ev.type === 'RENT_PAID') {
        if (ev.ownerIndex >= 0 && ev.ownerIndex < playerCount) {
          rentCollected[ev.ownerIndex] += ev.amount;
        }
        if (ev.payerIndex >= 0 && ev.payerIndex < playerCount) {
          rentPaid[ev.payerIndex] += ev.amount;
        }
        if (!biggestRent || ev.amount > biggestRent.amount) {
          biggestRent = {
            step,
            round: state.round,
            payerIndex: ev.payerIndex,
            ownerIndex: ev.ownerIndex,
            stationId: ev.stationId,
            amount: ev.amount,
          };
        }
      } else if (ev.type === 'AUCTION_ENDED' && ev.winnerIndex !== null) {
        if (ev.winnerIndex >= 0 && ev.winnerIndex < playerCount) {
          auctionsWon[ev.winnerIndex] += 1;
        }
        if (!biggestAuction || ev.price > biggestAuction.price) {
          biggestAuction = {
            kind: 'biggestAuction',
            step,
            round: state.round,
            winnerIndex: ev.winnerIndex,
            stationId: ev.stationId,
            price: ev.price,
          };
        }
      } else if (ev.type === 'STATION_MORTGAGED') {
        if (ev.playerIndex >= 0 && ev.playerIndex < playerCount) {
          mortgages[ev.playerIndex] += 1;
        }
      } else if (ev.type === 'TRAIN_MOVED' && !ev.viaCard) {
        const idx = ev.playerIndex;
        if (idx >= 0 && idx < playerCount && ev.nextLineId !== prevLines[idx]) {
          transfers[idx] += 1;
        }
      }
    }

    // Track strict net-worth leader changes once HQ selection is over (round >= 2)
    if (state.round >= 2) {
      let topIdx = -1;
      let topWorth = -Infinity;
      let tied = false;
      for (let p = 0; p < playerCount; p++) {
        if (state.players[p].bankrupt) continue;
        const w = getPlayerNetWorth(state, map, p);
        if (w > topWorth) {
          topWorth = w;
          topIdx = p;
          tied = false;
        } else if (w === topWorth) {
          tied = true;
        }
      }
      if (!tied && topIdx !== -1) {
        if (prevLeader !== null && topIdx !== prevLeader) {
          lastLeadChange = {
            kind: 'leadChange',
            step,
            round: state.round,
            leaderIndex: topIdx,
            prevLeaderIndex: prevLeader,
          };
        }
        prevLeader = topIdx;
      }
    }
  }

  if (!complete) {
    return {
      hotStation: null,
      biggestRent: null,
      turningPoint: null,
      awards: [],
      complete: false,
    };
  }

  // Hot station: most stops (tie-break by highest market factor, then station id)
  let hotStation: ReplayHotStation | null = null;
  for (const cell of Object.values(state.cells)) {
    if (cell.stops <= 0) continue;
    const factor = getMarketFactor(state, cell.stationId);
    if (
      !hotStation ||
      cell.stops > hotStation.stops ||
      (cell.stops === hotStation.stops && factor > hotStation.factor) ||
      (cell.stops === hotStation.stops &&
        factor === hotStation.factor &&
        cell.stationId < hotStation.stationId)
    ) {
      hotStation = { stationId: cell.stationId, stops: cell.stops, factor };
    }
  }

  // Per-player awards (at most 1 unique award per player)
  const monopolyCounts = new Array<number>(playerCount).fill(0);
  for (let p = 0; p < playerCount; p++) {
    let count = 0;
    for (const z of map.zones) {
      if (ownsFullZone(state, map, p, z.id)) count += 1;
    }
    monopolyCounts[p] = count;
  }

  const awardSpecs: Array<{
    id: ReplayAwardId;
    score: (p: number) => number;
    min: number;
    eligible?: (p: number) => boolean;
  }> = [
    { id: 'monopolist', score: (p) => monopolyCounts[p], min: 1 },
    { id: 'auctionSniper', score: (p) => auctionsWon[p], min: 1 },
    {
      id: 'survivor',
      score: (p) => mortgages[p],
      min: 1,
      eligible: (p) => !state.players[p].bankrupt,
    },
    { id: 'transferMaster', score: (p) => transfers[p], min: 3 },
    { id: 'rentCollector', score: (p) => rentCollected[p], min: 1 },
    { id: 'bigSpender', score: (p) => rentPaid[p], min: 1 },
  ];

  const assigned = new Set<number>();
  const awards: ReplayPlayerAward[] = [];
  for (const spec of awardSpecs) {
    let bestP = -1;
    let bestVal = spec.min - 1;
    for (let p = 0; p < playerCount; p++) {
      if (assigned.has(p)) continue;
      if (spec.eligible && !spec.eligible(p)) continue;
      const val = spec.score(p);
      if (val > bestVal) {
        bestVal = val;
        bestP = p;
      }
    }
    if (bestP !== -1) {
      assigned.add(bestP);
      awards.push({ playerIndex: bestP, award: spec.id, value: bestVal });
    }
  }

  return {
    hotStation,
    biggestRent,
    turningPoint: lastLeadChange ?? biggestAuction,
    awards,
    complete: true,
  };
}
