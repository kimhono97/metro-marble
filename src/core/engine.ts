import { MapGraph } from './mapGraph';
import { nextRand, rollDie, shuffleArray } from './rng';
import {
  CLASSIC_RULES,
  canBuildOn,
  canMortgage,
  canRedeem,
  canSellOn,
  getActiveDeciderIndex,
  getCurrentPrice,
  getCurrentRent,
  getMortgageValue,
  getPlayerNetWorth,
  getRedeemCost,
  getTakeoverCost,
  isValidTradeProposal,
} from './rules';
import {
  CellState,
  CityMapSpec,
  DebtReason,
  DomainEvent,
  GameState,
  PlayerAction,
  PlayerInit,
  PlayerState,
  PlayerView,
  RoundOhlc,
  RuleOptions,
  TurnPhase,
} from './types';

function cloneState(state: GameState): GameState {
  return structuredClone(state);
}

function recordOhlc(state: GameState, map: CityMapSpec): void {
  const round = Math.max(1, state.round);
  for (let i = 0; i < state.players.length; i++) {
    const val = getPlayerNetWorth(state, map, i);
    const hist = state.valueHistory[i];
    const last = hist[hist.length - 1];
    if (!last || last.round !== round) {
      hist.push({ round, open: val, high: val, low: val, close: val });
    } else {
      last.high = Math.max(last.high, val);
      last.low = Math.min(last.low, val);
      last.close = val;
    }
  }
}

function computeRanking(state: GameState, map: CityMapSpec): number[] {
  return state.players
    .map((p) => ({
      index: p.index,
      bankrupt: p.bankrupt,
      worth: getPlayerNetWorth(state, map, p.index),
      cash: p.cash,
    }))
    .sort((a, b) => {
      if (a.bankrupt !== b.bankrupt) return a.bankrupt ? 1 : -1;
      if (b.worth !== a.worth) return b.worth - a.worth;
      return b.cash - a.cash;
    })
    .map((x) => x.index);
}

function checkGameEnd(state: GameState, map: CityMapSpec, events: DomainEvent[]): boolean {
  const alive = state.players.filter((p) => !p.bankrupt);
  if (alive.length <= 1 || state.round > state.rules.maxRounds) {
    state.phase = 'GAME_OVER';
    state.winnerOrder = computeRanking(state, map);
    recordOhlc(state, map);
    events.push({ type: 'GAME_ENDED', ranking: state.winnerOrder });
    return true;
  }
  return false;
}

export function createGame(
  map: CityMapSpec,
  playerInits: PlayerInit[],
  seed: number,
  ruleOverrides?: Partial<RuleOptions>
): { state: GameState; events: DomainEvent[] } {
  const rules: RuleOptions = { ...CLASSIC_RULES, ...ruleOverrides };
  let rng = seed | 0 || 1234567;

  const [rStart, rng1] = nextRand(rng);
  rng = rng1;
  const firstPlayer = Math.floor(rStart * playerInits.length);

  // Reverse order for HQ selection (Rule I4)
  const hqPickOrder: number[] = [];
  for (let i = playerInits.length - 1; i >= 0; i--) {
    hqPickOrder.push((firstPlayer + i) % playerInits.length);
  }

  const newsIds = map.cards.filter((c) => c.deck === 'news').map((c) => c.id);
  const noticeIds = map.cards.filter((c) => c.deck === 'notice').map((c) => c.id);
  const [newsDeck, rng2] = shuffleArray(newsIds, rng);
  const [noticeDeck, rng3] = shuffleArray(noticeIds, rng2);
  rng = rng3;

  const cells: Record<string, CellState> = {};
  for (const st of Object.values(map.stations)) {
    if (st.isCell) {
      cells[st.id] = {
        stationId: st.id,
        ownerIndex: null,
        level: 0,
        mortgaged: false,
        stops: 0,
      };
    }
  }

  const players: PlayerState[] = playerInits.map((init, idx) => ({
    index: idx,
    id: init.id,
    name: init.name,
    color: init.color,
    cash: rules.startingCash,
    hqStationId: null,
    stationId: null,
    lineId: map.loopLineId,
    dir: rules.loopDirection === 'ccw' ? -1 : 1,
    trail: [],
    turnsUntilSettlement: rules.settlementInterval,
    nextDeck: 'news',
    suspended: false,
    suspendTurns: 0,
    releaseCards: 0,
    bankrupt: false,
    doublesCount: 0,
    hasRolledThisTurn: false,
  }));

  const valueHistory: RoundOhlc[][] = players.map(() => []);

  const state: GameState = {
    mapId: map.id,
    seed,
    rngState: rng,
    rules,
    round: 1,
    turnCount: 0,
    activePlayerIndex: firstPlayer,
    hqPickOrder,
    hqPickCursor: 0,
    phase: 'CHOOSE_HQ',
    players,
    cells,
    totalStops: 0,
    facilityStock: rules.facilityStock,
    complexStock: rules.complexStock,
    newsDeck,
    noticeDeck,
    lastDice: null,
    lastMovePath: [],
    pendingBuyStationId: null,
    pendingTakeoverStationId: null,
    pendingTrade: null,
    tradeUsedThisTurn: [],
    buildsUsedThisTurn: 0,
    auction: null,
    lastAuctionResult: null,
    debt: null,
    resumeAfterDebt: null,
    valueHistory,
    winnerOrder: [],
  };

  const events: DomainEvent[] = [{ type: 'GAME_STARTED', mapId: map.id, seed }];
  // Start-order bonus (P-002): the k-th mover (1-based, from firstPlayer in turn order) gets
  // (k − 1) × startOrderBonus. Before recordOhlc so the opening net worth includes it.
  if (rules.startOrderBonus > 0) {
    for (let k = 2; k <= players.length; k++) {
      const playerIndex = (firstPlayer + k - 1) % players.length;
      const amount = (k - 1) * rules.startOrderBonus;
      players[playerIndex].cash += amount;
      events.push({ type: 'START_ORDER_BONUS', playerIndex, order: k, amount });
    }
  }

  recordOhlc(state, map);
  return { state, events };
}

export function createPlayerView(state: GameState, viewerIndex: number): PlayerView {
  return {
    viewerIndex,
    deciderIndex: getActiveDeciderIndex(state),
    mapId: state.mapId,
    rules: state.rules,
    round: state.round,
    turnCount: state.turnCount,
    activePlayerIndex: state.activePlayerIndex,
    phase: state.phase,
    players: state.players,
    cells: state.cells,
    totalStops: state.totalStops,
    facilityStock: state.facilityStock,
    complexStock: state.complexStock,
    lastDice: state.lastDice,
    lastMovePath: state.lastMovePath,
    pendingBuyStationId: state.pendingBuyStationId,
    pendingTakeoverStationId: state.pendingTakeoverStationId,
    pendingTrade: state.pendingTrade,
    tradeUsedThisTurn: state.tradeUsedThisTurn,
    buildsUsedThisTurn: state.buildsUsedThisTurn,
    auction: state.auction,
    lastAuctionResult: state.lastAuctionResult,
    debt: state.debt,
    valueHistory: state.valueHistory,
    winnerOrder: state.winnerOrder,
  };
}

function getManagementActions(state: GameState, map: CityMapSpec, playerIndex: number, includeBuild: boolean): PlayerAction[] {
  const actions: PlayerAction[] = [];
  for (const cell of Object.values(state.cells)) {
    if (cell.ownerIndex !== playerIndex) continue;
    if (includeBuild && canBuildOn(state, map, playerIndex, cell.stationId)) {
      actions.push({ type: 'BUILD_FACILITY', stationId: cell.stationId });
    }
    if (canSellOn(state, map, playerIndex, cell.stationId)) {
      actions.push({ type: 'SELL_FACILITY', stationId: cell.stationId });
    }
    if (canMortgage(state, map, playerIndex, cell.stationId)) {
      actions.push({ type: 'MORTGAGE', stationId: cell.stationId });
    }
    if (includeBuild && canRedeem(state, map, playerIndex, cell.stationId)) {
      actions.push({ type: 'REDEEM', stationId: cell.stationId });
    }
  }
  return actions;
}

export function getLegalActions(state: GameState, map: CityMapSpec): PlayerAction[] {
  if (state.phase === 'GAME_OVER') return [];

  if (state.phase === 'CHOOSE_HQ') {
    return map.hqCandidates
      .filter((id) => state.cells[id]?.ownerIndex === null)
      .map((stationId) => ({ type: 'CHOOSE_HQ', stationId }));
  }

  if (state.phase === 'PUBLIC_OFFERING') {
    const p = state.players[state.activePlayerIndex];
    const actions: PlayerAction[] = [{ type: 'PUBLIC_OFFERING_SKIP' }];
    for (const cell of Object.values(state.cells)) {
      if (cell.ownerIndex === null) {
        const price = getCurrentPrice(state, map, cell.stationId);
        if (p.cash >= price) {
          actions.push({ type: 'PUBLIC_OFFERING_BUY', stationId: cell.stationId });
        }
      }
    }
    return actions;
  }

  if (state.phase === 'PRE_ROLL') {
    const p = state.players[state.activePlayerIndex];
    const actions: PlayerAction[] = [{ type: 'ROLL' }];
    if (p.suspended) {
      if (p.cash >= state.rules.bailAmount) {
        actions.push({ type: 'PAY_BAIL' });
      }
      if (p.releaseCards > 0) {
        actions.push({ type: 'USE_RELEASE_CARD' });
      }
    } else if (state.rules.transferMode === 'choice' && p.stationId) {
      const graph = new MapGraph(map, state.rules.loopDirection);
      const validArms = graph.getValidOutgoingArms(p.stationId);
      for (const arm of validArms) {
        if (arm.lineId !== p.lineId || arm.dir !== p.dir) {
          actions.push({ type: 'SET_ROUTE', lineId: arm.lineId, dir: arm.dir });
        }
      }
    }
    actions.push(...getManagementActions(state, map, p.index, true));
    return actions;
  }

  if (state.phase === 'BUY_OR_AUCTION') {
    const p = state.players[state.activePlayerIndex];
    const stId = state.pendingBuyStationId!;
    const price = getCurrentPrice(state, map, stId);
    const actions: PlayerAction[] = [{ type: 'START_AUCTION' }];
    if (p.cash >= price) {
      actions.unshift({ type: 'BUY_STATION' });
    }
    return actions;
  }

  if (state.phase === 'TAKEOVER_OFFER') {
    const p = state.players[state.activePlayerIndex];
    const stId = state.pendingTakeoverStationId!;
    const cost = getTakeoverCost(state, map, stId);
    const actions: PlayerAction[] = [{ type: 'SKIP_TAKEOVER' }];
    if (p.cash >= cost) {
      actions.unshift({ type: 'TAKEOVER_STATION' });
    }
    return actions;
  }

  if (state.phase === 'AUCTION' && state.auction) {
    const auc = state.auction;
    const bidderIdx = auc.activeBidders[auc.turnCursor];
    const bidder = state.players[bidderIdx];
    const minNext = auc.highestBidder === null ? 10 : auc.currentBid + 1;
    const actions: PlayerAction[] = [{ type: 'FOLD_AUCTION' }];
    for (const inc of [1, 10, 100]) {
      const target = auc.highestBidder === null ? Math.max(10, inc) : auc.currentBid + inc;
      if (target >= minNext && bidder.cash >= target && !actions.some((a) => a.type === 'BID' && a.amount === target)) {
        actions.push({ type: 'BID', amount: target });
      }
    }
    return actions;
  }

  if (state.phase === 'TRADE_OFFER' && state.pendingTrade) {
    return [{ type: 'ACCEPT_TRADE' }, { type: 'REJECT_TRADE' }];
  }

  if (state.phase === 'POST_ROLL') {
    const p = state.players[state.activePlayerIndex];
    const actions: PlayerAction[] = [{ type: 'END_TURN' }];
    actions.push(...getManagementActions(state, map, p.index, true));
    return actions;
  }

  if (state.phase === 'DEBT' && state.debt) {
    const debtorIdx = state.debt.debtorIndex;
    const liquidations = getManagementActions(state, map, debtorIdx, false);
    if (liquidations.length > 0) {
      return [...liquidations, { type: 'DECLARE_BANKRUPT' }];
    }
    return [{ type: 'DECLARE_BANKRUPT' }];
  }

  return [];
}

function chargePlayer(
  state: GameState,
  map: CityMapSpec,
  debtorIndex: number,
  creditorIndex: number | null,
  amount: number,
  reason: DebtReason,
  resumePhase: TurnPhase,
  events: DomainEvent[]
): boolean {
  const debtor = state.players[debtorIndex];
  if (debtor.cash >= amount) {
    debtor.cash -= amount;
    if (creditorIndex !== null) {
      state.players[creditorIndex].cash += amount;
    }
    return true;
  }
  // Check if debtor can even raise enough by selling/mortgaging
  state.debt = { debtorIndex, creditorIndex, amount, reason };
  state.resumeAfterDebt = resumePhase;
  state.phase = 'DEBT';
  // If debtor has zero liquidatable assets, auto-bankrupt or wait for DECLARE_BANKRUPT
  // Keeping DEBT phase lets UI/tests inspect debt; if player has no assets, DECLARE_BANKRUPT is sole legal action.
  void map;
  void events;
  return false;
}

function handleLanding(
  state: GameState,
  map: CityMapSpec,
  playerIndex: number,
  stationId: string,
  diceSum: number,
  events: DomainEvent[],
  resumePhaseAfterLanding: TurnPhase,
  overrides?: { hubMult?: number; landmarkDiceMult?: number }
): void {
  const cell = state.cells[stationId];
  const st = map.stations[stationId];
  if (!cell || !st?.deed) {
    state.phase = resumePhaseAfterLanding;
    return;
  }

  if (cell.ownerIndex === null) {
    state.pendingBuyStationId = stationId;
    state.phase = 'BUY_OR_AUCTION';
    state.resumeAfterDebt = resumePhaseAfterLanding;
    return;
  }

  if (cell.ownerIndex !== playerIndex && !cell.mortgaged) {
    const rent = getCurrentRent(state, map, stationId, diceSum, overrides);
    if (rent > 0) {
      const paid = chargePlayer(
        state,
        map,
        playerIndex,
        cell.ownerIndex,
        rent,
        { kind: 'rent', stationId },
        resumePhaseAfterLanding,
        events
      );
      if (paid) {
        events.push({
          type: 'RENT_PAID',
          payerIndex: playerIndex,
          ownerIndex: cell.ownerIndex,
          stationId,
          amount: rent,
        });
        // Count stop AFTER rent/purchase handling (Rule I37)
        cell.stops += 1;
        state.totalStops += 1;

        // Hostile takeover option: street stations below Complex (Lv5), unmortgaged, when buyer can afford
        if (
          state.rules.enableTakeover &&
          st.deed?.kind === 'street' &&
          cell.level < 5 &&
          !cell.mortgaged
        ) {
          const takeoverCost = getTakeoverCost(state, map, stationId);
          if (state.players[playerIndex].cash >= takeoverCost) {
            state.pendingTakeoverStationId = stationId;
            state.resumeAfterDebt = resumePhaseAfterLanding;
            state.phase = 'TAKEOVER_OFFER';
            return;
          }
        }
        state.phase = resumePhaseAfterLanding;
      }
      return;
    }
  }

  cell.stops += 1;
  state.totalStops += 1;
  state.phase = resumePhaseAfterLanding;
}

function applyCardEffect(
  state: GameState,
  map: CityMapSpec,
  graph: MapGraph,
  playerIndex: number,
  events: DomainEvent[]
): void {
  const player = state.players[playerIndex];
  const deck = player.nextDeck;
  player.nextDeck = deck === 'news' ? 'notice' : 'news';
  const pile = deck === 'news' ? state.newsDeck : state.noticeDeck;
  const cardId = pile.shift()!;
  const card = map.cards.find((c) => c.id === cardId)!;

  // Return non-free_card to bottom immediately (Rule I27)
  if (card.effect.do !== 'free_card') {
    pile.push(cardId);
  }

  const hasUnowned = Object.values(state.cells).some((c) => c.ownerIndex === null);
  const nextPhaseAfterCard: TurnPhase = hasUnowned ? 'PUBLIC_OFFERING' : 'PRE_ROLL';

  const ef = card.effect;
  switch (ef.do) {
    case 'settle': {
      player.cash += state.rules.settlementAmount;
      events.push({
        type: 'CARD_DRAWN',
        playerIndex,
        deck,
        cardId,
        title: card.title,
        text: card.text,
        cashDelta: state.rules.settlementAmount,
      });
      state.phase = nextPhaseAfterCard;
      break;
    }
    case 'collect': {
      player.cash += ef.amount;
      events.push({
        type: 'CARD_DRAWN',
        playerIndex,
        deck,
        cardId,
        title: card.title,
        text: card.text,
        cashDelta: ef.amount,
      });
      state.phase = nextPhaseAfterCard;
      break;
    }
    case 'pay': {
      events.push({
        type: 'CARD_DRAWN',
        playerIndex,
        deck,
        cardId,
        title: card.title,
        text: card.text,
        cashDelta: -ef.amount,
      });
      const paid = chargePlayer(state, map, playerIndex, null, ef.amount, { kind: 'card', cardId: card.id }, nextPhaseAfterCard, events);
      if (paid) state.phase = nextPhaseAfterCard;
      break;
    }
    case 'free_card': {
      player.releaseCards += 1;
      events.push({ type: 'CARD_DRAWN', playerIndex, deck, cardId, title: card.title, text: card.text });
      state.phase = nextPhaseAfterCard;
      break;
    }
    case 'jail': {
      player.suspended = true;
      player.suspendTurns = 0;
      events.push({ type: 'CARD_DRAWN', playerIndex, deck, cardId, title: card.title, text: card.text });
      events.push({ type: 'SUSPENDED', playerIndex, reason: { kind: 'card', cardId: card.id } });
      // Rule I26: Suspension card ends turn immediately
      advanceTurn(state, map, graph, events);
      break;
    }
    case 'repairs': {
      let total = 0;
      for (const cell of Object.values(state.cells)) {
        if (cell.ownerIndex !== playerIndex) continue;
        if (cell.level === 5) total += ef.perComplex;
        else if (cell.level > 0) total += cell.level * ef.perLevel;
      }
      events.push({
        type: 'CARD_DRAWN',
        playerIndex,
        deck,
        cardId,
        title: card.title,
        text: card.text,
        cashDelta: -total,
      });
      if (total > 0) {
        const paid = chargePlayer(state, map, playerIndex, null, total, { kind: 'card', cardId: card.id }, nextPhaseAfterCard, events);
        if (paid) state.phase = nextPhaseAfterCard;
      } else {
        state.phase = nextPhaseAfterCard;
      }
      break;
    }
    case 'pay_each': {
      const others = state.players.filter((p) => !p.bankrupt && p.index !== playerIndex);
      const total = others.length * ef.amount;
      events.push({
        type: 'CARD_DRAWN',
        playerIndex,
        deck,
        cardId,
        title: card.title,
        text: card.text,
        cashDelta: -total,
      });
      if (player.cash >= total) {
        player.cash -= total;
        for (const o of others) o.cash += ef.amount;
        state.phase = nextPhaseAfterCard;
      } else {
        // Charge against bank if short for simplicity; debt resolution handles bankruptcy
        chargePlayer(state, map, playerIndex, null, total, { kind: 'card', cardId: card.id }, nextPhaseAfterCard, events);
      }
      break;
    }
    case 'collect_each': {
      const others = state.players.filter((p) => !p.bankrupt && p.index !== playerIndex);
      let gained = 0;
      for (const o of others) {
        const take = Math.min(o.cash, ef.amount);
        o.cash -= take;
        player.cash += take;
        gained += take;
      }
      events.push({
        type: 'CARD_DRAWN',
        playerIndex,
        deck,
        cardId,
        title: card.title,
        text: card.text,
        cashDelta: gained,
      });
      state.phase = nextPhaseAfterCard;
      break;
    }
    case 'goto': {
      const fromId = player.stationId!;
      const nextExit = graph.getTeleportExit(ef.to);
      player.stationId = ef.to;
      player.lineId = nextExit.lineId;
      player.dir = nextExit.dir;
      player.trail = [ef.to];
      state.lastMovePath = [fromId, ef.to];
      events.push({ type: 'CARD_DRAWN', playerIndex, deck, cardId, title: card.title, text: card.text });
      events.push({
        type: 'TRAIN_MOVED',
        playerIndex,
        path: [fromId, ef.to],
        fromStationId: fromId,
        toStationId: ef.to,
        nextLineId: nextExit.lineId,
        nextDir: nextExit.dir,
        viaCard: true,
      });
      handleLanding(state, map, playerIndex, ef.to, 7, events, nextPhaseAfterCard);
      break;
    }
    case 'nearest': {
      const fromId = player.stationId!;
      const walk = graph.walkToNearestKind(fromId, player.lineId, player.dir, ef.kind);
      player.stationId = walk.stopStationId;
      player.lineId = walk.nextLineId;
      player.dir = walk.nextDir;
      player.trail = walk.path.slice(-16);
      state.lastMovePath = walk.path;
      events.push({ type: 'CARD_DRAWN', playerIndex, deck, cardId, title: card.title, text: card.text });
      events.push({
        type: 'TRAIN_MOVED',
        playerIndex,
        path: walk.path,
        fromStationId: fromId,
        toStationId: walk.stopStationId,
        nextLineId: walk.nextLineId,
        nextDir: walk.nextDir,
        viaCard: true,
      });
      if (ef.kind === 'hub') {
        handleLanding(state, map, playerIndex, walk.stopStationId, 7, events, nextPhaseAfterCard, {
          hubMult: ef.rentMult,
        });
      } else {
        const [d1, r1] = rollDie(state.rngState);
        const [d2, r2] = rollDie(r1);
        state.rngState = r2;
        state.lastDice = [d1, d2];
        handleLanding(state, map, playerIndex, walk.stopStationId, d1 + d2, events, nextPhaseAfterCard, {
          landmarkDiceMult: ef.diceMult,
        });
      }
      break;
    }
    case 'back': {
      const fromId = player.stationId!;
      let targetId = fromId;
      const revPath: string[] = [fromId];
      if (player.trail.length > 1) {
        let idx = player.trail.length - 1;
        let stepped = 0;
        while (idx > 0 && (stepped < ef.steps || !map.stations[player.trail[idx]].isCell)) {
          idx -= 1;
          stepped += 1;
          revPath.push(player.trail[idx]);
        }
        targetId = player.trail[idx];
      }
      if (!map.stations[targetId].isCell) targetId = fromId;
      const nextExit = graph.getTeleportExit(targetId);
      player.stationId = targetId;
      player.lineId = nextExit.lineId;
      player.dir = nextExit.dir;
      state.lastMovePath = revPath;
      events.push({ type: 'CARD_DRAWN', playerIndex, deck, cardId, title: card.title, text: card.text });
      events.push({
        type: 'TRAIN_MOVED',
        playerIndex,
        path: revPath,
        fromStationId: fromId,
        toStationId: targetId,
        nextLineId: nextExit.lineId,
        nextDir: nextExit.dir,
        viaCard: true,
      });
      if (targetId !== fromId) {
        handleLanding(state, map, playerIndex, targetId, 7, events, nextPhaseAfterCard);
      } else {
        state.phase = nextPhaseAfterCard;
      }
      break;
    }
  }
}

function startTurn(state: GameState, map: CityMapSpec, graph: MapGraph, events: DomainEvent[]): void {
  const player = state.players[state.activePlayerIndex];
  player.doublesCount = 0;
  player.hasRolledThisTurn = false;
  state.lastAuctionResult = null;
  state.pendingTrade = null;
  state.tradeUsedThisTurn = [];
  state.buildsUsedThisTurn = 0;
  events.push({ type: 'TURN_STARTED', round: state.round, playerIndex: player.index });

  // Settlement Day countdown (Rule I25)
  player.turnsUntilSettlement -= 1;
  if (player.turnsUntilSettlement <= 0) {
    player.turnsUntilSettlement = state.rules.settlementInterval;
    player.cash += state.rules.settlementAmount;
    events.push({
      type: 'SETTLEMENT_PAID',
      playerIndex: player.index,
      amount: state.rules.settlementAmount,
    });
    applyCardEffect(state, map, graph, player.index, events);
    return;
  }

  state.phase = 'PRE_ROLL';
}

function advanceTurn(state: GameState, map: CityMapSpec, graph: MapGraph, events: DomainEvent[]): void {
  recordOhlc(state, map);
  if (checkGameEnd(state, map, events)) return;

  const n = state.players.length;
  const startOrderFirst = (state.hqPickOrder[state.hqPickOrder.length - 1] + 1) % n;
  let nextIdx = state.activePlayerIndex;
  let wrappedRound = false;

  for (let step = 0; step < n; step++) {
    nextIdx = (nextIdx + 1) % n;
    if (nextIdx === startOrderFirst) {
      wrappedRound = true;
    }
    if (!state.players[nextIdx].bankrupt) {
      break;
    }
  }

  state.turnCount += 1;
  if (wrappedRound) {
    state.round += 1;
  }
  state.activePlayerIndex = nextIdx;

  if (checkGameEnd(state, map, events)) return;
  startTurn(state, map, graph, events);
}

function finishAuction(state: GameState, map: CityMapSpec, graph: MapGraph, events: DomainEvent[]): void {
  const auc = state.auction!;
  const stationId = auc.stationId;
  const cell = state.cells[stationId];

  if (auc.highestBidder !== null) {
    const winner = state.players[auc.highestBidder];
    winner.cash -= auc.currentBid;
    cell.ownerIndex = winner.index;
  }

  cell.stops += 1;
  state.totalStops += 1;

  state.lastAuctionResult = {
    stationId,
    winnerIndex: auc.highestBidder,
    price: auc.highestBidder !== null ? auc.currentBid : 0,
    history: auc.history,
  };

  events.push({
    type: 'AUCTION_ENDED',
    stationId,
    winnerIndex: auc.highestBidder,
    price: auc.highestBidder !== null ? auc.currentBid : 0,
  });

  state.auction = null;
  state.pendingBuyStationId = null;

  const resume = state.resumeAfterDebt ?? 'POST_ROLL';
  state.resumeAfterDebt = null;
  state.phase = resume;
  void map;
  void graph;
}

function pickNextDeparture(
  state: GameState,
  graph: MapGraph,
  stationId: string,
  defaultExit: { lineId: string; dir: 1 | -1 }
): { lineId: string; dir: 1 | -1 } {
  if (state.rules.transferMode !== 'random') return defaultExit;
  const arms = graph.getValidOutgoingArms(stationId);
  if (arms.length <= 1) return defaultExit;
  const [val, nextState] = nextRand(state.rngState);
  state.rngState = nextState;
  const picked = arms[Math.floor(val * arms.length)];
  return { lineId: picked.lineId, dir: picked.dir };
}

export function applyAction(
  prevState: GameState,
  action: PlayerAction,
  map: CityMapSpec
): { state: GameState; events: DomainEvent[] } {
  const state = cloneState(prevState);
  const graph = new MapGraph(map, state.rules.loopDirection);
  const events: DomainEvent[] = [];

  if (state.phase === 'GAME_OVER') {
    return { state, events };
  }

  switch (action.type) {
    case 'CHOOSE_HQ': {
      const pickerIdx = state.hqPickOrder[state.hqPickCursor];
      const player = state.players[pickerIdx];
      const cell = state.cells[action.stationId];
      if (!cell || cell.ownerIndex !== null || !map.hqCandidates.includes(action.stationId)) {
        throw new Error(`Illegal HQ choice: ${action.stationId}`);
      }
      player.cash -= state.rules.hqPrice;
      player.hqStationId = action.stationId;
      player.stationId = action.stationId;
      const startExit = pickNextDeparture(state, graph, action.stationId, {
        lineId: map.loopLineId,
        dir: graph.loopForwardDir,
      });
      player.lineId = startExit.lineId;
      player.dir = startExit.dir;
      player.trail = [action.stationId];
      cell.ownerIndex = pickerIdx;
      events.push({
        type: 'HQ_CHOSEN',
        playerIndex: pickerIdx,
        stationId: action.stationId,
        price: state.rules.hqPrice,
      });

      state.hqPickCursor += 1;
      if (state.hqPickCursor >= state.hqPickOrder.length) {
        // First player is the last one to pick HQ
        state.activePlayerIndex = state.hqPickOrder[state.hqPickOrder.length - 1];
        startTurn(state, map, graph, events);
      }
      break;
    }

    case 'SET_ROUTE': {
      const p = state.players[state.activePlayerIndex];
      if (
        state.phase !== 'PRE_ROLL' ||
        state.rules.transferMode !== 'choice' ||
        p.suspended ||
        !p.stationId
      ) {
        throw new Error('Route selection is not allowed in this state');
      }
      const validArms = graph.getValidOutgoingArms(p.stationId);
      const valid = validArms.some((a) => a.lineId === action.lineId && a.dir === action.dir);
      if (!valid) {
        throw new Error(`Illegal route (${action.lineId}, ${action.dir}) from ${p.stationId}`);
      }
      p.lineId = action.lineId;
      p.dir = action.dir;
      events.push({
        type: 'ROUTE_CHANGED',
        playerIndex: p.index,
        stationId: p.stationId,
        lineId: action.lineId,
        dir: action.dir,
      });
      break;
    }

    case 'PUBLIC_OFFERING_BUY': {
      const p = state.players[state.activePlayerIndex];
      const cell = state.cells[action.stationId];
      const price = getCurrentPrice(state, map, action.stationId);
      if (!cell || cell.ownerIndex !== null || p.cash < price) {
        throw new Error(`Illegal public offering buy: ${action.stationId}`);
      }
      p.cash -= price;
      cell.ownerIndex = p.index;
      events.push({
        type: 'PUBLIC_OFFERING_BOUGHT',
        playerIndex: p.index,
        stationId: action.stationId,
        price,
      });
      state.phase = 'PRE_ROLL';
      break;
    }

    case 'PUBLIC_OFFERING_SKIP': {
      events.push({ type: 'PUBLIC_OFFERING_SKIPPED', playerIndex: state.activePlayerIndex });
      state.phase = 'PRE_ROLL';
      break;
    }

    case 'PAY_BAIL': {
      const p = state.players[state.activePlayerIndex];
      if (!p.suspended || p.cash < state.rules.bailAmount) {
        throw new Error('Cannot pay bail');
      }
      p.cash -= state.rules.bailAmount;
      p.suspended = false;
      p.suspendTurns = 0;
      events.push({ type: 'SUSPENSION_RELEASED', playerIndex: p.index, method: 'bail' });
      break;
    }

    case 'USE_RELEASE_CARD': {
      const p = state.players[state.activePlayerIndex];
      if (!p.suspended || p.releaseCards <= 0) {
        throw new Error('No release card available');
      }
      p.releaseCards -= 1;
      p.suspended = false;
      p.suspendTurns = 0;
      // Return card to news deck bottom
      const freeCard = map.cards.find((c) => c.effect.do === 'free_card');
      if (freeCard) state.newsDeck.push(freeCard.id);
      events.push({ type: 'SUSPENSION_RELEASED', playerIndex: p.index, method: 'card' });
      break;
    }

    case 'ROLL': {
      const p = state.players[state.activePlayerIndex];
      const [d1, r1] = rollDie(state.rngState);
      const [d2, r2] = rollDie(r1);
      state.rngState = r2;
      state.lastDice = [d1, d2];
      const isDouble = d1 === d2;
      const sum = d1 + d2;

      events.push({
        type: 'DICE_ROLLED',
        playerIndex: p.index,
        dice: [d1, d2],
        isDouble,
        fromSuspension: p.suspended,
      });

      // Handle suspended player rolling for doubles
      if (p.suspended) {
        if (isDouble) {
          p.suspended = false;
          p.suspendTurns = 0;
          events.push({ type: 'SUSPENSION_RELEASED', playerIndex: p.index, method: 'double' });
          // Move without bonus double roll (Rule I31)
          const fromId = p.stationId!;
          const walk = graph.walk(fromId, p.lineId, p.dir, sum);
          const nextDep = pickNextDeparture(state, graph, walk.stopStationId, {
            lineId: walk.nextLineId,
            dir: walk.nextDir,
          });
          p.stationId = walk.stopStationId;
          p.lineId = nextDep.lineId;
          p.dir = nextDep.dir;
          p.trail = [...p.trail, ...walk.path.slice(1)].slice(-16);
          state.lastMovePath = walk.path;
          p.hasRolledThisTurn = true;
          events.push({
            type: 'TRAIN_MOVED',
            playerIndex: p.index,
            path: walk.path,
            fromStationId: fromId,
            toStationId: walk.stopStationId,
            nextLineId: nextDep.lineId,
            nextDir: nextDep.dir,
          });
          handleLanding(state, map, p.index, walk.stopStationId, sum, events, 'POST_ROLL');
        } else {
          p.suspendTurns += 1;
          if (p.suspendTurns >= 3) {
            p.suspended = false;
            p.suspendTurns = 0;
            events.push({ type: 'SUSPENSION_RELEASED', playerIndex: p.index, method: 'third_fail' });
            const fromId = p.stationId!;
            const walk = graph.walk(fromId, p.lineId, p.dir, sum);
            const nextDep = pickNextDeparture(state, graph, walk.stopStationId, {
              lineId: walk.nextLineId,
              dir: walk.nextDir,
            });
            p.stationId = walk.stopStationId;
            p.lineId = nextDep.lineId;
            p.dir = nextDep.dir;
            p.trail = [...p.trail, ...walk.path.slice(1)].slice(-16);
            state.lastMovePath = walk.path;
            p.hasRolledThisTurn = true;
            events.push({
              type: 'TRAIN_MOVED',
              playerIndex: p.index,
              path: walk.path,
              fromStationId: fromId,
              toStationId: walk.stopStationId,
              nextLineId: nextDep.lineId,
              nextDir: nextDep.dir,
            });
            const paidBail = chargePlayer(
              state,
              map,
              p.index,
              null,
              state.rules.bailAmount,
              { kind: 'bail' },
              'POST_ROLL',
              events
            );
            if (paidBail) {
              handleLanding(state, map, p.index, walk.stopStationId, sum, events, 'POST_ROLL');
            }
          } else {
            p.hasRolledThisTurn = true;
            state.phase = 'POST_ROLL';
          }
        }
        break;
      }

      // Normal roll
      if (isDouble) {
        p.doublesCount += 1;
        if (p.doublesCount >= 3) {
          p.suspended = true;
          p.suspendTurns = 0;
          p.doublesCount = 0;
          events.push({ type: 'SUSPENDED', playerIndex: p.index, reason: { kind: 'triple_double' } });
          advanceTurn(state, map, graph, events);
          break;
        }
      } else {
        p.doublesCount = 0;
      }

      const fromId = p.stationId!;
      const walk = graph.walk(fromId, p.lineId, p.dir, sum);
      const nextDep = pickNextDeparture(state, graph, walk.stopStationId, {
        lineId: walk.nextLineId,
        dir: walk.nextDir,
      });
      p.stationId = walk.stopStationId;
      p.lineId = nextDep.lineId;
      p.dir = nextDep.dir;
      p.trail = [...p.trail, ...walk.path.slice(1)].slice(-16);
      state.lastMovePath = walk.path;
      p.hasRolledThisTurn = true;

      events.push({
        type: 'TRAIN_MOVED',
        playerIndex: p.index,
        path: walk.path,
        fromStationId: fromId,
        toStationId: walk.stopStationId,
        nextLineId: nextDep.lineId,
        nextDir: nextDep.dir,
      });

      const afterLanding: TurnPhase = isDouble ? 'PRE_ROLL' : 'POST_ROLL';
      handleLanding(state, map, p.index, walk.stopStationId, sum, events, afterLanding);
      break;
    }

    case 'TAKEOVER_STATION': {
      const p = state.players[state.activePlayerIndex];
      const stId = state.pendingTakeoverStationId!;
      const cell = state.cells[stId];
      const cost = getTakeoverCost(state, map, stId);
      if (
        state.phase !== 'TAKEOVER_OFFER' ||
        !cell ||
        cell.ownerIndex === null ||
        cell.ownerIndex === p.index ||
        cell.level >= 5 ||
        cell.mortgaged ||
        p.cash < cost
      ) {
        throw new Error(`Cannot take over station ${stId}`);
      }
      const prevOwnerIndex = cell.ownerIndex;
      p.cash -= cost;
      state.players[prevOwnerIndex].cash += cost;
      cell.ownerIndex = p.index;
      events.push({
        type: 'STATION_TAKEN_OVER',
        buyerIndex: p.index,
        prevOwnerIndex,
        stationId: stId,
        price: cost,
      });
      state.pendingTakeoverStationId = null;
      state.phase = state.resumeAfterDebt ?? 'POST_ROLL';
      state.resumeAfterDebt = null;
      break;
    }

    case 'SKIP_TAKEOVER': {
      state.pendingTakeoverStationId = null;
      state.phase = state.resumeAfterDebt ?? 'POST_ROLL';
      state.resumeAfterDebt = null;
      break;
    }

    case 'BUY_STATION': {
      const p = state.players[state.activePlayerIndex];
      const stId = state.pendingBuyStationId!;
      const cell = state.cells[stId];
      const price = getCurrentPrice(state, map, stId);
      if (!cell || cell.ownerIndex !== null || p.cash < price) {
        throw new Error(`Cannot buy station ${stId}`);
      }
      p.cash -= price;
      cell.ownerIndex = p.index;
      cell.stops += 1;
      state.totalStops += 1;
      events.push({ type: 'STATION_BOUGHT', playerIndex: p.index, stationId: stId, price });
      state.pendingBuyStationId = null;
      state.phase = state.resumeAfterDebt ?? 'POST_ROLL';
      state.resumeAfterDebt = null;
      break;
    }

    case 'START_AUCTION': {
      const stId = state.pendingBuyStationId!;
      const activeBidders: number[] = [];
      const n = state.players.length;
      for (let i = 0; i < n; i++) {
        const idx = (state.activePlayerIndex + i) % n;
        if (!state.players[idx].bankrupt) activeBidders.push(idx);
      }
      state.auction = {
        stationId: stId,
        initiatorIndex: state.activePlayerIndex,
        currentBid: 0,
        highestBidder: null,
        activeBidders,
        turnCursor: 0,
        history: [],
      };
      state.phase = 'AUCTION';
      events.push({ type: 'AUCTION_STARTED', stationId: stId, initiatorIndex: state.activePlayerIndex });
      break;
    }

    case 'BID': {
      const auc = state.auction!;
      const bidderIdx = auc.activeBidders[auc.turnCursor];
      const bidder = state.players[bidderIdx];
      const minBid = auc.highestBidder === null ? 10 : auc.currentBid + 1;
      if (action.amount < minBid || bidder.cash < action.amount) {
        throw new Error(`Invalid bid ${action.amount}`);
      }
      auc.currentBid = action.amount;
      auc.highestBidder = bidderIdx;
      auc.history.push({ playerIndex: bidderIdx, type: 'bid', amount: action.amount });
      events.push({
        type: 'AUCTION_BID',
        playerIndex: bidderIdx,
        stationId: auc.stationId,
        amount: action.amount,
      });

      if (auc.activeBidders.length <= 1) {
        finishAuction(state, map, graph, events);
      } else {
        auc.turnCursor = (auc.turnCursor + 1) % auc.activeBidders.length;
      }
      break;
    }

    case 'FOLD_AUCTION': {
      const auc = state.auction!;
      const bidderIdx = auc.activeBidders[auc.turnCursor];
      auc.history.push({ playerIndex: bidderIdx, type: 'fold' });
      events.push({ type: 'AUCTION_FOLD', playerIndex: bidderIdx, stationId: auc.stationId });
      auc.activeBidders.splice(auc.turnCursor, 1);

      if (auc.activeBidders.length === 0) {
        finishAuction(state, map, graph, events);
      } else if (auc.activeBidders.length === 1 && auc.highestBidder === auc.activeBidders[0]) {
        finishAuction(state, map, graph, events);
      } else {
        auc.turnCursor = auc.turnCursor % auc.activeBidders.length;
      }
      break;
    }

    case 'BUILD_FACILITY': {
      const pIdx = state.activePlayerIndex;
      if (!canBuildOn(state, map, pIdx, action.stationId)) {
        throw new Error(`Cannot build on ${action.stationId}`);
      }
      const p = state.players[pIdx];
      const cell = state.cells[action.stationId];
      const cost = map.stations[action.stationId].deed!.houseCost!;
      p.cash -= cost;
      if (cell.level === 4) {
        state.complexStock -= 1;
        state.facilityStock += 4;
      } else {
        state.facilityStock -= 1;
      }
      cell.level += 1;
      state.buildsUsedThisTurn += 1;
      events.push({
        type: 'FACILITY_BUILT',
        playerIndex: pIdx,
        stationId: action.stationId,
        newLevel: cell.level,
        cost,
      });
      break;
    }

    case 'SELL_FACILITY': {
      const pIdx = getActiveDeciderIndex(state);
      if (!canSellOn(state, map, pIdx, action.stationId)) {
        throw new Error(`Cannot sell on ${action.stationId}`);
      }
      const p = state.players[pIdx];
      const cell = state.cells[action.stationId];
      const cost = map.stations[action.stationId].deed!.houseCost!;
      const refund = Math.floor(cost / 2);
      p.cash += refund;
      if (cell.level === 5) {
        state.complexStock += 1;
        const restore = Math.min(4, state.facilityStock);
        state.facilityStock -= restore;
        cell.level = restore;
      } else {
        state.facilityStock += 1;
        cell.level -= 1;
      }
      events.push({
        type: 'FACILITY_SOLD',
        playerIndex: pIdx,
        stationId: action.stationId,
        newLevel: cell.level,
        refund,
      });
      checkDebtResolved(state, map, events);
      break;
    }

    case 'MORTGAGE': {
      const pIdx = getActiveDeciderIndex(state);
      if (!canMortgage(state, map, pIdx, action.stationId)) {
        throw new Error(`Cannot mortgage ${action.stationId}`);
      }
      const p = state.players[pIdx];
      const cell = state.cells[action.stationId];
      const mv = getMortgageValue(map, action.stationId);
      p.cash += mv;
      cell.mortgaged = true;
      events.push({
        type: 'STATION_MORTGAGED',
        playerIndex: pIdx,
        stationId: action.stationId,
        amount: mv,
      });
      checkDebtResolved(state, map, events);
      break;
    }

    case 'REDEEM': {
      const pIdx = state.activePlayerIndex;
      if (!canRedeem(state, map, pIdx, action.stationId)) {
        throw new Error(`Cannot redeem ${action.stationId}`);
      }
      const p = state.players[pIdx];
      const cell = state.cells[action.stationId];
      const cost = getRedeemCost(map, action.stationId);
      p.cash -= cost;
      cell.mortgaged = false;
      events.push({
        type: 'STATION_REDEEMED',
        playerIndex: pIdx,
        stationId: action.stationId,
        cost,
      });
      break;
    }

    case 'PROPOSE_TRADE': {
      const proposerIndex = state.activePlayerIndex;
      if (!isValidTradeProposal(state, map, proposerIndex, action)) {
        throw new Error('Illegal trade proposal');
      }
      const resumePhase = state.phase === 'PRE_ROLL' ? 'PRE_ROLL' : 'POST_ROLL';
      state.tradeUsedThisTurn.push(action.targetIndex);
      state.pendingTrade = {
        proposerIndex,
        targetIndex: action.targetIndex,
        offerStations: [...action.offerStations],
        offerCash: action.offerCash,
        requestStations: [...action.requestStations],
        requestCash: action.requestCash,
        resumePhase,
      };
      state.phase = 'TRADE_OFFER';
      events.push({
        type: 'TRADE_PROPOSED',
        proposerIndex,
        targetIndex: action.targetIndex,
        offerStations: [...action.offerStations],
        offerCash: action.offerCash,
        requestStations: [...action.requestStations],
        requestCash: action.requestCash,
      });
      break;
    }

    case 'ACCEPT_TRADE': {
      const offer = state.pendingTrade;
      if (state.phase !== 'TRADE_OFFER' || !offer) {
        throw new Error('No pending trade to accept');
      }
      const proposer = state.players[offer.proposerIndex];
      const target = state.players[offer.targetIndex];
      proposer.cash = proposer.cash - offer.offerCash + offer.requestCash;
      target.cash = target.cash - offer.requestCash + offer.offerCash;
      for (const stId of offer.offerStations) {
        state.cells[stId].ownerIndex = offer.targetIndex;
      }
      for (const stId of offer.requestStations) {
        state.cells[stId].ownerIndex = offer.proposerIndex;
      }
      events.push({
        type: 'TRADE_ACCEPTED',
        proposerIndex: offer.proposerIndex,
        targetIndex: offer.targetIndex,
        offerStations: [...offer.offerStations],
        offerCash: offer.offerCash,
        requestStations: [...offer.requestStations],
        requestCash: offer.requestCash,
      });
      state.pendingTrade = null;
      state.phase = offer.resumePhase;
      break;
    }

    case 'REJECT_TRADE': {
      const offer = state.pendingTrade;
      if (state.phase !== 'TRADE_OFFER' || !offer) {
        throw new Error('No pending trade to reject');
      }
      events.push({
        type: 'TRADE_REJECTED',
        proposerIndex: offer.proposerIndex,
        targetIndex: offer.targetIndex,
      });
      state.pendingTrade = null;
      state.phase = offer.resumePhase;
      break;
    }

    case 'DECLARE_BANKRUPT': {
      const debt = state.debt!;
      const debtor = state.players[debt.debtorIndex];
      debtor.bankrupt = true;

      if (debt.creditorIndex !== null) {
        const creditor = state.players[debt.creditorIndex];
        creditor.cash += Math.max(0, debtor.cash);
        creditor.releaseCards += debtor.releaseCards;
        for (const cell of Object.values(state.cells)) {
          if (cell.ownerIndex === debtor.index) {
            if (cell.level > 0) {
              // Liquidate buildings into stock
              if (cell.level === 5) state.complexStock += 1;
              else state.facilityStock += cell.level;
              cell.level = 0;
            }
            cell.ownerIndex = creditor.index;
          }
        }
      } else {
        for (const cell of Object.values(state.cells)) {
          if (cell.ownerIndex === debtor.index) {
            if (cell.level === 5) state.complexStock += 1;
            else if (cell.level > 0) state.facilityStock += cell.level;
            cell.level = 0;
            cell.mortgaged = false;
            cell.ownerIndex = null;
          }
        }
      }

      debtor.cash = 0;
      debtor.releaseCards = 0;
      state.debt = null;
      state.resumeAfterDebt = null;
      events.push({
        type: 'PLAYER_BANKRUPT',
        playerIndex: debtor.index,
        creditorIndex: debt.creditorIndex,
      });

      if (!checkGameEnd(state, map, events)) {
        advanceTurn(state, map, graph, events);
      }
      break;
    }

    case 'END_TURN': {
      advanceTurn(state, map, graph, events);
      break;
    }
  }

  recordOhlc(state, map);
  return { state, events };
}

function checkDebtResolved(state: GameState, map: CityMapSpec, events: DomainEvent[]): void {
  if (state.phase !== 'DEBT' || !state.debt) return;
  const debt = state.debt;
  const debtor = state.players[debt.debtorIndex];
  if (debtor.cash >= debt.amount) {
    debtor.cash -= debt.amount;
    if (debt.creditorIndex !== null) {
      state.players[debt.creditorIndex].cash += debt.amount;
      if (debtor.stationId && state.cells[debtor.stationId]) {
        events.push({
          type: 'RENT_PAID',
          payerIndex: debt.debtorIndex,
          ownerIndex: debt.creditorIndex,
          stationId: debtor.stationId,
          amount: debt.amount,
        });
        state.cells[debtor.stationId].stops += 1;
        state.totalStops += 1;
      }
    }
    const resume = state.resumeAfterDebt ?? 'POST_ROLL';
    state.debt = null;
    state.resumeAfterDebt = null;
    state.phase = resume;
  }
  void map;
}
