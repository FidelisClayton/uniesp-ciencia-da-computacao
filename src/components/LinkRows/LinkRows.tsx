import type { ReactNode } from 'react';
import styles from './LinkRows.module.css';

export type LinkRow = { href: string; label: ReactNode; sub?: ReactNode; external?: boolean };

export function LinkRows({ items }: { items: LinkRow[] }) {
  if (items.length === 0) return null;
  return (
    <ul className={styles.rows}>
      {items.map((it) => (
        <li key={it.href + String(it.label)}>
          <a
            className={styles.row}
            href={it.href}
            {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <span className={styles.tx}>
              <b>
                {it.label}
                {it.external && <span className={styles.sr}> (abre em outra aba)</span>}
              </b>
              {it.sub && <span className={styles.sub}>{it.sub}</span>}
            </span>
            <svg className={styles.ic} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              {it.external ? <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /> : <path d="M9 6l6 6-6 6" />}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
