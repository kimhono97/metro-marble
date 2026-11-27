import { DomainEvent, GameState, PlayerAction, PlayerView, ReplayActionEntry, RuleOptions } from '../core';
import { AiDifficulty } from '../ai/localAi';

export type RoomSeatKind = 'host' | 'local_ai' | 'remote';

export interface RoomSeat {
  index: number;
  id: string;
  name: string;
  color: string;
  /** `host` marks the seat of whoever currently runs the game (it moves on a handover) */
  kind: RoomSeatKind;
  difficulty: AiDifficulty;
  /** Bound remote Ably clientId when kind === 'remote' and joined */
  clientId: string | null;
  connected: boolean;
  /** A dropped player's seat is being played by a stand-in AI (P-006) */
  delegated?: boolean;
}

export interface RoomSnapshot {
  roomId: string;
  hostClientId: string;
  /** Increases on every host handover; messages from a lower epoch are ignored (P-006) */
  hostEpoch: number;
  status: 'lobby' | 'playing';
  mapId: string;
  maxRounds: number;
  rules?: Partial<RuleOptions>;
  /** Per-decision timer kept by whoever hosts (0 = unlimited) */
  turnTimeoutSec?: number;
  seats: RoomSeat[];
  seq: number;
  state: GameState | null;
  /** App build the game runs on; only clients on this build may take over as host */
  appVersion?: string;
  /** Number of moves played so far (the move list itself travels in game:events / room:actions) */
  actionsCount?: number;
}

export interface SeatJoinRequestMsg {
  clientId: string;
  name: string;
  preferredSeatIndex?: number;
}

export interface SeatLeaveMsg {
  clientId: string;
  seatIndex: number;
}

export interface SyncRequestMsg {
  clientId: string;
  /** Ask for the move list from this index (sent when a client's list has a gap) */
  actionsFrom?: number;
}

export interface GameEventsMsg {
  seq: number;
  hostEpoch?: number;
  events: DomainEvent[];
  state: GameState;
  /** The move that produced these events (absent for the opening events) */
  entry?: ReplayActionEntry | null;
  /** Moves played after this one is applied */
  actionsCount?: number;
}

export interface DecisionRequestMsg {
  reqId: string;
  seatIndex: number;
  targetClientId: string;
  hostEpoch?: number;
  view: PlayerView;
  legalActions: PlayerAction[];
}

export interface PlayerActionMsg {
  reqId: string;
  seatIndex: number;
  clientId: string;
  action: PlayerAction;
  comment?: string;
}

/** A guest takes over as host after the previous host left (P-006) */
export interface HostClaimMsg {
  hostEpoch: number;
  clientId: string;
  seatIndex: number;
  previousHostClientId: string;
  actionsCount: number;
}

/** Part of the move list, for clients that missed some moves */
export interface RoomActionsMsg {
  hostEpoch: number;
  from: number;
  entries: ReplayActionEntry[];
  targetClientId: string;
}

/** What each participant announces in Ably presence */
export interface PresenceData {
  role: 'host' | 'guest' | 'agent';
  name: string;
  /** App build, so only clients running the same engine can take over as host */
  appVersion?: string;
  canHost?: boolean;
}

export const ABLY_MSG = {
  ROOM_SNAPSHOT: 'room:snapshot',
  SYNC_REQ: 'room:sync_req',
  SEAT_JOIN_REQ: 'seat:join_req',
  SEAT_LEAVE: 'seat:leave',
  GAME_EVENTS: 'game:events',
  DECISION_REQ: 'game:decision_req',
  PLAYER_ACTION: 'game:player_action',
  HOST_CLAIM: 'room:host_claim',
  ROOM_ACTIONS: 'room:actions',
} as const;

export function roomChannelName(roomId: string): string {
  return `metro-marble:room:${roomId.trim().toUpperCase()}`;
}

export function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export function generateClientId(prefix = 'cli'): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}
