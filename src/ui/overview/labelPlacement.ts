/**
 * Station label placement for the 2D strategic map (ISS-032).
 *
 * Greedy candidate search avoiding station circles, player badges, other labels and the map frame,
 * followed by repair passes that re-place labels still overlapping a neighbour. A label that cannot
 * find a clear single-line spot may split into two lines (station name over price), which halves
 * its width — long Cyrillic or Latin labels in dense downtowns need that.
 *
 * Pure geometry (no DOM): text widths are estimated per script so the solver sees the real size.
 */

export interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

export type LabelAnchor = 'middle' | 'start' | 'end';

export interface LabelPlacement {
  /** Anchor point of the first line's baseline */
  x: number;
  y: number;
  anchor: LabelAnchor;
  /** True when the label is drawn as two lines: name, then price */
  twoLine: boolean;
  /** Estimated extent used for collisions (world units) */
  box: Box;
}

export interface LabelText {
  name: string;
  price: string;
  /**
   * Between name and price on a one-line label (default a space). Arabic uses "، " so a name
   * ending in a number does not run into the price ("أولجيرو 4، 18 مليار ₩").
   */
  joiner?: string;
}

/** One-line label text: name, joiner, price */
export function singleLineLabel(text: LabelText): string {
  return `${text.name}${text.joiner ?? ' '}${text.price}`;
}

export interface LabelSite {
  id: string;
  x: number;
  z: number;
}

export function boxesOverlapArea(a: Box, b: Box): number {
  const ox = Math.max(0, Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0));
  const oy = Math.max(0, Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0));
  return ox * oy;
}

/** Full-width scripts: Hangul, CJK ideographs, kana, full-width forms */
const WIDE = /[ᄀ-ᇿ⺀-〿぀-ヿ㄀-鿿가-힯豈-﫿＀-｠]/;
/** Devanagari vowel signs and other combining marks that add little or no width */
const COMBINING = /[̀-ͯऀ-ःऺ-ॏ॑-ॗॢॣ]/;
const DEVANAGARI = /[ऀ-ॿ]/;
/**
 * Thai, measured in Noto Sans Thai bold (Chrome, 2026-12-01): vowel and tone marks stacked above or
 * below the consonant take no width, the vowels written before or after it (เ แ โ ใ ไ, ะ า ำ)
 * 0.34–0.45 em, consonants about 0.6 em.
 */
const THAI_MARK = /[ัิ-ฺ็-๎]/;
const THAI_VOWEL = /[ะาำเ-ๅ]/;
const THAI = /[ก-๛]/;
/**
 * Arabic, fitted to Noto Sans Arabic bold (Chrome, 2026-12-01, 29 station names): joined letters vary
 * with their shape, so three classes — alef, lam and the other non-connecting letters ~0.38 em, the
 * wide teeth and loops (س ش ص ض ط ظ ق ف ك غ ع خ ح ج) ~0.73 em, the rest ~0.50 em; harakat take none.
 */
const ARABIC_MARK = /[ً-ٰٟ]/;
const ARABIC_NARROW = /[اأإآلرزودذةء]/;
const ARABIC_WIDE = /[سشصضطظقفكغعخحج]/;
const ARABIC = /[؀-ۿ]/;
const NARROW = /[\s.,·:;'!|ijlrtI1()[\]₩¥€£$₽]/;

/**
 * Safety factor over the per-character table: measured real widths (Noto Sans family, bold, Chrome)
 * ran 1.01–1.10× the table at the median and up to 1.2× (2026-11-27, Seoul labels in 7 locales).
 */
const WIDTH_SAFETY = 1.12;

/** Estimated advance width of bold label text, in em */
export function estimateTextEm(text: string): number {
  return rawTextEm(text) * WIDTH_SAFETY;
}

function rawTextEm(text: string): number {
  let em = 0;
  for (const ch of text) {
    if (WIDE.test(ch)) em += 1.0;
    else if (COMBINING.test(ch)) em += 0.12;
    else if (DEVANAGARI.test(ch)) em += 0.66;
    else if (THAI_MARK.test(ch)) continue;
    else if (THAI_VOWEL.test(ch)) em += 0.42;
    else if (THAI.test(ch)) em += 0.62;
    else if (ARABIC_MARK.test(ch)) continue;
    else if (ARABIC_NARROW.test(ch)) em += 0.38;
    else if (ARABIC_WIDE.test(ch)) em += 0.73;
    else if (ARABIC.test(ch)) em += 0.5;
    else if (NARROW.test(ch)) em += 0.3;
    else if (/[A-ZМШЩЖЮФ@mwMW]/.test(ch)) em += 0.78;
    else em += 0.58;
  }
  return em;
}

interface Candidate {
  dx: number;
  dy: number;
  anchor: LabelAnchor;
  bias: number;
  twoLine: boolean;
}

/** Offsets in world units (station circle radius ≈ 0.62), tuned for a 0.6 font */
const SINGLE: Omit<Candidate, 'twoLine'>[] = [
  { dx: 0, dy: 1.24, anchor: 'middle', bias: 0 },
  { dx: 0, dy: -0.96, anchor: 'middle', bias: 0.05 },
  { dx: 0.9, dy: 0.24, anchor: 'start', bias: 0.1 },
  { dx: -0.9, dy: 0.24, anchor: 'end', bias: 0.1 },
  { dx: 0.76, dy: 1.14, anchor: 'start', bias: 0.18 },
  { dx: -0.76, dy: 1.14, anchor: 'end', bias: 0.18 },
  { dx: 0.76, dy: -0.88, anchor: 'start', bias: 0.2 },
  { dx: -0.76, dy: -0.88, anchor: 'end', bias: 0.2 },
  { dx: 0, dy: 1.85, anchor: 'middle', bias: 0.35 },
  { dx: 0, dy: -1.55, anchor: 'middle', bias: 0.35 },
  { dx: 1.1, dy: 1.75, anchor: 'start', bias: 0.45 },
  { dx: -1.1, dy: 1.75, anchor: 'end', bias: 0.45 },
  { dx: 1.1, dy: -1.45, anchor: 'start', bias: 0.45 },
  { dx: -1.1, dy: -1.45, anchor: 'end', bias: 0.45 },
  { dx: 0, dy: 2.45, anchor: 'middle', bias: 0.6 },
  { dx: 0, dy: -2.15, anchor: 'middle', bias: 0.6 },
];

/** Single-line spots first; the same spots as two lines cost a little more */
const CANDIDATES: Candidate[] = [
  ...SINGLE.map((c) => ({ ...c, twoLine: false })),
  ...SINGLE.map((c) => ({ ...c, bias: c.bias + 0.3, twoLine: true })),
];

/** Repair passes over labels that still overlap a neighbour after the greedy pass */
const REPAIR_PASSES = 6;

/** Line height of a two-line label as a multiple of the font size */
export const LABEL_LINE_HEIGHT_EM = 1.1;

export interface LabelLayoutOptions {
  fontSize: number;
  playerMarkerBoxes: Box[];
  /** Fitted map frame: labels sticking out of it get clipped at zoom 1 */
  frame: Box;
  /** Station circle half-size used for collisions */
  circleRadius?: number;
}

/** Box of a label drawn at candidate `c` from site (x, z) */
export function labelBox(site: { x: number; z: number }, c: Candidate, text: LabelText, fontSize: number): Box {
  const scale = fontSize / 0.6;
  const lineGap = LABEL_LINE_HEIGHT_EM * fontSize;
  const w = c.twoLine
    ? Math.max(estimateTextEm(text.name), estimateTextEm(text.price)) * fontSize
    : estimateTextEm(singleLineLabel(text)) * fontSize;
  const width = Math.max(1.8 * scale, w);
  const lx = site.x + c.dx * scale;
  // Two-line labels above the station grow upward so the second line stays clear of the circle
  const ly = site.z + c.dy * scale - (c.twoLine && c.dy < 0 ? lineGap : 0);
  const x0 = c.anchor === 'middle' ? lx - width / 2 : c.anchor === 'start' ? lx : lx - width;
  // Rendered line box: 1.17 em above the baseline, 0.31 em below (0.39 em for Devanagari)
  const ascent = fontSize * 1.17;
  const descent = fontSize * (DEVANAGARI.test(text.name) ? 0.42 : 0.35);
  return { x0, y0: ly - ascent, x1: x0 + width, y1: ly + descent + (c.twoLine ? lineGap : 0) };
}

function anchorPoint(site: { x: number; z: number }, c: Candidate, fontSize: number) {
  const scale = fontSize / 0.6;
  const lineGap = LABEL_LINE_HEIGHT_EM * fontSize;
  return {
    x: site.x + c.dx * scale,
    y: site.z + c.dy * scale - (c.twoLine && c.dy < 0 ? lineGap : 0),
  };
}

/** Upper bound on annealing steps after the greedy and repair passes (each costs O(labels)); stops early once untangled */
const ANNEAL_STEPS = 50000;

/**
 * Simulated annealing over candidate choices, for knots the greedy passes cannot untie because
 * several labels have to move at once. Seeded PRNG, so the layout stays deterministic; it only
 * runs while some label still overlaps another, and keeps the best layout it has seen.
 */
function anneal(
  sites: LabelSite[],
  textOf: (s: LabelSite) => LabelText,
  chosen: Candidate[],
  boxes: Box[],
  costOf: (i: number, c: Candidate, box: Box) => number,
  labelOverlap: (i: number, box: Box) => number,
  fontSize: number
): void {
  const n = sites.length;
  const overlapping = () => sites.map((_, i) => i).filter((i) => labelOverlap(i, boxes[i]) >= 0.01);
  if (n < 2 || overlapping().length === 0) return;

  let seed = 0x9e3779b9;
  const rand = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), seed | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  // A label's own cost counts its overlaps with every other label, so the total counts each pair
  // twice — consistent between the before/after of a single move, which is all that matters here.
  const total = () => sites.reduce((sum, _, i) => sum + costOf(i, chosen[i], boxes[i]), 0);
  let current = total();
  let best = current;
  let bestChosen = [...chosen];
  let bestBoxes = [...boxes];
  let troubledCache: number[] = [];

  for (let step = 0; step < ANNEAL_STEPS; step++) {
    const temp = 1.5 * Math.pow(0.002, step / ANNEAL_STEPS);
    // Mostly move labels that are in trouble, sometimes a neighbour that blocks them
    if (step % 50 === 0) {
      troubledCache = overlapping();
      // Untangled: keep this layout (no label overlaps beats a lower cost with one) and stop early
      if (troubledCache.length === 0) {
        bestChosen = [...chosen];
        bestBoxes = [...boxes];
        break;
      }
    }
    const troubled = step % 4 === 3 ? null : troubledCache;
    const i = troubled && troubled.length ? troubled[Math.floor(rand() * troubled.length)] : Math.floor(rand() * n);
    const site = sites[i];
    const text = textOf(site);
    const c = CANDIDATES[Math.floor(rand() * CANDIDATES.length)];
    if (c === chosen[i] || (c.twoLine && !text.price)) continue;
    const box = labelBox(site, c, text, fontSize);
    const oldC = chosen[i];
    const oldBox = boxes[i];
    const before = costOf(i, oldC, oldBox) + labelOverlap(i, oldBox) * 14;
    chosen[i] = c;
    boxes[i] = box;
    const after = costOf(i, c, box) + labelOverlap(i, box) * 14;
    const delta = after - before;
    if (delta <= 0 || rand() < Math.exp(-delta / temp)) {
      current += delta;
      if (current < best - 1e-9) {
        best = current;
        bestChosen = [...chosen];
        bestBoxes = [...boxes];
      }
    } else {
      chosen[i] = oldC;
      boxes[i] = oldBox;
    }
  }
  for (let i = 0; i < n; i++) {
    chosen[i] = bestChosen[i];
    boxes[i] = bestBoxes[i];
  }
}

/**
 * Place every site's label. Deterministic: same input → same layout.
 * Order: most crowded stations first, then repair passes over labels that still overlap, then
 * annealing when overlaps remain.
 */
export function computeLabelPlacements(
  sites: LabelSite[],
  textById: Record<string, LabelText>,
  options: LabelLayoutOptions
): Record<string, LabelPlacement> {
  const { fontSize, playerMarkerBoxes, frame } = options;
  const r = options.circleRadius ?? 0.62;
  const circleBoxes: Box[] = sites.map((s) => ({ x0: s.x - r, y0: s.z - r, x1: s.x + r, y1: s.z + r }));
  const textOf = (s: LabelSite): LabelText => textById[s.id] ?? { name: s.id, price: '' };

  const nearest = sites.map((s) =>
    Math.min(Infinity, ...sites.filter((o) => o.id !== s.id).map((o) => Math.hypot(o.x - s.x, o.z - s.z)))
  );
  const order = sites.map((_, i) => i).sort((a, b) => nearest[a] - nearest[b] || a - b);

  const chosen: (Candidate | null)[] = sites.map(() => null);
  const boxes: (Box | null)[] = sites.map(() => null);

  const labelOverlap = (i: number, box: Box): number => {
    let sum = 0;
    for (let j = 0; j < sites.length; j++) {
      const b = boxes[j];
      if (j !== i && b) sum += boxesOverlapArea(box, b);
    }
    return sum;
  };

  const costOf = (i: number, c: Candidate, box: Box): number => {
    let cost = c.bias + labelOverlap(i, box) * 14;
    for (let k = 0; k < circleBoxes.length; k++) {
      if (k !== i) cost += boxesOverlapArea(box, circleBoxes[k]) * 8;
    }
    for (const mb of playerMarkerBoxes) cost += boxesOverlapArea(box, mb) * 12;
    const area = (box.x1 - box.x0) * (box.y1 - box.y0);
    cost += (area - boxesOverlapArea(box, frame)) * 10;
    return cost;
  };

  const placeBest = (i: number) => {
    const site = sites[i];
    const text = textOf(site);
    let best: Candidate = CANDIDATES[0];
    let bestBox = labelBox(site, best, text, fontSize);
    let bestCost = Infinity;
    for (const c of CANDIDATES) {
      if (c.twoLine && !text.price) continue;
      const box = labelBox(site, c, text, fontSize);
      const cost = costOf(i, c, box);
      if (cost < bestCost - 1e-9) {
        bestCost = cost;
        best = c;
        bestBox = box;
      }
    }
    chosen[i] = best;
    boxes[i] = bestBox;
  };

  for (const i of order) placeBest(i);

  for (let pass = 0; pass < REPAIR_PASSES; pass++) {
    let moved = false;
    for (const i of order) {
      const box = boxes[i]!;
      if (labelOverlap(i, box) < 0.01) continue;
      const before = chosen[i];
      boxes[i] = null;
      placeBest(i);
      if (chosen[i] !== before) moved = true;
    }
    if (!moved) break;
  }

  anneal(sites, textOf, chosen as Candidate[], boxes as Box[], costOf, labelOverlap, fontSize);

  const result: Record<string, LabelPlacement> = {};
  sites.forEach((site, i) => {
    const c = chosen[i]!;
    const p = anchorPoint(site, c, fontSize);
    result[site.id] = { x: p.x, y: p.y, anchor: c.anchor, twoLine: c.twoLine, box: boxes[i]! };
  });
  return result;
}
