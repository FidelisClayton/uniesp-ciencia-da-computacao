import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import styles from './GlossaryTerm.module.css';

type Props = {
  /** the word as written in the text */
  children: ReactNode;
  definition: ReactNode;
  /** card title; defaults to the text when it is a string */
  titulo?: string;
};

export function GlossaryTerm({ children, definition, titulo }: Props) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const termRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const id = useId();

  const place = useCallback(() => {
    const t = termRef.current;
    const c = cardRef.current;
    if (!t || !c) return;
    const r = t.getBoundingClientRect();
    const left = Math.min(Math.max(12, r.left + r.width / 2 - c.offsetWidth / 2), innerWidth - c.offsetWidth - 12);
    const below = r.bottom + c.offsetHeight + 12 < innerHeight;
    setPos({ left, top: Math.max(8, below ? r.bottom + 8 : r.top - c.offsetHeight - 8) });
  }, []);

  useLayoutEffect(() => {
    if (open) place();
    else setPos(null);
  }, [open, place]);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    addEventListener('scroll', place, { passive: true });
    addEventListener('resize', place);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', key);
      removeEventListener('scroll', place);
      removeEventListener('resize', place);
    };
  }, [open, place]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const schedule = (v: boolean, ms: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(v), ms);
  };
  const title = titulo ?? (typeof children === 'string' ? children : undefined);

  return (
    <span
      className={styles.wrap}
      ref={wrapRef}
      onPointerEnter={(e) => e.pointerType === 'mouse' && schedule(true, 280)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && schedule(false, 120)}
    >
      <dfn
        ref={termRef}
        className={styles.term}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-describedby={open ? id : undefined}
        onClick={() => {
          clearTimeout(timer.current);
          setOpen((o) => !o);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen((o) => !o);
          }
        }}
      >
        {children}
      </dfn>
      {open && (
        <span ref={cardRef} id={id} role="tooltip" className={styles.card} style={pos ?? { visibility: 'hidden' }}>
          {title && <b>{title}</b>}
          <span>{definition}</span>
        </span>
      )}
    </span>
  );
}
