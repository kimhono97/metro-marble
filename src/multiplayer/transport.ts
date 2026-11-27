/**
 * Room transport port (P-006): what the room logic needs from a realtime channel. The Ably adapter
 * (`ablyRoom.ts`, loaded on demand) and the in-memory bus used by tests both implement it, so
 * reconnects and host handovers can be exercised without a network.
 */
import type { PresenceData } from './protocol';

export interface PresenceMember {
  clientId: string;
  data: PresenceData | undefined;
}

export type PresenceAction = 'enter' | 'present' | 'update' | 'leave';

export interface RoomTransport {
  readonly clientId: string;
  /** Attach to the room channel and enter presence */
  connect(presence: PresenceData): Promise<void>;
  publish(name: string, data: unknown): Promise<void>;
  /** `fromClientId` is the publisher (messages are echoed back to their sender too) */
  subscribe(name: string, handler: (data: unknown, fromClientId: string | undefined) => void): void;
  onPresence(handler: (action: PresenceAction, member: PresenceMember) => void): void;
  updatePresence(presence: PresenceData): Promise<void>;
  presenceMembers(): Promise<PresenceMember[]>;
  /** Connection state names (`connecting`, `connected`, `disconnected`, `suspended`, `failed`, …) */
  onStatus(handler: (status: string) => void): void;
  /** Channel attached again after a drop; `resumed` false means messages may have been missed */
  onReattached(handler: (resumed: boolean) => void): void;
  close(): Promise<void>;
}
