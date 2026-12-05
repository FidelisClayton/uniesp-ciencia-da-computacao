// Rebuilds tests/fixtures/quiz-arquivado.json from the archived site (.migracao/, gitignored).
// Unit 1: .migracao/legacy/audit/quiz.json. Unit 2: the mcq() calls of prova-2-src.html, captured in a browser.
// Run: node scripts/extrair-quiz-arquivado.mjs  (PW_CHROMIUM=/path/to/chrome if the Playwright download is blocked)
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from '@playwright/test';

const legacy = '.migracao/legacy';
const unidade1 = JSON.parse(readFileSync(`${legacy}/audit/quiz.json`, 'utf8')).flatMap((g) =>
  g.items.map((i, n) => ({ id: `${g.id}#${n + 1}`, q: i.q, o: i.o, a: i.a, why: i.why, src: i.src })),
);

const src = readFileSync(`${legacy}/prova-2-src.html`, 'utf8');
const hook = 'function mcq(el,items,win){';
if (!src.includes(hook)) throw new Error('mcq() not found in prova-2-src.html');
const patched = src.replace(hook, `${hook}(window.__Q=window.__Q||[]).push({id:el.id||el.className,items:items.map(i=>({...i}))});`);
const file = join(mkdtempSync(join(tmpdir(), 'quiz-')), 'prova-2.html');
writeFileSync(file, patched);

const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM });
const page = await browser.newPage();
await page.goto('file://' + file);
await page.waitForTimeout(500);
const unidade2 = await page.evaluate(() => {
  const strip = (h) => {
    const d = document.createElement('div');
    d.innerHTML = h;
    d.querySelectorAll('.ov').forEach((e) => { const t = e.textContent.trim(); e.replaceWith(t.length > 1 ? `¬(${t})` : `¬${t}`); });
    d.querySelectorAll('table').forEach((t) => t.replaceWith('[TABELA:' + [...t.querySelectorAll('tr')].map((r) => [...r.cells].map((c) => c.textContent.trim()).join(' ')).join(' / ') + ']'));
    return d.textContent.replace(/\s+/g, ' ').trim();
  };
  return window.__Q.flatMap((g) =>
    g.items.map((i, n) => {
      const o = (i.o || ['0', '1']).map(strip);
      return { id: `${g.id}#${n + 1}`, q: strip(i.q), o, a: i.a, why: strip(i.why || ''), src: i.src ?? null };
    }),
  );
});
await browser.close();

writeFileSync('tests/fixtures/quiz-arquivado.json', JSON.stringify([...unidade1, ...unidade2], null, 1) + '\n');
console.log(`unidade 1: ${unidade1.length} itens, unidade 2: ${unidade2.length} itens`);
