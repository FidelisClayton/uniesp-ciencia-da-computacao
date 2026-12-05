import { useState } from 'react';
import { ETAPAS, GOLFOS, etapa, etapasDoGolfo, type GolfoId } from '../../lib/ciclo-da-acao';
import styles from './CicloDaAcao.module.css';

type Props = { src?: string };

function Seta({ cima }: { cima?: boolean }) {
  return (
    <svg className={styles.seta} viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <path d={cima ? 'M12 20V5M6 11l6-6 6 6' : 'M12 4v15M6 13l6 6 6-6'} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CicloDaAcao({ src }: Props) {
  const [sel, setSel] = useState(1);
  const atual = etapa(sel);
  const golfo = GOLFOS[atual.golfo];

  const lane = (id: GolfoId) => (
    <div className={`${styles.lane} ${styles[id]}`}>
      <h3 className={styles.laneTitle}>
        <Seta cima={id === 'avaliacao'} />
        {GOLFOS[id].nome}
      </h3>
      {etapasDoGolfo(id).map((e) => (
        <button key={e.n} type="button" className={styles.etapa} aria-pressed={e.n === sel} onClick={() => setSel(e.n)}>
          <span className={styles.n}>{e.n}</span>
          {e.nome}
        </button>
      ))}
    </div>
  );

  return (
    <figure className={styles.root}>
      <figcaption className={styles.hint}>Toque numa etapa para ver o exemplo do slide.</figcaption>
      <div className={styles.fim}>Metas (pessoa)</div>
      <div className={styles.lanes}>
        {lane('execucao')}
        {lane('avaliacao')}
      </div>
      <div className={styles.fim}>Sistema físico (gabinete, teclado, mouse, monitor)</div>
      <div className={`${styles.detalhe} ${styles[atual.golfo]}`} aria-live="polite">
        <p className={styles.golfo}>
          <b>{golfo.nome}</b>: {golfo.definicao}
        </p>
        <p className={styles.nome}>
          Etapa {atual.n} de {ETAPAS.length}: <b>{atual.nome}</b>
        </p>
        <p className={styles.exemplo}>{atual.exemplo}</p>
        <p className={styles.perguntas}>{golfo.perguntas.join(' · ')}</p>
      </div>
      {src && <p className={styles.src}>{src}</p>}
    </figure>
  );
}
