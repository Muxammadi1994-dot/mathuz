import 'server-only';
import { getSetting, setSetting } from './settings';
import { env } from './env';
import { NO_OPERATOR, missingToPublish, type Operator } from './legal-operator';

interface LegalState {
  operator: Operator;
  /** the date the offer and refund rules were published; null while they are drafts */
  published: string | null;
}

export async function legalState(): Promise<LegalState> {
  const s = await getSetting<{ operator?: Partial<Operator>; published?: string | null }>(
    'legal.offer',
    {},
  );
  const operator = { ...NO_OPERATOR, ...s.operator };
  return {
    operator: {
      ...operator,
      name: operator.name || env().LEGAL_OPERATOR || '',
      email: operator.email || env().SUPPORT_EMAIL || '',
    },
    published: s.published ?? null,
  };
}

/** Saves the details; the offer goes (or stays) public only with the required ones filled in. */
export async function saveLegal(operator: Operator, publish: boolean, now = new Date()) {
  const before = await legalState();
  const ok = publish && missingToPublish(operator).length === 0;
  await setSetting('legal.offer', {
    operator,
    published: ok ? (before.published ?? now.toISOString().slice(0, 10)) : null,
  });
  return { published: ok };
}

export const offerPublished = async () => !!(await legalState()).published;
