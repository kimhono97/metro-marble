import { describe, expect, it } from 'vitest';
import {
  GameSession,
  PlayerInit,
  ReplayRecord,
  SPEED_RULE_OVERRIDES,
  createGame,
  reconstructReplayState,
  replayActions,
  stateFingerprint,
} from '../src/core';
import { LocalAiAdapter } from '../src/ai/localAi';
import { getCityMapById } from '../src/maps';
import { InMemoryRoomBus } from '../src/multiplayer/memoryTransport';
import { OnlineNotice, OnlineRoom, OnlineRole } from '../src/multiplayer/onlineRoom';
import { ABLY_MSG, DecisionRequestMsg, PlayerActionMsg, RoomSeat, RoomSnapshot } from '../src/multiplayer/protocol';
import { diffRoomSnapshots, pickSuccessor } from '../src/multiplayer/roomEvents';

const MAP = getCityMapById('seoul');
const RULES = { ...SPEED_RULE_OVERRIDES, maxRounds: 10 };
const SEED = 424242;
const VERSION = '9.9.9';
const TIMING = { hostGraceMs: 30, claimTimeoutMs: 120, delegateGraceMs: 20 };

const SEATS: RoomSeat[] = [
  { index: 0, id: 'seat-0', name: 'Host', color: '#ef4444', kind: 'host', difficulty: 'medium', clientId: 'H', connected: true },
  { index: 1, id: 'seat-1', name: 'G1', color: '#f59e0b', kind: 'remote', difficulty: 'medium', clientId: null, connected: false },
  { index: 2, id: 'seat-2', name: 'G2', color: '#22c55e', kind: 'remote', difficulty: 'medium', clientId: null, connected: false },
  { index: 3, id: 'seat-3', name: 'Bot', color: '#a855f7', kind: 'local_ai', difficulty: 'medium', clientId: null, connected: true },
];

/** What an uninterrupted game with every seat played by the medium AI produces */
function referenceGame(): Promise<ReturnType<GameSession['getActionLog']>> {
  const players: PlayerInit[] = SEATS.map((s) => ({ id: s.id, name: s.name, color: s.color }));
  const session = new GameSession({
    map: MAP,
    players,
    ports: players.map((p) => new LocalAiAdapter({ id: p.id, name: p.name, difficulty: 'medium', map: MAP })),
    seed: SEED,
    rules: RULES,
  });
  return session.runToEnd().then(() => session.getActionLog());
}

interface Peer {
  room: OnlineRoom;
  role: () => OnlineRole;
  notices: OnlineNotice[];
  snapshots: RoomSnapshot[];
  gameOver: Promise<ReplayRecord>;
}

function peer(bus: InMemoryRoomBus, clientId: string, opts: { host?: boolean; appVersion?: string } = {}): Peer {
  const notices: OnlineNotice[] = [];
  const snapshots: RoomSnapshot[] = [];
  let role: OnlineRole = opts.host ? 'host' : 'guest';
  let finish!: (r: ReplayRecord) => void;
  const gameOver = new Promise<ReplayRecord>((resolve) => (finish = resolve));
  const human = new LocalAiAdapter({ id: clientId, name: clientId, difficulty: 'medium', map: MAP });
  const deps = {
    transport: bus.createTransport(clientId),
    roomId: 'TEST01',
    appVersion: opts.appVersion ?? VERSION,
    playerName: clientId,
    getMap: () => MAP,
    // Every "human" plays like the medium AI, so any interruption must not change the game
    makeLocalPort: () => human,
    makeAiPort: (seat: RoomSeat, map: typeof MAP, difficulty: RoomSeat['difficulty']) =>
      new LocalAiAdapter({ id: seat.id, name: seat.name, difficulty, map }),
    presentEvents: async () => {},
    formatRemoteName: (i: number) => `P${i + 1}`,
    timing: TIMING,
    callbacks: {
      onSnapshot: (s: RoomSnapshot) => snapshots.push(s),
      onDecisionRequest: (msg: DecisionRequestMsg, submit: (a: PlayerActionMsg['action']) => void) => {
        void human.requestAction(msg.view, msg.legalActions).then(submit);
      },
      onRoleChange: (r: OnlineRole) => (role = r),
      onNotice: (n: OnlineNotice) => notices.push(n),
      onGameOver: (r: ReplayRecord) => finish(r),
    },
  };
  const room = opts.host
    ? OnlineRoom.host(deps, { mapId: 'seoul', maxRounds: RULES.maxRounds, rules: RULES, turnTimeoutSec: 0, seats: SEATS })
    : OnlineRoom.guest(deps);
  return { room, role: () => role, notices, snapshots, gameOver };
}

const tick = (ms = 5) => new Promise((r) => setTimeout(r, ms));

async function until(cond: () => boolean, timeoutMs = 10000): Promise<void> {
  const start = Date.now();
  while (!cond()) {
    if (Date.now() - start > timeoutMs) throw new Error('timed out waiting');
    await tick(2);
  }
}

async function setupRoom(bus: InMemoryRoomBus, g2Version = VERSION) {
  const host = peer(bus, 'H', { host: true });
  await host.room.connect();
  const g1 = peer(bus, 'G1');
  await g1.room.connect();
  await until(() => host.room.getSnapshot()!.seats[1].clientId === 'G1');
  const g2 = peer(bus, 'G2', { appVersion: g2Version });
  await g2.room.connect();
  await until(() => host.room.getSnapshot()!.seats[2].clientId === 'G2');
  return { host, g1, g2 };
}

const movesOf = (r: ReplayRecord) => r.actions.map((e) => [e.p, e.a]);

describe('pure room helpers', () => {
  it('elects the lowest-seat browser guest on the same build', () => {
    const seats = SEATS.map((s, i) => ({ ...s, clientId: ['H', 'G1', 'G2', 'A'][i] }));
    const presence = new Map([
      ['G1', { role: 'guest' as const, name: 'G1', appVersion: '1', canHost: true }],
      ['G2', { role: 'guest' as const, name: 'G2', appVersion: '1', canHost: true }],
      ['A', { role: 'agent' as const, name: 'A' }],
    ]);
    expect(pickSuccessor(seats, presence, { appVersion: '1', previousHostClientId: 'H' })?.clientId).toBe('G1');
    expect(pickSuccessor(seats, presence, { appVersion: '2', previousHostClientId: 'H' })).toBeNull();
    expect(
      pickSuccessor(seats, presence, { appVersion: '1', previousHostClientId: 'H', excluded: new Set(['G1']) })?.clientId
    ).toBe('G2');
  });

  it('turns snapshot changes into connection notices', () => {
    const base: RoomSnapshot = {
      roomId: 'R', hostClientId: 'H', hostEpoch: 1, status: 'playing', mapId: 'seoul', maxRounds: 10,
      seats: SEATS.map((s, i) => ({ ...s, clientId: ['H', 'G1', 'G2', null][i], connected: true })), seq: 1, state: null,
    };
    const dropped = structuredClone(base);
    dropped.seats[2].connected = false;
    dropped.seats[2].delegated = true;
    expect(diffRoomSnapshots(base, dropped).map((c) => c.code)).toEqual(['seatDisconnected', 'seatDelegated']);
    const handover = structuredClone(base);
    handover.hostEpoch = 2;
    handover.hostClientId = 'G1';
    handover.seats[0] = { ...handover.seats[0], kind: 'remote', connected: false };
    handover.seats[1] = { ...handover.seats[1], kind: 'host' };
    expect(diffRoomSnapshots(base, handover).map((c) => c.code)).toEqual(['hostChanged']);
  });

  it('rebuilding from seed + moves matches the live state (fingerprint)', async () => {
    const log = await referenceGame();
    const players = SEATS.map((s) => ({ id: s.id, name: s.name, color: s.color }));
    const live = replayActions(createGame(MAP, players, SEED, RULES).state, log, MAP);
    const resumed = new GameSession({
      map: MAP,
      players,
      ports: players.map((p) => new LocalAiAdapter({ id: p.id, name: p.name, difficulty: 'medium', map: MAP })),
      seed: SEED,
      rules: RULES,
      resume: { actions: log.slice(0, 50) },
    });
    expect(stateFingerprint(resumed.getState())).toBe(
      stateFingerprint(replayActions(createGame(MAP, players, SEED, RULES).state, log.slice(0, 50), MAP))
    );
    expect(stateFingerprint(live)).not.toBe(stateFingerprint(resumed.getState()));
  });
});

describe('online room resilience (P-006, in-memory transport)', () => {
  it('plays a full game online exactly like the offline reference', async () => {
    const reference = await referenceGame();
    const bus = new InMemoryRoomBus();
    const { host, g1, g2 } = await setupRoom(bus);
    host.room.startGame(SEED);
    const [rh, r1, r2] = await Promise.all([host.gameOver, g1.gameOver, g2.gameOver]);
    expect(movesOf(rh)).toEqual(reference.map((e) => [e.p, e.a]));
    expect(movesOf(r1)).toEqual(movesOf(rh)); // guests keep a replay too (F6)
    expect(movesOf(r2)).toEqual(movesOf(rh));
  }, 30000);

  it('a dropped guest is played by the stand-in AI and takes the seat back on return', async () => {
    const reference = await referenceGame();
    const bus = new InMemoryRoomBus();
    const { host, g2 } = await setupRoom(bus);
    host.room.startGame(SEED);
    await until(() => host.room.getActions().length >= 20);
    bus.drop('G2');
    await until(() => !!host.room.getSnapshot()!.seats[2].delegated);
    const back = peer(bus, 'G2'); // same clientId, as after a reload (stored per room)
    await back.room.connect();
    await until(() => host.room.getSnapshot()!.seats[2].connected);
    const rh = await host.gameOver;
    expect(movesOf(rh)).toEqual(reference.map((e) => [e.p, e.a]));
    const changes = host.snapshots.flatMap((s, i) => diffRoomSnapshots(host.snapshots[i - 1] ?? null, s)).map((c) => c.code);
    expect(changes).toEqual(expect.arrayContaining(['seatDisconnected', 'seatDelegated', 'seatReconnected']));
    expect(g2.notices).toEqual([]);
  }, 30000);

  it('when the host leaves, the lowest-seat guest takes over and the game ends the same way', async () => {
    const reference = await referenceGame();
    const bus = new InMemoryRoomBus();
    const { host, g1, g2 } = await setupRoom(bus);
    host.room.startGame(SEED);
    await until(() => host.room.getActions().length >= 40);
    bus.drop('H');
    await until(() => g1.role() === 'host');
    // The old host comes back (same clientId) and plays on as a guest in its seat
    const oldHost = peer(bus, 'H');
    await oldHost.room.connect();
    const [r1, r2, rOld] = await Promise.all([g1.gameOver, g2.gameOver, oldHost.gameOver]);
    expect(movesOf(r1)).toEqual(reference.map((e) => [e.p, e.a]));
    expect(movesOf(r2)).toEqual(movesOf(r1));
    expect(movesOf(rOld)).toEqual(movesOf(r1));
    expect(reconstructReplayState(r1, MAP).phase).toBe('GAME_OVER');
    expect(g1.notices.map((n) => n.code)).toEqual(['hostLost', 'becameHost']);
    expect(g2.notices.map((n) => n.code)).toEqual(['hostLost']);
    expect(g1.room.getSnapshot()!.hostEpoch).toBe(2);
    expect(oldHost.role()).toBe('guest');
  }, 30000);

  it('ends the game with a notice when nobody can take over', async () => {
    const bus = new InMemoryRoomBus();
    const host = peer(bus, 'H', { host: true });
    await host.room.connect();
    const g1 = peer(bus, 'G1', { appVersion: 'other-build' });
    await g1.room.connect();
    await until(() => host.room.getSnapshot()!.seats[1].clientId === 'G1');
    host.room.startGame(SEED);
    await until(() => host.room.getActions().length >= 10);
    bus.drop('H');
    await until(() => g1.notices.some((n) => n.code === 'gameEndedNoHost'));
    expect(g1.role()).toBe('guest');
  }, 30000);

  it('a cut-off host steps down when it reconnects, and its stale moves are ignored', async () => {
    const reference = await referenceGame();
    const bus = new InMemoryRoomBus();
    const { host, g1, g2 } = await setupRoom(bus);
    host.room.startGame(SEED);
    await until(() => host.room.getActions().length >= 30);
    bus.isolate('H');
    await until(() => g1.role() === 'host');
    bus.heal('H');
    await until(() => host.role() === 'guest');
    const [r1, r2] = await Promise.all([g1.gameOver, g2.gameOver]);
    expect(movesOf(r1)).toEqual(reference.map((e) => [e.p, e.a]));
    expect(movesOf(r2)).toEqual(movesOf(r1));
    expect(host.notices.map((n) => n.code)).toContain('steppedDown');
    // No one accepted game:events from the old epoch after the handover
    const staleEvents = bus.log.filter(
      (m) => m.name === ABLY_MSG.GAME_EVENTS && m.from === 'H' && ((m.data as { hostEpoch?: number }).hostEpoch ?? 1) < 2
    );
    expect(staleEvents.length).toBeGreaterThan(0);
  }, 30000);
});
