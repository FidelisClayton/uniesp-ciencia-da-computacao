test('node environment runs', () => {
  expect(typeof window).toBe('undefined');
});
