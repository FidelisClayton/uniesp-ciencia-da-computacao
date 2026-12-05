import { useEffect, useState } from 'react';
import styles from './PartsNav.module.css';

type Props = {
  home: { href: string; label: string };
  items: { href: string; label: string }[];
};

/** Sticky top bar of an aula: link back to the subject, then one pill per section, the visible one highlighted. */
export function PartsNav({ home, items }: Props) {
  const [current, setCurrent] = useState<string | null>(null);
  const key = items.map((i) => i.href).join('|');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-30% 0px -65% 0px' },
    );
    key.split('|').forEach((h) => {
      const el = h.startsWith('#') && document.getElementById(h.slice(1));
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [key]);

  return (
    <nav className={styles.top} aria-label="Partes da aula">
      <div className={styles.bar}>
        <a className={styles.home} href={home.href}>
          <span aria-hidden="true">←</span> {home.label}
        </a>
        {items.map((it) => (
          <a key={it.href} href={it.href} aria-current={it.href === `#${current}` ? 'true' : undefined}>
            {it.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
