import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import {
  karnaughCells,
  karnaughGroupRegions,
  karnaughLayout,
  solveKarnaugh,
  type KarnaughGroup,
  type MapSize,
} from '../../lib/karnaugh';
import { KarnaughTerms, groupColor } from './KarnaughParts';
import styles from './KarnaughMap.module.css';

type Props = {
  n: MapSize;
  /** cells (0-based minterms) that hold 1 */
  ones: Iterable<number>;
  /** `true` draws the minimal groups; an array draws exactly those */
  groups?: boolean | KarnaughGroup[];
  /** list the terms below the map */
  legend?: boolean;
  /** compact, read-only look for maps inside questions */
  small?: boolean;
  /** cells to draw empty (not filled yet) */
  empty?: ReadonlySet<number>;
  /** cells with a tinted background */
  highlight?: ReadonlySet<number>;
  /** cells outlined in red */
  marked?: ReadonlySet<number>;
  /** when set, cells are buttons that call it with the cell number; arrow keys move between them */
  onToggle?: (minterm: number) => void;
  label?: string;
};

const bin = (value: number, width: number) => value.toString(2).padStart(width, '0');

/** Header bits; with 2 variables the letter follows, barred when the bit is 0 (as on the page). */
function Head({ value, width, letter }: { value: number; width: number; letter?: string }) {
  return (
    <span>
      {bin(value, width)}
      {letter && <span className={`${styles.letter} ${value ? '' : styles.ov}`}>{letter}</span>}
    </span>
  );
}

export function KarnaughMap({ n, ones, groups, legend, small, empty, highlight, marked, onToggle, label }: Props) {
  const set = new Set(ones);
  const layout = karnaughLayout(n);
  const grid = karnaughCells(n, set);
  const rows = grid.length;
  const cols = grid[0]!.length;
  const drawn = groups === true ? solveKarnaugh(n, set).groups : groups || [];
  const [active, setActive] = useState(0);
  const host = useRef<HTMLDivElement>(null);

  const move = (e: KeyboardEvent) => {
    const d = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[e.key];
    if (!d) return;
    e.preventDefault();
    const r = Math.min(rows - 1, Math.max(0, Math.floor(active / cols) + d[0]!));
    const c = Math.min(cols - 1, Math.max(0, (active % cols) + d[1]!));
    setActive(r * cols + c);
    host.current?.querySelector<HTMLElement>(`[data-pos="${r * cols + c}"]`)?.focus();
  };

  return (
    <div>
      <div
        className={`${styles.map}${small && !onToggle ? ` ${styles.small}` : ''}`}
        style={{ '--c': cols, '--r': rows } as CSSProperties}
        role="group"
        aria-label={label ?? `Mapa de Karnaugh de ${n} variáveis`}
      >
        <div className={styles.corner}>
          {layout.rowVariables.join('')}
          <span>\</span>
          {layout.colVariables.join('')}
        </div>
        <div className={styles.cols}>
          {layout.colOrder.map((c) => (
            <Head key={c} value={c} width={layout.colWidth} letter={n === 2 ? 'B' : undefined} />
          ))}
        </div>
        <div className={styles.rows}>
          {layout.rowOrder.map((r) => (
            <Head key={r} value={r} width={layout.rowWidth} letter={n === 2 ? 'A' : undefined} />
          ))}
        </div>
        <div className={styles.wrap}>
          <div className={styles.cells} ref={host} onKeyDown={onToggle ? move : undefined}>
            {grid.flat().map((cell) => {
              const m = cell.minterm;
              const shown = !empty?.has(m);
              const cls = [
                styles.cell,
                cell.value && shown ? styles.one : '',
                highlight?.has(m) ? styles.hl : '',
                marked?.has(m) ? styles.bad : '',
              ].join(' ');
              const body = (
                <>
                  <small>{m}</small>
                  {shown ? cell.value : ''}
                </>
              );
              const pos = cell.row * cols + cell.col;
              return onToggle ? (
                <button
                  key={m}
                  type="button"
                  className={cls}
                  data-pos={pos}
                  tabIndex={pos === active ? 0 : -1}
                  onFocus={() => setActive(pos)}
                  onClick={() => onToggle(m)}
                  aria-label={`Célula ${cell.rowBits}${cell.colBits}, valor ${shown ? cell.value : 'vazio'}`}
                >
                  {body}
                </button>
              ) : (
                <div key={m} className={cls}>
                  {body}
                </div>
              );
            })}
          </div>
          <div className={styles.groups} aria-hidden="true">
            {drawn.flatMap((g, i) => {
              const ins = 4 + (i >> 2) * 4 + (i % 2) * 3;
              return karnaughGroupRegions(n, g).map(({ rows: rr, cols: cc }, k) => {
                const l = cc.wrapsBefore ? 0 : ins;
                const r = cc.wrapsAfter ? 0 : ins;
                const t = rr.wrapsBefore ? 0 : ins;
                const b = rr.wrapsAfter ? 0 : ins;
                return (
                  <i
                    key={`${i}-${k}`}
                    className={styles.g}
                    data-wl={cc.wrapsBefore || undefined}
                    data-wr={cc.wrapsAfter || undefined}
                    data-wt={rr.wrapsBefore || undefined}
                    data-wb={rr.wrapsAfter || undefined}
                    style={{
                      '--g': groupColor(i),
                      left: `calc(${(cc.start / cols) * 100}% + ${l}px)`,
                      width: `calc(${(cc.length / cols) * 100}% - ${l + r}px)`,
                      top: `calc(${(rr.start / rows) * 100}% + ${t}px)`,
                      height: `calc(${(rr.length / rows) * 100}% - ${t + b}px)`,
                    } as CSSProperties}
                  />
                );
              });
            })}
          </div>
        </div>
      </div>
      {legend && (
        <div className={styles.legend}>
          <KarnaughTerms n={n} ones={set} count={groups ? drawn.length : undefined} />
        </div>
      )}
    </div>
  );
}

