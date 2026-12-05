import type { ReactNode } from 'react';
import styles from './Secao.module.css';

type Props = {
  id: string;
  titulo: ReactNode;
  /** heading level, 2 by default */
  nivel?: 2 | 3;
  /** big side number (e.g. "04"), decorative */
  numero?: string;
  resumo?: ReactNode;
  /** force the tinted background on or off; by default every even section is tinted */
  alt?: boolean;
  children?: ReactNode;
};

export function Secao({ id, titulo, nivel = 2, numero, resumo, alt, children }: Props) {
  const H = `h${nivel}` as 'h2' | 'h3';
  return (
    <section id={id} className={styles.secao} data-alt={alt === undefined ? undefined : String(alt)} aria-labelledby={`${id}-titulo`}>
      <div className={`${styles.in}${numero ? ` ${styles.comNumero}` : ''}`}>
        {numero && (
          <div className={styles.n} aria-hidden="true">
            {numero}
          </div>
        )}
        <H id={`${id}-titulo`} className={styles.titulo}>
          {titulo}
        </H>
        {resumo && <p className={styles.resumo}>{resumo}</p>}
        {children && <div className={styles.corpo}>{children}</div>}
      </div>
    </section>
  );
}
