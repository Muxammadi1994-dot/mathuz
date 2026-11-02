import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import type { Prisma } from '@prisma/client';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { loc } from '@/lib/utils';
import { checkMaterial } from '@/lib/lesson/check';
import { LatexEditor } from '@/components/admin/latex-editor';

/** Admin: edit the textbook material of a written lesson (LaTeX) with a live preview. */
export default async function EditLesson({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const lesson = await db.lesson.findUnique({
    where: { id },
    include: { topic: { select: { title: true } } },
  });
  if (!lesson) notFound();
  const t = await getTranslations('latexEditor');
  const content = lesson.contentJson as { materialLatex?: string };

  async function save(latex: string) {
    'use server';
    await requireUser(['admin']);
    const issues = checkMaterial(latex);
    // formulas that do not compile are not saved; other notes are only warnings
    if (issues.some((x) => x.includes('does not compile') || x.includes('\\begin vs')))
      return { ok: false, issues };
    const row = await db.lesson.findUniqueOrThrow({ where: { id } });
    await db.lesson.update({
      where: { id },
      data: {
        contentJson: {
          ...(row.contentJson as object),
          materialLatex: latex,
          editedAt: new Date().toISOString(),
          // an edited golden lesson is the admin's now: the seed must not overwrite it
          golden: false,
        } as Prisma.InputJsonValue,
      },
    });
    revalidatePath(`/${locale}/admin/lessons/${id}`);
    return { ok: true, issues };
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="mr-auto text-xl font-bold">
          {t('title')}: {loc(lesson.topic.title, locale)}{' '}
          <span className="text-sm font-normal text-muted-foreground">
            {lesson.locale.toUpperCase()}
          </span>
        </h1>
        <Link
          href={`/stage/topic/${lesson.topicId}`}
          className="text-sm text-primary underline underline-offset-2"
        >
          {t('open')}
        </Link>
      </div>
      <p className="text-sm text-muted-foreground">{t('hint')}</p>
      <LatexEditor initial={content.materialLatex ?? ''} locale={lesson.locale} save={save} />
    </div>
  );
}
