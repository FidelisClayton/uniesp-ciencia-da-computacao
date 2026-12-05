import { describe, expect, it } from 'vitest';
import {
  LogicError, afirmacaoENegacao, classify, equivalent, evaluate, evaluationSteps, format, parse, parseError,
  rows, substitute, truthTable, tryParse, variables, type Env, type Expr,
} from './proposicional';

const vf = (bs: boolean[]) => bs.map((b) => (b ? 'V' : 'F')).join('');
const col = (s: string) => vf(truthTable(s).res);
const val = (s: string, env: Record<string, 'V' | 'F'>) =>
  evaluate(parse(s), Object.fromEntries(Object.entries(env).map(([k, v]) => [k, v === 'V'])) as Env);

describe('conectivos (Aula 01, slides 24 a 33)', () => {
  it.each([
    ['p ∧ q', 'VFFF', 'slide 24'],
    ['p ∨ q', 'VVVF', 'slide 26'],
    ['p ⊻ q', 'FVVF', 'slide 29'],
    ['p → q', 'VFVV', 'slide 31'],
    ['p ↔ q', 'VFFV', 'slide 33'],
    ['¬p', 'FV', 'negação'],
  ])('Aula 01, %s: tabela %s (%s)', (s, expected) => {
    expect(col(s)).toBe(expected);
  });

  it('linhas na ordem da turma: ideia do dobro', () => {
    const r = rows(['p', 'q', 'r']).map((e) => vf([e.p, e.q, e.r]));
    expect(r).toEqual(['VVV', 'VVF', 'VFV', 'VFF', 'FVV', 'FVF', 'FFV', 'FFF']);
    expect(rows([])).toEqual([{}]);
  });
});

describe('notação e precedência', () => {
  it('Aula 01: grafias do slide (~ ^ v e v̲) equivalem aos símbolos', () => {
    expect(format(parse('~p ^ q'))).toBe('¬p ∧ q');
    expect(format(parse('p v q'))).toBe('p ∨ q');
    expect(format(parse('pvq'))).toBe('p ∨ q');
    expect(format(parse('p v̲ q'))).toBe('p ⊻ q');
    expect(parse('p ⊕ q')).toEqual(parse('p ⊻ q'));
  });

  it('aceita ASCII e variantes de seta', () => {
    expect(format(parse('p->q'))).toBe('p → q');
    expect(format(parse('p<->q'))).toBe('p ↔ q');
    expect(format(parse('p ⇒ q'))).toBe('p → q');
    expect(format(parse('p ⇔ q'))).toBe('p ↔ q');
    expect(format(parse('!p & q | r'))).toBe('¬p ∧ q ∨ r');
  });

  it('V e F são constantes, sem coluna nem variável', () => {
    expect(variables(parse('V ∧ F'))).toEqual([]);
    expect(variables(parse('p ∨ q ∧ r'))).toEqual(['p', 'q', 'r']);
    expect(evaluate(parse('V ∧ F'), {})).toBe(false);
  });

  it('precedência ¬ > ∧ > ∨/⊻ > → > ↔', () => {
    const n = parse('p ∨ q ∧ r');
    expect(n.t === 'bin' && n.op === 'or' && n.right.t === 'bin' && n.right.op === 'and').toBe(true);
    expect(format(parse('p ∧ q ∨ r'))).toBe('p ∧ q ∨ r');
    expect(col('p ∧ q ∨ r')).toBe(col('(p ∧ q) ∨ r'));
    expect(col('p ∧ q ∨ r')).not.toBe(col('p ∧ (q ∨ r)'));
    expect(col('p ∧ q → r')).toBe(col('(p ∧ q) → r'));
    expect(col('p → q ↔ r')).toBe(col('(p → q) ↔ r'));
    expect(col('p ↔ q → r')).toBe(col('p ↔ (q → r)'));
    expect(col('p ⊻ q ∨ r')).toBe(col('(p ⊻ q) ∨ r'));
    expect(col('¬p ∧ q')).toBe(col('(¬p) ∧ q'));
  });

  it('→ é associativa à direita', () => {
    expect(col('p → q → r')).toBe(col('p → (q → r)'));
    expect(col('p → q → r')).not.toBe(col('(p → q) → r'));
    const n = parse('p → q → r');
    expect(n.t === 'bin' && n.right.t === 'bin' && n.right.op === 'imp').toBe(true);
  });

  it('∨ e ⊻ associam à esquerda no mesmo nível', () => {
    const n = parse('p ∨ q ⊻ r');
    expect(n.t === 'bin' && n.op === 'xor' && n.left.t === 'bin' && n.left.op === 'or').toBe(true);
  });
});

describe('format e round-trip', () => {
  it.each([
    ['(¬p) ∨ (q → r)', '(¬p) ∨ (q → r)'],
    ['¬(p ∧ q)', '¬(p ∧ q)'],
    ['¬¬p', '¬¬p'],
    ['(p ∧ q) → (p ∨ q)', '(p ∧ q) → (p ∨ q)'],
    ['p → (q → r)', 'p → (q → r)'],
    ['(p → q) → r', '(p → q) → r'],
    ['p → q → r', 'p → q → r'],
    ['(p ∧ q) ∧ r', '(p ∧ q) ∧ r'],
    ['p ∧ q ∧ r', 'p ∧ q ∧ r'],
    ['p ∨ (q ⊻ r)', 'p ∨ (q ⊻ r)'],
    ['(p)', 'p'],
  ])('mantém parênteses explícitos: %s', (src, out) => {
    expect(format(parse(src))).toBe(out);
  });

  it('adiciona só os parênteses necessários ao imprimir uma árvore sem marcas', () => {
    const p: Expr = { t: 'var', name: 'p' };
    const q: Expr = { t: 'var', name: 'q' };
    const r: Expr = { t: 'var', name: 'r' };
    expect(format({ t: 'bin', op: 'imp', left: { t: 'bin', op: 'imp', left: p, right: q }, right: r })).toBe('(p → q) → r');
    expect(format({ t: 'bin', op: 'and', left: p, right: { t: 'bin', op: 'and', left: q, right: r } })).toBe('p ∧ (q ∧ r)');
    expect(format({ t: 'bin', op: 'and', left: { t: 'bin', op: 'or', left: p, right: q }, right: r })).toBe('(p ∨ q) ∧ r');
    expect(format({ t: 'not', arg: { t: 'bin', op: 'or', left: p, right: q } })).toBe('¬(p ∨ q)');
  });

  it('parse(format(x)) é equivalente a x', () => {
    for (const s of [
      '¬(p ∧ q) → (r ↔ ¬p)', 'p ∨ q ∧ r', 'p → q → r', '(p → q) → r', 'p ↔ q ↔ r',
      'p ⊻ q ∨ r', 'p∨¬p∧q', '~p ^ q v r', '((p))', 'p ∧ (q ∨ r) ↔ (p ∧ q) ∨ (p ∧ r)',
    ]) {
      const once = format(parse(s));
      expect(col(once)).toBe(col(s));
      expect(format(parse(once))).toBe(once);
    }
  });
});

describe('erros', () => {
  it('Aula 01: variável sem valor lança erro', () => {
    expect(() => evaluate(parse('a ∧ b'), { a: true })).toThrow('Falta o valor de b.');
    expect(() => evaluationSteps('a ∧ b', { p: true })).toThrow(LogicError);
  });

  it('erros de sintaxe trazem mensagem e posição', () => {
    expect(() => parse('  ')).toThrow('Escreva uma expressão.');
    expect(() => parse('p ∧')).toThrow('terminou antes da hora');
    expect(() => parse('(p ∧ q')).toThrow('Falta fechar um parêntese.');
    expect(() => parse('p ∧ q)')).toThrow(LogicError);
    expect(() => parse('p q')).toThrow('Falta um conectivo antes de "q" (posição 3).');
    expect(() => parse('p # q')).toThrow('Não conheço o símbolo "#" (posição 3).');
    try { parse('p ∧ ∨ q'); } catch (e) { expect((e as LogicError).position).toBe(5); }
    expect(tryParse('p ∧')).toBeNull();
    expect(tryParse('p ∧ q')).not.toBeNull();
    expect(parseError('p ∧ q')).toBe('');
    expect(parseError('p ∧')).not.toBe('');
  });
});

describe('tabela e passos', () => {
  it('colunas na ordem de avaliação, uma por subexpressão', () => {
    expect(truthTable('(¬p) ∨ (q → r)').strs).toEqual(['¬p', 'q → r', '(¬p) ∨ (q → r)']);
    expect(truthTable('(A ∧ B) → (A ∨ B)').strs).toEqual(['A ∧ B', 'A ∨ B', '(A ∧ B) → (A ∨ B)']);
    expect(truthTable('p').strs).toEqual(['p']);
    expect(substitute(parse('(p ∧ q) ∨ (p ∧ q)')).length).toBe(2);
  });

  it('Aula 02, slide 28: (¬p) ∨ (q → r)', () => {
    const t = truthTable('(¬p) ∨ (q → r)');
    expect(t.vars).toEqual(['p', 'q', 'r']);
    expect(vf(t.res)).toBe('VFVVVVVV');
    expect(vf(t.rows.map((r) => r.vals[0]))).toBe('FFFFVVVV');
    expect(vf(t.rows.map((r) => r.vals[1]))).toBe('VFVVVFVV');
  });

  it('passos de substituição de dentro para fora', () => {
    expect(evaluationSteps('¬(p ∧ q) → (r ↔ ¬p)', { p: true, q: false, r: false }))
      .toEqual(['¬(V ∧ F) → (F ↔ ¬V)', '¬F → (F ↔ F)', 'V → V', 'V']);
    expect(evaluationSteps('(¬p) ∨ (q → r)', { p: true, q: true, r: false }))
      .toEqual(['(¬V) ∨ (V → F)', 'F ∨ F', 'F']);
    expect(evaluationSteps('p', { p: true })).toEqual(['V']);
  });
});

describe('classificação', () => {
  it('Aula 04, exercício 2: (A ∧ B) → (A ∨ B) é tautologia', () => {
    expect(classify('(A ∧ B) → (A ∨ B)')).toBe('tautologia');
  });

  it('p ∧ ¬p é contradição; p é contingência', () => {
    expect(classify('p ∧ ¬p')).toBe('contradição');
    expect(classify('p')).toBe('contingência');
    expect(classify('V')).toBe('tautologia');
  });

  it.each([
    ['a', 'p → (¬p → q)', 'tautologia'],
    ['b', '¬p ∨ q → (p → q)', 'tautologia'],
    ['c', 'p → (q → (q → p))', 'tautologia'],
    ['d', '((p → q) ↔ q) → p', 'contingência'],
    ['e', 'p ∨ ¬q → (p → ¬q)', 'contingência'],
    ['f', '¬p ∨ ¬q → (p → q)', 'contingência'],
    ['g', 'p → (p ∨ q) ∨ r', 'tautologia'],
    ['h', 'p ∧ q → (p ↔ q ∨ r)', 'tautologia'],
  ] as const)('Revisão, questão 10 (%s): %s é %s', (_i, s, k) => {
    expect(classify(s)).toBe(k);
  });
});

describe('equivalências', () => {
  const eq = (a: string, b: string) => equivalent(a, b).ok;

  it('Aula 02, De Morgan: as duas formas', () => {
    expect(eq('¬(p ∧ q)', '¬p ∨ ¬q')).toBe(true);
    expect(eq('¬(p ∨ q)', '¬p ∧ ¬q')).toBe(true);
    expect(eq('¬(p ∧ q)', '¬p ∧ ¬q')).toBe(false);
  });

  it('Aula 05: P → Q ≡ ¬P ∨ Q ≡ ¬Q → ¬P', () => {
    expect(eq('P → Q', '¬P ∨ Q')).toBe(true);
    expect(eq('¬P ∨ Q', '¬Q → ¬P')).toBe(true);
    expect(eq('P → Q', '¬Q → ¬P')).toBe(true);
  });

  it('Aula 05 e Revisão 08: P → Q não é ≡ ¬P → ¬Q nem Q → P', () => {
    expect(eq('P → Q', '¬P → ¬Q')).toBe(false);
    expect(eq('P → Q', 'Q → P')).toBe(false);
    expect(eq('P → Q', 'Q ∨ P')).toBe(false);
    expect(eq('P → Q', 'Q ∧ P')).toBe(false);
    expect(eq('P → Q', 'Q ↔ P')).toBe(false);
  });

  it('Aula 05, leis: identidade, absorvente, distributiva, dupla negação', () => {
    expect(eq('p ∧ p', 'p')).toBe(true);
    expect(eq('p ∧ (p ∨ q)', 'p')).toBe(true);
    expect(eq('(A ∧ C) ∨ (A ∧ G)', 'A ∧ (C ∨ G)')).toBe(true);
    expect(eq('¬¬p', 'p')).toBe(true);
    expect(equivalent('p ∧ (p ∨ q)', 'p').vars).toEqual(['p', 'q']);
  });
});

describe('quiz legado: valor lógico dos conectivos (Aula 01)', () => {
  it.each([
    ['p ∧ q', 'V', 'V', 'V', 'slide 24'],
    ['p ∧ q', 'F', 'V', 'F', 'slide 24'],
    ['p ∨ q', 'F', 'F', 'F', 'slide 26'],
    ['p ∨ q', 'F', 'V', 'V', 'slide 26'],
    ['p ⊻ q', 'V', 'F', 'V', 'slide 29'],
    ['p ⊻ q', 'V', 'V', 'F', 'slide 29'],
    ['p → q', 'V', 'F', 'F', 'slide 31'],
    ['p → q', 'V', 'V', 'V', 'slide 31'],
    ['p ↔ q', 'V', 'F', 'F', 'slide 33'],
    ['p ↔ q', 'V', 'V', 'V', 'slide 33'],
  ] as const)('Aula 01, %s com p=%s q=%s dá %s (%s)', (s, p, q, ans, _slide) => {
    expect(vf([val(s, { p, q })])).toBe(ans);
  });
});

describe('quiz legado: tabela-verdade (Aula 02 e Revisão)', () => {
  it('Aula 02, passo 1 (slide 15): 4 proposições dão 16 linhas', () => {
    expect(truthTable('p ∧ q ∧ r ∧ s').rows.length).toBe(16);
  });

  it('Aula 02, ideia do dobro (slide 17): coluna de r é V F V F V F V F', () => {
    expect(vf(rows(['p', 'q', 'r']).map((e) => e.r))).toBe('VFVFVFVF');
    expect(vf(rows(['p', 'q', 'r']).map((e) => e.q))).toBe('VVFFVVFF');
    expect(vf(rows(['p', 'q', 'r']).map((e) => e.p))).toBe('VVVVFFFF');
  });

  it('Aula 02, atividade 1 (slide 28): resultado F em 1 linha; p=V, q=V, r=F dá F', () => {
    expect(truthTable('(¬p) ∨ (q → r)').res.filter((x) => !x).length).toBe(1);
    expect(val('(¬p) ∨ (q → r)', { p: 'V', q: 'V', r: 'F' })).toBe(false);
  });

  it('Revisão, questão 04: (P ∨ Q) ↔ (¬R ∨ S) tem 16 linhas', () => {
    expect(truthTable('(P ∨ Q) ↔ (¬R ∨ S)').rows.length).toBe(16);
  });

  it('Revisão, questão 05: colunas de ¬p → ¬q', () => {
    const t = truthTable('¬p → ¬q');
    expect(t.strs).toEqual(['¬p', '¬q', '¬p → ¬q']);
    expect(vf(t.rows.map((r) => r.vals[0]))).toBe('FFVV');
    expect(vf(t.rows.map((r) => r.vals[1]))).toBe('FVFV');
    expect(vf(t.res)).toBe('VVFV');
    const missing = [t.rows[0].vals[0], t.rows[1].vals[1], t.rows[1].vals[2], t.rows[2].vals[0], t.rows[2].vals[2]];
    expect(missing.filter(Boolean).length).toBe(3);
  });
});

describe('quiz legado: valor lógico (Aula 03 e Revisão)', () => {
  it.each([
    ['Aula 02, atividade (P1): V → F é F', 'q → p', { p: 'F', q: 'V' }, false],
    ['Aula 03, tabela-verdade, item 2: (¬P) ∨ (¬Q) com P, Q = V é F', '(¬P) ∨ (¬Q)', { P: 'V', Q: 'V' }, false],
    ['Aula 03, tabela-verdade, item 3: R → (¬T) com T=V, R=F é V', 'R → (¬T)', { T: 'V', R: 'F' }, true],
    ['Aula 03, tabela-verdade, item 4: (P ∧ R) → (¬Q) é V', '(P ∧ R) → (¬Q)', { P: 'V', Q: 'V', R: 'F' }, true],
    ['Aula 03, tabela-verdade, item 6: ¬F ∧ V é V', '¬p ∧ q', { p: 'F', q: 'V' }, true],
    ['Revisão, questão 06: (P ∨ Q) → ¬S é F', '(P ∨ Q) → ¬S', { P: 'V', Q: 'V', S: 'V' }, false],
  ] as const)('%s', (_n, s, env, expected) => {
    expect(val(s, env as Record<string, 'V' | 'F'>)).toBe(expected);
  });

  it('Aula 03, tabela-verdade, item 5: A, B e C são todas V', () => {
    expect(evaluate(parse('V ∧ V'), {})).toBe(true); // 3+3=6 e 4×2=8
    expect(evaluate(parse('F ∨ V'), {})).toBe(true); // 3+1=6 ou 5×3=15
    expect(evaluate(parse('V ∨ F'), {})).toBe(true); // 4−2=2 ou 6÷3=4
  });

  it('Revisão, questão 07: (p ∧ q) → r falsa só com V – V – F', () => {
    const hits = rows(['p', 'q', 'r']).filter((e) => !evaluate(parse('(p ∧ q) → r'), e));
    expect(hits.map((e) => vf([e.p, e.q, e.r]))).toEqual(['VVF']);
  });
});

describe('quiz legado: tautologia e contingência (Aula 04)', () => {
  it.each([
    ['exercício 1', 'p ∨ ¬p', 'tautologia'],
    ['exercício 2', '(A ∧ B) → (A ∨ B)', 'tautologia'],
    ['exercício 3', 'A → (B → A)', 'tautologia'],
    ['exercício 4', '(¬A) ∨ B → ¬(A ∨ B)', 'contingência'],
    ['exercício 5', '¬(A ∧ B) → A ∧ (¬B)', 'contingência'],
    ['exercício 6', '(¬P) ∨ (Q → R)', 'contingência'],
    ['slide 33, alternativa D', 'p ∨ ¬p', 'tautologia'],
    ['slide 33, alternativa A', 'p ∨ q', 'contingência'],
    ['slide 33, alternativa B', 'p ∧ q', 'contingência'],
    ['slide 33, alternativa C', 'p ∧ p', 'contingência'],
    ['slide 33, alternativa E', 'p → q', 'contingência'],
    ['slides 39 e 40', 'p ∨ q → p', 'contingência'],
    ['slides 41 e 42', 'p ∧ ¬(p ∨ q)', 'contradição'],
    ['exercício 1 com "e" no lugar do "ou"', 'p ∧ ¬p', 'contradição'],
  ] as const)('Aula 04, %s: %s é %s', (_n, s, k) => {
    expect(classify(s)).toBe(k);
  });

  it('Aula 04, exercício 4: colunas e resultado como na tabela do slide', () => {
    const t = truthTable('(¬A) ∨ B → ¬(A ∨ B)');
    expect(t.strs).toEqual(['¬A', '(¬A) ∨ B', 'A ∨ B', '¬(A ∨ B)', '(¬A) ∨ B → ¬(A ∨ B)']);
    expect(vf(t.res)).toBe('FVFV');
  });

  it('Aula 04, exercício 6: tabela de (¬P) ∨ (Q → R)', () => {
    expect(vf(truthTable('(¬P) ∨ (Q → R)').res)).toBe('VFVVVVVV');
  });

  it('Revisão, questão 10: tabela de p → (p ∨ q) ∨ r tem 8 linhas, todas V', () => {
    const t = truthTable('p → (p ∨ q) ∨ r');
    expect(t.strs).toEqual(['p ∨ q', '(p ∨ q) ∨ r', 'p → (p ∨ q) ∨ r']);
    expect(vf(t.res)).toBe('VVVVVVVV');
  });
});

describe('quiz legado: equivalências (Aula 02, 05 e Revisão)', () => {
  const eq = (a: string, b: string) => equivalent(a, b).ok;

  it('Aula 05, desafio 1: P → (Q ∨ R) ≡ ¬Q ∧ ¬R → ¬P (alternativa B)', () => {
    expect(eq('P → (Q ∨ R)', '¬Q ∧ ¬R → ¬P')).toBe(true);
    expect(eq('P → (Q ∨ R)', '¬Q ∧ R → ¬P')).toBe(false);
  });

  it('Aula 05, desafio 2: (A ∧ C) ∨ (A ∧ G) ≡ A ∧ (C ∨ G) (alternativa B)', () => {
    expect(eq('(A ∧ C) ∨ (A ∧ G)', 'A ∧ (C ∨ G)')).toBe(true);
    expect(eq('(A ∧ C) ∨ (A ∧ G)', 'A ∨ (C ∨ G)')).toBe(false);
  });

  it('Aula 05, desafio 3: Q → P ≡ ¬P → ¬Q com os papéis do slide (alternativa C)', () => {
    expect(eq('D → P', '¬P → ¬D')).toBe(true);
    expect(eq('D → P', '¬D ∨ ¬P')).toBe(false);
  });

  it('Aula 05, desafio 4: H ∨ L ≡ ¬H → L (alternativa A)', () => {
    expect(eq('H ∨ L', '¬H → L')).toBe(true);
    expect(eq('H ∨ L', 'H → ¬L')).toBe(false);
  });

  it('Aula 02, slide 11 e Revisão, questões 02 e 03: De Morgan', () => {
    expect(eq('¬(A ∨ B)', '¬A ∧ ¬B')).toBe(true);
    expect(eq('¬R ∧ S', '¬(R ∧ S)')).toBe(false);
    expect(eq('¬(¬p ∧ ¬q)', 'p ∨ q')).toBe(true);
  });

  it('Revisão, questão 08: P → Q ≡ ¬Q → ¬P (alternativa A)', () => {
    expect(eq('P → Q', '¬Q → ¬P')).toBe(true);
  });
});

describe('quiz legado: traduções (Aula 02 e 03)', () => {
  it('Aula 03, composta 1: "ou … ou" é ⊻; (C ∨ ¬A) → B', () => {
    expect(col('C ⊻ ¬C')).toBe('VV');
    expect(classify('C ⊻ ¬C')).toBe('tautologia');
    expect(equivalent('(C ∨ ¬A) → B', 'C ∨ ¬A → B').ok).toBe(true);
    expect(equivalent('(C ∨ ¬A) → B', 'C ∨ (¬A → B)').ok).toBe(false);
  });

  it('Aula 03, composta 4: A ∧ B → C não é (A ∨ B) → C', () => {
    expect(equivalent('A ∧ B → C', '(A ∨ B) → C').ok).toBe(false);
  });
});

import { checkRebuild, walkthroughSteps } from './proposicional';

describe('walkthroughSteps (Aula 02, atividade 1)', () => {
  const steps = walkthroughSteps('(¬p) ∨ (q → r)');
  it('tem um passo por etapa: introdução, linhas, 3 variáveis, 3 colunas, fim', () => {
    expect(steps.map((s) => s.kind)).toEqual(['intro', 'linhas', 'variavel', 'variavel', 'variavel', 'sub', 'sub', 'sub', 'fim']);
  });
  it('preenche toda coluna exatamente uma vez, a última variável primeiro', () => {
    expect(steps.flatMap((s) => s.add)).toEqual([2, 1, 0, 3, 4, 5]);
  });
  it('destaca as linhas que decidem: q → r falsa (linhas 2 e 6), ∨ com as duas partes F (linha 2), resultado F (linha 2)', () => {
    expect(steps[6].hr).toEqual([1, 5]);
    expect(steps[7].hr).toEqual([1]);
    expect(steps[8].hr).toEqual([1]);
    expect(steps[7].hc).toEqual([3, 4]);
  });
});

describe('checkRebuild (Monte a equivalente)', () => {
  it('contrapositiva certa, original, forma com "ou" e frase incompleta', () => {
    expect(checkRebuild(['Se', 'nQ', 'então', 'nP'], 'c').kind).toBe('certa');
    expect(checkRebuild(['Se', 'P', 'então', 'Q'], 'c').kind).toBe('original');
    expect(checkRebuild(['nP', 'ou', 'Q'], 'o').kind).toBe('certa');
    expect(checkRebuild(['Q', 'ou', 'nP'], 'o').kind).toBe('certa');
    expect(checkRebuild(['Se', 'nQ'], 'c').kind).toBe('incompleta');
  });
  it('equivalente de outra forma e errada com a linha que difere', () => {
    expect(checkRebuild(['nP', 'ou', 'Q'], 'c')).toMatchObject({ kind: 'outra-forma', condicional: false });
    expect(checkRebuild(['Se', 'nQ', 'então', 'nP'], 'o')).toMatchObject({ kind: 'outra-forma', condicional: true });
    expect(checkRebuild(['Se', 'nP', 'então', 'nQ'], 'c')).toMatchObject({ kind: 'errada', a: false, b: true });
  });
});

import { analyze } from './proposicional';

describe('analyze', () => {
  it('devolve expressão, erro com posição ou limite de variáveis', () => {
    expect(analyze('p ∧ q').expr).not.toBeNull();
    expect(analyze('').erro).toBe('');
    expect(analyze('p ∧ ∨ q')).toEqual({ expr: null, erro: expect.stringContaining('posição 5') });
    expect(analyze('a ∧ b ∧ c ∧ d ∧ e ∧ f').erro).toBe('Use no máximo 5 proposições diferentes.');
  });
});

import { checkColumn } from './proposicional';

describe('checkColumn (Aula 04, exercícios 3 a 6)', () => {
  it('ex. 3, linhas na ordem do slide (VV, VF, FF, FV): A → (B → A) é V em todas, o slide traz F na 4ª', () => {
    const c = checkColumn('A → (B → A)', 'VVVF', [[1, 1], [1, 0], [0, 0], [0, 1]]);
    expect(c.correct).toEqual([true, true, true, true]);
    expect(c.differ).toEqual([false, false, false, true]);
    expect(c.reordered).toBe(true);
  });
  it('ex. 6 na ordem da aula, 8 linhas', () => {
    const c = checkColumn('(¬P) ∨ (Q → R)', 'VFVVVVVV');
    expect(vf(c.correct)).toBe('VFVVVVVV');
    expect(c.differ.some(Boolean)).toBe(false);
    expect(c.reordered).toBe(false);
  });
  it('recusa uma coluna com o número errado de linhas', () => {
    expect(() => checkColumn('p ∧ q', 'VF')).toThrow(LogicError);
  });
});

describe('afirmacaoENegacao (Aula 04, slides 3 to 6)', () => {
  it('p ∨ ¬p is V and p ∧ ¬p is F in both rows, as in the slide tables', () => {
    expect(afirmacaoENegacao(true)).toEqual({ p: true, np: false, ou: true, e: false });
    expect(afirmacaoENegacao(false)).toEqual({ p: false, np: true, ou: true, e: false });
  });
  it('agrees with classify', () => {
    expect(classify('p ∨ ¬p')).toBe('tautologia');
    expect(classify('p ∧ ¬p')).toBe('contradição');
  });
});
