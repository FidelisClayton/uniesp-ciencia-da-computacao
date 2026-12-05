import { useState, type KeyboardEvent, type ReactNode } from 'react';
import {
  CONTROLAVEIS,
  MEX,
  NOTA_CONTROLAVEL,
  SRC_CONTROLAVEL,
  passoDe,
  totalPassos,
  visiveis,
  type MexId,
} from '../../lib/mex';
import styles from './DiagramaMex.module.css';

type Props = {
  /** Adds a last step with the elements the team can control (Aula 10, slide 8). */
  controlavel?: boolean;
};

const NOME = Object.fromEntries(MEX.map((e) => [e.id, e.nome])) as Record<MexId, string>;

export function DiagramaMex({ controlavel = false }: Props) {
  const total = totalPassos(controlavel);
  const [i, setI] = useState(0);
  const shown = visiveis(Math.min(i, MEX.length - 1));
  const naControle = controlavel && i === MEX.length;
  const atual = naControle ? null : MEX[i];

  const part = (id: MexId, children: ReactNode) => {
    if (!shown.includes(id)) return null;
    const cls = [styles.hit, atual?.id === id ? styles.sel : '', naControle && CONTROLAVEIS.includes(id) ? styles.ctl : '']
      .filter(Boolean)
      .join(' ');
    const go = () => {
      const k = passoDe(id, i);
      if (k !== null) setI(k);
    };
    const key = (ev: KeyboardEvent) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        go();
      }
    };
    return (
      <g className={cls} role="button" tabIndex={0} aria-label={NOME[id]} onClick={go} onKeyDown={key}>
        {children}
      </g>
    );
  };

  return (
    <div className={styles.wrap}>
      <svg viewBox="0 0 320 320" className={styles.svg} role="group" aria-label="Diagrama do MEX">
        <path className={styles.big} d="M20 306 H300 m-10 -8 l10 8 l-10 8" />
        {part('contexto', (
          <>
            <circle className={`${styles.shape} ${styles.ctx}`} cx="160" cy="150" r="148" />
            <text x="160" y="20">CONTEXTO</text>
          </>
        ))}
        {part('atividades', (
          <>
            <circle className={`${styles.shape} ${styles.act}`} cx="160" cy="150" r="122" />
            <text x="160" y="46">ATIVIDADES</text>
          </>
        ))}
        {part('momentos', (
          <>
            <circle className={`${styles.shape} ${styles.mom}`} cx="160" cy="150" r="96" />
            <text x="160" y="72">MOMENTOS</text>
            <circle className={styles.core} cx="160" cy="155" r="70" />
          </>
        ))}
        {part('individuo', (
          <>
            <rect className={styles.halo} x="72" y="115" width="68" height="94" rx="10" />
            <circle className={`${styles.ico} ${styles.ind}`} cx="106" cy="142" r="9" />
            <path className={`${styles.ico} ${styles.ind}`} d="M106 152 v26 m-14 -18 h28 m-14 18 l-10 16 m10 -16 l10 16" />
            <text className={styles.sm} x="106" y="204">INDIVÍDUO</text>
          </>
        ))}
        {part('interacao', (
          <>
            <rect className={styles.halo} x="136" y="140" width="46" height="58" rx="10" />
            <path className={`${styles.ico} ${styles.arrow}`} d="M140 162 h38 M140 162 l7 -6 m-7 6 l7 6 M178 162 l-7 -6 m7 6 l-7 6" />
            <text className={styles.sm} x="159" y="190">INTERAÇÕES</text>
          </>
        ))}
        {part('artefatos', (
          <>
            <rect className={styles.halo} x="184" y="108" width="62" height="100" rx="10" />
            <rect className={styles.ico} x="202" y="114" width="22" height="34" rx="4" />
            <rect className={styles.ico} x="188" y="155" width="34" height="22" rx="2" />
            <path className={styles.ico} d="M188 162 h34" />
            <rect className={styles.ico} x="226" y="158" width="20" height="14" rx="6" />
            <text className={styles.sm} x="216" y="198">ARTEFATOS</text>
          </>
        ))}
      </svg>

      <div className={styles.panel} aria-live="polite">
        <div className={styles.row}>
          <span className={styles.dots} aria-hidden="true">
            {Array.from({ length: total }, (_, k) => (
              <i key={k} className={k <= i ? styles.on : ''} />
            ))}
          </span>
          <span className={styles.cite}>Passo {i + 1} de {total}</span>
        </div>
        {atual ? (
          <>
            <h3 className={styles.title}>{atual.nome}</h3>
            <p>{atual.nota}</p>
            <p className={styles.def}>{atual.definicao}</p>
            <p className={styles.cite}>{atual.src}</p>
          </>
        ) : (
          <>
            <h3 className={styles.title}>O que dá para controlar</h3>
            <p>{NOTA_CONTROLAVEL}</p>
            <p className={styles.def}>Destacados: {CONTROLAVEIS.map((id) => NOME[id]).join(' e ')}.</p>
            <p className={styles.cite}>{SRC_CONTROLAVEL}</p>
          </>
        )}
        <div className={styles.row}>
          <button type="button" className={styles.btn} disabled={i === 0} onClick={() => setI(i - 1)}>Voltar</button>
          <button type="button" className={styles.btn} disabled={i === total - 1} onClick={() => setI(i + 1)}>Próximo</button>
        </div>
      </div>
    </div>
  );
}
