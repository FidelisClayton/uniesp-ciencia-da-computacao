import { fireEvent, render, screen } from '@testing-library/react';
import { PadroesDeMenu } from './PadroesDeMenu';

test('chips switch the pattern and cite the slide', () => {
  render(<PadroesDeMenu />);
  expect(screen.getByText('Aula 03, slide 12')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'FLOATING ACTION BUTTON' }));
  expect(screen.getByText('Aula 03, slide 13')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'FLOATING ACTION BUTTON' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText('All Notes')).toBeInTheDocument();
});

test('hamburger opens and closes the drawer', () => {
  render(<PadroesDeMenu />);
  const burger = screen.getByRole('button', { name: 'Abrir menu' });
  expect(burger).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(burger);
  expect(burger).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(screen.getByRole('button', { name: 'Fechar menu' }));
  expect(burger).toHaveAttribute('aria-expanded', 'false');
});

test('tab bar switches the selected tab and title', () => {
  render(<PadroesDeMenu inicial="tabbar" />);
  fireEvent.click(screen.getByRole('tab', { name: 'Settings' }));
  expect(screen.getByRole('tab', { name: 'Settings' })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'false');
});

test('full-screen stripe enlarges on tap', () => {
  render(<PadroesDeMenu inicial="cheia" />);
  const auto = screen.getByRole('button', { name: 'AUTO' });
  expect(auto).toHaveAttribute('aria-pressed', 'false');
  fireEvent.click(auto);
  expect(auto).toHaveAttribute('aria-pressed', 'true');
});

test('scroll row shows the slide labels', () => {
  render(<PadroesDeMenu inicial="rolagem" />);
  for (const l of ['mobile navigation', 'ALL', 'IMAGES', 'VIDEOS', 'NEWS', 'MAP']) expect(screen.getByText(l)).toBeInTheDocument();
});
