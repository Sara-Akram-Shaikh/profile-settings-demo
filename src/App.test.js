import { render, screen } from '@testing-library/react';
import App from './App';

test('renders profile settings form', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /profile settings/i })
  ).toBeInTheDocument();
});
