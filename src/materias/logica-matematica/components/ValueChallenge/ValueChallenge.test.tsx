import { fireEvent, render, screen } from '@testing-library/react';
import { boolVariables, evaluateBool, mulberry32, parseBool, randomAssignment } from '../../lib/booleana';
import { ValueChallenge } from './ValueChallenge';

const expr = '!(B+!D)·[(B·!C)+!(A+!D)]';

test('a fixed seed gives the same values and the right answer', () => {
  const env = randomAssignment(boolVariables(parseBool(expr)), mulberry32(7));
  const want = evaluateBool(parseBool(expr), env);
  const onAnswer = vi.fn();
  render(<ValueChallenge expr={expr} rng={mulberry32(7)} onAnswer={onAnswer} />);
  for (const [v, b] of Object.entries(env)) expect(screen.getByText(`${v}=${b}`)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: `S = ${want}` }));
  expect(onAnswer).toHaveBeenCalledWith(env, true);
  expect(screen.getByText('Certo.')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: new RegExp(`^S = ${want}\\s*\\(resposta certa\\)`) })).toBeDisabled();
});

test('a wrong answer is explained and marked', () => {
  const env = randomAssignment(['A', 'B'], mulberry32(5));
  const want = evaluateBool(parseBool('A·B'), env);
  render(<ValueChallenge expr="A·B" rng={mulberry32(5)} />);
  fireEvent.click(screen.getByRole('button', { name: `S = ${1 - want}` }));
  expect(screen.getByText('Ainda não.')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: new RegExp(`^S = ${1 - want}\\s*\\(sua resposta\\)`) })).toBeInTheDocument();
});

test('"Outro desafio" draws the next values from the same generator; fixed values hide it', () => {
  const rng = mulberry32(9);
  const first = randomAssignment(['A', 'B', 'C', 'D'], mulberry32(9));
  const check = mulberry32(9);
  randomAssignment(['A', 'B', 'C', 'D'], check);
  const second = randomAssignment(['A', 'B', 'C', 'D'], check);
  render(<ValueChallenge expr="A·B+C·D" rng={rng} />);
  expect(screen.getByText(`A=${first.A}`)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Outro desafio' }));
  expect(screen.getByText(`B=${second.B}`)).toBeInTheDocument();
});

test('fixed values show no re-roll button', () => {
  render(<ValueChallenge expr="A·B" values={{ A: 1, B: 0 }} />);
  expect(screen.queryByRole('button', { name: 'Outro desafio' })).toBeNull();
  expect(screen.getByText('A=1')).toBeInTheDocument();
});
