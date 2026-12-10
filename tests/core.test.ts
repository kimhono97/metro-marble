import { describe, expect, it } from 'vitest';
import {
  CLASSIC_RULES,
  CLASSIC_START_ORDER_BONUS,
  GameSession,
  HYPER_RULE_OVERRIDES,
  MapGraph,
  SPEED_RULE_OVERRIDES,
  applyAction,
  buildReplayRecord,
  createGame,
  getLegalActions,
  getMarketFactor,
  getTimeoutDefaultAction,
  reconstructReplayState,
} from '../src/core';
import { LocalAiAdapter } from '../src/ai/localAi';
import { SEOUL_MAP } from '../src/maps/seoul/seoulMap';
import { TOKYO_MAP, TOKYO_READABILITY_NUDGES } from '../src/maps/tokyo/tokyoMap';
import { BEIJING_MAP, BEIJING_READABILITY_NUDGES } from '../src/maps/beijing/beijingMap';
import { MOSCOW_MAP, MOSCOW_READABILITY_NUDGES } from '../src/maps/moscow/moscowMap';
import { SINGAPORE_MAP, SINGAPORE_READABILITY_NUDGES } from '../src/maps/singapore/singaporeMap';
import { LONDON_MAP, LONDON_READABILITY_NUDGES } from '../src/maps/london/londonMap';
import { BERLIN_MAP, BERLIN_READABILITY_NUDGES } from '../src/maps/berlin/berlinMap';
import { DELHI_MAP, DELHI_READABILITY_NUDGES } from '../src/maps/delhi/delhiMap';
import { MADRID_MAP, MADRID_READABILITY_NUDGES } from '../src/maps/madrid/madridMap';
import { NEWYORK_MAP, NEWYORK_READABILITY_NUDGES } from '../src/maps/newyork/newyorkMap';
import { MEXICOCITY_MAP, MEXICOCITY_READABILITY_NUDGES } from '../src/maps/mexicocity/mexicocityMap';
import { BANGKOK_MAP, BANGKOK_READABILITY_NUDGES } from '../src/maps/bangkok/bangkokMap';
import { PARIS_MAP, PARIS_READABILITY_NUDGES } from '../src/maps/paris/parisMap';
import { RIYADH_MAP, RIYADH_READABILITY_NUDGES } from '../src/maps/riyadh/riyadhMap';
import { CAIRO_MAP, CAIRO_READABILITY_NUDGES } from '../src/maps/cairo/cairoMap';
import { CASABLANCA_MAP, CASABLANCA_READABILITY_NUDGES } from '../src/maps/casablanca/casablancaMap';
import { SAOPAULO_MAP, SAOPAULO_READABILITY_NUDGES } from '../src/maps/saopaulo/saopauloMap';
import { SYDNEY_MAP, SYDNEY_READABILITY_NUDGES } from '../src/maps/sydney/sydneyMap';
import { SANTIAGO_MAP, SANTIAGO_READABILITY_NUDGES } from '../src/maps/santiago/santiagoMap';
import { MILAN_MAP, MILAN_READABILITY_NUDGES } from '../src/maps/milan/milanMap';
import { MILAN_MONEY } from '../src/maps/milan/milanMoney';
import { formatCurrency } from '../src/i18n';
import type { LocaleCode } from '../src/core/types';
import { TAIPEI_MAP, TAIPEI_READABILITY_NUDGES } from '../src/maps/taipei/taipeiMap';

const TEST_PLAYERS = [
  { id: 'p0', name: '서울교통', color: '#E74C3C' },
  { id: 'p1', name: '사자교통', color: '#F39C12' },
  { id: 'p2', name: '오즈메트로', color: '#27AE60' },
  { id: 'p3', name: '도로시철도', color: '#8E44AD' },
];

describe('Seoul Map & MapGraph', () => {
  it('has exactly 46 playable cells, 12 zones, 32 cards, and valid 3D coordinates', () => {
    const graph = new MapGraph(SEOUL_MAP);
    expect(graph.cellIds).toHaveLength(46);
    expect(SEOUL_MAP.zones).toHaveLength(12);
    expect(SEOUL_MAP.cards).toHaveLength(32);
    expect(SEOUL_MAP.hqCandidates).toHaveLength(6);

    for (const st of Object.values(SEOUL_MAP.stations)) {
      expect(Number.isFinite(st.x)).toBe(true);
      expect(Number.isFinite(st.z)).toBe(true);
    }

    // Every street cell must belong to a valid zone, and every zone station must be a street cell
    for (const zone of SEOUL_MAP.zones) {
      for (const stId of zone.stations) {
        const st = SEOUL_MAP.stations[stId];
        expect(st?.isCell, `Zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }
  });

  it('places zero stations (cells or omitted dots) inside any waterway (Han River & Saetgang)', () => {
    for (const river of SEOUL_MAP.waterways) {
      const halfWidth = river.width * 0.5;
      for (const st of Object.values(SEOUL_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          const dx = bx - ax;
          const dz = bz - az;
          const lenSq = dx * dx + dz * dz || 1e-6;
          const t = Math.max(0, Math.min(1, ((st.x - ax) * dx + (st.z - az) * dz) / lenSq));
          const d = Math.hypot(st.x - (ax + t * dx), st.z - (az + t * dz));
          if (d < minDist) minDist = d;
        }
        expect(
          minDist,
          `Station ${st.id} sits on ${river.name} (dist=${minDist.toFixed(2)})`
        ).toBeGreaterThan(halfWidth);
      }
    }
  });

  it('walks counting omitted dots and stops only on playable cells', () => {
    const graph = new MapGraph(SEOUL_MAP);
    // From 시청 on Line 2 (+1), 1 step is 을입(dot) -> continues to 을3(cell)
    const walk1 = graph.walk('시청', '2', 1, 1);
    expect(walk1.stopStationId).toBe('을3');
    expect(walk1.path).toEqual(['시청', '을입', '을3']);

    // Forced right-turn at 을3 (Line 2 -> Line 3 toward 충무로)
    expect(walk1.nextLineId).toBe('3');
    expect(walk1.nextDir).toBe(1);
  });

  it('returns to Line 2 clockwise when passing the far end of a branch line', () => {
    const graph = new MapGraph(SEOUL_MAP);
    // Walk from 선릉 along SB (-1) far enough to reach 왕십리 and continue on Line 2
    const walk = graph.walk('선릉', 'SB', -1, 8);
    expect(SEOUL_MAP.stations[walk.stopStationId].isCell).toBe(true);
    expect(walk.path.includes('왕십리')).toBe(true);
  });

  it('handles interior-terminus lines (SL, DX, AR) and all cell/arm/dice walks without dead-ends', () => {
    const graph = new MapGraph(SEOUL_MAP);
    for (const cellId of graph.cellIds) {
      const arms = graph.armsByCell.get(cellId) ?? [];
      expect(arms.length, `Cell ${cellId} must have at least 1 outgoing arm`).toBeGreaterThan(0);
      for (const arm of arms) {
        if (arm.lineId === SEOUL_MAP.loopLineId && arm.dir === -1) continue;
        for (let steps = 2; steps <= 12; steps++) {
          const walk = graph.walk(cellId, arm.lineId, arm.dir, steps);
          expect(walk.path.length).toBeLessThan(100);
          expect(SEOUL_MAP.stations[walk.stopStationId]?.isCell).toBe(true);
          for (const stId of walk.path) {
            expect(SEOUL_MAP.stations[stId], `Missing station ${stId}`).toBeDefined();
          }
          // Next departure must be a valid step
          const nextStep = graph.stepOne(walk.stopStationId, walk.nextLineId, walk.nextDir);
          expect(SEOUL_MAP.stations[nextStep.stationId]).toBeDefined();
        }
      }
    }
  });
});

describe('Hexagonal Core Engine & Self-Play Simulation', () => {
  it('is 100% deterministic for identical seed and PlayerPorts', async () => {
    const runMatch = async (seed: number) => {
      const ports = TEST_PLAYERS.map(
        (p) => new LocalAiAdapter({ id: p.id, name: p.name, difficulty: 'medium', map: SEOUL_MAP })
      );
      const session = new GameSession({
        map: SEOUL_MAP,
        players: TEST_PLAYERS,
        ports,
        seed,
      });
      return session.runToEnd(4000);
    };

    const s1 = await runMatch(20261124);
    const s2 = await runMatch(20261124);
    expect(s1.phase).toBe('GAME_OVER');
    expect(s1.winnerOrder).toEqual(s2.winnerOrder);
    expect(s1.players.map((p) => p.cash)).toEqual(s2.players.map((p) => p.cash));
    expect(s1.totalStops).toBe(s2.totalStops);
  });

  it('completes 10 full 4-AI games preserving stock and economic invariants', async () => {
    for (let seed = 1001; seed <= 1010; seed++) {
      const ports = [
        new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: SEOUL_MAP }),
        new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: SEOUL_MAP }),
        new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: SEOUL_MAP }),
        new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: SEOUL_MAP }),
      ];

      const session = new GameSession({
        map: SEOUL_MAP,
        players: TEST_PLAYERS,
        ports,
        seed,
      });

      const finalState = await session.runToEnd(5000);
      expect(finalState.phase).toBe('GAME_OVER');
      expect(finalState.winnerOrder).toHaveLength(4);

      // Conservation of facility & complex stock
      let usedFacilities = 0;
      let usedComplexes = 0;
      for (const cell of Object.values(finalState.cells)) {
        if (cell.level === 5) usedComplexes += 1;
        else usedFacilities += cell.level;
        const factor = getMarketFactor(finalState, cell.stationId);
        expect(factor).toBeGreaterThanOrEqual(0.8);
        expect(factor).toBeLessThanOrEqual(1.2);
      }
      expect(finalState.facilityStock + usedFacilities).toBe(finalState.rules.facilityStock);
      expect(finalState.complexStock + usedComplexes).toBe(finalState.rules.complexStock);

      // No living player ends with negative cash
      for (const p of finalState.players) {
        expect(p.cash).toBeGreaterThanOrEqual(0);
      }
      // OHLC history recorded for all players
      expect(finalState.valueHistory[0].length).toBeGreaterThan(0);
    }
  });

  it('supports HQ selection in reverse order at flat 230 price', () => {
    const { state } = createGame(SEOUL_MAP, TEST_PLAYERS, 42);
    expect(state.phase).toBe('CHOOSE_HQ');
    const legal = getLegalActions(state, SEOUL_MAP);
    expect(legal).toHaveLength(6);

    const { state: s1 } = applyAction(state, { type: 'CHOOSE_HQ', stationId: '강남' }, SEOUL_MAP);
    const firstPicker = state.hqPickOrder[0];
    expect(s1.players[firstPicker].hqStationId).toBe('강남');
    expect(s1.players[firstPicker].cash).toBe(1500 - 230);
    expect(s1.cells['강남'].ownerIndex).toBe(firstPicker);
  });

  describe('start-order bonus (P-002)', () => {
    it('is off by default and in the Speed / Hyper presets; the Classic preset value is 50', () => {
      expect(CLASSIC_RULES.startOrderBonus).toBe(0);
      expect(CLASSIC_START_ORDER_BONUS).toBe(50);
      expect({ ...CLASSIC_RULES, ...SPEED_RULE_OVERRIDES }.startOrderBonus).toBe(0);
      expect({ ...CLASSIC_RULES, ...HYPER_RULE_OVERRIDES }.startOrderBonus).toBe(0);

      const { state, events } = createGame(SEOUL_MAP, TEST_PLAYERS, 42);
      expect(state.rules.startOrderBonus).toBe(0);
      expect(state.players.map((p) => p.cash)).toEqual([1500, 1500, 1500, 1500]);
      expect(events.map((e) => e.type)).toEqual(['GAME_STARTED']);
    });

    it('gives the k-th mover (k − 1) × bonus, in turn order from the first player, for 1–4 players', () => {
      for (let n = 1; n <= 4; n++) {
        for (const seed of [1, 42, 777, 20261126]) {
          const { state, events } = createGame(SEOUL_MAP, TEST_PLAYERS.slice(0, n), seed, {
            startOrderBonus: CLASSIC_START_ORDER_BONUS,
          });
          const first = state.activePlayerIndex;
          for (let k = 1; k <= n; k++) {
            const idx = (first + k - 1) % n;
            expect(state.players[idx].cash).toBe(1500 + (k - 1) * 50);
          }
          // The last HQ picker moves first and gets nothing; the first picker moves last
          expect(state.players[state.hqPickOrder[n - 1]].cash).toBe(1500);
          expect(state.players[state.hqPickOrder[0]].cash).toBe(1500 + (n - 1) * 50);
          expect(events[0].type).toBe('GAME_STARTED');
          expect(events.slice(1)).toEqual(
            Array.from({ length: n - 1 }, (_, i) => ({
              type: 'START_ORDER_BONUS',
              playerIndex: (first + i + 1) % n,
              order: i + 2,
              amount: (i + 1) * 50,
            }))
          );
          // The opening net-worth candle already includes the bonus
          for (const p of state.players) expect(state.valueHistory[p.index][0].close).toBe(p.cash);
        }
      }
    });

    it('replays records made before the rule (no startOrderBonus field) unchanged, and bonus games deterministically', async () => {
      const play = async (rules?: { startOrderBonus: number }) => {
        const ports = TEST_PLAYERS.map(
          (p) => new LocalAiAdapter({ id: p.id, name: p.name, difficulty: 'medium', map: SEOUL_MAP })
        );
        const session = new GameSession({ map: SEOUL_MAP, players: TEST_PLAYERS, ports, seed: 5150, rules });
        const finalState = await session.runToEnd(4000);
        const record = buildReplayRecord({ map: SEOUL_MAP, state: finalState, actions: session.getActionLog() });
        return { record, finalState };
      };

      const { record: plain, finalState: plainFinal } = await play();
      // A record saved before P-002 has no startOrderBonus in its rules
      const { startOrderBonus, ...oldRules } = plain.rules;
      expect(startOrderBonus).toBe(0);
      const oldRecord = { ...plain, rules: oldRules as typeof plain.rules };
      const rebuiltOld = reconstructReplayState(oldRecord, SEOUL_MAP);
      expect(rebuiltOld.rules.startOrderBonus).toBe(0);
      expect(rebuiltOld.phase).toBe('GAME_OVER');
      expect(rebuiltOld.winnerOrder).toEqual(plainFinal.winnerOrder);
      expect(rebuiltOld.players.map((p) => p.cash)).toEqual(plainFinal.players.map((p) => p.cash));

      const { record: withBonus, finalState: bonusFinal } = await play({
        startOrderBonus: CLASSIC_START_ORDER_BONUS,
      });
      expect(withBonus.rules.startOrderBonus).toBe(50);
      const rebuilt = reconstructReplayState(withBonus, SEOUL_MAP);
      expect(rebuilt.phase).toBe('GAME_OVER');
      expect(rebuilt.winnerOrder).toEqual(bonusFinal.winnerOrder);
      expect(rebuilt.players.map((p) => p.cash)).toEqual(bonusFinal.players.map((p) => p.cash));
    });
  });

  it('replays a full recorded game deterministically from ReplayRecord', async () => {
    const ports = TEST_PLAYERS.map(
      (p) => new LocalAiAdapter({ id: p.id, name: p.name, difficulty: 'medium', map: SEOUL_MAP })
    );
    const session = new GameSession({
      map: SEOUL_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 777123,
    });
    const finalState = await session.runToEnd(4000);
    const replay = buildReplayRecord({
      map: SEOUL_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });

    expect(replay.format).toBe('metro-marble-replay/v1');
    expect(replay.actions.length).toBeGreaterThan(20);

    const rebuilt = reconstructReplayState(replay, SEOUL_MAP);
    expect(rebuilt.phase).toBe('GAME_OVER');
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
    expect(rebuilt.totalStops).toBe(finalState.totalStops);
  });

  it('picks safe timeout default actions across phases', () => {
    const { state } = createGame(SEOUL_MAP, TEST_PLAYERS, 99);
    const hqLegal = getLegalActions(state, SEOUL_MAP);
    expect(getTimeoutDefaultAction(state, hqLegal, SEOUL_MAP).type).toBe('CHOOSE_HQ');

    const debtState = { ...state, phase: 'DEBT' as const };
    const debtFallback = getTimeoutDefaultAction(
      debtState,
      [
        { type: 'MORTGAGE', stationId: '강남' },
        { type: 'MORTGAGE', stationId: '신림' },
        { type: 'DECLARE_BANKRUPT' },
      ],
      SEOUL_MAP
    );
    expect(debtFallback).toEqual({ type: 'MORTGAGE', stationId: '신림' });
  });

  it('supports Option Rules: CCW loop, choice/random transfers, hostile takeover, free build, and dynamic market', async () => {
    // 1. Exhaustive CCW walk invariant across all 46 cells
    const ccwGraph = new MapGraph(SEOUL_MAP, 'ccw');
    for (const cellId of ccwGraph.cellIds) {
      for (const arm of ccwGraph.getValidOutgoingArms(cellId)) {
        const w = ccwGraph.walk(cellId, arm.lineId, arm.dir, 7);
        expect(w.path.length).toBeLessThan(100);
        expect(SEOUL_MAP.stations[w.stopStationId]?.isCell).toBe(true);
      }
    }

    // 2. Full 4-AI match with CCW + Choice Transfer + Hostile Takeover + Free Build + Dynamic Market + 3-turn Settlement
    const customRules = {
      preset: 'custom' as const,
      loopDirection: 'ccw' as const,
      transferMode: 'choice' as const,
      buildRule: 'free' as const,
      enableTakeover: true,
      startingCash: 2200,
      settlementInterval: 3,
      marketBeta: 0.2,
      marketMinFactor: 0.6,
      marketMaxFactor: 1.4,
      maxRounds: 20,
    };

    const ports = TEST_PLAYERS.map(
      (p) => new LocalAiAdapter({ id: p.id, name: p.name, difficulty: 'strong', map: SEOUL_MAP })
    );
    const session = new GameSession({
      map: SEOUL_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 20261125,
      rules: customRules,
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');

    // Deterministic replay reconstruction of custom option rules match
    const replay = buildReplayRecord({
      map: SEOUL_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    const rebuilt = reconstructReplayState(replay, SEOUL_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));

    // 3. Random transfer mode determinism check
    const runRandom = async () => {
      const p2 = TEST_PLAYERS.map(
        (p) => new LocalAiAdapter({ id: p.id, name: p.name, difficulty: 'medium', map: SEOUL_MAP })
      );
      const s = new GameSession({
        map: SEOUL_MAP,
        players: TEST_PLAYERS,
        ports: p2,
        seed: 555777,
        rules: { transferMode: 'random', maxRounds: 15 },
      });
      return s.runToEnd(4000);
    };
    const r1 = await runRandom();
    const r2 = await runRandom();
    expect(r1.phase).toBe('GAME_OVER');
    expect(r1.winnerOrder).toEqual(r2.winnerOrder);
    expect(r1.players.map((p) => p.cash)).toEqual(r2.players.map((p) => p.cash));
  });

  it('supports station trade negotiation (propose, accept, reject, per-turn limit, and deterministic replay)', async () => {
    // 1. Unit test: propose -> accept transfers stations & cash, and blocks repeat trade to same target in same turn
    const { state: s0 } = createGame(SEOUL_MAP, TEST_PLAYERS, 1234, { enableTrade: true });
    // Complete HQ picks
    let st = s0;
    const hqIds = SEOUL_MAP.hqCandidates.slice(0, 4);
    for (const id of hqIds) {
      st = applyAction(st, { type: 'CHOOSE_HQ', stationId: id }, SEOUL_MAP).state;
    }
    expect(st.phase).toBe('PRE_ROLL');
    const p0 = st.activePlayerIndex;
    const p1 = (p0 + 1) % 4;
    const p0Station = Object.keys(st.cells).find((id) => st.cells[id].ownerIndex === p0)!;
    const p1Station = Object.keys(st.cells).find((id) => st.cells[id].ownerIndex === p1)!;
    const p0CashBefore = st.players[p0].cash;
    const p1CashBefore = st.players[p1].cash;

    const proposed = applyAction(
      st,
      {
        type: 'PROPOSE_TRADE',
        targetIndex: p1,
        offerStations: [p0Station],
        offerCash: 100,
        requestStations: [p1Station],
        requestCash: 0,
      },
      SEOUL_MAP
    );
    expect(proposed.state.phase).toBe('TRADE_OFFER');
    expect(proposed.state.pendingTrade?.targetIndex).toBe(p1);
    expect(getLegalActions(proposed.state, SEOUL_MAP)).toEqual([
      { type: 'ACCEPT_TRADE' },
      { type: 'REJECT_TRADE' },
    ]);

    // Reject path restores PRE_ROLL without changing assets
    const rejected = applyAction(proposed.state, { type: 'REJECT_TRADE' }, SEOUL_MAP);
    expect(rejected.state.phase).toBe('PRE_ROLL');
    expect(rejected.state.pendingTrade).toBeNull();
    expect(rejected.state.cells[p0Station].ownerIndex).toBe(p0);
    expect(rejected.state.tradeUsedThisTurn).toContain(p1);
    // Repeat proposal to same target in same turn must throw
    expect(() =>
      applyAction(
        rejected.state,
        {
          type: 'PROPOSE_TRADE',
          targetIndex: p1,
          offerStations: [p0Station],
          offerCash: 50,
          requestStations: [p1Station],
          requestCash: 0,
        },
        SEOUL_MAP
      )
    ).toThrow();

    // Accept path swaps ownership and cash cleanly
    const accepted = applyAction(proposed.state, { type: 'ACCEPT_TRADE' }, SEOUL_MAP);
    expect(accepted.state.phase).toBe('PRE_ROLL');
    expect(accepted.state.cells[p0Station].ownerIndex).toBe(p1);
    expect(accepted.state.cells[p1Station].ownerIndex).toBe(p0);
    expect(accepted.state.players[p0].cash).toBe(p0CashBefore - 100);
    expect(accepted.state.players[p1].cash).toBe(p1CashBefore + 100);

    // 2. Full 4-AI match with enableTrade=true completes cleanly and replays deterministically
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: SEOUL_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: SEOUL_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: SEOUL_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: SEOUL_MAP }),
    ];
    const session = new GameSession({
      map: SEOUL_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 20261126,
      rules: { enableTrade: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    const replay = buildReplayRecord({
      map: SEOUL_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    const rebuilt = reconstructReplayState(replay, SEOUL_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });

  it('enforces maxBuildsPerTurn limit and resets counter on next turn', () => {
    const { state: s0 } = createGame(SEOUL_MAP, TEST_PLAYERS, 505, {
      buildRule: 'free',
      maxBuildsPerTurn: 1,
    });
    let st = s0;
    for (const id of SEOUL_MAP.hqCandidates.slice(0, 4)) {
      st = applyAction(st, { type: 'CHOOSE_HQ', stationId: id }, SEOUL_MAP).state;
    }
    expect(st.phase).toBe('PRE_ROLL');
    const active = st.activePlayerIndex;
    const myStation = Object.keys(st.cells).find((id) => st.cells[id].ownerIndex === active)!;

    // First build succeeds
    expect(getLegalActions(st, SEOUL_MAP).some((a) => a.type === 'BUILD_FACILITY')).toBe(true);
    st = applyAction(st, { type: 'BUILD_FACILITY', stationId: myStation }, SEOUL_MAP).state;
    expect(st.buildsUsedThisTurn).toBe(1);

    // Second build in the same turn is blocked
    expect(getLegalActions(st, SEOUL_MAP).some((a) => a.type === 'BUILD_FACILITY')).toBe(false);
    expect(() =>
      applyAction(st, { type: 'BUILD_FACILITY', stationId: myStation }, SEOUL_MAP)
    ).toThrow();
  });
});

describe('Tokyo Map (Yamanote + 16 Lines incl. East & Bay Loop) Invariants & Simulation', () => {
  it('has 56 playable cells, 15 zones, 32 cards, and zero stations inside Sumida River', () => {
    const graph = new MapGraph(TOKYO_MAP);
    expect(graph.cellIds).toHaveLength(56);
    expect(TOKYO_MAP.zones).toHaveLength(15);
    expect(TOKYO_MAP.cards).toHaveLength(32);
    expect(TOKYO_MAP.hqCandidates).toHaveLength(6);

    for (const zone of TOKYO_MAP.zones) {
      for (const stId of zone.stations) {
        const st = TOKYO_MAP.stations[stId];
        expect(st?.isCell, `Tokyo zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }

    for (const river of TOKYO_MAP.waterways) {
      const halfWidth = river.width * 0.5;
      for (const st of Object.values(TOKYO_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          const dx = bx - ax;
          const dz = bz - az;
          const lenSq = dx * dx + dz * dz || 1e-6;
          const t = Math.max(0, Math.min(1, ((st.x - ax) * dx + (st.z - az) * dz) / lenSq));
          const d = Math.hypot(st.x - (ax + t * dx), st.z - (az + t * dz));
          if (d < minDist) minDist = d;
        }
        expect(
          minDist,
          `Tokyo station ${st.id} sits on ${river.name} (dist=${minDist.toFixed(2)})`
        ).toBeGreaterThan(halfWidth);
      }
    }

    // Every Tokyo station falling inside a waterBody (Tokyo Bay) must sit on a reclaimed island
    const pointInPoly = (x: number, z: number, poly: [number, number][]) => {
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, zi] = poly[i];
        const [xj, zj] = poly[j];
        if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-12) + xi) {
          inside = !inside;
        }
      }
      return inside;
    };
    for (const st of Object.values(TOKYO_MAP.stations)) {
      const inWaterBody = (TOKYO_MAP.waterBodies ?? []).some((wb) => pointInPoly(st.x, st.z, wb.polygon));
      if (inWaterBody) {
        const onIsland = (TOKYO_MAP.islands ?? []).some((isl) => pointInPoly(st.x, st.z, isl.polygon));
        expect(onIsland, `Tokyo station ${st.id} is submerged in Tokyo Bay outside islands`).toBe(true);
      }
    }
  });

  it('keeps readability-nudged central Tokyo nodes clear of each other and of foreign tracks', () => {
    const st = TOKYO_MAP.stations;
    const nudged = Object.keys(TOKYO_READABILITY_NUDGES);
    for (const id of nudged) {
      const [dx, dz] = TOKYO_READABILITY_NUDGES[id];
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz), `${id} nudge stays a small readability allowance`).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of TOKYO_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }
    const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
      const dx = bx - ax;
      const dz = bz - az;
      const lenSq = dx * dx + dz * dz || 1e-9;
      const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
      return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
    };

    for (const id of nudged) {
      const a = st[id];
      // node spacing against every other node (cell pairs are handled by cell relaxation)
      for (const other of Object.values(st)) {
        if (other.id === id || (a.isCell && other.isCell)) continue;
        const min = a.isCell || other.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - other.x, a.z - other.z);
        expect(d, `${id} overlaps ${other.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      // not sitting on a track of a line it does not belong to
      for (const line of TOKYO_MAP.lines) {
        if (linesOf.get(id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let i = 0; i < pts.length - 1; i++) {
          min = Math.min(min, segDist(a.x, a.z, pts[i].x, pts[i].z, pts[i + 1].x, pts[i + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${id} sits on the ${line.id} track (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 44 Tokyo cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(TOKYO_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Tokyo ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(TOKYO_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(TOKYO_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Tokyo match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: TOKYO_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: TOKYO_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: TOKYO_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: TOKYO_MAP }),
    ];
    const session = new GameSession({
      map: TOKYO_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 20261201,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: TOKYO_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    const rebuilt = reconstructReplayState(replay, TOKYO_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('Beijing Map (Line 10 & Line 2 Double Loop + 11 Lines) Invariants & Simulation', () => {
  it('has 50 playable cells, 14 zones, 32 cards, 2 loop lines, and zero stations inside water', () => {
    const graph = new MapGraph(BEIJING_MAP);
    expect(graph.cellIds).toHaveLength(50);
    expect(BEIJING_MAP.zones).toHaveLength(14);
    expect(BEIJING_MAP.cards).toHaveLength(32);
    expect(BEIJING_MAP.hqCandidates).toHaveLength(6);
    expect(BEIJING_MAP.lines.filter((l) => l.isLoop).map((l) => l.id)).toEqual(['10', '2']);

    for (const zone of BEIJING_MAP.zones) {
      for (const stId of zone.stations) {
        const st = BEIJING_MAP.stations[stId];
        expect(st?.isCell, `Beijing zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }

    for (const river of BEIJING_MAP.waterways) {
      const halfWidth = river.width * 0.5;
      for (const st of Object.values(BEIJING_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          const dx = bx - ax;
          const dz = bz - az;
          const lenSq = dx * dx + dz * dz || 1e-6;
          const t = Math.max(0, Math.min(1, ((st.x - ax) * dx + (st.z - az) * dz) / lenSq));
          const d = Math.hypot(st.x - (ax + t * dx), st.z - (az + t * dz));
          if (d < minDist) minDist = d;
        }
        expect(
          minDist,
          `Beijing station ${st.id} sits on ${river.name} (dist=${minDist.toFixed(2)})`
        ).toBeGreaterThan(halfWidth);
      }
    }

    const pointInPoly = (x: number, z: number, poly: [number, number][]) => {
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, zi] = poly[i];
        const [xj, zj] = poly[j];
        if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-12) + xi) {
          inside = !inside;
        }
      }
      return inside;
    };
    for (const st of Object.values(BEIJING_MAP.stations)) {
      const inWaterBody = (BEIJING_MAP.waterBodies ?? []).some((wb) => pointInPoly(st.x, st.z, wb.polygon));
      if (inWaterBody) {
        const onIsland = (BEIJING_MAP.islands ?? []).some((isl) => pointInPoly(st.x, st.z, isl.polygon));
        expect(onIsland, `Beijing station ${st.id} sits inside a waterBody`).toBe(true);
      }
    }
  });

  it('keeps every Beijing node clear of other nodes and of foreign tracks (readability nudges)', () => {
    const st = BEIJING_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(BEIJING_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz), `${id} nudge stays a small readability allowance`).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of BEIJING_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }
    const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
      const dx = bx - ax;
      const dz = bz - az;
      const lenSq = dx * dx + dz * dz || 1e-9;
      const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
      return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
    };

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      // node spacing (cell pairs are handled by cell relaxation)
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      // not sitting on a track of a line it does not belong to
      for (const line of BEIJING_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on the ${line.id} track (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 48 Beijing cells (CW & CCW double-loop) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(BEIJING_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Beijing ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(BEIJING_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(BEIJING_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Beijing match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: BEIJING_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: BEIJING_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: BEIJING_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: BEIJING_MAP }),
    ];
    const session = new GameSession({
      map: BEIJING_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 20261210,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: BEIJING_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    const rebuilt = reconstructReplayState(replay, BEIJING_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('Moscow Map (MCC & Koltsevaya Double Loop + 9 Radial Lines) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };

  it('has 49 playable cells, 14 zones, 32 cards, 2 loop lines, HQs on the MCC, and zero stations in water', () => {
    const graph = new MapGraph(MOSCOW_MAP);
    expect(graph.cellIds).toHaveLength(49);
    expect(MOSCOW_MAP.zones).toHaveLength(14);
    expect(MOSCOW_MAP.cards).toHaveLength(32);
    expect(MOSCOW_MAP.cards.filter((c) => c.deck === 'news')).toHaveLength(16);
    expect(MOSCOW_MAP.lines.filter((l) => l.isLoop).map((l) => l.id)).toEqual(['mcc', '5']);
    expect(MOSCOW_MAP.loopLineId).toBe('mcc');

    const mcc = MOSCOW_MAP.lines.find((l) => l.id === 'mcc')!;
    expect(mcc.stations).toHaveLength(31);
    expect(MOSCOW_MAP.hqCandidates).toHaveLength(6);
    for (const hq of MOSCOW_MAP.hqCandidates) {
      expect(mcc.stations, `HQ ${hq} sits on the MCC loop`).toContain(hq);
      expect(MOSCOW_MAP.stations[hq]?.isCell).toBe(true);
    }

    for (const zone of MOSCOW_MAP.zones) {
      for (const stId of zone.stations) {
        const st = MOSCOW_MAP.stations[stId];
        expect(st?.isCell, `Moscow zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }
    // every playable cell carries a deed
    for (const id of graph.cellIds) expect(MOSCOW_MAP.stations[id].deed, `${id} has a deed`).toBeDefined();

    for (const river of MOSCOW_MAP.waterways) {
      for (const st of Object.values(MOSCOW_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          minDist = Math.min(minDist, segDist(st.x, st.z, ax, az, bx, bz));
        }
        expect(minDist, `Moscow station ${st.id} sits on ${river.id} (dist=${minDist.toFixed(2)})`).toBeGreaterThan(
          river.width * 0.5
        );
      }
    }
  });

  it('keeps every Moscow node clear of other nodes and of foreign tracks (readability nudges)', () => {
    const st = MOSCOW_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(MOSCOW_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz), `${id} nudge stays a small readability allowance`).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of MOSCOW_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of MOSCOW_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on the ${line.id} track (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 49 Moscow cells (CW & CCW double-loop) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(MOSCOW_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Moscow ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(MOSCOW_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(MOSCOW_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Moscow match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: MOSCOW_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: MOSCOW_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: MOSCOW_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: MOSCOW_MAP }),
    ];
    const session = new GameSession({
      map: MOSCOW_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 20261126,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: MOSCOW_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    const rebuilt = reconstructReplayState(replay, MOSCOW_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('Singapore Map (Circle Line loop + 5 MRT Lines) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };
  const pointInPoly = (x: number, z: number, poly: [number, number][]) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i];
      const [xj, zj] = poly[j];
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-12) + xi) {
        inside = !inside;
      }
    }
    return inside;
  };

  it('has 42 playable cells, 58 dots, 12 zones, 32 cards, the Circle Line loop with HQs on it', () => {
    const graph = new MapGraph(SINGAPORE_MAP);
    expect(graph.cellIds).toHaveLength(42);
    expect(Object.values(SINGAPORE_MAP.stations).filter((s) => !s.isCell)).toHaveLength(58);
    expect(SINGAPORE_MAP.zones).toHaveLength(12);
    expect(SINGAPORE_MAP.cards).toHaveLength(32);
    expect(SINGAPORE_MAP.cards.filter((c) => c.deck === 'news')).toHaveLength(16);
    expect(SINGAPORE_MAP.lines.filter((l) => l.isLoop).map((l) => l.id)).toEqual(['CC']);
    expect(SINGAPORE_MAP.loopLineId).toBe('CC');

    const cc = SINGAPORE_MAP.lines.find((l) => l.id === 'CC')!;
    expect(cc.stations).toHaveLength(30);
    expect(SINGAPORE_MAP.hqCandidates).toHaveLength(6);
    for (const hq of SINGAPORE_MAP.hqCandidates) {
      expect(cc.stations, `HQ ${hq} sits on the Circle Line`).toContain(hq);
      expect(SINGAPORE_MAP.stations[hq]?.isCell).toBe(true);
    }

    for (const zone of SINGAPORE_MAP.zones) {
      expect(zone.stations).toHaveLength(3);
      for (const stId of zone.stations) {
        const st = SINGAPORE_MAP.stations[stId];
        expect(st?.isCell, `Singapore zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }
    for (const id of graph.cellIds) expect(SINGAPORE_MAP.stations[id].deed, `${id} has a deed`).toBeDefined();

    // Every non-loop line ends on the loop or at an interchange — the engine has no dead-end turnback
    for (const line of SINGAPORE_MAP.lines.filter((l) => !l.isLoop)) {
      for (const end of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const servedBy = SINGAPORE_MAP.lines.filter((l) => l.stations.includes(end));
        expect(servedBy.length, `${line.id} terminus ${end} is an interchange`).toBeGreaterThan(1);
      }
    }
  });

  it('keeps every Singapore station out of the rivers, Marina Bay and the strait', () => {
    for (const river of SINGAPORE_MAP.waterways) {
      for (const st of Object.values(SINGAPORE_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          minDist = Math.min(minDist, segDist(st.x, st.z, ax, az, bx, bz));
        }
        expect(minDist, `Singapore station ${st.id} sits on ${river.id} (dist=${minDist.toFixed(2)})`).toBeGreaterThan(
          river.width * 0.5
        );
      }
    }
    for (const st of Object.values(SINGAPORE_MAP.stations)) {
      const body = (SINGAPORE_MAP.waterBodies ?? []).find((wb) => pointInPoly(st.x, st.z, wb.polygon));
      if (body) {
        const onIsland = (SINGAPORE_MAP.islands ?? []).some((isl) => pointInPoly(st.x, st.z, isl.polygon));
        expect(onIsland, `Singapore station ${st.id} is submerged in ${body.id}`).toBe(true);
      }
    }
  });

  it('keeps every Singapore node clear of other nodes and of foreign tracks (readability nudges)', () => {
    const st = SINGAPORE_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(SINGAPORE_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz), `${id} nudge stays a small readability allowance`).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of SINGAPORE_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of SINGAPORE_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on the ${line.id} track (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 42 Singapore cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(SINGAPORE_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Singapore ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(SINGAPORE_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(SINGAPORE_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Singapore match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: SINGAPORE_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: SINGAPORE_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: SINGAPORE_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: SINGAPORE_MAP }),
    ];
    const session = new GameSession({
      map: SINGAPORE_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 20261226,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: SINGAPORE_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    const rebuilt = reconstructReplayState(replay, SINGAPORE_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('London Map (Circle line loop + 11 Lines) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };
  const pointInPoly = (x: number, z: number, poly: [number, number][]) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i];
      const [xj, zj] = poly[j];
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-12) + xi) {
        inside = !inside;
      }
    }
    return inside;
  };

  it('has 44 playable cells, 53 dots, 12 zones, 32 cards, the Circle line loop with HQs on it', () => {
    const graph = new MapGraph(LONDON_MAP);
    expect(graph.cellIds).toHaveLength(44);
    expect(Object.values(LONDON_MAP.stations).filter((s) => !s.isCell)).toHaveLength(53);
    expect(LONDON_MAP.zones).toHaveLength(12);
    expect(LONDON_MAP.cards).toHaveLength(32);
    expect(LONDON_MAP.cards.filter((c) => c.deck === 'news')).toHaveLength(16);
    expect(LONDON_MAP.lines.filter((l) => l.isLoop).map((l) => l.id)).toEqual(['CIR']);
    expect(LONDON_MAP.loopLineId).toBe('CIR');

    const cc = LONDON_MAP.lines.find((l) => l.id === 'CIR')!;
    expect(cc.stations).toHaveLength(27);
    expect(LONDON_MAP.hqCandidates).toHaveLength(6);
    for (const hq of LONDON_MAP.hqCandidates) {
      expect(cc.stations, `HQ ${hq} sits on the Circle line`).toContain(hq);
      expect(LONDON_MAP.stations[hq]?.isCell).toBe(true);
    }

    for (const zone of LONDON_MAP.zones) {
      expect([3, 4]).toContain(zone.stations.length);
      for (const stId of zone.stations) {
        const st = LONDON_MAP.stations[stId];
        expect(st?.isCell, `London zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }
    for (const id of graph.cellIds) expect(LONDON_MAP.stations[id].deed, `${id} has a deed`).toBeDefined();

    // Every non-loop line ends on the loop or at an interchange — the engine has no dead-end turnback
    for (const line of LONDON_MAP.lines.filter((l) => !l.isLoop)) {
      for (const end of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const servedBy = LONDON_MAP.lines.filter((l) => l.stations.includes(end));
        expect(servedBy.length, `${line.id} terminus ${end} is an interchange`).toBeGreaterThan(1);
      }
    }
  });

  it('keeps every London station out of the Thames and the Regent canal', () => {
    for (const river of LONDON_MAP.waterways) {
      for (const st of Object.values(LONDON_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          minDist = Math.min(minDist, segDist(st.x, st.z, ax, az, bx, bz));
        }
        expect(minDist, `London station ${st.id} sits on ${river.id} (dist=${minDist.toFixed(2)})`).toBeGreaterThan(
          river.width * 0.5
        );
      }
    }
    for (const st of Object.values(LONDON_MAP.stations)) {
      const body = (LONDON_MAP.waterBodies ?? []).find((wb) => pointInPoly(st.x, st.z, wb.polygon));
      if (body) {
        const onIsland = (LONDON_MAP.islands ?? []).some((isl) => pointInPoly(st.x, st.z, isl.polygon));
        expect(onIsland, `London station ${st.id} is submerged in ${body.id}`).toBe(true);
      }
    }
  });

  it('keeps every London node clear of other nodes and of foreign tracks (readability nudges)', () => {
    const st = LONDON_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(LONDON_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz), `${id} nudge stays a small readability allowance`).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of LONDON_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of LONDON_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on the ${line.id} track (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 44 London cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(LONDON_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `London ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(LONDON_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(LONDON_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI London match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: LONDON_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: LONDON_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: LONDON_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: LONDON_MAP }),
    ];
    const session = new GameSession({
      map: LONDON_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 18630110,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: LONDON_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    const rebuilt = reconstructReplayState(replay, LONDON_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('Berlin Map (Ringbahn loop + 13 Lines) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };
  const pointInPoly = (x: number, z: number, poly: [number, number][]) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i];
      const [xj, zj] = poly[j];
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-12) + xi) {
        inside = !inside;
      }
    }
    return inside;
  };

  it('has 47 playable cells, 76 dots, 13 zones, 32 cards, the Ringbahn loop with HQs on it', () => {
    const graph = new MapGraph(BERLIN_MAP);
    expect(graph.cellIds).toHaveLength(47);
    expect(Object.values(BERLIN_MAP.stations).filter((s) => !s.isCell)).toHaveLength(76);
    expect(BERLIN_MAP.zones).toHaveLength(13);
    expect(BERLIN_MAP.cards).toHaveLength(32);
    expect(BERLIN_MAP.cards.filter((c) => c.deck === 'news')).toHaveLength(16);
    expect(BERLIN_MAP.lines.filter((l) => l.isLoop).map((l) => l.id)).toEqual(['RING']);
    expect(BERLIN_MAP.loopLineId).toBe('RING');

    const cc = BERLIN_MAP.lines.find((l) => l.id === 'RING')!;
    expect(cc.stations).toHaveLength(27);
    expect(BERLIN_MAP.hqCandidates).toHaveLength(6);
    for (const hq of BERLIN_MAP.hqCandidates) {
      expect(cc.stations, `HQ ${hq} sits on the Ringbahn`).toContain(hq);
      expect(BERLIN_MAP.stations[hq]?.isCell).toBe(true);
    }

    for (const zone of BERLIN_MAP.zones) {
      expect([3, 4]).toContain(zone.stations.length);
      for (const stId of zone.stations) {
        const st = BERLIN_MAP.stations[stId];
        expect(st?.isCell, `Berlin zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }
    for (const id of graph.cellIds) expect(BERLIN_MAP.stations[id].deed, `${id} has a deed`).toBeDefined();

    // Every non-loop line ends on the loop or at an interchange — the engine has no dead-end turnback
    for (const line of BERLIN_MAP.lines.filter((l) => !l.isLoop)) {
      for (const end of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const servedBy = BERLIN_MAP.lines.filter((l) => l.stations.includes(end));
        expect(servedBy.length, `${line.id} terminus ${end} is an interchange`).toBeGreaterThan(1);
      }
    }
  });

  it('keeps every Berlin station out of the Spree and the canals', () => {
    for (const river of BERLIN_MAP.waterways) {
      for (const st of Object.values(BERLIN_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          minDist = Math.min(minDist, segDist(st.x, st.z, ax, az, bx, bz));
        }
        expect(minDist, `Berlin station ${st.id} sits on ${river.id} (dist=${minDist.toFixed(2)})`).toBeGreaterThan(
          river.width * 0.5
        );
      }
    }
    for (const st of Object.values(BERLIN_MAP.stations)) {
      const body = (BERLIN_MAP.waterBodies ?? []).find((wb) => pointInPoly(st.x, st.z, wb.polygon));
      if (body) {
        const onIsland = (BERLIN_MAP.islands ?? []).some((isl) => pointInPoly(st.x, st.z, isl.polygon));
        expect(onIsland, `Berlin station ${st.id} is submerged in ${body.id}`).toBe(true);
      }
    }
  });

  it('keeps every Berlin node clear of other nodes and of foreign tracks (readability nudges)', () => {
    const st = BERLIN_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(BERLIN_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz), `${id} nudge stays a small readability allowance`).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of BERLIN_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of BERLIN_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on the ${line.id} track (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 47 Berlin cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(BERLIN_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Berlin ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(BERLIN_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(BERLIN_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Berlin match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: BERLIN_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: BERLIN_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: BERLIN_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: BERLIN_MAP }),
    ];
    const session = new GameSession({
      map: BERLIN_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 18771117,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: BERLIN_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    // ISS-051: the ranking keeps each HQ's station id so result screens can localize it
    for (const entry of replay.ranking) {
      const hq = finalState.players[entry.playerIndex!].hqStationId;
      expect(entry.hqStationId).toBe(hq ?? undefined);
    }
    const rebuilt = reconstructReplayState(replay, BERLIN_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('Delhi Map (Pink Line ring + 6 Lines) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };
  const pointInPoly = (x: number, z: number, poly: [number, number][]) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i];
      const [xj, zj] = poly[j];
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-12) + xi) {
        inside = !inside;
      }
    }
    return inside;
  };

  it('has 46 playable cells, 50 dots, 13 zones, 32 cards, the Pink Line ring with HQs on it', () => {
    const graph = new MapGraph(DELHI_MAP);
    expect(graph.cellIds).toHaveLength(46);
    expect(Object.values(DELHI_MAP.stations).filter((s) => !s.isCell)).toHaveLength(50);
    expect(DELHI_MAP.zones).toHaveLength(13);
    expect(DELHI_MAP.cards).toHaveLength(32);
    expect(DELHI_MAP.cards.filter((c) => c.deck === 'news')).toHaveLength(16);
    expect(DELHI_MAP.lines.filter((l) => l.isLoop).map((l) => l.id)).toEqual(['PINK']);
    expect(DELHI_MAP.loopLineId).toBe('PINK');

    const cc = DELHI_MAP.lines.find((l) => l.id === 'PINK')!;
    expect(cc.stations).toHaveLength(42);
    expect(DELHI_MAP.hqCandidates).toHaveLength(6);
    for (const hq of DELHI_MAP.hqCandidates) {
      expect(cc.stations, `HQ ${hq} sits on the Pink Line ring`).toContain(hq);
      expect(DELHI_MAP.stations[hq]?.isCell).toBe(true);
    }

    for (const zone of DELHI_MAP.zones) {
      expect([3, 4]).toContain(zone.stations.length);
      for (const stId of zone.stations) {
        const st = DELHI_MAP.stations[stId];
        expect(st?.isCell, `Delhi zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }
    for (const id of graph.cellIds) expect(DELHI_MAP.stations[id].deed, `${id} has a deed`).toBeDefined();

    // Every non-loop line ends on the loop or at an interchange — the engine has no dead-end turnback
    for (const line of DELHI_MAP.lines.filter((l) => !l.isLoop)) {
      for (const end of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const servedBy = DELHI_MAP.lines.filter((l) => l.stations.includes(end));
        expect(servedBy.length, `${line.id} terminus ${end} is an interchange`).toBeGreaterThan(1);
      }
    }
  });

  it('keeps every Delhi station out of the Yamuna', () => {
    for (const river of DELHI_MAP.waterways) {
      for (const st of Object.values(DELHI_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          minDist = Math.min(minDist, segDist(st.x, st.z, ax, az, bx, bz));
        }
        expect(minDist, `Delhi station ${st.id} sits on ${river.id} (dist=${minDist.toFixed(2)})`).toBeGreaterThan(
          river.width * 0.5
        );
      }
    }
    for (const st of Object.values(DELHI_MAP.stations)) {
      const body = (DELHI_MAP.waterBodies ?? []).find((wb) => pointInPoly(st.x, st.z, wb.polygon));
      if (body) {
        const onIsland = (DELHI_MAP.islands ?? []).some((isl) => pointInPoly(st.x, st.z, isl.polygon));
        expect(onIsland, `Delhi station ${st.id} is submerged in ${body.id}`).toBe(true);
      }
    }
  });

  it('keeps every Delhi node clear of other nodes and of foreign tracks (readability nudges)', () => {
    const st = DELHI_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(DELHI_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz), `${id} nudge stays a small readability allowance`).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of DELHI_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of DELHI_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on the ${line.id} track (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 46 Delhi cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(DELHI_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Delhi ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(DELHI_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(DELHI_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Delhi match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: DELHI_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: DELHI_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: DELHI_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: DELHI_MAP }),
    ];
    const session = new GameSession({
      map: DELHI_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 20260308,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: DELHI_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    // ISS-051: the ranking keeps each HQ's station id so result screens can localize it
    for (const entry of replay.ranking) {
      const hq = finalState.players[entry.playerIndex!].hqStationId;
      expect(entry.hqStationId).toBe(hq ?? undefined);
    }
    const rebuilt = reconstructReplayState(replay, DELHI_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

/**
 * ISS-044: water features added for the look of the map (Seoul: Jungnangcheon, Tancheon,
 * Seokchon Lake; Tokyo: Imperial Palace moat, Shinobazu Pond) must leave readable land around
 * every station, not just keep it dry: cells >= 0.55 and dots >= 0.33 from the water's edge.
 */
describe('Added water features keep stations readable (ISS-044)', () => {
  const segDist = (px: number, pz: number, [ax, az]: [number, number], [bx, bz]: [number, number]) => {
    const dx = bx - ax;
    const dz = bz - az;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1e-9)));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };
  const inPoly = (px: number, pz: number, poly: [number, number][]) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i];
      const [xj, zj] = poly[j];
      if (zi > pz !== zj > pz && px < ((xj - xi) * (pz - zi)) / (zj - zi) + xi) inside = !inside;
    }
    return inside;
  };

  const cases = [
    { map: SEOUL_MAP, waterways: ['jungnangcheon', 'tancheon'], bodies: ['seokchon-lake'] },
    { map: TOKYO_MAP, waterways: ['imperial-palace-moat'], bodies: ['shinobazu-pond'] },
    { map: MEXICOCITY_MAP, waterways: [], bodies: ['lago_chapultepec', 'lago_mayor'] },
  ];

  for (const { map, waterways, bodies } of cases) {
    it(`${map.id}: stations keep clear land around ${[...waterways, ...bodies].join(', ')}`, () => {
      const tooClose: string[] = [];
      for (const st of Object.values(map.stations)) {
        const need = st.isCell ? 0.55 : 0.33;
        for (const id of waterways) {
          const w = map.waterways.find((r) => r.id === id)!;
          let d = Infinity;
          for (let i = 0; i < w.points.length - 1; i++) d = Math.min(d, segDist(st.x, st.z, w.points[i], w.points[i + 1]));
          if (d - w.width / 2 < need) tooClose.push(`${st.id} ~ ${id} (${(d - w.width / 2).toFixed(2)})`);
        }
        for (const id of bodies) {
          const poly = map.waterBodies!.find((b) => b.id === id)!.polygon;
          let d = Infinity;
          for (let i = 0; i < poly.length; i++) d = Math.min(d, segDist(st.x, st.z, poly[i], poly[(i + 1) % poly.length]));
          if (inPoly(st.x, st.z, poly) || d < need) tooClose.push(`${st.id} ~ ${id} (${d.toFixed(2)})`);
        }
      }
      expect(tooClose).toEqual([]);
    });
  }
});

describe('Madrid Map (Línea 6 Circular + 9 Lines) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };

  it('has 42 playable cells, 31 dots, 12 zones, 32 cards, Línea 6 loop with HQs on it, and zero stations in water', () => {
    const graph = new MapGraph(MADRID_MAP);
    expect(graph.cellIds).toHaveLength(42);
    expect(Object.keys(MADRID_MAP.stations)).toHaveLength(73);
    expect(MADRID_MAP.zones).toHaveLength(12);
    expect(MADRID_MAP.cards).toHaveLength(32);
    expect(MADRID_MAP.hqCandidates).toHaveLength(6);

    const loop = MADRID_MAP.lines.find((l) => l.id === MADRID_MAP.loopLineId)!;
    expect(loop.isLoop).toBe(true);
    for (const hq of MADRID_MAP.hqCandidates) {
      expect(loop.stations).toContain(hq);
      expect(MADRID_MAP.stations[hq]?.deed?.kind).toBe('street');
    }

    // Every non-loop line ends on the loop or at an interchange
    for (const line of MADRID_MAP.lines) {
      if (line.isLoop) continue;
      for (const endId of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const serving = MADRID_MAP.lines.filter((l) => l.stations.includes(endId));
        expect(serving.length, `Madrid terminus ${endId} on ${line.id} must be an interchange`).toBeGreaterThanOrEqual(2);
      }
    }

    for (const zone of MADRID_MAP.zones) {
      for (const stId of zone.stations) {
        const st = MADRID_MAP.stations[stId];
        expect(st?.isCell, `Madrid zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }

    for (const river of MADRID_MAP.waterways) {
      const halfWidth = river.width * 0.5;
      for (const st of Object.values(MADRID_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          minDist = Math.min(minDist, segDist(st.x, st.z, ax, az, bx, bz));
        }
        expect(minDist, `Madrid station ${st.id} sits on ${river.name}`).toBeGreaterThan(halfWidth);
      }
    }
  });

  it('keeps whole-map readability spacing and nudge limits clean', () => {
    const st = MADRID_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(MADRID_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz)).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of MADRID_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of MADRID_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on ${line.id} (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 42 Madrid cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(MADRID_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Madrid ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(MADRID_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(MADRID_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Madrid match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: MADRID_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: MADRID_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: MADRID_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: MADRID_MAP }),
    ];
    const session = new GameSession({
      map: MADRID_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 19191017,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: MADRID_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    for (const entry of replay.ranking) {
      const hq = finalState.players[entry.playerIndex!].hqStationId;
      expect(entry.hqStationId).toBe(hq ?? undefined);
    }
    const rebuilt = reconstructReplayState(replay, MADRID_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('New York Map (7 · G · A/C stitched ring + 6 Lines & Ferry) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };

  it('has 44 playable cells, 15 dots, 12 zones, 32 cards, the stitched ring with HQs on it, and zero stations in water', () => {
    const graph = new MapGraph(NEWYORK_MAP);
    expect(graph.cellIds).toHaveLength(44);
    expect(Object.keys(NEWYORK_MAP.stations)).toHaveLength(59);
    expect(NEWYORK_MAP.zones).toHaveLength(12);
    expect(NEWYORK_MAP.cards).toHaveLength(32);
    expect(NEWYORK_MAP.hqCandidates).toHaveLength(6);

    const loop = NEWYORK_MAP.lines.find((l) => l.id === NEWYORK_MAP.loopLineId)!;
    expect(loop.isLoop).toBe(true);
    for (const hq of NEWYORK_MAP.hqCandidates) {
      expect(loop.stations).toContain(hq);
      expect(NEWYORK_MAP.stations[hq]?.deed?.kind).toBe('street');
    }

    // Every non-loop line ends on the loop or at an interchange
    for (const line of NEWYORK_MAP.lines) {
      if (line.isLoop) continue;
      for (const endId of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const serving = NEWYORK_MAP.lines.filter((l) => l.stations.includes(endId));
        expect(serving.length, `New York terminus ${endId} on ${line.id} must be an interchange`).toBeGreaterThanOrEqual(2);
      }
    }

    for (const zone of NEWYORK_MAP.zones) {
      for (const stId of zone.stations) {
        const st = NEWYORK_MAP.stations[stId];
        expect(st?.isCell, `New York zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }

    for (const river of NEWYORK_MAP.waterways) {
      const halfWidth = river.width * 0.5;
      for (const st of Object.values(NEWYORK_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          minDist = Math.min(minDist, segDist(st.x, st.z, ax, az, bx, bz));
        }
        expect(minDist, `New York station ${st.id} sits on ${river.name}`).toBeGreaterThan(halfWidth);
      }
    }
  });

  it('draws the stitched ring in its three real lines, joined at official transfer complexes', () => {
    const ring = NEWYORK_MAP.lines.find((l) => l.id === NEWYORK_MAP.loopLineId)!;
    expect(ring.segments?.map((s) => [s.id, s.from, s.color])).toEqual([
      ['seg7', 'times_sq', '#B933AD'],
      ['segG', 'court_sq', '#6CBE45'],
      ['segAC', 'hoyt_schermerhorn', '#2F6FD6'],
    ]);
    const starts = ring.segments!.map((s) => ring.stations.indexOf(s.from));
    expect(starts.every((i) => i >= 0)).toBe(true);
    expect([...starts].sort((a, b) => a - b)).toEqual(starts);
    // Joints are playable cells (MTA transfer complexes), never omitted dots
    for (const s of ring.segments!) expect(NEWYORK_MAP.stations[s.from]?.isCell, `joint ${s.from}`).toBe(true);
  });

  it('keeps whole-map readability spacing and nudge limits clean', () => {
    const st = NEWYORK_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(NEWYORK_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz)).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of NEWYORK_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of NEWYORK_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on ${line.id} (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 44 New York cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(NEWYORK_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `New York ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(NEWYORK_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(NEWYORK_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI New York match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: NEWYORK_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: NEWYORK_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: NEWYORK_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: NEWYORK_MAP }),
    ];
    const session = new GameSession({
      map: NEWYORK_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 19040927,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: NEWYORK_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    for (const entry of replay.ranking) {
      const hq = finalState.players[entry.playerIndex!].hqStationId;
      expect(entry.hqStationId).toBe(hq ?? undefined);
    }
    const rebuilt = reconstructReplayState(replay, NEWYORK_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('Mexico City Map (Lines 7 · 6 · 5 · 9 stitched ring + 6 Lines) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };

  it('has 45 playable cells, 36 dots, 13 zones, 32 cards, the stitched ring with HQs on it, and zero stations in water', () => {
    const graph = new MapGraph(MEXICOCITY_MAP);
    expect(graph.cellIds).toHaveLength(45);
    expect(Object.keys(MEXICOCITY_MAP.stations)).toHaveLength(81);
    expect(MEXICOCITY_MAP.zones).toHaveLength(13);
    expect(MEXICOCITY_MAP.cards).toHaveLength(32);
    expect(MEXICOCITY_MAP.hqCandidates).toHaveLength(6);

    const loop = MEXICOCITY_MAP.lines.find((l) => l.id === MEXICOCITY_MAP.loopLineId)!;
    expect(loop.isLoop).toBe(true);
    for (const hq of MEXICOCITY_MAP.hqCandidates) {
      expect(loop.stations).toContain(hq);
      expect(MEXICOCITY_MAP.stations[hq]?.deed?.kind).toBe('street');
    }

    // Every non-loop line ends on the loop or at an interchange
    for (const line of MEXICOCITY_MAP.lines) {
      if (line.isLoop) continue;
      for (const endId of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const serving = MEXICOCITY_MAP.lines.filter((l) => l.stations.includes(endId));
        expect(serving.length, `Mexico City terminus ${endId} on ${line.id} must be an interchange`).toBeGreaterThanOrEqual(2);
      }
    }

    for (const zone of MEXICOCITY_MAP.zones) {
      for (const stId of zone.stations) {
        const st = MEXICOCITY_MAP.stations[stId];
        expect(st?.isCell, `Mexico City zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }

    for (const river of MEXICOCITY_MAP.waterways) {
      const halfWidth = river.width * 0.5;
      for (const st of Object.values(MEXICOCITY_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          minDist = Math.min(minDist, segDist(st.x, st.z, ax, az, bx, bz));
        }
        expect(minDist, `Mexico City station ${st.id} sits on ${river.name}`).toBeGreaterThan(halfWidth);
      }
    }
    expect(MEXICOCITY_MAP.waterBodies?.map((b) => b.id)).toEqual(['lago_chapultepec', 'lago_mayor']);
  });

  it('draws the stitched ring in its four real lines, joined at official transfer stations', () => {
    const ring = MEXICOCITY_MAP.lines.find((l) => l.id === MEXICOCITY_MAP.loopLineId)!;
    expect(ring.segments?.map((s) => [s.id, s.from, s.color])).toEqual([
      ['seg7', 'tacubaya', '#E46724'],
      ['seg6', 'el_rosario', '#CC0033'],
      ['seg5', 'instituto_petroleo', '#FDC100'],
      ['seg9', 'pantitlan', '#A0644E'],
    ]);
    const starts = ring.segments!.map((s) => ring.stations.indexOf(s.from));
    expect(starts.every((i) => i >= 0)).toBe(true);
    expect([...starts].sort((a, b) => a - b)).toEqual(starts);
    // Joints are playable cells (STC transfer stations), never omitted dots
    for (const s of ring.segments!) expect(MEXICOCITY_MAP.stations[s.from]?.isCell, `joint ${s.from}`).toBe(true);
  });

  it('keeps whole-map readability spacing and nudge limits clean', () => {
    const st = MEXICOCITY_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(MEXICOCITY_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz)).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of MEXICOCITY_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of MEXICOCITY_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on ${line.id} (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 45 Mexico City cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(MEXICOCITY_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Mexico City ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(MEXICOCITY_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(MEXICOCITY_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Mexico City match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: MEXICOCITY_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: MEXICOCITY_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: MEXICOCITY_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: MEXICOCITY_MAP }),
    ];
    const session = new GameSession({
      map: MEXICOCITY_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 19690904,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: MEXICOCITY_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    for (const entry of replay.ranking) {
      const hq = finalState.players[entry.playerIndex!].hqStationId;
      expect(entry.hqStationId).toBe(hq ?? undefined);
    }
    const rebuilt = reconstructReplayState(replay, MEXICOCITY_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('walkToNearestKind reaches target kind without spinning on loops (ISS-057)', () => {
  const ALL_MAPS = [
    SEOUL_MAP,
    TOKYO_MAP,
    BEIJING_MAP,
    MOSCOW_MAP,
    SINGAPORE_MAP,
    LONDON_MAP,
    BERLIN_MAP,
    DELHI_MAP,
    MADRID_MAP,
  ];

  for (const map of ALL_MAPS) {
    it(`${map.id}: reaches a hub and a landmark from every cell in both CW and CCW`, () => {
      for (const dir of ['cw', 'ccw'] as const) {
        const graph = new MapGraph(map, dir);
        for (const cellId of graph.cellIds) {
          const arms = graph.getValidOutgoingArms(cellId);
          const arm = arms[0];
          for (const kind of ['hub', 'landmark'] as const) {
            const res = graph.walkToNearestKind(cellId, arm.lineId, arm.dir, kind);
            expect(
              map.stations[res.stopStationId]?.deed?.kind,
              `${map.id} (${dir}) ${cellId} -> nearest ${kind} landed on ${res.stopStationId}`
            ).toBe(kind);
            expect(res.path.length, `${map.id} (${dir}) ${cellId} -> ${kind} should not loop`).toBeGreaterThan(1);
            expect(res.path.length, `${map.id} (${dir}) ${cellId} -> ${kind} path too long`).toBeLessThan(80);
            expect(res.path[0]).toBe(cellId);
            expect(res.path[res.path.length - 1]).toBe(res.stopStationId);
          }
        }
      }
    });
  }
});

describe('Bangkok Map (MRT Blue Line loop + tail, BTS, ARL & river boat) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };

  it('has 45 playable cells, 17 dots, 13 zones, 32 cards, a 32-stop loop with HQs on it, and zero stations in water', () => {
    const graph = new MapGraph(BANGKOK_MAP);
    expect(graph.cellIds).toHaveLength(45);
    expect(Object.keys(BANGKOK_MAP.stations)).toHaveLength(62);
    expect(BANGKOK_MAP.zones).toHaveLength(13);
    expect(BANGKOK_MAP.cards).toHaveLength(32);
    expect(BANGKOK_MAP.hqCandidates).toHaveLength(6);

    const loop = BANGKOK_MAP.lines.find((l) => l.id === BANGKOK_MAP.loopLineId)!;
    expect(loop.isLoop).toBe(true);
    expect(loop.stations).toHaveLength(32);
    expect(BANGKOK_MAP.lines.filter((l) => l.isLoop)).toHaveLength(1);
    for (const hq of BANGKOK_MAP.hqCandidates) {
      expect(loop.stations).toContain(hq);
      expect(BANGKOK_MAP.stations[hq]?.deed?.kind).toBe('street');
    }

    // The ρ-shaped Blue Line: the tail leaves the loop at Tha Phra and meets BTS Silom at Bang Wa
    const tail = BANGKOK_MAP.lines.find((l) => l.id === 'BLT')!;
    expect(tail.stations[0]).toBe('tha_phra');
    expect(tail.stations[tail.stations.length - 1]).toBe('bang_wa');
    expect(loop.stations).toContain('tha_phra');

    // Every non-loop line ends on the loop or at an interchange
    for (const line of BANGKOK_MAP.lines) {
      if (line.isLoop) continue;
      for (const endId of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const serving = BANGKOK_MAP.lines.filter((l) => l.stations.includes(endId));
        expect(serving.length, `Bangkok terminus ${endId} on ${line.id} must be an interchange`).toBeGreaterThanOrEqual(2);
      }
    }

    for (const zone of BANGKOK_MAP.zones) {
      expect(zone.stations).toHaveLength(3);
      for (const stId of zone.stations) {
        const st = BANGKOK_MAP.stations[stId];
        expect(st?.isCell, `Bangkok zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }

    for (const river of BANGKOK_MAP.waterways) {
      const halfWidth = river.width * 0.5;
      for (const st of Object.values(BANGKOK_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          minDist = Math.min(minDist, segDist(st.x, st.z, ax, az, bx, bz));
        }
        expect(minDist, `Bangkok station ${st.id} sits on ${river.name}`).toBeGreaterThan(halfWidth);
      }
    }
  });

  it('keeps whole-map readability spacing and nudge limits clean', () => {
    const st = BANGKOK_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(BANGKOK_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz)).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of BANGKOK_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of BANGKOK_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on ${line.id} (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 45 Bangkok cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(BANGKOK_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Bangkok ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(BANGKOK_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(BANGKOK_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Bangkok match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: BANGKOK_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: BANGKOK_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: BANGKOK_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: BANGKOK_MAP }),
    ];
    const session = new GameSession({
      map: BANGKOK_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 20040703,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: BANGKOK_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    for (const entry of replay.ranking) {
      const hq = finalState.players[entry.playerIndex!].hqStationId;
      expect(entry.hqStationId).toBe(hq ?? undefined);
    }
    const rebuilt = reconstructReplayState(replay, BANGKOK_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('Paris Map (Lines 2 + 6 ring, Lines 1, 3, 4, 5, 10, 14 & the Seine) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };
  const inPoly = (x: number, z: number, poly: [number, number][]) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i];
      const [xj, zj] = poly[j];
      if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-12) + xi) inside = !inside;
    }
    return inside;
  };

  it('has 46 playable cells, 60 dots, 13 zones, 32 cards, a 49-stop ring with HQs on it, and zero stations in the Seine', () => {
    const graph = new MapGraph(PARIS_MAP);
    expect(graph.cellIds).toHaveLength(46);
    expect(Object.keys(PARIS_MAP.stations)).toHaveLength(106);
    expect(PARIS_MAP.zones).toHaveLength(13);
    expect(PARIS_MAP.cards).toHaveLength(32);
    expect(PARIS_MAP.hqCandidates).toHaveLength(6);

    const ring = PARIS_MAP.lines.find((l) => l.id === PARIS_MAP.loopLineId)!;
    expect(ring.isLoop).toBe(true);
    expect(ring.stations).toHaveLength(49);
    expect(PARIS_MAP.lines.filter((l) => l.isLoop)).toHaveLength(1);
    for (const hq of PARIS_MAP.hqCandidates) {
      expect(ring.stations).toContain(hq);
      expect(PARIS_MAP.stations[hq]?.deed?.kind).toBe('street');
    }
    // Stitched at the only two Line 2 / Line 6 joints
    expect(ring.segments?.map((s) => s.from)).toEqual(['etoile', 'nation']);

    // Every non-loop line ends on the ring or at an interchange
    for (const line of PARIS_MAP.lines) {
      if (line.isLoop) continue;
      for (const endId of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const serving = PARIS_MAP.lines.filter((l) => l.stations.includes(endId));
        expect(serving.length, `Paris terminus ${endId} on ${line.id} must be an interchange`).toBeGreaterThanOrEqual(2);
      }
    }

    // 12 three-station zones and the four-station top zone
    expect(PARIS_MAP.zones.map((z) => z.stations.length)).toEqual([3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4]);
    for (const zone of PARIS_MAP.zones) {
      for (const stId of zone.stations) {
        const st = PARIS_MAP.stations[stId];
        expect(st?.isCell, `Paris zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }
    // Distance from the French edition of the original game: its four railway stations are not hubs
    const hubs = Object.values(PARIS_MAP.stations).filter((s) => s.deed?.kind === 'hub').map((s) => s.id);
    expect(hubs.sort()).toEqual(['chatelet', 'etoile', 'gare_d_austerlitz', 'gare_de_l_est']);

    // No station in the Seine unless it stands on an island; Cité stands on the Île de la Cité
    const islands = PARIS_MAP.islands ?? [];
    for (const st of Object.values(PARIS_MAP.stations)) {
      const wet = (PARIS_MAP.waterBodies ?? []).some((wb) => inPoly(st.x, st.z, wb.polygon));
      if (wet) {
        expect(islands.some((isl) => inPoly(st.x, st.z, isl.polygon)), `Paris station ${st.id} is in the Seine`).toBe(true);
      }
    }
    const cite = PARIS_MAP.stations.cite;
    expect(inPoly(cite.x, cite.z, islands.find((i) => i.id === 'ile_de_la_cite')!.polygon)).toBe(true);
  });

  it('keeps whole-map readability spacing and nudge limits clean', () => {
    const st = PARIS_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(PARIS_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz)).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of PARIS_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of PARIS_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on ${line.id} (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 46 Paris cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(PARIS_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Paris ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(PARIS_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(PARIS_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Paris match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: PARIS_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: PARIS_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: PARIS_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: PARIS_MAP }),
    ];
    const session = new GameSession({
      map: PARIS_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 19000719,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: PARIS_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    for (const entry of replay.ranking) {
      const hq = finalState.players[entry.playerIndex!].hqStationId;
      expect(entry.hqStationId).toBe(hq ?? undefined);
    }
    const rebuilt = reconstructReplayState(replay, PARIS_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('Riyadh Map (Blue · Orange · Purple stitched ring + Red & Green Lines) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };

  it('has 42 playable cells, 9 dots, 12 zones, 32 cards, the stitched ring with HQs on it, and zero stations in water', () => {
    const graph = new MapGraph(RIYADH_MAP);
    expect(graph.cellIds).toHaveLength(42);
    expect(Object.keys(RIYADH_MAP.stations)).toHaveLength(51);
    expect(RIYADH_MAP.zones).toHaveLength(12);
    expect(RIYADH_MAP.cards).toHaveLength(32);
    expect(RIYADH_MAP.hqCandidates).toHaveLength(6);

    const loop = RIYADH_MAP.lines.find((l) => l.id === RIYADH_MAP.loopLineId)!;
    expect(loop.isLoop).toBe(true);
    for (const hq of RIYADH_MAP.hqCandidates) {
      expect(loop.stations).toContain(hq);
      expect(RIYADH_MAP.stations[hq]?.deed?.kind).toBe('street');
    }

    // Every non-loop line ends on the loop or at an interchange
    for (const line of RIYADH_MAP.lines) {
      if (line.isLoop) continue;
      for (const endId of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const serving = RIYADH_MAP.lines.filter((l) => l.stations.includes(endId));
        expect(serving.length, `Riyadh terminus ${endId} on ${line.id} must be an interchange`).toBeGreaterThanOrEqual(2);
      }
    }

    for (const zone of RIYADH_MAP.zones) {
      for (const stId of zone.stations) {
        const st = RIYADH_MAP.stations[stId];
        expect(st?.isCell, `Riyadh zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }

    for (const river of RIYADH_MAP.waterways) {
      const halfWidth = river.width * 0.5;
      for (const st of Object.values(RIYADH_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          minDist = Math.min(minDist, segDist(st.x, st.z, ax, az, bx, bz));
        }
        expect(minDist, `Riyadh station ${st.id} sits on ${river.name}`).toBeGreaterThan(halfWidth);
      }
    }
    // Riyadh has no surface water: the wadis are dry
    expect(RIYADH_MAP.waterways).toEqual([]);
    expect(RIYADH_MAP.waterBodies ?? []).toEqual([]);
  });

  it('draws the stitched ring in its three real lines plus the shared Purple · Yellow track', () => {
    const ring = RIYADH_MAP.lines.find((l) => l.id === RIYADH_MAP.loopLineId)!;
    expect(ring.segments?.map((s) => [s.id, s.from])).toEqual([
      ['blue', 'kafd'],
      ['orange', 'qasr_al_hokm'],
      ['purple', 'an_naseem'],
      ['purple_yellow', 'sabic'],
    ]);
    const starts = ring.segments!.map((s) => ring.stations.indexOf(s.from));
    expect(starts.every((i) => i >= 0)).toBe(true);
    expect([...starts].sort((a, b) => a - b)).toEqual(starts);
    // The three line joints are playable interchange cells; the shared-track stretch starts at SABIC
    for (const id of ['kafd', 'qasr_al_hokm', 'an_naseem']) {
      expect(RIYADH_MAP.stations[id]?.isCell, `joint ${id}`).toBe(true);
      expect(RIYADH_MAP.stations[id]?.deed?.kind, `joint ${id}`).toBe('hub');
    }
    // Sponsor-named stations (banks, SABIC) never carry a deed
    for (const id of ['alinma', 'albilad', 'sabic']) expect(RIYADH_MAP.stations[id]?.isCell, id).toBe(false);
  });

  it('keeps whole-map readability spacing and nudge limits clean', () => {
    const st = RIYADH_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(RIYADH_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz)).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of RIYADH_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of RIYADH_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on ${line.id} (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 42 Riyadh cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(RIYADH_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Riyadh ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(RIYADH_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(RIYADH_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Riyadh match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: RIYADH_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: RIYADH_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: RIYADH_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: RIYADH_MAP }),
    ];
    const session = new GameSession({
      map: RIYADH_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 20241201,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: RIYADH_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    for (const entry of replay.ranking) {
      const hq = finalState.players[entry.playerIndex!].hqStationId;
      expect(entry.hqStationId).toBe(hq ?? undefined);
    }
    const rebuilt = reconstructReplayState(replay, RIYADH_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('Cairo Map (east loop + Nile ring, Line 3 link & Ring Road BRT) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };
  const inPoly = (x: number, z: number, poly: [number, number][]) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i];
      const [xj, zj] = poly[j];
      if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-12) + xi) inside = !inside;
    }
    return inside;
  };

  it('has 47 playable cells, 17 dots, 13 zones, 32 cards, the east loop with HQs on it, and no station in the Nile', () => {
    const graph = new MapGraph(CAIRO_MAP);
    expect(graph.cellIds).toHaveLength(47);
    expect(Object.keys(CAIRO_MAP.stations)).toHaveLength(64);
    expect(CAIRO_MAP.zones).toHaveLength(13);
    expect(CAIRO_MAP.cards).toHaveLength(32);
    expect(CAIRO_MAP.hqCandidates).toHaveLength(6);

    const loop = CAIRO_MAP.lines.find((l) => l.id === CAIRO_MAP.loopLineId)!;
    expect(loop.id).toBe('EAST');
    expect(loop.isLoop).toBe(true);
    for (const hq of CAIRO_MAP.hqCandidates) {
      expect(loop.stations).toContain(hq);
      expect(CAIRO_MAP.stations[hq]?.deed?.kind).toBe('street');
    }

    // Every non-loop line ends on a loop or at an interchange
    for (const line of CAIRO_MAP.lines) {
      if (line.isLoop) continue;
      for (const endId of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const serving = CAIRO_MAP.lines.filter((l) => l.stations.includes(endId));
        expect(serving.length, `Cairo terminus ${endId} on ${line.id} must be an interchange`).toBeGreaterThanOrEqual(2);
      }
    }

    for (const zone of CAIRO_MAP.zones) {
      for (const stId of zone.stations) {
        const st = CAIRO_MAP.stations[stId];
        expect(st?.isCell, `Cairo zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }

    // The Nile is one water body with Gezira and Roda as islands; a station in the river must
    // stand on an island (Opera and Safaa Hegazy on Gezira)
    expect(CAIRO_MAP.waterways).toEqual([]);
    expect(CAIRO_MAP.waterBodies?.map((b) => b.id)).toEqual(['nile']);
    const islands = CAIRO_MAP.islands ?? [];
    expect(islands.map((i) => i.id)).toEqual(['gezira', 'roda']);
    for (const st of Object.values(CAIRO_MAP.stations)) {
      const wet = (CAIRO_MAP.waterBodies ?? []).some((wb) => inPoly(st.x, st.z, wb.polygon));
      if (wet) {
        expect(islands.some((isl) => inPoly(st.x, st.z, isl.polygon)), `Cairo station ${st.id} is in the Nile`).toBe(true);
      }
    }
    const gezira = islands.find((i) => i.id === 'gezira')!.polygon;
    for (const id of ['opera', 'safaa_hegazy']) {
      const st = CAIRO_MAP.stations[id];
      expect(inPoly(st.x, st.z, gezira), `${id} on Gezira`).toBe(true);
    }
  });

  it('stitches the east loop from Line 3, the LRT and the monorail, the Nile ring from Lines 3, 1 and 2, and tags each mode', () => {
    const east = CAIRO_MAP.lines.find((l) => l.id === 'EAST')!;
    const nile = CAIRO_MAP.lines.find((l) => l.id === 'NILE')!;
    expect(nile.isLoop).toBe(true);
    expect(east.segments?.map((s) => [s.id, s.from, s.mode])).toEqual([
      ['east_l3', 'stadium', 'metro'],
      ['east_lrt', 'adly_mansour', 'lrt'],
      ['east_monorail', 'arts_culture', 'monorail'],
    ]);
    expect(nile.segments?.map((s) => [s.id, s.from, s.mode])).toEqual([
      ['nile_l3', 'cairo_university', 'metro'],
      ['nile_l1', 'nasser', 'metro'],
      ['nile_l2', 'al_shohadaa', 'metro'],
    ]);
    for (const line of [east, nile]) {
      const starts = line.segments!.map((s) => line.stations.indexOf(s.from));
      expect(starts.every((i) => i >= 0)).toBe(true);
      expect([...starts].sort((a, b) => a - b)).toEqual(starts);
    }
    expect(CAIRO_MAP.lines.find((l) => l.id === 'L3')?.mode).toBe('metro');
    expect(CAIRO_MAP.lines.find((l) => l.id === 'BRT')?.mode).toBe('brt');

    // Line 3 joins the loops at Nasser and Cairo Stadium; the BRT crosses the east loop
    const l3 = CAIRO_MAP.lines.find((l) => l.id === 'L3')!;
    expect([l3.stations[0], l3.stations[l3.stations.length - 1]]).toEqual(['nasser', 'stadium']);
    const brt = CAIRO_MAP.lines.find((l) => l.id === 'BRT')!;
    expect([brt.stations[0], brt.stations[brt.stations.length - 1]]).toEqual(['adly_mansour', 'one_ninety']);
    for (const id of ['sadat', 'al_shohadaa', 'stadium', 'adly_mansour']) {
      expect(CAIRO_MAP.stations[id]?.deed?.kind, `hub ${id}`).toBe('hub');
    }
    for (const id of ['opera', 'cbd']) expect(CAIRO_MAP.stations[id]?.deed?.kind, `landmark ${id}`).toBe('landmark');
  });

  it('keeps whole-map readability spacing and nudge limits clean', () => {
    const st = CAIRO_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(CAIRO_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz)).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of CAIRO_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of CAIRO_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on ${line.id} (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 47 Cairo cells (CW & CCW) without dead-ends, and the Nile ring never traps a train', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(CAIRO_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Cairo ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(CAIRO_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(CAIRO_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }

      // With forced turns only, every departure state can get back onto the east loop: a stop at
      // Nasser leaves the Nile ring on Line 3 (a Sadat – Nasser chord would turn it back in)
      const key = (c: string, l: string, d: number) => `${c}|${l}|${d}`;
      const edges = new Map<string, string[]>();
      const stack = graph.cellIds.flatMap((c) => graph.getValidOutgoingArms(c).map((a) => key(c, a.lineId, a.dir)));
      while (stack.length) {
        const s = stack.pop()!;
        if (edges.has(s)) continue;
        const [c, l, d] = s.split('|');
        const out: string[] = [];
        for (let steps = 2; steps <= 12; steps++) {
          const w = graph.walk(c, l, Number(d) as 1 | -1, steps);
          out.push(key(w.stopStationId, w.nextLineId, w.nextDir));
        }
        edges.set(s, out);
        stack.push(...out);
      }
      const home = new Set([...edges.keys()].filter((s) => s.split('|')[1] === 'EAST'));
      let grew = true;
      while (grew) {
        grew = false;
        for (const [s, out] of edges) {
          if (!home.has(s) && out.some((o) => home.has(o))) {
            home.add(s);
            grew = true;
          }
        }
      }
      const trapped = [...edges.keys()].filter((s) => !home.has(s));
      expect(trapped, `Cairo (${dir}) states that never return to the east loop`).toEqual([]);
    }
  });

  it('completes a full 4-AI Cairo match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: CAIRO_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: CAIRO_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: CAIRO_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: CAIRO_MAP }),
    ];
    const session = new GameSession({
      map: CAIRO_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 19870927,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: CAIRO_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    for (const entry of replay.ranking) {
      const hq = finalState.players[entry.playerIndex!].hqStationId;
      expect(entry.hqStationId).toBe(hq ?? undefined);
    }
    const rebuilt = reconstructReplayState(replay, CAIRO_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('Casablanca Map (Tram T1 · T2 · T4 stitched ring + T3, T4 & T2) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };
  const inPolygon = (x: number, z: number, poly: [number, number][]) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i];
      const [xj, zj] = poly[j];
      if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
    }
    return inside;
  };

  it('has 42 playable cells, 15 dots, 12 zones, 32 cards, a 36-stop ring with HQs on it, and every station on land', () => {
    const graph = new MapGraph(CASABLANCA_MAP);
    expect(graph.cellIds).toHaveLength(42);
    expect(Object.keys(CASABLANCA_MAP.stations)).toHaveLength(57);
    expect(CASABLANCA_MAP.zones).toHaveLength(12);
    expect(CASABLANCA_MAP.cards).toHaveLength(32);
    expect(CASABLANCA_MAP.hqCandidates).toHaveLength(6);

    const loop = CASABLANCA_MAP.lines.find((l) => l.id === CASABLANCA_MAP.loopLineId)!;
    expect(loop.isLoop).toBe(true);
    expect(loop.stations).toHaveLength(36);
    for (const hq of CASABLANCA_MAP.hqCandidates) {
      expect(loop.stations).toContain(hq);
      expect(CASABLANCA_MAP.stations[hq]?.deed?.kind).toBe('street');
    }

    // Every non-loop line ends on the loop or at an interchange
    for (const line of CASABLANCA_MAP.lines) {
      if (line.isLoop) continue;
      for (const endId of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const serving = CASABLANCA_MAP.lines.filter((l) => l.stations.includes(endId));
        expect(serving.length, `Casablanca terminus ${endId} on ${line.id} must be an interchange`).toBeGreaterThanOrEqual(2);
      }
    }

    for (const zone of CASABLANCA_MAP.zones) {
      for (const stId of zone.stations) {
        const st = CASABLANCA_MAP.stations[stId];
        expect(st?.isCell, `Casablanca zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }

    // The Atlantic and the port are one water body; no station (cell or dot) stands in it
    expect(CASABLANCA_MAP.waterways).toEqual([]);
    expect(CASABLANCA_MAP.waterBodies?.map((w) => w.id)).toEqual(['atlantic']);
    for (const body of CASABLANCA_MAP.waterBodies ?? []) {
      for (const st of Object.values(CASABLANCA_MAP.stations)) {
        expect(inPolygon(st.x, st.z, body.polygon), `Casablanca station ${st.id} sits in ${body.name}`).toBe(false);
      }
    }
  });

  it('draws the stitched ring as T1 · T2 · T4 and merges every tram interchange into one cell', () => {
    const ring = CASABLANCA_MAP.lines.find((l) => l.id === CASABLANCA_MAP.loopLineId)!;
    expect(ring.segments?.map((s) => [s.id, s.from])).toEqual([
      ['t1', 'okba'],
      ['t2', 'abdelmoumen'],
      ['t4', 'derb_milan'],
    ]);
    const starts = ring.segments!.map((s) => ring.stations.indexOf(s.from));
    expect(starts.every((i) => i >= 0)).toBe(true);
    expect([...starts].sort((a, b) => a - b)).toEqual(starts);
    // The three ring joints are hubs
    for (const id of ['okba', 'abdelmoumen', 'derb_milan']) {
      expect(CASABLANCA_MAP.stations[id]?.deed?.kind, `joint ${id}`).toBe('hub');
    }
    // The ten official correspondences, each one cell named "A · B" in full; off the ring joints
    // each is served by two lines
    const joints = ['okba', 'abdelmoumen', 'derb_milan'];
    const interchanges = [
      'okba', 'ibn_tachfine', 'ali_yaata', 'diouri', 'mohammed_v', 'abdelmoumen', 'derb_sultan', 'derb_milan',
      'driss_el_harti', 'victoire',
    ];
    for (const id of interchanges) {
      const st = CASABLANCA_MAP.stations[id];
      expect(st?.isCell, id).toBe(true);
      if (!joints.includes(id)) {
        expect(CASABLANCA_MAP.lines.filter((l) => l.stations.includes(id)).length, id).toBeGreaterThanOrEqual(2);
      }
      for (const loc of ['fr', 'ar'] as const) {
        expect(st.i18n?.[loc]?.fullName, `${id} ${loc}`).toContain(' · ');
      }
    }
  });

  it('keeps whole-map readability spacing and nudge limits clean', () => {
    const st = CASABLANCA_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(CASABLANCA_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz)).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of CASABLANCA_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of CASABLANCA_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on ${line.id} (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 42 Casablanca cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(CASABLANCA_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Casablanca ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(CASABLANCA_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(CASABLANCA_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Casablanca match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: CASABLANCA_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: CASABLANCA_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: CASABLANCA_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: CASABLANCA_MAP }),
    ];
    const session = new GameSession({
      map: CASABLANCA_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 20241201,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: CASABLANCA_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    for (const entry of replay.ranking) {
      const hq = finalState.players[entry.playerIndex!].hqStationId;
      expect(entry.hqStationId).toBe(hq ?? undefined);
    }
    const rebuilt = reconstructReplayState(replay, CASABLANCA_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('São Paulo Map (Lines 4 · 9 · 5 · 1 stitched ring + Lines 2, 3, 10 & 17) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };

  it('has 41 playable cells, 11 dots, 11 zones, 32 cards, the stitched ring with HQs on it, and zero stations in water', () => {
    const graph = new MapGraph(SAOPAULO_MAP);
    expect(graph.cellIds).toHaveLength(41);
    expect(Object.keys(SAOPAULO_MAP.stations)).toHaveLength(52);
    expect(SAOPAULO_MAP.zones).toHaveLength(11);
    expect(SAOPAULO_MAP.cards).toHaveLength(32);
    expect(SAOPAULO_MAP.hqCandidates).toHaveLength(6);

    const loop = SAOPAULO_MAP.lines.find((l) => l.id === SAOPAULO_MAP.loopLineId)!;
    expect(loop.isLoop).toBe(true);
    expect(loop.stations).toHaveLength(35);
    for (const hq of SAOPAULO_MAP.hqCandidates) {
      expect(loop.stations).toContain(hq);
      expect(SAOPAULO_MAP.stations[hq]?.deed?.kind).toBe('street');
    }

    // Every non-loop line ends on the loop or at an interchange
    for (const line of SAOPAULO_MAP.lines) {
      if (line.isLoop) continue;
      for (const endId of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const serving = SAOPAULO_MAP.lines.filter((l) => l.stations.includes(endId));
        expect(serving.length, `São Paulo terminus ${endId} on ${line.id} must be an interchange`).toBeGreaterThanOrEqual(2);
      }
    }

    for (const zone of SAOPAULO_MAP.zones) {
      for (const stId of zone.stations) {
        const st = SAOPAULO_MAP.stations[stId];
        expect(st?.isCell, `São Paulo zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }

    expect(SAOPAULO_MAP.waterways.map((w) => w.id)).toEqual(['pinheiros', 'tamanduatei']);
    for (const river of SAOPAULO_MAP.waterways) {
      const halfWidth = river.width * 0.5;
      for (const st of Object.values(SAOPAULO_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          minDist = Math.min(minDist, segDist(st.x, st.z, ax, az, bx, bz));
        }
        expect(minDist, `São Paulo station ${st.id} sits on ${river.name}`).toBeGreaterThan(halfWidth);
      }
    }
  });

  it('draws the stitched ring in its four real lines, joined at Luz, Pinheiros, Santo Amaro and Santa Cruz', () => {
    const ring = SAOPAULO_MAP.lines.find((l) => l.id === SAOPAULO_MAP.loopLineId)!;
    expect(ring.segments?.map((s) => [s.id, s.from])).toEqual([
      ['l4', 'luz'],
      ['l9', 'pinheiros'],
      ['l5', 'santo_amaro'],
      ['l1', 'santa_cruz'],
    ]);
    const starts = ring.segments!.map((s) => ring.stations.indexOf(s.from));
    expect(starts.every((i) => i >= 0)).toBe(true);
    expect([...starts].sort((a, b) => a - b)).toEqual(starts);
    for (const id of ['luz', 'pinheiros', 'santo_amaro', 'santa_cruz']) {
      expect(SAOPAULO_MAP.stations[id]?.isCell, `joint ${id}`).toBe(true);
    }
    // Anhangabaú, Trianon-Masp, Brigadeiro and Chucri Zaidan sit inside the ring
    const poly = ring.stations.map((id) => [SAOPAULO_MAP.stations[id].x, SAOPAULO_MAP.stations[id].z] as const);
    const inside = (x: number, z: number) => {
      let ins = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, zi] = poly[i];
        const [xj, zj] = poly[j];
        if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-12) + xi) ins = !ins;
      }
      return ins;
    };
    for (const id of ['anhangabau', 'trianon', 'brigadeiro', 'chucri_zaidan', 'vila_cordeiro']) {
      const st = SAOPAULO_MAP.stations[id];
      expect(inside(st.x, st.z), `${id} inside the ring`).toBe(true);
    }
    // Linha 2 is drawn in two parts so its Paraíso – Ana Rosa stretch beside Linha 1 is drawn once
    const l2 = SAOPAULO_MAP.lines.filter((l) => l.id === 'L2' || l.id === 'L2E');
    expect(l2.map((l) => [l.stations[0], l.stations[l.stations.length - 1]])).toEqual([
      ['paulista', 'paraiso'],
      ['ana_rosa', 'tamanduatei'],
    ]);
    expect(SAOPAULO_MAP.lines.find((l) => l.id === 'L17')?.mode).toBe('monorail');
    // Naming-rights subtitles never become a name: base names only
    for (const st of Object.values(SAOPAULO_MAP.stations)) {
      for (const sponsor of ['Claro', 'Casas Bahia', 'Pagbank', 'Sebrae', 'Unisa']) {
        expect(st.i18n?.pt?.name ?? '', st.id).not.toContain(sponsor);
        expect(st.i18n?.en?.name ?? '', st.id).not.toContain(sponsor);
      }
    }
  });

  it('keeps whole-map readability spacing and nudge limits clean', () => {
    const st = SAOPAULO_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(SAOPAULO_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz)).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of SAOPAULO_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of SAOPAULO_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on ${line.id} (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 41 São Paulo cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(SAOPAULO_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `São Paulo ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(SAOPAULO_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(SAOPAULO_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI São Paulo match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: SAOPAULO_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: SAOPAULO_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: SAOPAULO_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: SAOPAULO_MAP }),
    ];
    const session = new GameSession({
      map: SAOPAULO_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 20261202,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: SAOPAULO_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    for (const entry of replay.ranking) {
      const hq = finalState.players[entry.playerIndex!].hqStationId;
      expect(entry.hqStationId).toBe(hq ?? undefined);
    }
    const rebuilt = reconstructReplayState(replay, SAOPAULO_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});
describe('Sydney Map (Metro M1 · T9 · T3 · T6 stitched ring + T2, L1, T1 & F3) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };
  const inPolygon = (x: number, z: number, poly: [number, number][]) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, zi] = poly[i];
      const [xj, zj] = poly[j];
      if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
    }
    return inside;
  };

  it('has 48 playable cells, 34 dots, 13 zones, 32 cards and a 38-stop ring with HQs on it', () => {
    const graph = new MapGraph(SYDNEY_MAP);
    expect(graph.cellIds).toHaveLength(48);
    expect(Object.keys(SYDNEY_MAP.stations)).toHaveLength(82);
    expect(SYDNEY_MAP.zones).toHaveLength(13);
    expect(SYDNEY_MAP.cards).toHaveLength(32);
    expect(SYDNEY_MAP.hqCandidates).toHaveLength(6);

    const loop = SYDNEY_MAP.lines.find((l) => l.id === SYDNEY_MAP.loopLineId)!;
    expect(loop.isLoop).toBe(true);
    expect(loop.stations).toHaveLength(38);
    for (const hq of SYDNEY_MAP.hqCandidates) {
      expect(loop.stations).toContain(hq);
      expect(SYDNEY_MAP.stations[hq]?.deed?.kind).toBe('street');
    }

    // Every non-loop line ends on the loop or at an interchange
    for (const line of SYDNEY_MAP.lines) {
      if (line.isLoop) continue;
      for (const endId of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const serving = SYDNEY_MAP.lines.filter((l) => l.stations.includes(endId));
        expect(serving.length, `Sydney terminus ${endId} on ${line.id} must be an interchange`).toBeGreaterThanOrEqual(2);
      }
    }

    for (const zone of SYDNEY_MAP.zones) {
      for (const stId of zone.stations) {
        const st = SYDNEY_MAP.stations[stId];
        expect(st?.isCell, `Sydney zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }
  });

  it('keeps every station out of the harbour, except Cockatoo Island on its own island', () => {
    expect(SYDNEY_MAP.waterways).toEqual([]);
    expect(SYDNEY_MAP.waterBodies?.map((w) => w.id)).toEqual(['port_jackson', 'middle_harbour']);
    const onIsland = (x: number, z: number) => (SYDNEY_MAP.islands ?? []).some((isl) => inPolygon(x, z, isl.polygon));
    const cockatoo = SYDNEY_MAP.stations.cockatoo_island;
    expect(onIsland(cockatoo.x, cockatoo.z)).toBe(true);
    for (const body of SYDNEY_MAP.waterBodies ?? []) {
      for (const st of Object.values(SYDNEY_MAP.stations)) {
        if (!inPolygon(st.x, st.z, body.polygon)) continue;
        expect(onIsland(st.x, st.z), `Sydney station ${st.id} sits in ${body.name}`).toBe(true);
      }
    }
  });

  it('draws the stitched ring as M1 · T9 · T3 · T6 and tags light rail and ferry', () => {
    const ring = SYDNEY_MAP.lines.find((l) => l.id === SYDNEY_MAP.loopLineId)!;
    expect(ring.segments?.map((s) => [s.id, s.from])).toEqual([
      ['m1', 'bankstown'],
      ['t9', 'epping'],
      ['t3', 'strathfield'],
      ['t6', 'lidcombe'],
    ]);
    const starts = ring.segments!.map((s) => ring.stations.indexOf(s.from));
    expect(starts.every((i) => i >= 0)).toBe(true);
    expect([...starts].sort((a, b) => a - b)).toEqual(starts);
    expect(SYDNEY_MAP.lines.find((l) => l.id === 'L1')?.mode).toBe('lrt');
    expect(SYDNEY_MAP.lines.find((l) => l.id === 'F3')?.mode).toBe('ferry');
    // Barangaroo and Wynyard are one cell, where T1 and the F3 ferry meet the ring
    const barangaroo = SYDNEY_MAP.stations.barangaroo;
    expect(SYDNEY_MAP.lines.filter((l) => l.stations.includes('barangaroo')).map((l) => l.id).sort()).toEqual(['F3', 'RING', 'T1']);
    expect(barangaroo.i18n?.en?.fullName).toBe('Barangaroo · Wynyard');
  });

  it('keeps whole-map readability spacing and nudge limits clean', () => {
    const st = SYDNEY_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(SYDNEY_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz)).toBeLessThanOrEqual(limit + 1e-9);
    }

    const linesOf = new Map<string, Set<string>>();
    for (const line of SYDNEY_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }

    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of SYDNEY_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on ${line.id} (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 48 Sydney cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(SYDNEY_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Sydney ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(SYDNEY_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(SYDNEY_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Sydney match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: SYDNEY_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: SYDNEY_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: SYDNEY_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: SYDNEY_MAP }),
    ];
    const session = new GameSession({
      map: SYDNEY_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 20241201,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: SYDNEY_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    const rebuilt = reconstructReplayState(replay, SYDNEY_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('Santiago Map (L1·L4·L4A·L2 Ring + L3·L5·L6) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };

  it('has 42 playable cells, 22 dots, 12 zones, 32 cards, and the stitched ring with HQs on it', () => {
    const graph = new MapGraph(SANTIAGO_MAP);
    expect(graph.cellIds).toHaveLength(42);
    expect(Object.values(SANTIAGO_MAP.stations).filter((s) => !s.isCell)).toHaveLength(22);
    expect(SANTIAGO_MAP.zones).toHaveLength(12);
    expect(SANTIAGO_MAP.cards).toHaveLength(32);
    expect(SANTIAGO_MAP.cards.filter((c) => c.deck === 'news')).toHaveLength(16);
    expect(SANTIAGO_MAP.lines.filter((l) => l.isLoop).map((l) => l.id)).toEqual(['RING']);
    expect(SANTIAGO_MAP.loopLineId).toBe('RING');

    const ring = SANTIAGO_MAP.lines.find((l) => l.id === 'RING')!;
    expect(ring.stations).toHaveLength(39);
    expect(SANTIAGO_MAP.hqCandidates).toHaveLength(6);
    for (const hq of SANTIAGO_MAP.hqCandidates) {
      expect(ring.stations, `HQ ${hq} sits on the Santiago Ring`).toContain(hq);
      expect(SANTIAGO_MAP.stations[hq]?.isCell).toBe(true);
    }

    for (const zone of SANTIAGO_MAP.zones) {
      expect(zone.stations).toHaveLength(3);
      for (const stId of zone.stations) {
        const st = SANTIAGO_MAP.stations[stId];
        expect(st?.isCell, `Santiago zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }
    for (const id of graph.cellIds) expect(SANTIAGO_MAP.stations[id].deed, `${id} has a deed`).toBeDefined();

    for (const line of SANTIAGO_MAP.lines.filter((l) => !l.isLoop)) {
      for (const end of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const servedBy = SANTIAGO_MAP.lines.filter((l) => l.stations.includes(end));
        expect(servedBy.length, `${line.id} terminus ${end} is an interchange`).toBeGreaterThan(1);
      }
    }
  });

  it('keeps every Santiago station outside Río Mapocho', () => {
    for (const river of SANTIAGO_MAP.waterways) {
      for (const st of Object.values(SANTIAGO_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          minDist = Math.min(minDist, segDist(st.x, st.z, ax, az, bx, bz));
        }
        expect(minDist, `Santiago station ${st.id} sits on ${river.id} (dist=${minDist.toFixed(2)})`).toBeGreaterThan(
          river.width * 0.5
        );
      }
    }
  });

  it('keeps every Santiago node clear of other nodes and of foreign tracks', () => {
    const st = SANTIAGO_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(SANTIAGO_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz), `${id} nudge stays within limit`).toBeLessThanOrEqual(limit + 1e-9);
    }
    const linesOf = new Map<string, Set<string>>();
    for (const line of SANTIAGO_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }
    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of SANTIAGO_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on the ${line.id} track (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 42 Santiago cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(SANTIAGO_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Santiago ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(SANTIAGO_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(SANTIAGO_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Santiago match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: SANTIAGO_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: SANTIAGO_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: SANTIAGO_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: SANTIAGO_MAP }),
    ];
    const session = new GameSession({
      map: SANTIAGO_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 19750915,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: SANTIAGO_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    for (const entry of replay.ranking) {
      const hq = finalState.players[entry.playerIndex!].hqStationId;
      expect(entry.hqStationId).toBe(hq ?? undefined);
    }
    const rebuilt = reconstructReplayState(replay, SANTIAGO_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('Taipei Map (Y·A·O·G Ring + BL·R·G·BR) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };

  it('has 44 playable cells, 23 dots, 12 zones, 32 cards, and the stitched ring with HQs on it', () => {
    const graph = new MapGraph(TAIPEI_MAP);
    expect(graph.cellIds).toHaveLength(44);
    expect(Object.values(TAIPEI_MAP.stations).filter((s) => !s.isCell)).toHaveLength(23);
    expect(TAIPEI_MAP.zones).toHaveLength(12);
    expect(TAIPEI_MAP.cards).toHaveLength(32);
    expect(TAIPEI_MAP.cards.filter((c) => c.deck === 'news')).toHaveLength(16);
    expect(TAIPEI_MAP.lines.filter((l) => l.isLoop).map((l) => l.id)).toEqual(['RING']);
    expect(TAIPEI_MAP.loopLineId).toBe('RING');

    const ring = TAIPEI_MAP.lines.find((l) => l.id === 'RING')!;
    expect(ring.stations).toHaveLength(29);
    expect(TAIPEI_MAP.hqCandidates).toHaveLength(6);
    for (const hq of TAIPEI_MAP.hqCandidates) {
      expect(ring.stations, `HQ ${hq} sits on the Taipei Ring`).toContain(hq);
      expect(TAIPEI_MAP.stations[hq]?.isCell).toBe(true);
    }

    for (const zone of TAIPEI_MAP.zones) {
      // Guting·Gongguan (G) and Neihu (J) are four-station zones
      expect(zone.stations).toHaveLength(zone.id === 'G' || zone.id === 'J' ? 4 : 3);
      for (const stId of zone.stations) {
        const st = TAIPEI_MAP.stations[stId];
        expect(st?.isCell, `Taipei zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }
    for (const id of graph.cellIds) expect(TAIPEI_MAP.stations[id].deed, `${id} has a deed`).toBeDefined();

    for (const line of TAIPEI_MAP.lines.filter((l) => !l.isLoop)) {
      for (const end of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const servedBy = TAIPEI_MAP.lines.filter((l) => l.stations.includes(end));
        expect(servedBy.length, `${line.id} terminus ${end} is an interchange`).toBeGreaterThan(1);
      }
    }
  });

  it('keeps every Taipei station outside the Tamsui, Xindian, Keelung and Dahan rivers', () => {
    for (const river of TAIPEI_MAP.waterways) {
      for (const st of Object.values(TAIPEI_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          minDist = Math.min(minDist, segDist(st.x, st.z, ax, az, bx, bz));
        }
        expect(minDist, `Taipei station ${st.id} sits on ${river.id} (dist=${minDist.toFixed(2)})`).toBeGreaterThan(
          river.width * 0.5
        );
      }
    }
  });

  it('keeps every Taipei node clear of other nodes and of foreign tracks', () => {
    const st = TAIPEI_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(TAIPEI_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz), `${id} nudge stays within limit`).toBeLessThanOrEqual(limit + 1e-9);
    }
    const linesOf = new Map<string, Set<string>>();
    for (const line of TAIPEI_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }
    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of TAIPEI_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on the ${line.id} track (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 44 Taipei cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(TAIPEI_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Taipei ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(TAIPEI_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(TAIPEI_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Taipei match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: TAIPEI_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: TAIPEI_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: TAIPEI_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: TAIPEI_MAP }),
    ];
    const session = new GameSession({
      map: TAIPEI_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 19750915,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: TAIPEI_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    for (const entry of replay.ranking) {
      const hq = finalState.players[entry.playerIndex!].hqStationId;
      expect(entry.hqStationId).toBe(hq ?? undefined);
    }
    const rebuilt = reconstructReplayState(replay, TAIPEI_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});

describe('Milan Map (Tram 9·10 Ring + M1–M4) Invariants & Simulation', () => {
  const segDist = (px: number, pz: number, ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const lenSq = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
    return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
  };

  it('has 42 playable cells, 24 dots, 12 zones, 32 cards, and the stitched ring with HQs on it', () => {
    const graph = new MapGraph(MILAN_MAP);
    expect(graph.cellIds).toHaveLength(42);
    expect(Object.values(MILAN_MAP.stations).filter((s) => !s.isCell)).toHaveLength(24);
    expect(MILAN_MAP.zones).toHaveLength(12);
    expect(MILAN_MAP.cards).toHaveLength(32);
    expect(MILAN_MAP.cards.filter((c) => c.deck === 'news')).toHaveLength(16);
    expect(MILAN_MAP.lines.filter((l) => l.isLoop).map((l) => l.id)).toEqual(['RING']);
    expect(MILAN_MAP.loopLineId).toBe('RING');

    const ring = MILAN_MAP.lines.find((l) => l.id === 'RING')!;
    expect(ring.stations).toHaveLength(46);
    expect(MILAN_MAP.hqCandidates).toHaveLength(6);
    for (const hq of MILAN_MAP.hqCandidates) {
      expect(ring.stations, `HQ ${hq} sits on the Milan Ring`).toContain(hq);
      expect(MILAN_MAP.stations[hq]?.isCell).toBe(true);
    }

    for (const zone of MILAN_MAP.zones) {
      expect(zone.stations).toHaveLength(3);
      for (const stId of zone.stations) {
        const st = MILAN_MAP.stations[stId];
        expect(st?.isCell, `Milan zone ${zone.id} station ${stId} must be a cell`).toBe(true);
        expect(st?.deed?.kind).toBe('street');
        expect(st?.deed?.groupId).toBe(zone.id);
      }
    }
    for (const id of graph.cellIds) expect(MILAN_MAP.stations[id].deed, `${id} has a deed`).toBeDefined();

    for (const line of MILAN_MAP.lines.filter((l) => !l.isLoop)) {
      for (const end of [line.stations[0], line.stations[line.stations.length - 1]]) {
        const servedBy = MILAN_MAP.lines.filter((l) => l.stations.includes(end));
        expect(servedBy.length, `${line.id} terminus ${end} is an interchange`).toBeGreaterThan(1);
      }
    }
  });

  it('keeps every Milan station outside the Navigli and the Darsena', () => {
    for (const river of MILAN_MAP.waterways) {
      for (const st of Object.values(MILAN_MAP.stations)) {
        let minDist = Infinity;
        for (let i = 0; i < river.points.length - 1; i++) {
          const [ax, az] = river.points[i];
          const [bx, bz] = river.points[i + 1];
          minDist = Math.min(minDist, segDist(st.x, st.z, ax, az, bx, bz));
        }
        expect(minDist, `Milan station ${st.id} sits on ${river.id} (dist=${minDist.toFixed(2)})`).toBeGreaterThan(
          river.width * 0.5
        );
      }
    }
  });

  it('keeps every Milan station out of the Darsena basin', () => {
    const inside = (x: number, z: number, poly: [number, number][]) => {
      let c = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, zi] = poly[i];
        const [xj, zj] = poly[j];
        if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
      }
      return c;
    };
    expect(MILAN_MAP.waterBodies).toHaveLength(1);
    for (const body of MILAN_MAP.waterBodies ?? []) {
      expect(body.polygon.length).toBeGreaterThanOrEqual(8);
      for (const st of Object.values(MILAN_MAP.stations)) {
        expect(inside(st.x, st.z, body.polygon), `Milan station ${st.id} sits in ${body.id}`).toBe(false);
      }
    }
  });

  it('prints every Milan card amount exactly as formatCurrency does', () => {
    for (const loc of Object.keys(MILAN_MONEY) as LocaleCode[]) {
      for (const [units, text] of Object.entries(MILAN_MONEY[loc])) {
        expect(text, `${loc} ${units}`).toBe(formatCurrency(Number(units), MILAN_MAP, loc));
      }
    }
  });

  it('ends M2 and M3 at Centrale, each turning onto the other', () => {
    const m2 = MILAN_MAP.lines.find((l) => l.id === 'M2')!;
    const m3 = MILAN_MAP.lines.find((l) => l.id === 'M3')!;
    expect(m2.stations[0]).toBe('centrale');
    expect(m3.stations[0]).toBe('centrale');
    const ring = MILAN_MAP.lines.find((l) => l.id === 'RING')!;
    expect(ring.stations).not.toContain('centrale');
    expect(ring.segments?.map((seg) => seg.mode)).toEqual(['tram', 'tram']);
  });

  it('keeps every Milan node clear of other nodes and of foreign tracks', () => {
    const st = MILAN_MAP.stations;
    for (const [id, [dx, dz]] of Object.entries(MILAN_READABILITY_NUDGES)) {
      const limit = st[id].isCell ? 0.5 : 1.0;
      expect(Math.hypot(dx, dz), `${id} nudge stays within limit`).toBeLessThanOrEqual(limit + 1e-9);
    }
    const linesOf = new Map<string, Set<string>>();
    for (const line of MILAN_MAP.lines) {
      for (const id of line.stations) {
        if (!linesOf.has(id)) linesOf.set(id, new Set());
        linesOf.get(id)!.add(line.id);
      }
    }
    const all = Object.values(st);
    for (const [i, a] of all.entries()) {
      for (const b of all.slice(i + 1)) {
        if (a.isCell && b.isCell) continue;
        const min = a.isCell || b.isCell ? 1.15 : 0.95;
        const d = Math.hypot(a.x - b.x, a.z - b.z);
        expect(d, `${a.id} overlaps ${b.id} (dist=${d.toFixed(2)})`).toBeGreaterThanOrEqual(min);
      }
      for (const line of MILAN_MAP.lines) {
        if (linesOf.get(a.id)?.has(line.id)) continue;
        const pts = line.stations.map((s) => st[s]);
        if (line.isLoop) pts.push(pts[0]);
        let min = Infinity;
        for (let k = 0; k < pts.length - 1; k++) {
          min = Math.min(min, segDist(a.x, a.z, pts[k].x, pts[k].z, pts[k + 1].x, pts[k + 1].z));
        }
        const clearance = a.isCell ? 0.55 : 0.33;
        expect(min, `${a.id} sits on the ${line.id} track (dist=${min.toFixed(2)})`).toBeGreaterThanOrEqual(clearance);
      }
    }
  });

  it('walks exhaustively across all 42 Milan cells (CW & CCW) without dead-ends', () => {
    for (const dir of ['cw', 'ccw'] as const) {
      const graph = new MapGraph(MILAN_MAP, dir);
      for (const cellId of graph.cellIds) {
        const arms = graph.getValidOutgoingArms(cellId);
        expect(arms.length, `Milan ${cellId} (${dir}) must have outgoing arms`).toBeGreaterThan(0);
        for (const arm of arms) {
          for (let steps = 2; steps <= 12; steps++) {
            const w = graph.walk(cellId, arm.lineId, arm.dir, steps);
            expect(w.path.length).toBeLessThan(100);
            expect(MILAN_MAP.stations[w.stopStationId]?.isCell).toBe(true);
            const nextStep = graph.stepOne(w.stopStationId, w.nextLineId, w.nextDir);
            expect(MILAN_MAP.stations[nextStep.stationId]).toBeDefined();
          }
        }
      }
    }
  });

  it('completes a full 4-AI Milan match with option rules and deterministic replay', async () => {
    const ports = [
      new LocalAiAdapter({ id: 'p0', name: 'P0', difficulty: 'beginner', map: MILAN_MAP }),
      new LocalAiAdapter({ id: 'p1', name: 'P1', difficulty: 'weak', map: MILAN_MAP }),
      new LocalAiAdapter({ id: 'p2', name: 'P2', difficulty: 'medium', map: MILAN_MAP }),
      new LocalAiAdapter({ id: 'p3', name: 'P3', difficulty: 'strong', map: MILAN_MAP }),
    ];
    const session = new GameSession({
      map: MILAN_MAP,
      players: TEST_PLAYERS,
      ports,
      seed: 19641101,
      rules: { enableTrade: true, enableTakeover: true, maxRounds: 25 },
    });
    const finalState = await session.runToEnd(5000);
    expect(finalState.phase).toBe('GAME_OVER');
    expect(finalState.winnerOrder).toHaveLength(4);

    const replay = buildReplayRecord({
      map: MILAN_MAP,
      state: finalState,
      actions: session.getActionLog(),
    });
    for (const entry of replay.ranking) {
      const hq = finalState.players[entry.playerIndex!].hqStationId;
      expect(entry.hqStationId).toBe(hq ?? undefined);
    }
    const rebuilt = reconstructReplayState(replay, MILAN_MAP);
    expect(rebuilt.winnerOrder).toEqual(finalState.winnerOrder);
    expect(rebuilt.players.map((p) => p.cash)).toEqual(finalState.players.map((p) => p.cash));
  });
});
