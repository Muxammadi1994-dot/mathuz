import type { Localized } from '../schema';
import { L } from '../gen/text';
import { PHRASES } from './lexicon-phrases';
import { TERMS } from './lexicon-terms';
import { TOO_SHORT, VARIANTS } from './lexicon-variants';

/**
 * "SAT without English": the words and question phrases of SAT Math with Uzbek and Russian equivalents.
 * The web app shows them as flashcards and makes them tappable inside English stems (`findTerms`).
 */
export interface LexEntry {
  /** stable id (used as the key of a learner's review schedule) */
  id: string;
  kind: 'term' | 'phrase';
  en: string;
  uz: string;
  ru: string;
  /** what it means, in one line */
  note: Localized;
  /** a short exam-style example in English */
  example: string;
  /** SAT skill it belongs to; '' = general */
  skillId: string;
  /** other spellings to look for in a stem (lower case); plural -s is matched without listing it */
  forms: string[];
}

/** [en, uz, ru, meaning uz, meaning ru, example, other forms] */
export type LexRow = [string, string, string, string, string, string, string[]?];

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/\$[^$]*\$/g, 'x')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const build = (kind: LexEntry['kind'], groups: [string, LexRow[]][]): LexEntry[] =>
  groups.flatMap(([skillId, rows]) =>
    rows.map(([en, uz, ru, nu, nr, example, forms]) => ({
      id: `${kind === 'term' ? 't' : 'p'}-${slug(en)}`,
      kind,
      en,
      uz,
      ru,
      note: L(nu, nr, en),
      example,
      skillId,
      forms: forms ?? [],
    })),
  );

export const SAT_LEXICON: LexEntry[] = [...build('term', TERMS), ...build('phrase', PHRASES)];

export interface TermHit {
  start: number;
  end: number;
  entry: LexEntry;
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

interface Matcher {
  re: RegExp;
  byForm: Map<string, LexEntry>;
}
let matcher: Matcher | undefined;
const SKIP = new Set(['if', 'is', '(1 yard = 3 feet)', ...TOO_SHORT]);

/** One alternation of every spelling, the longest first, so "line of best fit" wins over "line". */
function getMatcher(): Matcher {
  if (matcher) return matcher;
  const byForm = new Map<string, LexEntry>(
    VARIANTS.map(([en, uz, ru]) => [
      en,
      {
        id: `v-${slug(en)}`,
        kind: 'phrase',
        en,
        uz,
        ru,
        note: L('', '', ''),
        example: '',
        skillId: '',
        forms: [],
      },
    ]),
  );
  for (const e of SAT_LEXICON) {
    // a phrase with a blank ("in terms of …") is searched by its fixed beginning
    const main = e.en
      .toLowerCase()
      .split(/\s*[…$]/)[0]!
      .replace(/[?.,]+$/, '')
      .trim();
    // "sum" is also the English name of our currency; "if", "is" alone say nothing
    const own = main === 'sum' ? ['sum of'] : SKIP.has(main) ? [] : [main];
    for (const f of [...own, ...e.forms])
      if (f.length > 1 && !SKIP.has(f) && !byForm.has(f)) byForm.set(f, e);
  }
  const forms = [...byForm.keys()].sort((a, b) => b.length - a.length);
  matcher = {
    re: new RegExp(`(?<![A-Za-z-])(${forms.map(esc).join('|')})(s|es)?(?![A-Za-z])`, 'gi'),
    byForm,
  };
  return matcher;
}

/** Lexicon entries inside an English text; formulas ($…$) are skipped, hits never overlap. */
export function findTerms(text: string): TermHit[] {
  const { re, byForm } = getMatcher();
  const hits: TermHit[] = [];
  let at = 0;
  for (const part of text.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g)) {
    if (!part.startsWith('$'))
      for (const m of part.matchAll(re)) {
        const entry = byForm.get(m[1]!.toLowerCase());
        if (entry) hits.push({ start: at + m.index, end: at + m.index + m[0].length, entry });
      }
    at += part.length;
  }
  return hits;
}

/** Entries of a skill first, then the general ones (id '' skill). */
export function lexiconFor(skillId: string): LexEntry[] {
  return SAT_LEXICON.filter((e) => e.skillId === skillId);
}
