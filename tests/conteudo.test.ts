import { readFileSync } from 'node:fs';
import { builtHtml } from './helpers';

/** Left-out items of AGENTS.md ("Content principles"). Later tasks extend this list. */
export const PROIBIDOS: RegExp[] = [
  /\b20\d\d\.[12]\b/,
  /reposi[cç][aã]o/i,
  /avalia[cç][aã]o\s*0?\d/i,
  /classroom\.google/i,
  /n[aã]o foi dado em sala/i,
  /ca(i|ir) na prova/i,
  /\bprova\s*[12]\b/i,
  /\bunid(ade|\.)?\s*1\b/i,
  /\bem \d+ dias\b/i,
];

// Visible text only: scripts carry serialized props, styles carry nothing of interest.
const texto = (html: string) =>
  html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');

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
