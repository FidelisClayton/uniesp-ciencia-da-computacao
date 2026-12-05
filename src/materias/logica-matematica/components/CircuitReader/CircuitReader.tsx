import { useId, useMemo, useState } from 'react';
import { circuitFromExpression, evaluateBool, findBoolDifference, parseBool, safeParseBool } from '../../lib/booleana';
import { BoolExpression } from '../BoolExpression/BoolExpression';
import { CircuitDiagram } from '../CircuitDiagram/CircuitDiagram';
import { OptionPicker } from '../OptionPicker/OptionPicker';
import styles from './CircuitReader.module.css';

export type ReaderCircuit = {
  /** The circuit's expression (the answer). Never shown until the student asks. */
  expr: string;
  /** Name in the picker ("Exercício 04"). */
  label: string;
  /** Citation, e.g. "Aula 08, slide 14". */
  src?: string;
};

type Feedback = { ok: boolean; text: string } | null;

type Props = { circuits: ReaderCircuit[] };

/** Circuit → expression: the student writes S, the checker accepts any equivalent expression. */
export function CircuitReader({ circuits }: Props) {
  const [cur, setCur] = useState(0);
  const [text, setText] = useState('');
  const [fb, setFb] = useState<Feedback>(null);
  const [answer, setAnswer] = useState(false);
  const inputId = useId();
  const item = circuits[cur]!;
  const target = useMemo(() => parseBool(item.expr), [item.expr]);
  const gates = useMemo(() => circuitFromExpression(target).gates, [target]);
  const typed = text.trim() ? safeParseBool(text) : null;

  const pick = (i: number) => {
    setCur(i);
    setText('');
    setFb(null);
    setAnswer(false);
  };
  const check = () => {
    const u = safeParseBool(text);
    if (!u.node) return setFb({ ok: false, text: u.error });
    const d = findBoolDifference(u.node, target);
    if (!d) return setFb({ ok: true, text: 'Equivalente. Sua expressão dá a mesma tabela-verdade do circuito.' });
    const row = Object.keys(d).sort().map((v) => `${v}=${d[v]}`).join(', ');
    setFb({ ok: false, text: `Ainda não. Com ${row}, sua expressão dá ${evaluateBool(u.node, d)} e o circuito dá ${evaluateBool(target, d)}. Confira as barras e a porta da saída.` });
  };

  return (
    <div className={styles.reader}>
      {circuits.length > 1 && <OptionPicker options={circuits.map((c) => c.label)} value={cur} onChange={pick} label="Escolha o circuito" />}
      <CircuitDiagram expr={target} />
      {item.src && <p className={styles.src}>{item.src}</p>}
      <label htmlFor={inputId} className={styles.help}>
        Use <code>+</code> para OU, <code>·</code> ou <code>*</code> para E, <code>^</code> para XOR, e <code>!</code> antes do grupo para a barra. Exemplo: <code>!(A+B)</code> é a barra sobre <code>A+B</code>.
      </label>
      <input
        id={inputId}
        className={styles.input}
        value={text}
        autoComplete="off"
        spellCheck={false}
        placeholder="Ex.: !(A+B)+C"
        onChange={(e) => {
          setText(e.target.value);
          setFb(null);
        }}
        onKeyDown={(e) => e.key === 'Enter' && check()}
      />
      <p className={styles.prev}>
        {typed?.node && (
          <>
            Você escreveu: S = <BoolExpression expr={typed.node} />
          </>
        )}
        {typed?.error && <span className={styles.err}>{typed.error}</span>}
      </p>
      <div className={styles.row}>
        <button type="button" className={`${styles.btn} ${styles.primary}`} onClick={check}>
          Conferir
        </button>
        <button type="button" className={styles.btn} onClick={() => setAnswer(true)}>
          Mostrar a resposta
        </button>
      </div>
      <div aria-live="polite">{fb && <p className={`${styles.fb} ${fb.ok ? styles.good : styles.bad}`}>{fb.text}</p>}</div>
      {answer && (
        <dl className={styles.names}>
          {gates.map((g) => (
            <div key={g.name}>
              <dt>
                {g.name} ({g.gate})
              </dt>
              <dd>
                <BoolExpression expr={g.node} size="lg" />
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
