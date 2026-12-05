import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://fidelisclayton.github.io',
  base: '/uniesp-ciencia-da-computacao',
  output: 'static',
  integrations: [mdx(), react()],
});
