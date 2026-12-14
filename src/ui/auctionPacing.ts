import type { AuctionBidRecord, AuctionState } from '../core/types';

/**
 * Auction pacing for spectators (ISS-106).
 *
 * Medium and strong AIs raise in small steps, so an auction between local AIs alone runs to a
 * dozen or more bids. Once no human, LLM or remote seat is still in the bidding nobody has a
 * decision left in it, so the UI plays those bids instantly and shows one summary at the hammer.
 * The engine, the AI decisions and the replay are unchanged: only presentation is skipped.
 */

/** True when every bidder still in `auction` is a local AI seat */
export function isAiOnlyAuction(
  auction: Pick<AuctionState, 'activeBidders'> | null | undefined,
  aiSeats: ReadonlySet<number>
): boolean {
  if (!auction || auction.activeBidders.length === 0) return false;
  return auction.activeBidders.every((idx) => aiSeats.has(idx));
}

/** True when an `AUCTION_BID` by `bidderIndex` can be played without showing it */
export function shouldCollapseAuctionBid(
  bidderIndex: number,
  auctionAfterBid: Pick<AuctionState, 'activeBidders'> | null | undefined,
  aiSeats: ReadonlySet<number>
): boolean {
  return aiSeats.has(bidderIndex) && isAiOnlyAuction(auctionAfterBid, aiSeats);
}

export interface AuctionSummary {
  bids: number;
  bidders: number;
}

/** Number of bids and of distinct bidders in a finished auction's history */
export function summarizeAuction(history: readonly AuctionBidRecord[]): AuctionSummary {
  const bidders = new Set<number>();
  let bids = 0;
  for (const rec of history) {
    if (rec.type !== 'bid') continue;
    bids += 1;
    bidders.add(rec.playerIndex);
  }
  return { bids, bidders: bidders.size };
}
