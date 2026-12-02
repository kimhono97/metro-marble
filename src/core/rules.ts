import { CityMapSpec, GameState, RuleOptions } from './types';

export const CLASSIC_RULES: RuleOptions = {
  preset: 'classic',
  loopDirection: 'cw',
  transferMode: 'forced',
  buildRule: 'monopoly',
  maxBuildsPerTurn: 2,
  enableTrade: false,
  enableTakeover: false,
  maxRounds: 30,
  settlementInterval: 5,
  settlementAmount: 200,
  startingCash: 1500,
  // Off by default so replays recorded before P-002 replay unchanged; the lobby's Classic preset
  // passes CLASSIC_START_ORDER_BONUS
  startOrderBonus: 0,
  hqPrice: 230,
  bailAmount: 50,
  facilityStock: 32,
  complexStock: 12,
  marketPriorA: 5,
  marketBeta: 0.1,
  marketMinFactor: 0.8,
  marketMaxFactor: 1.2,
};

/**
 * Start-order bonus of the lobby's Classic preset (P-002, adopted 2026-12-02): the 2nd, 3rd and 4th
 * players to move start with +50, +100 and +150. Speed and Hyper keep it off (measured to make Hyper
 * less fair); custom rule sets (Trade / Takeover) let the players switch it.
 */
export const CLASSIC_START_ORDER_BONUS = 50;

/** Market volatility levels offered in the lobby (standard = classic defaults, dynamic = hyper) */
export const STANDARD_MARKET_RULES: Partial<RuleOptions> = {
  marketBeta: 0.1,
  marketMinFactor: 0.8,
  marketMaxFactor: 1.2,
};
export const DYNAMIC_MARKET_RULES: Partial<RuleOptions> = {
  marketBeta: 0.2,
  marketMinFactor: 0.6,
  marketMaxFactor: 1.4,
};

/**
 * Speed preset as rule overrides on top of CLASSIC_RULES (mirrors GameSetupScreen.applyPreset).
 * Forced transfers since P-017 (choice before); daily challenges of earlier dates keep choice
 * through `DAILY_RULE_CHANGES` in daily.ts.
 */
export const SPEED_RULE_OVERRIDES: Partial<RuleOptions> = {
  preset: 'custom',
  maxRounds: 20,
  loopDirection: 'cw',
  transferMode: 'forced',
  startingCash: 1500,
  buildRule: 'free',
  maxBuildsPerTurn: 2,
  settlementInterval: 3,
  enableTakeover: false,
  enableTrade: false,
  ...STANDARD_MARKET_RULES,
};

/** Hyper preset as rule overrides on top of CLASSIC_RULES (mirrors GameSetupScreen.applyPreset) */
export const HYPER_RULE_OVERRIDES: Partial<RuleOptions> = {
  preset: 'custom',
  maxRounds: 30,
  loopDirection: 'ccw',
  transferMode: 'choice',
  startingCash: 2200,
  buildRule: 'free',
  maxBuildsPerTurn: 3,
  settlementInterval: 3,
  enableTakeover: true,
  enableTrade: true,
  ...DYNAMIC_MARKET_RULES,
};

/**
 * Rule I37: Dynamic market factor from cumulative stops.
 * factor = clamp(1 + beta * ln((stops + A) / (avgStops + A)), minFactor, maxFactor)
 */
export function getMarketFactor(state: GameState, stationId: string): number {
  const cell = state.cells[stationId];
  if (!cell) return 1;
  const cellCount = Object.keys(state.cells).length || 1;
  const avgStops = state.totalStops / cellCount;
  const A = state.rules.marketPriorA;
  const r = (cell.stops + A) / (avgStops + A);
  const raw = 1 + state.rules.marketBeta * Math.log(r);
  const clamped = Math.max(state.rules.marketMinFactor, Math.min(state.rules.marketMaxFactor, raw));
  return Math.round(clamped * 100) / 100;
}

export function getCurrentPrice(state: GameState, map: CityMapSpec, stationId: string): number {
  const deed = map.stations[stationId]?.deed;
  if (!deed) return 0;
  return Math.round(deed.price * getMarketFactor(state, stationId));
}

export function getTakeoverCost(state: GameState, map: CityMapSpec, stationId: string): number {
  const cell = state.cells[stationId];
  const deed = map.stations[stationId]?.deed;
  if (!cell || !deed) return 0;
  const landCost = getCurrentPrice(state, map, stationId);
  const buildCost = cell.level * (deed.houseCost ?? 0);
  return Math.round((landCost + buildCost) * 2);
}

export function getMortgageValue(map: CityMapSpec, stationId: string): number {
  const deed = map.stations[stationId]?.deed;
  if (!deed) return 0;
  return Math.floor(deed.price / 2);
}

export function getRedeemCost(map: CityMapSpec, stationId: string): number {
  const mv = getMortgageValue(map, stationId);
  return Math.round(mv * 1.1);
}

export function ownsFullZone(
  state: GameState,
  map: CityMapSpec,
  playerIndex: number,
  groupId: string
): boolean {
  const zone = map.zones.find((z) => z.id === groupId);
  if (!zone) return false;
  return zone.stations.every((stId) => state.cells[stId]?.ownerIndex === playerIndex);
}

export function zoneHasMortgaged(state: GameState, map: CityMapSpec, groupId: string): boolean {
  const zone = map.zones.find((z) => z.id === groupId);
  if (!zone) return false;
  return zone.stations.some((stId) => state.cells[stId]?.mortgaged);
}

export function zoneHasBuildings(state: GameState, map: CityMapSpec, groupId: string): boolean {
  const zone = map.zones.find((z) => z.id === groupId);
  if (!zone) return false;
  return zone.stations.some((stId) => (state.cells[stId]?.level ?? 0) > 0);
}

export function getCurrentRent(
  state: GameState,
  map: CityMapSpec,
  stationId: string,
  diceSum: number,
  overrides?: { hubMult?: number; landmarkDiceMult?: number }
): number {
  const cell = state.cells[stationId];
  const deed = map.stations[stationId]?.deed;
  if (!cell || !deed || cell.ownerIndex === null || cell.mortgaged) return 0;

  const factor = getMarketFactor(state, stationId);
  const owner = cell.ownerIndex;

  if (deed.kind === 'street') {
    let base = deed.rent[cell.level] ?? deed.rent[0];
    if (cell.level === 0 && deed.groupId && ownsFullZone(state, map, owner, deed.groupId)) {
      base *= 2;
    }
    return Math.max(1, Math.round(base * factor));
  }

  if (deed.kind === 'hub') {
    const ownedHubs = Object.values(state.cells).filter((c) => {
      const d = map.stations[c.stationId]?.deed;
      return d?.kind === 'hub' && c.ownerIndex === owner;
    }).length;
    const base = deed.rent[Math.max(0, Math.min(ownedHubs - 1, deed.rent.length - 1))] ?? 25;
    const mult = overrides?.hubMult ?? 1;
    return Math.max(1, Math.round(base * mult * factor));
  }

  // landmark
  if (overrides?.landmarkDiceMult) {
    return Math.max(1, Math.round(diceSum * overrides.landmarkDiceMult * factor));
  }
  const ownedLandmarks = Object.values(state.cells).filter((c) => {
    const d = map.stations[c.stationId]?.deed;
    return d?.kind === 'landmark' && c.ownerIndex === owner;
  }).length;
  const mult = deed.rent[Math.max(0, Math.min(ownedLandmarks - 1, deed.rent.length - 1))] ?? 4;
  return Math.max(1, Math.round(diceSum * mult * factor));
}

export function canBuildOn(
  state: GameState,
  map: CityMapSpec,
  playerIndex: number,
  stationId: string
): boolean {
  const cell = state.cells[stationId];
  const deed = map.stations[stationId]?.deed;
  const player = state.players[playerIndex];
  if (!cell || !deed || deed.kind !== 'street' || !deed.groupId || !deed.houseCost) return false;
  if (cell.ownerIndex !== playerIndex || cell.mortgaged) return false;
  if (cell.level >= 5) return false;
  if (state.rules.maxBuildsPerTurn > 0 && state.buildsUsedThisTurn >= state.rules.maxBuildsPerTurn) {
    return false;
  }
  if (player.cash < deed.houseCost) return false;

  if (state.rules.buildRule !== 'free') {
    if (!ownsFullZone(state, map, playerIndex, deed.groupId)) return false;
    if (zoneHasMortgaged(state, map, deed.groupId)) return false;
    // Even building rule: cannot exceed min level in zone
    const zone = map.zones.find((z) => z.id === deed.groupId)!;
    const minLevel = Math.min(...zone.stations.map((id) => state.cells[id].level));
    if (cell.level > minLevel) return false;
  }

  // Stock check
  if (cell.level === 4) {
    if (state.complexStock <= 0) return false;
  } else {
    if (state.facilityStock <= 0) return false;
  }
  return true;
}

export function canSellOn(
  state: GameState,
  map: CityMapSpec,
  playerIndex: number,
  stationId: string
): boolean {
  const cell = state.cells[stationId];
  const deed = map.stations[stationId]?.deed;
  if (!cell || !deed || deed.kind !== 'street' || !deed.groupId) return false;
  if (cell.ownerIndex !== playerIndex || cell.level <= 0) return false;

  if (state.rules.buildRule === 'free') {
    return true;
  }

  const zone = map.zones.find((z) => z.id === deed.groupId)!;
  const maxLevel = Math.max(...zone.stations.map((id) => state.cells[id].level));
  return cell.level >= maxLevel;
}

export function canMortgage(
  state: GameState,
  map: CityMapSpec,
  playerIndex: number,
  stationId: string
): boolean {
  const cell = state.cells[stationId];
  const deed = map.stations[stationId]?.deed;
  if (!cell || !deed) return false;
  if (cell.ownerIndex !== playerIndex || cell.mortgaged) return false;
  if (state.rules.buildRule === 'free') {
    return cell.level === 0;
  }
  if (deed.kind === 'street' && deed.groupId && zoneHasBuildings(state, map, deed.groupId)) {
    return false;
  }
  return true;
}

export function canRedeem(
  state: GameState,
  map: CityMapSpec,
  playerIndex: number,
  stationId: string
): boolean {
  const cell = state.cells[stationId];
  const player = state.players[playerIndex];
  if (!cell || cell.ownerIndex !== playerIndex || !cell.mortgaged) return false;
  return player.cash >= getRedeemCost(map, stationId);
}

export function canTradeStation(
  state: Pick<GameState, 'cells' | 'rules'>,
  map: CityMapSpec,
  ownerIndex: number,
  stationId: string
): boolean {
  const cell = state.cells[stationId];
  const deed = map.stations[stationId]?.deed;
  if (!cell || !deed) return false;
  if (cell.ownerIndex !== ownerIndex || cell.level > 0) return false;
  if (state.rules.buildRule !== 'free' && deed.kind === 'street' && deed.groupId) {
    const zone = map.zones.find((z) => z.id === deed.groupId);
    if (zone && zone.stations.some((id) => (state.cells[id]?.level ?? 0) > 0)) {
      return false;
    }
  }
  return true;
}

export function getTradeableStations(
  state: Pick<GameState, 'cells' | 'rules'>,
  map: CityMapSpec,
  ownerIndex: number
): string[] {
  return Object.keys(state.cells).filter((id) => canTradeStation(state, map, ownerIndex, id));
}

export function getTradeTargets(
  state: Pick<GameState, 'players' | 'cells' | 'rules' | 'tradeUsedThisTurn'>,
  map: CityMapSpec,
  proposerIndex: number
): number[] {
  const proposer = state.players[proposerIndex];
  if (!proposer || proposer.bankrupt) return [];
  const proposerAssets = proposer.cash > 0 || getTradeableStations(state, map, proposerIndex).length > 0;
  if (!proposerAssets) return [];

  const targets: number[] = [];
  for (const p of state.players) {
    if (p.index === proposerIndex || p.bankrupt) continue;
    if (state.tradeUsedThisTurn.includes(p.index)) continue;
    const targetAssets = p.cash > 0 || getTradeableStations(state, map, p.index).length > 0;
    if (targetAssets) targets.push(p.index);
  }
  return targets;
}

export function canProposeTrade(
  state: Pick<GameState, 'phase' | 'players' | 'cells' | 'rules' | 'tradeUsedThisTurn'>,
  map: CityMapSpec,
  proposerIndex: number
): boolean {
  if (!state.rules.enableTrade) return false;
  if (state.phase !== 'PRE_ROLL' && state.phase !== 'POST_ROLL') return false;
  return getTradeTargets(state, map, proposerIndex).length > 0;
}

export function isValidTradeProposal(
  state: Pick<GameState, 'phase' | 'players' | 'cells' | 'rules' | 'tradeUsedThisTurn'>,
  map: CityMapSpec,
  proposerIndex: number,
  proposal: {
    targetIndex: number;
    offerStations: string[];
    offerCash: number;
    requestStations: string[];
    requestCash: number;
  }
): boolean {
  if (!state.rules.enableTrade) return false;
  if (state.phase !== 'PRE_ROLL' && state.phase !== 'POST_ROLL') return false;
  const proposer = state.players[proposerIndex];
  const target = state.players[proposal.targetIndex];
  if (!proposer || !target || proposer.bankrupt || target.bankrupt) return false;
  if (proposal.targetIndex === proposerIndex) return false;
  if (state.tradeUsedThisTurn.includes(proposal.targetIndex)) return false;

  if (!Number.isInteger(proposal.offerCash) || proposal.offerCash < 0 || proposal.offerCash > proposer.cash) {
    return false;
  }
  if (!Number.isInteger(proposal.requestCash) || proposal.requestCash < 0 || proposal.requestCash > target.cash) {
    return false;
  }

  const offerSet = new Set(proposal.offerStations);
  const reqSet = new Set(proposal.requestStations);
  if (offerSet.size !== proposal.offerStations.length || reqSet.size !== proposal.requestStations.length) {
    return false;
  }

  // Both sides must exchange something (prevents one-sided gifting / kingmaking)
  const proposerGives = proposal.offerStations.length > 0 || proposal.offerCash > 0;
  const targetGives = proposal.requestStations.length > 0 || proposal.requestCash > 0;
  if (!proposerGives || !targetGives) return false;

  // At least one station must be involved (pure cash-for-cash swap is meaningless)
  if (proposal.offerStations.length === 0 && proposal.requestStations.length === 0) return false;

  for (const id of proposal.offerStations) {
    if (!canTradeStation(state, map, proposerIndex, id)) return false;
  }
  for (const id of proposal.requestStations) {
    if (!canTradeStation(state, map, proposal.targetIndex, id)) return false;
  }
  return true;
}

/** Rule I36: Company value = cash + current price of unmortgaged stations + 50% base price of mortgaged + facility build cost */
export function getPlayerNetWorth(state: GameState, map: CityMapSpec, playerIndex: number): number {
  const player = state.players[playerIndex];
  if (!player || player.bankrupt) return 0;
  let total = player.cash;
  for (const cell of Object.values(state.cells)) {
    if (cell.ownerIndex !== playerIndex) continue;
    const deed = map.stations[cell.stationId]?.deed;
    if (!deed) continue;
    if (cell.mortgaged) {
      total += getMortgageValue(map, cell.stationId);
    } else {
      total += getCurrentPrice(state, map, cell.stationId);
    }
    if (cell.level > 0 && deed.houseCost) {
      total += cell.level * deed.houseCost;
    }
  }
  return Math.max(0, total);
}

export function getActiveDeciderIndex(state: GameState): number {
  if (state.phase === 'CHOOSE_HQ') {
    return state.hqPickOrder[state.hqPickCursor] ?? 0;
  }
  if (state.phase === 'AUCTION' && state.auction) {
    return state.auction.activeBidders[state.auction.turnCursor] ?? state.activePlayerIndex;
  }
  if (state.phase === 'TRADE_OFFER' && state.pendingTrade) {
    return state.pendingTrade.targetIndex;
  }
  if (state.phase === 'DEBT' && state.debt) {
    return state.debt.debtorIndex;
  }
  return state.activePlayerIndex;
}
