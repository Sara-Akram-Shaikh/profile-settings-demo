import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

beforeEach(() => {
  window.localStorage.clear();
});

test('renders the profile settings form', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /profile settings/i })).toBeInTheDocument();
  expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /save changes/i })).toBeDisabled();
});

test('shows validation errors for invalid email and username', async () => {
  render(<App />);

  await userEvent.clear(screen.getByLabelText(/full name/i));
  await userEvent.type(screen.getByLabelText(/username/i), '!!');
  await userEvent.clear(screen.getByRole('textbox', { name: /^email$/i }));
  await userEvent.type(screen.getByRole('textbox', { name: /^email$/i }), 'not-an-email');
  await userEvent.click(screen.getByRole('button', { name: /save changes/i }));

  expect(await screen.findByText(/name must be at least 2 characters/i)).toBeInTheDocument();
  expect(screen.getByText(/use only letters, numbers, and underscores/i)).toBeInTheDocument();
  expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();
});

test('saves valid profile changes', async () => {
  render(<App />);

  const nameInput = screen.getByLabelText(/full name/i);
  await userEvent.clear(nameInput);
  await userEvent.type(nameInput, 'Sara Ahmed');
  await userEvent.click(screen.getByRole('button', { name: /save changes/i }));

  expect(await screen.findByText(/profile saved/i)).toBeInTheDocument();
  expect(JSON.parse(window.localStorage.getItem('profile-settings')).fullName).toBe(
    'Sara Ahmed'
  );
});
