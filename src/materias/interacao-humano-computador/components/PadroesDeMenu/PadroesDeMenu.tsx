import { useState } from 'react';
import { PADROES, padrao, type PadraoId } from '../../lib/padroes-menu';
import styles from './PadroesDeMenu.module.css';

type Props = { inicial?: PadraoId };

const Linhas = ({ n }: { n: number }) => (
  <div className={styles.lines} aria-hidden="true">
    {Array.from({ length: n }, (_, i) => <b key={i} />)}
  </div>
);

function Hamburger() {
  const [open, setOpen] = useState(false);
  const [titulo, nearby, world] = padrao('hamburger').rotulos;
  return (
    <>
      <div className={styles.bar}>
        <button type="button" className={styles.burger} aria-label="Abrir menu" aria-expanded={open} onClick={() => setOpen(true)}>
          <svg viewBox="0 0 18 14" width="18" height="14" aria-hidden="true"><path d="M0 1h18M0 7h18M0 13h18" stroke="currentColor" strokeWidth="2" /></svg>
        </button>
        {titulo}
      </div>
      <div className={styles.tabs}><span>{nearby}</span><span>{world}</span></div>
      <Linhas n={6} />
      <div className={styles.drawer} data-open={open}>
        <button type="button" className={styles.scrim} aria-label="Fechar menu" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} />
        <div className={styles.panel} aria-hidden="true"><b /><b /><b /><b /></div>
      </div>
    </>
  );
}

function Rolagem() {
  const [busca, ...abas] = padrao('rolagem').rotulos;
  return (
    <>
      <div className={styles.search}>{busca}</div>
      <div className={styles.chips} tabIndex={0} role="group" aria-label="Abas; role para o lado">
        {abas.map((a, i) => <span key={a} data-on={i === 0}>{a}</span>)}
      </div>
      <Linhas n={5} />
    </>
  );
}

function TabBar() {
  const abas = padrao('tabbar').rotulos;
  const [sel, setSel] = useState(0);
  return (
    <>
      <div className={styles.bar}>{abas[sel]}</div>
      <div className={styles.pie} aria-hidden="true" />
      <Linhas n={3} />
      <div className={styles.tabbar} role="tablist" aria-label="Abas da base">
        {abas.map((a, i) => (
          <button key={a} type="button" role="tab" aria-selected={sel === i} onClick={() => setSel(i)}>
            <i aria-hidden="true" />{a}
          </button>
        ))}
      </div>
    </>
  );
}

function Fab() {
  const [titulo, mais] = padrao('fab').rotulos;
  const [extra, setExtra] = useState(0);
  return (
    <>
      <div className={styles.bar}>{titulo}</div>
      <div className={styles.lines} aria-hidden="true">
        {Array.from({ length: Math.min(extra, 3) }, (_, i) => <b key={`n${i}`} data-new />)}
        {Array.from({ length: 7 }, (_, i) => <b key={i} />)}
      </div>
      <button type="button" className={styles.fab} aria-label="Adicionar item" onClick={() => setExtra(extra + 1)}>
        <svg viewBox="0 0 16 16" width="22" height="22" aria-hidden="true"><path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="2" /></svg>
        <span className={styles.sr}>{mais}</span>
      </button>
    </>
  );
}

function Cheia() {
  const faixas = padrao('cheia').rotulos;
  const [sel, setSel] = useState<string | null>(null);
  return (
    <div className={styles.full}>
      {faixas.map((f) => (
        <button key={f} type="button" data-faixa={f} aria-pressed={sel === f} onClick={() => setSel(f)}>
          <i aria-hidden="true" />{f}
        </button>
      ))}
    </div>
  );
}

const TELAS: Record<PadraoId, () => React.JSX.Element> = { hamburger: Hamburger, rolagem: Rolagem, tabbar: TabBar, fab: Fab, cheia: Cheia };

export function PadroesDeMenu({ inicial = 'hamburger' }: Props) {
  const [id, setId] = useState<PadraoId>(inicial);
  const p = padrao(id);
  const Tela = TELAS[id];
  return (
    <div className={styles.root}>
      <div className={styles.pick} role="group" aria-label="Padrão de menu">
        {PADROES.map((x) => (
          <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.nome}</button>
        ))}
      </div>
      <div className={styles.phone}><Tela key={id} /></div>
      <div className={styles.cap} aria-live="polite">
        <b>{p.nome}</b>
        <span>{p.dica}</span>
        <small>Aula 03, slide {p.slide}</small>
      </div>
    </div>
  );
}
