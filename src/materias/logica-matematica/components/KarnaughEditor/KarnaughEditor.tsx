import { useState } from 'react';
import { gradeKarnaughExpression, solveKarnaugh, type MapSize } from '../../lib/karnaugh';
import { KarnaughMap } from '../KarnaughMap/KarnaughMap';
import { KarnaughResult, KarnaughTerms, VariablePicker } from '../KarnaughMap/KarnaughParts';
import styles from './KarnaughEditor.module.css';

/** Starting maps of the page, one per size. */
export const KARNAUGH_PRESETS: Record<MapSize, number[]> = {
  2: [1, 2, 3],
  3: [0, 1, 4, 5, 7],
  4: [0, 2, 8, 10, 5, 7, 13, 15],
};

type Props = { initialN?: MapSize; initialOnes?: Iterable<number> };

/** Click cells to toggle 0 and 1; the groups and the minimal expression follow. */
export function KarnaughEditor({ initialN = 3, initialOnes }: Props) {
  const [n, setN] = useState<MapSize>(initialN);
  const [ones, setOnes] = useState(() => new Set(initialOnes ?? KARNAUGH_PRESETS[initialN]));
  const solution = solveKarnaugh(n, ones);
  const matches = gradeKarnaughExpression(n, ones, solution.expression).status === 'minimal';
  const toggle = (m: number) =>
    setOnes((s) => {
      const next = new Set(s);
      if (!next.delete(m)) next.add(m);
      return next;
    });
  const pick = (k: MapSize) => {
    setN(k);
    setOnes(new Set(KARNAUGH_PRESETS[k]));
  };
  const { terms, literals } = solution;

  return (
    <div className={styles.root}>
      <div className={styles.head}>
        <b>Monte o mapa: toque numa célula para trocar 0 e 1</b>
        <VariablePicker n={n} onChange={pick} />
      </div>
      <div className={styles.body}>
        <div className={styles.left}>
          <KarnaughMap n={n} ones={ones} groups onToggle={toggle} />
          <p className={styles.small}>O número pequeno em cada célula é o mintermo: a linha da tabela-verdade daquela célula (a primeira é 0).</p>
          <div className={styles.row}>
            <button type="button" className={styles.btn} onClick={() => setOnes(new Set())}>
              Limpar
            </button>
            <button type="button" className={styles.btn} onClick={() => setOnes(new Set(KARNAUGH_PRESETS[n]))}>
              Mapa de exemplo
            </button>
          </div>
        </div>
        <div className={styles.right}>
          <KarnaughResult expression={solution.expression} />
          <div className={styles.row}>
            <span className={styles.pill}>{matches ? 'Confere com todas as células' : 'Não confere'}</span>
            <span className={styles.small}>
              {terms.length} {terms.length === 1 ? 'grupo' : 'grupos'}, {literals} {literals === 1 ? 'letra' : 'letras'}
            </span>
          </div>
          <KarnaughTerms n={n} ones={ones} />
        </div>
      </div>
    </div>
  );
}
