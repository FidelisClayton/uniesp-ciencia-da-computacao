import { act, render, screen } from '@testing-library/react';
import { PartsNav } from './PartsNav';

let cb: IntersectionObserverCallback;
beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', class { constructor(c: IntersectionObserverCallback) { cb = c; } observe() {} disconnect() {} });
});
afterEach(() => vi.unstubAllGlobals());

test('links back and marks the visible section', () => {
  document.body.insertAdjacentHTML('beforeend', '<section id="b"></section>');
  render(<PartsNav home={{ href: '/m/', label: 'Matéria' }} items={[{ href: '#a', label: 'A' }, { href: '#b', label: 'B' }]} />);
  expect(screen.getByRole('link', { name: /Matéria/ })).toHaveAttribute('href', '/m/');
  act(() => cb([{ isIntersecting: true, target: document.getElementById('b')! } as unknown as IntersectionObserverEntry], {} as IntersectionObserver));
  expect(screen.getByRole('link', { name: 'B' })).toHaveAttribute('aria-current', 'true');
  expect(screen.getByRole('link', { name: 'A' })).not.toHaveAttribute('aria-current');
});
