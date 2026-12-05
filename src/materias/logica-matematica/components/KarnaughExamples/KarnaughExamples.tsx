import { useState } from 'react';
import { BoolExpression } from '@/materias/logica-matematica/components/BoolExpression/BoolExpression';
import type { MapSize } from '../../lib/karnaugh';
import { KarnaughTrainer, type KarnaughProblem } from '../KarnaughTrainer/KarnaughTrainer';
import styles from './KarnaughExamples.module.css';

export type KarnaughExample = KarnaughProblem & {
  aula: 9 | 10;
  /** number of the example in the aula */
  k: number;
  /** the answer written in the video (`answer` is typed here only to be compared with the engine in the tests) */
  answer: string;
};

/** The examples of aulas 09 (2 variables) and 10 (3 and 4 variables). The results shown come from the engine. */
export const KARNAUGH_EXAMPLES: KarnaughExample[] = [
  { aula: 9, k: 1, n: 2, truth: [0, 2], answer: '!B' },
  { aula: 9, k: 2, n: 2, truth: [1, 3], answer: 'B' },
  { aula: 9, k: 3, n: 2, truth: [0, 1], answer: '!A' },
  {
    aula: 9, k: 4, n: 2, truth: [0, 1, 2], answer: '!A+!B',
    note: <>Dois pares que se sobrepõem. Um grupo de 3, ou em L, está errado. Curiosidade: por De Morgan, <code>!A+!B</code> é a <code>NAND</code>, <code>!(A·B)</code>.</>,
  },
  {
    aula: 9, k: 5, n: 2, truth: [1, 2], answer: '!A·B+A·!B',
    note: <>Os dois <code>1</code> estão na diagonal: não dá para agrupar, então não simplifica. Curiosidade: é a tabela da <code>XOR</code>, <code>A ⊕ B</code>.</>,
  },
  { aula: 9, k: 6, n: 2, truth: [2, 3], expr: 'A·B+A·!B', answer: 'A', note: <>Os <code>1</code> ficam em <code>11</code> e <code>10</code>.</> },
  {
    aula: 10, k: 1, n: 3, truth: [1, 2, 3, 4, 5, 6, 7], answer: 'A+B+C',
    note: <>Todas as células com <code>1</code>, menos <code>000</code>: três quartetos que se sobrepõem.</>,
  },
  { aula: 10, k: 2, n: 3, truth: [2, 3, 6, 7, 5], answer: 'B+A·C' },
  { aula: 10, k: 3, n: 3, truth: [4, 5, 7, 6], answer: 'A', note: <>A linha inteira de <code>A</code> é um quarteto.</> },
  { aula: 10, k: 4, n: 3, truth: [1, 5, 4, 7, 6], answer: '!B·C+A' },
  { aula: 10, k: 5, n: 3, truth: [7], answer: 'A·B·C', note: <>Um <code>1</code> sozinho é um grupo de 1 e usa as 3 letras.</> },
  {
    aula: 10, k: 6, n: 4, truth: [3, 4, 5, 8, 9, 10, 11, 15], answer: 'A·C·D+A·!B+!A·B·!C+!B·C·D',
    note: <>O grupo <code>!B·C·D</code> (células <code>0011</code> e <code>1011</code>) dá a volta de cima para baixo.</>,
  },
];

const bin = (m: number, n: MapSize) => m.toString(2).padStart(n, '0');
const GROUP_TITLE = { 9: 'Aula 09 · 2 variáveis', 10: 'Aula 10 · 3 e 4 variáveis' } as const;

type Props = { aulas?: (9 | 10)[] };

/** The example list: each opens a workbench (map, then expression, then the answer of the video). */
export function KarnaughExamples({ aulas = [9, 10] }: Props) {
  const [open, setOpen] = useState<string | null>(null);
  const [status, setStatus] = useState<Record<string, 'ok' | 'seen'>>({});
  const mark = (id: string, v: 'ok' | 'seen') => setStatus((s) => (s[id] === 'ok' ? s : { ...s, [id]: v }));

  return (
    <div className={styles.root}>
      {aulas.map((aula) => (
        <section key={aula} className={styles.group}>
          <h4>{GROUP_TITLE[aula]}</h4>
          <ul className={styles.list}>
            {KARNAUGH_EXAMPLES.filter((e) => e.aula === aula).map((e) => {
              const id = `${e.aula}-${e.k}`;
              const isOpen = open === id;
              const st = status[id];
              return (
                <li key={id} className={styles.item}>
                  <button type="button" className={styles.head} aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : id)}>
                    <span className={styles.title}>
                      Exemplo {e.k}
                      {aula === 10 && e.n === 4 && ' · 4 variáveis'}
                      {st && <span className={`${styles.pill} ${st === 'seen' ? styles.pillSeen : ''}`}>{st === 'ok' ? 'Resolvido ✓' : 'Resposta vista'}</span>}
                    </span>
                    <span className={styles.what}>
                      {e.expr ? (
                        <>
                          Expressão do enunciado: S = <BoolExpression expr={e.expr} />
                        </>
                      ) : (
                        <>
                          <code>1</code> nas células: {[...e.truth].sort((a, b) => a - b).map((m) => <code key={m}>{bin(m, e.n)}</code>)}
                        </>
                      )}
                    </span>
                    <span className={styles.go}>{isOpen ? 'Fechar' : 'Resolver →'}</span>
                  </button>
                  {isOpen && (
                    <div className={styles.body}>
                      <KarnaughTrainer fixed={e} onSolved={() => mark(id, 'ok')} onReveal={() => mark(id, 'seen')} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
