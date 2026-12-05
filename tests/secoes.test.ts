import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { dist } from './helpers';

// Every `secoes[].id` of an aula must be an element id in its built page: the subject page links to them.
const content = join(process.cwd(), 'content');
const aulas = readdirSync(content).flatMap((materia) => {
  const dir = join(content, materia, 'aulas');
  try {
    return readdirSync(dir).filter((f) => f.endsWith('.mdx')).map((f) => ({ materia, file: join(dir, f), page: f.replace(/\.mdx$/, '') }));
  } catch {
    return [];
  }
});

test.each(aulas)('$materia/$page: cada seção existe na página', ({ materia, file, page }) => {
  const front = parse(readFileSync(file, 'utf8').split(/^---$/m)[1]) as { secoes: { id: string }[] };
  const html = readFileSync(join(dist, materia, page, 'index.html'), 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  expect(front.secoes.filter((s) => !ids.has(s.id)).map((s) => s.id)).toEqual([]);
});
