import {
  CityMapSpec,
  MapGraph,
  PlayerAction,
  PlayerPort,
  PlayerView,
  TradeOffer,
  canProposeTrade,
  canTradeStation,
  getCurrentPrice,
  getCurrentRent,
  getMortgageValue,
  getRedeemCost,
  getTakeoverCost,
  getTradeTargets,
  getTradeableStations,
  isValidTradeProposal,
} from '../core';

export type AiDifficulty = 'beginner' | 'weak' | 'medium' | 'strong';

export interface LocalAiConfig {
  id: string;
  name: string;
  difficulty: AiDifficulty;
  map: CityMapSpec;
  /** Optional delay in ms for UI pacing (0 for headless simulation) */
  thinkDelayMs?: number;
  /**
   * Optional UI pacing hook: return true to answer `view` without the think delay (e.g. an
   * auction only local AIs are still in, which nobody is waiting to act in). Decisions are unchanged.
   */
  skipThinkDelay?: (view: PlayerView) => boolean;
}

/**
 * Local AI Adapter implementing the hexagonal PlayerPort.
 * Difficulty ladder (validated per map with scripts/balance-benchmark.ts):
 * - beginner: skips public offering & building, bids up to 50% of price
 * - weak: public offering only to complete a zone (rich-start games: also any deed that leaves a
 *   large cushion), builds when able (free build: level 1, level 2 with a large cushion — on one
 *   station only outside rich-start games), bids up to 90% in big raises (80% under the monopoly
 *   build rule or tight cash)
 * - medium: uses public offering, builds with reserve (free build: up to level 2, level 3 with a
 *   large cushion — 1000 left in 1500-start games, 1600 otherwise), bids in small raises counting half the won deed's mortgage value as liquidity,
 *   mortgages spare stations to develop a monopoly when cash runs low, takes over only to
 *   complete a monopoly
 * - strong: as medium but with leaner reserves, full mortgage liquidity in auctions, free-build
 *   depth up to level 3 (in 1500-start games only with 400 left), takeovers only to complete a
 *   monopoly with rounds left to collect, and a final-turn net-worth tune-up. Under the
 *   monopoly build rule it treats development cash as the scarce resource: it mortgages its
 *   least useful station whenever that unlocks the next build, builds to level 3 on a thin
 *   reserve, and while a monopoly is still developable it passes on (or only bargain-bids for)
 *   stations that neither complete, block nor advance a zone
 */
export class LocalAiAdapter implements PlayerPort {
  readonly id: string;
  readonly name: string;
  readonly kind = 'ai' as const;
  readonly difficulty: AiDifficulty;
  private readonly map: CityMapSpec;
  private readonly thinkDelayMs: number;
  private readonly skipThinkDelay?: (view: PlayerView) => boolean;

  constructor(config: LocalAiConfig) {
    this.id = config.id;
    this.name = config.name;
    this.difficulty = config.difficulty;
    this.map = config.map;
    this.thinkDelayMs = config.thinkDelayMs ?? 0;
    this.skipThinkDelay = config.skipThinkDelay;
  }

  async requestAction(view: PlayerView, legalActions: PlayerAction[]): Promise<PlayerAction> {
    if (this.thinkDelayMs > 0 && !this.skipThinkDelay?.(view)) {
      await new Promise((resolve) => setTimeout(resolve, this.thinkDelayMs));
    }
    return this.chooseAction(view, legalActions);
  }

  chooseAction(view: PlayerView, legalActions: PlayerAction[]): PlayerAction {
    if (legalActions.length === 1) return legalActions[0];
    const me = view.players[view.deciderIndex];

    // 1. HQ Selection: map-agnostic preference (higher deed value + transfer connectivity)
    if (view.phase === 'CHOOSE_HQ') {
      const hqActs = legalActions.filter(
        (a): a is Extract<PlayerAction, { type: 'CHOOSE_HQ' }> => a.type === 'CHOOSE_HQ'
      );
      if (hqActs.length === 0) return legalActions[0];
      hqActs.sort((a, b) => {
        const score = (stId: string) => {
          const price = this.map.stations[stId]?.deed?.price ?? 0;
          const lineCount = this.map.lines.filter((l) => l.stations.includes(stId)).length;
          return price + lineCount * 45;
        };
        return score(b.stationId) - score(a.stationId);
      });
      return hqActs[0];
    }

    // 2. Public Offering (Settlement Day)
    if (view.phase === 'PUBLIC_OFFERING') {
      if (this.difficulty === 'beginner') {
        return { type: 'PUBLIC_OFFERING_SKIP' };
      }
      if (this.difficulty === 'weak') {
        // Weak AI only buys an offered deed that completes one of its zones, and only when flush
        const completing = legalActions.find(
          (a) =>
            a.type === 'PUBLIC_OFFERING_BUY' &&
            this.completesZone(view, me.index, a.stationId) &&
            me.cash - this.estimatePrice(view, a.stationId) >= 600
        );
        if (completing) return completing;
        // Rich-start games (Hyper): with a large cushion left it also takes an offered deed, or it
        // ends with too few stations to ever finish first against medium and strong
        if (view.rules.startingCash >= 2000) {
          const flush = legalActions.find(
            (a) => a.type === 'PUBLIC_OFFERING_BUY' && me.cash - this.estimatePrice(view, a.stationId) >= 1000
          );
          if (flush) return flush;
        }
        return { type: 'PUBLIC_OFFERING_SKIP' };
      }
      const buys = legalActions.filter(
        (a): a is Extract<PlayerAction, { type: 'PUBLIC_OFFERING_BUY' }> =>
          a.type === 'PUBLIC_OFFERING_BUY'
      );
      if (buys.length === 0) return { type: 'PUBLIC_OFFERING_SKIP' };

      const safeReserve = this.getSafeReserve(view, me.index);
      const tightCash = view.rules.startingCash <= 1100;
      const largeMap = this.map.zones.length >= 14;
      const pubReserve = tightCash ? safeReserve + 220 : largeMap ? safeReserve + 120 : safeReserve;
      // On larger maps or mid/late game, avoid draining cash on 0-synergy scattered stations
      const minPubScore = tightCash ? 1.5 : largeMap || view.round >= 7 ? 1.45 : 0.85;
      // Strong (monopoly build rule): while a monopoly is still developable, its cash goes into
      // facilities and only a zone-completing deed is worth buying; otherwise it buys more
      // freely, counting half of its mortgage liquidity as spendable
      const strongMono = this.difficulty === 'strong' && view.rules.buildRule === 'monopoly';
      const developing = strongMono && this.monopolyMinLevel(view, me.index) !== null;
      const pubLiquidity = strongMono ? Math.round(this.mortgageLiquidity(view, me.index) / 2) : 0;
      const scored = buys
        .map((a) => ({
          action: a,
          score: this.scoreStationValue(view, me.index, a.stationId),
          price: this.estimatePrice(view, a.stationId),
          completes: this.completesZone(view, me.index, a.stationId),
        }))
        .filter((x) => {
          if (x.completes) return true;
          if (developing) return false;
          const after = me.cash - x.price;
          return after >= pubReserve || (strongMono && after >= 60 && after + pubLiquidity >= pubReserve);
        })
        .sort((a, b) => b.score - a.score);

      if (scored.length > 0 && scored[0].score >= (strongMono && !tightCash ? 0.85 : minPubScore)) {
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
      const tightCash = view.rules.startingCash <= 1100;
      const cashScale = Math.max(0.65, Math.min(1.4, view.rules.startingCash / 1500));
      const reserve =
        this.difficulty === 'beginner'
          ? Math.round(260 * cashScale)
          : this.difficulty === 'weak'
          ? Math.round(210 * cashScale)
          : tightCash
          ? this.getSafeReserve(view, me.index) + 140
          : Math.min(Math.round(260 * cashScale), this.getSafeReserve(view, me.index));
      // Strong (monopoly build rule): keep the cash for the next facilities rather than a deed
      // that neither completes, blocks nor advances a zone; the auction may still yield a bargain
      if (
        this.difficulty === 'strong' &&
        view.rules.buildRule === 'monopoly' &&
        !this.completesZone(view, me.index, stId) &&
        !this.isKeyStation(view, me.index, stId)
      ) {
        const need = this.nextMonopolyBuildCost(view, me.index);
        if (need !== null && me.cash - price < reserve + 2 * need) {
          return { type: 'START_AUCTION' };
        }
      }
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
      const safeReserve = this.getSafeReserve(view, me.index);

      if (this.difficulty === 'weak') {
        // Weak AI only takes over when it directly completes a monopoly with huge cash margin
        if (this.completesZone(view, me.index, stId) && me.cash - cost >= 450) {
          return takeover;
        }
        return { type: 'SKIP_TAKEOVER' };
      }
      const completes = this.completesZone(view, me.index, stId);
      if (this.difficulty === 'medium') {
        // Only to complete a monopoly: a blocking takeover hands the victim twice the station's
        // value, and medium (unlike strong) does not time it to earn that back
        if (completes && me.cash - cost >= safeReserve + 100) {
          return takeover;
        }
        return { type: 'SKIP_TAKEOVER' };
      }
      // Strong AI: a takeover pays the victim twice the station's value, i.e. hands them as much
      // net worth as it costs us, so it only pays off through future rent. Take over to complete
      // a monopoly while there are rounds left to collect. Blocking takeovers (to stop an opponent's
      // zone) were measured to cost strong ~5 win points in Takeover: the victim keeps the money.
      const roundsLeft = view.rules.maxRounds - view.round;
      if (completes && me.cash - cost >= safeReserve && roundsLeft >= 3) {
        return takeover;
      }
      return { type: 'SKIP_TAKEOVER' };
    }

    // 4. Auction Bidding (option-aware cash buffer prevents tight-cash overbidding)
    if (view.phase === 'AUCTION' && view.auction) {
      const ceiling = this.auctionCeiling(view, me.index, view.auction.stationId);
      const bids = legalActions
        .filter((a): a is Extract<PlayerAction, { type: 'BID' }> => a.type === 'BID' && a.amount <= ceiling)
        .sort((a, b) => b.amount - a.amount);
      if (bids.length === 0) return { type: 'FOLD_AUCTION' };
      if (this.difficulty === 'medium' || this.difficulty === 'strong') {
        // Raise in small steps: the station goes for just above the runner-up's ceiling,
        // not up to a +100 jump past it
        const step = bids.filter((b) => b.amount <= (view.auction?.currentBid ?? 0) + 10);
        return step[0] ?? bids[bids.length - 1];
      }
      return bids[0];
    }

    // 4b. Incoming Trade Offer Evaluation
    if (view.phase === 'TRADE_OFFER' && view.pendingTrade) {
      return this.evaluateIncomingTrade(view, me.index, view.pendingTrade)
        ? { type: 'ACCEPT_TRADE' }
        : { type: 'REJECT_TRADE' };
    }

    // 5. Debt Resolution
    if (view.phase === 'DEBT') {
      const mortgages = legalActions.filter(
        (a): a is Extract<PlayerAction, { type: 'MORTGAGE' }> => a.type === 'MORTGAGE'
      );
      if (mortgages.length > 0) {
        if (this.difficulty === 'strong') {
          // Mortgage what earns least first and keep monopolies buildable
          const keep = (id: string) =>
            (this.inMyMonopoly(view, me.index, id) ? 3000 : 0) + this.mortgageKeepScore(view, me.index, id);
          mortgages.sort((a, b) => keep(a.stationId) - keep(b.stationId));
        } else {
          mortgages.sort((a, b) => getMortgageValue(this.map, b.stationId) - getMortgageValue(this.map, a.stationId));
        }
        return mortgages[0];
      }
      const sells = legalActions.filter(
        (a): a is Extract<PlayerAction, { type: 'SELL_FACILITY' }> => a.type === 'SELL_FACILITY'
      );
      if (sells.length > 0 && this.difficulty === 'strong') {
        // Every sale refunds half its cost, so sell where the lost rent per refund is smallest
        const rentLoss = (id: string) => {
          const deed = this.map.stations[id]?.deed;
          const cell = view.cells[id];
          if (!deed || !cell || cell.level <= 0) return 0;
          const drop = (deed.rent[cell.level] ?? 0) - (deed.rent[cell.level - 1] ?? 0);
          return (drop * (1 + cell.stops * 0.1)) / (deed.houseCost || 100);
        };
        sells.sort((a, b) => rentLoss(a.stationId) - rentLoss(b.stationId));
      }
      if (sells.length > 0) return sells[0];
      return { type: 'DECLARE_BANKRUPT' };
    }

    // 6. Suspension escape
    if (view.phase === 'PRE_ROLL' && me.suspended) {
      const useCard = legalActions.find((a) => a.type === 'USE_RELEASE_CARD');
      if (useCard) return useCard;
      const payBail = legalActions.find((a) => a.type === 'PAY_BAIL');
      // Early/mid game: pay bail to keep acquiring; late game: stay suspended to avoid rent
      const lateGameRound = Math.round(view.rules.maxRounds * 0.65);
      if (payBail && view.round < lateGameRound && me.cash > Math.round(300 * (view.rules.startingCash / 1500))) {
        return payBail;
      }
    }

    // 6b. Final-turn net-worth tuning (strong): the ranking values mortgaged land at a flat
    // half price but unmortgaged land at the market price, so on its last turn the strong AI
    // mortgages stations trading below list price and redeems ones trading well above it
    const finalTurn = view.round >= view.rules.maxRounds && view.phase === 'POST_ROLL';
    if (finalTurn && this.difficulty === 'strong') {
      const tune = this.findFinalTurnTuning(view, legalActions);
      if (tune) return tune;
    }

    // 7. Building & Mortgaging (PRE_ROLL or POST_ROLL)
    if (this.difficulty !== 'beginner') {
      const safeReserve = this.getSafeReserve(view, me.index);
      const builds = legalActions.filter(
        (a): a is Extract<PlayerAction, { type: 'BUILD_FACILITY' }> => a.type === 'BUILD_FACILITY'
      );

      // Filter builds by difficulty, buildRule, and cash safety
      const cashScale = Math.max(0.7, Math.min(1.4, view.rules.startingCash / 1500));
      const eligibleBuilds = builds.filter((b) => {
        const cell = view.cells[b.stationId];
        const deed = this.map.stations[b.stationId]?.deed;
        if (!cell || !deed?.houseCost) return false;
        // Differentiate free-build depth cleanly by difficulty tier
        if (view.rules.buildRule === 'free') {
          // Weak stops at level 1 but adds level 2 when it keeps a 1000 cushion: on any station in
          // rich-start games (Hyper), on a single station otherwise (Speed). Without it strong's
          // deeper builds leave weak no better than beginner; on more stations it catches medium
          if (this.difficulty === 'weak' && cell.level >= 1) {
            if (cell.level >= 2 || me.cash - deed.houseCost < 1000) return false;
            if (view.rules.startingCash < 2000 && this.countMyCellsAtLevel(view, me.index, 2) >= 1) return false;
          }
          // Opponents steer around expensive cells under route choice, so stacking a single
          // station to level 4-5 rarely pays back; spread the cash over more stations instead.
          // Medium adds level 3 only with a large cushion left: 1600 in rich-start games, 1000 in a
          // 1500-start game (Speed), where 1600 was almost never reached and left medium no
          // deeper than weak's level-2 station
          if (this.difficulty === 'medium' && cell.level >= 2) {
            const cushion = view.rules.startingCash < 2000 ? 1000 : 1600;
            if (cell.level >= 3 || me.cash - deed.houseCost < cushion) return false;
          }
          if (this.difficulty === 'strong' && cell.level >= 3) return false;
          // In a 1500-start game (Speed) strong's level 3 everywhere took 75% of wins on some maps
          // and squeezed the lower tiers together; it adds level 3 only with 400 left
          if (
            this.difficulty === 'strong' &&
            cell.level === 2 &&
            view.rules.startingCash < 2000 &&
            me.cash - deed.houseCost < 400
          ) {
            return false;
          }
        }
        const minCashAfter =
          this.difficulty === 'strong'
            ? view.rules.buildRule === 'free'
              ? Math.min(safeReserve, Math.round(300 * cashScale))
              : cell.level < 3
              ? Math.min(safeReserve, 60) // rent jumps most up to level 3: get there fast
              : Math.min(safeReserve, 140)
            : this.difficulty === 'medium'
            ? view.rules.buildRule === 'free'
              ? Math.min(safeReserve, Math.round(320 * cashScale))
              : safeReserve
            : view.rules.buildRule === 'free'
            ? 300
            : 320;
        return me.cash - deed.houseCost >= minCashAfter;
      });

      if (eligibleBuilds.length > 0) {
        eligibleBuilds.sort((a, b) => {
          const sa = this.scoreBuildTarget(view, a.stationId);
          const sb = this.scoreBuildTarget(view, b.stationId);
          return sb - sa;
        });
        return eligibleBuilds[0];
      }

      // Strong AI: when the next facility is just out of reach, mortgage the least useful station
      if (this.difficulty === 'strong' && view.rules.buildRule === 'monopoly') {
        const fund = this.findDevelopmentMortgage(view, legalActions, Math.min(safeReserve, 140));
        if (fund) return fund;
      }

      // Medium/strong AI: mortgage non-monopoly stations to fund monopoly development (mortgaging
      // is net-worth neutral; an undeveloped monopoly is what loses games on low-traffic maps)
      if (
        (this.difficulty === 'strong' || this.difficulty === 'medium') &&
        view.rules.buildRule === 'monopoly' &&
        this.hasUnfinishedMonopoly(view, me.index)
      ) {
        const mortgages = legalActions.filter(
          (a): a is Extract<PlayerAction, { type: 'MORTGAGE' }> =>
            a.type === 'MORTGAGE' && !this.inMyMonopoly(view, me.index, a.stationId)
        );
        if (mortgages.length > 0 && me.cash < (this.difficulty === 'strong' ? 260 : 200)) {
          mortgages.sort((a, b) => {
            const pa = this.map.stations[a.stationId].deed?.price ?? 0;
            const pb = this.map.stations[b.stationId].deed?.price ?? 0;
            return pa - pb; // mortgage cheapest non-monopoly first
          });
          return mortgages[0];
        }
      }

      // Redeem: Strong AI avoids mortgage<->redeem cycles while monopoly building is still active
      const redeems = legalActions.filter(
        (a): a is Extract<PlayerAction, { type: 'REDEEM' }> => a.type === 'REDEEM'
      );
      if (redeems.length > 0 && !finalTurn) {
        const strongBuildingActive =
          this.difficulty === 'strong' &&
          view.rules.buildRule === 'monopoly' &&
          this.hasUnfinishedMonopoly(view, me.index);
        const goodRedeem = redeems.find((r) => {
          const cost = getRedeemCost(this.map, r.stationId);
          const inMono = this.inMyMonopoly(view, me.index, r.stationId);
          if (strongBuildingActive) {
            return inMono && me.cash - cost >= 140;
          }
          return me.cash - cost >= safeReserve + 220;
        });
        if (goodRedeem) return goodRedeem;
      }

      // 7b. Proactive Trade Proposal (when enableTrade is ON)
      // Pace proposals deterministically by round to avoid nagging human opponents every turn
      if (
        view.phase === 'PRE_ROLL' &&
        canProposeTrade(view, this.map, me.index) &&
        (view.round + me.index) % 3 === 0
      ) {
        const proposal = this.findStrategicTradeProposal(view, me.index);
        if (proposal) return proposal;
      }
    }

    // 8. Choice Transfer: difficulty-differentiated route selection (hysteresis prevents oscillation)
    if (view.phase === 'PRE_ROLL' && !me.suspended && me.stationId) {
      const routeActs = legalActions.filter(
        (a): a is Extract<PlayerAction, { type: 'SET_ROUTE' }> => a.type === 'SET_ROUTE'
      );
      if (routeActs.length > 0 && this.difficulty !== 'beginner') {
        const graph = new MapGraph(this.map, view.rules.loopDirection);
        const curScore = this.scoreRoute(view, graph, me.index, me.stationId, me.lineId, me.dir);
        // Weak AI only switches when current path has severe rent danger
        if (this.difficulty !== 'weak' || curScore < -80) {
          let bestAct: Extract<PlayerAction, { type: 'SET_ROUTE' }> | null = null;
          let bestScore = curScore + (this.difficulty === 'weak' ? 30 : 2);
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
    }

    const roll = legalActions.find((a) => a.type === 'ROLL');
    if (roll) return roll;

    const endTurn = legalActions.find((a) => a.type === 'END_TURN');
    if (endTurn) return endTurn;

    return legalActions[0];
  }

  /**
   * Strong, monopoly build rule: when the next facility on a developable monopoly is out of reach,
   * the mortgage (net-worth neutral) of the station whose lost rent hurts least, provided the
   * mortgageable stations together can fund that facility
   */
  private findDevelopmentMortgage(
    view: PlayerView,
    legalActions: PlayerAction[],
    keepAfterBuild: number
  ): PlayerAction | null {
    const me = view.players[view.deciderIndex];
    if (view.rules.maxBuildsPerTurn > 0 && view.buildsUsedThisTurn >= view.rules.maxBuildsPerTurn) return null;
    const need = this.nextMonopolyBuildCost(view, me.index);
    if (need === null || me.cash - need >= keepAfterBuild) return null;
    const candidates = legalActions.filter(
      (a): a is Extract<PlayerAction, { type: 'MORTGAGE' }> =>
        a.type === 'MORTGAGE' && !this.inMyMonopoly(view, me.index, a.stationId)
    );
    const total = candidates.reduce((sum, a) => sum + getMortgageValue(this.map, a.stationId), 0);
    if (me.cash + total - need < keepAfterBuild) return null;
    candidates.sort(
      (a, b) => this.mortgageKeepScore(view, me.index, a.stationId) - this.mortgageKeepScore(view, me.index, b.stationId)
    );
    return candidates[0] ?? null;
  }

  /** Lowest level among my unmortgaged monopolies that can still be developed (null if none) */
  private monopolyMinLevel(view: PlayerView, playerIndex: number): number | null {
    let lowest: number | null = null;
    for (const zone of this.map.zones) {
      if (!zone.stations.every((id) => view.cells[id]?.ownerIndex === playerIndex)) continue;
      if (zone.stations.some((id) => view.cells[id]?.mortgaged)) continue;
      const minLevel = Math.min(...zone.stations.map((id) => view.cells[id].level));
      if (minLevel >= 5) continue;
      if (lowest === null || minLevel < lowest) lowest = minLevel;
    }
    return lowest;
  }

  /** Cheapest facility that the even-build rule allows next on my monopolies (null if none) */
  private nextMonopolyBuildCost(view: PlayerView, playerIndex: number): number | null {
    let cheapest: number | null = null;
    for (const zone of this.map.zones) {
      if (!zone.stations.every((id) => view.cells[id]?.ownerIndex === playerIndex)) continue;
      if (zone.stations.some((id) => view.cells[id]?.mortgaged)) continue;
      const minLevel = Math.min(...zone.stations.map((id) => view.cells[id].level));
      if (minLevel >= 5) continue;
      if (minLevel === 4 ? view.complexStock <= 0 : view.facilityStock <= 0) continue;
      for (const id of zone.stations) {
        if (view.cells[id].level !== minLevel) continue;
        const cost = this.map.stations[id]?.deed?.houseCost ?? 0;
        if (cost > 0 && (cheapest === null || cost < cheapest)) cheapest = cost;
      }
    }
    return cheapest;
  }

  /** Higher = more worth keeping unmortgaged: hubs/landmarks, then streets with monopoly prospects */
  private mortgageKeepScore(view: PlayerView, playerIndex: number, stationId: string): number {
    const deed = this.map.stations[stationId]?.deed;
    if (!deed) return 0;
    if (deed.kind !== 'street') return 1000 + deed.price;
    const zone = this.map.zones.find((z) => z.id === deed.groupId);
    const contested = zone?.stations.some((id) => {
      const owner = view.cells[id]?.ownerIndex;
      return owner !== null && owner !== undefined && owner !== playerIndex;
    });
    return (contested ? 0 : 500) + (deed.rent[0] ?? 0) * 4;
  }

  /** Number of my stations developed to at least `level` */
  private countMyCellsAtLevel(view: PlayerView, playerIndex: number, level: number): number {
    let n = 0;
    for (const cell of Object.values(view.cells)) {
      if (cell.ownerIndex === playerIndex && cell.level >= level) n += 1;
    }
    return n;
  }

  /** Cash raisable by mortgaging undeveloped stations outside my monopolies */
  private mortgageLiquidity(view: PlayerView, playerIndex: number): number {
    let total = 0;
    for (const cell of Object.values(view.cells)) {
      if (cell.ownerIndex !== playerIndex || cell.mortgaged || cell.level > 0) continue;
      if (this.inMyMonopoly(view, playerIndex, cell.stationId)) continue;
      total += getMortgageValue(this.map, cell.stationId);
    }
    return total;
  }

  /**
   * A deed that matters for zones: it blocks an opponent who owns the rest of its zone, or
   * advances a zone I have started and no opponent has entered
   */
  private isKeyStation(view: PlayerView, playerIndex: number, stationId: string): boolean {
    const deed = this.map.stations[stationId]?.deed;
    const zone = deed?.groupId ? this.map.zones.find((z) => z.id === deed.groupId) : undefined;
    if (!zone) return false;
    const owners = zone.stations.filter((id) => id !== stationId).map((id) => view.cells[id]?.ownerIndex ?? null);
    const first = owners[0];
    const blocks = first !== null && first !== playerIndex && owners.every((o) => o === first);
    const advances = owners.includes(playerIndex) && owners.every((o) => o === null || o === playerIndex);
    return blocks || advances;
  }

  /** The mortgage/redeem with the largest immediate net-worth gain, if any */
  private findFinalTurnTuning(view: PlayerView, legalActions: PlayerAction[]): PlayerAction | null {
    let best: PlayerAction | null = null;
    let bestGain = 0;
    for (const a of legalActions) {
      if (a.type !== 'MORTGAGE' && a.type !== 'REDEEM') continue;
      const mv = getMortgageValue(this.map, a.stationId);
      const landValue = this.estimatePrice(view, a.stationId);
      // Mortgaging trades market-priced land for mv cash + mv mortgaged land; redeeming reverses it
      const gain =
        a.type === 'MORTGAGE'
          ? 2 * mv - landValue
          : landValue - mv - getRedeemCost(this.map, a.stationId);
      if (gain > bestGain) {
        bestGain = gain;
        best = a;
      }
    }
    return best;
  }

  /** Highest bid this AI is willing to make for `stationId` (option-aware cash buffer) */
  private auctionCeiling(view: PlayerView, playerIndex: number, stId: string): number {
    const me = view.players[playerIndex];
    const basePrice = this.estimatePrice(view, stId);
    const completes = this.completesZone(view, playerIndex, stId);
    const tightCash = view.rules.startingCash <= 1100;
    // Strong (monopoly build rule): while a monopoly is still developable, bid only bargain
    // prices for deeds that neither complete, block nor advance a zone
    const bargainOnly =
      this.difficulty === 'strong' &&
      view.rules.buildRule === 'monopoly' &&
      !completes &&
      this.monopolyMinLevel(view, playerIndex) !== null &&
      !this.isKeyStation(view, playerIndex, stId);
    const mult =
      bargainOnly
        ? 0.75
        : this.difficulty === 'beginner'
        ? 0.5
        : this.difficulty === 'weak'
        ? tightCash || view.rules.buildRule === 'monopoly'
          ? 0.8
          : 0.9
        : completes
        ? 1.35
        : tightCash
        ? 0.92
        : 1.05;
    const cashScale = Math.max(0.65, Math.min(1.4, view.rules.startingCash / 1500));
    const minKeep =
      this.difficulty === 'beginner'
        ? 50
        : this.difficulty === 'weak'
        ? Math.round(110 * cashScale)
        : completes
        ? 80
        : Math.round(170 * cashScale);
    // Medium/strong count the won station's mortgage value as liquidity: a station bought
    // below price is net-worth positive and can be mortgaged back at no net-worth cost
    const liquidity =
      this.difficulty === 'strong' ? 1 : this.difficulty === 'medium' ? 0.5 : 0;
    const cashRoom = me.cash - minKeep + Math.round(liquidity * getMortgageValue(this.map, stId));
    return Math.min(me.cash, cashRoom, Math.round(basePrice * mult));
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
    const lineCount = this.map.lines.filter((l) => l.stations.includes(stationId)).length;
    const hubBonus = lineCount >= 3 ? 0.12 : 0;
    if (this.completesZone(view, playerIndex, stationId)) return 3.0 + hubBonus;
    if (deed.kind === 'hub') return 1.5 + hubBonus;
    if (deed.kind === 'street' && deed.groupId) {
      const zone = this.map.zones.find((z) => z.id === deed.groupId)!;
      const ownedByMe = zone.stations.filter((id) => view.cells[id]?.ownerIndex === playerIndex).length;
      const ownedByOthers = zone.stations.filter(
        (id) => view.cells[id]?.ownerIndex !== null && view.cells[id]?.ownerIndex !== playerIndex
      ).length;
      if (ownedByOthers === 0 && ownedByMe > 0) return 1.8 + hubBonus;
      if (ownedByOthers === zone.stations.length - 1) return 1.6 + hubBonus; // block opponent monopoly
    }
    return 1.0 + hubBonus;
  }

  private getSafeReserve(view: PlayerView, playerIndex: number): number {
    let maxOppRent = 0;
    for (const cell of Object.values(view.cells)) {
      if (cell.ownerIndex === null || cell.ownerIndex === playerIndex || cell.mortgaged) continue;
      const r = getCurrentRent(view as never, this.map, cell.stationId, 7);
      if (r > maxOppRent) maxOppRent = r;
    }
    const cashScale = Math.max(0.7, Math.min(1.3, view.rules.startingCash / 1500));
    const settleScale = view.rules.settlementInterval <= 3 ? 0.85 : 1.0;
    const tightFloorBonus = view.rules.startingCash <= 1100 ? 60 : 0;

    if (this.difficulty === 'strong') {
      const factor = view.rules.buildRule === 'free' ? 0.3 : 0.3;
      const base = Math.round(maxOppRent * factor * settleScale);
      return Math.max(Math.round(140 * cashScale) + tightFloorBonus, Math.min(Math.round(380 * cashScale), base));
    }
    if (this.difficulty === 'medium') {
      const factor = view.rules.buildRule === 'free' ? 0.38 : 0.28;
      const base = Math.round(maxOppRent * factor * settleScale);
      return Math.max(Math.round(180 * cashScale) + tightFloorBonus, Math.min(Math.round(440 * cashScale), base));
    }
    return Math.round(220 * cashScale);
  }

  private hasUnfinishedMonopoly(view: PlayerView, playerIndex: number): boolean {
    if (view.facilityStock <= 0 && view.complexStock <= 0) return false;
    for (const zone of this.map.zones) {
      if (!zone.stations.every((id) => view.cells[id]?.ownerIndex === playerIndex)) continue;
      if (zone.stations.some((id) => view.cells[id]?.mortgaged)) continue;
      if (zone.stations.some((id) => (view.cells[id]?.level ?? 0) < 5)) return true;
    }
    return false;
  }

  private scoreBuildTarget(view: PlayerView, stationId: string): number {
    const deed = this.map.stations[stationId]?.deed;
    const cell = view.cells[stationId];
    if (!deed || !cell) return 0;
    const nextRent = deed.rent[Math.min(cell.level + 1, deed.rent.length - 1)] ?? 0;
    const curRent = deed.rent[cell.level] ?? 0;
    const deltaRent = nextRent - curRent;
    const cost = deed.houseCost || 100;
    // Strong AI concentrates upgrades on high-ROI & high-traffic stations (especially valuable under build limits)
    if (this.difficulty === 'strong') {
      const focusBonus = view.rules.buildRule === 'free' && cell.level >= 1 ? 1 + cell.level * 0.18 : 1;
      return (deltaRent / cost) * (1 + cell.stops * 0.1) * focusBonus;
    }
    if (this.difficulty === 'medium') {
      return (deltaRent / cost) * (1 + cell.stops * 0.04);
    }
    return deed.price;
  }

  private scoreRoute(
    view: PlayerView,
    graph: MapGraph,
    playerIndex: number,
    fromId: string,
    lineId: string,
    dir: 1 | -1
  ): number {
    // Exact 2d6 probability weights for sums 2..12
    const weights: [number, number][] = [
      [2, 1], [3, 2], [4, 3], [5, 4], [6, 5], [7, 6],
      [8, 5], [9, 4], [10, 3], [11, 2], [12, 1],
    ];
    let total = 0;
    for (const [s, wProb] of weights) {
      const w = graph.walk(fromId, lineId, dir, s);
      const cell = view.cells[w.stopStationId];
      if (!cell) continue;
      let ev = 0;
      if (cell.ownerIndex === null) {
        const mult = this.difficulty === 'strong' ? 50 : this.difficulty === 'medium' ? 35 : 15;
        ev = mult * this.scoreStationValue(view, playerIndex, w.stopStationId);
      } else if (cell.ownerIndex === playerIndex) {
        ev = 8;
      } else if (!cell.mortgaged) {
        const rent = getCurrentRent(view as never, this.map, w.stopStationId, s);
        ev = -rent * (this.difficulty === 'strong' ? 1.15 : 0.85);
      }
      total += (ev * wProb) / 36;
    }
    return total;
  }

  private stationTradeBaseValue(view: PlayerView, stationId: string): number {
    const cell = view.cells[stationId];
    if (!cell) return 0;
    return cell.mortgaged ? getMortgageValue(this.map, stationId) : this.estimatePrice(view, stationId);
  }

  private evaluateIncomingTrade(view: PlayerView, myIndex: number, offer: TradeOffer): boolean {
    const me = view.players[myIndex];
    const oppIndex = offer.proposerIndex;

    const gainStationsVal = offer.offerStations.reduce(
      (sum, id) => sum + this.stationTradeBaseValue(view, id),
      0
    );
    const giveStationsVal = offer.requestStations.reduce(
      (sum, id) => sum + this.stationTradeBaseValue(view, id),
      0
    );

    const rawDelta = gainStationsVal + offer.offerCash - (giveStationsVal + offer.requestCash);

    // Beginner accepts simple fair-ish trades without monopoly foresight
    if (this.difficulty === 'beginner') {
      return rawDelta >= -40;
    }

    // Simulate post-trade ownership to evaluate monopoly impact
    const offerSet = new Set(offer.offerStations);
    const reqSet = new Set(offer.requestStations);
    const ownerAfter = (id: string): number | null => {
      if (offerSet.has(id)) return myIndex;
      if (reqSet.has(id)) return oppIndex;
      return view.cells[id]?.ownerIndex ?? null;
    };

    let myNewMonopolies = 0;
    let myLostMonopolies = 0;
    let myNearMonopoliesDelta = 0;
    let oppNewMonopolies = 0;

    for (const zone of this.map.zones) {
      const beforeMy = zone.stations.filter((id) => view.cells[id]?.ownerIndex === myIndex).length;
      const afterMy = zone.stations.filter((id) => ownerAfter(id) === myIndex).length;
      const beforeOpp = zone.stations.filter((id) => view.cells[id]?.ownerIndex === oppIndex).length;
      const afterOpp = zone.stations.filter((id) => ownerAfter(id) === oppIndex).length;
      const n = zone.stations.length;

      if (beforeMy < n && afterMy === n) myNewMonopolies += 1;
      if (beforeMy === n && afterMy < n) myLostMonopolies += 1;
      if (beforeOpp < n && afterOpp === n) oppNewMonopolies += 1;
      if (afterMy === n - 1 && beforeMy < n - 1) myNearMonopoliesDelta += 1;
      if (beforeMy === n - 1 && afterMy < n - 1) myNearMonopoliesDelta -= 1;
    }

    // Cash safety check: avoid draining reserve unless completing a monopoly
    const safeReserve = this.getSafeReserve(view, myIndex);
    if (
      offer.requestCash > 0 &&
      me.cash - offer.requestCash + offer.offerCash < Math.round(safeReserve * 0.6) &&
      myNewMonopolies === 0
    ) {
      return false;
    }

    const myMonoBonus = this.difficulty === 'strong' ? 360 : this.difficulty === 'medium' ? 280 : 180;
    const oppMonoPenaltyBase = this.difficulty === 'strong' ? 400 : this.difficulty === 'medium' ? 260 : 120;
    // Allow mutual win-win monopoly swaps by softening opponent penalty when I also complete one
    const oppMonoPenalty = myNewMonopolies > 0 ? Math.round(oppMonoPenaltyBase * 0.55) : oppMonoPenaltyBase;
    const nearBonus = this.difficulty === 'weak' ? 20 : 70;

    const strategicDelta =
      rawDelta +
      myNewMonopolies * myMonoBonus -
      myLostMonopolies * 450 -
      oppNewMonopolies * oppMonoPenalty +
      myNearMonopoliesDelta * nearBonus;

    const threshold = this.difficulty === 'strong' ? 45 : this.difficulty === 'medium' ? 25 : 10;
    return strategicDelta >= threshold;
  }

  private findStrategicTradeProposal(
    view: PlayerView,
    myIndex: number
  ): Extract<PlayerAction, { type: 'PROPOSE_TRADE' }> | null {
    const me = view.players[myIndex];
    const targets = getTradeTargets(view, this.map, myIndex);
    if (targets.length === 0) return null;

    const safeReserve = this.getSafeReserve(view, myIndex);
    const myTradeable = getTradeableStations(view, this.map, myIndex).filter(
      (id) => !this.inMyMonopoly(view, myIndex, id)
    );

    // Find zones where I am 1 station away from monopoly
    for (const zone of this.map.zones) {
      const ownedByMe = zone.stations.filter((id) => view.cells[id]?.ownerIndex === myIndex);
      if (ownedByMe.length !== zone.stations.length - 1) continue;

      const missingId = zone.stations.find((id) => view.cells[id]?.ownerIndex !== myIndex);
      if (!missingId) continue;
      const targetIndex = view.cells[missingId]?.ownerIndex;
      if (targetIndex === null || targetIndex === undefined || !targets.includes(targetIndex)) continue;
      if (!canTradeStation(view, this.map, targetIndex, missingId)) continue;

      const target = view.players[targetIndex];
      const missingVal = this.stationTradeBaseValue(view, missingId);

      // Strategy 1 (medium/strong): 1:1 station swap with a station the opponent wants + cash equalizer
      if (this.difficulty === 'medium' || this.difficulty === 'strong') {
        const swapCandidate = myTradeable.find((myId) => {
          const deed = this.map.stations[myId]?.deed;
          if (!deed?.groupId || deed.groupId === zone.id) return false;
          const z = this.map.zones.find((zz) => zz.id === deed.groupId);
          if (!z) return false;
          // Don't give away a station from another zone where I already hold 2+
          const myCount = z.stations.filter((id) => view.cells[id]?.ownerIndex === myIndex).length;
          if (myCount >= 2) return false;
          const oppCount = z.stations.filter((id) => view.cells[id]?.ownerIndex === targetIndex).length;
          return oppCount >= 1;
        });

        if (swapCandidate) {
          const giveVal = this.stationTradeBaseValue(view, swapCandidate);
          const diff = missingVal - giveVal;
          const offerCash = diff > 0 ? Math.min(Math.max(0, me.cash - safeReserve), Math.round(diff + 40)) : 0;
          const requestCash = diff < -50 ? Math.min(target.cash, Math.round(-diff * 0.7)) : 0;
          const proposal = {
            type: 'PROPOSE_TRADE' as const,
            targetIndex,
            offerStations: [swapCandidate],
            offerCash,
            requestStations: [missingId],
            requestCash,
          };
          if (isValidTradeProposal(view, this.map, myIndex, proposal)) {
            return proposal;
          }
        }
      }

      // Strategy 2: Cash buyout when I have comfortable cash margin
      const mult = this.difficulty === 'strong' ? 1.5 : this.difficulty === 'medium' ? 1.4 : 1.25;
      const offerCash = Math.round(missingVal * mult);
      if (me.cash - offerCash >= safeReserve) {
        const proposal = {
          type: 'PROPOSE_TRADE' as const,
          targetIndex,
          offerStations: [],
          offerCash,
          requestStations: [missingId],
          requestCash: 0,
        };
        if (isValidTradeProposal(view, this.map, myIndex, proposal)) {
          return proposal;
        }
      }
    }

    return null;
  }
}
