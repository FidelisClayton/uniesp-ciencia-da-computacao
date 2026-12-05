import { act, render, screen } from '@testing-library/react';
import { JumpBar } from './JumpBar';

let cb: IntersectionObserverCallback;
beforeEach(() => {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(c: IntersectionObserverCallback) {
        cb = c;
      }
      observe() {}
      disconnect() {}
    },
  );
});
afterEach(() => vi.unstubAllGlobals());

test('renders links and marks the visible section', () => {
  document.body.insertAdjacentHTML('beforeend', '<section id="aula-02"></section>');
  render(
    <JumpBar
      items={[
        { href: '#aula-01', label: '01', aria: 'Aula 01' },
        { href: '#aula-02', label: '02', aria: 'Aula 02' },
      ]}
    />,
  );
  expect(screen.getAllByRole('link')).toHaveLength(2);
  expect(screen.getByRole('link', { name: /^02/ })).not.toHaveAttribute('aria-current');
  act(() => cb([{ isIntersecting: true, target: document.getElementById('aula-02')! } as unknown as IntersectionObserverEntry], {} as IntersectionObserver));
  expect(screen.getByRole('link', { name: /^02/ })).toHaveAttribute('aria-current', 'true');
  expect(screen.getByRole('link', { name: /^01/ })).not.toHaveAttribute('aria-current');
});
