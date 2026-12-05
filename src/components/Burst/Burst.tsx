import { useEffect, useState, type CSSProperties } from 'react';
import styles from './Burst.module.css';

const COLORS = ['accent', 'ok', 'warn', 'danger'];

function makeParts(size: number) {
  return Array.from({ length: Math.round(28 * size) }, (_, i) => {
    const w = 4 + Math.random() * 3;
    const round = Math.random() < 0.4;
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
    const dist = (55 + Math.random() * 85) * Math.max(size, 0.8);
    return {
      w,
      h: round ? w : w * 1.6,
      round,
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist,
      rot: (Math.random() - 0.5) * 540,
      ms: 700 + Math.random() * 200,
      color: COLORS[i % COLORS.length],
    };
  });
}

/** Confetti that bursts from the top centre of the nearest positioned ancestor, once, when mounted. */
export function Burst({ size = 1 }: { size?: number }) {
  const [parts] = useState(() => makeParts(size));
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGone(true), 950);
    return () => clearTimeout(t);
  }, []);
  if (gone) return null;
  return (
    <span className={styles.burst} aria-hidden="true" data-testid="burst">
      {parts.map((p, i) => (
        <i
          key={i}
          className={p.round ? styles.round : undefined}
          style={
            {
              width: p.w,
              height: p.h,
              background: `var(--${p.color})`,
              '--dx': `${p.dx}px`,
              '--dy': `${p.dy}px`,
              '--rot': `${p.rot}deg`,
              '--ms': `${p.ms}ms`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}
