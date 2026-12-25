import 'server-only';
import type { Prisma } from '@prisma/client';
import { freshTemplateQuestions } from '@mathuz/content';
import {
  generateConceptContent,
  getAiProvider,
  proposeConcepts,
  type ConceptContent,
  type Locale,
} from '@mathuz/ai';
import { db } from '../db';
import { assertBudget, recordUsage } from '../ai/usage';
import { conceptSlug, findDuplicate } from '../kb/dedup';
import { createsCycle } from '../kb/graph';
import { acceptGenerated, insertQuestions } from '../services/ai-questions';
import { linkToTopic } from '../services/kb';
import { trackSkillsOrdered } from '../services/curriculum';
import { processBook } from '../services/books';
import { extractBookMethods, mapBookConcepts } from '../services/book-kb';
import { bookPlanLessons, solveBookLesson } from '../services/book-problems';
import {
  LESSON_JOB,
  pregenerateCourse,
  runCourseLessonJob,
  runTopicLessonJob,
} from '../services/lesson-engine';
import { VOICE_JOB, runVoiceJob, startVoiceJob } from '../services/lesson-voice';
import { enqueue, enqueueAndStart, registerHandler, type Handler } from './queue';

const L3 = (uz: string, ru: string, en: string) => ({ uz, ru, en });

function demoContent(title: { uz: string; ru: string; en: string }): ConceptContent {
  return {
    theory: L3(
      `${title.uz}. (Demo: AI kaliti ulanganda bu yerda to'liq nazariya yoziladi.)`,
      `${title.ru}. (Демо: с ключом AI здесь будет полная теория.)`,
      `${title.en}. (Demo: with an AI key the full theory is written here.)`,
    ),
    examples: [],
    questions: [],
  };
}

/** Writes theory, worked examples and verified practice questions for one concept (SPEC-3 §1 expansion). */
registerHandler('kb.generate_content', async (p, job) => {
  await assertBudget();
  const skillId = String(p.skillId);
  const s = await db.skill.findUniqueOrThrow({
    where: { id: skillId },
    include: {
      requires: { include: { from: { select: { title: true } } } },
      topic: { include: { unit: { include: { track: true } } } },
      bookLinks: { take: 1 },
    },
  });
  const title = s.title as { uz: string; ru: string; en: string };
  // Concepts found in a book are written from that book's pages (faithful to how the book teaches them).
  const link = s.bookLinks[0];
  const sourceText = link
    ? (
        await db.bookPage.findMany({
          where: {
            bookId: link.bookId,
            pageNo: { gte: link.pageFrom, lte: Math.min(link.pageTo, link.pageFrom + 9) },
          },
          orderBy: { pageNo: 'asc' },
        })
      )
        .map((x) => x.text)
        .join('\n')
    : undefined;
  const ai = getAiProvider();
  const res = await generateConceptContent(
    ai,
    {
      title,
      area: s.area,
      grade: s.gradeFrom,
      prerequisites: s.requires.map((e) => (e.from.title as { en: string }).en),
      program:
        s.topic.unit.track.kind === 'base'
          ? undefined
          : (s.topic.unit.track.title as { en: string }).en,
      sourceText,
    },
    () => demoContent(title),
  );
  await recordUsage(job.createdBy, res.usage);
  const c = res.data;
  if (ai.isMock) {
    // Never write placeholder text into the base itself — keep it as a reviewable item only.
    await db.kbItem.create({
      data: { skillId, type: 'note', content: c.theory, source: 'mock', status: 'review' },
    });
    const seed = Date.now().toString(36);
    const tq = [2, 3, 4].flatMap((d) => freshTemplateQuestions(skillId, 2, d, `${seed}-${d}`));
    await insertQuestions(tq);
    return {
      theory: false,
      examples: 0,
      questions: { accepted: tq.length, dropped: 0, drafts: 0 },
      mock: true,
    };
  }
  const hasTheory = s.theory != null;
  const hasExamples = Array.isArray(s.examples) && (s.examples as unknown[]).length > 0;
  await db.skill.update({
    where: { id: skillId },
    data: {
      ...(hasTheory ? {} : { theory: c.theory }),
      ...(hasExamples || c.examples.length === 0
        ? {}
        : { examples: c.examples as unknown as Prisma.InputJsonValue }),
      ...(s.status === 'draft' ? { status: 'review' } : {}),
    },
  });
  if (hasTheory)
    await db.kbItem.create({
      data: { skillId, type: 'theory', content: c.theory, source: 'ai', status: 'review' },
    });
  if (hasExamples)
    for (const ex of c.examples)
      await db.kbItem.create({
        data: {
          skillId,
          type: 'example',
          content: ex as unknown as Prisma.InputJsonValue,
          source: 'ai',
          status: 'review',
        },
      });
  const q = await acceptGenerated(
    c.questions,
    skillId,
    `${skillId}-kb-${Date.now().toString(36)}`,
    ['kb', 'ai'],
  );
  return { theory: !hasTheory, examples: c.examples.length, questions: q };
});

/** Finds concepts missing from a program topic, de-duplicates them against the base, links or creates them. */
registerHandler('kb.expand_topic', async (p, job) => {
  await assertBudget();
  const topicId = String(p.topicId);
  const topic = await db.topic.findUniqueOrThrow({
    where: { id: topicId },
    include: { unit: { include: { track: true } }, skills: true },
  });
  const all = await db.skill.findMany({ select: { id: true, title: true, aliases: true } });
  const existing = all.map((s) => ({ id: s.id, title: (s.title as { en: string }).en }));
  const ai = getAiProvider();
  const ctx = `${(topic.unit.track.title as { en: string }).en} › ${(topic.unit.title as { en: string }).en} › ${(topic.title as { en: string }).en}${p.hint ? `\nNote: ${String(p.hint)}` : ''}`;
  const res = await proposeConcepts(
    ai,
    {
      context: ctx,
      program: (topic.unit.track.title as { en: string }).en,
      existing,
      max: Number(p.max ?? 6),
    },
    () => ({ concepts: [] }),
  );
  await recordUsage(job.createdBy, res.usage);
  const candidates = all.map((s) => ({
    id: s.id,
    names: [...Object.values(s.title as Record<string, string>), ...s.aliases],
  }));
  const ids = new Set(all.map((s) => s.id));
  const edges = await db.skillEdge.findMany({ select: { fromId: true, toId: true } });
  const report: { title: string; action: 'linked' | 'created'; id: string; score?: number }[] = [];
  for (const [i, c] of res.data.concepts.entries()) {
    const names = [c.title.uz, c.title.ru, c.title.en];
    const dup = findDuplicate(names, candidates);
    if (dup.verdict === 'duplicate') {
      if (!topic.skills.some((s) => s.id === dup.id)) await linkToTopic(dup.id, topicId);
      report.push({ title: c.title.en, action: 'linked', id: dup.id, score: dup.score });
      continue;
    }
    const id = conceptSlug(c.title.en, ids);
    ids.add(id);
    await db.skill.create({
      data: {
        id,
        topicId,
        order: topic.skills.length + i,
        title: c.title,
        kind: c.kind,
        area: c.area,
        gradeFrom: c.gradeFrom,
        gradeTo: c.gradeTo,
        status: 'draft',
        source: 'ai',
        sourceRef: `expand:${topicId}${dup.verdict === 'possible' ? `;similar:${dup.id}` : ''}`,
        aliases: names,
      },
    });
    candidates.push({ id, names });
    for (const pre of c.prerequisites.filter((x) => ids.has(x))) {
      if (createsCycle(pre, id, edges)) continue;
      await db.skillEdge.create({ data: { fromId: pre, toId: id } });
      edges.push({ fromId: pre, toId: id });
    }
    await enqueue(
      'kb.generate_content',
      { skillId: id },
      { createdBy: job.createdBy ?? undefined },
    );
    report.push({ title: c.title.en, action: 'created', id });
  }
  return { proposed: res.data.concepts.length, report };
});

/** Queues content generation for every concept of a program that still lacks theory or questions. */
registerHandler('kb.fill_track', async (p, job) => {
  const ordered = await trackSkillsOrdered(String(p.trackSlug));
  let n = 0;
  for (const { skill } of ordered) {
    if (skill.theory != null && skill._count.questions > 0) continue;
    await enqueue(
      'kb.generate_content',
      { skillId: skill.id },
      { createdBy: job.createdBy ?? undefined },
    );
    n++;
  }
  return { queued: n };
});

registerHandler('course.pregenerate', async (p) => ({
  lessons: await pregenerateCourse(
    String(p.courseId),
    String(p.locale) as Locale,
    String(p.userId),
  ),
}));

export const HANDLERS_READY = true;

/** Book ingestion (extract / OCR / plan), then mapping the book onto the base. */
registerHandler('book.ingest', async (p) => {
  const bookId = String(p.bookId);
  const book = await db.book.findUniqueOrThrow({ where: { id: bookId } });
  await processBook(bookId, book.createdById);
  await enqueueAndStart('book.map_concepts', { bookId }, { createdBy: book.createdById });
  return { bookId };
});

registerHandler('book.map_concepts', async (p, job) => {
  await assertBudget();
  const r = await mapBookConcepts(String(p.bookId), job.createdBy);
  // then learn how the book teaches those concepts (methodology for the lesson writer)
  await enqueueAndStart(
    'book.methods',
    { bookId: p.bookId },
    { createdBy: job.createdBy ?? undefined },
  );
  return r;
});

registerHandler('book.methods', async (p, job) => {
  await assertBudget();
  return extractBookMethods(String(p.bookId), job.createdBy);
});

/**
 * Full worked solutions of a whole book: the sections are solved one after another (one job each, so a failure
 * only retries that section and the AI is not flooded with parallel calls).
 */
registerHandler('book.solve_all', async (p, job) => {
  const bookId = String(p.bookId);
  const book = await db.book.findUniqueOrThrow({ where: { id: bookId } });
  const n = bookPlanLessons(book.plan).length;
  if (n)
    await enqueueAndStart(
      'book.solve',
      { bookId, lessonIdx: 0, chain: true },
      { createdBy: job.createdBy ?? undefined },
    );
  return { sections: n };
});

registerHandler('book.solve', async (p, job) => {
  await assertBudget();
  const bookId = String(p.bookId);
  const idx = Number(p.lessonIdx);
  const r = await solveBookLesson(bookId, idx, job.createdBy);
  if (p.chain) {
    const book = await db.book.findUniqueOrThrow({ where: { id: bookId } });
    if (idx + 1 < bookPlanLessons(book.plan).length)
      await enqueueAndStart(
        'book.solve',
        { bookId, lessonIdx: idx + 1, chain: true },
        { createdBy: job.createdBy ?? undefined },
      );
  }
  return r;
});

/** Writes a board lesson (plan → segments → check) and stores it for every student. */
registerHandler(LESSON_JOB, async (p, job) => {
  const result = await writeLesson(p, job);
  // the new lesson is spoken in advance (own voice only); a voice problem must not fail the written lesson
  await startVoiceJob(p.locale as Locale, job.createdBy ?? undefined).catch(() => {});
  return result;
});

/** Speaks the stored lessons in advance; long work goes on in the next job. */
registerHandler(VOICE_JOB, async (p, job) => {
  const locale = p.locale as Locale;
  const r = await runVoiceJob(locale);
  if ('continues' in r && r.continues)
    await startVoiceJob(locale, job.createdBy ?? undefined, job.dedupeKey);
  return r;
});

const writeLesson: Handler = async (p, job) => {
  await assertBudget();
  if (typeof p.skillId === 'string') {
    const { runConceptLessonJob } = await import('../services/concept-lessons');
    return runConceptLessonJob(
      p as { skillId: string; locale: 'uz' | 'ru' | 'en'; userId?: string },
      job.id,
    );
  }
  if (typeof p.lessonId === 'string')
    return runCourseLessonJob(
      p as { lessonId: string; locale: 'uz' | 'ru' | 'en'; userId?: string },
      job.id,
    );
  return runTopicLessonJob(
    p as { topicId: string; locale: 'uz' | 'ru' | 'en'; depth: 'full' | 'deep'; userId?: string },
    job.id,
  );
};
