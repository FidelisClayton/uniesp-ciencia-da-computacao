export type Forma = { a: string; b: string; rotulo?: string };
export type Lei = { nome: string; descricao: string; formas: Forma[] };

/** Logical laws, with the names used in Aula 05. */
export const LEIS: Lei[] = [
  { nome: 'Lei da Identidade', descricao: 'Uma proposição é equivalente a ela mesma.', formas: [{ a: 'p ∧ p', b: 'p', rotulo: 'na conjunção' }, { a: 'p ∨ p', b: 'p', rotulo: 'na disjunção' }] },
  { nome: 'Lei da Dupla Negação', descricao: 'Uma proposição é equivalente à negação da sua negação.', formas: [{ a: '¬¬p', b: 'p' }] },
  { nome: 'Lei da Comutatividade', descricao: 'A ordem das proposições não muda o resultado.', formas: [{ a: 'p ∧ q', b: 'q ∧ p', rotulo: 'na conjunção' }, { a: 'p ∨ q', b: 'q ∨ p', rotulo: 'na disjunção' }] },
  { nome: 'Lei da Associatividade', descricao: 'O modo de agrupar não muda o resultado.', formas: [{ a: '(p ∧ q) ∧ r', b: 'p ∧ (q ∧ r)', rotulo: 'na conjunção' }, { a: '(p ∨ q) ∨ r', b: 'p ∨ (q ∨ r)', rotulo: 'na disjunção' }] },
  { nome: 'Lei da Distribuição', descricao: 'Uma operação se distribui sobre a outra.', formas: [{ a: 'p ∧ (q ∨ r)', b: '(p ∧ q) ∨ (p ∧ r)', rotulo: 'conjunção sobre disjunção' }, { a: 'p ∨ (q ∧ r)', b: '(p ∨ q) ∧ (p ∨ r)', rotulo: 'disjunção sobre conjunção' }] },
  { nome: 'Lei do Absorvente', descricao: 'Juntar p a outra proposição desse jeito não acrescenta nada: sobra p.', formas: [{ a: 'p ∧ (p ∨ q)', b: 'p', rotulo: 'na conjunção' }, { a: 'p ∨ (p ∧ q)', b: 'p', rotulo: 'na disjunção' }] },
  { nome: 'Lei de De Morgan', descricao: 'Diz como negar uma conjunção e uma disjunção.', formas: [{ a: '¬(p ∧ q)', b: '¬p ∨ ¬q', rotulo: 'negação de uma conjunção' }, { a: '¬(p ∨ q)', b: '¬p ∧ ¬q', rotulo: 'negação de uma disjunção' }] },
];
