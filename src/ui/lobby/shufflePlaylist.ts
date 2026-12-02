/**
 * Shuffle order for the lobby sound room: every track once per round in random order, and a new
 * shuffle for the next round that never starts with the track the previous round ended on.
 *
 * Pure and UI-side on purpose: it takes its randomness as a parameter (`Math.random` in the
 * sound room, a seeded generator in tests) and never touches the game's replay RNG in `src/core/`.
 */

/** Uniform random number in [0, 1), like `Math.random` */
export type RandomFn = () => number;

export interface ShuffleState<T> {
  /** This round's order: every track exactly once */
  order: readonly T[];
  /** Index of the playing track in `order` */
  index: number;
  /** 1-based round counter */
  round: number;
  /** Order of the following round, drawn as soon as the last track of this round starts */
  nextRound: readonly T[] | null;
}

function pickIndex(random: RandomFn, size: number): number {
  return Math.min(size - 1, Math.floor(random() * size));
}

/**
 * One round: the distinct `items` in random order (Fisher–Yates). With `avoidFirst`, the round
 * does not start with that item (swapped with another position) whenever there are two or more.
 */
export function shuffleRound<T>(items: readonly T[], random: RandomFn, avoidFirst?: T): T[] {
  const order = [...new Set(items)];
  for (let i = order.length - 1; i > 0; i--) {
    const j = pickIndex(random, i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (order.length > 1 && avoidFirst !== undefined && order[0] === avoidFirst) {
    const j = 1 + pickIndex(random, order.length - 1);
    [order[0], order[j]] = [order[j], order[0]];
  }
  return order;
}

function withNextRound<T>(state: ShuffleState<T>, items: readonly T[], random: RandomFn): ShuffleState<T> {
  const atLast = state.index >= state.order.length - 1;
  if (!atLast || state.nextRound) return state;
  return { ...state, nextRound: shuffleRound(items, random, state.order[state.order.length - 1]) };
}

/**
 * Start shuffling `items`. `avoidFirst` (the track playing when shuffle is turned on) is not
 * picked first, so turning shuffle on always changes the music.
 */
export function startShuffle<T>(items: readonly T[], random: RandomFn, avoidFirst?: T): ShuffleState<T> {
  const state: ShuffleState<T> = {
    order: shuffleRound(items, random, avoidFirst),
    index: 0,
    round: 1,
    nextRound: null,
  };
  return withNextRound(state, items, random);
}

/** Playing track, or undefined for an empty playlist */
export function currentTrack<T>(state: ShuffleState<T>): T | undefined {
  return state.order[state.index];
}

/** Track that `advanceShuffle` will move to (known in advance, also across a round boundary) */
export function upcomingTrack<T>(state: ShuffleState<T>): T | undefined {
  if (state.index < state.order.length - 1) return state.order[state.index + 1];
  return state.nextRound?.[0];
}

/** Move to the next track, starting the pre-drawn next round after the last one */
export function advanceShuffle<T>(state: ShuffleState<T>, items: readonly T[], random: RandomFn): ShuffleState<T> {
  if (state.order.length === 0) return state;
  const next: ShuffleState<T> =
    state.index < state.order.length - 1
      ? { ...state, index: state.index + 1 }
      : {
          order: state.nextRound ?? shuffleRound(items, random, state.order[state.order.length - 1]),
          index: 0,
          round: state.round + 1,
          nextRound: null,
        };
  return withNextRound(next, items, random);
}
