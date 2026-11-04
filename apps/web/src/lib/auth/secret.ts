import 'server-only';
import { randomBytes } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { env } from '../env';

export const DEFAULT_SECRET = 'dev-only-insecure-secret-change-me-please-32+';
const FILE = join(process.cwd(), '.data', 'auth-secret');

let cached: string | undefined;

/**
 * The key that signs session cookies. In production a missing, short or default AUTH_SECRET is never used —
 * a strong random key is generated once and kept in the data volume (so sessions survive restarts).
 */
export function authSecret(): string {
  if (cached) return cached;
  const s = env().AUTH_SECRET;
  const weak = !s || s.length < 32 || s === DEFAULT_SECRET;
  if (!weak || env().NODE_ENV !== 'production') return (cached = s);
  try {
    const f = readFileSync(FILE, 'utf8').trim();
    if (f.length >= 32) return (cached = f);
  } catch {
    // first start: create it
  }
  const key = randomBytes(48).toString('base64url');
  mkdirSync(join(process.cwd(), '.data'), { recursive: true });
  writeFileSync(FILE, key, { mode: 0o600 });
  console.warn(
    '[auth] AUTH_SECRET is missing or weak — generated a strong key in .data/auth-secret',
  );
  return (cached = key);
}
