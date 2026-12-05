import { useState, type ReactNode } from 'react';
import { GlossaryTerm } from '@/components/GlossaryTerm/GlossaryTerm';
import { VF } from '@/components/VF/VF';
import { evaluate, format, parse, rows, variables } from '../../lib/proposicional';
import { TruthTable } from '../TruthTable/TruthTable';
import { ValueSwitch } from '../ValueSwitch/ValueSwitch';
import styles from './ConnectiveToggles.module.css';

type Operacao = { nome: string; definicao: ReactNode; expr: string; leitura: string; tabuada: string; exemplo: ReactNode };

/** The six connectives of Aula 01, slide 19, with the slide's example sentences. */
const OPERACOES: Operacao[] = [
  { nome: 'Negação', expr: '¬p', leitura: '"não p"', tabuada: 'Troca o valor: V vira F e F vira V.', exemplo: <>O carro <b>não</b> é amarelo.</>, definicao: <><code>¬p</code>, lê-se "não p". Troca o valor lógico: <code>¬V = F</code> e <code>¬F = V</code>.</> },
  { nome: 'Conjunção', expr: 'p ∧ q', leitura: '"p e q"', tabuada: 'Tudo V dá V.', exemplo: <>Pedro é enfermeiro <b>e</b> Márcia é médica.</>, definicao: <><code>p ∧ q</code>, lê-se "p e q". É <code>V</code> só quando as duas são <code>V</code>.</> },
  { nome: 'Disjunção', expr: 'p ∨ q', leitura: '"p ou q"', tabuada: 'Tudo F dá F.', exemplo: <>Pedro é enfermeiro <b>ou</b> Márcia é médica.</>, definicao: <><code>p ∨ q</code>, lê-se "p ou q". É <code>F</code> só quando as duas são <code>F</code>.</> },
  { nome: 'Disjunção exclusiva', expr: 'p ⊻ q', leitura: '"ou p ou q"', tabuada: 'Iguais dá F. Diferentes dá V.', exemplo: <><b>Ou</b> Pedro é enfermeiro <b>ou</b> Márcia é médica.</>, definicao: <><code>p ⊻ q</code>, lê-se "ou p ou q". É <code>V</code> quando os valores são diferentes.</> },
  { nome: 'Condicional', expr: 'p → q', leitura: '"se p, então q"', tabuada: 'V com F dá F. Todo o resto dá V.', exemplo: <><b>Se</b> Pedro é enfermeiro <b>então</b> Márcia é médica.</>, definicao: <><code>p → q</code>, lê-se "se p, então q". É <code>F</code> só quando <code>p</code> é <code>V</code> e <code>q</code> é <code>F</code>.</> },
  { nome: 'Bicondicional', expr: 'p ↔ q', leitura: '"p se e somente se q"', tabuada: 'Iguais dá V. Diferentes dá F.', exemplo: <>Pedro é enfermeiro <b>se e somente se</b> Márcia é médica.</>, definicao: <><code>p ↔ q</code>, lê-se "p se e somente se q". É <code>V</code> quando os valores são iguais.</> },
];

type Props = { /** citation shown under each card */ citacao?: string };

export function ConnectiveToggles({ citacao = 'Aula 01, slide 19.' }: Props) {
  const [p, setP] = useState(true);
  const [q, setQ] = useState(true);
  const env = { p, q };
  const resultados = OPERACOES.map((o) => {
    const a = parse(o.expr);
    const vars = variables(a);
    return { a, linha: rows(vars).findIndex((r) => vars.every((v) => r[v] === env[v as 'p' | 'q'])), valor: evaluate(a, env) };
  });

  return (
    <div className={styles.raiz}>
      <div className={styles.painel}>
        <h3 className={styles.titulo}>Mude <code>p</code> e <code>q</code> e veja os seis resultados</h3>
        <div className={styles.chaves}>
          <ValueSwitch nome="p" value={p} onChange={setP} />
          <ValueSwitch nome="q" value={q} onChange={setQ} />
        </div>
        <ul className={styles.resumo} aria-live="polite">
          {OPERACOES.map((o, i) => (
            <li key={o.expr}><code>{format(resultados[i].a)}</code> = <VF value={resultados[i].valor} /></li>
          ))}
        </ul>
        <p className={styles.small}>A linha da situação atual fica destacada em cada tabela.</p>
      </div>
      <div className={styles.grade}>
        {OPERACOES.map((o, i) => (
          <div key={o.expr} className={styles.painel}>
            <div className={styles.cabeca}>
              <h3 className={styles.titulo}><GlossaryTerm definition={o.definicao}>{o.nome}</GlossaryTerm></h3>
              <VF value={resultados[i].valor} large />
            </div>
            <p><code>{o.expr}</code> lê-se {o.leitura}</p>
            <TruthTable expressao={o.expr} legenda={`Tabela de ${o.expr}`} destacarLinha={resultados[i].linha} />
            <p><b>{o.tabuada}</b></p>
            <p className={styles.small}>{o.exemplo} {citacao}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
