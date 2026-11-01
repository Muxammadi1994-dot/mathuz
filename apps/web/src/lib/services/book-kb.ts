import 'server-only';
import { getAiProvider, proposeConcepts } from '@mathuz/ai';
import { db } from '../db';
import { recordUsage } from '../ai/usage';
import { matchLesson, mergeRanges, overlapping, stripNumbering } from '../books/concepts';
import { conceptSlug, findDuplicate } from '../kb/dedup';
import { createsCycle } from '../kb/graph';
import { enqueue } from '../jobs/queue';

interface PlanLesson {
  title: string;
  objectives: string[];
  pageFrom: number;
  pageTo: number;
}

const LIBRARY = 'library';

/** Home topic for concepts first found in a book: hidden "library" track → unit/topic per book. */
async function bookTopic(book: { id: string; title: string }) {
  const name = { uz: book.title, ru: book.title, en: book.title };
  await db.track.upsert({
    where: { id: LIBRARY },
    update: {},
    create: {
      id: LIBRARY,
      slug: LIBRARY,
      order: 999,
      kind: 'base',
      status: 'hidden',
      title: { uz: 'Kitoblar', ru: 'Книги', en: 'Books' },
      description: {
        uz: 'Kitoblardan bazaga qo‘shilgan tushunchalar',
        ru: 'Понятия, добавленные в базу из книг',
        en: 'Concepts added to the base from books',
      },
    },
  });
  const id = `lib-${book.id}`;
  await db.unit.upsert({
    where: { id },
    update: {},
    create: { id, trackId: LIBRARY, order: 0, title: name },
  });
  await db.topic.upsert({
    where: { id },
    update: {},
    create: { id, unitId: id, order: 0, title: name },
  });
  return id;
}

/**
 * Maps every plan lesson of a book to base concepts (SPEC-3 §4): existing concepts are linked (no copies), concepts
 * the AI finds missing are added to the base as drafts (source = book) and get content written from the book pages.
 */
export async function mapBookConcepts(bookId: string, userId?: string | null) {
  const book = await db.book.findUniqueOrThrow({ where: { id: bookId } });
  const plan = ((book.plan as { lessons?: PlanLesson[] } | null)?.lessons ?? []).slice(0, 300);
  const pages = await db.bookPage.findMany({ where: { bookId }, orderBy: { pageNo: 'asc' } });
  const text = (a: number, b: number) =>
    pages
      .filter((p) => p.pageNo >= a && p.pageNo <= b)
      .map((p) => p.text)
      .join('\n');
  const all = await db.skill.findMany({
    where: {
      status: { not: 'archived' },
      topic: { unit: { track: { status: { not: 'archived' } } } },
    },
    select: { id: true, title: true, aliases: true, gradeFrom: true, gradeTo: true },
  });
  const candidates = all.map((s) => ({
    id: s.id,
    names: [...Object.values(s.title as Record<string, string>), ...s.aliases],
    gradeFrom: s.gradeFrom,
    gradeTo: s.gradeTo,
  }));
  const ids = new Set(all.map((s) => s.id));
  const edges = await db.skillEdge.findMany({ select: { fromId: true, toId: true } });
  const ai = getAiProvider();
  const links: { skillId: string; pageFrom: number; pageTo: number }[] = [];
  let created = 0;
  let topicId: string | null = null;

  for (const l of plan) {
    const body = text(l.pageFrom, l.pageTo);
    for (const m of matchLesson({ title: l.title, text: body }, candidates, { grade: book.grade }))
      links.push({ skillId: m.id, pageFrom: l.pageFrom, pageTo: l.pageTo });
    if (ai.isMock) continue; // demo: link only; real AI proposes what the base is missing
    const res = await proposeConcepts(
      ai,
      {
        context: `Textbook "${book.title}"${book.grade ? `, grade ${book.grade}` : ''}. Lesson: ${l.title}\n\n${body}`,
        existing: all.map((s) => ({ id: s.id, title: (s.title as { en: string }).en })),
        max: 4,
      },
      () => ({ concepts: [] }),
    );
    await recordUsage(userId ?? null, res.usage);
    for (const c of res.data.concepts) {
      const names = [c.title.uz, c.title.ru, c.title.en];
      const dup = findDuplicate(names, candidates);
      if (dup.verdict === 'duplicate') {
        links.push({ skillId: dup.id, pageFrom: l.pageFrom, pageTo: l.pageTo });
        continue;
      }
      topicId ??= await bookTopic(book);
      const id = conceptSlug(c.title.en, ids);
      ids.add(id);
      await db.skill.create({
        data: {
          id,
          topicId,
          order: created,
          title: c.title,
          kind: c.kind,
          area: c.area,
          gradeFrom: c.gradeFrom,
          gradeTo: c.gradeTo,
          status: 'draft',
          source: 'book',
          sourceRef: `book:${bookId}:p${l.pageFrom}-${l.pageTo}${dup.verdict === 'possible' ? `;similar:${dup.id}` : ''}`,
          aliases: [...names, stripNumbering(l.title)],
        },
      });
      created++;
      candidates.push({ id, names, gradeFrom: c.gradeFrom, gradeTo: c.gradeTo });
      for (const pre of c.prerequisites.filter((x) => ids.has(x))) {
        if (createsCycle(pre, id, edges)) continue;
        await db.skillEdge.create({ data: { fromId: pre, toId: id } });
        edges.push({ fromId: pre, toId: id });
      }
      links.push({ skillId: id, pageFrom: l.pageFrom, pageTo: l.pageTo });
      await enqueue('kb.generate_content', { skillId: id }, { createdBy: userId ?? undefined });
    }
  }

  const merged = mergeRanges(links);
  await db.$transaction([
    db.bookSkill.deleteMany({ where: { bookId } }),
    db.bookSkill.createMany({
      data: [...merged].map(([skillId, r]) => ({ bookId, skillId, ...r })),
    }),
  ]);
  await syncCourseSkills(bookId);
  return { lessons: plan.length, linked: merged.size - created, created };
}

/** Course lessons built from the book teach the concepts found on their pages. */
export async function syncCourseSkills(bookId: string) {
  const links = await db.bookSkill.findMany({ where: { bookId } });
  const lessons = await db.courseLesson.findMany({ where: { course: { bookId } } });
  for (const l of lessons)
    await db.courseLesson.update({
      where: { id: l.id },
      data: { skillIds: [...new Set(overlapping(l, links))] },
    });
}

export function bookConcepts(bookId: string) {
  return db.bookSkill.findMany({
    where: { bookId },
    include: { skill: { select: { id: true, title: true, status: true, source: true } } },
    orderBy: { pageFrom: 'asc' },
  });
}

/**
 * Where these concepts are taught in books that have a published course (SPEC-3 §4: book-based learning points
 * the student to "their" book).
 */
export async function bookRefs(skillIds: string[]) {
  if (!skillIds.length) return [];
  const rows = await db.bookSkill.findMany({
    where: { skillId: { in: skillIds } },
    include: {
      book: {
        select: {
          id: true,
          title: true,
          courses: { where: { status: 'published' }, select: { id: true }, take: 1 },
        },
      },
    },
  });
  return rows
    .filter((r) => r.book.courses.length)
    .map((r) => ({
      skillId: r.skillId,
      bookTitle: r.book.title,
      courseId: r.book.courses[0]!.id,
      pageFrom: r.pageFrom,
      pageTo: r.pageTo,
    }));
}

/**
 * SPEC-4 §22: for every plan lesson, learn how the book teaches the concepts on its pages and store it as an
 * internal "method" note of the knowledge base (used by the lesson writer, never shown to students).
 */
export async function extractBookMethods(bookId: string, userId?: string | null) {
  const { extractMethodNotes } = await import('@mathuz/ai');
  const book = await db.book.findUniqueOrThrow({ where: { id: bookId } });
  const plan = ((book.plan as { lessons?: PlanLesson[] } | null)?.lessons ?? []).slice(0, 300);
  const links = await db.bookSkill.findMany({
    where: { bookId },
    include: { skill: { select: { id: true, title: true } } },
  });
  const ai = getAiProvider();
  let written = 0;
  for (const l of plan) {
    const concepts = links
      .filter((x) => x.pageFrom <= l.pageTo && x.pageTo >= l.pageFrom)
      .map((x) => ({ id: x.skillId, title: (x.skill.title as { en: string }).en }));
    if (!concepts.length) continue;
    const pages = (
      await db.bookPage.findMany({
        where: { bookId, pageNo: { gte: l.pageFrom, lte: l.pageTo } },
        orderBy: { pageNo: 'asc' },
      })
    )
      .map((p) => `[${p.pageNo}] ${p.text}`)
      .join('\n');
    const first = pages.replace(/\s+/g, ' ').slice(0, 160);
    const res = await extractMethodNotes(
      ai,
      { bookTitle: book.title, grade: book.grade, lessonTitle: l.title, pages, concepts },
      () => ({
        notes: concepts.map((c) => ({
          conceptId: c.id,
          introduction: `"${book.title}" (pp. ${l.pageFrom}–${l.pageTo}) opens with: ${first}`,
          sequence: 'definition → examples → exercises',
          examples: 'numbered examples, then exercises from easy to hard',
          pitfalls: '',
        })),
      }),
    );
    await recordUsage(userId ?? null, res.usage);
    const ref = `book:${bookId}:p${l.pageFrom}-${l.pageTo}`;
    for (const n of res.data.notes) {
      if (!concepts.some((c) => c.id === n.conceptId)) continue;
      const text = [
        `Textbook "${book.title}"${book.grade ? `, grade ${book.grade}` : ''}, pp. ${l.pageFrom}–${l.pageTo}.`,
        `Introduction: ${n.introduction}`,
        `Sequence: ${n.sequence}`,
        `Examples: ${n.examples}`,
        n.pitfalls && `Pitfalls: ${n.pitfalls}`,
      ]
        .filter(Boolean)
        .join('\n');
      await db.kbItem.deleteMany({
        where: { skillId: n.conceptId, type: 'method', sourceRef: ref },
      });
      await db.kbItem.create({
        data: {
          skillId: n.conceptId,
          type: 'method',
          content: { uz: text, ru: text, en: text },
          source: 'book',
          sourceRef: ref,
          status: 'published',
        },
      });
      written++;
    }
  }
  return { methods: written };
}
