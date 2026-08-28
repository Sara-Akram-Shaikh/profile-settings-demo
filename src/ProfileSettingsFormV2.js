import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const BIO_MAX_LENGTH = 280;

export const profileSettingsSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Full name must be at least 2 characters'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email'),
  bio: z
    .string()
    .max(BIO_MAX_LENGTH, `Bio must be ${BIO_MAX_LENGTH} characters or fewer`),
  password: z.string().refine(
    (value) =>
      value === '' || (value.length >= 8 && /\d/.test(value)),
    {
      message:
        'Password must be at least 8 characters and include a number',
    }
  ),
});

const defaultValues = {
  fullName: '',
  email: '',
  bio: '',
  password: '',
};

function FieldError({ id, message }) {
  if (!message) {
    return null;
  }

  return (
    <p id={id} role="alert">
      {message}
    </p>
  );
}

export default function ProfileSettingsFormV2() {
  const [submitted, setSubmitted] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSettingsSchema),
    defaultValues,
    mode: 'onSubmit',
  });

  const onSubmit = (data) => {
    console.log(data);
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h1>Profile settings</h1>

      {submitted && (
        <p role="status">Your profile settings have been saved.</p>
      )}

      <div>
        <label htmlFor="fullName">Full name</label>
        <Controller
          name="fullName"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              id="fullName"
              type="text"
              autoComplete="name"
              aria-invalid={errors.fullName ? 'true' : 'false'}
              aria-describedby={
                errors.fullName ? 'fullName-error' : undefined
              }
            />
          )}
        />
        <FieldError id="fullName-error" message={errors.fullName?.message} />
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              id="email"
              type="email"
              autoComplete="email"
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
          )}
        />
        <FieldError id="email-error" message={errors.email?.message} />
      </div>

      <div>
        <label htmlFor="bio">Bio</label>
        <Controller
          name="bio"
          control={control}
          render={({ field }) => {
            const describedBy = [
              errors.bio ? 'bio-error' : null,
              'bio-count',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <>
                <textarea
                  {...field}
                  id="bio"
                  rows={4}
                  maxLength={BIO_MAX_LENGTH}
                  aria-invalid={errors.bio ? 'true' : 'false'}
                  aria-describedby={describedBy}
                />
                <p id="bio-count">
                  {field.value.length}/{BIO_MAX_LENGTH} characters
                </p>
              </>
            );
          }}
        />
        <FieldError id="bio-error" message={errors.bio?.message} />
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <p id="password-hint">
          Leave blank to keep your current password. To change it, use at
          least 8 characters and include a number.
        </p>
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              id="password"
              type="password"
              autoComplete="new-password"
              aria-invalid={errors.password ? 'true' : 'false'}
              aria-describedby={
                errors.password
                  ? 'password-hint password-error'
                  : 'password-hint'
              }
            />
          )}
        />
        <FieldError id="password-error" message={errors.password?.message} />
      </div>

      <button type="submit">Save settings</button>
    </form>
  );
}
