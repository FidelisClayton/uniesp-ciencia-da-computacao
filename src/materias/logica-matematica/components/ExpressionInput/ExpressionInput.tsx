import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { analyze, format, tryParse, type Expr } from '../../lib/proposicional';
import styles from './ExpressionInput.module.css';

export type Exemplo = { rotulo?: string; expressao: string };
export type GrupoExemplos = { titulo?: string; itens: Exemplo[] };

type Props = {
  /** controlled text; leave out to let the field keep its own */
  value?: string;
  defaultValue?: string;
  /** called on every edit with the parsed expression (null while empty or invalid) and the text */
  onChange?: (expr: Expr | null, texto: string) => void;
  label?: string;
  /** letters on the keypad (V and F are always there) */
  variaveis?: string[];
  /** more different propositions than this is reported as an error */
  maxVariaveis?: number;
  /** show the keypad */
  teclado?: boolean;
  placeholder?: string;
  onFocus?: () => void;
};

const OPERADORES: [string, string][] = [
  ['¬', 'não'], ['∧', 'e'], ['∨', 'ou'], ['⊻', 'ou exclusivo'],
  ['→', 'se, então'], ['↔', 'se e somente se'], ['(', 'abre parênteses'], [')', 'fecha parênteses'],
];

const canonica = (s: string) => {
  const e = tryParse(s);
  return e ? format(e) : s;
};

export function ExpressionInput({
  value, defaultValue = '', onChange, label = 'Expressão', variaveis = ['p', 'q', 'r', 's'], maxVariaveis = 5,
  teclado = true, placeholder = 'p ∧ ¬q', onFocus,
}: Props) {
  const [interno, setInterno] = useState(defaultValue);
  const texto = value ?? interno;
  const ref = useRef<HTMLInputElement>(null);
  const cursor = useRef<number | null>(null);
  const id = useId();
  const [toque, setToque] = useState(false);
  const [telaPropria, setTelaPropria] = useState(true);
  const { erro } = analyze(texto, maxVariaveis);

  useEffect(() => setToque(typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches), []);
  useLayoutEffect(() => {
    if (cursor.current !== null) ref.current?.setSelectionRange(cursor.current, cursor.current);
    cursor.current = null;
  });

  const mudar = (novo: string) => {
    setInterno(novo);
    onChange?.(analyze(novo, maxVariaveis).expr, novo);
  };
  const tecla = (t: string) => {
    const el = ref.current!;
    el.focus({ preventScroll: true });
    let a = el.selectionStart ?? texto.length;
    const z = el.selectionEnd ?? a;
    if (t === 'limpar') { cursor.current = 0; return mudar(''); }
    if (t === 'apagar') {
      if (a === z && a > 0) a--;
      cursor.current = a;
      return mudar(texto.slice(0, a) + texto.slice(z));
    }
    cursor.current = a + t.length;
    mudar(texto.slice(0, a) + t + texto.slice(z));
  };
  const K = (t: string, cls: string, nome?: string, exibe = t) => (
    <button key={t} type="button" className={`${styles.k} ${cls}`} aria-label={nome} onClick={() => tecla(t)}>
      {exibe}
    </button>
  );

  return (
    <div className={styles.raiz}>
      <label htmlFor={`${id}-in`} className={styles.rotulo}>{label}</label>
      <input
        id={`${id}-in`}
        ref={ref}
        className={styles.campo}
        type="text"
        value={texto}
        placeholder={placeholder}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        inputMode={toque && telaPropria && teclado ? 'none' : undefined}
        aria-invalid={erro ? true : undefined}
        aria-describedby={`${id}-err`}
        onFocus={onFocus}
        onChange={(e) => mudar(e.target.value)}
      />
      <div id={`${id}-err`} className={styles.erro} aria-live="polite">{erro}</div>
      {teclado && (
        <div className={styles.teclado} role="group" aria-label="Teclado de expressão" onMouseDown={(e) => e.preventDefault()}>
          <div className={`${styles.grupo} ${styles.letras}`}>{['V', 'F', ...variaveis].map((v) => K(v, styles.v))}</div>
          <div className={`${styles.grupo} ${styles.operadores}`}>{OPERADORES.map(([o, nome]) => K(o, styles.o, nome))}</div>
          <div className={styles.grupo}>
            {K('apagar', styles.u, 'apagar', '⌫')}
            {K('limpar', styles.u)}
          </div>
          {toque && (
            <button type="button" className={styles.alterna} aria-pressed={!telaPropria} onClick={() => setTelaPropria(!telaPropria)}>
              {telaPropria ? 'Usar o teclado do celular' : 'Usar o teclado da tela'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

type ExemplosProps<E extends Exemplo> = {
  grupos: { titulo?: string; itens: E[] }[];
  /** expression of the example in use, shown as pressed */
  atual?: string;
  onEscolher: (e: E) => void;
  titulo?: string;
};

/** Buttons that fill an ExpressionInput with the slides' own expressions. */
export function ExemplosChips<E extends Exemplo>({ grupos, atual, onEscolher, titulo = 'Expressões dos slides' }: ExemplosProps<E>) {
  return (
    <div className={styles.grupos} role="group" aria-label={titulo}>
      {grupos.map((g, i) => (
        <div key={i} className={styles.exemplos}>
          {g.titulo && <h4 className={styles.gtitulo}>{g.titulo}</h4>}
          <div className={styles.chips}>
            {g.itens.map((e) => (
              <button key={`${e.rotulo}${e.expressao}`} type="button" className={styles.chip} aria-pressed={atual === e.expressao} onClick={() => onEscolher(e)}>
                {e.rotulo && <b>{e.rotulo}</b>} <code>{canonica(e.expressao)}</code>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
