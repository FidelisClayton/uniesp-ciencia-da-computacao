import styles from './ValueSwitch.module.css';

type Props = {
  /** the proposition name shown next to the switch ("p") */
  nome: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

/** A V/F switch: on is V, off is F. */
export function ValueSwitch({ nome, value, onChange }: Props) {
  return (
    <button type="button" role="switch" aria-checked={value} aria-label={nome} className={styles.sw} onClick={() => onChange(!value)}>
      <span className={styles.track} aria-hidden="true">
        <i />
      </span>
      <code>{nome}</code>
      <output aria-hidden="true">{value ? 'V' : 'F'}</output>
    </button>
  );
}
