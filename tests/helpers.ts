import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

export const dist = join(process.cwd(), 'dist');

/** Every built HTML file, except Storybook's. */
export function builtHtml(dir = dist): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === 'storybook' ? [] : builtHtml(p);
    return name.endsWith('.html') ? [p] : [];
  });
}
