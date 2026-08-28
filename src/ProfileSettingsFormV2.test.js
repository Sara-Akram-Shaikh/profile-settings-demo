import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProfileSettingsFormV2 from './ProfileSettingsFormV2';

async function fillAndSubmit({
  fullName = 'Sara Example',
  email = 'sara@example.com',
  bio,
  password,
} = {}) {
  if (fullName !== undefined) {
    await userEvent.clear(screen.getByLabelText(/full name/i));
    if (fullName !== '') {
      await userEvent.type(screen.getByLabelText(/full name/i), fullName);
    }
  }

  if (email !== undefined) {
    await userEvent.clear(screen.getByLabelText(/^email$/i));
    if (email !== '') {
      await userEvent.type(screen.getByLabelText(/^email$/i), email);
    }
  }

  if (bio !== undefined && bio !== '') {
    await userEvent.type(screen.getByLabelText(/bio/i), bio);
  }

  if (password !== undefined && password !== '') {
    await userEvent.type(screen.getByLabelText(/^password$/i), password);
  }

  await userEvent.click(screen.getByRole('button', { name: /save settings/i }));
}

beforeEach(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  console.log.mockRestore();
});

test('shows error when email is invalid', async () => {
  render(<ProfileSettingsFormV2 />);

  await fillAndSubmit({ email: 'not-an-email' });

  const emailInput = screen.getByLabelText(/^email$/i);
  const error = await screen.findByText(/please enter a valid email/i);

  expect(error).toBeInTheDocument();
  expect(emailInput).toHaveAttribute('aria-invalid', 'true');
  expect(emailInput).toHaveAttribute('aria-describedby', 'email-error');
  expect(error).toHaveAttribute('id', 'email-error');
});

test('shows error when full name is too short', async () => {
  render(<ProfileSettingsFormV2 />);

  await fillAndSubmit({ fullName: 'A' });

  const nameInput = screen.getByLabelText(/full name/i);
  const error = await screen.findByText(
    /full name must be at least 2 characters/i
  );

  expect(error).toBeInTheDocument();
  expect(nameInput).toHaveAttribute('aria-invalid', 'true');
  expect(nameInput).toHaveAttribute('aria-describedby', 'fullName-error');
  expect(error).toHaveAttribute('id', 'fullName-error');
});

test('shows error when password is set but under 8 characters or missing a number', async () => {
  render(<ProfileSettingsFormV2 />);

  await fillAndSubmit({ password: 'short' });

  const passwordInput = screen.getByLabelText(/^password$/i);
  const shortError = await screen.findByText(
    /password must be at least 8 characters and include a number/i
  );

  expect(shortError).toBeInTheDocument();
  expect(passwordInput).toHaveAttribute('aria-invalid', 'true');
  expect(passwordInput.getAttribute('aria-describedby')).toContain(
    'password-error'
  );

  await userEvent.clear(passwordInput);
  await userEvent.type(passwordInput, 'longpassword');
  await userEvent.click(screen.getByRole('button', { name: /save settings/i }));

  const missingNumberError = await screen.findByText(
    /password must be at least 8 characters and include a number/i
  );
  expect(missingNumberError).toBeInTheDocument();
  expect(passwordInput).toHaveAttribute('aria-invalid', 'true');
});

test('submits successfully with valid data', async () => {
  render(<ProfileSettingsFormV2 />);

  const validData = {
    fullName: 'Sara Example',
    email: 'sara@example.com',
    bio: 'Hello from my profile.',
    password: 'secret123',
  };

  await fillAndSubmit(validData);

  await waitFor(() => {
    expect(
      screen.getByText(/your profile settings have been saved/i)
    ).toBeInTheDocument();
  });

  expect(console.log).toHaveBeenCalledWith(validData);
});
