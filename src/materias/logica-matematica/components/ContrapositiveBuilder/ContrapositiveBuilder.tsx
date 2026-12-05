import { useState, type ReactNode } from 'react';
import { Burst } from '@/components/Burst/Burst';
import { checkRebuild, format, parse, type RebuildToken } from '../../lib/proposicional';
import styles from './ContrapositiveBuilder.module.css';

export type FraseCondicional = {
  /** short name of the example, on the selector */
  nome: string;
  P: string;
  nP: string;
  Q: string;
  nQ: string;
  /** the given sentence, "Se P, então Q" */
  frase: string;
};

/** Aula 05, slide 21 (chove e molha) and slides 23 to 25 (João estuda). */
export const FRASES: FraseCondicional[] = [
  { nome: 'Chove e molha', P: 'chove', nP: 'não chove', Q: 'o chão está molhado', nQ: 'o chão não está molhado', frase: 'Se chove, então o chão está molhado.' },
  { nome: 'João estuda', P: 'João estuda para a prova', nP: 'João não estuda para a prova', Q: 'ele passará na prova', nQ: 'ele não passará na prova', frase: 'Se João estuda para a prova, então ele passará na prova.' },
];

const SIMBOLO: Record<string, string> = { P: 'P', nP: '¬P', Q: 'Q', nQ: '¬Q' };
const PALAVRAS = ['Se', 'então', 'ou'] as const;

type Props = { frases?: FraseCondicional[] };

export function ContrapositiveBuilder({ frases = FRASES }: Props) {
  const [ei, setEi] = useState(0);
  const [modo, setModo] = useState<'c' | 'o'>('c');
  const [linha, setLinha] = useState<RebuildToken[]>([]);
  const [feito, setFeito] = useState(false);
  const [vitorias, setVitorias] = useState(0);
  const f = frases[ei];
  const texto = (k: RebuildToken) => (k in f ? f[k as 'P'] : k);
  const banco: RebuildToken[] = [...PALAVRAS, 'P', 'nP', 'Q', 'nQ'];
  const frase = linha.map(texto).join(' ');
  const reiniciar = () => { setLinha([]); setFeito(false); };
  const r = feito ? checkRebuild(linha, modo) : null;
  const dica = modo === 'c' ? ' Lembre: inverta e negue.' : ' Lembre: nego a primeira e mantenho a segunda.';
  const P_Q = <code>{format(parse('P → Q'))}</code>;

  let fb: { tom: string; titulo: string; msg: ReactNode } | null = null;
  if (r?.kind === 'incompleta') fb = { tom: 'warn', titulo: 'Frase incompleta.', msg: 'Use "Se … então …" com duas partes, ou "… ou …" com duas partes.' };
  else if (r?.kind === 'original') fb = { tom: 'warn', titulo: 'Essa é a frase original.', msg: 'Na contrapositiva, inverta e negue.' };
  else if (r?.kind === 'certa') fb = { tom: 'good', titulo: 'Certo.', msg: <><code>{r.formula}</code> e {P_Q} têm a mesma tabela.</> };
  else if (r?.kind === 'outra-forma')
    fb = {
      tom: 'warn',
      titulo: 'Equivalente, mas é outra forma.',
      msg: <><code>{r.formula}</code> e {P_Q} têm a mesma tabela. {modo === 'c' ? (r.condicional ? 'A pedida era a contrapositiva: inverta e negue.' : 'Você montou a forma com "ou"; a pedida era a contrapositiva.') : r.condicional ? 'Você montou uma condicional; a pedida era a forma com "ou".' : 'A pedida era a forma com "ou": nego a primeira e mantenho a segunda.'}</>,
    };
  else if (r?.kind === 'errada')
    fb = {
      tom: 'bad',
      titulo: 'Ainda não.',
      msg: <><code>{r.formula}</code> não equivale a {P_Q}: com <code>P={r.env.P ? 'V' : 'F'}</code> e <code>Q={r.env.Q ? 'V' : 'F'}</code> uma dá <code>{r.a ? 'V' : 'F'}</code> e a outra <code>{r.b ? 'V' : 'F'}</code>.{dica}</>,
    };

  const conferir = () => {
    setFeito(true);
    if (checkRebuild(linha, modo).kind === 'certa') setVitorias((v) => v + 1);
  };
  const escolher = <T,>(set: (v: T) => void, v: T) => { set(v); reiniciar(); };

  return (
    <div className={styles.card}>
      <h3 className={styles.titulo}>Monte a equivalente</h3>
      <p>Escolha a frase "Se P, então Q". Depois toque nas peças, na ordem, para montar a forma pedida. Toque numa peça já colocada para tirá-la.</p>
      <div className={styles.linha}>
        <div className={styles.seg} role="group" aria-label="Frase">
          {frases.map((x, i) => <button key={x.nome} type="button" aria-pressed={i === ei} onClick={() => escolher(setEi, i)}>{x.nome}</button>)}
        </div>
        <div className={styles.seg} role="group" aria-label="Forma pedida">
          <button type="button" aria-pressed={modo === 'c'} onClick={() => escolher(setModo, 'c' as const)}>Contrapositiva</button>
          <button type="button" aria-pressed={modo === 'o'} onClick={() => escolher(setModo, 'o' as const)}>Forma com "ou"</button>
        </div>
      </div>
      <p className={styles.dado}><code>P</code>: {f.P} · <code>Q</code>: {f.Q}<br /><b>{f.frase}</b></p>
      <p className={styles.small}>{modo === 'c' ? 'Monte a contrapositiva: "Se …, então …", com as duas partes negadas e invertidas.' : 'Monte a forma com "ou": nego a primeira, mantenho a segunda.'}</p>
      <div className={styles.montagem} role="group" aria-label="Sua frase" aria-live="polite">
        {linha.length === 0 && <span className={styles.vazio}>Toque nas peças abaixo</span>}
        {linha.map((k, i) => (
          <button key={i} type="button" className={`${styles.peca} ${styles.posta}`} aria-label={`Tirar: ${texto(k)}`} onClick={() => { setLinha(linha.filter((_, j) => j !== i)); setFeito(false); }}>
            {texto(k)}
          </button>
        ))}
      </div>
      <div className={styles.banco} role="group" aria-label="Peças">
        {banco.map((k) => (
          <button key={k} type="button" className={`${styles.peca} ${k in SIMBOLO ? '' : styles.palavra}`} disabled={linha.includes(k)} onClick={() => { setLinha([...linha, k]); setFeito(false); }}>
            {texto(k)}
          </button>
        ))}
      </div>
      <div className={styles.linha}>
        <div className={styles.confere}>
          <button type="button" className={`${styles.btn} ${styles.pbtn}`} onClick={conferir}>Conferir</button>
          {r?.kind === 'certa' && <Burst key={vitorias} />}
        </div>
        <button type="button" className={styles.btn} onClick={reiniciar}>Limpar</button>
      </div>
      <div aria-live="polite">
        {fb && (
          <div className={`${styles.fb} ${styles[fb.tom]}`}>
            <b>{fb.titulo}</b>
            <span>{fb.msg}{linha.length > 0 && <><br /><span className={styles.small}>Sua frase: {frase}</span></>}</span>
          </div>
        )}
      </div>
    </div>
  );
}
