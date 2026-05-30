import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

function loadEnvFile(filePath) {
  if (!existsSync(filePath)) {
    return;
  }

  const contents = readFileSync(filePath, 'utf8');
  for (const line of contents.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    const separator = trimmed.indexOf('=');
    if (separator === -1) {
      continue;
    }

    const key = trimmed.slice(0, separator).trim();
    let value = trimmed.slice(separator + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (process.env[key] == null) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(resolve(process.cwd(), '.env'));

/**
 * Fail the production build if env points at localhost or a Vercel preview deploy.
 * Preview URLs are SSO-protected and will break Chrome Web Store review.
 */
const apiUrl = (process.env.VITE_API_URL ?? '').trim();
const secret = (process.env.VITE_EXTENSION_SECRET ?? '').trim();

const errors = [];

if (!apiUrl) {
  errors.push('VITE_API_URL is missing.');
} else {
  if (/localhost|127\.0\.0\.1/i.test(apiUrl)) {
    errors.push('VITE_API_URL must not be localhost for a store build.');
  }
  if (/-git-[a-z0-9-]+-[a-z0-9-]+\.vercel\.app/i.test(apiUrl)) {
    errors.push(
      'VITE_API_URL looks like a Vercel preview deployment. Use your production API URL instead.',
    );
  }
  if (apiUrl.endsWith('/')) {
    errors.push('Remove the trailing slash from VITE_API_URL.');
  }
}

if (!secret) {
  errors.push('VITE_EXTENSION_SECRET is missing.');
}

if (errors.length > 0) {
  console.error('\n[check-build-env] Invalid environment for a Chrome Web Store build:\n');
  for (const message of errors) {
    console.error(`  - ${message}`);
  }
  console.error('\nSee .env.example and README.md for production values.\n');
  process.exit(1);
}

console.log('[check-build-env] OK:', apiUrl);
