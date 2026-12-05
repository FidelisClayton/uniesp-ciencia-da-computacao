/**
 * Propositional-logic engine (parser, evaluator, truth tables, classification).
 * Port of the archived `LP` engine: `.migracao/legacy/prova-1-src/src/05-engine.html`.
 * Pure logic: no DOM, no React. Values are JS booleans (true = V).
 */

export type BinOp = 'and' | 'or' | 'xor' | 'imp' | 'iff';

/** `paren` records that the source wrote explicit parentheses; `format` keeps them. */
export type Expr =
  | { t: 'lit'; v: boolean; paren?: boolean }
  | { t: 'var'; name: string; paren?: boolean }
  | { t: 'not'; arg: Expr; paren?: boolean }
  | { t: 'bin'; op: BinOp; left: Expr; right: Expr; paren?: boolean };

export type Env = Record<string, boolean>;
export type Classification = 'tautologia' | 'contradição' | 'contingência';

/** Parse or evaluation error with a Portuguese message. `position` is the 1-based character position when known. */
export class LogicError extends Error {
  constructor(
    message: string,
    readonly position?: number,
  ) {
    super(message);
    this.name = 'LogicError';
  }
}

const SYMBOL: Record<BinOp, string> = { and: '∧', or: '∨', xor: '⊻', imp: '→', iff: '↔' };
const PRECEDENCE: Record<BinOp, number> = { and: 4, or: 3, xor: 3, imp: 2, iff: 1 };
const TOKENS: Record<string, string> = {
  '¬': 'not', '~': 'not', '!': 'not',
  '∧': 'and', '^': 'and', '&': 'and',
  '∨': 'or', '|': 'or', v: 'or',
  '⊻': 'xor', '⊕': 'xor',
  '→': 'imp', '↔': 'iff',
};

type Token = { k: string; p: number; n?: string };

function lex(source: string): Token[] {
  // Slide spelling v̲ (v + U+0332) is the exclusive or.
  const s = source
    .normalize('NFKC')
    .replace(/v̲/g, '⊻')
    .replace(/⟷|⟺|⇔/g, '↔')
    .replace(/⟶|⇒/g, '→');
  const out: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) i++;
    else if (s.startsWith('<->', i)) { out.push({ k: 'iff', p: i }); i += 3; }
    else if (s.startsWith('->', i)) { out.push({ k: 'imp', p: i }); i += 2; }
    else if (c === '(' || c === ')') { out.push({ k: c, p: i }); i++; }
    else if (TOKENS[c]) { out.push({ k: TOKENS[c], p: i }); i++; }
    else if (/[A-Za-z]/.test(c)) { out.push({ k: 'var', n: c, p: i }); i++; }
    else throw new LogicError(`Não conheço o símbolo "${c}" (posição ${i + 1}).`, i + 1);
  }
  return out;
}

/** `v` is "ou"; `V` and `F` are constants; other letters are variables. → is right-associative. */
export function parse(source: string): Expr {
  const T = lex(String(source));
  let i = 0;
  if (!T.length) throw new LogicError('Escreva uma expressão.');
  const at = (k: string) => T[i]?.k === k;
  const bin = (op: BinOp, left: Expr, right: Expr): Expr => ({ t: 'bin', op, left, right });
  const iff = (): Expr => {
    let l = imp();
    while (at('iff')) { i++; l = bin('iff', l, imp()); }
    return l;
  };
  const imp = (): Expr => {
    const l = or();
    if (at('imp')) { i++; return bin('imp', l, imp()); }
    return l;
  };
  const or = (): Expr => {
    let l = and();
    while (at('or') || at('xor')) { const op = T[i++].k as BinOp; l = bin(op, l, and()); }
    return l;
  };
  const and = (): Expr => {
    let l = not();
    while (at('and')) { i++; l = bin('and', l, not()); }
    return l;
  };
  const not = (): Expr => {
    if (at('not')) { i++; return { t: 'not', arg: not() }; }
    return atom();
  };
  const atom = (): Expr => {
    const k = T[i];
    if (!k) throw new LogicError('A expressão terminou antes da hora. Falta uma proposição no fim.');
    if (k.k === '(') {
      i++;
      const n = iff();
      if (!at(')')) throw new LogicError('Falta fechar um parêntese.');
      i++;
      n.paren = true;
      return n;
    }
    if (k.k === 'var') {
      i++;
      return k.n === 'V' || k.n === 'F' ? { t: 'lit', v: k.n === 'V' } : { t: 'var', name: k.n! };
    }
    if (k.k === ')') throw new LogicError(`Parêntese fechado demais (posição ${k.p + 1}).`, k.p + 1);
    throw new LogicError(`Esperava uma proposição (como p ou q) na posição ${k.p + 1}, mas achei um conectivo.`, k.p + 1);
  };
  const result = iff();
  if (i < T.length) {
    const k = T[i];
    const message =
      k.k === 'var' ? `Falta um conectivo antes de "${k.n}" (posição ${k.p + 1}).`
      : k.k === '(' ? `Falta um conectivo antes do parêntese (posição ${k.p + 1}).`
      : `Sobrou um símbolo na posição ${k.p + 1}.`;
    throw new LogicError(message, k.p + 1);
  }
  return result;
}

const apply = (op: BinOp, a: boolean, b: boolean) =>
  op === 'and' ? a && b : op === 'or' ? a || b : op === 'xor' ? a !== b : op === 'imp' ? !a || b : a === b;

/** Throws LogicError when a variable has no value in `env`. */
export function evaluate(n: Expr, env: Env): boolean {
  switch (n.t) {
    case 'lit': return n.v;
    case 'var':
      if (!(n.name in env)) throw new LogicError(`Falta o valor de ${n.name}.`);
      return !!env[n.name];
    case 'not': return !evaluate(n.arg, env);
    case 'bin': return apply(n.op, evaluate(n.left, env), evaluate(n.right, env));
  }
}

/** Sorted variable names (constants V and F are not variables). */
export function variables(n: Expr, acc = new Set<string>()): string[] {
  if (n.t === 'var') acc.add(n.name);
  else if (n.t === 'not') variables(n.arg, acc);
  else if (n.t === 'bin') { variables(n.left, acc); variables(n.right, acc); }
  return [...acc].sort();
}

/** Canonical text with the page's symbols; keeps explicit parentheses and adds the ones needed. */
export function format(n: Expr): string {
  if (n.t === 'lit') return n.v ? 'V' : 'F';
  if (n.t === 'var') return n.name;
  const wrap = (c: Expr, side: 'a' | 'l' | 'r') => {
    if (c.t === 'lit' || c.t === 'var') return format(c);
    let need = !!c.paren;
    if (c.t === 'bin' && n.t === 'bin') {
      const a = PRECEDENCE[c.op];
      const b = PRECEDENCE[n.op];
      if (a < b || (a === b && (c.op !== n.op || (n.op === 'imp' ? side === 'l' : side === 'r')))) need = true;
    }
    if (n.t === 'not' && c.t === 'bin') need = true;
    const s = format(c);
    return need ? `(${s})` : s;
  };
  if (n.t === 'not') return '¬' + wrap(n.arg, 'a');
  return `${wrap(n.left, 'l')} ${SYMBOL[n.op]} ${wrap(n.right, 'r')}`;
}

/** Non-variable subexpressions in evaluation order (duplicates by text removed), root last. */
export function substitute(n: Expr): Expr[] {
  const out: Expr[] = [];
  const seen = new Set<string>();
  (function walk(x: Expr) {
    if (x.t === 'var' || x.t === 'lit') return;
    if (x.t === 'not') walk(x.arg);
    else { walk(x.left); walk(x.right); }
    const s = format(x);
    if (!seen.has(s)) { seen.add(s); out.push(x); }
  })(n);
  return out;
}

/** Class order: first row all V; the last variable alternates V F, the one before VV FF, and so on. */
export function rows(vars: string[]): Env[] {
  const n = vars.length;
  return Array.from({ length: 1 << n }, (_, i) =>
    Object.fromEntries(vars.map((v, j) => [v, !((i >> (n - 1 - j)) & 1)])),
  );
}

const asExpr = (a: string | Expr) => (typeof a === 'string' ? parse(a) : a);

export interface TruthTable {
  vars: string[];
  subs: Expr[];
  /** Column headers, one per subexpression. */
  strs: string[];
  rows: { env: Env; vals: boolean[]; res: boolean }[];
  /** Result column. */
  res: boolean[];
}

export function truthTable(a: string | Expr): TruthTable {
  const e = asExpr(a);
  const vars = variables(e);
  const subs = substitute(e);
  if (!subs.length) subs.push(e);
  const tableRows = rows(vars).map((env) => {
    const vals = subs.map((x) => evaluate(x, env));
    return { env, vals, res: vals[vals.length - 1] };
  });
  return { vars, subs, strs: subs.map(format), rows: tableRows, res: tableRows.map((r) => r.res) };
}

export function classify(a: string | Expr): Classification {
  const r = truthTable(a).res;
  return r.every(Boolean) ? 'tautologia' : r.every((x) => !x) ? 'contradição' : 'contingência';
}

export function equivalent(a: string | Expr, b: string | Expr) {
  const x = asExpr(a);
  const y = asExpr(b);
  const vars = [...new Set([...variables(x), ...variables(y)])].sort();
  const tableRows = rows(vars).map((env) => ({ env, a: evaluate(x, env), b: evaluate(y, env) }));
  return { ok: tableRows.every((r) => r.a === r.b), vars, rows: tableRows };
}

/** Inside-out substitution: ['(F ∨ V) ∧ V', 'V ∧ V', 'V'] for a valuation. */
export function evaluationSteps(a: string | Expr, env: Env): string[] {
  const lit = (v: boolean): Expr => ({ t: 'lit', v });
  const fill = (n: Expr): Expr =>
    n.t === 'var' ? lit(evaluate(n, env))
    : n.t === 'not' ? { ...n, arg: fill(n.arg) }
    : n.t === 'bin' ? { ...n, left: fill(n.left), right: fill(n.right) }
    : n;
  const reduce = (n: Expr): Expr =>
    n.t === 'lit' || n.t === 'var' ? n
    : n.t === 'not' ? (n.arg.t === 'lit' ? lit(!n.arg.v) : { ...n, arg: reduce(n.arg) })
    : n.left.t === 'lit' && n.right.t === 'lit' ? lit(apply(n.op, n.left.v, n.right.v))
    : { ...n, left: reduce(n.left), right: reduce(n.right) };
  let cur = fill(asExpr(a));
  const out = [format(cur)];
  while (cur.t !== 'lit') { cur = reduce(cur); out.push(format(cur)); }
  return out;
}

/** The parsed expression, or null when the text does not parse (never throws). */
export function tryParse(source: string): Expr | null {
  try { return parse(source); } catch { return null; }
}

/** The error message for text that does not parse, or '' when it parses. */
export function parseError(source: string): string {
  try { parse(source); return ''; } catch (e) { return (e as Error).message; }
}

/**
 * One step of the build-a-table walkthrough. Column indexes count the variables first, then the subexpressions
 * (the same order as `truthTable`). `add` are the columns filled by the step, `hc` the highlighted columns
 * and `hr` the highlighted rows (0-based).
 */
export interface WalkthroughStep {
  kind: 'intro' | 'linhas' | 'variavel' | 'sub' | 'fim';
  /** false only for the intro, which shows the headers before any row */
  rows: boolean;
  add: number[];
  hc: number[];
  hr: number[];
  /** the column built by a `variavel` or `sub` step */
  col?: number;
}

/**
 * Steps of aula 02, atividade 1: headers, count rows, one column per variable (last first, "ideia do dobro"),
 * one column per subexpression (smaller parts first), result. A highlighted row is the one that decides the
 * connective: V for ∧, F for ∨ and →.
 */
export function walkthroughSteps(a: string | Expr): WalkthroughStep[] {
  const t = truthTable(a);
  const nv = t.vars.length;
  const find = (x: Expr) => (x.t === 'var' ? t.vars.indexOf(x.name) : t.strs.indexOf(format(x)) + nv);
  const out: WalkthroughStep[] = [
    { kind: 'intro', rows: false, add: [], hc: [], hr: [] },
    { kind: 'linhas', rows: true, add: [], hc: t.vars.map((_, j) => j), hr: [] },
  ];
  for (let j = nv - 1; j >= 0; j--) out.push({ kind: 'variavel', rows: true, add: [j], hc: [j], hr: [], col: j });
  t.subs.forEach((x, i) => {
    const c = nv + i;
    const kids = x.t === 'not' ? [x.arg] : x.t === 'bin' ? [x.left, x.right] : [];
    const decisive = x.t === 'bin' ? ({ and: true, or: false, imp: false } as Partial<Record<BinOp, boolean>>)[x.op] : undefined;
    const hr = decisive === undefined ? [] : t.rows.flatMap((r, k) => (r.vals[i] === decisive ? [k] : []));
    out.push({ kind: 'sub', rows: true, add: [c], hc: kids.filter((k) => k.t !== 'lit').map(find), hr, col: c });
  });
  out.push({ kind: 'fim', rows: true, add: [], hc: [nv + t.subs.length - 1], hr: t.res.flatMap((r, k) => (r ? [] : [k])) });
  return out;
}

export type RebuildToken = 'Se' | 'então' | 'ou' | 'P' | 'nP' | 'Q' | 'nQ';
export type RebuildResult =
  | { kind: 'incompleta' }
  | { kind: 'original'; formula: string }
  | { kind: 'certa'; formula: string }
  /** equivalent to P → Q but not the shape asked for */
  | { kind: 'outra-forma'; formula: string; condicional: boolean }
  | { kind: 'errada'; formula: string; env: Env; a: boolean; b: boolean };

const PIECE: Record<string, string> = { P: 'P', nP: '¬P', Q: 'Q', nQ: '¬Q' };

/** Checks the pieces of "Monte a equivalente" against P → Q. `modo`: 'c' contrapositive, 'o' form with "ou". */
export function checkRebuild(line: RebuildToken[], modo: 'c' | 'o'): RebuildResult {
  const p = (k: RebuildToken) => PIECE[k];
  let f: string | null = null;
  if (line.length === 4 && line[0] === 'Se' && line[2] === 'então' && p(line[1]) && p(line[3])) f = `${p(line[1])} → ${p(line[3])}`;
  else if (line.length === 3 && line[1] === 'ou' && p(line[0]) && p(line[2])) f = `${p(line[0])} ∨ ${p(line[2])}`;
  if (!f) return { kind: 'incompleta' };
  if (modo === 'c' && f === 'P → Q') return { kind: 'original', formula: f };
  if (modo === 'c' ? f === '¬Q → ¬P' : f === '¬P ∨ Q' || f === 'Q ∨ ¬P') return { kind: 'certa', formula: f };
  const r = equivalent('P → Q', f);
  if (r.ok) return { kind: 'outra-forma', formula: f, condicional: f.includes('→') };
  const bad = r.rows.find((x) => x.a !== x.b)!;
  return { kind: 'errada', formula: f, env: bad.env, a: bad.a, b: bad.b };
}

/** Parse plus the variable limit, for fields that take what the student types. Empty text gives no error. */
export function analyze(source: string, maxVars = 5): { expr: Expr | null; erro: string } {
  if (!source.trim()) return { expr: null, erro: '' };
  try {
    const expr = parse(source);
    if (variables(expr).length > maxVars) return { expr: null, erro: `Use no máximo ${maxVars} proposições diferentes.` };
    return { expr, erro: '' };
  } catch (e) {
    return { expr: null, erro: (e as Error).message };
  }
}

export interface ColumnCheck {
  vars: string[];
  /** rows in the order of the slide */
  envs: Env[];
  given: boolean[];
  correct: boolean[];
  /** true where the slide's value is not the computed one */
  differ: boolean[];
  /** the slide does not follow the class row order */
  reordered: boolean;
}

/**
 * Compares the last column printed on a slide ("VVVF", top to bottom) with the computed one.
 * `order` lists each row's values for the sorted variables (1 = V), when the slide's rows are not in class order.
 */
export function checkColumn(a: string | Expr, given: string, order?: (0 | 1 | boolean)[][]): ColumnCheck {
  const e = asExpr(a);
  const vars = variables(e);
  const classOrder = rows(vars);
  const envs = order ? order.map((r) => Object.fromEntries(vars.map((v, i) => [v, !!r[i]]))) : classOrder;
  const g = [...given.replace(/\s/g, '')].map((c) => c === 'V');
  if (g.length !== envs.length) throw new LogicError(`A coluna tem ${g.length} valores, mas a tabela tem ${envs.length} linhas.`);
  const correct = envs.map((env) => evaluate(e, env));
  return {
    vars, envs, given: g, correct,
    differ: g.map((x, i) => x !== correct[i]),
    reordered: envs.some((env, i) => vars.some((v) => env[v] !== classOrder[i][v])),
  };
}

/** Aula 04, slides 3 and 5: p next to ¬p, with p ∨ ¬p (always V) and p ∧ ¬p (always F). */
export function afirmacaoENegacao(p: boolean) {
  const env = { p };
  return { p, np: evaluate(parse('¬p'), env), ou: evaluate(parse('p ∨ ¬p'), env), e: evaluate(parse('p ∧ ¬p'), env) };
}
