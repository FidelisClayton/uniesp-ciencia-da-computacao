import styles from './Placeholder.module.css';

export function Placeholder({ text = 'Componente de exemplo' }: { text?: string }) {
  return <div className={styles.box}>{text}</div>;
}
