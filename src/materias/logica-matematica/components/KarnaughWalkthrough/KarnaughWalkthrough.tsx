import { useEffect, useState, type KeyboardEvent, type ReactNode } from 'react';
import { BoolExpression } from '@/materias/logica-matematica/components/BoolExpression/BoolExpression';
import { karnaughSteps, solveKarnaugh, type KarnaughStep, type MapSize } from '../../lib/karnaugh';
import { KarnaughMap } from '../KarnaughMap/KarnaughMap';
import { KarnaughTable } from '../KarnaughMap/KarnaughParts';
import styles from './KarnaughWalkthrough.module.css';

type Props = {
  n: MapSize;
  /** cells (0-based) where S is 1 */
  ones: Iterable<number>;
};

const bin = (value: number, width: number) => value.toString(2).padStart(width, '0');
const code = (text: string) => <code>{text}</code>;

function explain(n: MapSize, step: KarnaughStep, first: boolean): ReactNode {
  switch (step.kind) {
    case 'fill':
      return (
        <p>
          {first && 'Copie cada saída S da tabela para a sua célula, uma por uma. '}
          Linha {code(bin(step.minterm, n))}: S vale {step.value}. Ele vai para a linha {code(step.rowBits)}, coluna{' '}
          {code(step.colBits)} do mapa.
        </p>
      );
    case 'group':
      return (
        <p>
          Grupo {step.group + 1}: junte os {code('1')} vizinhos num retângulo de {step.size}{' '}
          {step.size === 1 ? 'célula' : 'células'}
          {step.wrapsAround ? ', que dá a volta de uma borda à outra' : ''}. Células: {step.cells.map((m) => code(bin(m, n))).reduce<ReactNode[]>((a, c, i) => (i ? [...a, ' ', c] : [c]), [])}.
        </p>
      );
    case 'read': {
      const r = step.reading;
      return (
        <p>
          Grupo {step.group + 1}, letra <b>{r.variable}</b>:{' '}
          {r.changes ? (
            <>vale {code('0')} e {code('1')} dentro do grupo, então muda e <b>sai</b>.</>
          ) : (
            <>vale só {code(String(r.value))}, então fica {code(String(r.value))} e entra {r.value ? 'normal' : 'barrada'}: <BoolExpression expr={r.literal!} />.</>
          )}
        </p>
      );
    }
    case 'term':
      return (
        <p>
          Termo do grupo {step.group + 1}: <BoolExpression expr={step.term} />.
        </p>
      );
    case 'result':
      return step.expression === '0' ? (
        <p>Nenhum {code('1')} no mapa: <code>S = 0</code>.</p>
      ) : (
        <p>
          Somando os termos, em qualquer ordem: S = <BoolExpression expr={step.expression} />.
        </p>
      );
  }
}

/** Click-through from the truth table to the simplified expression; the steps come from `karnaughSteps`. */
export function KarnaughWalkthrough({ n, ones }: Props) {
  const set = new Set(ones);
  const steps = karnaughSteps(n, set);
  const solution = solveKarnaugh(n, set);
  const [i, setI] = useState(0);
  const [wide, setWide] = useState(false);
  const [tableOpen, setTableOpen] = useState(n < 4);
  const at = Math.min(i, steps.length - 1);
  const step = steps[at]!;

  useEffect(() => {
    if (!window.matchMedia) return;
    const q = window.matchMedia('(min-width: 700px)');
    setWide(q.matches);
    const on = () => setWide(q.matches);
    q.addEventListener('change', on);
    return () => q.removeEventListener('change', on);
  }, []);

  const filled = steps.slice(0, at + 1).filter((s) => s.kind === 'fill').map((s) => s.minterm);
  const notYet = new Set(Array.from({ length: 1 << n }, (_, m) => m).filter((m) => !filled.includes(m)));
  const shownGroups = steps.slice(0, at + 1).filter((s) => s.kind === 'group').length;
  const currentCells = new Set(
    step.kind === 'fill' ? [step.minterm] : step.kind === 'group' || step.kind === 'read' || step.kind === 'term' ? solution.groups[step.group]!.cells : [],
  );
  const go = (d: number) => setI(Math.min(steps.length - 1, Math.max(0, at + d)));
  const key = (e: KeyboardEvent) => {
    if (e.target instanceof HTMLElement && e.target.closest('button, summary')) return;
    if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'ArrowLeft') go(-1);
    else return;
    e.preventDefault();
  };

  return (
    <div className={styles.root} tabIndex={0} role="group" aria-label="Passo a passo do mapa de Karnaugh" onKeyDown={key}>
      <div className={styles.stage}>
        <details className={styles.table} open={wide || tableOpen} onToggle={(e) => !wide && setTableOpen(e.currentTarget.open)}>
          <summary>Tabela-verdade</summary>
          <KarnaughTable n={n} ones={set} highlight={step.kind === 'fill' ? step.minterm : undefined} />
        </details>
        <KarnaughMap
          n={n}
          ones={set}
          empty={notYet}
          highlight={currentCells}
          groups={solution.groups.slice(0, shownGroups)}
        />
      </div>
      <div className={styles.text} aria-live="polite" aria-atomic="true">
        {explain(n, step, at === 0)}
      </div>
      <div className={styles.bar} aria-hidden="true">
        {steps.map((_, k) => (
          <i key={k} className={k <= at ? styles.done : ''} />
        ))}
      </div>
      <div className={styles.foot}>
        <span className={styles.count}>
          Passo {at + 1} de {steps.length}
        </span>
        <div className={styles.btns}>
          <button type="button" className={styles.btn} onClick={() => go(-1)} disabled={at === 0}>
            Anterior
          </button>
          <button type="button" className={`${styles.btn} ${styles.primary}`} onClick={() => go(1)} disabled={at === steps.length - 1}>
            Próximo
          </button>
        </div>
      </div>
    </div>
  );
}
