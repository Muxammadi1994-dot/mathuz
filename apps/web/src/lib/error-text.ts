import { createHash } from 'node:crypto';
import { redact } from '@mathuz/ai';

export type ErrorSource = 'server' | 'worker' | 'client';

/**
 * Not faults of the site: lost connections, cancelled requests, browser extensions, pages left open across an
 * update (they ask the server for files or actions of the previous version).
 */
const NOISE = [
  /failed to fetch|load failed|networkerror|network request failed|connection closed|network error/i,
  /abort(ed|error)|ECONNRESET|socket hang up|the operation was cancell?ed/i,
  /^script error\.?$/i,
  /resizeobserver loop/i,
  /chunkloaderror|loading (css )?chunk .* failed|failed to find server action/i,
  /dynamically imported module|importing a module script failed/i,
  /NEXT_REDIRECT|NEXT_NOT_FOUND|NEXT_HTTP_ERROR_FALLBACK/,
];
const EXTENSION = /(chrome|moz|safari(-web)?)-extension:\/\//;

export function isNoise(source: ErrorSource, message: string, stack = ''): boolean {
  if (EXTENSION.test(stack)) return true;
  // on the server a refused connection is a real fault (database, verifier); in a browser it is the network
  if (source !== 'client')
    return /NEXT_REDIRECT|NEXT_NOT_FOUND|NEXT_HTTP_ERROR|failed to find server action|^aborted$|ResponseAborted/i.test(
      message,
    );
  return NOISE.some((re) => re.test(message));
}

/** A page address without what identifies a person or opens something: no query, no ids, no tokens. */
export function cleanPath(path: string): string {
  return path
    .split(/[?#]/)[0]!
    .split('/')
    .map((s) => (s.length > 24 || /^c[a-z0-9]{20,}$/.test(s) || /^\d+$/.test(s) ? '…' : s))
    .join('/')
    .slice(0, 200);
}

export const cleanMessage = (m: string) => redact(m.replace(/\s+/g, ' ').trim()).slice(0, 500);
export const cleanStack = (s: string) =>
  redact(
    s
      .split('\n')
      .slice(0, 15)
      .join('\n')
      .replace(/\?[^\s)]*/g, ''),
  ).slice(0, 3000);

/** The same fault gives the same key: numbers, ids and quoted values in the message do not matter. */
export function fingerprint(source: ErrorSource, message: string, path: string): string {
  const shape = message
    .replace(/(["'`«“]).*?(["'`»”])/g, '~')
    .replace(/\b[a-z0-9]{16,}\b/gi, '~')
    .replace(/\d+/g, '#');
  // React's minified errors differ only by their number: keep it
  const react = /react error #(\d+)/i.exec(message)?.[1] ?? '';
  const page = path.replace(/^\/(uz|ru|en)(?=\/|$)/, '');
  return createHash('sha256')
    .update([source, shape, react, page].join('|'))
    .digest('hex')
    .slice(0, 32);
}
