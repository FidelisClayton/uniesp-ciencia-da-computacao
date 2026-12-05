import { test, expect } from '@playwright/test';
import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const BASE = '/uniesp-ciencia-da-computacao';
const dist = join(process.cwd(), 'dist');

function routes(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name === 'storybook' ? [] : routes(p);
    if (name !== 'index.html') return [];
    const rel = relative(dist, dir);
    return [`${BASE}/${rel ? rel + '/' : ''}`];
  });
}

const widths = [360, 390, 1440];
const schemes = ['light', 'dark'] as const;

for (const route of routes(dist)) {
  for (const width of widths) {
    for (const scheme of schemes) {
      test(`${route} @${width} ${scheme}`, async ({ page }) => {
        const errors: string[] = [];
        page.on('pageerror', (e) => errors.push(e.message));
        page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
        await page.setViewportSize({ width, height: 900 });
        await page.emulateMedia({ colorScheme: scheme });
        await page.goto(route);
        const { scrollWidth, innerWidth } = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
        expect(errors).toEqual([]);
      });
    }
  }
}
