import { useId, useState } from 'react';
import { VF } from '@/components/VF/VF';
import { evaluate, format, truthTable, tryParse, type Env, type Expr } from '../../lib/proposicional';
import styles from './TruthTable.module.css';

type Props = {
  expressao: string | Expr;
  /** table caption, read by screen readers; also the region's label */
  legenda?: string;
  /** 0-based row(s) to highlight */
  destacarLinha?: number | number[];
  /** color the last column green (V) and red (F) */
  destacarResultado?: boolean;
  /** custom row order (a slide that does not follow the class order) */
  linhas?: Env[];
  /** values shown in the last column instead of the computed ones (what a slide printed) */
  resultado?: boolean[];
  /** show only the variables and the last column */
  soResultado?: boolean;
  /** practice mode: the computed columns stay hidden until the student asks for the answer */
  praticar?: boolean;
  /** columns already filled, counting the variables first (walkthrough); all by default */
  preenchidas?: number[];
  /** columns to tint */
  colunasDestaque?: number[];
  /** columns that were just filled (they animate in) */
  novas?: number[];
  /** add a column with the row number */
  numerar?: boolean;
  /** headers only */
  semLinhas?: boolean;
  /** cells left blank, as `[row, column]` (0-based; columns count the variables first), like a slide's partly filled table */
  ocultas?: [number, number][];
};

export function TruthTable({
  expressao, legenda, destacarLinha, destacarResultado = true, linhas, resultado, soResultado, praticar,
  preenchidas, colunasDestaque, novas, numerar, semLinhas, ocultas,
}: Props) {
  const [aberta, setAberta] = useState(false);
  const id = useId();
  const expr = typeof expressao === 'string' ? tryParse(expressao) : expressao;
  if (!expr) return <p role="alert" className={styles.erro}>Expressão inválida.</p>;

  const t = truthTable(expr);
  const nv = t.vars.length;
  const total = nv + t.subs.length;
  const envs = linhas ?? t.rows.map((r) => r.env);
  const vals = linhas ? envs.map((env) => t.subs.map((x) => evaluate(x, env))) : t.rows.map((r) => r.vals);
  const hl = new Set(destacarLinha === undefined ? [] : [destacarLinha].flat());
  const tint = new Set(colunasDestaque);
  const fresh = new Set(novas);
  const blank = new Set(ocultas?.map(([i, j]) => `${i},${j}`));
  const cheia = (j: number) =>
    preenchidas ? preenchidas.includes(j)
    : j < nv || (praticar ? aberta : !soResultado || j === total - 1);
  const nome = legenda ?? `Tabela-verdade de ${format(expr)}`;

  return (
    <div className={styles.raiz}>
      <div id={id} className={styles.rolagem} role="region" tabIndex={0} aria-label={nome}>
        <table className={styles.tt}>
          <caption className={styles.sr}>{nome}</caption>
          <thead>
            <tr>
              {numerar && <th scope="col" className={styles.rn}><span className={styles.sr}>Linha</span></th>}
              {Array.from({ length: total }, (_, j) => (
                <th
                  key={j}
                  scope="col"
                  className={[j < nv ? styles.vr : '', j === nv ? styles.vsep : '', j === total - 1 ? styles.res : '', tint.has(j) ? styles.hc : ''].join(' ')}
                >
                  <code>{j < nv ? t.vars[j] : t.strs[j - nv]}</code>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {!semLinhas &&
              envs.map((env, i) => (
                <tr key={i} className={hl.has(i) ? styles.cur : undefined} data-destaque={hl.has(i) || undefined}>
                  {numerar && <th scope="row" className={styles.rn}>{i + 1}</th>}
                  {Array.from({ length: total }, (_, j) => {
                    const last = j === total - 1;
                    const on = cheia(j) && !blank.has(`${i},${j}`);
                    const v = j < nv ? env[t.vars[j]] : last && resultado ? resultado[i] : vals[i][j - nv];
                    const cls = [
                      j === nv ? styles.vsep : '',
                      last ? styles.res : '',
                      last && on && destacarResultado ? (v ? styles.t : styles.f) : '',
                      tint.has(j) ? styles.hc : '',
                      fresh.has(j) ? styles.novo : '',
                    ].join(' ');
                    return <td key={j} className={cls}><VF value={on ? v : null} /></td>;
                  })}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {praticar && (
        <button type="button" className={styles.btn} aria-expanded={aberta} aria-controls={id} onClick={() => setAberta(!aberta)}>
          {aberta ? 'Esconder resposta' : 'Ver resposta'}
        </button>
      )}
    </div>
  );
}
