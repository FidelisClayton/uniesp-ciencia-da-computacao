// Regenerates references/componentes.md from every src/materias/*/mdx.ts barrel.
// Usage (repo root): node .claude/skills/gerar-material/scripts/catalogo.mjs
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const root = process.cwd();
const out = join(root, '.claude/skills/gerar-material/references/componentes.md');
const read = (f) => readFileSync(f, 'utf8');

/** Text of the first `type|interface …Props` block (braces matched), with its JSDoc lines kept. */
function propsBlock(src) {
  const m = /^(?:export\s+)?(?:type|interface)\s+(?:Props|\w*Props)\b[^{=]*=?\s*\{/m.exec(src);
  if (!m) return null;
  let depth = 0;
  for (let i = m.index + m[0].length - 1; i < src.length; i++) {
    if (src[i] === '{') depth++;
    if (src[i] === '}' && --depth === 0) return src.slice(m.index, i + 1);
  }
  return null;
}

/** Props as bullets: `name?: type` plus its comment. Handles multi-line JSDoc and several props on one line. */
function propsLines(block) {
  const body = block.slice(block.indexOf('{') + 1, -1);
  const lines = [];
  let doc = '';
  let i = 0;
  while (i < body.length) {
    if (/\s/.test(body[i])) { i++; continue; }
    if (body.startsWith('/**', i)) {
      const end = body.indexOf('*/', i);
      doc = body.slice(i + 3, end).replace(/^\s*\*\s?/gm, '').replace(/\s+/g, ' ').trim();
      i = end + 2;
      continue;
    }
    if (body.startsWith('//', i)) { const e = body.indexOf('\n', i); doc = body.slice(i + 2, e < 0 ? undefined : e).trim(); i = e < 0 ? body.length : e; continue; }
    let depth = 0;
    let j = i;
    for (; j < body.length; j++) {
      const c = body[j];
      if ('{(<['.includes(c) && !(c === '<' && body[j - 1] === '=')) depth++;
      else if ('})>]'.includes(c) && !(c === '>' && body[j - 1] === '=')) depth--;
      else if ((c === ';' || c === ',' || c === '\n') && depth <= 0) break;
    }
    const decl = body.slice(i, j).replace(/\s+/g, ' ').trim();
    if (decl) lines.push(`  - \`${decl}\`${doc ? ` — ${doc}` : ''}`);
    doc = '';
    i = j + 1;
  }
  return lines.join('\n');
}

/** One-line purpose: the JSDoc right above the component, else the file's top JSDoc (before any `type Props`). */
function purpose(src, name) {
  const above = new RegExp(`/\\*\\*((?:(?!\\*/)[\\s\\S])*)\\*/\\s*export\\s+(?:default\\s+)?(?:function|const)\\s+${name}\\b`).exec(src);
  const propsAt = src.search(/^(?:export\s+)?(?:type|interface)\s+\w*Props\b/m);
  const top = [...src.matchAll(/^\/\*\*((?:(?!\*\/)[\s\S])*)\*\//gm)].find((x) => propsAt < 0 || x.index < propsAt);
  const raw = (above ?? top)?.[1] ?? '';
  return raw.replace(/^\s*\*\s?/gm, '').replace(/\s+/g, ' ').trim().split(/(?<=\.)\s/)[0] || 'No source comment; the story title and props say what it does.';
}

/** True when the file, or a component it imports (two levels deep), keeps React state: an island. */
function interactive(file, depth = 2, seen = new Set()) {
  if (seen.has(file) || !file.endsWith('.tsx')) return false;
  seen.add(file);
  const src = read(file);
  if (/\buse(State|Reducer|Effect|Ref)\b/.test(src)) return true;
  if (depth === 0) return false;
  return [...src.matchAll(/from\s+'((?:@\/|\.)[^']+)'/g)].some(([, spec]) => {
    const f = resolveFile(file, spec);
    return f && interactive(f, depth - 1, seen);
  });
}

/** Exported types documented on one line above them (Questoes' question kinds). */
const docTypes = (src) =>
  [...src.matchAll(/^\/\*\*\s*(.*?)\s*\*\/\nexport type (\w+) = (.+);$/gm)].map(([, doc, n, def]) => `  - \`${n}\` = \`${def}\` — ${doc}`);

const files = (dir) => (existsSync(dir) ? readdirSync(dir) : []);
function resolveFile(from, spec) {
  const base = spec.startsWith('@/') ? join(root, 'src', spec.slice(2)) : resolve(dirname(from), spec);
  return ['.tsx', '.astro', '/index.tsx', ''].map((e) => base + e).find((f) => existsSync(f) && !f.endsWith('/'));
}

const sections = [];
for (const m of files(join(root, 'src/materias'))) {
  const barrel = join(root, 'src/materias', m, 'mdx.ts');
  if (!existsSync(barrel)) continue;
  const rows = [];
  for (const [, names, spec] of read(barrel).matchAll(/export\s*\{([^}]+)\}\s*from\s*'([^']+)'/g)) {
    const file = resolveFile(barrel, spec);
    if (!file) { rows.push({ name: names.trim(), missing: spec }); continue; }
    const src = read(file);
    for (const n of names.split(',')) {
      const name = n.trim().split(/\s+as\s+/).pop();
      const dir = dirname(file);
      const stories = files(dir).filter((f) => f.endsWith('.stories.tsx')).map((f) => read(join(dir, f)));
      const title = stories.map((s) => /title:\s*'([^']+)'/.exec(s)?.[1]).find(Boolean);
      const exportedStories = stories.flatMap((s) => [...s.matchAll(/export const (\w+)\s*[:=]/g)].map((x) => x[1]));
      const block = propsBlock(src);
      rows.push({
        name,
        shared: spec.startsWith('@/'),
        purpose: purpose(src, name),
        client: interactive(file),
        types: docTypes(src),
        props: block ? propsLines(block) : file.endsWith('.astro') ? '  - see `interface Props` in the .astro file' : '  - none',
        title,
        exportedStories,
        path: file.slice(root.length + 1),
      });
    }
  }
  sections.push({ m, rows });
}

const lines = [
  '# MDX components',
  '',
  '<!-- Generated by scripts/catalogo.mjs from src/materias/*/mdx.ts. Do not edit; rerun the script. -->',
  '',
  'Import only from the subject barrel (`@/materias/<materia>/mdx`). **Directive** is a heuristic: "client:visible" means the component, or one it imports, keeps React state. Without the directive an island still renders its static first state; add it whenever the student should interact. Confirm in the story when unsure. Props marked with `?` are optional.',
  '',
];
for (const { m, rows } of sections) {
  lines.push(`## ${m}`, '');
  for (const r of rows) {
    if (r.missing) { lines.push(`### ${r.name}`, '', `Barrel path \`${r.missing}\` did not resolve.`, ''); continue; }
    lines.push(
      `### ${r.name}${r.shared ? ' (shared)' : ''}`,
      '',
      `${r.purpose}`,
      '',
      `- **Directive:** ${r.client ? '`client:visible` (island: static HTML without it)' : 'none (static)'}`,
      `- **Story:** ${r.title ?? 'none'}${r.exportedStories.length ? ` (${r.exportedStories.join(', ')})` : ''}`,
      `- **File:** \`${r.path}\``,
      '- **Props:**',
      r.props,
      ...(r.types.length ? ['- **Item kinds (exported types):**', ...r.types] : []),
      '',
    );
  }
}
writeFileSync(out, lines.join('\n'));
console.log(`wrote ${out}: ${sections.map((s) => `${s.m} ${s.rows.length}`).join(', ')} components`);
