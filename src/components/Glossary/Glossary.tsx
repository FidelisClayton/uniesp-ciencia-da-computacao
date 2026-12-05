import { useId, useMemo, useState, type ReactNode } from 'react';
import styles from './Glossary.module.css';

export type GlossaryEntry = { termo: string; definicao: ReactNode; categoria?: string; busca?: string };

const norm = (s: string) => s.toLowerCase();

export function Glossary({ entries }: { entries: GlossaryEntry[] }) {
  const [q, setQ] = useState('');
  const inputId = useId();
  const groups = useMemo(() => {
    const m = new Map<string, GlossaryEntry[]>();
    const query = norm(q.trim());
    for (const e of entries) {
      const text = norm(`${e.termo} ${e.busca ?? (typeof e.definicao === 'string' ? e.definicao : '')}`);
      if (query && !text.includes(query)) continue;
      const c = e.categoria ?? 'Geral';
      m.set(c, [...(m.get(c) ?? []), e]);
    }
    for (const list of m.values()) list.sort((a, b) => a.termo.localeCompare(b.termo, 'pt'));
    return [...m];
  }, [entries, q]);

  return (
    <div className={styles.glossary}>
      <label className={styles.search} htmlFor={inputId}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input id={inputId} type="search" placeholder="Procure um termo" autoComplete="off" aria-label="Procure um termo" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      {groups.map(([cat, list]) => (
        <section key={cat} className={styles.cat}>
          <h3>
            {cat}
            <span>{list.length}</span>
          </h3>
          <dl className={styles.list}>
            {list.map((e) => (
              <div key={e.termo}>
                <dt>{e.termo}</dt>
                <dd>{e.definicao}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <p className={styles.none} role="status" hidden={groups.length > 0}>
        Nenhum termo encontrado. Tente uma palavra menor.
      </p>
    </div>
  );
}
