import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { BoolExpression } from '../BoolExpression/BoolExpression';
import { CircuitDiagram } from '../CircuitDiagram/CircuitDiagram';
import { LiveCircuit } from '../LiveCircuit/LiveCircuit';
import styles from './CircuitBuilderSteps.module.css';

type Props = {
  /** Citation of the example. */
  src?: string;
};

const STEPS: { title: string; body: ReactNode }[] = [
  {
    title: 'Leia a expressão',
    body: (
      <>
        <p className={styles.big}>
          S = <mark>(A+B)</mark> · C · <mark>(B+D)</mark>
        </p>
        <p>
          Ache os parênteses. Cada parêntese é uma conta que precisa ser feita antes. Aqui há dois: <code>A+B</code> e <code>B+D</code>. Os dois são somas, então os dois viram portas <code>OU</code>.
        </p>
      </>
    ),
  },
  {
    title: 'Monte os parênteses',
    body: (
      <>
        <p>
          Primeiro passo: uma porta <code>OU</code> para cada parêntese. Dê um nome para cada saída.
        </p>
        <div className={styles.pair}>
          <div>
            <p className={styles.eq}>S<sub>1</sub> = <BoolExpression expr="A+B" size="lg" /></p>
            <CircuitDiagram expr="A+B" />
          </div>
          <div>
            <p className={styles.eq}>S<sub>2</sub> = <BoolExpression expr="B+D" size="lg" /></p>
            <CircuitDiagram expr="B+D" />
          </div>
        </div>
      </>
    ),
  },
  {
    title: 'Monte a última conta',
    body: (
      <>
        <p className={styles.big}>
          S = S<sub>1</sub> <mark>·</mark> C <mark>·</mark> S<sub>2</sub>
        </p>
        <p>
          Segundo passo: o que sobrou é uma multiplicação de três coisas. Isso é uma porta <code>E</code> com 3 entradas: <code>S1</code>, C e <code>S2</code>.
        </p>
        <CircuitDiagram expr="S1·C·S2" />
      </>
    ),
  },
  {
    title: 'Ligue tudo e teste',
    body: (
      <>
        <p>
          Terceiro passo: as saídas <code>S1</code> e <code>S2</code> entram na porta <code>E</code>. Ligue as entradas e veja o sinal correr.
        </p>
        <LiveCircuit items={[{ expr: '(A+B)·C·(B+D)' }]} initial={{ B: 1, C: 1 }} showExpression={false} />
      </>
    ),
  },
];

/** The aula 07 example S = (A+B)·C·(B+D), built from the inside out in four steps. */
export function CircuitBuilderSteps({ src = 'Aula 07, slides 8 e 9' }: Props) {
  const [cur, setCur] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (i: number, focus = false) => {
    const n = Math.min(STEPS.length - 1, Math.max(0, i));
    setCur(n);
    if (focus) tabs.current[n]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      go(cur + (e.key === 'ArrowRight' ? 1 : -1), true);
    }
  };

  return (
    <div className={styles.steps}>
      <h3 className={styles.h}>
        Passo a passo: S = <BoolExpression expr="(A+B)·C·(B+D)" />
      </h3>
      <div className={styles.nav} role="tablist" aria-label="Passos" onKeyDown={onKey}>
        {STEPS.map((s, i) => (
          <button
            key={s.title}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-t${i}`}
            aria-selected={i === cur}
            aria-controls={`${id}-p`}
            tabIndex={i === cur ? 0 : -1}
            className={i <= cur ? styles.done : ''}
            onClick={() => go(i)}
          >
            {i + 1}. {s.title}
          </button>
        ))}
      </div>
      <div className={styles.body} role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t${cur}`} key={cur}>
        {STEPS[cur]!.body}
      </div>
      <div className={styles.ctl}>
        <button type="button" className={styles.btn} disabled={cur === 0} onClick={() => go(cur - 1)}>
          Anterior
        </button>
        <button type="button" className={`${styles.btn} ${styles.primary}`} disabled={cur === STEPS.length - 1} onClick={() => go(cur + 1)}>
          Próximo
        </button>
      </div>
      <p className={styles.src}>{src}</p>
    </div>
  );
}
