const STORAGE_KEY = 'metro-marble:recent-room:v1';
const ROOM_CODE_PATTERN = /^[A-Z0-9]{4,8}$/;

/** Normalizes a room code the way the join form does; returns null if it is not a plausible code. */
export function normalizeRoomCode(raw: string | null | undefined): string | null {
  const code = (raw ?? '').trim().toUpperCase();
  return ROOM_CODE_PATTERN.test(code) ? code : null;
}

/** The code of the online room this browser most recently joined as a guest, if any. */
export function loadRecentRoomCode(): string | null {
  try {
    return normalizeRoomCode(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function saveRecentRoomCode(roomCode: string): void {
  const code = normalizeRoomCode(roomCode);
  if (!code) return;
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // Storage unavailable (private mode, quota): the shortcut is a convenience only.
  }
}
