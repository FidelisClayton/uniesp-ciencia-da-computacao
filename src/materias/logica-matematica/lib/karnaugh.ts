/**
 * Karnaugh maps for 2, 3 and 4 variables (aulas 09-10). Pure logic, no drawing.
 * Port of kSolve / kRuns / kPlace / kSame / kDiff / kSwap / kGen / kWhy and the walkthrough
 * order of `.migracao/legacy/prova-2-src.html`.
 *
 * Conventions (same as the page): variables A, B, C, D with A the most significant bit; cell number
 * m is the truth-table row (0-based), A first. Rows are the first variable(s), columns the rest:
 *   2 variables: A in rows (0, 1), B in columns (0, 1)
 *   3 variables: A in rows (0, 1), BC in columns (00, 01, 11, 10)
 *   4 variables: AB in rows (00, 01, 11, 10), CD in columns (00, 01, 11, 10)
 * Gray order 00, 01, 11, 10 makes neighbours differ by one bit, and the edges touch (wrap-around).
 * Terms are written like the page does: "!A·B·!C", joined with "+"; "0" and "1" for the constants.
 */

import {
  type Bit,
  type Rng,
  boolAssignments,
  evaluateBool,
  findBoolDifference,
  boolVariables,
  literalCount,
  parseBool,
} from './booleana';

export type MapSize = 2 | 3 | 4;

const popcount = (x: number) => x.toString(2).replace(/0/g, '').length;
const bits = (value: number, width: number) => value.toString(2).padStart(width, '0');
const letters = (n: number) => 'ABCD'.slice(0, n).split('');

// ---------- layout ----------

/** Gray code order for a 1- or 2-bit label: [0, 1] or [0, 1, 3, 2] (00, 01, 11, 10). */
export const grayOrder = (width: 1 | 2): number[] => (width === 1 ? [0, 1] : [0, 1, 3, 2]);

export function karnaughLayout(n: MapSize) {
  const rowWidth = n === 4 ? 2 : 1;
  const colWidth = n - rowWidth;
  return {
    variables: letters(n),
    rowVariables: letters(n).slice(0, rowWidth),
    colVariables: letters(n).slice(rowWidth),
    rowWidth,
    colWidth,
    /** Row labels (as numbers) from top to bottom. */
    rowOrder: grayOrder(rowWidth as 1 | 2),
    colOrder: grayOrder(colWidth as 1 | 2),
  };
}

export interface KarnaughCell {
  minterm: number;
  value: Bit;
  /** Label bits of its row and column, as strings ("10"). */
  rowBits: string;
  colBits: string;
  /** Position on the grid, from the top-left. */
  row: number;
  col: number;
}

/** Row and column labels of a cell. */
export function karnaughPosition(n: MapSize, minterm: number) {
  const { rowWidth, colWidth, rowOrder, colOrder } = karnaughLayout(n);
  const r = minterm >> colWidth;
  const c = minterm & ((1 << colWidth) - 1);
  return { rowBits: bits(r, rowWidth), colBits: bits(c, colWidth), row: rowOrder.indexOf(r), col: colOrder.indexOf(c) };
}

/** The grid, rows top to bottom, each row left to right in Gray order. */
export function karnaughCells(n: MapSize, ones: Iterable<number>): KarnaughCell[][] {
  const on = new Set(ones);
  const { colWidth, rowOrder, colOrder } = karnaughLayout(n);
  return rowOrder.map((r, row) =>
    colOrder.map((c, col) => {
      const minterm = (r << colWidth) | c;
      return { minterm, value: (on.has(minterm) ? 1 : 0) as Bit, ...karnaughPosition(n, minterm), row, col };
    }),
  );
}

// ---------- solver ----------

export interface KarnaughGroup {
  /** Letters that stay fixed in the group (bit i of the mask is letter i, A = highest bit). */
  mask: number;
  /** Values of the fixed letters. */
  value: number;
  /** Cells covered, ascending. */
  cells: number[];
  /** 1, 2, 4, 8 or 16 cells. */
  size: number;
  /** Product term, e.g. "!B·C·D". */
  term: string;
}

export interface KarnaughSolution {
  /** Chosen groups: fewest groups, then fewest letters; larger groups first. */
  groups: KarnaughGroup[];
  terms: string[];
  /** Minimal sum of products ("0" for an empty map, "1" for a full one). */
  expression: string;
  /** Total letters in the expression. */
  literals: number;
}

const termText = (n: number, mask: number, value: number) =>
  letters(n)
    .map((v, i) => {
      const b = 1 << (n - 1 - i);
      return mask & b ? (value & b ? v : '!' + v) : '';
    })
    .filter(Boolean)
    .join('·') || '1';

/**
 * Minimal sum of products: all prime implicants, the essential ones, then the cheapest cover of the
 * rest (fewest terms, then fewest letters; first found wins ties). Same result as the legacy kSolve.
 */
export function solveKarnaugh(n: MapSize, ones: Iterable<number>): KarnaughSolution {
  const N = 1 << n;
  const ms = [...new Set(ones)];
  const onesMask = ms.reduce((s, m) => s | (1 << m), 0);
  if (!onesMask) return { groups: [], terms: [], expression: '0', literals: 0 };

  type Cube = { mask: number; val: number; cm: number };
  const cubes: Cube[] = [];
  for (let mask = 0; mask < N; mask++)
    for (let val = 0; val < N; val++) {
      if (val & ~mask) continue;
      let cm = 0;
      for (let m = 0; m < N; m++) if ((m & mask) === val) cm |= 1 << m;
      if ((cm & onesMask) === cm) cubes.push({ mask, val, cm });
    }
  const primes = cubes.filter((c) => !cubes.some((d) => d.cm !== c.cm && (d.cm & c.cm) === c.cm));
  const essential = primes.filter((p) =>
    ms.some((m) => (p.cm >> m) & 1 && primes.filter((q) => (q.cm >> m) & 1).length === 1),
  );
  const covered = essential.reduce((s, p) => s | p.cm, 0);
  const candidates = primes.filter((p) => !essential.includes(p) && p.cm & onesMask & ~covered);

  // shortcut: brute force over the non-essential primes, fine for 4 variables at most
  let best = { subset: 0, terms: 1e9, lits: 1e9 };
  for (let s = 0; s < 1 << candidates.length; s++) {
    let cm = covered;
    let t = 0;
    let l = 0;
    for (let j = 0; j < candidates.length; j++)
      if ((s >> j) & 1) {
        cm |= candidates[j]!.cm;
        t++;
        l += popcount(candidates[j]!.mask);
      }
    if (cm !== onesMask) continue;
    if (t < best.terms || (t === best.terms && l < best.lits)) best = { subset: s, terms: t, lits: l };
  }

  const chosen = [...essential, ...candidates.filter((_, j) => (best.subset >> j) & 1)].sort(
    (a, b) => popcount(a.mask) - popcount(b.mask) || a.cm - b.cm,
  );
  const groups: KarnaughGroup[] = chosen.map((c) => ({
    mask: c.mask,
    value: c.val,
    cells: Array.from({ length: N }, (_, m) => m).filter((m) => (c.cm >> m) & 1),
    size: 1 << (n - popcount(c.mask)),
    term: termText(n, c.mask, c.val),
  }));
  return {
    groups,
    terms: groups.map((g) => g.term),
    expression: groups.map((g) => g.term).join('+'),
    literals: chosen.reduce((s, c) => s + popcount(c.mask), 0),
  };
}

// ---------- group geometry and explanation ----------

export interface Run {
  start: number;
  length: number;
  /** First piece of a group that wraps around the edge: it continues past the start side. */
  wrapsBefore: boolean;
  /** Last piece of a group that wraps around the edge: it continues past the end side. */
  wrapsAfter: boolean;
}

/** Consecutive runs of grid indices; a group touching both edges becomes two runs flagged as wrap pieces. */
export function gridRuns(indices: number[], length: number): Run[] {
  const sorted = [...indices].sort((a, b) => a - b);
  const out: { start: number; length: number }[] = [];
  for (const x of sorted) {
    const last = out[out.length - 1];
    if (last && x === last.start + last.length) last.length++;
    else out.push({ start: x, length: 1 });
  }
  const wraps = out.length === 2 && out[0]!.start === 0 && out[1]!.start + out[1]!.length === length;
  return out.map((r, k) => ({ ...r, wrapsBefore: wraps && k === 0, wrapsAfter: wraps && k === 1 }));
}

export interface GroupRegion {
  rows: Run;
  cols: Run;
}

/** Rectangles to draw for a group (more than one when it wraps around an edge). */
export function karnaughGroupRegions(n: MapSize, group: KarnaughGroup): GroupRegion[] {
  const { colWidth, rowOrder, colOrder } = karnaughLayout(n);
  const rs = new Set<number>();
  const cs = new Set<number>();
  for (const m of group.cells) {
    rs.add(rowOrder.indexOf(m >> colWidth));
    cs.add(colOrder.indexOf(m & ((1 << colWidth) - 1)));
  }
  return gridRuns([...rs], rowOrder.length).flatMap((rows) =>
    gridRuns([...cs], colOrder.length).map((cols) => ({ rows, cols })),
  );
}

export interface LetterReading {
  variable: string;
  /** True when the letter takes both values inside the group: it leaves the term. */
  changes: boolean;
  /** The fixed value when it stays. */
  value?: Bit;
  /** What it contributes to the term: "A", "!A", or null when it leaves. */
  literal: string | null;
}

/** Letter by letter reading of a group (legacy kWhy): which letters change and leave, which stay. */
export function explainGroup(n: MapSize, group: KarnaughGroup): LetterReading[] {
  return letters(n).map((variable, i) => {
    const b = 1 << (n - 1 - i);
    if (!(group.mask & b)) return { variable, changes: true, literal: null };
    const one = (group.value & b) !== 0;
    return { variable, changes: false, value: (one ? 1 : 0) as Bit, literal: one ? variable : '!' + variable };
  });
}

export type KarnaughStep =
  | { kind: 'fill'; minterm: number; value: Bit; rowBits: string; colBits: string }
  | { kind: 'group'; group: number; cells: number[]; size: number; wrapsAround: boolean }
  | { kind: 'read'; group: number; reading: LetterReading }
  | { kind: 'term'; group: number; term: string }
  | { kind: 'result'; expression: string };

/**
 * The walkthrough as data, in the page's order: copy each truth-table row into its cell (0 first),
 * then for every group find it, read it letter by letter, write its term; finally add the terms.
 */
export function karnaughSteps(n: MapSize, ones: Iterable<number>): KarnaughStep[] {
  const on = new Set(ones);
  const solution = solveKarnaugh(n, on);
  const steps: KarnaughStep[] = Array.from({ length: 1 << n }, (_, minterm) => ({
    kind: 'fill',
    minterm,
    value: (on.has(minterm) ? 1 : 0) as Bit,
    rowBits: karnaughPosition(n, minterm).rowBits,
    colBits: karnaughPosition(n, minterm).colBits,
  }));
  solution.groups.forEach((g, group) => {
    const regions = karnaughGroupRegions(n, g);
    steps.push({ kind: 'group', group, cells: g.cells, size: g.size, wrapsAround: regions.length > 1 });
    for (const reading of explainGroup(n, g)) steps.push({ kind: 'read', group, reading });
    steps.push({ kind: 'term', group, term: g.term });
  });
  steps.push({ kind: 'result', expression: solution.expression });
  return steps;
}

// ---------- trainer ----------

/** Random truth table of a map (legacy kGen): 1..N-1 ones, preferring 2-4 groups (1-2 for 2 variables). */
export function randomMap(rng: Rng, n: MapSize = 3): Set<number> {
  const N = 1 << n;
  const [lo, hi] = n === 2 ? [1, 2] : [2, 4];
  const pick = (p: () => number) => new Set(Array.from({ length: N }, (_, m) => m).filter(() => rng() < p()));
  for (let k = 0; k < 300; k++) {
    const t = pick(() => 0.3 + rng() * 0.35);
    if (t.size < 1 || t.size > N - 1) continue;
    const groups = solveKarnaugh(n, t).groups.length;
    if (groups >= lo && groups <= hi) return t;
  }
  let t: Set<number>;
  do t = pick(() => 0.5);
  while (t.size < 1 || t.size > N - 1);
  return t;
}

const sameSet = (a: ReadonlySet<number>, b: ReadonlySet<number>) => a.size === b.size && [...a].every((x) => b.has(x));

/** Cells where the student's map differs from the truth table. */
export function karnaughWrongCells(n: MapSize, truth: ReadonlySet<number>, mine: ReadonlySet<number>): Set<number> {
  return new Set(Array.from({ length: 1 << n }, (_, m) => m).filter((m) => truth.has(m) !== mine.has(m)));
}

/** Where the truth table lands when rows/columns are labelled in Gray order or, wrongly, in binary order. */
export function karnaughPlace(n: MapSize, truth: ReadonlySet<number>, rowBinary: boolean, colBinary: boolean): Set<number> {
  const { colWidth, rowOrder, colOrder } = karnaughLayout(n);
  const out = new Set<number>();
  rowOrder.forEach((r, ri) =>
    colOrder.forEach((c, ci) => {
      if (truth.has(((rowBinary ? ri : r) << colWidth) | (colBinary ? ci : c))) out.add((r << colWidth) | c);
    }),
  );
  return out;
}

/** Classic mistake: labels in order 00 01 10 11. Returns which axes were read that way, or null. */
export function detectBinaryOrderMistake(
  n: MapSize,
  truth: ReadonlySet<number>,
  mine: ReadonlySet<number>,
): 'col' | 'row' | 'ambos' | null {
  if (n < 3 || sameSet(truth, mine)) return null;
  const tries = [
    ['col', false, true],
    ['row', true, false],
    ['ambos', true, true],
  ] as const;
  const hit = tries.find(([k, r, c]) => (n === 4 || k === 'col') && sameSet(mine, karnaughPlace(n, truth, r, c)));
  return hit ? hit[0] : null;
}

/** Cells (ascending) of the map for an expression in A-D; size is the highest letter used, at least 2. */
export function karnaughFromExpression(source: string): { n: MapSize; ones: Set<number> } {
  const ast = parseBool(source);
  const vars = boolVariables(ast);
  if (vars.some((v) => !'ABCD'.includes(v))) throw new Error('Use só as letras A, B, C e D.');
  const n = Math.max(2, ...vars.map((v) => 'ABCD'.indexOf(v) + 1)) as MapSize;
  const ones = new Set(
    boolAssignments(letters(n))
      .map((e, m) => (evaluateBool(ast, e) ? m : -1))
      .filter((m) => m >= 0),
  );
  return { n, ones };
}

export type KarnaughGrade =
  | { status: 'invalid'; message: string }
  | { status: 'wrong'; minterm: number; mapValue: Bit; expressionValue: Bit }
  | { status: 'notMinimal'; used: number; expectedTerms: number; expectedLiterals: number }
  | { status: 'minimal' };

/** Grades a typed expression against a map: equivalent first, then as small as the minimal form. */
export function gradeKarnaughExpression(n: MapSize, ones: ReadonlySet<number>, source: string): KarnaughGrade {
  let typed;
  try {
    typed = parseBool(source);
  } catch (e) {
    return { status: 'invalid', message: (e as Error).message };
  }
  const solution = solveKarnaugh(n, ones);
  const diff = findBoolDifference(typed, parseBool(solution.expression));
  if (diff) {
    const minterm = letters(n).reduce((s, v) => s * 2 + (diff[v] ?? 0), 0);
    return { status: 'wrong', minterm, mapValue: ones.has(minterm) ? 1 : 0, expressionValue: evaluateBool(typed, diff) };
  }
  const used = literalCount(typed);
  return used <= solution.literals
    ? { status: 'minimal' }
    : { status: 'notMinimal', used, expectedTerms: solution.terms.length, expectedLiterals: solution.literals };
}
