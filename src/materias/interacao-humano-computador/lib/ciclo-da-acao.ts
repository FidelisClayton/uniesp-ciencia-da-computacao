/** Aula 06, slides 31 and 32: the six stages of the action cycle and the two gulfs. */
export type GolfoId = 'execucao' | 'avaliacao';

export type Golfo = { id: GolfoId; nome: string; definicao: string; perguntas: [string, string] };
export type Etapa = { n: number; nome: string; golfo: GolfoId; exemplo: string };

export const GOLFOS: Record<GolfoId, Golfo> = {
  execucao: {
    id: 'execucao',
    nome: 'Golfo de execução',
    definicao: 'Distância entre intenção e ação possível',
    perguntas: ['Como isto funciona?', 'O que posso fazer?'],
  },
  avaliacao: {
    id: 'avaliacao',
    nome: 'Golfo de avaliação',
    definicao: 'Dificuldade de entender o resultado',
    perguntas: ['O que aconteceu?', 'É o que eu esperava?'],
  },
};

/** Cycle order: execution goes from the goals to the system, evaluation comes back. */
export const ETAPAS: readonly Etapa[] = [
  { n: 1, nome: 'Formação da intenção', golfo: 'execucao', exemplo: 'Quero procurar a referência completa do livro "Human-Computer Interaction", editado por J. Preece.' },
  { n: 2, nome: 'Especificação da sequência de ações', golfo: 'execucao', exemplo: 'Devo selecionar o comando de "busca" e entrar com os dados que eu tenho.' },
  { n: 3, nome: 'Execução da ação', golfo: 'execucao', exemplo: 'Ativo "busca" no menu, digito o nome do livro e o nome do autor nos campos e seleciono "ok".' },
  { n: 4, nome: 'Percepção do estado', golfo: 'avaliacao', exemplo: 'Apareceu uma nova tela com dados de livro.' },
  { n: 5, nome: 'Interpretação do estado', golfo: 'avaliacao', exemplo: 'Os dados apresentados correspondem à busca que eu fiz.' },
  { n: 6, nome: 'Avaliação do estado', golfo: 'avaliacao', exemplo: 'Encontrei as informações que eu queria. Completei a tarefa com sucesso.' },
];

/** Stages of one gulf in the order the diagram draws them: execution top-down, evaluation bottom-up. */
export function etapasDoGolfo(golfo: GolfoId): Etapa[] {
  const doGolfo = ETAPAS.filter((e) => e.golfo === golfo);
  return golfo === 'execucao' ? doGolfo : doGolfo.reverse();
}

export function etapa(n: number): Etapa {
  const e = ETAPAS.find((x) => x.n === n);
  if (!e) throw new Error(`Etapa ${n} não existe`);
  return e;
}
