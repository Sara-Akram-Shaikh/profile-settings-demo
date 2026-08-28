import { z } from 'zod';

export const TIMEZONES = [
  'Pacific/Honolulu',
  'America/Los_Angeles',
  'America/Denver',
  'America/Chicago',
  'America/New_York',
  'Europe/London',
  'Europe/Paris',
  'Asia/Karachi',
  'Asia/Kolkata',
  'Asia/Tokyo',
  'Australia/Sydney',
];

export const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'ur', label: 'Urdu' },
];

const optionalUrl = z
  .string()
  .trim()
  .refine((value) => value === '' || /^https?:\/\/.+/i.test(value), {
    message: 'Enter a valid URL starting with http:// or https://',
  });

export const profileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(80, 'Name must be 80 characters or fewer'),
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters')
    .max(24, 'Username must be 24 characters or fewer')
    .regex(/^[a-zA-Z0-9_]+$/, 'Use only letters, numbers, and underscores'),
  email: z.string().trim().email('Enter a valid email address'),
  bio: z.string().max(280, 'Bio must be 280 characters or fewer'),
  location: z.string().max(80, 'Location must be 80 characters or fewer'),
  website: optionalUrl,
  timezone: z.string().min(1, 'Choose a timezone'),
  language: z.string().min(1, 'Choose a language'),
  emailNotifications: z.boolean(),
  productUpdates: z.boolean(),
});

export const defaultProfile = {
  fullName: 'Sara Khan',
  username: 'sarak',
  email: 'sara@example.com',
  bio: 'Student exploring product design and frontend development.',
  location: 'Karachi, Pakistan',
  website: '',
  timezone: 'Asia/Karachi',
  language: 'en',
  emailNotifications: true,
  productUpdates: false,
};
