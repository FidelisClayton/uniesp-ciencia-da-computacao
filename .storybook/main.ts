import { defineMain } from '@storybook/react-vite/node';

export default defineMain({
  framework: '@storybook/react-vite',
  core: { disableTelemetry: true },
  stories: ['../src/**/*.stories.tsx'],
  async viteFinal(config) {
    const { mergeConfig } = await import('vite');
    return mergeConfig(config, { resolve: { alias: { '@': new URL('../src', import.meta.url).pathname } } });
  },
});
