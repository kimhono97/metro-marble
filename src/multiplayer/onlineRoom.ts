/**
 * Online room controller shared by host and guests (P-006).
 *
 * The host runs the authoritative GameSession and broadcasts every move with the resulting state.
 * Guests mirror the state and the move list. When the host disappears, the lowest-seat browser
 * guest on the same build takes over: it rebuilds the session from seed + moves, bumps the host
 * epoch and carries on; everyone ignores messages from an older epoch. Dropped players' seats are
 * played by a stand-in AI until they come back with the same clientId.
 *
 * Transport-agnostic (RoomTransport) and free of UI/i18n: user-visible text is built by the caller
 * from notice codes and snapshots.
 */
import {
  CityMapSpec,
  DomainEvent,
  GameSession,
  GameState,
  PlayerAction,
  PlayerInit,
  PlayerPort,
  ReplayActionEntry,
  ReplayRecord,
  RuleOptions,
  buildReplayRecord,
  createGame,
  replayActions,
  stateFingerprint,
} from '../core';
import type { AiDifficulty } from '../ai/localAi';
import { DelegatingPort } from './delegatingPort';
import {
  ABLY_MSG,
  DecisionRequestMsg,
  GameEventsMsg,
  HostClaimMsg,
  PlayerActionMsg,
  PresenceData,
  RoomActionsMsg,
  RoomSeat,
  RoomSnapshot,
  SeatJoinRequestMsg,
  SeatLeaveMsg,
  SyncRequestMsg,
} from './protocol';
import { RemotePlayerAdapter } from './remotePlayerAdapter';
import { claimWins, pickSuccessor } from './roomEvents';
import type { PresenceAction, PresenceMember, RoomTransport } from './transport';

export type OnlineRole = 'host' | 'guest';

/** Local-only happenings the UI should announce (snapshot changes are diffed separately) */
export type OnlineNotice =
  | { code: 'hostLost' }
  | { code: 'hostBack' }
  | { code: 'becameHost' }
  | { code: 'steppedDown' }
  | { code: 'roomClosed' }
  | { code: 'gameEndedNoHost' }
  | { code: 'stateRebuildMismatch' };

export interface OnlineRoomTiming {
  /** How long guests wait for a vanished host before electing a successor */
  hostGraceMs: number;
  /** How long to wait for the elected successor's claim before trying the next candidate */
  claimTimeoutMs: number;
  /** How long a dropped player's pending decision waits before the stand-in AI plays it */
  delegateGraceMs: number;
}

export const DEFAULT_ONLINE_TIMING: OnlineRoomTiming = {
  hostGraceMs: 8000,
  claimTimeoutMs: 8000,
  delegateGraceMs: 10000,
};

/** Moves per room:actions message (keeps each Ably message well under its 64 KiB limit) */
const ACTIONS_CHUNK = 300;

export interface OnlineRoomDeps {
  transport: RoomTransport;
  roomId: string;
  appVersion: string;
  playerName: string;
  getMap: (mapId: string) => CityMapSpec;
  /** Port for this client's own seat while it hosts (the UI's human adapter) */
  makeLocalPort: (seat: RoomSeat) => PlayerPort & { cancel?: () => void };
  makeAiPort: (seat: RoomSeat, map: CityMapSpec, difficulty: AiDifficulty) => PlayerPort;
  /** Animate a batch of events; resolves when the board has caught up */
  presentEvents: (events: DomainEvent[], state: GameState, map: CityMapSpec) => Promise<void>;
  /** Display name for a guest who joined with an empty name */
  formatRemoteName: (seatIndex: number) => string;
  callbacks: {
    onSnapshot: (snapshot: RoomSnapshot, role: OnlineRole) => void;
    onDecisionRequest: (msg: DecisionRequestMsg, submit: (action: PlayerAction) => void) => void;
    onRoleChange: (role: OnlineRole) => void;
    onNotice: (notice: OnlineNotice) => void;
    onGameOver: (record: ReplayRecord) => void;
    onStatusChange?: (status: string) => void;
    onTimeout?: (seatIndex: number) => void;
  };
  timing?: Partial<OnlineRoomTiming>;
}

export interface HostLobbyConfig {
  mapId: string;
  maxRounds: number;
  rules?: Partial<RuleOptions>;
  turnTimeoutSec: number;
  seats: RoomSeat[];
}

export class OnlineRoom {
  readonly clientId: string;
  private role: OnlineRole;
  private snapshot: RoomSnapshot | null;
  private readonly timing: OnlineRoomTiming;
  private actions: ReplayActionEntry[] = [];
  private lastState: GameState | null = null;
  private session: GameSession | null = null;
  private localPort: (PlayerPort & { cancel?: () => void }) | null = null;
  private delegates = new Map<number, DelegatingPort>();
  private presence = new Map<string, PresenceData | undefined>();
  private hostLostTimer: ReturnType<typeof setTimeout> | null = null;
  private claimTimer: ReturnType<typeof setTimeout> | null = null;
  private failedCandidates = new Set<string>();
  private playback: Promise<void> = Promise.resolve();
  private gameOverReported = false;
  private replayComplete = true;
  private closed = false;

  private constructor(
    private readonly deps: OnlineRoomDeps,
    role: OnlineRole,
    lobby: HostLobbyConfig | null
  ) {
    this.clientId = deps.transport.clientId;
    this.role = role;
    this.timing = { ...DEFAULT_ONLINE_TIMING, ...deps.timing };
    this.snapshot = lobby
      ? {
          roomId: deps.roomId.toUpperCase(),
          hostClientId: this.clientId,
          hostEpoch: 1,
          status: 'lobby',
          mapId: lobby.mapId,
          maxRounds: lobby.maxRounds,
          rules: lobby.rules,
          turnTimeoutSec: lobby.turnTimeoutSec,
          appVersion: deps.appVersion,
          seats: lobby.seats.map((s) => ({ ...s })),
          seq: 0,
          state: null,
          actionsCount: 0,
        }
      : null;
  }

  static host(deps: OnlineRoomDeps, lobby: HostLobbyConfig): OnlineRoom {
    return new OnlineRoom(deps, 'host', lobby);
  }

  static guest(deps: OnlineRoomDeps): OnlineRoom {
    return new OnlineRoom(deps, 'guest', null);
  }

  getRole(): OnlineRole {
    return this.role;
  }

  getSnapshot(): RoomSnapshot | null {
    return this.snapshot ? structuredClone(this.snapshot) : null;
  }

  /** Moves known so far (complete unless this client missed some) */
  getActions(): ReplayActionEntry[] {
    return this.actions.map((e) => ({ ...e }));
  }

  // ============================== connection ==============================

  async connect(): Promise<void> {
    const t = this.deps.transport;
    t.onStatus((st) => this.deps.callbacks.onStatusChange?.(st));
    t.onReattached((resumed) => {
      if (!resumed && this.role === 'guest') this.requestSync();
    });
    t.onPresence((action, member) => this.handlePresence(action, member));

    t.subscribe(ABLY_MSG.SYNC_REQ, (d, from) => this.onSyncRequest(d as SyncRequestMsg, from));
    t.subscribe(ABLY_MSG.SEAT_JOIN_REQ, (d) => this.onSeatJoin(d as SeatJoinRequestMsg));
    t.subscribe(ABLY_MSG.SEAT_LEAVE, (d) => this.onSeatLeave(d as SeatLeaveMsg));
    t.subscribe(ABLY_MSG.PLAYER_ACTION, (d) => this.onPlayerAction(d as PlayerActionMsg));
    t.subscribe(ABLY_MSG.ROOM_SNAPSHOT, (d, from) => this.onSnapshotMsg(d as RoomSnapshot, from));
    t.subscribe(ABLY_MSG.GAME_EVENTS, (d, from) => this.onGameEvents(d as GameEventsMsg, from));
    t.subscribe(ABLY_MSG.DECISION_REQ, (d) => this.onDecisionRequest(d as DecisionRequestMsg));
    t.subscribe(ABLY_MSG.HOST_CLAIM, (d, from) => this.onHostClaim(d as HostClaimMsg, from));
    t.subscribe(ABLY_MSG.ROOM_ACTIONS, (d) => this.onRoomActions(d as RoomActionsMsg));

    await t.connect(this.presenceData());
    for (const m of await t.presenceMembers()) this.presence.set(m.clientId, m.data);

    if (this.role === 'host') {
      this.emitAndPublishSnapshot();
    } else {
      const join: SeatJoinRequestMsg = { clientId: this.clientId, name: this.deps.playerName };
      await t.publish(ABLY_MSG.SEAT_JOIN_REQ, join);
      this.requestSync();
    }
  }

  async close(): Promise<void> {
    if (this.closed) return;
    this.closed = true;
    this.clearTimers();
    this.stopSession();
    await this.deps.transport.close();
  }

  private presenceData(): PresenceData {
    return {
      role: this.role,
      name: this.deps.playerName,
      appVersion: this.deps.appVersion,
      canHost: true,
    };
  }

  private requestSync(): void {
    const msg: SyncRequestMsg = { clientId: this.clientId, actionsFrom: this.actions.length };
    void this.deps.transport.publish(ABLY_MSG.SYNC_REQ, msg);
  }

  // ============================== host: lobby ==============================

  updateLobbyConfig(patch: { mapId?: string; maxRounds?: number; seats?: RoomSeat[] }): void {
    const snap = this.snapshot;
    if (this.role !== 'host' || !snap || snap.status !== 'lobby') return;
    if (patch.mapId) snap.mapId = patch.mapId;
    if (patch.maxRounds) snap.maxRounds = patch.maxRounds;
    if (patch.seats) snap.seats = patch.seats.map((s) => ({ ...s }));
    this.emitAndPublishSnapshot();
  }

  /** Host: start the game. Returns the opening state. */
  startGame(seed = Math.floor(Math.random() * 9000000) + 100000): GameState {
    const snap = this.snapshot;
    if (this.role !== 'host' || !snap) throw new Error('Only the host can start the game');
    snap.status = 'playing';
    snap.seq += 1;
    const players: PlayerInit[] = snap.seats.map((s) => ({ id: s.id, name: s.name, color: s.color }));
    this.actions = [];
    this.replayComplete = true;
    this.gameOverReported = false;
    this.startSession({ players, seed, rules: { ...snap.rules, maxRounds: snap.maxRounds } });
    snap.state = this.session!.getState();
    this.lastState = snap.state;
    snap.actionsCount = 0;
    this.emitAndPublishSnapshot();
    this.runSession();
    return snap.state;
  }

  // ============================== host: session ==============================

  private startSession(init: {
    players: PlayerInit[];
    seed: number;
    rules: Partial<RuleOptions>;
    resume?: { actions: ReplayActionEntry[]; state?: GameState };
  }): void {
    const snap = this.snapshot!;
    const map = this.deps.getMap(snap.mapId);
    this.delegates.clear();
    const ports: PlayerPort[] = snap.seats.map((seat) => {
      if (seat.kind === 'host') {
        this.localPort = this.deps.makeLocalPort(seat);
        return this.localPort;
      }
      if (seat.kind === 'local_ai') return this.deps.makeAiPort(seat, map, seat.difficulty);
      const remote = new RemotePlayerAdapter({
        id: seat.id,
        name: seat.name,
        seatIndex: seat.index,
        targetClientId: seat.clientId ?? '',
        sendDecisionRequest: (msg) =>
          this.deps.transport.publish(ABLY_MSG.DECISION_REQ, { ...msg, hostEpoch: this.snapshot?.hostEpoch }),
      });
      const port = new DelegatingPort(remote, {
        standIn: () => this.deps.makeAiPort(seat, map, 'medium'),
        isConnected: () => !!this.snapshot?.seats[seat.index]?.connected,
        graceMs: this.timing.delegateGraceMs,
        onDelegationChange: (on) => {
          const s = this.snapshot?.seats[seat.index];
          if (s && !!s.delegated !== on) {
            s.delegated = on;
            this.emitAndPublishSnapshot();
          }
        },
      });
      this.delegates.set(seat.index, port);
      return port;
    });

    let session: GameSession | null = null;
    session = new GameSession({
      map,
      players: init.players,
      ports,
      seed: init.seed,
      rules: init.rules,
      turnTimeoutSec: snap.turnTimeoutSec ?? 0,
      onTimeout: (p) => this.deps.callbacks.onTimeout?.(p),
      resume: init.resume,
      presentation: {
        onEvents: async (events, state) => {
          if (this.closed || this.role !== 'host' || (session && this.session !== session)) return;
          const log = session ? session.getActionLog() : [];
          const entry = log.length > this.actions.length ? log[log.length - 1] : null;
          this.actions = log;
          this.lastState = state;
          const s = this.snapshot!;
          s.seq += 1;
          s.state = state;
          s.actionsCount = log.length;
          const msg: GameEventsMsg = {
            seq: s.seq,
            hostEpoch: s.hostEpoch,
            events,
            state,
            entry,
            actionsCount: log.length,
          };
          void this.deps.transport.publish(ABLY_MSG.GAME_EVENTS, msg);
          await this.deps.presentEvents(events, state, map);
        },
      },
    });
    this.session = session;
  }

  private runSession(): void {
    const session = this.session;
    if (!session) return;
    void session
      .runToEnd()
      .then((final) => {
        if (this.session !== session || final.phase !== 'GAME_OVER') return;
        this.reportGameOver(final);
      })
      .catch(() => {});
  }

  private stopSession(): void {
    this.session?.abort();
    this.session = null;
    this.localPort?.cancel?.();
    this.localPort = null;
    for (const d of this.delegates.values()) d.cancel();
    this.delegates.clear();
  }

  private reportGameOver(final: GameState): void {
    if (this.gameOverReported || !this.snapshot) return;
    const record = this.buildReplay(final);
    if (!record) return;
    this.gameOverReported = true;
    this.deps.callbacks.onGameOver(record);
  }

  /** Replay of the game so far (null when this client's move list is incomplete) */
  buildReplay(state: GameState | null = this.lastState): ReplayRecord | null {
    if (!state || !this.snapshot || !this.replayComplete) return null;
    if (this.actions.length !== (this.snapshot.actionsCount ?? this.actions.length)) return null;
    const map = this.deps.getMap(state.mapId);
    return buildReplayRecord({ map, state, actions: this.actions });
  }

  // ============================== host: inbound ==============================

  private onSyncRequest(msg: SyncRequestMsg, from: string | undefined): void {
    if (this.role !== 'host' || !this.snapshot || from === this.clientId) return;
    void this.publishSnapshot();
    if (msg.actionsFrom !== undefined && msg.actionsFrom < this.actions.length) {
      this.sendActions(msg.actionsFrom, msg.clientId);
    }
    const seat = this.snapshot.seats.find((s) => s.kind === 'remote' && s.clientId === msg.clientId);
    if (seat) this.delegates.get(seat.index)?.resend();
  }

  private sendActions(from: number, targetClientId: string): void {
    const epoch = this.snapshot?.hostEpoch ?? 1;
    for (let i = from; i < this.actions.length; i += ACTIONS_CHUNK) {
      const msg: RoomActionsMsg = {
        hostEpoch: epoch,
        from: i,
        entries: this.actions.slice(i, i + ACTIONS_CHUNK),
        targetClientId,
      };
      void this.deps.transport.publish(ABLY_MSG.ROOM_ACTIONS, msg);
    }
  }

  private onSeatJoin(req: SeatJoinRequestMsg): void {
    const snap = this.snapshot;
    if (this.role !== 'host' || !snap) return;
    const existing = snap.seats.find((s) => s.kind === 'remote' && s.clientId === req.clientId);
    if (existing) {
      this.markSeatConnected(existing, true);
      if (req.name.trim()) existing.name = req.name.trim();
      this.emitAndPublishSnapshot();
      return;
    }
    if (snap.status !== 'lobby') {
      void this.publishSnapshot(); // spectators still receive the snapshot
      return;
    }
    let seat: RoomSeat | undefined;
    if (req.preferredSeatIndex !== undefined) {
      const cand = snap.seats[req.preferredSeatIndex];
      if (cand && cand.kind === 'remote' && !cand.clientId) seat = cand;
    }
    seat ??= snap.seats.find((s) => s.kind === 'remote' && !s.clientId);
    if (seat) {
      seat.clientId = req.clientId;
      seat.name = req.name.trim() || this.deps.formatRemoteName(seat.index);
      seat.connected = true;
      this.emitAndPublishSnapshot();
    } else {
      void this.publishSnapshot();
    }
  }

  private onSeatLeave(req: SeatLeaveMsg): void {
    const snap = this.snapshot;
    if (this.role !== 'host' || !snap) return;
    const seat = snap.seats[req.seatIndex];
    if (seat && seat.kind === 'remote' && seat.clientId === req.clientId) {
      this.markSeatConnected(seat, false);
      if (snap.status === 'lobby') seat.clientId = null;
      this.emitAndPublishSnapshot();
    }
  }

  private onPlayerAction(msg: PlayerActionMsg): void {
    if (this.role !== 'host') return;
    for (const d of this.delegates.values()) {
      if (d.remote.handleIncomingAction(msg)) break;
    }
  }

  private markSeatConnected(seat: RoomSeat, connected: boolean): void {
    if (seat.connected === connected) return;
    seat.connected = connected;
    const d = this.delegates.get(seat.index);
    if (connected) d?.notifyReconnected();
    else d?.notifyDisconnected();
  }

  // ============================== presence ==============================

  private handlePresence(action: PresenceAction, member: PresenceMember): void {
    if (this.closed) return;
    if (action === 'leave') this.presence.delete(member.clientId);
    else this.presence.set(member.clientId, member.data);
    const snap = this.snapshot;
    if (!snap || member.clientId === this.clientId) return;

    if (this.role === 'host') {
      const seat = snap.seats.find((s) => s.kind === 'remote' && s.clientId === member.clientId);
      if (!seat) return;
      if (action === 'leave') {
        this.markSeatConnected(seat, false);
        if (snap.status === 'lobby') seat.clientId = null;
        this.emitAndPublishSnapshot();
      } else if (!seat.connected && snap.status === 'playing') {
        // Back after a network blip without a fresh join request
        this.markSeatConnected(seat, true);
        this.emitAndPublishSnapshot();
      }
      return;
    }

    // Guest: watch the host
    if (member.clientId !== snap.hostClientId) return;
    if (action === 'leave') {
      if (this.hostLostTimer) return;
      this.deps.callbacks.onNotice({ code: 'hostLost' });
      this.hostLostTimer = setTimeout(() => {
        this.hostLostTimer = null;
        this.runElection(snap.hostClientId);
      }, this.timing.hostGraceMs);
    } else if (member.data?.role === 'host' && this.hostLostTimer) {
      // Only a client that is still hosting counts; an old host reloading comes back as a guest
      clearTimeout(this.hostLostTimer);
      this.hostLostTimer = null;
      this.deps.callbacks.onNotice({ code: 'hostBack' });
    }
  }

  // ============================== handover ==============================

  private runElection(previousHostClientId: string): void {
    const snap = this.snapshot;
    if (this.closed || this.role !== 'guest' || !snap || snap.hostClientId !== previousHostClientId) return;
    if (snap.status !== 'playing') {
      this.deps.callbacks.onNotice({ code: 'roomClosed' });
      return;
    }
    const next = pickSuccessor(snap.seats, this.presence, {
      // The build the game runs on, not ours: a client on another build must not take over
      appVersion: snap.appVersion ?? this.deps.appVersion,
      previousHostClientId,
      excluded: this.failedCandidates,
    });
    if (!next) {
      this.deps.callbacks.onNotice({ code: 'gameEndedNoHost' });
      return;
    }
    if (next.clientId === this.clientId) {
      this.becomeHost(previousHostClientId);
      return;
    }
    if (this.claimTimer) clearTimeout(this.claimTimer);
    this.claimTimer = setTimeout(() => {
      this.claimTimer = null;
      if (this.snapshot?.hostClientId !== previousHostClientId) return;
      this.failedCandidates.add(next.clientId!);
      this.runElection(previousHostClientId);
    }, this.timing.claimTimeoutMs);
  }

  private becomeHost(previousHostClientId: string): void {
    const snap = this.snapshot!;
    const state = this.lastState ?? snap.state;
    if (!state) return;
    const mySeat = snap.seats.find((s) => s.clientId === this.clientId);
    if (!mySeat) return;

    snap.hostEpoch += 1;
    snap.hostClientId = this.clientId;
    for (const seat of snap.seats) {
      if (seat.kind === 'host') {
        seat.kind = 'remote';
        seat.connected = false;
      }
    }
    mySeat.kind = 'host';
    mySeat.connected = true;
    mySeat.delegated = false;
    this.role = 'host';
    this.clearTimers();
    void this.deps.transport.updatePresence(this.presenceData());

    const claim: HostClaimMsg = {
      hostEpoch: snap.hostEpoch,
      clientId: this.clientId,
      seatIndex: mySeat.index,
      previousHostClientId,
      actionsCount: this.actions.length,
    };
    void this.deps.transport.publish(ABLY_MSG.HOST_CLAIM, claim);
    this.deps.callbacks.onRoleChange('host');
    this.deps.callbacks.onNotice({ code: 'becameHost' });

    // Rebuild the game from seed + moves and check it against the last state we received
    const map = this.deps.getMap(snap.mapId);
    const players: PlayerInit[] = state.players.map((p) => ({ id: p.id, name: p.name, color: p.color }));
    const listComplete = this.actions.length === (snap.actionsCount ?? this.actions.length);
    let resume: { actions: ReplayActionEntry[]; state?: GameState } = { actions: this.actions };
    if (listComplete) {
      const rebuilt = replayActions(createGame(map, players, state.seed, state.rules).state, this.actions, map);
      if (stateFingerprint(rebuilt) !== stateFingerprint(state)) {
        this.deps.callbacks.onNotice({ code: 'stateRebuildMismatch' });
        // The full move list is the source of truth for a deterministic engine
      }
    } else {
      resume = { actions: this.actions, state };
      this.replayComplete = false;
    }
    this.startSession({ players, seed: state.seed, rules: state.rules, resume });
    snap.state = this.session!.getState();
    this.lastState = snap.state;
    snap.actionsCount = this.actions.length;
    snap.seq += 1;
    this.emitAndPublishSnapshot();
    this.runSession();
  }

  private stepDown(): void {
    if (this.role !== 'host') return;
    this.stopSession();
    this.role = 'guest';
    void this.deps.transport.updatePresence(this.presenceData());
    this.deps.callbacks.onRoleChange('guest');
    this.deps.callbacks.onNotice({ code: 'steppedDown' });
    // Pick up our seat's pending decision from the new host
    this.requestSync();
  }

  private onHostClaim(claim: HostClaimMsg, from: string | undefined): void {
    if (this.closed || from === this.clientId || !this.snapshot) return;
    const snap = this.snapshot;
    const mine = { hostEpoch: snap.hostEpoch, seatIndex: snap.seats.find((s) => s.clientId === this.clientId)?.index ?? 99 };
    if (this.role === 'host' && snap.hostClientId === this.clientId && !claimWins(claim, mine)) return;
    if (claim.hostEpoch < snap.hostEpoch) return;
    snap.hostEpoch = claim.hostEpoch;
    snap.hostClientId = claim.clientId;
    this.clearTimers();
    this.failedCandidates.clear();
    if (this.role === 'host') this.stepDown();
  }

  // ============================== guest: inbound ==============================

  /** True when a message from this epoch/host should be ignored */
  private isStale(epoch: number | undefined, from: string | undefined): boolean {
    const snap = this.snapshot;
    if (!snap) return false;
    const e = epoch ?? 1;
    if (e < snap.hostEpoch) return true;
    if (e === snap.hostEpoch && from && from !== snap.hostClientId) return true;
    return false;
  }

  private onSnapshotMsg(next: RoomSnapshot, from: string | undefined): void {
    if (this.closed || from === this.clientId) return;
    const epoch = next.hostEpoch ?? 1;
    if (this.role === 'host') {
      // Another host with a newer epoch exists (we were cut off): hand over to it
      if (this.snapshot && epoch > this.snapshot.hostEpoch) this.stepDown();
      else return;
    }
    if (this.snapshot && this.isStale(epoch, from)) return;
    this.snapshot = { ...next, hostEpoch: epoch };
    if (next.state) this.lastState = next.state;
    if (this.hostLostTimer && this.presence.get(next.hostClientId)?.role === 'host') {
      clearTimeout(this.hostLostTimer);
      this.hostLostTimer = null;
    }
    if (next.status === 'playing' && (next.actionsCount ?? 0) > this.actions.length) this.requestSync();
    this.deps.callbacks.onSnapshot(structuredClone(this.snapshot), this.role);
  }

  private onGameEvents(msg: GameEventsMsg, from: string | undefined): void {
    if (this.closed || this.role !== 'guest' || from === this.clientId) return;
    if (this.isStale(msg.hostEpoch, from)) return;
    // A host on an older build (or the agent bridge) sends no move list: no replay for guests then
    if (msg.actionsCount === undefined) this.replayComplete = false;
    const count = msg.actionsCount ?? this.actions.length;
    if (msg.entry && count === this.actions.length + 1) {
      this.actions.push(msg.entry);
    } else if (count > this.actions.length) {
      this.requestSync(); // we missed moves
    }
    this.lastState = msg.state;
    if (this.snapshot) {
      this.snapshot.state = msg.state;
      this.snapshot.seq = msg.seq;
      this.snapshot.actionsCount = count;
    }
    const map = this.deps.getMap(msg.state.mapId);
    this.playback = this.playback.then(async () => {
      if (this.closed) return;
      await this.deps.presentEvents(msg.events, msg.state, map);
      if (msg.state.phase === 'GAME_OVER' && this.role === 'guest') this.reportGameOver(msg.state);
    });
  }

  private onDecisionRequest(msg: DecisionRequestMsg): void {
    if (this.closed || this.role !== 'guest' || msg.targetClientId !== this.clientId) return;
    if (this.snapshot && (msg.hostEpoch ?? 1) < this.snapshot.hostEpoch) return;
    this.deps.callbacks.onDecisionRequest(msg, (action) => {
      const reply: PlayerActionMsg = { reqId: msg.reqId, seatIndex: msg.seatIndex, clientId: this.clientId, action };
      void this.deps.transport.publish(ABLY_MSG.PLAYER_ACTION, reply);
    });
  }

  private onRoomActions(msg: RoomActionsMsg): void {
    if (this.closed || this.role !== 'guest' || msg.targetClientId !== this.clientId) return;
    if (this.snapshot && msg.hostEpoch < this.snapshot.hostEpoch) return;
    if (msg.from > this.actions.length) return;
    const merged = this.actions.slice(0, msg.from).concat(msg.entries);
    if (merged.length > this.actions.length) this.actions = merged;
  }

  // ============================== snapshots ==============================

  private emitAndPublishSnapshot(): void {
    if (!this.snapshot) return;
    this.deps.callbacks.onSnapshot(structuredClone(this.snapshot), this.role);
    void this.publishSnapshot();
  }

  private async publishSnapshot(): Promise<void> {
    if (this.closed || this.role !== 'host' || !this.snapshot) return;
    await this.deps.transport.publish(ABLY_MSG.ROOM_SNAPSHOT, this.snapshot);
  }

  private clearTimers(): void {
    if (this.hostLostTimer) clearTimeout(this.hostLostTimer);
    if (this.claimTimer) clearTimeout(this.claimTimer);
    this.hostLostTimer = null;
    this.claimTimer = null;
  }
}
