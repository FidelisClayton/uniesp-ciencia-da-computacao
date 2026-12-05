import styles from './OptionPicker.module.css';

type Props = {
  options: string[];
  value: number;
  onChange: (index: number) => void;
  /** Accessible name of the group ("Escolha a porta"). */
  label: string;
};

/** Row of toggle buttons where exactly one option is on (the legacy `seg`). */
export function OptionPicker({ options, value, onChange, label }: Props) {
  return (
    <div className={styles.seg} role="group" aria-label={label}>
      {options.map((o, i) => (
        <button key={o} type="button" aria-pressed={i === value} onClick={() => onChange(i)}>
          {o}
        </button>
      ))}
    </div>
  );
}
