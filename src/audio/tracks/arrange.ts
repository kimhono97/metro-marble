/**
 * Small arranging helpers for the three-act city scores (P-009): build one bar of a lane from
 * (step, value) hits, and chain bars into a lane.
 */

/** One bar of `barSteps` steps with the given hits; every other step is a rest. */
export function bar<T>(barSteps: number, hitsAt: Array<[number, T]>): (T | null)[] {
  const out: (T | null)[] = Array(barSteps).fill(null);
  for (const [step, value] of hitsAt) {
    if (step < 0 || step >= barSteps) throw new Error(`Hit at step ${step} is outside a ${barSteps}-step bar`);
    out[step] = value;
  }
  return out;
}

/** Concatenate bars rendered from per-bar data. */
export function bars<B, T>(data: B[], render: (b: B, index: number) => (T | null)[]): (T | null)[] {
  return data.flatMap((b, i) => render(b, i));
}
