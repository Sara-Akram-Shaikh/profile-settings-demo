import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  LANGUAGES,
  TIMEZONES,
  defaultProfile,
  profileSchema,
} from './profileSchema';
import './ProfileSettingsForm.css';

const STORAGE_KEY = 'profile-settings';

function loadSavedProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProfile;
    return { ...defaultProfile, ...JSON.parse(raw) };
  } catch {
    return defaultProfile;
  }
}

function initialsFromName(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p className="field-error" role="alert">
      {message}
    </p>
  );
}

export default function ProfileSettingsForm() {
  const [saved, setSaved] = useState(() => loadSavedProfile());
  const [status, setStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty, isSubmitting },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: saved,
  });

  const values = watch();

  useEffect(() => {
    if (!status) return undefined;
    const timer = window.setTimeout(() => setStatus(null), 4000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const preview = useMemo(
    () => ({
      initials: initialsFromName(values.fullName || ''),
      name: values.fullName || 'Your name',
      handle: values.username ? `@${values.username}` : '@username',
      bio: values.bio || 'Your bio will appear here.',
    }),
    [values.fullName, values.username, values.bio]
  );

  const onSubmit = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setSaved(data);
    reset(data);
    setStatus({ type: 'success', message: 'Profile saved.' });
  };

  const handleReset = () => {
    reset(saved);
    setStatus({ type: 'info', message: 'Unsaved changes discarded.' });
  };

  return (
    <div className="settings-shell">
      <aside className="profile-preview" aria-label="Profile preview">
        <div className="avatar" aria-hidden="true">
          {preview.initials}
        </div>
        <h2>{preview.name}</h2>
        <p className="handle">{preview.handle}</p>
        <p className="preview-bio">{preview.bio}</p>
        <dl className="preview-meta">
          <div>
            <dt>Location</dt>
            <dd>{values.location || 'Not set'}</dd>
          </div>
          <div>
            <dt>Timezone</dt>
            <dd>{values.timezone || 'Not set'}</dd>
          </div>
        </dl>
      </aside>

      <form className="settings-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <header className="form-header">
          <h1>Profile settings</h1>
          <p>Update how you appear across the app and how we contact you.</p>
        </header>

        <fieldset>
          <legend>Account</legend>
          <div className="field-grid">
            <label className="field">
              <span>Full name</span>
              <input
                type="text"
                autoComplete="name"
                aria-invalid={errors.fullName ? 'true' : 'false'}
                {...register('fullName')}
              />
              <FieldError message={errors.fullName?.message} />
            </label>
            <label className="field">
              <span>Username</span>
              <input
                type="text"
                autoComplete="username"
                aria-invalid={errors.username ? 'true' : 'false'}
                {...register('username')}
              />
              <FieldError message={errors.username?.message} />
            </label>
            <label className="field field-span">
              <span>Email</span>
              <input
                type="email"
                autoComplete="email"
                aria-invalid={errors.email ? 'true' : 'false'}
                {...register('email')}
              />
              <FieldError message={errors.email?.message} />
            </label>
            <label className="field field-span">
              <span>Bio</span>
              <textarea
                rows={4}
                maxLength={280}
                aria-invalid={errors.bio ? 'true' : 'false'}
                {...register('bio')}
              />
              <span className="char-count">{(values.bio || '').length}/280</span>
              <FieldError message={errors.bio?.message} />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Preferences</legend>
          <div className="field-grid">
            <label className="field">
              <span>Location</span>
              <input
                type="text"
                autoComplete="address-level2"
                {...register('location')}
              />
              <FieldError message={errors.location?.message} />
            </label>
            <label className="field">
              <span>Website</span>
              <input
                type="url"
                placeholder="https://example.com"
                autoComplete="url"
                aria-invalid={errors.website ? 'true' : 'false'}
                {...register('website')}
              />
              <FieldError message={errors.website?.message} />
            </label>
            <label className="field">
              <span>Timezone</span>
              <select {...register('timezone')}>
                {TIMEZONES.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone.replace(/_/g, ' ')}
                  </option>
                ))}
              </select>
              <FieldError message={errors.timezone?.message} />
            </label>
            <label className="field">
              <span>Language</span>
              <select {...register('language')}>
                {LANGUAGES.map((lang) => (
                  <option key={lang.value} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </select>
              <FieldError message={errors.language?.message} />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Notifications</legend>
          <label className="toggle">
            <input type="checkbox" {...register('emailNotifications')} />
            <span>
              <strong>Email notifications</strong>
              Mentions, replies, and security alerts
            </span>
          </label>
          <label className="toggle">
            <input type="checkbox" {...register('productUpdates')} />
            <span>
              <strong>Product updates</strong>
              Occasional tips and feature announcements
            </span>
          </label>
        </fieldset>

        {status && (
          <p className={`status status-${status.type}`} role="status">
            {status.message}
          </p>
        )}

        <div className="actions">
          <button type="button" className="btn-secondary" onClick={handleReset} disabled={!isDirty}>
            Discard
          </button>
          <button type="submit" className="btn-primary" disabled={!isDirty || isSubmitting}>
            {isSubmitting ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
