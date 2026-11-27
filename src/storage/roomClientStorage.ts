/**
 * Per-room client ids (P-006): coming back to the same room code on this device reuses the same
 * Ably clientId, so the host recognises the player and hands their seat back. Kept for 24 hours,
 * at most 10 rooms. Never put into links (a shared link must not hand over someone's seat).
 */
const STORAGE_KEY = 'metro-marble.room-client.v1';
const MAX_ROOMS = 10;
const TTL_MS = 24 * 60 * 60 * 1000;

interface Entry {
  clientId: string;
  savedAt: number;
}

function load(): Record<string, Entry> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, Entry>) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function save(map: Record<string, Entry>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors (private mode)
  }
}

/** The clientId this device uses in `roomCode`, created with `generate` the first time */
export function getRoomClientId(roomCode: string, generate: () => string, now = Date.now()): string {
  const code = roomCode.trim().toUpperCase();
  const map = load();
  for (const [k, v] of Object.entries(map)) {
    if (!v || typeof v.clientId !== 'string' || now - v.savedAt > TTL_MS) delete map[k];
  }
  const entry = map[code];
  const clientId = entry ? entry.clientId : generate();
  map[code] = { clientId, savedAt: now };
  const keep = Object.entries(map)
    .sort((a, b) => b[1].savedAt - a[1].savedAt)
    .slice(0, MAX_ROOMS);
  save(Object.fromEntries(keep));
  return clientId;
}
