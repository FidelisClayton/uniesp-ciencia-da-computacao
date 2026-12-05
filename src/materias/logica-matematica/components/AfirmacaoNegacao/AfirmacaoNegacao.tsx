import { useState } from 'react';
import { VF } from '@/components/VF/VF';
import { afirmacaoENegacao } from '../../lib/proposicional';
import { ValueSwitch } from '../ValueSwitch/ValueSwitch';
import { Veredito } from '../Veredito/Veredito';
import styles from './AfirmacaoNegacao.module.css';

type Props = { /** citation shown under the panel */ src?: string };

/** Aula 04, slide 3 bizu: flip p and see that exactly one of p and ¬p is V, so "ou" is always V and "e" always F. */
export function AfirmacaoNegacao({ src = 'Aula 04, slides 3 e 5.' }: Props) {
  const [p, setP] = useState(true);
  const r = afirmacaoENegacao(p);
  return (
    <div className={styles.raiz}>
      <h3 className={styles.titulo}>Vire <code>p</code> e veja os dois lados</h3>
      <ValueSwitch nome="p" value={p} onChange={setP} />
      <div className={styles.par} aria-live="polite">
        <div className={`${styles.lado} ${r.p ? styles.aceso : ''}`}><code>p</code><VF value={r.p} large /></div>
        <div className={`${styles.lado} ${r.np ? styles.aceso : ''}`}><code>¬p</code><VF value={r.np} large /></div>
      </div>
      <ul className={styles.conta}>
        <li><code>p ∨ ¬p</code><VF value={r.ou} /><span>Um dos dois é <code>V</code>: <Veredito tom="verdadeiro">sempre V</Veredito></span></li>
        <li><code>p ∧ ¬p</code><VF value={r.e} /><span>Nunca os dois são <code>V</code>: <Veredito tom="falso">sempre F</Veredito></span></li>
      </ul>
      <p className={styles.small}>{src}</p>
    </div>
  );
}
