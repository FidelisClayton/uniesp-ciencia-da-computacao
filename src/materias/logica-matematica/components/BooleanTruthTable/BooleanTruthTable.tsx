import { useId, useMemo, useState, type KeyboardEvent } from 'react';
import { boolTruthTable, circuitFromExpression, safeParseBool, type Bit, type BoolEnv, type BoolNode, type GateKind } from '../../lib/booleana';
import { BoolExpression } from '../BoolExpression/BoolExpression';
import styles from './BooleanTruthTable.module.css';

type Props = {
  expr: string | BoolNode;
  /** One column per gate (S1, S2… then S). False shows only S. */
  intermediate?: boolean;
  /** Row to highlight. */
  current?: BoolEnv;
  /** Makes the rows clickable (and focusable); receives the row's input values. */
  onSelectRow?: (env: Record<string, Bit>) => void;
  /**
   * view: read the table. practice: the gate columns are blank cells the student fills, then checks.
   * steps: gate columns appear one at a time, with the rule of each gate.
   */
  mode?: 'view' | 'practice' | 'steps';
  /** Name of the output in the steps caption (the slides call it F in aula 08, slide 30). */
  outputName?: string;
};

const RULE: Record<GateKind, string> = {
  NOT: 'a porta NÃO inverte a entrada',
  AND: 'a porta E dá 1 só quando todas as entradas são 1',
  OR: 'a porta OU dá 1 quando alguma entrada é 1',
  XOR: 'a porta XOR dá 1 quando as entradas são diferentes',
  NAND: 'a NAND dá 0 só quando todas são 1',
  NOR: 'a NOR dá 1 só quando todas são 0',
  XNOR: 'a XNOR dá 1 quando as entradas são iguais',
};

export function BooleanTruthTable({ expr, intermediate = true, current, onSelectRow, mode = 'view', outputName = 'S' }: Props) {
  const parsed = typeof expr === 'string' ? safeParseBool(expr) : { node: expr };
  const node = parsed.node;
  const table = useMemo(() => (node ? boolTruthTable(node, { intermediate: intermediate || mode !== 'view' }) : null), [node, intermediate, mode]);
  const kinds = useMemo(() => new Map(node ? circuitFromExpression(node).gates.map((g) => [g.name, g.gate]) : []), [node]);
  const [cells, setCells] = useState<Record<string, Bit>>({});
  const [verdict, setVerdict] = useState<Record<string, boolean>>({});
  const [report, setReport] = useState<{ ok: number; empty: number; total: number } | null>(null);
  const [shown, setShown] = useState(0);
  const capId = useId();
  if (!node || !table) return <p className={styles.error}>{parsed.error}</p>;

  const practice = mode === 'practice';
  const steps = mode === 'steps';
  const columns = steps ? table.columns.slice(0, shown) : table.columns;
  const key = (r: number, k: number) => `${r}:${k}`;
  const isCurrent = (inputs: Bit[]) => !!current && table.variables.every((v, i) => (current[v] ? 1 : 0) === inputs[i]);

  const toggle = (r: number, k: number) => {
    setCells((c) => ({ ...c, [key(r, k)]: c[key(r, k)] === 0 ? 1 : 0 }));
    setVerdict((v) => {
      const { [key(r, k)]: _drop, ...rest } = v;
      return rest;
    });
    setReport(null);
  };
  const check = () => {
    const next: Record<string, boolean> = {};
    let ok = 0;
    let empty = 0;
    table.rows.forEach((row, r) =>
      row.values.forEach((want, k) => {
        const got = cells[key(r, k)];
        if (got === undefined) empty++;
        else {
          next[key(r, k)] = got === want;
          if (got === want) ok++;
        }
      }),
    );
    setVerdict(next);
    setReport({ ok, empty, total: table.rows.length * table.columns.length });
  };
  const clear = () => {
    setCells({});
    setVerdict({});
    setReport(null);
  };
  const rowKey = (e: KeyboardEvent, env: Record<string, Bit>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectRow?.(env);
    }
  };

  const last = steps && shown > 0 ? table.columns[shown - 1]! : null;
  const lastKind = last ? kinds.get(last.name) : undefined;

  return (
    <div className={styles.wrap}>
      <div className={styles.scroll} tabIndex={0} role="group" aria-label="Tabela-verdade">
        <table className={styles.tt}>
          <thead>
            <tr>
              {table.variables.map((v) => (
                <th key={v} scope="col">{v}</th>
              ))}
              {columns.map((c, k) => {
                const isOut = k === table.columns.length - 1;
                return (
                  <th key={c.name} scope="col" className={isOut ? styles.s : styles.m}>
                    {c.name}
                    {!isOut && (
                      <small>
                        <BoolExpression expr={c.node} />
                      </small>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => {
              const env = Object.fromEntries(table.variables.map((v, i) => [v, row.inputs[i]!])) as Record<string, Bit>;
              const on = isCurrent(row.inputs);
              return (
                <tr
                  key={r}
                  className={`${on ? styles.cur : ''}${onSelectRow ? ` ${styles.pick}` : ''}`}
                  aria-current={on ? 'true' : undefined}
                  tabIndex={onSelectRow ? 0 : undefined}
                  onClick={onSelectRow ? () => onSelectRow(env) : undefined}
                  onKeyDown={onSelectRow ? (e) => rowKey(e, env) : undefined}
                >
                  {row.inputs.map((b, i) => (
                    <td key={i}>{b}</td>
                  ))}
                  {columns.map((c, k) => {
                    const isOut = k === table.columns.length - 1;
                    const cls = isOut ? styles.s : styles.m;
                    if (!practice) return <td key={c.name} className={`${cls}${row.values[k] ? ` ${styles.one}` : ''}`}>{row.values[k]}</td>;
                    const v = cells[key(r, k)];
                    const state = verdict[key(r, k)];
                    return (
                      <td key={c.name} className={cls}>
                        <button
                          type="button"
                          className={`${styles.cell}${state === true ? ` ${styles.good}` : state === false ? ` ${styles.bad}` : ''}`}
                          aria-label={`Linha ${r + 1}, ${c.name}: ${v === undefined ? 'vazio' : v}${state === undefined ? '' : state ? ', certo' : ', errado'}`}
                          onClick={() => toggle(r, k)}
                        >
                          {v}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {practice && (
        <>
          <div className={styles.row}>
            <button type="button" className={`${styles.btn} ${styles.primary}`} onClick={check}>Conferir</button>
            <button type="button" className={styles.btn} onClick={clear}>Limpar</button>
          </div>
          <div aria-live="polite">
            {report && (
              <p className={`${styles.fb} ${report.ok === report.total ? styles.fbGood : styles.fbBad}`}>
                {report.ok === report.total ? (
                  <><b>Tabela completa e certa.</b> Todas as células batem.</>
                ) : (
                  <>
                    <b>{report.ok} de {report.total} certas.</b> {report.empty ? `${report.empty} vazias. ` : ''}As vermelhas estão erradas. Refaça a conta da coluna, linha por linha.
                  </>
                )}
              </p>
            )}
          </div>
        </>
      )}

      {steps && (
        <>
          <p id={capId} className={styles.cap} aria-live="polite">
            {last ? (
              <>
                <b>
                  {shown === table.columns.length ? outputName : last.name} = <BoolExpression expr={last.node} />
                </b>
                {lastKind ? `: ${RULE[lastKind]}.` : '.'}
                {shown === table.columns.length ? ' A tabela está completa.' : ''}
              </>
            ) : (
              `Comece pelas entradas: ${table.variables.length} letras, então 2^${table.variables.length} = ${table.rows.length} linhas. Depois use "Próxima coluna".`
            )}
          </p>
          <div className={styles.row}>
            <button type="button" className={`${styles.btn} ${styles.primary}`} disabled={shown === table.columns.length} onClick={() => setShown(shown + 1)}>Próxima coluna</button>
            <button type="button" className={styles.btn} onClick={() => setShown(table.columns.length)}>Mostrar tudo</button>
            <button type="button" className={styles.btn} onClick={() => setShown(0)}>Recomeçar</button>
          </div>
        </>
      )}
    </div>
  );
}
