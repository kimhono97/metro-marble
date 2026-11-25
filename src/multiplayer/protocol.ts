import { DomainEvent, GameState, PlayerAction, PlayerView, RuleOptions } from '../core';
import { AiDifficulty } from '../ai/localAi';

export type RoomSeatKind = 'host' | 'local_ai' | 'remote';

export interface RoomSeat {
  index: number;
  id: string;
  name: string;
  color: string;
  kind: RoomSeatKind;
  difficulty: AiDifficulty;
  /** Bound remote Ably clientId when kind === 'remote' and joined */
  clientId: string | null;
  connected: boolean;
}

export interface RoomSnapshot {
  roomId: string;
  hostClientId: string;
  status: 'lobby' | 'playing';
  mapId: string;
  maxRounds: number;
  rules?: Partial<RuleOptions>;
  seats: RoomSeat[];
  seq: number;
  state: GameState | null;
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

export interface GameEventsMsg {
  seq: number;
  events: DomainEvent[];
  state: GameState;
}

export interface DecisionRequestMsg {
  reqId: string;
  seatIndex: number;
  targetClientId: string;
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

export const ABLY_MSG = {
  ROOM_SNAPSHOT: 'room:snapshot',
  SYNC_REQ: 'room:sync_req',
  SEAT_JOIN_REQ: 'seat:join_req',
  SEAT_LEAVE: 'seat:leave',
  GAME_EVENTS: 'game:events',
  DECISION_REQ: 'game:decision_req',
  PLAYER_ACTION: 'game:player_action',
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
