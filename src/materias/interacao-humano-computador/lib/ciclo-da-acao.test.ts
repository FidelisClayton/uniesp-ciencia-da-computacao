import { ETAPAS, GOLFOS, etapa, etapasDoGolfo } from './ciclo-da-acao';

// content/interacao-humano-computador/fontes/aula-06.md, slides 31 and 32
test('stage names and order follow slide 32, execution then evaluation', () => {
  expect(ETAPAS.map((e) => e.nome)).toEqual([
    'Formação da intenção',
    'Especificação da sequência de ações',
    'Execução da ação',
    'Percepção do estado',
    'Interpretação do estado',
    'Avaliação do estado',
  ]);
  expect(ETAPAS.map((e) => e.golfo)).toEqual(['execucao', 'execucao', 'execucao', 'avaliacao', 'avaliacao', 'avaliacao']);
  expect(ETAPAS.map((e) => e.n)).toEqual([1, 2, 3, 4, 5, 6]);
});

test('gulf definitions and questions follow slides 30 and 32', () => {
  expect(GOLFOS.execucao.definicao).toBe('Distância entre intenção e ação possível');
  expect(GOLFOS.avaliacao.definicao).toBe('Dificuldade de entender o resultado');
  expect(GOLFOS.execucao.perguntas).toEqual(['Como isto funciona?', 'O que posso fazer?']);
  expect(GOLFOS.avaliacao.perguntas).toEqual(['O que aconteceu?', 'É o que eu esperava?']);
});

test('examples are the book-search sentences of slide 31', () => {
  expect(etapa(1).exemplo).toBe('Quero procurar a referência completa do livro "Human-Computer Interaction", editado por J. Preece.');
  expect(etapa(4).exemplo).toBe('Apareceu uma nova tela com dados de livro.');
  expect(etapa(6).exemplo).toBe('Encontrei as informações que eu queria. Completei a tarefa com sucesso.');
});

test('lanes: execution goes down (1 to 3), evaluation comes back up (6 to 4)', () => {
  expect(etapasDoGolfo('execucao').map((e) => e.n)).toEqual([1, 2, 3]);
  expect(etapasDoGolfo('avaliacao').map((e) => e.n)).toEqual([6, 5, 4]);
  expect(() => etapa(7)).toThrow();
});
