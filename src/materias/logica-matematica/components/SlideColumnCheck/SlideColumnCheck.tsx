import { Quiz, type QuizItem } from '@/components/Quiz/Quiz';
import { checkColumn, format, parse } from '../../lib/proposicional';
import { TruthTable } from '../TruthTable/TruthTable';
import styles from './SlideColumnCheck.module.css';

type Spec = {
  /** the proposition of the slide's table */
  expressao: string;
  /** last column printed on the slide, top to bottom: "VVVF" */
  ultimaColuna: string;
  /** citation only ("Aula 04, exercício 3") */
  citacao: string;
  /** rows in the slide's order, when it is not the class order: one array of 1/0 per row, for the sorted variables */
  ordemLinhas?: (0 | 1)[][];
  /** the slide's own key: is the printed column right? Without it, the computed table decides */
  gabarito?: boolean;
};

const letras = (b: boolean[]) => b.map((x) => (x ? 'V' : 'F')).join(' ');

/** The Quiz item of one such exercise, to mix into a larger Quiz. */
export function slideColumnItem({ expressao, ultimaColuna, citacao, ordemLinhas, gabarito }: Spec): QuizItem {
  const e = parse(expressao);
  const c = checkColumn(e, ultimaColuna, ordemLinhas);
  const certo = !c.differ.some(Boolean);
  if (gabarito !== undefined && gabarito !== certo) throw new Error(`SlideColumnCheck: ${expressao}: a tabela dá ${certo ? 'Certo' : 'Errado'}, o gabarito diz ${gabarito ? 'Certo' : 'Errado'}`);
  const linhas = ordemLinhas ? c.envs : undefined;
  const erros = c.differ.flatMap((d, i) =>
    d ? [`linha ${i + 1} (${c.vars.map((v) => `${v} = ${c.envs[i][v] ? 'V' : 'F'}`).join(', ')}): o slide traz ${c.given[i] ? 'V' : 'F'}, o certo é ${c.correct[i] ? 'V' : 'F'}`] : [],
  );
  return {
    q: (
      <div className={styles.bloco}>
        <span>Preencha a tabela de <code>{format(e)}</code> e confira: a última coluna corresponde à tabela-verdade dessa proposição?</span>
        {c.reordered && <p className={styles.nota}>As linhas estão na ordem do slide, diferente da ordem da aula.</p>}
        <p className={styles.nota}>Última coluna no slide, de cima para baixo: <code>{letras(c.given)}</code></p>
        <TruthTable expressao={e} linhas={linhas} resultado={c.given} soResultado legenda="Tabela do slide" />
      </div>
    ),
    o: ['Certo', 'Errado'],
    a: certo ? 0 : 1,
    why: (
      <div className={styles.bloco}>
        <span>{certo ? 'A coluna do slide está certa.' : <>A coluna correta é <code>{letras(c.correct)}</code>. Difere em: {erros.join('; ')}.</>}</span>
        <TruthTable expressao={e} linhas={linhas} destacarLinha={c.differ.flatMap((d, i) => (d ? [i] : []))} legenda="Tabela calculada" />
      </div>
    ),
    src: citacao,
  };
}

/** Aula 04, exercícios 3 a 6: "Última coluna no slide", the computed table and a Certo/Errado question. */
export function SlideColumnCheck(props: Spec) {
  return <Quiz items={[slideColumnItem(props)]} label="Exercício" />;
}
