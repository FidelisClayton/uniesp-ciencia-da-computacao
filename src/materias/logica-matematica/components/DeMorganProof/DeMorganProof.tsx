import { useState } from 'react';
import { DE_MORGAN_LAWS, parseBool } from '../../lib/booleana';
import { BoolExpression } from '../BoolExpression/BoolExpression';
import { LiveCircuit } from '../LiveCircuit/LiveCircuit';
import { OptionPicker } from '../OptionPicker/OptionPicker';
import styles from './DeMorganProof.module.css';

type Props = {
  /** Which law starts open: 0 is NAND, 1 is NOR. */
  law?: 0 | 1;
};

const TEXT = {
  NAND: {
    swap: '· vira +',
    right: 'OU com as entradas invertidas',
    quote: 'Uma operação NAND é igual a uma operação OR com todas as entradas invertidas.',
  },
  NOR: {
    swap: '+ vira ·',
    right: 'E com as entradas invertidas',
    quote: 'Uma operação NOR é igual a uma operação AND com todas as entradas invertidas.',
  },
} as const;

/** The bar over the whole operation, drawn without the parentheses the law is written with. */
const overBar = (src: string) => {
  const n = parseBool(src);
  if (n.type !== 'not') return n;
  const { paren: _paren, ...arg } = n.arg;
  return { ...n, arg };
};

/** De Morgan: break the bar, swap the sign, and both circuits give the same S. */
export function DeMorganProof({ law = 0 }: Props) {
  const [i, setI] = useState<number>(law);
  const l = DE_MORGAN_LAWS[i]!;
  const t = TEXT[l.gate];
  const mid = l.gate === 'NAND' ? '+' : '·';
  const captions = ['1. Uma barra só, sobre a conta inteira.', '2. Quebre a barra: cada letra ganha a sua.', `3. Troque o sinal: ${t.swap}.`];
  const unit = l.gate === 'NAND' ? '·' : '+';

  return (
    <div className={styles.proof}>
      <OptionPicker options={DE_MORGAN_LAWS.map((x) => x.gate)} value={i} onChange={setI} label="Escolha a lei" />
      <ol className={styles.steps} key={l.gate}>
        <li>
          <span className={styles.big}><BoolExpression expr={overBar(l.bar)} size="lg" /></span>
          <p>{captions[0]}</p>
        </li>
        <li>
          <span className={styles.big}>
            <BoolExpression expr="!A" size="lg" /> <span className={styles.q}>?</span> <BoolExpression expr="!B" size="lg" />
          </span>
          <p>{captions[1]}</p>
        </li>
        <li>
          <span className={styles.big}>
            <BoolExpression expr="!A" size="lg" /> <b className={styles.swap}>{mid}</b> <BoolExpression expr="!B" size="lg" />
          </span>
          <p>{captions[2]}</p>
        </li>
      </ol>
      <p className={styles.quote}>
        Do slide: “{t.quote}” <span className={styles.src}>Aula 08, slide 5 (a barra sobre <code>A{unit}B</code>)</span>
      </p>
      <h4 className={styles.proofH}>A prova: os dois circuitos dão sempre o mesmo S</h4>
      <p className={styles.small}>As duas entradas mudam os dois circuitos juntos. Teste as 4 combinações. A linha azul da tabela é a combinação atual.</p>
      <LiveCircuit key={l.gate} items={[{ expr: l.bar, title: l.gate }, { expr: l.broken, title: t.right }]} initial={{ A: 1, B: 0 }} table="saida" />
    </div>
  );
}
