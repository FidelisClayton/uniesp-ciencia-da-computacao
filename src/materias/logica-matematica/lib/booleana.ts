/**
 * Boolean algebra and logic circuits (aulas 07-08). Pure logic, values 0/1.
 * Port of the "Boolean engine" of the archived page
 * `.migracao/legacy/prova-2-src.html` (P, H, ev, VS, build, envs, same, circ layout, tt).
 *
 * Input grammar (case-insensitive, spaces ignored):
 *   variables  A-Z, and S followed by one digit (S1..S9); constants 0 and 1
 *   OR         +
 *   XOR        ^  or  ⊕
 *   AND        ·  *  .  &   (or nothing: implicit AND between factors, "AB" = "A·B")
 *   NOT        prefix ! ~ ¬   or postfix '   ("A'" and "!A" are the same)
 *   groups     ( )  or  [ ]
 * Precedence, high to low: NOT, AND, XOR, OR. All operators are n-ary and flat.
 * Truth tables list rows from 00…0 to 11…1; the first variable (alphabetical) is the most significant bit.
 */

export type Bit = 0 | 1;
/** Random source returning a number in [0, 1), like Math.random. Inject a seeded one in tests. */
export type Rng = () => number;
export type BoolEnv = Readonly<Record<string, number>>;

export type BoolNode = { paren?: '(' | '[' } & (
  | { type: 'var'; name: string }
  | { type: 'const'; value: Bit }
  | { type: 'not'; arg: BoolNode }
  | { type: 'and' | 'or' | 'xor'; args: BoolNode[] }
);

/** Small seeded generator (mulberry32) for deterministic tests and challenges. */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- parser ----------

/** Parses an expression. Throws Error with the legacy Portuguese message on bad input. */
export function parseBool(source: string): BoolNode {
  const s = source.toUpperCase().replace(/\s+/g, '');
  let i = 0;
  const cur = () => s.charAt(i); // '' at the end
  const fail = (m: string): never => {
    throw new Error(m);
  };
  const join = (type: 'and' | 'or' | 'xor', k: BoolNode[]): BoolNode =>
    k.length > 1 ? { type, args: k } : k[0]!;

  const parseOr = (): BoolNode => {
    const k = [parseXor()];
    while (cur() === '+') {
      i++;
      k.push(parseXor());
    }
    return join('or', k);
  };
  const parseXor = (): BoolNode => {
    const k = [parseAnd()];
    while (cur() === '^' || cur() === '⊕') {
      i++;
      k.push(parseAnd());
    }
    return join('xor', k);
  };
  const parseAnd = (): BoolNode => {
    const k = [parseUnary()];
    for (;;) {
      const c = cur();
      if (c !== '' && '·*.&'.includes(c)) {
        i++;
        k.push(parseUnary());
      } else if (c !== '' && /[A-Z01!~¬([]/.test(c)) k.push(parseUnary());
      else break;
    }
    return join('and', k);
  };
  const parseUnary = (): BoolNode => {
    if ('!~¬'.includes(cur()) && cur() !== '') {
      i++;
      return { type: 'not', arg: parseUnary() };
    }
    let a = parseAtom();
    while (cur() === "'") {
      i++;
      a = { type: 'not', arg: a };
    }
    return a;
  };
  const parseAtom = (): BoolNode => {
    const c = cur();
    if (c === '') return fail('A expressão termina cedo demais.');
    if (c === '(' || c === '[') {
      i++;
      const e = parseOr();
      if (cur() !== (c === '(' ? ')' : ']')) fail('Falta fechar um parêntese.');
      i++;
      return { ...e, paren: c };
    }
    if (c === '0' || c === '1') {
      i++;
      return { type: 'const', value: c === '1' ? 1 : 0 };
    }
    if (/[A-Z]/.test(c)) {
      i++;
      let name = c;
      if (c === 'S' && /[0-9]/.test(cur())) name += s.charAt(i++);
      return { type: 'var', name };
    }
    return fail(`Não entendi o símbolo "${c}".`);
  };

  if (!s) fail('Digite uma expressão.');
  const e = parseOr();
  if (i < s.length) fail(`Sobrou "${s.slice(i)}" no fim. Falta um operador ou sobra um parêntese.`);
  return e;
}

// ---------- evaluation, formatting, comparison ----------

export function evaluateBool(node: BoolNode, env: BoolEnv): Bit {
  switch (node.type) {
    case 'var':
      return env[node.name] ? 1 : 0;
    case 'const':
      return node.value;
    case 'not':
      return evaluateBool(node.arg, env) ? 0 : 1;
    case 'and':
      return node.args.every((c) => evaluateBool(c, env)) ? 1 : 0;
    case 'or':
      return node.args.some((c) => evaluateBool(c, env)) ? 1 : 0;
    case 'xor':
      return node.args.reduce<number>((s, c) => s ^ evaluateBool(c, env), 0) as Bit;
  }
}

/** Sorted distinct variable names. */
export function boolVariables(node: BoolNode): string[] {
  const walk = (n: BoolNode): string[] =>
    n.type === 'var' ? [n.name] : n.type === 'const' ? [] : n.type === 'not' ? walk(n.arg) : n.args.flatMap(walk);
  return [...new Set(walk(node))].sort();
}

const PRECEDENCE = { or: 1, xor: 2, and: 3 } as const;
const SEPARATOR = { or: ' + ', xor: ' ⊕ ', and: ' · ' } as const;

/**
 * Text form the legacy page rendered: " · ", " + ", " ⊕ ", and NOT as a "!" prefix (the page draws
 * an overbar; components can walk the BoolNode to draw it). Parentheses the user typed are kept,
 * the ones precedence needs are added.
 */
export function formatBool(node: BoolNode, parentPrecedence = 0): string {
  if (node.type === 'var') return node.name;
  if (node.type === 'const') return String(node.value);
  if (node.type === 'not') {
    const inner = formatBool(node.arg, 0);
    const compound = node.arg.type === 'and' || node.arg.type === 'or' || node.arg.type === 'xor';
    return '!' + (compound && !node.arg.paren ? `(${inner})` : inner);
  }
  const body = node.args.map((c) => formatBool(c, PRECEDENCE[node.type])).join(SEPARATOR[node.type]);
  if (node.paren === '[') return `[${body}]`;
  return node.paren || PRECEDENCE[node.type] < parentPrecedence ? `(${body})` : body;
}

/** Every assignment of `variables`, from all 0 to all 1 (first variable is the most significant bit). */
export function boolAssignments(variables: readonly string[]): Record<string, Bit>[] {
  const n = variables.length;
  return Array.from({ length: 2 ** n }, (_, r) =>
    Object.fromEntries(variables.map((v, j) => [v, ((r >> (n - 1 - j)) & 1) as Bit])),
  );
}

/** First assignment where the two expressions differ, or null when they are equivalent. */
export function findBoolDifference(a: BoolNode, b: BoolNode): Record<string, Bit> | null {
  const vars = [...new Set([...boolVariables(a), ...boolVariables(b)])].sort();
  return boolAssignments(vars).find((e) => evaluateBool(a, e) !== evaluateBool(b, e)) ?? null;
}

export const boolEquivalent = (a: BoolNode, b: BoolNode): boolean => findBoolDifference(a, b) === null;

/** Number of letters written in the expression (legacy `nl`): the size used to judge "minimal". */
export function literalCount(node: BoolNode): number {
  if (node.type === 'var') return 1;
  if (node.type === 'const') return 0;
  if (node.type === 'not') return literalCount(node.arg);
  return node.args.reduce((s, c) => s + literalCount(c), 0);
}

/** One random 0/1 per variable ("Desafio de valores"). */
export function randomAssignment(variables: readonly string[], rng: Rng): Record<string, Bit> {
  return Object.fromEntries(variables.map((v) => [v, (rng() < 0.5 ? 1 : 0) as Bit]));
}

// ---------- gates ----------

export type GateKind = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR';

export interface GateDefinition {
  key: GateKind;
  /** Portuguese name as the slides write it. */
  pt: string;
  /** Expression of the gate on inputs A and B (A for NOT). */
  expression: string;
}

/** The 7 gates, in the order of the legacy page. */
export const GATES: readonly GateDefinition[] = [
  { key: 'AND', pt: 'E', expression: 'A·B' },
  { key: 'OR', pt: 'OU', expression: 'A+B' },
  { key: 'NOT', pt: 'NÃO', expression: '!A' },
  { key: 'NAND', pt: 'NÃO E', expression: '!(A·B)' },
  { key: 'NOR', pt: 'NÃO OU', expression: '!(A+B)' },
  { key: 'XOR', pt: 'OU exclusivo', expression: 'A^B' },
  { key: 'XNOR', pt: 'NÃO OU exclusivo', expression: '!(A^B)' },
];

/** Output of a gate with any number of inputs (NOT uses the first). XOR is odd parity. */
export function gateOutput(gate: GateKind, inputs: readonly number[]): Bit {
  const ones = inputs.filter(Boolean).length;
  const all = ones === inputs.length;
  const any = ones > 0;
  const odd = ones % 2 === 1;
  switch (gate) {
    case 'AND':
      return all ? 1 : 0;
    case 'OR':
      return any ? 1 : 0;
    case 'NOT':
      return inputs[0] ? 0 : 1;
    case 'NAND':
      return all ? 0 : 1;
    case 'NOR':
      return any ? 0 : 1;
    case 'XOR':
      return odd ? 1 : 0;
    case 'XNOR':
      return odd ? 0 : 1;
  }
}

// ---------- circuit from expression ----------

export interface CircuitInput {
  kind: 'input';
  /** Letter or constant node. Each occurrence in the expression is its own input. */
  node: BoolNode;
  label: string;
  level: 0;
  /** Vertical position in rows, top to bottom (0, 1, 2…). */
  y: number;
}

export interface CircuitGate {
  kind: 'gate';
  gate: GateKind;
  /** "S" for the output gate, S1, S2… for the others, in evaluation order (post-order). */
  name: string;
  /** Sub-expression this gate computes. */
  node: BoolNode;
  inputs: CircuitSource[];
  /** 1 for gates fed only by inputs; 1 + highest level among its sources otherwise. */
  level: number;
  /** Mean of its sources' positions, in rows. */
  y: number;
}

export type CircuitSource = CircuitInput | CircuitGate;

export interface Circuit {
  root: CircuitSource;
  /** All gates in evaluation order, the output gate last. Empty when the expression is a bare letter. */
  gates: CircuitGate[];
  /** Input leaves, top to bottom. */
  inputs: CircuitInput[];
  rows: number;
}

/**
 * Gate tree of an expression. NOT over AND/OR/XOR folds into NAND/NOR/XNOR; any other NOT is a NOT gate.
 * Layout is the legacy tree layout: inputs on the left (level 0), output on the right (highest level).
 */
export function circuitFromExpression(ast: BoolNode): Circuit {
  const gates: CircuitGate[] = [];
  const inputs: CircuitInput[] = [];
  const FOLD = { and: 'NAND', or: 'NOR', xor: 'XNOR' } as const;

  const make = (n: BoolNode): CircuitSource => {
    if (n.type === 'var' || n.type === 'const') {
      const input: CircuitInput = {
        kind: 'input',
        node: n,
        label: n.type === 'var' ? n.name : String(n.value),
        level: 0,
        y: inputs.length,
      };
      inputs.push(input);
      return input;
    }
    let gate: GateKind;
    let children: BoolNode[];
    if (n.type === 'not' && n.arg.type !== 'var' && n.arg.type !== 'const' && n.arg.type !== 'not') {
      gate = FOLD[n.arg.type];
      children = n.arg.args;
    } else if (n.type === 'not') {
      gate = 'NOT';
      children = [n.arg];
    } else {
      gate = n.type.toUpperCase() as GateKind;
      children = n.args;
    }
    const sources = children.map(make);
    const g: CircuitGate = {
      kind: 'gate',
      gate,
      name: '',
      node: n,
      inputs: sources,
      level: 1 + Math.max(...sources.map((c) => c.level)),
      y: sources.reduce((s, c) => s + c.y, 0) / sources.length,
    };
    gates.push(g);
    return g;
  };

  const root = make(ast);
  let c = 0;
  gates.forEach((g) => (g.name = g === root ? 'S' : 'S' + ++c));
  return { root, gates, inputs, rows: inputs.length };
}

// ---------- truth table ----------

export interface TruthColumn {
  name: string;
  node: BoolNode;
}

export interface TruthRow {
  /** Input values in `variables` order. */
  inputs: Bit[];
  /** One value per column. */
  values: Bit[];
}

export interface BoolTruthTable {
  variables: string[];
  columns: TruthColumn[];
  rows: TruthRow[];
}

/**
 * Truth table, rows from 00…0 to 11…1. One column for S, or with `intermediate` one per gate
 * (S1, S2… then S last).
 */
export function boolTruthTable(ast: BoolNode, options: { intermediate?: boolean } = {}): BoolTruthTable {
  const { gates } = circuitFromExpression(ast);
  const all: TruthColumn[] = gates.length ? gates.map((g) => ({ name: g.name, node: g.node })) : [{ name: 'S', node: ast }];
  const columns = options.intermediate ? all : all.slice(-1);
  const variables = boolVariables(ast);
  return {
    variables,
    columns,
    rows: boolAssignments(variables).map((env) => ({
      inputs: variables.map((v) => env[v]!),
      values: columns.map((c) => evaluateBool(c.node, env)),
    })),
  };
}

// ---------- De Morgan ----------

/** The two laws of aula 08, slide 5. */
export const DE_MORGAN_LAWS = [
  { gate: 'NAND', bar: '!(A·B)', broken: '!A+!B' },
  { gate: 'NOR', bar: '!(A+B)', broken: '!A·!B' },
] as const;

const negate = (n: BoolNode): BoolNode => (n.type === 'not' ? n.arg : { type: 'not', arg: n });

/**
 * "Break the bar": !(x1·x2…) becomes !x1+!x2…, and !(x1+x2…) becomes !x1·!x2…; double bars cancel.
 * Returns null when the node is not a NOT over an AND/OR.
 */
export function deMorgan(node: BoolNode): BoolNode | null {
  if (node.type !== 'not' || (node.arg.type !== 'and' && node.arg.type !== 'or')) return null;
  return { type: node.arg.type === 'and' ? 'or' : 'and', args: node.arg.args.map(negate) };
}
