import 'server-only';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createClient } from '@supabase/supabase-js';
import type { Prisma } from '@prisma/client';
import { PDFDocument } from 'pdf-lib';
import { analyzeBookPlan, getAiProvider, transcribePdfPages, type BookPlan } from '@mathuz/ai';
import { db } from '../db';
import { env } from '../env';
import { recordUsage } from '../ai/usage';
import { extractPages } from '../books/extract';
import { detectPlan, looksScanned } from '../books/plan';
import { createCourse } from './courses';
import { syncCourseSkills } from './book-kb';

export const MAX_BOOK_BYTES = 80 * 1024 * 1024;
const LOCAL_DIR = join(process.cwd(), '.data', 'books');

function supabase() {
  const e = env();
  return e.AUDIO_STORAGE === 'supabase' && e.NEXT_PUBLIC_SUPABASE_URL && e.SUPABASE_SERVICE_ROLE_KEY
    ? createClient(e.NEXT_PUBLIC_SUPABASE_URL, e.SUPABASE_SERVICE_ROLE_KEY, {
        auth: { persistSession: false },
      })
    : null;
}

/** Stores the original PDF (Supabase Storage "books" bucket when configured, local disk otherwise). */
async function storeFile(key: string, bytes: Uint8Array) {
  const sb = supabase();
  if (sb) {
    const { error } = await sb.storage
      .from('books')
      .upload(key, bytes, { contentType: 'application/pdf', upsert: true });
    if (error) throw error;
    return;
  }
  await mkdir(LOCAL_DIR, { recursive: true });
  await writeFile(join(LOCAL_DIR, key), bytes);
}

export async function readBookFile(key: string): Promise<Uint8Array> {
  const sb = supabase();
  if (sb) {
    const { data, error } = await sb.storage.from('books').download(key);
    if (error || !data) throw error ?? new Error('not_found');
    return new Uint8Array(await data.arrayBuffer());
  }
  return new Uint8Array(await readFile(join(LOCAL_DIR, key)));
}

/** OCR for scanned books: send 5-page PDF slices to Claude (real AI only). */
async function ocr(bytes: Uint8Array, pageCount: number, userId: string): Promise<string[]> {
  const ai = getAiProvider();
  const out = Array.from({ length: pageCount }, () => '');
  if (ai.isMock) return out;
  const src = await PDFDocument.load(bytes);
  for (let first = 0; first < pageCount; first += 5) {
    const count = Math.min(5, pageCount - first);
    const slice = await PDFDocument.create();
    (
      await slice.copyPages(
        src,
        Array.from({ length: count }, (_, i) => first + i),
      )
    ).forEach((p) => slice.addPage(p));
    const res = await transcribePdfPages(ai, {
      pdfBase64: Buffer.from(await slice.save()).toString('base64'),
      firstPageNo: first + 1,
      count,
    });
    await recordUsage(userId, res.usage);
    for (const p of res.data.pages)
      if (p.pageNo >= 1 && p.pageNo <= pageCount) out[p.pageNo - 1] = p.text;
  }
  return out;
}

/** Stores the PDF and creates the book record; the heavy part runs as a background job (`book.ingest`). */
export async function createBook(
  adminId: string,
  meta: { title: string; grade?: number; locale: string },
  bytes: Uint8Array,
) {
  const fileKey = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.pdf`;
  await storeFile(fileKey, bytes);
  return db.book.create({
    data: {
      title: meta.title.slice(0, 200),
      grade: meta.grade,
      locale: meta.locale,
      fileKey,
      createdById: adminId,
    },
  });
}

/**
 * Full pipeline (SPEC-2 §3): extract text per page (OCR if scanned) → detect the book's own plan or build one
 * (heuristics, refined by the AI when a key is configured). The admin then reviews the plan once.
 * Idempotent — a retried job starts over from the stored PDF.
 */
export async function processBook(bookId: string, adminId: string) {
  const book = await db.book.findUniqueOrThrow({ where: { id: bookId } });
  try {
    const bytes = await readBookFile(book.fileKey);
    let pages = await extractPages(bytes);
    if (looksScanned(pages)) pages = await ocr(bytes, pages.length, adminId);
    await db.bookPage.deleteMany({ where: { bookId } });
    await db.bookPage.createMany({
      data: pages.map((text, i) => ({ bookId, pageNo: i + 1, text: text.slice(0, 20_000) })),
    });
    await db.book.update({
      where: { id: bookId },
      data: { pageCount: pages.length, status: 'extracted' },
    });
    await analyze(bookId, adminId);
  } catch (e) {
    await db.book.update({
      where: { id: bookId },
      data: { status: 'failed', error: e instanceof Error ? e.message.slice(0, 500) : 'error' },
    });
    throw e;
  }
}

/** (Re-)builds the lesson plan from the stored page texts. */
export async function analyze(bookId: string, userId: string) {
  const book = await db.book.findUniqueOrThrow({ where: { id: bookId } });
  const pages = (await db.bookPage.findMany({ where: { bookId }, orderBy: { pageNo: 'asc' } })).map(
    (p) => p.text,
  );
  const detected = detectPlan(pages);
  const draft: BookPlan = { hasPlan: detected.source === 'toc', lessons: detected.lessons };
  const tocText = pages
    .slice(0, 12)
    .filter((p) => /(mundarija|содержание|оглавление|contents)/i.test(p))
    .join('\n\n');
  const pageHeads = pages
    .map((p, i) => `[${i + 1}] ${p.split('\n').slice(0, 3).join(' / ').slice(0, 160)}`)
    .join('\n');
  const res = await analyzeBookPlan(getAiProvider(), {
    title: book.title,
    grade: book.grade,
    pageCount: pages.length,
    tocText,
    pageHeads,
    draft,
  });
  await recordUsage(userId, res.usage);
  const lessons = res.data.lessons
    .map((l) => ({
      ...l,
      pageFrom: Math.max(1, Math.min(pages.length, l.pageFrom)),
      pageTo: Math.max(1, Math.min(pages.length, Math.max(l.pageFrom, l.pageTo))),
    }))
    .slice(0, 300);
  await db.book.update({
    where: { id: bookId },
    data: {
      hasPlan: res.data.hasPlan,
      plan: { source: detected.source, lessons } as unknown as Prisma.InputJsonValue,
      status: 'analyzed',
      error: null,
    },
  });
}

/** Creates a (draft) course whose lessons follow the book plan; lesson content is generated from the page ranges. */
export async function createCourseFromBook(adminId: string, bookId: string, locales: string[]) {
  const book = await db.book.findUniqueOrThrow({ where: { id: bookId } });
  const plan =
    (
      book.plan as {
        lessons: { title: string; objectives: string[]; pageFrom: number; pageTo: number }[];
      } | null
    )?.lessons ?? [];
  if (plan.length === 0) throw new Error('no_plan');
  const course = await createCourse(adminId, { title: book.title, locales, bookId, lessons: plan });
  await syncCourseSkills(bookId);
  return course;
}
