import { readFileSync } from 'node:fs';
import { builtHtml } from './helpers';

/** Left-out items of AGENTS.md ("Content principles"), each with a known-bad sample. Later tasks extend this list. */
const PROIBIDOS_COM_AMOSTRA: [RegExp, string][] = [
  [/\b20\d\d\.[12]\b/, 'Semestre 2026.2'],
  [/reposi[cç][aã]o/i, 'Prova de Reposição'],
  [/avalia[cç][aã]o\s*0?\d/i, 'Avaliação 02'],
  [/classroom\.google/i, 'https://classroom.google.com/c/abc'],
  [/n[aã]o foi dado em sala/i, 'Isso não foi dado em sala'],
  [/ca(i|ir) na prova/i, 'Como cai na prova'],
  [/\bprova\s*[12]\b/i, 'Prova 2'],
  [/\bunid(ade|\.)?\s*1\b/i, 'Revisão da unidade 1'],
  [/\bem \d+ dias\b/i, 'Falta pouco: em 6 dias'],
];
export const PROIBIDOS: RegExp[] = PROIBIDOS_COM_AMOSTRA.map(([re]) => re);

test.each(PROIBIDOS_COM_AMOSTRA)('o padrão %s acha a sua amostra ruim', (re, amostra) => {
  expect(re.test(amostra)).toBe(true);
});

// Visible text only: scripts carry serialized props, styles carry nothing of interest.
// A block boundary becomes ¶, so a heading never runs into the next element ("Golfo de avaliação" + stage "6").
const texto = (html: string) =>
  html
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<\/(h[1-6]|p|li|td|th|div|button|figcaption)>/g, ' ¶ ')
    .replace(/<[^>]+>/g, ' ');

test('limite de bloco separa título e número, sem esconder o rótulo de prova', () => {
  const re = /avalia[cç][aã]o\s*0?\d/i;
  expect(re.test(texto('<h3>Golfo de avaliação</h3><button><span>6</span>Avaliação do estado</button>'))).toBe(false);
  expect(re.test(texto('<p>Avaliação <b>02</b></p>'))).toBe(true);
});

const arquivos = builtHtml();

test('há páginas construídas (rode pnpm build antes)', () => {
  expect(arquivos.length).toBeGreaterThan(0);
});

test.each(arquivos)('%s não tem itens deixados de fora', (arquivo) => {
  const html = readFileSync(arquivo, 'utf8');
  for (const re of PROIBIDOS) {
    // check the markup too (hrefs such as classroom.google.com), not only the text
    expect({ re: String(re), achou: re.exec(html)?.[0] ?? re.exec(texto(html))?.[0] }).toEqual({ re: String(re), achou: undefined });
  }
});
