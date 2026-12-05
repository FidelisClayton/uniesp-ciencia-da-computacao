import { definePreview } from '@storybook/react-vite';
import type { Decorator } from '@storybook/react-vite';
import '../src/styles/tokens.css';
import '../src/styles/global.css';

const withTheme: Decorator = (Story, context) => {
  const tema = context.globals.tema ?? 'sistema';
  const root = document.documentElement;
  if (tema === 'sistema') root.removeAttribute('data-theme');
  else root.dataset.theme = tema === 'claro' ? 'light' : 'dark';
  document.body.style.background = 'var(--bg)';
  return <Story />;
};

export default definePreview({
  decorators: [withTheme],
  globalTypes: {
    tema: {
      description: 'Tema',
      toolbar: {
        title: 'Tema',
        icon: 'circlehollow',
        dynamicTitle: true,
        items: [
          { value: 'claro', title: 'Claro' },
          { value: 'escuro', title: 'Escuro' },
          { value: 'sistema', title: 'Sistema' },
        ],
      },
    },
  },
  initialGlobals: { tema: 'sistema' },
  parameters: {
    layout: 'padded',
    backgrounds: { disabled: true },
    viewport: {
      options: {
        iphone: { name: 'iPhone 390×844', styles: { width: '390px', height: '844px' } },
        android: { name: 'Android 360×800', styles: { width: '360px', height: '800px' } },
        desktop: { name: 'Desktop 1440×900', styles: { width: '1440px', height: '900px' } },
      },
    },
  },
});
