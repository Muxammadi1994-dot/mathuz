import { NextResponse, type NextRequest } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { createBook, MAX_BOOK_BYTES } from '@/lib/services/books';
import { enqueueAndStart } from '@/lib/jobs/queue';
import '@/lib/jobs/handlers';

export const runtime = 'nodejs';
export const maxDuration = 300;

/** Admin uploads a textbook PDF (multipart: file, title, grade, locale). */
export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin')
    return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  const form = await req.formData();
  const file = form.get('file');
  if (!(file instanceof File) || file.size === 0)
    return NextResponse.json({ error: 'no_file' }, { status: 400 });
  if (file.size > MAX_BOOK_BYTES) return NextResponse.json({ error: 'too_large' }, { status: 413 });
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (String.fromCharCode(...bytes.slice(0, 5)) !== '%PDF-')
    return NextResponse.json({ error: 'not_pdf' }, { status: 400 });
  const locale = ['uz', 'ru', 'en'].includes(String(form.get('locale')))
    ? String(form.get('locale'))
    : 'uz';
  const grade = Number(form.get('grade')) || undefined;
  const title = String(form.get('title') || file.name.replace(/\.pdf$/i, '')).trim() || 'Book';
  const book = await createBook(user.id, { title, grade, locale }, bytes);
  await enqueueAndStart('book.ingest', { bookId: book.id }, { createdBy: user.id });
  return NextResponse.json({ id: book.id });
}
