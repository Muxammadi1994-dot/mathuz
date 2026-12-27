import type { Localized, Question, Track, WorkedExample } from '../schema';
import { localizeL, localizeMath, localizeOption } from './locale';
import { Rng } from './rng';
import { LEVEL_DIFFICULTY, type Draft, type Level, type SkillDef, type UnitDef } from './types';

export const LEVELS: Level[] = ['easy', 'medium', 'hard'];
export const QUESTIONS_PER_LEVEL = 5;
/** Stored questions per additional task kind (`SkillDef.extra`): more where the exam is hard. */
export const EXTRA_PER_KIND: Record<Level, number> = { easy: 3, medium: 4, hard: 5 };
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export interface GeneratedQuestion extends Question {
  /** Independent SymPy expression used by the verifier to re-compute the answer (not stored in DB). */
  verify?: string;
  /** For multiple choice: the correct option as a plain value the verify expression must equal. */
  verifyTarget?: string;
}

/** Options are either language-neutral strings (usually LaTeX) or JSON-encoded {uz,ru,en}. */
export function parseOption(o: string): string | Localized {
  if (!o.startsWith('{')) return o;
  const v = JSON.parse(o) as Localized;
  return v;
}

export function draftToQuestion(
  d: Draft & { verify?: string; verifyTarget?: string },
  skillId: string,
  level: Level,
  idx: number,
  rng: Rng,
  /** Matching task: the option order shared by its questions. */
  shared?: string[],
): GeneratedQuestion {
  let choices: Question['choices'];
  let answer = d.answer;
  let check = d.check;
  if (d.type === 'multiple_choice' && d.options) {
    const order = shared
      ? shared.map((o) => d.options!.indexOf(o))
      : rng.shuffle(d.options.map((_, i) => i));
    choices = order.map((oi, pos) => ({
      id: LETTERS[pos] as string,
      text: localizeOption(parseOption(d.options![oi] as string)),
    }));
    const correctPos = order.indexOf(0);
    answer = LETTERS[correctPos] as string;
    check = { kind: 'choice', value: answer };
  }
  return {
    id: `${skillId}-${level[0]}${idx + 1}`,
    skillId,
    difficulty: LEVEL_DIFFICULTY[level],
    type: d.type,
    stem: localizeL(d.stem),
    choices,
    answer,
    answerCheck: check,
    solutionSteps: localizeSteps(d.steps),
    hints: d.hints.map(localizeL) as Draft['hints'],
    tags: [level, ...(d.tags ?? [])],
    source: 'generated',
    reviewStatus: 'auto_verified',
    ...(d.figure ? { figure: d.figure } : {}),
    ...(d.verify ? { verify: d.verify } : {}),
    ...(d.verifyTarget ? { verifyTarget: d.verifyTarget } : {}),
  };
}

/**
 * A draft as stored questions: one question, or two for a paired task (`partB`): ids `<id>a` /
 * `<id>b`, tags `pair:<id>` + `part:a` / `part:b`, so the exam builder can give task "Nb" the partner
 * of "Na". A matching task (`set`) becomes one question per item with a common option order.
 */
export function draftToQuestions(
  d: Draft & { verify?: string; verifyTarget?: string },
  skillId: string,
  level: Level,
  idx: number,
  rng: Rng,
): GeneratedQuestion[] {
  if (d.set) {
    const shared = rng.shuffle(d.options ?? []);
    return [d, ...d.set].map((m, i) => {
      const q = draftToQuestion(m, skillId, level, idx, rng, shared);
      return { ...q, id: `${q.id}-${i + 1}`, tags: [...q.tags, `set:${q.id}`, `item:${i + 1}`] };
    });
  }
  const q = draftToQuestion(d, skillId, level, idx, rng);
  if (!d.partB) return [q];
  const b = draftToQuestion(d.partB, skillId, level, idx, rng);
  const pair = `pair:${q.id}`;
  return [
    { ...q, id: `${q.id}a`, tags: [...q.tags, pair, 'part:a'] },
    { ...b, id: `${b.id}b`, tags: [...b.tags, pair, 'part:b'] },
  ];
}

function localizeSteps(st: Draft['steps']): Draft['steps'] {
  return {
    uz: st.uz.map((x) => localizeMath(x, 'uz')),
    ru: st.ru.map((x) => localizeMath(x, 'ru')),
    en: st.en,
  };
}

/** Localizes a worked example (uz/ru notation, see gen/locale.ts). */
function localizeExample(ex: WorkedExample): WorkedExample {
  const answerLocalized = ex.answerLocalized
    ? localizeL(ex.answerLocalized)
    : (() => {
        const o = localizeOption(ex.answer);
        return typeof o === 'string' ? undefined : o;
      })();
  return {
    ...ex,
    problem: localizeL(ex.problem),
    steps: localizeSteps(ex.steps),
    ...(answerLocalized ? { answerLocalized } : {}),
  };
}

/** Generates the practice questions (5 per level unless `perLevel` is set) for a skill, deterministically. */
export function generateSkillQuestions(skill: SkillDef): GeneratedQuestion[] {
  const out: GeneratedQuestion[] = [];
  const seen = new Set<string>();
  const perLevel = skill.perLevel ?? QUESTIONS_PER_LEVEL;
  for (const level of LEVELS) {
    let attempt = 0;
    let made = 0;
    while (made < perLevel) {
      if (attempt > 40 * perLevel)
        throw new Error(`could not generate unique ${level} questions for ${skill.id}`);
      const rng = new Rng(`${skill.id}:${level}:${attempt++}`);
      const draft = skill.templates[level](rng, level);
      if (seen.has(draft.stem.en)) continue;
      seen.add(draft.stem.en);
      out.push(...draftToQuestions(draft, skill.id, level, made, rng));
      made++;
    }
  }
  if (!skill.extra) return out;
  // additional kinds: same skill, ids continue after the base questions of the level
  for (const level of LEVELS) {
    let idx = perLevel;
    (skill.extra[level] ?? []).forEach((template, k) => {
      let made = 0;
      for (let attempt = 0; made < EXTRA_PER_KIND[level]; attempt++) {
        if (attempt > 400)
          throw new Error(`could not generate unique ${level} kind ${k + 1} for ${skill.id}`);
        const rng = new Rng(`${skill.id}:${level}:kind${k + 1}:${attempt}`);
        const draft = template(rng, level);
        if (seen.has(draft.stem.en)) continue;
        seen.add(draft.stem.en);
        const tagged = { ...draft, tags: [...(draft.tags ?? []), `kind:${level[0]}${k + 1}`] };
        out.push(...draftToQuestions(tagged, skill.id, level, idx++, rng));
        made++;
      }
    });
  }
  return LEVELS.flatMap((l) => out.filter((q) => q.tags[0] === l));
}

/** Three worked examples (one per level) that do not repeat practice stems. */
export function generateWorkedExamples(skill: SkillDef, avoid: Set<string>): WorkedExample[] {
  return rawWorkedExamples(skill, avoid).map(localizeExample);
}

function rawWorkedExamples(skill: SkillDef, avoid: Set<string>): WorkedExample[] {
  return LEVELS.map((level) => {
    for (let i = 0; i < 100; i++) {
      const d = skill.templates[level](new Rng(`${skill.id}:example:${level}:${i}`), level);
      if (avoid.has(d.stem.en)) continue;
      if (d.partB) return pairExample(d, d.partB);
      if (d.set) return setExample(d, new Rng(`${skill.id}:example-order:${level}`));
      let answer = d.answer;
      let problem = d.stem;
      if (d.type === 'multiple_choice' && d.options) {
        const correct = parseOption(d.options[0] as string);
        answer = typeof correct === 'string' ? correct : correct.en;
        // Worked examples show the answer choices inline in the problem text.
        const opts = d.options.map((o, i) => ({
          letter: LETTERS[i] as string,
          text: parseOption(o),
        }));
        const list = (l: keyof Localized) =>
          opts
            .map((o) => `(${o.letter}) ${typeof o.text === 'string' ? o.text : o.text[l]}`)
            .join('  ');
        problem = {
          uz: `${d.stem.uz} ${list('uz')}`,
          ru: `${d.stem.ru} ${list('ru')}`,
          en: `${d.stem.en} ${list('en')}`,
        };
        if (typeof correct !== 'string') {
          return {
            problem,
            steps: d.steps,
            answer: `(A) ${correct.en}`,
            answerLocalized: correct,
            ...(d.figure ? { figure: d.figure } : {}),
          };
        }
        answer = `(A) ${answer}`;
      }
      return { problem, steps: d.steps, answer, ...(d.figure ? { figure: d.figure } : {}) };
    }
    throw new Error(`no unique example for ${skill.id}`);
  });
}

/** A paired task as one worked example: "condition a) … b) …", both solutions, both answers. */
function pairExample(a: Draft, b: Draft): WorkedExample {
  const lab = { uz: ['a', 'b'], ru: ['а', 'б'], en: ['a', 'b'] } as const;
  const part = (p: string, st: string[]) => st.map((x, i) => (i === 0 ? `${p}) ${x}` : x));
  const per = (f: (l: keyof Localized, x: string, y: string) => string): Localized => ({
    uz: f('uz', ...lab.uz),
    ru: f('ru', ...lab.ru),
    en: f('en', ...lab.en),
  });
  const ans = per((_l, x, y) => `${x}) ${a.answer}; ${y}) ${b.answer}`);
  return {
    problem: a.pairStem ?? per((l, x, y) => `${x}) ${a.stem[l]} ${y}) ${b.stem[l]}`),
    steps: {
      uz: [...part('a', a.steps.uz), ...part('b', b.steps.uz)],
      ru: [...part('а', a.steps.ru), ...part('б', b.steps.ru)],
      en: [...part('a', a.steps.en), ...part('b', b.steps.en)],
    },
    answer: ans.en,
    // per-language labels and decimal comma (localizeExample localizes the numbers)
    answerLocalized: ans,
  };
}

/** A matching task as one worked example: the condition, its questions, the options A–F, "1 — C, …". */
function setExample(d: Draft, rng: Rng): WorkedExample {
  const members = [d, ...(d.set ?? [])];
  const options = rng.shuffle(d.options ?? []);
  const list = (l: keyof Localized) =>
    options
      .map((o, i) => {
        const v = parseOption(o);
        return `(${LETTERS[i]}) ${typeof v === 'string' ? v : v[l]}`;
      })
      .join('  ');
  const stem = d.setStem ?? d.stem;
  const steps = (l: keyof Localized) =>
    members.flatMap((m, k) => m.steps[l].map((s, i) => (i === 0 ? `${k + 1}) ${s}` : s)));
  return {
    problem: {
      uz: `${stem.uz} ${list('uz')}`,
      ru: `${stem.ru} ${list('ru')}`,
      en: `${stem.en} ${list('en')}`,
    },
    steps: { uz: steps('uz'), ru: steps('ru'), en: steps('en') },
    answer: members
      .map((m, k) => `${k + 1} — ${LETTERS[options.indexOf(m.options![0]!)]}`)
      .join(', '),
  };
}

export interface BuiltContent {
  units: UnitDef[];
  questions: GeneratedQuestion[];
  examples: Record<string, WorkedExample[]>;
}

export function buildUnits(units: UnitDef[]): BuiltContent {
  const questions: GeneratedQuestion[] = [];
  const examples: Record<string, WorkedExample[]> = {};
  for (const u of units)
    for (const t of u.topics)
      for (const s of t.skills) {
        const qs = generateSkillQuestions(s);
        questions.push(...qs);
        examples[s.id] = generateWorkedExamples(s, new Set(qs.map((q) => q.stem.en)));
      }
  return { units, questions, examples };
}

/** Converts unit definitions into the serialisable Track tree (without templates). */
export function toTrackTree(
  base: Omit<Track, 'units'>,
  units: UnitDef[],
  examples: Record<string, WorkedExample[]> = {},
): Track {
  return {
    ...base,
    units: units.map((u) => ({
      id: u.id,
      title: u.title,
      topics: u.topics.map((t) => ({
        id: t.id,
        title: t.title,
        skills: t.skills.map((s) => ({
          id: s.id,
          title: s.title,
          theory: localizeL(s.theory),
          examples: examples[s.id] ?? [],
        })),
      })),
    })),
  };
}
