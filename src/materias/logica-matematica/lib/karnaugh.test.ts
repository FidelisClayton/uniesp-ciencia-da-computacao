import { describe, expect, it } from 'vitest';
import { boolAssignments, boolEquivalent, evaluateBool, literalCount, mulberry32, parseBool } from './booleana';
import {
  detectBinaryOrderMistake,
  explainGroup,
  grayOrder,
  gradeKarnaughExpression,
  karnaughCells,
  karnaughFromExpression,
  karnaughGroupRegions,
  karnaughLayout,
  karnaughPlace,
  karnaughPosition,
  karnaughSteps,
  karnaughWrongCells,
  randomMap,
  solveKarnaugh,
  type MapSize,
} from './karnaugh';

const V = (n: number) => 'ABCD'.slice(0, n).split('');
/** The solved expression has exactly the map's truth table. */
const matches = (n: MapSize, ones: Iterable<number>) => {
  const on = new Set(ones);
  const e = parseBool(solveKarnaugh(n, on).expression);
  return boolAssignments(V(n)).every((env, m) => evaluateBool(e, env) === (on.has(m) ? 1 : 0));
};
const terms = (n: MapSize, ms: number[]) => solveKarnaugh(n, ms).terms;

describe('layout and Gray order (aula 09-10 videos, page walkthrough)', () => {
  it('orders labels 00, 01, 11, 10 and never 00, 01, 10, 11', () => {
    expect(grayOrder(1)).toEqual([0, 1]);
    expect(grayOrder(2)).toEqual([0, 1, 3, 2]);
  });
  it('splits variables: A | B (2), A | BC (3), AB | CD (4)', () => {
    expect(karnaughLayout(2)).toMatchObject({ rowVariables: ['A'], colVariables: ['B'], rowOrder: [0, 1], colOrder: [0, 1] });
    expect(karnaughLayout(3)).toMatchObject({ rowVariables: ['A'], colVariables: ['B', 'C'], colOrder: [0, 1, 3, 2] });
    expect(karnaughLayout(4)).toMatchObject({ rowVariables: ['A', 'B'], colVariables: ['C', 'D'], rowOrder: [0, 1, 3, 2] });
  });
  it('3 variables: row A=0 receives S1 S2 S4 S3 (cells 0 1 3 2), row A=1 receives S5 S6 S8 S7 (4 5 7 6)', () => {
    const grid = karnaughCells(3, []);
    expect(grid.map((r) => r.map((c) => c.minterm))).toEqual([[0, 1, 3, 2], [4, 5, 7, 6]]);
  });
  it('4 variables: rows 00 01 11 10, columns 00 01 11 10', () => {
    const grid = karnaughCells(4, []);
    expect(grid.map((r) => r[0]!.rowBits)).toEqual(['00', '01', '11', '10']);
    expect(grid[0]!.map((c) => c.colBits)).toEqual(['00', '01', '11', '10']);
    expect(grid[3]!.map((c) => c.minterm)).toEqual([8, 9, 11, 10]);
  });
  it('simulado: row 110 of the table goes to row A=1, column 10 (the last one)', () => {
    expect(karnaughPosition(3, 6)).toEqual({ rowBits: '1', colBits: '10', row: 1, col: 3 });
  });
  it('cells carry the 0/1 of the map', () => {
    expect(karnaughCells(2, [0, 2]).flat().map((c) => c.value)).toEqual([1, 0, 1, 0]);
  });
});

describe('Exemplos das aulas (page KExamples: aula 09 ex 1-6, aula 10 ex 1-6)', () => {
  // [aula, example, n, expression given (if any), cells with 1, answer from the video]
  const EXAMPLES: [number, string, MapSize, string, number[], string][] = [
    [9, '1', 2, '', [0, 2], '!B'],
    [9, '2', 2, '', [1, 3], 'B'],
    [9, '3', 2, '', [0, 1], '!A'],
    [9, '4', 2, '', [0, 1, 2], '!A+!B'],
    [9, '5', 2, '', [1, 2], '!A·B+A·!B'],
    [9, '6', 2, 'A·B+A·!B', [2, 3], 'A'],
    [10, '1', 3, '', [1, 2, 3, 4, 5, 6, 7], 'A+B+C'],
    [10, '2', 3, '', [2, 3, 6, 7, 5], 'B+A·C'],
    [10, '3', 3, '', [4, 5, 7, 6], 'A'],
    [10, '4', 3, '', [1, 5, 4, 7, 6], '!B·C+A'],
    [10, '5', 3, '', [7], 'A·B·C'],
    [10, '6', 4, '', [3, 4, 5, 8, 9, 10, 11, 15], 'A·C·D+A·!B+!A·B·!C+!B·C·D'],
  ];
  it.each(EXAMPLES)('aula %i exemplo %s: solver equals the video answer (same table, same size)', (_a, _k, n, given, ms, answer) => {
    const r = solveKarnaugh(n, ms);
    expect(boolEquivalent(parseBool(r.expression), parseBool(answer))).toBe(true);
    expect(r.literals).toBe(literalCount(parseBool(answer)));
    expect(matches(n, ms)).toBe(true);
    if (given) {
      const { n: n2, ones } = karnaughFromExpression(given);
      expect([n2, [...ones]]).toEqual([n, ms]);
    }
  });

  it('keeps the written form: groups sorted by size, then by cells', () => {
    expect(terms(2, [0, 2])).toEqual(['!B']);
    expect(terms(2, [0, 1, 2])).toEqual(['!A', '!B']); // two pairs that overlap, not a group of 3
    expect(terms(2, [1, 2])).toEqual(['!A·B', 'A·!B']); // diagonal: does not simplify
    expect(terms(3, [2, 3, 6, 7, 5])).toEqual(['B', 'A·C']);
    expect(solveKarnaugh(3, [2, 3, 6, 7, 5]).expression).toBe('B+A·C');
    expect(terms(3, [4, 5, 7, 6])).toEqual(['A']);
    expect(terms(3, [7])).toEqual(['A·B·C']);
    expect(terms(3, [1, 2, 3, 4, 5, 6, 7]).sort()).toEqual(['A', 'B', 'C']);
  });

  it('aula 10 exemplo 4: quarteto in row A, pair in column 01, and cell 101 is in both', () => {
    const r = solveKarnaugh(3, [1, 5, 4, 7, 6]);
    expect(r.groups.map((g) => [g.size, g.cells])).toEqual([
      [4, [4, 5, 6, 7]],
      [2, [1, 5]],
    ]);
    expect(r.terms.slice().sort()).toEqual(['!B·C', 'A']);
    expect(r.literals).toBe(3);
  });

  it('aula 10 exemplo 6 (4 variables): four groups, !B·C·D wraps top to bottom', () => {
    const r = solveKarnaugh(4, [3, 4, 5, 8, 9, 10, 11, 15]);
    expect(r.terms.slice().sort()).toEqual(['!A·B·!C', '!B·C·D', 'A·!B', 'A·C·D']);
    expect(r.terms[2]).toBe('!B·C·D'); // the page quiz asks for the third group
    const wrap = r.groups.find((g) => g.term === '!B·C·D')!;
    expect(wrap.cells).toEqual([3, 11]);
    expect(karnaughGroupRegions(4, wrap)).toEqual([
      { rows: { start: 0, length: 1, wrapsBefore: true, wrapsAfter: false }, cols: { start: 2, length: 1, wrapsBefore: false, wrapsAfter: false } },
      { rows: { start: 3, length: 1, wrapsBefore: false, wrapsAfter: true }, cols: { start: 2, length: 1, wrapsBefore: false, wrapsAfter: false } },
    ]);
    expect(r.literals).toBe(2 + 3 + 3 + 3);
  });

  it('corners of a 4-variable map form one group (!B·!D)', () => {
    const r = solveKarnaugh(4, [0, 2, 8, 10]);
    expect(r.expression).toBe('!B·!D');
    expect(karnaughGroupRegions(4, r.groups[0]!)).toHaveLength(4);
  });

  it('empty and full maps', () => {
    expect(solveKarnaugh(3, [])).toEqual({ groups: [], terms: [], expression: '0', literals: 0 });
    const full = solveKarnaugh(2, [0, 1, 2, 3]);
    expect([full.expression, full.groups[0]!.size, full.literals]).toEqual(['1', 4, 0]);
  });

  it('page editor presets: 2 var [1,2,3], 3 var [0,1,4,5,7], 4 var [0,2,8,10,5,7,13,15]', () => {
    expect(solveKarnaugh(2, [1, 2, 3]).terms).toEqual(['B', 'A']);
    const k3 = solveKarnaugh(3, [0, 1, 4, 5, 7]);
    expect([k3.terms.length, k3.literals]).toEqual([2, 3]);
    expect(boolEquivalent(parseBool(k3.expression), parseBool('!B+A·C'))).toBe(true);
    expect(solveKarnaugh(4, [0, 2, 8, 10, 5, 7, 13, 15]).terms.slice().sort()).toEqual(['!B·!D', 'B·D']);
  });
});

describe('Sua vez / quiz de mapas (page q-k) and simulado', () => {
  const KQ: [MapSize, number[], string[]][] = [
    [2, [2, 3], ['B', 'A·B']],
    [3, [0, 2, 4, 6], ['C', '!A·!C']],
    [4, [0, 2, 8, 10], ['!B', 'B·D']],
    [3, [3, 6, 7], ['A·B·C', 'B']],
  ];
  it.each(KQ)('quiz %#: the answer is not equivalent to any wrong option', (n, ms, wrong) => {
    const answer = parseBool(solveKarnaugh(n, ms).expression);
    for (const d of wrong) expect(boolEquivalent(answer, parseBool(d))).toBe(false);
  });
  it('quiz answers', () => {
    expect(terms(2, [2, 3])).toEqual(['A']);
    expect(terms(3, [0, 2, 4, 6])).toEqual(['!C']);
    expect(solveKarnaugh(4, [0, 2, 8, 10]).expression).toBe('!B·!D');
    expect(terms(3, [3, 6, 7])).toEqual(['B·C', 'A·B']);
  });
  it('how many groups of the map [1,5,4,7,6]? 2. Group of 4 in 3 variables keeps 1 letter. 2-var diagonal map has 2 groups and 4 letters', () => {
    expect(solveKarnaugh(3, [1, 5, 4, 7, 6]).groups).toHaveLength(2);
    expect(explainGroup(3, solveKarnaugh(3, [4, 5, 6, 7]).groups[0]!).filter((l) => !l.changes)).toHaveLength(1);
    const d = solveKarnaugh(2, [1, 2]);
    expect([d.groups.length, d.literals, d.expression]).toEqual([2, 4, '!A·B+A·!B']);
  });
  it('Exemplo 4 do simulado: the kept letters of !B·C·D are B=0, C=1, D=1 and A leaves', () => {
    const g = solveKarnaugh(4, [3, 4, 5, 8, 9, 10, 11, 15]).groups[2]!;
    expect(explainGroup(4, g)).toEqual([
      { variable: 'A', changes: true, literal: null },
      { variable: 'B', changes: false, value: 0, literal: '!B' },
      { variable: 'C', changes: false, value: 1, literal: 'C' },
      { variable: 'D', changes: false, value: 1, literal: 'D' },
    ]);
  });
});

describe('solver against brute force', () => {
  const allMaps = (n: number) => Array.from({ length: 1 << (1 << n) }, (_, bits) => [...Array(1 << n).keys()].filter((m) => (bits >> m) & 1));
  it('all 16 two-variable functions', () => {
    for (const ones of allMaps(2)) expect(matches(2, ones), String(ones)).toBe(true);
  });
  it('all 256 three-variable functions', () => {
    for (const ones of allMaps(3)) expect(matches(3, ones), String(ones)).toBe(true);
  });
  it('500 seeded random four-variable functions', () => {
    const rng = mulberry32(2024);
    for (let k = 0; k < 500; k++) {
      const ones = [...Array(16).keys()].filter(() => rng() < 0.2 + rng() * 0.6);
      expect(matches(4, ones), String(ones)).toBe(true);
    }
  });
  it('groups are rectangles of 1, 2, 4, 8 or 16 cells fully inside the map', () => {
    const rng = mulberry32(5);
    for (let k = 0; k < 100; k++) {
      const ones = new Set([...Array(16).keys()].filter(() => rng() < 0.5));
      for (const g of solveKarnaugh(4, ones).groups) {
        expect([1, 2, 4, 8, 16]).toContain(g.size);
        expect(g.cells.every((c) => ones.has(c))).toBe(true);
      }
    }
  });
  it('the cover is minimal: no solution with fewer terms exists for every 3-variable function', () => {
    // independent check: smallest number of cubes covering the ones, over all subsets of all valid cubes
    for (const ones of allMaps(3)) {
      const set = new Set(ones);
      const cubes: number[] = [];
      for (let mask = 0; mask < 8; mask++)
        for (let val = 0; val < 8; val++) {
          if (val & ~mask) continue;
          const cells = [...Array(8).keys()].filter((m) => (m & mask) === val);
          if (cells.every((c) => set.has(c))) cubes.push(cells.reduce((s, c) => s | (1 << c), 0));
        }
      // a minimal cover can always use maximal cubes only
      const maximal = cubes.filter((c) => !cubes.some((d) => d !== c && (d & c) === c));
      const target = ones.reduce((s, c) => s | (1 << c), 0);
      let best = ones.length ? Infinity : 0;
      for (let s = 1; ones.length && s < 1 << maximal.length; s++) {
        let cm = 0;
        let t = 0;
        maximal.forEach((c, j) => {
          if ((s >> j) & 1) {
            cm |= c;
            t++;
          }
        });
        if (cm === target) best = Math.min(best, t);
      }
      expect(solveKarnaugh(3, ones).groups.length, String(ones)).toBe(best);
    }
  });
});

describe('walkthrough steps (page "Passo a passo", order of the frames)', () => {
  it('2 variables [0,2]: fill 4 cells, find the pair, read A (changes) and B (stays 0), term !B, result', () => {
    const steps = karnaughSteps(2, [0, 2]);
    expect(steps.slice(0, 4).map((s) => s.kind)).toEqual(['fill', 'fill', 'fill', 'fill']);
    expect(steps.slice(0, 4)).toEqual([
      { kind: 'fill', minterm: 0, value: 1, rowBits: '0', colBits: '0' },
      { kind: 'fill', minterm: 1, value: 0, rowBits: '0', colBits: '1' },
      { kind: 'fill', minterm: 2, value: 1, rowBits: '1', colBits: '0' },
      { kind: 'fill', minterm: 3, value: 0, rowBits: '1', colBits: '1' },
    ]);
    expect(steps.slice(4)).toEqual([
      { kind: 'group', group: 0, cells: [0, 2], size: 2, wrapsAround: false },
      { kind: 'read', group: 0, reading: { variable: 'A', changes: true, literal: null } },
      { kind: 'read', group: 0, reading: { variable: 'B', changes: false, value: 0, literal: '!B' } },
      { kind: 'term', group: 0, term: '!B' },
      { kind: 'result', expression: '!B' },
    ]);
  });
  it('3 variables [2,3,6,7,5] (aula 10 example): quarteto 010 011 110 111, then pair 101 111, result B+A·C', () => {
    const steps = karnaughSteps(3, [2, 3, 6, 7, 5]);
    const groups = steps.filter((s) => s.kind === 'group');
    expect(groups.map((g) => g.kind === 'group' && g.cells)).toEqual([[2, 3, 6, 7], [5, 7]]);
    expect(steps.filter((s) => s.kind === 'term').map((s) => s.kind === 'term' && s.term)).toEqual(['B', 'A·C']);
    expect(steps.at(-1)).toEqual({ kind: 'result', expression: 'B+A·C' });
    expect(steps).toHaveLength(8 + 2 * (1 + 3 + 1) + 1);
  });
  it('4 variables: the group !B·C·D is flagged as wrapping around', () => {
    const steps = karnaughSteps(4, [3, 4, 5, 8, 9, 10, 11, 15]);
    const wraps = steps.filter((s) => s.kind === 'group' && s.wrapsAround);
    expect(wraps.map((s) => s.kind === 'group' && s.cells)).toContainEqual([3, 11]);
  });
  it('empty map: only fills and S = 0', () => {
    expect(karnaughSteps(2, []).at(-1)).toEqual({ kind: 'result', expression: '0' });
  });
});

describe('trainer (page "Treino"): random maps, checks, hints', () => {
  it('randomMap is deterministic with a seeded RNG and always has 1..N-1 ones', () => {
    for (const n of [2, 3, 4] as const) {
      const a = randomMap(mulberry32(11), n);
      expect([...randomMap(mulberry32(11), n)]).toEqual([...a]);
      for (let seed = 0; seed < 60; seed++) {
        const t = randomMap(mulberry32(seed), n);
        expect(t.size).toBeGreaterThanOrEqual(1);
        expect(t.size).toBeLessThan(1 << n);
      }
    }
  });
  it('prefers maps with 2-4 groups (1-2 for 2 variables)', () => {
    for (let seed = 0; seed < 40; seed++) {
      const g3 = solveKarnaugh(3, randomMap(mulberry32(seed), 3)).groups.length;
      expect(g3).toBeGreaterThanOrEqual(2);
      expect(g3).toBeLessThanOrEqual(4);
      expect(solveKarnaugh(2, randomMap(mulberry32(seed), 2)).groups.length).toBeLessThanOrEqual(2);
    }
  });
  it('wrong cells: none for the right map, exactly one when a cell is flipped', () => {
    for (const k of [2, 3, 4] as const)
      for (let z = 0; z < 30; z++) {
        const t = randomMap(mulberry32(z), k);
        expect(karnaughWrongCells(k, t, new Set(t)).size).toBe(0);
        const m = new Set(t);
        const f = z % (1 << k);
        if (m.has(f)) m.delete(f);
        else m.add(f);
        expect([...karnaughWrongCells(k, t, m)]).toEqual([f]);
      }
  });
  it('detects the 00 01 10 11 mistake on columns, rows or both', () => {
    const t = new Set([1, 2, 5]);
    expect(detectBinaryOrderMistake(3, t, karnaughPlace(3, t, false, true))).toBe('col');
    expect(detectBinaryOrderMistake(3, t, t)).toBeNull();
    const t4 = new Set([2, 3, 7, 8]);
    expect(detectBinaryOrderMistake(4, t4, karnaughPlace(4, t4, false, true))).toBe('col');
    expect(detectBinaryOrderMistake(4, t4, karnaughPlace(4, t4, true, false))).toBe('row');
    expect(detectBinaryOrderMistake(4, t4, karnaughPlace(4, t4, true, true))).toBe('ambos');
    expect(detectBinaryOrderMistake(2, new Set([1]), new Set([2]))).toBeNull();
  });
  it('grades a typed expression: invalid, wrong cell, correct but long, minimal', () => {
    const ones = new Set([2, 3, 6, 7, 5]);
    expect(gradeKarnaughExpression(3, ones, 'A+')).toMatchObject({ status: 'invalid', message: 'A expressão termina cedo demais.' });
    expect(gradeKarnaughExpression(3, ones, 'B')).toEqual({ status: 'wrong', minterm: 5, mapValue: 1, expressionValue: 0 });
    expect(gradeKarnaughExpression(3, ones, 'B+A·C')).toEqual({ status: 'minimal' });
    expect(gradeKarnaughExpression(3, ones, "A'BC' + A'BC + ABC' + ABC + AB'C")).toMatchObject({ status: 'notMinimal', used: 15, expectedTerms: 2, expectedLiterals: 3 });
  });
  it('loads an expression into a map; rejects letters other than A-D', () => {
    expect(karnaughFromExpression('A·B+A·!B')).toEqual({ n: 2, ones: new Set([2, 3]) });
    expect(karnaughFromExpression('D').n).toBe(4);
    expect(() => karnaughFromExpression('E')).toThrow('Use só as letras A, B, C e D.');
  });
});
