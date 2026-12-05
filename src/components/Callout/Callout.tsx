import type { ReactNode } from 'react';
import styles from './Callout.module.css';

type Tipo = 'nota' | 'dica' | 'atencao';
type Props = { tipo?: Tipo; titulo?: ReactNode; children: ReactNode };

const ICONS: Record<Tipo, ReactNode> = {
  nota: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8v.01" />
    </>
  ),
  dica: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />
    </>
  ),
  atencao: (
    <>
      <path d="M12 3l10 18H2L12 3z" />
      <path d="M12 10v4M12 17v.01" />
    </>
  ),
};

export function Callout({ tipo = 'nota', titulo, children }: Props) {
  return (
    <div className={`${styles.callout} ${styles[tipo]}`} role="note">
      <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
        {ICONS[tipo]}
      </svg>
      <div className={styles.body}>
        {titulo && <b className={styles.title}>{titulo}</b>}
        <div>{children}</div>
      </div>
    </div>
  );
}
