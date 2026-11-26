import Ably from 'ably';
import { DomainEvent, GameState, PlayerAction, RuleOptions } from '../core';
import {
  ABLY_MSG,
  DecisionRequestMsg,
  GameEventsMsg,
  PlayerActionMsg,
  RoomSeat,
  RoomSnapshot,
  SeatJoinRequestMsg,
  SeatLeaveMsg,
  roomChannelName,
} from './protocol';

export function createAblyRealtime(clientId: string): Ably.Realtime {
  return new Ably.Realtime({
    authUrl: `/api/ably-token?clientId=${encodeURIComponent(clientId)}`,
    clientId,
  });
}

export interface HostRoomCallbacks {
  onSnapshot: (snapshot: RoomSnapshot) => void;
  onPlayerAction: (msg: PlayerActionMsg) => void;
  onStatusChange?: (status: string) => void;
}

/**
 * Host-side Ably room controller.
 * Owns room lobby seats, Presence tracking, and authoritative event broadcast.
 */
export class AblyHostRoom {
  readonly roomId: string;
  readonly clientId: string;
  private ably: Ably.Realtime;
  private channel: Ably.RealtimeChannel;
  private snapshot: RoomSnapshot;
  private callbacks: HostRoomCallbacks;
  private formatRemoteName: (seatIndex: number) => string;
  private closed = false;

  constructor(params: {
    roomId: string;
    clientId: string;
    mapId: string;
    maxRounds: number;
    rules?: Partial<RuleOptions>;
    seats: RoomSeat[];
    callbacks: HostRoomCallbacks;
    /** Fallback display name when a joining guest/agent sends an empty name (host's locale). */
    formatRemoteName?: (seatIndex: number) => string;
  }) {
    this.roomId = params.roomId.toUpperCase();
    this.clientId = params.clientId;
    this.callbacks = params.callbacks;
    this.formatRemoteName = params.formatRemoteName ?? ((i) => `P${i + 1}`);
    this.snapshot = {
      roomId: this.roomId,
      hostClientId: this.clientId,
      status: 'lobby',
      mapId: params.mapId,
      maxRounds: params.maxRounds,
      rules: params.rules,
      seats: params.seats.map((s) => ({ ...s })),
      seq: 0,
      state: null,
    };

    this.ably = createAblyRealtime(this.clientId);
    this.channel = this.ably.channels.get(roomChannelName(this.roomId));
  }

  async connect(): Promise<void> {
    this.ably.connection.on((stateChange) => {
      this.callbacks.onStatusChange?.(stateChange.current);
    });

    await this.channel.attach();
    await this.channel.presence.enter({ role: 'host', name: this.snapshot.seats[0]?.name ?? 'Host' });

    await this.channel.subscribe(ABLY_MSG.SYNC_REQ, () => {
      void this.publishSnapshot();
    });

    await this.channel.subscribe(ABLY_MSG.SEAT_JOIN_REQ, (message) => {
      const req = message.data as SeatJoinRequestMsg;
      this.handleSeatJoin(req);
    });

    await this.channel.subscribe(ABLY_MSG.SEAT_LEAVE, (message) => {
      const req = message.data as SeatLeaveMsg;
      this.handleSeatLeave(req);
    });

    await this.channel.subscribe(ABLY_MSG.PLAYER_ACTION, (message) => {
      const msg = message.data as PlayerActionMsg;
      this.callbacks.onPlayerAction(msg);
    });

    await this.channel.presence.subscribe('leave', (member) => {
      let changed = false;
      for (const seat of this.snapshot.seats) {
        if (seat.kind === 'remote' && seat.clientId === member.clientId) {
          seat.connected = false;
          if (this.snapshot.status === 'lobby') {
            seat.clientId = null;
          }
          changed = true;
        }
      }
      if (changed) {
        this.emitAndPublishSnapshot();
      }
    });

    this.emitAndPublishSnapshot();
  }

  getSnapshot(): RoomSnapshot {
    return this.snapshot;
  }

  updateLobbyConfig(patch: { mapId?: string; maxRounds?: number; seats?: RoomSeat[] }): void {
    if (this.snapshot.status !== 'lobby') return;
    if (patch.mapId) this.snapshot.mapId = patch.mapId;
    if (patch.maxRounds) this.snapshot.maxRounds = patch.maxRounds;
    if (patch.seats) this.snapshot.seats = patch.seats.map((s) => ({ ...s }));
    this.emitAndPublishSnapshot();
  }

  markGameStarted(initialState: GameState): void {
    this.snapshot = {
      ...this.snapshot,
      status: 'playing',
      seq: this.snapshot.seq + 1,
      state: initialState,
    };
    this.emitAndPublishSnapshot();
  }

  async broadcastEvents(events: DomainEvent[], state: GameState): Promise<void> {
    if (this.closed) return;
    this.snapshot.seq += 1;
    this.snapshot.state = state;
    const payload: GameEventsMsg = {
      seq: this.snapshot.seq,
      events,
      state,
    };
    await this.channel.publish(ABLY_MSG.GAME_EVENTS, payload);
  }

  async sendDecisionRequest(msg: DecisionRequestMsg): Promise<void> {
    if (this.closed) return;
    await this.channel.publish(ABLY_MSG.DECISION_REQ, msg);
  }

  private handleSeatJoin(req: SeatJoinRequestMsg): void {
    // Reconnect check
    const existing = this.snapshot.seats.find(
      (s) => s.kind === 'remote' && s.clientId === req.clientId
    );
    if (existing) {
      existing.connected = true;
      if (req.name.trim()) existing.name = req.name.trim();
      this.emitAndPublishSnapshot();
      return;
    }

    if (this.snapshot.status !== 'lobby') {
      // Spectators still receive snapshot
      void this.publishSnapshot();
      return;
    }

    let seat: RoomSeat | undefined;
    if (req.preferredSeatIndex !== undefined) {
      const cand = this.snapshot.seats[req.preferredSeatIndex];
      if (cand && cand.kind === 'remote' && !cand.clientId) seat = cand;
    }
    if (!seat) {
      seat = this.snapshot.seats.find((s) => s.kind === 'remote' && !s.clientId);
    }

    if (seat) {
      seat.clientId = req.clientId;
      seat.name = req.name.trim() || this.formatRemoteName(seat.index);
      seat.connected = true;
      this.emitAndPublishSnapshot();
    } else {
      void this.publishSnapshot();
    }
  }

  private handleSeatLeave(req: SeatLeaveMsg): void {
    const seat = this.snapshot.seats[req.seatIndex];
    if (seat && seat.kind === 'remote' && seat.clientId === req.clientId) {
      seat.connected = false;
      if (this.snapshot.status === 'lobby') seat.clientId = null;
      this.emitAndPublishSnapshot();
    }
  }

  private emitAndPublishSnapshot(): void {
    const copy: RoomSnapshot = structuredClone(this.snapshot);
    this.callbacks.onSnapshot(copy);
    void this.publishSnapshot();
  }

  private async publishSnapshot(): Promise<void> {
    if (this.closed) return;
    await this.channel.publish(ABLY_MSG.ROOM_SNAPSHOT, this.snapshot);
  }

  async close(): Promise<void> {
    this.closed = true;
    try {
      await this.channel.presence.leave();
      this.channel.unsubscribe();
      this.ably.close();
    } catch {
      // ignore teardown errors
    }
  }
}

export interface GuestRoomCallbacks {
  onSnapshot: (snapshot: RoomSnapshot) => void;
  onGameEvents: (msg: GameEventsMsg) => void;
  onDecisionRequest: (msg: DecisionRequestMsg) => void;
  onStatusChange?: (status: string) => void;
}

/**
 * Guest-side Ably room controller (another browser player or spectator).
 */
export class AblyGuestRoom {
  readonly roomId: string;
  readonly clientId: string;
  readonly playerName: string;
  private ably: Ably.Realtime;
  private channel: Ably.RealtimeChannel;
  private callbacks: GuestRoomCallbacks;
  private closed = false;

  constructor(params: {
    roomId: string;
    clientId: string;
    playerName: string;
    callbacks: GuestRoomCallbacks;
  }) {
    this.roomId = params.roomId.toUpperCase();
    this.clientId = params.clientId;
    this.playerName = params.playerName;
    this.callbacks = params.callbacks;
    this.ably = createAblyRealtime(this.clientId);
    this.channel = this.ably.channels.get(roomChannelName(this.roomId));
  }

  async connect(): Promise<void> {
    this.ably.connection.on((stateChange) => {
      this.callbacks.onStatusChange?.(stateChange.current);
    });

    await this.channel.attach();
    await this.channel.presence.enter({ role: 'guest', name: this.playerName });

    await this.channel.subscribe(ABLY_MSG.ROOM_SNAPSHOT, (message) => {
      this.callbacks.onSnapshot(message.data as RoomSnapshot);
    });

    await this.channel.subscribe(ABLY_MSG.GAME_EVENTS, (message) => {
      this.callbacks.onGameEvents(message.data as GameEventsMsg);
    });

    await this.channel.subscribe(ABLY_MSG.DECISION_REQ, (message) => {
      const msg = message.data as DecisionRequestMsg;
      if (msg.targetClientId === this.clientId) {
        this.callbacks.onDecisionRequest(msg);
      }
    });

    // Request seat assignment & latest snapshot from host
    const joinReq: SeatJoinRequestMsg = {
      clientId: this.clientId,
      name: this.playerName,
    };
    await this.channel.publish(ABLY_MSG.SEAT_JOIN_REQ, joinReq);
    await this.channel.publish(ABLY_MSG.SYNC_REQ, { clientId: this.clientId });
  }

  async submitAction(
    reqId: string,
    seatIndex: number,
    action: PlayerAction,
    comment?: string
  ): Promise<void> {
    if (this.closed) return;
    const msg: PlayerActionMsg = {
      reqId,
      seatIndex,
      clientId: this.clientId,
      action,
      comment,
    };
    await this.channel.publish(ABLY_MSG.PLAYER_ACTION, msg);
  }

  async close(): Promise<void> {
    this.closed = true;
    try {
      await this.channel.presence.leave();
      this.channel.unsubscribe();
      this.ably.close();
    } catch {
      // ignore
    }
  }
}
