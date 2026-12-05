import { VF } from '@/components/VF/VF';
import { format, parse, rows, variables, evaluate, type Expr } from '../../lib/proposicional';
import styles from '../TruthTable/TruthTable.module.css';

type Props = {
  /** two or more expressions; the table has one result column for each */
  expressoes: (string | Expr)[];
  legenda?: string;
  /** add an "=" / "≠" column and highlight the rows where the results differ from the first expression */
  comparar?: boolean;
};

/** Variables on the left, the result column of each expression on the right. */
export function ComparisonTable({ expressoes, legenda, comparar = false }: Props) {
  const asts = expressoes.map((e) => (typeof e === 'string' ? parse(e) : e));
  const vars = [...new Set(asts.flatMap((a) => variables(a)))].sort();
  const linhas = rows(vars).map((env) => ({ env, vals: asts.map((a) => evaluate(a, env)) }));
  const textos = asts.map(format);
  const nome = legenda ?? `Comparação de ${textos.join(' com ')}`;
  const difere = (vals: boolean[]) => comparar && vals.some((v) => v !== vals[0]);

  return (
    <div className={styles.rolagem} role="region" tabIndex={0} aria-label={nome}>
      <table className={styles.tt}>
        <caption className={styles.sr}>{nome}</caption>
        <thead>
          <tr>
            {vars.map((v) => <th key={v} scope="col" className={styles.vr}><code>{v}</code></th>)}
            {textos.map((s, j) => <th key={j} scope="col" className={`${styles.res} ${j === 0 ? styles.vsep : ''}`}><code>{s}</code></th>)}
            {comparar && <th scope="col"><span className={styles.sr}>Iguais?</span><code>=</code></th>}
          </tr>
        </thead>
        <tbody>
          {linhas.map((l, i) => (
            <tr key={i} className={difere(l.vals) ? styles.cur : undefined} data-destaque={difere(l.vals) || undefined}>
              {vars.map((v) => <td key={v}><VF value={l.env[v]} /></td>)}
              {l.vals.map((x, j) => <td key={j} className={`${styles.res} ${x ? styles.t : styles.f} ${j === 0 ? styles.vsep : ''}`}><VF value={x} /></td>)}
              {comparar && <td>{difere(l.vals) ? '≠' : '='}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
