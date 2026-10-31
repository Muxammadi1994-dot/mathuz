/**
 * De-duplication for the growing knowledge base (SPEC-3 §1): before a new concept is created, find an existing one
 * with the same meaning by comparing titles/aliases in all languages (character trigrams + word overlap).
 */
const STOP = new Set([
  // uz
  'va',
  'bilan',
  'uchun',
  'ning',
  'ni',
  'da',
  'ga',
  'dan',
  'lar',
  'larni',
  'haqida',
  // ru
  'и',
  'в',
  'на',
  'с',
  'по',
  'для',
  'о',
  'об',
  'из',
  'к',
  // en
  'and',
  'the',
  'of',
  'a',
  'an',
  'in',
  'on',
  'with',
  'to',
  'for',
]);

/** Lower-case, unify Uzbek apostrophes and Cyrillic ё, drop punctuation and stop words. */
export function normalizeTitle(s: string): string {
  return s
    .toLowerCase()
    .replace(/[ʻʼ’‘`']/g, '')
    .replace(/ё/g, 'е')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w))
    .join(' ');
}

function trigrams(s: string): Set<string> {
  const t = `  ${s} `;
  const out = new Set<string>();
  for (let i = 0; i < t.length - 2; i++) out.add(t.slice(i, i + 3));
  return out;
}

/** Similarity in [0, 1] of two titles (max of trigram Dice and word Jaccard). */
export function similarity(a: string, b: string): number {
  const na = normalizeTitle(a);
  const nb = normalizeTitle(b);
  if (!na || !nb) return 0;
  if (na === nb) return 1;
  const ta = trigrams(na);
  const tb = trigrams(nb);
  let inter = 0;
  for (const x of ta) if (tb.has(x)) inter++;
  const dice = (2 * inter) / (ta.size + tb.size);
  const wa = new Set(na.split(' '));
  const wb = new Set(nb.split(' '));
  let wi = 0;
  for (const w of wa) if (wb.has(w)) wi++;
  const jac = wi / (wa.size + wb.size - wi);
  return Math.max(dice, jac);
}

export interface Candidate {
  id: string;
  names: string[];
}

export const DUPLICATE_AT = 0.8;
export const POSSIBLE_AT = 0.55;

/** Best existing match for any of the new concept's names. */
export function findDuplicate(
  names: string[],
  existing: Candidate[],
): { id: string; score: number; verdict: 'duplicate' | 'possible' | 'new' } {
  let best = { id: '', score: 0 };
  for (const c of existing)
    for (const a of names)
      for (const b of c.names) {
        const s = similarity(a, b);
        if (s > best.score) best = { id: c.id, score: s };
      }
  const verdict =
    best.score >= DUPLICATE_AT ? 'duplicate' : best.score >= POSSIBLE_AT ? 'possible' : 'new';
  return { ...best, verdict };
}

/** Slug for a new concept id from its English title. */
export function conceptSlug(title: string, existingIds: Set<string>): string {
  const base =
    'kb-' +
    (title
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 48) || 'concept');
  let id = base;
  for (let i = 2; existingIds.has(id); i++) id = `${base}-${i}`;
  return id;
}
