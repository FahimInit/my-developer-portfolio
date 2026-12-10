import { z } from 'zod';

export const PRODUCTION_SITE_URL = 'https://fahim-portfolio-19.vercel.app';

function sanitizeSiteUrl(raw?: string): string {
  if (!raw) return PRODUCTION_SITE_URL;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' || parsed.hostname.startsWith('127.') || parsed.hostname === '0.0.0.0') {
      return PRODUCTION_SITE_URL;
    }
    return parsed.origin;
  } catch {
    return PRODUCTION_SITE_URL;
  }
}

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  NEXT_PUBLIC_SITE_URL: z.string().url().default(PRODUCTION_SITE_URL),
  // TODO: Replace default with your real contact email or set NEXT_PUBLIC_CONTACT_EMAIL in Vercel.
  NEXT_PUBLIC_CONTACT_EMAIL: z
    .string()
    .email()
    .default('your.email@example.com'),
  // TODO: Replace default with your real LinkedIn URL or set NEXT_PUBLIC_LINKEDIN_URL in Vercel.
  NEXT_PUBLIC_LINKEDIN_URL: z
    .string()
    .url()
    .default('https://www.linkedin.com/in/your-profile'),
  NEXT_PUBLIC_GITHUB_URL: z
    .string()
    .url()
    .default('https://github.com/FahimInit'),
  NEXT_PUBLIC_AVAILABILITY_STATUS: z
    .string()
    .min(1)
    .default('Available for white-label & client builds'),
  RATE_LIMIT_RPM: z.coerce.number().int().min(5).max(120).default(15),
});

// Parse once at module load so invalid deployments fail fast instead of silently drifting.
const parsed = envSchema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_SITE_URL: sanitizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  NEXT_PUBLIC_CONTACT_EMAIL:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined,
  NEXT_PUBLIC_LINKEDIN_URL:
    process.env.NEXT_PUBLIC_LINKEDIN_URL || undefined,
  NEXT_PUBLIC_GITHUB_URL: process.env.NEXT_PUBLIC_GITHUB_URL || undefined,
  NEXT_PUBLIC_AVAILABILITY_STATUS:
    process.env.NEXT_PUBLIC_AVAILABILITY_STATUS || undefined,
  RATE_LIMIT_RPM: process.env.RATE_LIMIT_RPM || undefined,
});

if (!parsed.success) {
  console.error(
    'Invalid environment configuration:',
    parsed.error.flatten().fieldErrors
  );
  throw new Error('Environment validation failed. Check server environment variables.');
}

export const env = parsed.data;
