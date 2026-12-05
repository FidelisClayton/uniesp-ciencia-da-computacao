import { useState } from 'react';
import { equivalent, format, parse } from '../../lib/proposicional';
import type { Forma } from './leis';
import styles from './LawCard.module.css';

type Props = {
  /** the law's name as in aula 05 */
  nome: string;
  descricao: string;
  /** each form is a pair of expressions that the law says are equivalent */
  formas: Forma[];
};

export function LawCard({ nome, descricao, formas }: Props) {
  const [resultado, setResultado] = useState<Record<number, boolean>>({});
  return (
    <div className={styles.card}>
      <h4 className={styles.nome}>{nome}</h4>
      <p className={styles.small}>{descricao}</p>
      <div>
        {formas.map((f, i) => (
          <div key={i} className={styles.forma}>
            <code>{format(parse(f.a))} ≡ {format(parse(f.b))}</code>
            {f.rotulo && <span className={styles.small}>{f.rotulo}</span>}
            <button type="button" className={styles.btn} onClick={() => setResultado({ ...resultado, [i]: equivalent(f.a, f.b).ok })}>
              Conferir<span className={styles.sr}>: {f.a} e {f.b}</span>
            </button>
            <span className={`${styles.rs} ${resultado[i] === undefined ? '' : resultado[i] ? styles.t : styles.f}`} aria-live="polite">
              {resultado[i] === undefined ? '' : resultado[i] ? 'Equivalentes' : 'Não equivalentes'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
