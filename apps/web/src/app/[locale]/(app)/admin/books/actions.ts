'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { analyze, createCourseFromBook } from '@/lib/services/books';
import { enqueueAndStart } from '@/lib/jobs/queue';
import '@/lib/jobs/handlers';

export async function reanalyzeAction(bookId: string) {
  const admin = await requireUser(['admin']);
  await analyze(bookId, admin.id);
  await enqueueAndStart('book.map_concepts', { bookId }, { createdBy: admin.id });
  revalidatePath(`/${await getLocale()}/admin/books/${bookId}`);
}

export async function createCourseFromBookAction(bookId: string, form: FormData) {
  const admin = await requireUser(['admin']);
  const locales = (['uz', 'ru', 'en'] as const).filter((l) => form.get(`locale_${l}`));
  const c = await createCourseFromBook(admin.id, bookId, locales.length ? locales : ['uz']);
  redirect(`/${await getLocale()}/admin/courses/${c.id}`);
}

/** Re-maps the (possibly edited) plan onto the knowledge base. */
export async function mapConceptsAction(bookId: string) {
  const admin = await requireUser(['admin']);
  await enqueueAndStart('book.map_concepts', { bookId }, { createdBy: admin.id });
  revalidatePath(`/${await getLocale()}/admin/books/${bookId}`);
}

/** Finds every exercise of the book and writes its full worked solution (one background job per section). */
export async function solveBookAction(bookId: string) {
  const admin = await requireUser(['admin']);
  await enqueueAndStart('book.solve_all', { bookId }, { createdBy: admin.id });
  revalidatePath(`/${await getLocale()}/admin/books/${bookId}`);
}
