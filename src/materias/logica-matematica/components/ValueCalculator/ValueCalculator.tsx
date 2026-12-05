import { useState } from 'react';
import { VF } from '@/components/VF/VF';
import { analyze, evaluationSteps, format, variables, type Env } from '../../lib/proposicional';
import { ExemplosChips, ExpressionInput, type Exemplo } from '../ExpressionInput/ExpressionInput';
import { ValueSwitch } from '../ValueSwitch/ValueSwitch';
import styles from './ValueCalculator.module.css';

export type ExemploValor = Exemplo & {
  /** value of each proposition, by upper-case letter; letters left out are V */
  valores?: Record<string, boolean>;
};
type Grupo = { titulo?: string; fonte: string; itens: ExemploValor[] };

/** Expressions with given values from Aula 02, Aula 03 and the review. */
export const EXEMPLOS_VALOR: Grupo[] = [
  { fonte: 'Aula 03, tabela-verdade, exercício 1 (P e Q verdadeiras, R falsa).', itens: [['A', 'P ∧ ¬Q'], ['B', '¬P ∨ Q'], ['C', 'Q → R'], ['D', '¬P → ¬Q'], ['E', '¬(Q → ¬R)'], ['F', '¬(P ↔ Q)']].map(([rotulo, expressao]) => ({ rotulo, expressao, valores: { P: true, Q: true, R: false } })) },
  { fonte: 'Aula 03, tabela-verdade, itens 2 a 6.', itens: [
    { rotulo: '2', expressao: '(¬P) ∨ (¬Q)', valores: { P: true, Q: true } },
    { rotulo: '3', expressao: 'R → (¬T)', valores: { T: true, R: false } },
    { rotulo: '4', expressao: '(P ∧ R) → (¬Q)', valores: { P: true, Q: true, R: false } },
    { rotulo: '6', expressao: '¬P ∧ Q', valores: { P: false, Q: true } },
  ] },
  { fonte: 'Aula 02, slide 29 (P1): carência verdadeira, trabalho prejudicado falso.', itens: [{ rotulo: 'P1', expressao: 'P → Q', valores: { P: true, Q: false } }] },
  { fonte: 'Revisão, questões 06 e 07.', itens: [
    { rotulo: '06', expressao: '(P ∨ Q) → ¬S', valores: { P: true, Q: true, S: true } },
    { rotulo: '07', expressao: '(p ∧ q) → r', valores: { P: true, Q: true, R: false } },
  ] },
];

type Props = {
  expressaoInicial?: string;
  /** starting value of each proposition, by upper-case letter; letters left out are V */
  valoresIniciais?: Record<string, boolean>;
  exemplos?: Grupo[];
  titulo?: string;
};

export function ValueCalculator({ expressaoInicial = '(P ∨ Q) → ¬S', valoresIniciais = {}, exemplos = EXEMPLOS_VALOR, titulo }: Props) {
  const [texto, setTexto] = useState(expressaoInicial);
  const [valores, setValores] = useState<Record<string, boolean>>(valoresIniciais);
  const [fonte, setFonte] = useState('');
  const { expr, erro } = analyze(texto);
  const letras = expr ? [...new Set(variables(expr).map((v) => v.toUpperCase()))] : [];
  const valor = (k: string) => valores[k] ?? true;
  const env: Env = expr ? Object.fromEntries(variables(expr).map((v) => [v, valor(v.toUpperCase())])) : {};
  const passos = expr ? evaluationSteps(expr, env) : [];
  const escolher = (e: ExemploValor, g: Grupo) => {
    setTexto(e.expressao);
    setValores(e.valores ?? {});
    setFonte(g.fonte);
  };

  return (
    <div className={styles.card}>
      {titulo && <h3 className={styles.titulo}>{titulo}</h3>}
      {letras.length > 0 && (
        <div className={styles.chaves} role="group" aria-label="Valor de cada proposição">
          {letras.map((k) => (
            <ValueSwitch key={k} nome={k} value={valor(k)} onChange={(v) => setValores({ ...valores, [k]: v })} />
          ))}
        </div>
      )}
      {letras.length > 0 && <p className={styles.small}>Letra minúscula usa a mesma chave da maiúscula: <code>p</code> segue <code>P</code>.</p>}
      <ExpressionInput value={texto} onChange={(_, t) => { setTexto(t); setFonte(''); }} variaveis={['P', 'Q', 'R', 'S', 'T']} />
      <div aria-live="polite">
        {!texto.trim() && <p className={styles.small}>Escreva uma expressão.</p>}
        {expr && (
          <ol className={styles.passos}>
            <li><span className={styles.rotulo}>Expressão</span><code>{format(expr)}</code></li>
            {passos.map((p, i) =>
              i === passos.length - 1 ? (
                <li key={i} className={styles.fim}><span className={styles.rotulo}>Resultado</span><VF value={p === 'V'} large /></li>
              ) : (
                <li key={i}><span className={styles.rotulo}>{i === 0 ? 'Troco as letras' : 'Resolvo por dentro'}</span><code>{p}</code></li>
              ),
            )}
          </ol>
        )}
        {!expr && erro && <p className={styles.erro}>{erro}</p>}
      </div>
      <h4 className={styles.sub}>Expressões dos slides</h4>
      <ExemplosChips
        grupos={exemplos.map((g) => ({ titulo: undefined, itens: g.itens.map((i) => ({ ...i, _g: g })) }))}
        atual={texto}
        onEscolher={(e) => escolher(e, e._g)}
      />
      {fonte && <p className={styles.small}>{fonte}</p>}
    </div>
  );
}
