'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getLocale } from 'next-intl/server';
import { z } from 'zod';
import type { Locale } from '@mathuz/ai';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { parseTopicList } from '@/lib/course-plan';
import { createCourseFromTopics, replacePlan } from '@/lib/services/courses';
import { pregenerateCourse } from '@/lib/services/lesson-engine';
import '@/lib/jobs/handlers';

const LOCALES = ['uz', 'ru', 'en'] as const;

export async function createCourseAction(form: FormData) {
  const admin = await requireUser(['admin']);
  const d = z
    .object({
      title: z.string().trim().min(1).max(200),
      description: z.string().max(2000).optional(),
      topics: z.string().min(1),
    })
    .parse({
      title: form.get('title'),
      description: form.get('description') || undefined,
      topics: form.get('topics'),
    });
  const locales = LOCALES.filter((l) => form.get(`locale_${l}`));
  const c = await createCourseFromTopics(admin.id, {
    title: d.title,
    description: d.description,
    locales: locales.length ? locales : ['uz'],
    topicsText: d.topics,
  });
  redirect(`/${await getLocale()}/admin/courses/${c.id}`);
}

/** Plan editing: one lesson per line ("Title | obj1; obj2 | p.12-18" — page range kept for book courses). */
export async function savePlanAction(courseId: string, form: FormData) {
  await requireUser(['admin']);
  const text = String(form.get('plan') ?? '');
  const lessons = text
    .split(/\r?\n/)
    .filter((l) => l.trim())
    .map((line) => {
      const pages = /\|\s*p\.?\s*(\d+)\s*[-–]\s*(\d+)\s*$/.exec(line);
      const base = pages ? line.slice(0, pages.index) : line;
      const [parsed] = parseTopicList(base);
      return parsed
        ? {
            ...parsed,
            pageFrom: pages ? Number(pages[1]) : undefined,
            pageTo: pages ? Number(pages[2]) : undefined,
          }
        : null;
    })
    .filter((x): x is NonNullable<typeof x> => !!x);
  await replacePlan(courseId, lessons);
  revalidatePath(`/${await getLocale()}/admin/courses/${courseId}`);
}

export async function togglePublishAction(courseId: string) {
  await requireUser(['admin']);
  const c = await db.course.findUniqueOrThrow({ where: { id: courseId } });
  await db.course.update({
    where: { id: courseId },
    data: { status: c.status === 'published' ? 'draft' : 'published' },
  });
  revalidatePath(`/${await getLocale()}/admin/courses/${courseId}`);
}

export async function pregenerateAction(courseId: string, locale: string) {
  const admin = await requireUser(['admin']);
  await pregenerateCourse(courseId, z.enum(LOCALES).parse(locale) as Locale, admin.id);
  revalidatePath(`/${await getLocale()}/admin/courses/${courseId}`);
}
