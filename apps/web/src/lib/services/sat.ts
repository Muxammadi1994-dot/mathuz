import 'server-only';
import { findTerms, lexiconFor, SAT_LEXICON, type LexEntry } from '@mathuz/content';
import { db } from '../db';
import { buildSatPlan, SAT_SKILL_IDS } from '../sat-plan';
import { addDays, sm2 } from '../spaced-repetition';
import { loc, todayUtc } from '../utils';
import type { ReadingHelp, TermLite } from '../sat-help';

export const isSatSkill = (skillId: string) => skillId.startsWith('sat-');

function termLite(e: LexEntry, locale: string): Omit<TermLite, 'start' | 'end'> {
  return { id: e.id, en: e.en, tr: locale === 'ru' ? e.ru : e.uz, note: loc(e.note, locale) };
}

export const termsIn = (text: string, locale: string): TermLite[] =>
  findTerms(text).map((h) => ({ start: h.start, end: h.end, ...termLite(h.entry, locale) }));

/** What helps to read an English SAT question: the words in it and the translation. */
export function readingHelp(
  q: { stem: unknown; choices: unknown },
  locale: string,
): ReadingHelp | undefined {
  if (locale === 'en') return undefined;
  const choices = (q.choices as { id: string; text: unknown }[] | null) ?? [];
  const translated = choices
    .map((c) => ({ id: c.id, en: loc(c.text, 'en'), text: loc(c.text, locale) }))
    // numbers and formulas read the same in every language
    .filter((c) => c.en !== c.text && /[a-z]{3}/i.test(c.en.replace(/\$[^$]*\$/g, '')));
  return {
    stem: loc(q.stem, locale),
    terms: termsIn(loc(q.stem, 'en'), locale),
    choices: Object.fromEntries(translated.map((c) => [c.id, c.text])),
  };
}

// ───────────── lexicon ─────────────

export interface LexCard {
  id: string;
  kind: LexEntry['kind'];
  en: string;
  tr: string;
  note: string;
  example: string;
  fresh: boolean;
}

export const lexCard = (e: LexEntry, locale: string, fresh = false): LexCard => ({
  id: e.id,
  kind: e.kind,
  en: e.en,
  tr: locale === 'ru' ? e.ru : e.uz,
  note: loc(e.note, locale),
  example: e.example,
  fresh,
});

export const LEXICON_SIZE = SAT_LEXICON.length;
/** New cards in one session: more than this is forgotten by the evening. */
export const NEW_PER_SESSION = 15;

export async function lexiconStats(userId: string) {
  const today = todayUtc();
  const [started, learned, due] = await Promise.all([
    db.lexiconCard.count({ where: { userId } }),
    db.lexiconCard.count({ where: { userId, repetitions: { gte: 2 } } }),
    db.lexiconCard.count({ where: { userId, dueOn: { lte: today } } }),
  ]);
  return { total: LEXICON_SIZE, started, learned, due };
}

/** Cards for one session: what is due today, then new ones (first those of the given skill). */
export async function lexiconSession(
  userId: string,
  locale: string,
  opts: { skillId?: string; more?: boolean; fresh?: number } = {},
): Promise<LexCard[]> {
  const today = todayUtc();
  const cards = await db.lexiconCard.findMany({ where: { userId } });
  const known = new Map(cards.map((c) => [c.termId, c]));
  const due = SAT_LEXICON.filter((e) => {
    const c = known.get(e.id);
    return c && c.dueOn <= today;
  });
  const startedToday = cards.filter((c) => c.createdAt >= today).length;
  const quota = opts.fresh ?? NEW_PER_SESSION;
  const room = opts.more ? 10 : Math.max(0, quota - startedToday);
  const inSkill = new Set(opts.skillId ? lexiconFor(opts.skillId).map((e) => e.id) : []);
  const fresh = SAT_LEXICON.filter((e) => !known.has(e.id))
    .sort((a, b) => Number(inSkill.has(b.id)) - Number(inSkill.has(a.id)))
    .slice(0, room);
  return [
    ...due.slice(0, 40).map((e) => lexCard(e, locale)),
    ...fresh.map((e) => lexCard(e, locale, true)),
  ];
}

export const LEX_GRADES = { again: 1, hard: 3, good: 5 } as const;
export type LexGrade = keyof typeof LEX_GRADES;

export async function reviewLexCard(userId: string, termId: string, grade: LexGrade) {
  if (!SAT_LEXICON.some((e) => e.id === termId)) throw new Error('invalid term');
  const prev = await db.lexiconCard.findUnique({ where: { userId_termId: { userId, termId } } });
  const next = sm2(prev ?? { easiness: 2.5, intervalDays: 0, repetitions: 0 }, LEX_GRADES[grade]);
  // "again" stays due today; a hard card comes back sooner than SM-2 alone would bring it
  const days =
    grade === 'again' ? 0 : grade === 'hard' ? Math.min(3, next.intervalDays) : next.intervalDays;
  const data = { ...next, intervalDays: days, dueOn: addDays(todayUtc(), days) };
  await db.lexiconCard.upsert({
    where: { userId_termId: { userId, termId } },
    create: { userId, termId, ...data },
    update: data,
  });
}

// ───────────── goal and plan ─────────────

const dayOf = (d: Date) => d.toISOString().slice(0, 10);

export async function saveSatGoal(
  userId: string,
  g: { target: number; examOn: string; minutesPerDay: number },
) {
  const data = { target: g.target, examOn: new Date(g.examOn), minutesPerDay: g.minutesPerDay };
  const prev = await db.satGoal.findUnique({ where: { userId } });
  // only the target changed: keep the days already done; anything else starts a new plan
  const same = prev && dayOf(prev.examOn) === g.examOn && prev.minutesPerDay === g.minutesPerDay;
  if (same) {
    await db.satGoal.update({ where: { userId }, data });
    return;
  }
  const levels = await db.skillMastery.findMany({
    where: { userId, skillId: { in: SAT_SKILL_IDS } },
    select: { skillId: true, pKnown: true },
  });
  const plan = {
    ...data,
    startedOn: todayUtc(),
    mastery: Object.fromEntries(levels.map((m) => [m.skillId, Math.round(m.pKnown * 100) / 100])),
  };
  await db.satGoal.upsert({ where: { userId }, create: { userId, ...plan }, update: plan });
}

export async function satOverview(userId: string) {
  const [goal, mastery, skills, results, lexicon] = await Promise.all([
    db.satGoal.findUnique({ where: { userId } }),
    db.skillMastery.findMany({ where: { userId, skillId: { in: SAT_SKILL_IDS } } }),
    db.skill.findMany({
      where: { id: { in: SAT_SKILL_IDS } },
      select: { id: true, title: true },
    }),
    db.mockTestResult.findMany({
      where: { userId, mockTestId: { startsWith: 'sat-mock-' } },
      orderBy: { startedAt: 'desc' },
    }),
    lexiconStats(userId),
  ]);
  const pKnown = Object.fromEntries(mastery.map((m) => [m.skillId, m.pKnown]));
  const finished = results.filter((r) => r.finishedAt);
  const plan =
    goal && goal.examOn > todayUtc()
      ? buildSatPlan({
          start: dayOf(goal.startedOn),
          exam: dayOf(goal.examOn),
          minutesPerDay: goal.minutesPerDay,
          mastery: goal.mastery as Record<string, number>,
          wordsLeft: LEXICON_SIZE,
        })
      : null;
  return {
    goal,
    plan,
    pKnown,
    titles: new Map(skills.map((s) => [s.id, s.title])),
    lastMock: finished[0] ?? null,
    bestMock: finished.reduce<number | null>(
      (a, r) => Math.max(a ?? 0, r.scaledScore ?? 0) || null,
      null,
    ),
    doneMocks: new Set(finished.map((r) => r.mockTestId)).size,
    openMock: results.find((r) => !r.finishedAt) ?? null,
    lexicon,
  };
}
