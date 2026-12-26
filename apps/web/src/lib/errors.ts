// no 'server-only' here: instrumentation.ts is bundled outside the react-server layer
import { db } from './db';
import {
  cleanMessage,
  cleanPath,
  cleanStack,
  fingerprint,
  isNoise,
  type ErrorSource,
} from './error-text';
import { rateLimit } from './rate-limit';

/** A fault that repeats in a loop must not flood the database. */
const WRITES_PER_MINUTE = 120;
/** A browser error is worth a message only when it happened to several people (or several times). */
export const CLIENT_SERIOUS = 10;
export const KEEP_DAYS = 60;

/**
 * Stores an error (one row per kind of fault, with a counter). Never throws and never logs personal data; the
 * administrator sees it on /admin/errors and hears about serious ones in Telegram (telegram/notify.ts).
 */
export async function recordError(e: {
  source: ErrorSource;
  error: unknown;
  path?: string;
}): Promise<void> {
  try {
    const err = e.error as { message?: unknown; stack?: unknown } | null | undefined;
    const raw = String(err?.message ?? e.error ?? '');
    const rawStack = typeof err?.stack === 'string' ? err.stack : '';
    if (!raw.trim() || isNoise(e.source, raw, rawStack)) return;
    if (!rateLimit('errors:write', WRITES_PER_MINUTE, 60_000)) return;
    const message = cleanMessage(raw);
    const path = cleanPath(e.path ?? '');
    const data = { source: e.source, message, stack: cleanStack(rawStack), path };
    const key = fingerprint(e.source, message, path);
    const now = new Date();
    await db.errorEvent.upsert({
      where: { fingerprint: key },
      create: { fingerprint: key, ...data, firstAt: now, lastAt: now },
      // a fault marked as fixed that comes back is open again (and is announced again)
      update: { ...data, count: { increment: 1 }, lastAt: now, resolvedAt: null },
    });
  } catch (x) {
    console.error('[errors] not stored:', x instanceof Error ? x.message : x);
  }
}

const SERIOUS = {
  OR: [{ source: { in: ['server', 'worker'] } }, { count: { gte: CLIENT_SERIOUS } }],
};

/** Serious faults of the last day that the administrator has not been told about. */
export const unannouncedErrors = (now = new Date()) =>
  db.errorEvent.findMany({
    where: {
      ...SERIOUS,
      resolvedAt: null,
      notifiedAt: null,
      lastAt: { gte: new Date(now.getTime() - 86_400_000) },
    },
    orderBy: { count: 'desc' },
  });

export const markAnnounced = (ids: string[], now = new Date()) =>
  db.errorEvent.updateMany({ where: { id: { in: ids } }, data: { notifiedAt: now } });

/** Open serious faults (the number next to "Errors" in the administrator's menu). */
export const openErrorCount = () =>
  db.errorEvent.count({ where: { ...SERIOUS, resolvedAt: null } });

export const listErrors = (resolved: boolean) =>
  db.errorEvent.findMany({
    where: { resolvedAt: resolved ? { not: null } : null },
    orderBy: { lastAt: 'desc' },
    take: 100,
  });

export const resolveErrors = (ids?: string[]) =>
  db.errorEvent.updateMany({
    where: { resolvedAt: null, ...(ids ? { id: { in: ids } } : {}) },
    data: { resolvedAt: new Date(), notifiedAt: null },
  });

export const cleanupErrors = (now = new Date()) =>
  db.errorEvent
    .deleteMany({ where: { lastAt: { lt: new Date(now.getTime() - KEEP_DAYS * 86_400_000) } } })
    .then((r) => r.count);
