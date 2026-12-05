import { render, screen } from '@testing-library/react';
import { LinkRows } from './LinkRows';

test('external links open in a new tab with rel', () => {
  render(
    <LinkRows
      items={[
        { href: '#a', label: 'Interno', sub: 'descrição' },
        { href: 'https://youtu.be/x', label: 'Vídeo', external: true },
      ]}
    />,
  );
  const ext = screen.getByRole('link', { name: /Vídeo/ });
  expect(ext).toHaveAttribute('target', '_blank');
  expect(ext).toHaveAttribute('rel', 'noopener noreferrer');
  const int = screen.getByRole('link', { name: /Interno/ });
  expect(int).not.toHaveAttribute('target');
  expect(int).toHaveTextContent('descrição');
});
