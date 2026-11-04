import 'server-only';
import { headers } from 'next/headers';
import { env } from './env';

/**
 * The site's public address for links people share (invite links…). NEXT_PUBLIC_APP_URL when it is set to a
 * real address, otherwise the address the visitor used (behind Caddy: X-Forwarded-Proto/Host).
 */
export async function publicOrigin(): Promise<string> {
  const configured = env().NEXT_PUBLIC_APP_URL.replace(/\/$/, '');
  if (!/\/\/(localhost|127\.0\.0\.1)(:|$)/.test(configured)) return configured;
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host');
  if (!host) return configured;
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  return `${proto.split(',')[0]}://${host.split(',')[0]}`;
}
