import { useState, type KeyboardEvent, type ReactNode } from 'react';
import { classify, format, parse, truthTable, walkthroughSteps, type Expr } from '../../lib/proposicional';
import { TruthTable } from '../TruthTable/TruthTable';
import styles from './TruthTableWalkthrough.module.css';

type Props = {
  /** Aula 02, atividade 1 by default */
  expressao?: string | Expr;
  /** where to check the finished table, e.g. "o slide 28 da aula 02" */
  confira?: string;
  /** citation of the exercise, shown before the instructions */
  citacao?: string;
  titulo?: string;
};

const code = (s: string) => <code>{s}</code>;
const lista = (a: number[]) => a.map((i) => i + 1).join(', ').replace(/, (\d+)$/, ' e $1');
const plural = (a: number[], um: string, varios: string) => (a.length > 1 ? varios : um);
const juntar = (a: string[]) => a.join(', ').replace(/, ([^,]*)$/, ' e $1');

export function TruthTableWalkthrough({ expressao = '(¬p) ∨ (q → r)', confira, citacao, titulo }: Props) {
  const expr = typeof expressao === 'string' ? parse(expressao) : expressao;
  const t = truthTable(expr);
  const passos = walkthroughSteps(expr);
  const nv = t.vars.length;
  const ns = t.subs.length;
  const N = t.rows.length;
  const [cur, setCur] = useState(0);
  const [dir, setDir] = useState(1);
  const passo = passos[cur];
  const ultimo = cur === passos.length - 1;

  const nome = (c: number) => code(t.strs[c - nv]);
  const colunaTexto = (j: number) => {
    const seq = t.rows.map((r) => (r.env[t.vars[j]] ? 'V' : 'F'));
    return seq.slice(0, 8).join(' ') + (seq.length > 8 ? ' …' : '');
  };
  const texto = (): ReactNode => {
    if (passo.kind === 'intro')
      return <>Vamos montar a tabela de {code(format(expr))}. Antes de preencher, vemos as colunas: {nv} {nv === 1 ? 'proposição simples' : 'proposições simples'} e {ns} {ns === 1 ? 'parte' : 'partes'} da expressão.</>;
    if (passo.kind === 'linhas')
      return <><b>Passo 1: contar as linhas.</b> {nv === 1 ? 'É 1 proposição simples' : `São ${nv} proposições simples`} ({juntar(t.vars)}), então {nv > 1 && `${Array(nv).fill(2).join(' × ')} = `}2<sup>{nv}</sup> = <b>{N} {N === 1 ? 'linha' : 'linhas'}</b>.</>;
    if (passo.kind === 'variavel') {
      const j = passo.col!;
      const k = nv - 1 - j;
      return (
        <>
          {k === 0 && <><b>Passo 2: a ideia do dobro.</b> Comece pela última coluna, {code(t.vars[j])}. Ela alterna a cada linha: {t.rows.slice(0, 4).map((r) => (r.env[t.vars[j]] ? 'V' : 'F')).join(', ')}…</>}
          {k === 1 && <>A coluna à esquerda, {code(t.vars[j])}, dobra: cada valor aparece 2 vezes. {code(colunaTexto(j))}</>}
          {k > 1 && <>{code(t.vars[j])} dobra de novo: {2 ** k} vezes cada valor. {code(colunaTexto(j))}</>}
          {j === 0 && ' Agora estão todas as combinações possíveis, sem repetir.'}
        </>
      );
    }
    if (passo.kind === 'sub') {
      const c = passo.col!;
      const x = t.subs[c - nv];
      const i = c - nv;
      const abertura = i === 0 ? <><b>Passo 3: a tabuada.</b> Comece pelas partes menores. A primeira é {nome(c)}: </> : i === ns - 1 ? <>Por fim, {nome(c)}. </> : <>Agora {nome(c)}. </>;
      const hr = passo.hr;
      let regra: ReactNode = 'a coluna repete o valor.';
      if (x.t === 'not') regra = <>a negação troca o valor de {code(format(x.arg))}.</>;
      else if (x.t === 'bin') {
        if (x.op === 'and') regra = <>Conjunção: <b>tudo V dá V</b>. {hr.length ? <>Só {plural(hr, 'a linha', 'as linhas')} {lista(hr)} {plural(hr, 'tem', 'têm')} as duas partes V (em destaque). Nas outras dá {code('F')}.</> : 'Nenhuma linha tem as duas partes V: todas dão F.'}</>;
        else if (x.op === 'or') regra = <>Disjunção: <b>tudo F dá F</b>. {hr.length ? <>Só {plural(hr, 'a linha', 'as linhas')} {lista(hr)} {plural(hr, 'tem', 'têm')} as duas partes F (em destaque). As outras dão {code('V')}.</> : 'Nenhuma linha tem as duas partes F: todas dão V.'}</>;
        else if (x.op === 'imp') regra = <>Condicional: <b>V com F dá F</b>. {hr.length ? <>Isso só ocorre {plural(hr, 'na linha', 'nas linhas')} {lista(hr)}, em destaque. Nas outras dá {code('V')}.</> : 'Nenhuma linha tem V com F: todas dão V.'}</>;
        else if (x.op === 'xor') regra = <>Disjunção exclusiva: <b>iguais dá F, diferentes dá V</b>.</>;
        else regra = <>Bicondicional: <b>iguais dá V, diferentes dá F</b>.</>;
      }
      return <>{abertura}{regra}</>;
    }
    const nF = t.res.filter((r) => !r).length;
    const quais = passo.hr;
    const k = classify(expr);
    return (
      <>
        Pronto. O resultado é{' '}
        {nF === 0 ? <>{code('V')} em todas as linhas</> : nF === N ? <>{code('F')} em todas as linhas</> : <>{code('V')} em {N - nF} das {N} linhas e {code('F')} {nF === 1 ? 'só na linha' : 'nas linhas'} {lista(quais)}</>}
        {nF === 1 && <>: {t.vars.map((v) => `${v} = ${t.rows[quais[0]].env[v] ? 'V' : 'F'}`).join(', ')}</>}.
        {confira && <> Confira com {confira}.</>}{' '}
        {k === 'tautologia' ? 'Como é sempre V, é uma ' : k === 'contradição' ? 'Como é sempre F, é uma ' : 'Como o resultado varia, é uma '}<b>{k}</b>.
      </>
    );
  };

  const ir = (i: number) => {
    const n = Math.max(0, Math.min(passos.length - 1, i));
    if (n === cur) return;
    setDir(n > cur ? 1 : -1);
    setCur(n);
  };
  const filled = [...new Set(passos.slice(0, cur + 1).flatMap((s) => s.add))];
  const novas = dir > 0 ? passo.add : [];
  const tecla = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(cur + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); ir(cur - 1); }
  };

  return (
    <div className={styles.card} onKeyDown={tecla}>
      {titulo && <h3 className={styles.titulo}>{titulo}</h3>}
      <p className={styles.small}>{citacao && `${citacao}. `}Clique em <b>Próximo</b> (ou use as setas do teclado). Cada clique faz uma coisa só.</p>
      <TruthTable
        expressao={expr}
        legenda={`Tabela-verdade de ${format(expr)} em construção`}
        numerar
        semLinhas={!passo.rows}
        preenchidas={filled}
        colunasDestaque={passo.hc}
        destacarLinha={passo.hr}
        novas={novas}
      />
      <div className={styles.fala} aria-live="polite">{texto()}</div>
      <div className={styles.controles}>
        <button type="button" className={styles.btn} aria-disabled={cur === 0} onClick={() => ir(cur - 1)}>Anterior</button>
        <span className={styles.pos}>
          <span className={styles.barra} aria-hidden="true">
            {passos.map((_, i) => <i key={i} className={i <= cur ? styles.feito : ''} />)}
          </span>
          Passo {cur + 1} de {passos.length}
        </span>
        <button type="button" className={`${styles.btn} ${styles.pbtn}`} onClick={() => (ultimo ? (setDir(-1), setCur(0)) : ir(cur + 1))}>
          {ultimo ? 'Recomeçar' : 'Próximo'}
        </button>
      </div>
    </div>
  );
}
