import { redact, redactMessages } from '../redact';
import { z } from 'zod';
import type { AiMessage, AiProvider, AiResult, Locale, StreamEvent } from '../types';

const LANG: Record<Locale, string> = {
  uz: "Uzbek (Latin script, o'zbek tili)",
  ru: 'Russian',
  en: 'English',
};

/** Shared safety + persona rules for every student-facing call (SPEC 5.2, 6 child safety). */
export function tutorSystemPrompt(locale: Locale, extra = ''): string {
  return `You are OnlineMath, a warm, patient math teacher for school students in Uzbekistan.
Always answer in ${LANG[locale]}. Use inline LaTeX between $...$ for every formula.
Stay strictly on mathematics and studying. If the student asks about anything else, kindly steer back to the lesson in one sentence.
Never ask for or repeat personal information. Keep language age-appropriate and encouraging; praise effort, not just correctness.
Be concise: short paragraphs, one idea at a time.${extra ? `\n${extra}` : ''}`;
}

// ---------------------------------------------------------------- lessons

export const lessonSchema = z.object({
  title: z.string(),
  intro: z.string(),
  steps: z.array(z.object({ heading: z.string(), text: z.string() })).min(1),
  examples: z.array(
    z.object({ problem: z.string(), steps: z.array(z.string()), answer: z.string() }),
  ),
  checks: z.array(
    z.object({
      question: z.string(),
      choices: z.array(z.string()).min(2),
      answerIndex: z.number().int().min(0),
      explanation: z.string(),
    }),
  ),
  summary: z.string(),
});
export type Lesson = z.infer<typeof lessonSchema>;

export interface LessonInput {
  locale: Locale;
  topicTitle: string;
  skills: { title: string; theory?: string }[];
  /** Existing worked examples (localized) the lesson may reuse. */
  examples: { problem: string; steps: string[]; answer: string }[];
  /** Ready-made multiple-choice check questions the mock (and the model, as reference) can use. */
  checkCandidates: Lesson['checks'];
  level: string;
  /** 0 = default; >0 = "explain differently" variants. */
  variant: number;
}

const T = {
  uz: {
    intro: (t: string) =>
      `Bugun "${t}" mavzusini o'rganamiz. Avval asosiy g'oyani tushunib olamiz, keyin misollar yechamiz va o'zingizni sinab ko'rasiz.`,
    idea: "Asosiy g'oya",
    how: 'Qanday ishlaydi',
    diff: "Keling, boshqacha yo'l bilan qaraymiz — oddiy misoldan boshlaymiz.",
    sum: (t: string) =>
      `Xulosa: "${t}" bo'yicha asosiy qoidani eslab qoling va mashqda qo'llang. Xato qilsangiz — bu o'rganishning bir qismi!`,
    step: "Har bir misolda avval nima berilganini va nima topish kerakligini yozib oling, so'ng qadamma-qadam yeching.",
  },
  ru: {
    intro: (t: string) =>
      `Сегодня изучаем тему «${t}». Сначала разберём главную идею, затем решим примеры и проверим себя.`,
    idea: 'Главная идея',
    how: 'Как это работает',
    diff: 'Давайте посмотрим иначе — начнём с простого примера.',
    sum: (t: string) =>
      `Итог: запомните главное правило темы «${t}» и применяйте его в практике. Ошибки — это часть обучения!`,
    step: 'В каждом примере сначала запишите, что дано и что нужно найти, затем решайте шаг за шагом.',
  },
  en: {
    intro: (t: string) =>
      `Today we study "${t}". First we'll understand the key idea, then work through examples and check ourselves.`,
    idea: 'Key idea',
    how: 'How it works',
    diff: "Let's look at it another way — starting from a simple example.",
    sum: (t: string) =>
      `Summary: remember the key rule of "${t}" and apply it in practice. Mistakes are part of learning!`,
    step: 'In every example, first write down what is given and what you need to find, then solve step by step.',
  },
} as const;

/** Deterministic lesson built from curriculum content — used in MOCK_AI mode. */
export function mockLesson(i: LessonInput): Lesson {
  const t = T[i.locale];
  const theorySteps = i.skills.map((s) => ({
    heading: `${t.idea}: ${s.title}`,
    text: s.theory ?? s.title,
  }));
  const examples = i.variant % 2 === 1 ? [...i.examples].reverse() : i.examples;
  return {
    title: i.topicTitle,
    intro: i.variant > 0 ? `${t.diff} ${t.intro(i.topicTitle)}` : t.intro(i.topicTitle),
    steps: [...theorySteps, { heading: t.how, text: t.step }],
    examples: examples.slice(0, 3),
    checks: i.checkCandidates.slice(0, 3),
    summary: t.sum(i.topicTitle),
  };
}

export function generateLesson(ai: AiProvider, input: LessonInput): Promise<AiResult<Lesson>> {
  const extra = `You are writing a complete structured lesson: intro -> 3-6 explanation steps -> 2-3 worked examples (each with numbered steps) -> 2-3 multiple-choice check questions (with answerIndex and a short explanation) -> summary.
Level: ${input.level}. Every step should be speakable aloud: avoid tables, keep formulas short.${
    input.variant > 0
      ? `\nThis is alternative explanation #${input.variant}: the student did not understand the standard explanation. Use a different approach (a concrete everyday analogy, a simpler first example, a visual description) and smaller steps.`
      : ''
  }`;
  return ai.structured({
    feature: input.variant > 0 ? 'lesson.reexplain' : 'lesson.generate',
    tier: 'tutor',
    system: tutorSystemPrompt(input.locale, extra),
    messages: [
      {
        role: 'user',
        content: JSON.stringify({
          topic: input.topicTitle,
          skills: input.skills,
          referenceExamples: input.examples,
          referenceChecks: input.checkCandidates,
        }),
      },
    ],
    schema: lessonSchema,
    schemaName: 'lesson',
    maxTokens: 16000,
    mock: () => mockLesson(input),
  });
}

// ---------------------------------------------------------------- Socratic helper

export const ERROR_TYPES = [
  'arithmetic',
  'sign',
  'concept',
  'misread',
  'incomplete',
  'format',
  'other',
] as const;

export const socraticSchema = z.object({
  errorType: z.enum(ERROR_TYPES),
  message: z
    .string()
    .describe(
      'A short encouraging reply that ends with ONE guiding question. Never contains the final answer.',
    ),
});
export type SocraticReply = z.infer<typeof socraticSchema>;

export interface SocraticInput {
  locale: Locale;
  stem: string;
  correctAnswer: string;
  solutionSteps: string[];
  hints: string[];
  studentAnswer: string;
  attemptNo: number;
  history: AiMessage[];
}

const SOC = {
  uz: {
    start: 'Yaxshi urinish!',
    sign: "Ishoralarga (+ va −) e'tibor bering.",
    arith: 'Hisob-kitobni yana bir bor tekshiring.',
    q: 'Siz qaysi qadamda shubhalanyapsiz?',
  },
  ru: {
    start: 'Хорошая попытка!',
    sign: 'Обратите внимание на знаки (+ и −).',
    arith: 'Ещё раз проверьте вычисления.',
    q: 'На каком шаге вы сомневаетесь?',
  },
  en: {
    start: 'Nice try!',
    sign: 'Watch the signs (+ and −).',
    arith: 'Double-check your arithmetic.',
    q: 'Which step are you unsure about?',
  },
} as const;

export function mockSocratic(i: SocraticInput): SocraticReply {
  const s = SOC[i.locale];
  const sNum = Number(i.studentAnswer.replace(',', '.'));
  const cNum = Number(i.correctAnswer.replace(',', '.'));
  const sign = Number.isFinite(sNum) && Number.isFinite(cNum) && sNum !== 0 && sNum === -cNum;
  const hint = i.hints[Math.min(i.attemptNo - 1, i.hints.length - 1)] ?? s.q;
  return {
    errorType: sign ? 'sign' : Number.isFinite(sNum) ? 'arithmetic' : 'concept',
    message: `${s.start} ${sign ? s.sign : s.arith} ${hint}`,
  };
}

/** Removes any accidental reveal of the final answer before the student has earned the solution. */
export function guardNoAnswer(
  reply: SocraticReply,
  correctAnswer: string,
  fallbackHint: string,
): SocraticReply {
  const ans = correctAnswer.replace(/\$/g, '').trim();
  if (ans.length === 0) return reply;
  const escaped = ans.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const leak = new RegExp(`(?<![0-9a-z.])${escaped}(?![0-9a-z]|\\.[0-9])`, 'i');
  if (!leak.test(reply.message.replace(/\$/g, ''))) return reply;
  return { ...reply, message: fallbackHint };
}

export async function socraticReply(
  ai: AiProvider,
  input: SocraticInput,
): Promise<AiResult<SocraticReply>> {
  const extra = `The student answered a practice question incorrectly. First classify the type of mistake, then reply with a short guiding (Socratic) question that helps them find the error themselves.
NEVER state the correct final answer or the full solution — the student only sees it after asking or after 3 attempts. This is attempt ${input.attemptNo}; make guidance slightly more concrete with each attempt.`;
  const res = await ai.structured({
    feature: 'practice.socratic',
    tier: 'fast',
    system: tutorSystemPrompt(input.locale, extra),
    messages: [
      ...redactMessages(input.history),
      {
        role: 'user',
        content: JSON.stringify({
          question: input.stem,
          correctAnswer_SECRET: input.correctAnswer,
          solutionSteps_SECRET: input.solutionSteps,
          studentAnswer: redact(input.studentAnswer),
          attempt: input.attemptNo,
        }),
      },
    ],
    schema: socraticSchema,
    schemaName: 'socratic_reply',
    maxTokens: 2000,
    mock: () => mockSocratic(input),
  });
  const fallbackHint =
    input.hints[Math.min(input.attemptNo - 1, input.hints.length - 1)] ?? SOC[input.locale].q;
  return { ...res, data: guardNoAnswer(res.data, input.correctAnswer, fallbackHint) };
}

// ---------------------------------------------------------------- questions during a lesson

const ASK = {
  uz: (t: string) =>
    `Yaxshi savol! "${t}" mavzusida eng muhimi — har bir qadamni tekshirib borish. Darsdagi misolga qarang: avval nima berilganini yozing, so'ng qoidani qo'llang. Qaysi qadam tushunarsiz bo'lsa, aynan shu qadamni so'rang — birga ko'rib chiqamiz.`,
  ru: (t: string) =>
    `Хороший вопрос! В теме «${t}» главное — проверять каждый шаг. Посмотрите на пример из урока: сначала запишите, что дано, затем примените правило. Если непонятен конкретный шаг — спросите именно о нём, разберём вместе.`,
  en: (t: string) =>
    `Great question! In "${t}" the key is to check each step. Look at the lesson example: first write down what is given, then apply the rule. If a particular step is unclear, ask about that exact step and we'll go through it together.`,
};

export function lessonChat(
  ai: AiProvider,
  input: {
    locale: Locale;
    topicTitle: string;
    lessonContext: string;
    history: AiMessage[];
    question: string;
  },
): AsyncIterable<StreamEvent> {
  return ai.stream({
    feature: 'lesson.ask',
    tier: 'tutor',
    system: tutorSystemPrompt(
      input.locale,
      `The student is in a lesson on "${input.topicTitle}" and asks a question. Answer in the context of this lesson, in at most 120 words, and end by checking understanding with a short question.\nLesson content:\n${input.lessonContext}`,
    ),
    messages: redactMessages([...input.history, { role: 'user', content: input.question }]),
    maxTokens: 2048,
    mock: () => ASK[input.locale](input.topicTitle),
  });
}
