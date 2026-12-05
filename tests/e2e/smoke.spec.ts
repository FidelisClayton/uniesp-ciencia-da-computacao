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

// client:visible islands hydrate only once scrolled into view. Astro removes the `ssr` attribute of an
// <astro-island> when it hydrates, so after scrolling the whole page none may keep it, and none may be empty.
// One viewport and theme per route: hydration does not depend on them.
for (const route of routes(dist)) {
  test(`${route} hidrata todas as ilhas`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(route);
    await page.evaluate(async () => {
      // islands inside a closed <details> are never visible, so open them first
      document.querySelectorAll('details').forEach((d) => (d.open = true));
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.6) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      scrollTo(0, document.documentElement.scrollHeight);
    });
    await expect.poll(() => page.locator('astro-island[ssr]').count(), { timeout: 10_000 }).toBe(0);
    const vazias = await page.evaluate(() =>
      [...document.querySelectorAll('astro-island')].filter((i) => i.innerHTML.trim() === '').map((i) => i.getAttribute('component-export')),
    );
    expect(vazias).toEqual([]);
    expect(errors).toEqual([]);
  });
}
