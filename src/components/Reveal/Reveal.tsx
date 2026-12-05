import { useId, useState, type ReactNode } from 'react';
import styles from './Reveal.module.css';

type Props = { children: ReactNode; label?: string; hideLabel?: string };

export function Reveal({ children, label = 'Ver resposta', hideLabel = 'Esconder resposta' }: Props) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={styles.reveal}>
      <button type="button" className={styles.btn} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {open ? hideLabel : label}
      </button>
      <div id={id} className={styles.ans} hidden={!open}>
        {children}
      </div>
    </div>
  );
}
