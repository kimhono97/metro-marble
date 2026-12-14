import { describe, expect, it } from 'vitest';
import {
  GameSession,
  createPlayerView,
  getLegalActions,
  type DomainEvent,
  type GameState,
} from '../src/core';
import { LocalAiAdapter } from '../src/ai/localAi';
import { SEOUL_MAP } from '../src/maps/seoul/seoulMap';
import { isAiOnlyAuction, shouldCollapseAuctionBid, summarizeAuction } from '../src/ui/auctionPacing';

describe('auction pacing (ISS-106)', () => {
  const ai = new Set([1, 2, 3]);

  it('treats an auction as AI-only only when every remaining bidder is a local AI', () => {
    expect(isAiOnlyAuction({ activeBidders: [1, 3] }, ai)).toBe(true);
    expect(isAiOnlyAuction({ activeBidders: [0, 1, 3] }, ai)).toBe(false);
    expect(isAiOnlyAuction({ activeBidders: [] }, ai)).toBe(false);
    expect(isAiOnlyAuction(null, ai)).toBe(false);
  });

  it('collapses an AI bid only once no other seat is left in the bidding', () => {
    expect(shouldCollapseAuctionBid(2, { activeBidders: [1, 2] }, ai)).toBe(true);
    expect(shouldCollapseAuctionBid(2, { activeBidders: [0, 1, 2] }, ai)).toBe(false);
    // A bid that ends the auction is shown (the state no longer has an auction)
    expect(shouldCollapseAuctionBid(2, null, ai)).toBe(false);
    // A human's own bid is never hidden
    expect(shouldCollapseAuctionBid(0, { activeBidders: [0] }, new Set([0]))).toBe(true);
    expect(shouldCollapseAuctionBid(0, { activeBidders: [0, 1] }, ai)).toBe(false);
  });

  it('counts bids and distinct bidders, ignoring folds', () => {
    expect(
      summarizeAuction([
        { playerIndex: 1, type: 'bid', amount: 10 },
        { playerIndex: 2, type: 'bid', amount: 20 },
        { playerIndex: 0, type: 'fold' },
        { playerIndex: 1, type: 'bid', amount: 30 },
        { playerIndex: 2, type: 'fold' },
      ])
    ).toEqual({ bids: 3, bidders: 2 });
  });

  it('skips the AI think delay only when the hook says so, without changing the decision', async () => {
    const slow = new LocalAiAdapter({ id: 'a', name: 'A', difficulty: 'strong', map: SEOUL_MAP, thinkDelayMs: 60_000 });
    const fast = new LocalAiAdapter({
      id: 'a',
      name: 'A',
      difficulty: 'strong',
      map: SEOUL_MAP,
      thinkDelayMs: 60_000,
      skipThinkDelay: () => true,
    });
    const session = new GameSession({
      map: SEOUL_MAP,
      players: [0, 1].map((i) => ({ id: `p${i}`, name: `P${i}`, color: '#fff' })),
      ports: [0, 1].map((i) => new LocalAiAdapter({ id: `p${i}`, name: `P${i}`, difficulty: 'medium', map: SEOUL_MAP })),
      seed: 7,
    });
    const pv = createPlayerView(session.getState(), 0);
    const legal = getLegalActions(session.getState(), SEOUL_MAP);
    const answer = await Promise.race([
      fast.requestAction(pv, legal),
      new Promise<'timeout'>((r) => setTimeout(() => r('timeout'), 200)),
    ]);
    expect(answer).toEqual(slow.chooseAction(pv, legal));
  });

  it('hides every raise but the last of an all-AI auction and the summary matches them', async () => {
    const players = [0, 1, 2, 3].map((i) => ({ id: `p${i}`, name: `P${i}`, color: '#fff' }));
    const aiSeats = new Set([0, 1, 2, 3]);
    let collapsed = 0;
    let longest = 0;
    const checked: string[] = [];
    const onEvents = (events: DomainEvent[], state: GameState) => {
      for (const ev of events) {
        if (ev.type === 'AUCTION_STARTED') collapsed = 0;
        if (ev.type === 'AUCTION_BID' && shouldCollapseAuctionBid(ev.playerIndex, state.auction, aiSeats)) {
          collapsed += 1;
        }
        if (ev.type === 'AUCTION_ENDED' && state.lastAuctionResult) {
          const { bids } = summarizeAuction(state.lastAuctionResult.history);
          // Only a bid that itself closes the auction stays visible
          expect(bids - collapsed).toBeLessThanOrEqual(1);
          longest = Math.max(longest, bids);
          checked.push(ev.stationId);
        }
      }
    };
    for (const seed of [3, 11, 29]) {
      const session = new GameSession({
        map: SEOUL_MAP,
        players,
        ports: players.map(
          (p, i) =>
            new LocalAiAdapter({
              id: p.id,
              name: p.name,
              difficulty: i % 2 === 0 ? 'strong' : 'medium',
              map: SEOUL_MAP,
            })
        ),
        seed,
        rules: { maxRounds: 25 },
        presentation: { onEvents },
      });
      await session.runToEnd();
    }
    expect(checked.length).toBeGreaterThan(0);
    expect(longest).toBeGreaterThanOrEqual(5);
  });
});
