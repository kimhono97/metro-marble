import { describe, expect, it } from 'vitest';
import {
  applyAction,
  canBuildOn,
  canMortgage,
  createGame,
  createPlayerView,
  getActiveDeciderIndex,
  getLegalActions,
  replayActions,
} from '../src/core';
import {
  TUTORIAL_CHECKPOINT_INDICES,
  TUTORIAL_DEF_AUCTION_LOG,
  TUTORIAL_DEF_AUCTION_SEED,
  TUTORIAL_MAIN_LOG,
  TUTORIAL_MAP_ID,
  TUTORIAL_RULES,
  TUTORIAL_SEED,
  TUTORIAL_TARGETS,
} from '../src/core/tutorial';
import { LocalAiAdapter } from '../src/ai/localAi';
import { getCityMapById } from '../src/maps';
import { TUTORIAL_ALL_MESSAGES, TUTORIAL_KO } from '../src/ui/tutorial/tutorialMessages';

const PLAYERS = [
  { id: 'p0', name: 'Player', color: '#ef4444' },
  { id: 'p1', name: 'AI 1', color: '#f59e0b' },
  { id: 'p2', name: 'AI 2', color: '#22c55e' },
  { id: 'p3', name: 'AI 3', color: '#a855f7' },
];

describe('P-005 Spotlight Tutorial scenarios (Singapore 4P Classic)', () => {
  const map = getCityMapById(TUTORIAL_MAP_ID);

  it('replays opening (HQ -> Turn 1 roll/buy -> Turn 2 transfer) cleanly', () => {
    let { state } = createGame(map, PLAYERS, TUTORIAL_SEED, TUTORIAL_RULES);
    const ais = PLAYERS.map(
      (p) => new LocalAiAdapter({ id: p.id, name: p.name, difficulty: 'beginner', map })
    );

    expect(state.activePlayerIndex).toBe(0);
    while (state.phase === 'CHOOSE_HQ') {
      const decider = getActiveDeciderIndex(state);
      const legal = getLegalActions(state, map);
      const action =
        decider === 0
          ? { type: 'CHOOSE_HQ' as const, stationId: TUTORIAL_TARGETS.hqStationId }
          : ais[decider].chooseAction(createPlayerView(state, decider), legal);
      state = applyAction(state, action, map).state;
    }
    expect(state.players[0].hqStationId).toBe(TUTORIAL_TARGETS.hqStationId);

    const roll1 = applyAction(state, { type: 'ROLL' }, map);
    state = roll1.state;
    const moved1 = roll1.events.find((e) => e.type === 'TRAIN_MOVED');
    expect(moved1?.type).toBe('TRAIN_MOVED');
    if (moved1?.type === 'TRAIN_MOVED') {
      expect(moved1.toStationId).toBe(TUTORIAL_TARGETS.turn1BuyStationId);
      expect(moved1.nextLineId).toBe(TUTORIAL_TARGETS.turn2TransferLineId);
    }

    state = applyAction(state, { type: 'BUY_STATION' }, map).state;
    expect(state.cells[TUTORIAL_TARGETS.turn1BuyStationId].ownerIndex).toBe(0);
    state = applyAction(state, { type: 'END_TURN' }, map).state;

    let guard = 0;
    while (!(state.activePlayerIndex === 0 && state.phase === 'PRE_ROLL') && guard++ < 50) {
      const d = getActiveDeciderIndex(state);
      const legal = getLegalActions(state, map);
      state = applyAction(state, ais[d].chooseAction(createPlayerView(state, d), legal), map).state;
    }
    expect(state.players[0].lineId).toBe(TUTORIAL_TARGETS.turn2TransferLineId);
  });

  it('replays Round 5 checkpoint (Settlement + blocked/completable Public Offering -> Build1 -> Mortgage -> Build2)', () => {
    const { state: init } = createGame(map, PLAYERS, TUTORIAL_SEED, TUTORIAL_RULES);
    let state = replayActions(
      init,
      TUTORIAL_MAIN_LOG.slice(0, TUTORIAL_CHECKPOINT_INDICES.round5Settlement),
      map
    );

    const trigger = applyAction(state, { type: 'END_TURN' }, map);
    state = trigger.state;
    expect(trigger.events.map((e) => e.type)).toContain('SETTLEMENT_PAID');
    expect(trigger.events.map((e) => e.type)).toContain('CARD_DRAWN');
    expect(state.activePlayerIndex).toBe(0);
    expect(state.phase).toBe('PUBLIC_OFFERING');

    // Blocked zone: buona_vista's zone has a rival owner
    const blockedZone = map.zones.find((z) => z.stations.includes(TUTORIAL_TARGETS.blockedZoneStationId))!;
    expect(blockedZone.stations.some((id) => {
      const o = state.cells[id]?.ownerIndex;
      return o !== null && o !== 0;
    })).toBe(true);

    // Completable zone: keppel + labrador_park owned by P0, kent_ridge unowned
    state = applyAction(
      state,
      { type: 'PUBLIC_OFFERING_BUY', stationId: TUTORIAL_TARGETS.publicOfferingStationId },
      map
    ).state;
    expect(state.phase).toBe('PRE_ROLL');
    expect(canBuildOn(state, map, 0, TUTORIAL_TARGETS.build1StationId)).toBe(true);

    // Build #1 on Keppel
    state = applyAction(state, { type: 'BUILD_FACILITY', stationId: TUTORIAL_TARGETS.build1StationId }, map).state;
    expect(state.cells[TUTORIAL_TARGETS.build1StationId].level).toBe(1);

    // Mortgage Buona Vista -> Build #2 on Labrador Park
    expect(canMortgage(state, map, 0, TUTORIAL_TARGETS.mortgageStationId)).toBe(true);
    state = applyAction(state, { type: 'MORTGAGE', stationId: TUTORIAL_TARGETS.mortgageStationId }, map).state;
    expect(state.cells[TUTORIAL_TARGETS.mortgageStationId].mortgaged).toBe(true);
    expect(canBuildOn(state, map, 0, TUTORIAL_TARGETS.build2StationId)).toBe(true);

    state = applyAction(state, { type: 'BUILD_FACILITY', stationId: TUTORIAL_TARGETS.build2StationId }, map).state;
    expect(state.cells[TUTORIAL_TARGETS.build2StationId].level).toBe(1);
    expect(state.buildsUsedThisTurn).toBe(2);
  });

  it('replays Round 7 forced auction (pre-roll -> land on Orchard with insufficient cash -> START_AUCTION only)', () => {
    const { state: init } = createGame(map, PLAYERS, TUTORIAL_SEED, TUTORIAL_RULES);
    let state = replayActions(
      init,
      TUTORIAL_MAIN_LOG.slice(0, TUTORIAL_CHECKPOINT_INDICES.round7ForcedAuction),
      map
    );
    expect(state.activePlayerIndex).toBe(0);
    expect(state.phase).toBe('PRE_ROLL');
    state = applyAction(state, { type: 'ROLL' }, map).state;
    expect(state.phase).toBe('BUY_OR_AUCTION');
    expect(state.pendingBuyStationId).toBe(TUTORIAL_TARGETS.forcedAuctionStationId);
    const legal = getLegalActions(state, map);
    expect(legal.map((a) => a.type)).toEqual(['START_AUCTION']);
  });

  it('replays Round 9 rent payment on rival Holland Village', () => {
    const { state: init } = createGame(map, PLAYERS, TUTORIAL_SEED, TUTORIAL_RULES);
    const state = replayActions(
      init,
      TUTORIAL_MAIN_LOG.slice(0, TUTORIAL_CHECKPOINT_INDICES.round9Rent),
      map
    );
    expect(state.activePlayerIndex).toBe(0);
    expect(state.phase).toBe('PRE_ROLL');
    const roll = applyAction(state, { type: 'ROLL' }, map);
    const rent = roll.events.find((e) => e.type === 'RENT_PAID');
    expect(rent?.type).toBe('RENT_PAID');
    if (rent?.type === 'RENT_PAID') {
      expect(rent.payerIndex).toBe(0);
      expect(rent.stationId).toBe(TUTORIAL_TARGETS.rentStationId);
    }
  });

  it('replays Defensive Auction (seed 1 Novena: over-market bid blocks rival monopoly in 1 click)', () => {
    const { state: init } = createGame(map, PLAYERS, TUTORIAL_DEF_AUCTION_SEED, TUTORIAL_RULES);
    let state = replayActions(init, [...TUTORIAL_DEF_AUCTION_LOG], map);
    expect(state.phase).toBe('AUCTION');
    expect(state.auction?.stationId).toBe(TUTORIAL_TARGETS.defAuctionStationId);
    expect(getActiveDeciderIndex(state)).toBe(0);

    // P0 bids 216 (> market price 209); P2 (cash 215) is forced to fold -> P0 wins Novena
    state = applyAction(state, { type: 'BID', amount: 216 }, map).state;
    const ais = PLAYERS.map(
      (p) => new LocalAiAdapter({ id: p.id, name: p.name, difficulty: 'beginner', map })
    );
    const d = getActiveDeciderIndex(state);
    const legal = getLegalActions(state, map);
    state = applyAction(state, ais[d].chooseAction(createPlayerView(state, d), legal), map).state;
    expect(state.phase).not.toBe('AUCTION');
    expect(state.cells[TUTORIAL_TARGETS.defAuctionStationId].ownerIndex).toBe(0);
  });

  it('replays Round 19 climax (rival P3 lands on P0 monopoly -> bankruptcy & 8-station transfer)', () => {
    const { state: init } = createGame(map, PLAYERS, TUTORIAL_SEED, TUTORIAL_RULES);
    let state = replayActions(
      init,
      TUTORIAL_MAIN_LOG.slice(0, TUTORIAL_CHECKPOINT_INDICES.round19Bankruptcy),
      map
    );
    const ais = PLAYERS.map(
      (p) => new LocalAiAdapter({ id: p.id, name: p.name, difficulty: 'beginner', map })
    );
    const p0OwnedBefore = Object.values(state.cells).filter((c) => c.ownerIndex === 0).length;
    let sawBankrupt = false;
    let guard = 0;
    while (state.activePlayerIndex !== 0 && guard++ < 15) {
      const d = getActiveDeciderIndex(state);
      const legal = getLegalActions(state, map);
      const res = applyAction(state, ais[d].chooseAction(createPlayerView(state, d), legal), map);
      if (res.events.some((e) => e.type === 'PLAYER_BANKRUPT' && e.creditorIndex === 0)) {
        sawBankrupt = true;
      }
      state = res.state;
    }
    expect(sawBankrupt).toBe(true);
    expect(state.players[3].bankrupt).toBe(true);
    const p0OwnedAfter = Object.values(state.cells).filter((c) => c.ownerIndex === 0).length;
    expect(p0OwnedAfter).toBeGreaterThan(p0OwnedBefore);
    expect(state.valueHistory[0].length).toBeGreaterThanOrEqual(19);
  });

  it('provides complete, emoji-free tutorial copy across all 13 locales', () => {
    const keys = Object.keys(TUTORIAL_KO) as (keyof typeof TUTORIAL_KO)[];
    const emojiRe = /\p{Extended_Pictographic}/u;
    for (const [loc, dict] of Object.entries(TUTORIAL_ALL_MESSAGES)) {
      for (const k of keys) {
        const val = dict[k];
        expect(val, `${loc}.${k} missing`).toBeTruthy();
        expect(emojiRe.test(val), `${loc}.${k} contains emoji`).toBe(false);
      }
    }
  });

  it('keeps the navigation phase placeholders ({tab}, {station}, {list}) in every locale', () => {
    const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(',');
    const navKeys = (Object.keys(TUTORIAL_KO) as (keyof typeof TUTORIAL_KO)[]).filter((k) => k.startsWith('nav.'));
    expect(navKeys.length).toBeGreaterThanOrEqual(7);
    for (const [loc, dict] of Object.entries(TUTORIAL_ALL_MESSAGES)) {
      for (const k of navKeys) {
        expect(placeholders(dict[k]), `${loc}.${k}`).toBe(placeholders(TUTORIAL_KO[k]));
      }
    }
  });
});
