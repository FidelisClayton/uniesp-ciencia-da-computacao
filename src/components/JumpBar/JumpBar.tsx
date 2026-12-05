import { useEffect, useState } from 'react';
import styles from './JumpBar.module.css';

export type JumpItem = { href: string; label: string; aria: string };
type Props = {
  items: JumpItem[];
  /** ids of the sections to watch; defaults to the ids in the `#...` hrefs */
  sectionIds?: string[];
  ariaLabel?: string;
};

export function JumpBar({ items, sectionIds, ariaLabel = 'Aulas' }: Props) {
  const [current, setCurrent] = useState<string | null>(null);
  const ids = sectionIds ?? items.filter((i) => i.href.startsWith('#')).map((i) => i.href.slice(1));
  const key = ids.join('|');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-30% 0px -65% 0px' },
    );
    key.split('|').forEach((id) => {
      const el = id && document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [key]);

  return (
    <nav className={styles.nav} aria-label={ariaLabel}>
      <div className={styles.in}>
        {items.map((it) => (
          <a key={it.href} href={it.href} aria-current={it.href === `#${current}` ? 'true' : undefined}>
            {it.label}
            <span className={styles.sr}> {it.aria}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
