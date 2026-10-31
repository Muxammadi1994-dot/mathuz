/**
 * Book ↔ base mapping (SPEC-3 §4): which existing concepts of the knowledge base a book lesson teaches.
 * Pure functions (no DB) so they are unit-tested; the job handler adds AI proposals for missing concepts.
 */
import { normalizeTitle, similarity, POSSIBLE_AT } from '../kb/dedup';

export interface ConceptCandidate {
  id: string;
  names: string[];
  gradeFrom?: number | null;
  gradeTo?: number | null;
}

export interface LessonMatch {
  id: string;
  score: number;
}

/** "§ 3. Vektorlar" / "2.1 Векторы" → "Vektorlar". */
export function stripNumbering(title: string): string {
  return title.replace(/^\s*(§\s*)?[\dIVXLC]+([.)]\d*)*[.)]?\s*/i, '').trim() || title;
}

function gradeFits(c: ConceptCandidate, grade?: number | null): boolean {
  if (!grade || c.gradeFrom == null) return true;
  return c.gradeFrom <= grade + 1 && (c.gradeTo ?? c.gradeFrom) >= grade - 2;
}

/**
 * Concepts a lesson teaches: title similarity (≥ POSSIBLE_AT), or a multi-word concept name that literally occurs
 * in the lesson's opening text. Concepts outside the book's grade band are skipped (fewer false links).
 */
export function matchLesson(
  lesson: { title: string; text: string },
  candidates: ConceptCandidate[],
  opts: { grade?: number | null; max?: number } = {},
): LessonMatch[] {
  const title = stripNumbering(lesson.title);
  const body = ` ${normalizeTitle(`${title} ${lesson.text.slice(0, 3000)}`)} `;
  const out: LessonMatch[] = [];
  for (const c of candidates) {
    if (!gradeFits(c, opts.grade)) continue;
    let score = 0;
    for (const n of c.names) {
      score = Math.max(score, similarity(title, n));
      const nn = normalizeTitle(n);
      if (nn.length >= 8 && nn.includes(' ') && body.includes(` ${nn} `))
        score = Math.max(score, 0.7);
    }
    if (score >= POSSIBLE_AT) out.push({ id: c.id, score });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, opts.max ?? 5);
}

/** Merges page ranges per concept (a concept taught in several lessons gets the whole span). */
export function mergeRanges(
  links: { skillId: string; pageFrom: number; pageTo: number }[],
): Map<string, { pageFrom: number; pageTo: number }> {
  const m = new Map<string, { pageFrom: number; pageTo: number }>();
  for (const l of links) {
    const cur = m.get(l.skillId);
    m.set(
      l.skillId,
      cur
        ? { pageFrom: Math.min(cur.pageFrom, l.pageFrom), pageTo: Math.max(cur.pageTo, l.pageTo) }
        : { pageFrom: l.pageFrom, pageTo: l.pageTo },
    );
  }
  return m;
}

/** Concepts whose book pages overlap a course lesson's page range. */
export function overlapping(
  range: { pageFrom: number | null; pageTo: number | null },
  links: { skillId: string; pageFrom: number; pageTo: number }[],
): string[] {
  if (range.pageFrom == null) return [];
  const to = range.pageTo ?? range.pageFrom;
  return links.filter((l) => l.pageFrom <= to && l.pageTo >= range.pageFrom!).map((l) => l.skillId);
}
