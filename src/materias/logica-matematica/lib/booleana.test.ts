import { describe, expect, it } from 'vitest';
import {
  DE_MORGAN_LAWS,
  GATES,
  boolAssignments,
  boolEquivalent,
  boolTruthTable,
  boolVariables,
  circuitFromExpression,
  deMorgan,
  describeBool,
  gateShape,
  layoutCircuit,
  safeParseBool,
  evaluateBool,
  findBoolDifference,
  formatBool,
  gateOutput,
  literalCount,
  mulberry32,
  parseBool,
  randomAssignment,
  type BoolNode,
  type CircuitSource,
  type GateKind,
} from './booleana';

const ev = (src: string, env: Record<string, number> = {}) => evaluateBool(parseBool(src), env);
const column = (src: string, vars = ['A', 'B']) =>
  boolAssignments(vars).map((e) => evaluateBool(parseBool(src), e));
/** Nested gate shape, e.g. AND(OR(A,B),C). */
const shape = (s: CircuitSource): string =>
  s.kind === 'input' ? s.label : `${s.gate}(${s.inputs.map(shape).join(',')})`;
const shapeOf = (src: string) => shape(circuitFromExpression(parseBool(src)).root);

describe('parser and formatter (grammar)', () => {
  it.each([
    ['A·B', 'A · B'],
    ['A*B', 'A · B'],
    ['A.B', 'A · B'],
    ['A&B', 'A · B'],
    ['AB', 'A · B'],
    ['a+b', 'A + B'],
    ['A^B', 'A ⊕ B'],
    ['A⊕B', 'A ⊕ B'],
    ['!A', '!A'],
    ['~A', '!A'],
    ['¬A', '!A'],
    ["A'", '!A'],
    ["(A+B)'", '!(A + B)'],
    ['[A+B]·C', '[A + B] · C'],
    ['A·B+C', 'A · B + C'],
    ['(A+B)·C·(B+D)', '(A + B) · C · (B + D)'],
    ['S1·C·S2', 'S1 · C · S2'],
    ['1+0', '1 + 0'],
  ])('parses %s and writes it as %s', (src, text) => {
    expect(formatBool(parseBool(src))).toBe(text);
  });

  it('applies precedence NOT > AND > XOR > OR', () => {
    expect(parseBool('A+B·C')).toMatchObject({ type: 'or', args: [{ type: 'var' }, { type: 'and' }] });
    expect(parseBool('A^B·C+D')).toMatchObject({ type: 'or', args: [{ type: 'xor' }, { type: 'var' }] });
    expect(formatBool(parseBool('!(A·B)'))).toBe('!(A · B)');
  });

  it('round-trips through formatBool', () => {
    for (const src of ['!(!(A+B)+!(C·D))', '!(A^B)^(B·C)', '!(B+!D)·[(B·!C)+!(A+!D)]', 'A·B+!C+!(C·D)']) {
      const a = parseBool(src);
      expect(boolEquivalent(a, parseBool(formatBool(a)))).toBe(true);
    }
  });

  it.each([
    ['', 'Digite uma expressão.'],
    ['A+', 'A expressão termina cedo demais.'],
    ['(A+B', 'Falta fechar um parêntese.'],
    ['A+B)', 'Sobrou ")" no fim. Falta um operador ou sobra um parêntese.'],
    ['A+#', 'Não entendi o símbolo "#".'],
  ])('rejects "%s"', (src, message) => {
    expect(() => parseBool(src)).toThrow(message);
  });

  it('lists variables sorted, and rows from 00…0 to 11…1', () => {
    expect(boolVariables(parseBool('C·A+B+A'))).toEqual(['A', 'B', 'C']);
    expect(boolAssignments(['A', 'B'])).toEqual([
      { A: 0, B: 0 },
      { A: 0, B: 1 },
      { A: 1, B: 0 },
      { A: 1, B: 1 },
    ]);
  });
});

describe('gates (aula 07 slides, aula 08 slides 3-4)', () => {
  // rows AB = 00, 01, 10, 11
  const TABLES: Record<Exclude<GateKind, 'NOT'>, number[]> = {
    AND: [0, 0, 0, 1],
    OR: [0, 1, 1, 1],
    NAND: [1, 1, 1, 0],
    NOR: [1, 0, 0, 0],
    XOR: [0, 1, 1, 0], // aula 08, slide 3: iguais = 0, diferentes = 1
    XNOR: [1, 0, 0, 1], // aula 08, slide 3: iguais = 1, diferentes = 0
  };
  it.each(Object.entries(TABLES))('%s truth table', (gate, expected) => {
    const rows = [[0, 0], [0, 1], [1, 0], [1, 1]];
    expect(rows.map((r) => gateOutput(gate as GateKind, r))).toEqual(expected);
    const def = GATES.find((g) => g.key === gate)!;
    expect(column(def.expression)).toEqual(expected);
  });

  it('NOT inverts', () => {
    expect([0, 1].map((a) => gateOutput('NOT', [a]))).toEqual([1, 0]);
    expect(column('!A')).toEqual([1, 1, 0, 0]);
  });

  it('has the 7 gates in the page order, each one the base gate plus an inversion', () => {
    expect(GATES.map((g) => g.key)).toEqual(['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR']);
    for (const [d, b] of [['NAND', 'AND'], ['NOR', 'OR'], ['XNOR', 'XOR']] as const)
      for (const r of [[0, 0], [0, 1], [1, 0], [1, 1]]) expect(gateOutput(d, r)).toBe(1 - gateOutput(b, r));
  });

  it('gates take 3 inputs (E of 3 inputs, aula 08 slide 9; XOR is parity)', () => {
    expect(gateOutput('AND', [1, 1, 1])).toBe(1);
    expect(gateOutput('AND', [1, 0, 1])).toBe(0);
    expect(gateOutput('NOR', [0, 0, 0])).toBe(1);
    expect(gateOutput('XOR', [1, 1, 1])).toBe(1);
  });

  it('simulado q-gate: each of the 6 outputs identifies its gate (page "Qual porta dá essa saída?")', () => {
    const names = ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'];
    const cols = names.map((g) => column(GATES.find((d) => d.key === g)!.expression).join(''));
    expect(new Set(cols).size).toBe(6);
  });
});

describe('primary operations (page quiz q-bits, aula 07)', () => {
  it.each([
    ['1·0', 0],
    ['1+1', 1],
    ['0+0', 0],
    ['!1', 0],
    ['1+0·0', 1],
    ['!(0+0)', 1],
  ])('q-bits: %s = %i', (src, out) => {
    expect(ev(src)).toBe(out);
  });
});

describe('aula 08 examples (slides 10-12, page q-ex)', () => {
  it('Exemplo 1: S = A·B + C with A=0, B=1, C=1 is 1', () => {
    expect(ev('A·B+C', { A: 0, B: 1, C: 1 })).toBe(1);
    expect(shapeOf('A·B+C')).toBe('OR(AND(A,B),C)');
  });
  it('Exemplo 2: S = (A+B)·(C+D) with A=0, B=1, C=1, D=1 is 1', () => {
    expect(ev('(A+B)·(C+D)', { A: 0, B: 1, C: 1, D: 1 })).toBe(1);
  });
  it('Exemplo 3: S = A + B̄ with A=0, B=1 is 0', () => {
    expect(ev('A+!B', { A: 0, B: 1 })).toBe(0);
  });
  it('page truth tables: A·B+C (slide 26) and A+B̄ (slide 29)', () => {
    expect(column('A·B+C', ['A', 'B', 'C'])).toEqual([0, 1, 0, 1, 0, 1, 1, 1]);
    expect(column('A+!B')).toEqual([1, 0, 1, 1]);
  });
});

describe('aula 07/08 example S = (A+B)·C·(B+D) (slides 8-9)', () => {
  const circuit = circuitFromExpression(parseBool('(A+B).C.(B+D)'));
  it('builds one OR per parenthesis and one AND of 3 inputs', () => {
    expect(shape(circuit.root)).toBe('AND(OR(A,B),C,OR(B,D))');
    expect(circuit.gates.map((g) => [g.name, g.gate])).toEqual([
      ['S1', 'OR'],
      ['S2', 'OR'],
      ['S', 'AND'],
    ]);
    expect(circuit.gates.map((g) => g.level)).toEqual([1, 1, 2]);
    expect(circuit.inputs.map((i) => i.label)).toEqual(['A', 'B', 'C', 'B', 'D']);
    expect(circuit.rows).toBe(5);
  });
  it('lays out gates as the mean of their sources', () => {
    const [s1, s2, s] = circuit.gates;
    expect(s1!.y).toBe(0.5);
    expect(s2!.y).toBe(3.5);
    expect(s!.y).toBeCloseTo((0.5 + 2 + 3.5) / 3);
  });
  it('with A=0, B=1, C=1, D=0 the output is 1; intermediate columns S1, S2, S', () => {
    const t = boolTruthTable(circuit.root.kind === 'gate' ? circuit.root.node : parseBool('A'), { intermediate: true });
    expect(t.variables).toEqual(['A', 'B', 'C', 'D']);
    expect(t.columns.map((c) => c.name)).toEqual(['S1', 'S2', 'S']);
    expect(t.rows).toHaveLength(16);
    expect(t.rows[0]).toEqual({ inputs: [0, 0, 0, 0], values: [0, 0, 0] });
    expect(t.rows[6]).toEqual({ inputs: [0, 1, 1, 0], values: [1, 1, 1] });
    expect(t.rows[15]!.inputs).toEqual([1, 1, 1, 1]);
  });
  it('S is 1 exactly when C=1 and A+B and B+D', () => {
    const t = boolTruthTable(parseBool('(A+B)·C·(B+D)'));
    for (const r of t.rows) {
      const [A, B, C, D] = r.inputs as number[];
      expect(r.values).toEqual([(A || B) && C && (B || D) ? 1 : 0]);
    }
  });
  it('a bare letter has no gates but still a table', () => {
    const c = circuitFromExpression(parseBool('A'));
    expect(c.gates).toEqual([]);
    expect(boolTruthTable(parseBool('A')).rows.map((r) => r.values[0])).toEqual([0, 1]);
  });
});

describe('exercícios em sala 01-06 (aula 08 slides 13-24, page "Montar")', () => {
  it.each([
    ['01', '(A+B)·(C+D)', 'AND(OR(A,B),OR(C,D))'],
    ['02', '(A·B)+C', 'OR(AND(A,B),C)'],
    ['03', '(A+!B)', 'OR(A,NOT(B))'],
    ['04', '!(!(A+B)+!(C·D))', 'NOR(NOR(A,B),NAND(C,D))'],
    ['05', '!(A^B)^(B·C)', 'XOR(XNOR(A,B),AND(B,C))'],
    ['06', '!(B+!D)·[(B·!C)+!(A+!D)]', 'AND(NOR(B,NOT(D)),OR(AND(B,NOT(C)),NOR(A,NOT(D))))'],
  ])('exercício %s: %s has the gate tree the page describes', (_n, src, tree) => {
    expect(shapeOf(src)).toBe(tree);
  });

  it('the page challenge draws values with the injected RNG, deterministically', () => {
    const vars = boolVariables(parseBool('!(B+!D)·[(B·!C)+!(A+!D)]'));
    expect(vars).toEqual(['A', 'B', 'C', 'D']);
    const a = randomAssignment(vars, mulberry32(7));
    expect(randomAssignment(vars, mulberry32(7))).toEqual(a);
    expect(Object.keys(a)).toEqual(vars);
    expect(randomAssignment(['A', 'B'], () => 0.1)).toEqual({ A: 1, B: 1 });
    expect(randomAssignment(['A', 'B'], () => 0.9)).toEqual({ A: 0, B: 0 });
  });
});

describe('"Ler o circuito" (page, checker for the student expression)', () => {
  it('accepts an equivalent expression and shows the first differing row otherwise', () => {
    const circuit = parseBool('!(!(A+B)+!(C·D))');
    expect(findBoolDifference(parseBool('(A+B)·(C·D)'), circuit)).toBeNull();
    expect(findBoolDifference(parseBool('(A+B)+(C·D)'), circuit)).toEqual({ A: 0, B: 0, C: 1, D: 1 });
  });
});

describe('De Morgan (aula 08 slide 5, page section 4)', () => {
  it.each(DE_MORGAN_LAWS.map((l) => [l.gate, l.bar, l.broken]))('%s: %s ≡ %s', (_g, bar, broken) => {
    expect(boolEquivalent(parseBool(bar!), parseBool(broken!))).toBe(true);
    expect(formatBool(deMorgan(parseBool(bar!))!)).toBe(formatBool(parseBool(broken!)));
  });
  it('breaking the bar without swapping the sign is wrong (q-dm 4: A=1, B=0)', () => {
    const env = { A: 1, B: 0 };
    expect(ev('!A·!B', env)).toBe(0);
    expect(ev('!(A·B)', env)).toBe(1);
    expect(boolEquivalent(parseBool('!(A·B)'), parseBool('!A·!B'))).toBe(false);
  });
  it('q-dm 1: !(A+B) = !A·!B, not !A+!B nor A·B', () => {
    const a = parseBool('!(A+B)');
    expect(boolEquivalent(a, parseBool('!A·!B'))).toBe(true);
    expect(boolEquivalent(a, parseBool('!A+!B'))).toBe(false);
    expect(boolEquivalent(a, parseBool('A·B'))).toBe(false);
  });
  it('q-dm 2: !A+!B is the NAND', () => {
    expect(boolEquivalent(parseBool('!A+!B'), parseBool(GATES.find((g) => g.key === 'NAND')!.expression))).toBe(true);
  });
  it('q-dm 3 / final 2: breaking the big bar of !(!(A+B)+!(C·D)) gives (A+B)·(C·D), an AND of 4 inputs', () => {
    const a = parseBool('!(!(A+B)+!(C·D))');
    const broken = deMorgan(a) as BoolNode;
    expect(formatBool(broken)).toBe('(A + B) · (C · D)');
    expect(boolEquivalent(broken, a)).toBe(true);
    expect(boolEquivalent(parseBool('!(!(A·B)+!(C·D))'), parseBool('A·B·C·D'))).toBe(true);
  });
  it('returns null when there is nothing to break', () => {
    expect(deMorgan(parseBool('!A'))).toBeNull();
    expect(deMorgan(parseBool('A·B'))).toBeNull();
    expect(deMorgan(parseBool('!(A^B)'))).toBeNull();
  });
});

describe('exercícios finais (aula 08 slides 30-31, page section 9)', () => {
  it('1: A·B + C̄ + (C·D)‾ and (A+B)·(C+D) build circuits and tables of 16 rows', () => {
    expect(shapeOf('A·B+!C+!(C·D)')).toBe('OR(AND(A,B),NOT(C),NAND(C,D))');
    expect(boolTruthTable(parseBool('A·B+!C+!(C·D)')).rows).toHaveLength(16);
    expect(boolTruthTable(parseBool('(A+B)·(C+D)')).rows).toHaveLength(16);
  });
  it('2: with A=1, B=0, C=0, D=1 the circuit gives S = 0 (S1 = 1, S2 = 1, S = NOR = 0)', () => {
    const env = { A: 1, B: 0, C: 0, D: 1 };
    const { gates } = circuitFromExpression(parseBool('!(!(A·B)+!(C·D))'));
    expect(gates.map((g) => [g.name, g.gate, evaluateBool(g.node, env)])).toEqual([
      ['S1', 'NAND', 1],
      ['S2', 'NAND', 1],
      ['S', 'NOR', 0],
    ]);
  });
  it('3: F = (A·B̄ + C̄) ⊕ (A·B): XOR output, 2 NOT gates, 2 AND gates, 8 rows', () => {
    const c = circuitFromExpression(parseBool('(A·!B+!C)^(A·B)'));
    const kinds = c.gates.map((g) => g.gate);
    expect(c.root.kind === 'gate' && c.root.gate).toBe('XOR');
    expect(kinds.filter((k) => k === 'NOT')).toHaveLength(2);
    expect(kinds.filter((k) => k === 'AND')).toHaveLength(2);
    const t = boolTruthTable(parseBool('(A·!B+!C)^(A·B)'), { intermediate: true });
    expect(t.rows).toHaveLength(8);
    expect(t.columns.at(-1)!.name).toBe('S');
  });
});

describe('simulado (page "Cola", boolean items) and literal count', () => {
  it('1+1 = 1; NAND(1,1) = 0; XOR(1,0) = 1', () => {
    expect(ev('1+1')).toBe(1);
    expect(ev('!(A·B)', { A: 1, B: 1 })).toBe(0);
    expect(ev('A^B', { A: 1, B: 0 })).toBe(1);
  });
  it('!(A·B) = !A+!B (and not !A·!B nor A+B)', () => {
    const a = parseBool('!(A·B)');
    expect(boolEquivalent(a, parseBool('!A+!B'))).toBe(true);
    expect(boolEquivalent(a, parseBool('!A·!B'))).toBe(false);
    expect(boolEquivalent(a, parseBool('A+B'))).toBe(false);
  });
  it('S = A+B·C: the output gate is the OR', () => {
    expect(shapeOf('A+B·C')).toBe('OR(A,AND(B,C))');
  });
  it('Exemplo 4 dos slides: A=0, B=1, C=0, D=1 in !(!(A+B)+!(C·D)) gives 0', () => {
    expect(ev('!(!(A+B)+!(C·D))', { A: 0, B: 1, C: 0, D: 1 })).toBe(0);
  });
  it('counts letters', () => {
    expect(literalCount(parseBool('A·!B+A·C'))).toBe(4);
    expect(literalCount(parseBool('1+A'))).toBe(1);
  });
});

describe('reading aloud and safe parsing', () => {
  it('describes bars and groups in Portuguese', () => {
    expect(describeBool(parseBool("A'"))).toBe('A barra');
    expect(describeBool(parseBool('!(A+B)·C'))).toBe('barra sobre (A ou B) e C');
    expect(describeBool(parseBool('A·(B+C)'))).toBe('A e (B ou C)');
    expect(describeBool(parseBool('!!A'))).toBe('barra sobre A barra');
    expect(describeBool(parseBool('S1^S2'))).toBe('S 1 ou exclusivo S 2');
  });
  it('safeParseBool returns the legacy message instead of throwing', () => {
    expect(safeParseBool('A+').error).toBe('A expressão termina cedo demais.');
    expect(safeParseBool('A+B').node).toBeDefined();
  });
});

describe('gate and circuit geometry', () => {
  it('gateShape: bubble only on negated gates, one pin per input, pins left of the output', () => {
    for (const g of GATES) {
      const n = g.key === 'NOT' ? 1 : 3;
      const s = gateShape(g.key, n, 100, 50);
      expect(s.pins).toHaveLength(n);
      expect(s.bubbleX !== null).toBe(['NOT', 'NAND', 'NOR', 'XNOR'].includes(g.key));
      expect(s.back !== null).toBe(g.key === 'XOR' || g.key === 'XNOR');
      s.pins.forEach((p) => expect(p.x).toBeLessThan(s.outX));
    }
  });
  it('layoutCircuit: S = (A+B)·C·(B+D) has 5 input pills (B appears twice), 3 gates, 7 wires, output right of every gate', () => {
    const c = circuitFromExpression(parseBool('(A+B)·C·(B+D)'));
    const l = layoutCircuit(c);
    expect(l.inputs).toHaveLength(5);
    expect(l.gates.map((g) => g.gate.name)).toEqual(['S1', 'S2', 'S']);
    expect(l.wires).toHaveLength(7);
    expect(l.height).toBe(5 * 50 + 12);
    l.gates.forEach((g) => expect(g.shape.outX).toBeLessThanOrEqual(l.output.wireTo));
    expect(l.width).toBeGreaterThan(l.output.labelX);
    const [s1, , s] = l.gates;
    expect(s!.shape.pins[0]!.x).toBeGreaterThan(s1!.shape.outX);
  });
  it('layoutCircuit handles a bare letter', () => {
    const l = layoutCircuit(circuitFromExpression(parseBool('A')));
    expect(l.gates).toEqual([]);
    expect(l.inputs).toHaveLength(1);
  });
});
