import { useState } from 'react';
import { Reveal } from '@/components/Reveal/Reveal';
import { analyze, classify, truthTable } from '../../lib/proposicional';
import { ExemplosChips, ExpressionInput, type GrupoExemplos } from '../ExpressionInput/ExpressionInput';
import { TruthTable } from '../TruthTable/TruthTable';
import { Veredito } from '../Veredito/Veredito';
import styles from './Classifier.module.css';

/** Expressions of Aula 04 and of the review exercises. */
export const EXEMPLOS_CLASSIFICADOR: GrupoExemplos[] = [
  { titulo: 'Aula 04, exercícios 2 a 6', itens: [['2', '(A ∧ B) → (A ∨ B)'], ['3', 'A → (B → A)'], ['4', '(¬A) ∨ B → ¬(A ∨ B)'], ['5', '¬(A ∧ B) → A ∧ (¬B)'], ['6', '(¬P) ∨ (Q → R)']].map(([rotulo, expressao]) => ({ rotulo, expressao })) },
  { titulo: 'Aula 04, slides 33 a 42', itens: [['33 A', 'p ∨ q'], ['33 B', 'p ∧ q'], ['33 C', 'p ∧ p'], ['33 D', 'p ∨ ¬p'], ['33 E', 'p → q'], ['40', 'p ∨ q → p'], ['42', 'p ∧ ¬(p ∨ q)']].map(([rotulo, expressao]) => ({ rotulo, expressao })) },
];

const VEREDITO = {
  tautologia: { tom: 'verdadeiro', rotulo: 'Tautologia', porque: 'todas as linhas são V' },
  contradição: { tom: 'falso', rotulo: 'Contradição', porque: 'todas as linhas são F' },
  contingência: { tom: 'variavel', rotulo: 'Contingência', porque: 'o resultado varia' },
} as const;

type Props = {
  expressaoInicial?: string;
  exemplos?: GrupoExemplos[];
  /** keep the table and the verdict behind "Ver tabela e resposta" so the student does it on paper first */
  praticar?: boolean;
  titulo?: string;
};

export function Classifier({ expressaoInicial = '(A ∧ B) → (A ∨ B)', exemplos = EXEMPLOS_CLASSIFICADOR, praticar = false, titulo }: Props) {
  const [texto, setTexto] = useState(expressaoInicial);
  const { expr } = analyze(texto);

  let resposta = null;
  if (expr) {
    const t = truthTable(expr);
    const v = VEREDITO[classify(expr)];
    const n = t.res.filter(Boolean).length;
    resposta = (
      <div className={styles.resposta}>
        <div className={styles.linha}>
          <Veredito tom={v.tom}>{v.rotulo}</Veredito>
          <span className={styles.small}>{v.porque}: {n} de {t.res.length} linhas V.</span>
        </div>
        <TruthTable expressao={expr} />
      </div>
    );
  }

  return (
    <div className={styles.card}>
      {titulo && <h3 className={styles.titulo}>{titulo}</h3>}
      <ExpressionInput value={texto} onChange={(_, t) => setTexto(t)} />
      <div aria-live="polite" className={styles.saida}>
        {!texto.trim() && <p className={styles.small}>Escreva uma expressão.</p>}
        {resposta && (praticar ? <Reveal key={texto} label="Ver tabela e resposta">{resposta}</Reveal> : resposta)}
      </div>
      <ExemplosChips grupos={exemplos} atual={texto} onEscolher={(e) => setTexto(e.expressao)} />
    </div>
  );
}
