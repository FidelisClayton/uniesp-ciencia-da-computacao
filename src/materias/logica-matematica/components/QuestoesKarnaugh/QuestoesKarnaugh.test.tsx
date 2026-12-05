import { fireEvent, render, screen } from '@testing-library/react';
import { QuestoesKarnaugh, toQuizItem } from './QuestoesKarnaugh';

test('the right option is the engine expression, wherever it is placed', () => {
  const it = toQuizItem({ src: 's', n: 3, ones: [2, 3, 6, 7, 5], errados: ['A+B', 'C'], posicao: 1 });
  expect(it.o[it.a]).toBe('B + A · C');
  expect(it.a).toBe(1);
  expect(toQuizItem({ src: 's', n: 2, ones: [1, 2], errados: ['A+B', 'A·B'], posicao: 1 }).o[1]).toBe('!A · B + A · !B');
});

test('counts the groups of the map', () => {
  expect(toQuizItem({ src: 's', n: 3, ones: [1, 5, 4, 7, 6], contar: true }).a).toBe(1);
});

test('the term of a group comes from the engine', () => {
  const it = toQuizItem({ src: 's', n: 4, ones: [3, 4, 5, 8, 9, 10, 11, 15], celulas: [3, 11], errados: ['A·C·D', 'B·C·D'] });
  expect(it.o[it.a]).toBe('!B · C · D');
});

test('a key that disagrees with the engine, a wrong option equal to the answer or a made-up group fails the build', () => {
  expect(() => toQuizItem({ src: 's', n: 2, ones: [0, 2], errados: ['A'], gabarito: 'B' })).toThrow();
  expect(() => toQuizItem({ src: 's', n: 2, ones: [0, 2], errados: ['!B', 'A'] })).toThrow(/equivalente/);
  expect(() => toQuizItem({ src: 's', n: 3, ones: [0, 2, 4, 6], celulas: [0, 2], errados: ['A'] })).toThrow(/não formam/);
});

test('plain items pass through, so a quiz can mix them with maps', () => {
  expect(toQuizItem({ src: 's', q: 'q', o: ['0', '1'], a: 1 }).a).toBe(1);
});

test('shows the citation before and after answering', () => {
  render(<QuestoesKarnaugh itens={[{ src: 'Aula 09, vídeo', n: 2, ones: [2, 3], errados: ['B', 'A·B'] }]} />);
  expect(screen.getByText('Aula 09, vídeo')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'A' }));
  expect(screen.getByText('Aula 09, vídeo')).toBeInTheDocument();
});

test('Gray order, cell position and group size come from the engine', () => {
  expect(toQuizItem({ src: 's', q: 'q', ordem: 2, o: ['00 01 10 11', '00 01 11 10'] }).a).toBe(1);
  expect(toQuizItem({ src: 's', q: 'q', n: 3, onde: 6, o: ['linha A = 0, coluna 10', 'linha A = 1, coluna 10'] }).a).toBe(1);
  expect(toQuizItem({ src: 's', q: 'q', n: 3, tamanho: 4, o: ['1', '2', '3'] }).a).toBe(0);
  expect(toQuizItem({ src: 's', q: 'q', n: 4, tamanho: 2, o: ['2', '3'] }).a).toBe(1);
  expect(() => toQuizItem({ src: 's', q: 'q', n: 3, tamanho: 4, o: ['1', '2'], gabarito: '2' })).toThrow();
  expect(() => toQuizItem({ src: 's', q: 'q', ordem: 2, o: ['00 01 11 10'], gabarito: '00 01 10 11' })).toThrow();
});

test('boolean kinds of Questoes sit in the same quiz', () => {
  expect(toQuizItem({ src: 's', valor: '!(A·B)', entradas: { A: 1, B: 1 }, o: ['0', '1'], q: 'q', gabarito: 0 }).a).toBe(0);
});
