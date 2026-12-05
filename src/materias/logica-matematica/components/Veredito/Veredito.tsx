import type { ReactNode } from 'react';
import styles from './Veredito.module.css';

type Props = {
  /** verdadeiro: green (tautologia, equivalentes); falso: red (contradição, não equivalentes); variavel: amber (contingência) */
  tom: 'verdadeiro' | 'falso' | 'variavel';
  children: ReactNode;
};

export function Veredito({ tom, children }: Props) {
  return <span className={`${styles.veredito} ${styles[tom]}`}>{children}</span>;
}
