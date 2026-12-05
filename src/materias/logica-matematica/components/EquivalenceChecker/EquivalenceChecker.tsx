import { useState } from 'react';
import { analyze, equivalent, format } from '../../lib/proposicional';
import { ComparisonTable } from '../ComparisonTable/ComparisonTable';
import { ExpressionInput } from '../ExpressionInput/ExpressionInput';
import { Veredito } from '../Veredito/Veredito';
import styles from './EquivalenceChecker.module.css';

type Props = {
  /** starting text of the two fields; Aula 05, slide 12 by default */
  a?: string;
  b?: string;
  titulo?: string;
};

export function EquivalenceChecker({ a = '¬(p ∧ q)', b = '¬p ∨ ¬q', titulo }: Props) {
  const [ta, setTa] = useState(a);
  const [tb, setTb] = useState(b);
  const [ativo, setAtivo] = useState<'a' | 'b'>('a');
  const ea = analyze(ta);
  const eb = analyze(tb);

  let saida = null;
  if (ea.expr && eb.expr) {
    const r = equivalent(ea.expr, eb.expr);
    const difere = r.rows.filter((x) => x.a !== x.b).length;
    saida = (
      <>
        <div className={styles.linha}>
          <Veredito tom={r.ok ? 'verdadeiro' : 'falso'}>{r.ok ? 'Equivalentes' : 'Não são equivalentes'}</Veredito>
          <span className={styles.small}>
            {r.ok ? `As duas colunas são iguais nas ${r.rows.length} linhas.` : `As colunas diferem em ${difere} de ${r.rows.length} linhas (marcadas).`}
          </span>
        </div>
        <ComparisonTable expressoes={[ea.expr, eb.expr]} comparar legenda={`Comparação de ${format(ea.expr)} com ${format(eb.expr)}`} />
      </>
    );
  }

  return (
    <div className={styles.card}>
      {titulo && <h3 className={styles.titulo}>{titulo}</h3>}
      <div className={styles.campos}>
        <ExpressionInput label="Expressão A" value={ta} onChange={(_, t) => setTa(t)} teclado={ativo === 'a'} onFocus={() => setAtivo('a')} />
        <ExpressionInput label="Expressão B" value={tb} onChange={(_, t) => setTb(t)} teclado={ativo === 'b'} onFocus={() => setAtivo('b')} />
      </div>
      <div className={styles.saida} aria-live="polite">{saida}</div>
    </div>
  );
}
