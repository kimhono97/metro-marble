import {
  CityMapSpec,
  MapGraph,
  PlayerAction,
  PlayerPort,
  PlayerView,
  getCurrentPrice,
  getCurrentRent,
  getMortgageValue,
  getRedeemCost,
  getTakeoverCost,
} from '../core';

export type AiDifficulty = 'beginner' | 'weak' | 'medium' | 'strong';

export interface LocalAiConfig {
  id: string;
  name: string;
  difficulty: AiDifficulty;
  map: CityMapSpec;
  /** Optional delay in ms for UI pacing (0 for headless simulation) */
  thinkDelayMs?: number;
}

/**
 * Local AI Adapter implementing the hexagonal PlayerPort.
 * Difficulty ladder mirrors the validated marble/ benchmark:
 * - beginner: skips public offering & building, bids up to 60% of price
 * - weak: skips public offering, builds when able, bids up to 95%
 * - medium: uses public offering, builds with reserve, smart bidding
 * - strong: actively mortgages non-monopoly stations to fund monopoly development
 */
export class LocalAiAdapter implements PlayerPort {
  readonly id: string;
  readonly name: string;
  readonly kind = 'ai' as const;
  readonly difficulty: AiDifficulty;
  private readonly map: CityMapSpec;
  private readonly thinkDelayMs: number;

  constructor(config: LocalAiConfig) {
    this.id = config.id;
    this.name = config.name;
    this.difficulty = config.difficulty;
    this.map = config.map;
    this.thinkDelayMs = config.thinkDelayMs ?? 0;
  }

  async requestAction(view: PlayerView, legalActions: PlayerAction[]): Promise<PlayerAction> {
    if (this.thinkDelayMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, this.thinkDelayMs));
    }
    return this.chooseAction(view, legalActions);
  }

  chooseAction(view: PlayerView, legalActions: PlayerAction[]): PlayerAction {
    if (legalActions.length === 1) return legalActions[0];
    const me = view.players[view.deciderIndex];

    // 1. HQ Selection: prefer high-traffic / value candidates
    if (view.phase === 'CHOOSE_HQ') {
      const pref = ['신림', '성수', '잠실', '강남', '홍대', '을4'];
      for (const stId of pref) {
        const match = legalActions.find((a) => a.type === 'CHOOSE_HQ' && a.stationId === stId);
        if (match) return match;
      }
      return legalActions[0];
    }

    // 2. Public Offering (Settlement Day)
    if (view.phase === 'PUBLIC_OFFERING') {
      if (this.difficulty === 'beginner' || this.difficulty === 'weak') {
        return { type: 'PUBLIC_OFFERING_SKIP' };
      }
      const buys = legalActions.filter(
        (a): a is Extract<PlayerAction, { type: 'PUBLIC_OFFERING_BUY' }> =>
          a.type === 'PUBLIC_OFFERING_BUY'
      );
      if (buys.length === 0) return { type: 'PUBLIC_OFFERING_SKIP' };

      const scored = buys
        .map((a) => ({
          action: a,
          score: this.scoreStationValue(view, me.index, a.stationId),
          price: this.estimatePrice(view, a.stationId),
        }))
        .filter((x) => me.cash - x.price >= 120)
        .sort((a, b) => b.score - a.score);

      if (scored.length > 0 && scored[0].score > 0.85) {
        return scored[0].action;
      }
      return { type: 'PUBLIC_OFFERING_SKIP' };
    }

    // 3. Buy or Auction
    if (view.phase === 'BUY_OR_AUCTION') {
      const buyAction = legalActions.find((a) => a.type === 'BUY_STATION');
      if (!buyAction) return { type: 'START_AUCTION' };
      const stId = view.pendingBuyStationId!;
      const price = this.estimatePrice(view, stId);
      const reserve = this.difficulty === 'beginner' ? 250 : 120;
      if (me.cash - price >= reserve || this.completesZone(view, me.index, stId)) {
        return buyAction;
      }
      return { type: 'START_AUCTION' };
    }

    // 3b. Hostile Takeover Offer
    if (view.phase === 'TAKEOVER_OFFER') {
      const takeover = legalActions.find((a) => a.type === 'TAKEOVER_STATION');
      if (!takeover || this.difficulty === 'beginner' || !view.pendingTakeoverStationId) {
        return { type: 'SKIP_TAKEOVER' };
      }
      const stId = view.pendingTakeoverStationId;
      const cost = getTakeoverCost(view as never, this.map, stId);
      const valScore = this.scoreStationValue(view, me.index, stId);
      const reserve = this.difficulty === 'strong' ? 150 : 280;
      if (me.cash - cost >= reserve && (valScore >= 1.6 || (this.difficulty === 'strong' && valScore >= 1.2))) {
        return takeover;
      }
      return { type: 'SKIP_TAKEOVER' };
    }

    // 4. Auction Bidding (jump by largest increment within valuation ceiling)
    if (view.phase === 'AUCTION' && view.auction) {
      const stId = view.auction.stationId;
      const basePrice = this.estimatePrice(view, stId);
      const mult =
        this.difficulty === 'beginner'
          ? 0.6
          : this.difficulty === 'weak'
          ? 0.92
          : this.completesZone(view, me.index, stId)
          ? 1.35
          : 1.05;
      const ceiling = Math.min(me.cash - 50, Math.round(basePrice * mult));
      const bids = legalActions
        .filter((a): a is Extract<PlayerAction, { type: 'BID' }> => a.type === 'BID' && a.amount <= ceiling)
        .sort((a, b) => b.amount - a.amount);
      if (bids.length > 0) return bids[0];
      return { type: 'FOLD_AUCTION' };
    }

    // 5. Debt Resolution
    if (view.phase === 'DEBT') {
      const mortgages = legalActions.filter(
        (a): a is Extract<PlayerAction, { type: 'MORTGAGE' }> => a.type === 'MORTGAGE'
      );
      if (mortgages.length > 0) {
        mortgages.sort((a, b) => getMortgageValue(this.map, b.stationId) - getMortgageValue(this.map, a.stationId));
        return mortgages[0];
      }
      const sells = legalActions.filter(
        (a): a is Extract<PlayerAction, { type: 'SELL_FACILITY' }> => a.type === 'SELL_FACILITY'
      );
      if (sells.length > 0) return sells[0];
      return { type: 'DECLARE_BANKRUPT' };
    }

    // 6. Suspension escape
    if (view.phase === 'PRE_ROLL' && me.suspended) {
      const useCard = legalActions.find((a) => a.type === 'USE_RELEASE_CARD');
      if (useCard) return useCard;
      const payBail = legalActions.find((a) => a.type === 'PAY_BAIL');
      // Early/mid game: pay bail to keep acquiring; late game: stay suspended to avoid rent
      if (payBail && view.round < 18 && me.cash > 300) {
        return payBail;
      }
    }

    // 7. Building & Mortgaging (PRE_ROLL or POST_ROLL)
    if (this.difficulty !== 'beginner') {
      const builds = legalActions.filter(
        (a): a is Extract<PlayerAction, { type: 'BUILD_FACILITY' }> => a.type === 'BUILD_FACILITY'
      );
      const reserve = this.difficulty === 'strong' ? 120 : 200;
      if (builds.length > 0 && me.cash > reserve) {
        builds.sort((a, b) => {
          const da = this.map.stations[a.stationId].deed?.price ?? 0;
          const db = this.map.stations[b.stationId].deed?.price ?? 0;
          return db - da;
        });
        return builds[0];
      }

      // Strong AI: redeem only if it unblocks a monopoly or no building is available
      const redeems = legalActions.filter(
        (a): a is Extract<PlayerAction, { type: 'REDEEM' }> => a.type === 'REDEEM'
      );
      if (redeems.length > 0 && me.cash > 350) {
        const goodRedeem = redeems.find((r) => {
          const cost = getRedeemCost(this.map, r.stationId);
          return me.cash - cost >= 250 && (this.difficulty !== 'strong' || this.inMyMonopoly(view, me.index, r.stationId));
        });
        if (goodRedeem) return goodRedeem;
      }
    }

    // 8. Choice Transfer: pick best outgoing line before rolling (strictly better score prevents oscillation)
    if (view.phase === 'PRE_ROLL' && !me.suspended && me.stationId) {
      const routeActs = legalActions.filter(
        (a): a is Extract<PlayerAction, { type: 'SET_ROUTE' }> => a.type === 'SET_ROUTE'
      );
      if (routeActs.length > 0 && this.difficulty !== 'beginner') {
        const graph = new MapGraph(this.map, view.rules.loopDirection);
        const curScore = this.scoreRoute(view, graph, me.index, me.stationId, me.lineId, me.dir);
        let bestAct: Extract<PlayerAction, { type: 'SET_ROUTE' }> | null = null;
        let bestScore = curScore + 2; // hysteresis prevents oscillation
        for (const act of routeActs) {
          const sc = this.scoreRoute(view, graph, me.index, me.stationId, act.lineId, act.dir);
          if (sc > bestScore) {
            bestScore = sc;
            bestAct = act;
          }
        }
        if (bestAct) return bestAct;
      }
    }

    const roll = legalActions.find((a) => a.type === 'ROLL');
    if (roll) return roll;

    const endTurn = legalActions.find((a) => a.type === 'END_TURN');
    if (endTurn) return endTurn;

    return legalActions[0];
  }

  private estimatePrice(view: PlayerView, stationId: string): number {
    // PlayerView has the same cell/rule fields needed by getCurrentPrice
    return getCurrentPrice(view as never, this.map, stationId);
  }

  private completesZone(view: PlayerView, playerIndex: number, stationId: string): boolean {
    const deed = this.map.stations[stationId]?.deed;
    if (!deed?.groupId) return false;
    const zone = this.map.zones.find((z) => z.id === deed.groupId);
    if (!zone) return false;
    return zone.stations.every((id) => id === stationId || view.cells[id]?.ownerIndex === playerIndex);
  }

  private inMyMonopoly(view: PlayerView, playerIndex: number, stationId: string): boolean {
    const deed = this.map.stations[stationId]?.deed;
    if (!deed?.groupId) return false;
    const zone = this.map.zones.find((z) => z.id === deed.groupId);
    if (!zone) return false;
    return zone.stations.every((id) => view.cells[id]?.ownerIndex === playerIndex);
  }

  private scoreStationValue(view: PlayerView, playerIndex: number, stationId: string): number {
    const deed = this.map.stations[stationId]?.deed;
    if (!deed) return 0;
    if (this.completesZone(view, playerIndex, stationId)) return 3.0;
    if (deed.kind === 'hub') return 1.5;
    if (deed.kind === 'street' && deed.groupId) {
      const zone = this.map.zones.find((z) => z.id === deed.groupId)!;
      const ownedByMe = zone.stations.filter((id) => view.cells[id]?.ownerIndex === playerIndex).length;
      const ownedByOthers = zone.stations.filter(
        (id) => view.cells[id]?.ownerIndex !== null && view.cells[id]?.ownerIndex !== playerIndex
      ).length;
      if (ownedByOthers === 0 && ownedByMe > 0) return 1.8;
      if (ownedByOthers === zone.stations.length - 1) return 1.6; // block opponent monopoly
    }
    return 1.0;
  }

  private scoreRoute(
    view: PlayerView,
    graph: MapGraph,
    playerIndex: number,
    fromId: string,
    lineId: string,
    dir: 1 | -1
  ): number {
    let total = 0;
    // Expected value across common 2d6 rolls (5..9 weighted higher)
    const sampleSteps = [4, 5, 6, 7, 8, 9, 10];
    for (const s of sampleSteps) {
      const w = graph.walk(fromId, lineId, dir, s);
      const cell = view.cells[w.stopStationId];
      if (!cell) continue;
      if (cell.ownerIndex === null) {
        total += 35 * this.scoreStationValue(view, playerIndex, w.stopStationId);
      } else if (cell.ownerIndex === playerIndex) {
        total += 10;
      } else if (!cell.mortgaged) {
        const rent = getCurrentRent(view as never, this.map, w.stopStationId, s);
        total -= rent * 0.8;
      }
    }
    return total;
  }
}
