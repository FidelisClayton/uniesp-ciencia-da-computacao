import styles from './VF.module.css';

type Props = {
  /** true = V (or 1), false = F (or 0), null = empty cell */
  value: boolean | null;
  /** show 1/0 instead of V/F (gates and Karnaugh) */
  bit?: boolean;
  large?: boolean;
};

export function VF({ value, bit = false, large = false }: Props) {
  if (value === null) return <span className={`${styles.vf} ${styles.blank}${large ? ` ${styles.lg}` : ''}`} aria-hidden="true">·</span>;
  const text = bit ? (value ? '1' : '0') : value ? 'V' : 'F';
  return <span className={`${styles.vf}${value ? ` ${styles.v}` : ''}${large ? ` ${styles.lg}` : ''}`}>{text}</span>;
}
