/**
 * Pure room helpers (P-006): who takes over as host, and which connection changes a new room
 * snapshot announces. Every client computes the same answers from the same snapshot and presence.
 */
import type { PresenceData, RoomSeat, RoomSnapshot } from './protocol';

/**
 * Seat that should take over hosting: the lowest-numbered seat bound to a present browser guest
 * that runs the same app build. External agents and spectators never host.
 */
export function pickSuccessor(
  seats: RoomSeat[],
  presence: ReadonlyMap<string, PresenceData | undefined>,
  opts: { appVersion: string; previousHostClientId: string; excluded?: ReadonlySet<string> }
): RoomSeat | null {
  const candidates = seats
    .filter((s) => {
      if (!s.clientId || s.clientId === opts.previousHostClientId) return false;
      if (opts.excluded?.has(s.clientId)) return false;
      const p = presence.get(s.clientId);
      return !!p && p.role === 'guest' && p.canHost === true && p.appVersion === opts.appVersion;
    })
    .sort((a, b) => a.index - b.index);
  return candidates[0] ?? null;
}

/** Two clients claimed the same epoch at once: the lower seat keeps it */
export function claimWins(a: { hostEpoch: number; seatIndex: number }, b: { hostEpoch: number; seatIndex: number }): boolean {
  if (a.hostEpoch !== b.hostEpoch) return a.hostEpoch > b.hostEpoch;
  return a.seatIndex < b.seatIndex;
}

export type RoomChange =
  | { code: 'seatDisconnected'; seatIndex: number; name: string }
  | { code: 'seatReconnected'; seatIndex: number; name: string }
  | { code: 'seatDelegated'; seatIndex: number; name: string }
  | { code: 'seatUndelegated'; seatIndex: number; name: string }
  | { code: 'hostChanged'; seatIndex: number; name: string };

/** Connection changes between two snapshots of a game in progress, in seat order */
export function diffRoomSnapshots(prev: RoomSnapshot | null, next: RoomSnapshot): RoomChange[] {
  if (!prev || prev.status !== 'playing' || next.status !== 'playing') return [];
  const out: RoomChange[] = [];
  if (next.hostEpoch > prev.hostEpoch && next.hostClientId !== prev.hostClientId) {
    const seat = next.seats.find((s) => s.clientId === next.hostClientId);
    if (seat) out.push({ code: 'hostChanged', seatIndex: seat.index, name: seat.name });
  }
  for (const seat of next.seats) {
    const before = prev.seats[seat.index];
    if (!before || seat.kind === 'local_ai') continue;
    // A seat that just stopped being the host seat is reported by hostChanged, not as a drop
    const wasHostSeat = before.kind === 'host' && seat.kind !== 'host';
    if (before.connected && !seat.connected && !wasHostSeat) {
      out.push({ code: 'seatDisconnected', seatIndex: seat.index, name: seat.name });
    } else if (!before.connected && seat.connected) {
      out.push({ code: 'seatReconnected', seatIndex: seat.index, name: seat.name });
    }
    if (!before.delegated && seat.delegated) out.push({ code: 'seatDelegated', seatIndex: seat.index, name: seat.name });
    else if (before.delegated && !seat.delegated) out.push({ code: 'seatUndelegated', seatIndex: seat.index, name: seat.name });
  }
  return out;
}
