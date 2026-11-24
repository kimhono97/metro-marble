/** Deterministic Mulberry32 PRNG */
export function nextRand(state: number): [number, number] {
  let t = (state + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  const value = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  return [value, (state + 0x6d2b79f5) | 0];
}

export function rollDie(state: number): [number, number] {
  const [r, next] = nextRand(state);
  return [Math.floor(r * 6) + 1, next];
}

export function shuffleArray<T>(items: readonly T[], state: number): [T[], number] {
  const arr = [...items];
  let s = state;
  for (let i = arr.length - 1; i > 0; i--) {
    const [r, next] = nextRand(s);
    s = next;
    const j = Math.floor(r * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return [arr, s];
}
