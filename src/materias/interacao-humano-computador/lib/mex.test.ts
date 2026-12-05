import { readFileSync } from 'node:fs';
import { CONTROLAVEIS, MEX, NOTA_CONTROLAVEL, passoDe, totalPassos, visiveis } from './mex';

const norm = (s: string) => s.replace(/\*/g, '').replace(/\s+/g, ' ');
const fonte = (n: string) => norm(readFileSync(`content/interacao-humano-computador/fontes/aula-${n}.md`, 'utf8'));

test('elements come in build order, inside out', () => {
  expect(MEX.map((e) => e.nome)).toEqual(['Indivíduo', 'Artefatos', 'Interação', 'Momentos', 'Atividades', 'Contexto']);
});

test('every definition sits in the slide it cites', () => {
  const f = fonte('08');
  const slide = (n: string) => f.split(`## Slide ${n} `)[1].split('## Slide ')[0];
  for (const e of MEX) expect(slide(e.src.match(/slide (\d+)/)![1])).toContain(norm(e.definicao));
  expect(MEX.map((e) => e.src)).toEqual(['Aula 08, slide 20', 'Aula 08, slide 23', 'Aula 08, slide 24', 'Aula 08, slide 25', 'Aula 08, slide 21', 'Aula 08, slide 22']);
});

test('controllable set and note match aula 10, slide 8', () => {
  expect(CONTROLAVEIS).toEqual(['artefatos', 'interacao']);
  expect(fonte('10')).toContain(NOTA_CONTROLAVEL);
});

test('the build grows one element per step; only drawn parts can be revisited', () => {
  expect(visiveis(0)).toEqual(['individuo']);
  expect(visiveis(5)).toHaveLength(6);
  expect(passoDe('artefatos', 3)).toBe(1);
  expect(passoDe('contexto', 3)).toBeNull();
  expect(totalPassos(false)).toBe(6);
  expect(totalPassos(true)).toBe(7);
});
