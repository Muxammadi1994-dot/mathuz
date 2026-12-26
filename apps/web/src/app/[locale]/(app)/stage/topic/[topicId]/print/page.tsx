import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound, redirect } from 'next/navigation';
import type { Locale } from '@mathuz/ai';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { resolveTopicStage } from '@/lib/services/lesson-engine';
import { renderLatexMaterial, type MaterialLocale } from '@/lib/latex/render';
import { loc } from '@/lib/utils';
import { MathText } from '@/components/math/math-text';
import { PrintButton } from '@/components/ui/print-button';

/** The lesson's material as a printable handout ("Save as PDF" in the print dialog). */
export default async function PrintLesson({
  params,
}: {
  params: Promise<{ locale: string; topicId: string }>;
}) {
  const { locale, topicId } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const topic = await db.topic.findUnique({ where: { id: topicId } });
  if (!topic) notFound();
  const r = await resolveTopicStage(topicId, locale as Locale, user);
  if (r.state !== 'ready') redirect(`/${locale}/stage/topic/${topicId}`);
  const t = await getTranslations('print');
  const objectives = r.lesson.objectives ?? [];
  return (
    <article className="mx-auto max-w-3xl space-y-4 print:max-w-none">
      <div className="flex items-start gap-3">
        <div className="mr-auto">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            OnlineMath · {t('handout')}
          </p>
          <h1 className="text-2xl font-bold">{r.lesson.title || loc(topic.title, locale)}</h1>
        </div>
        <PrintButton label={t('print')} />
      </div>
      {objectives.length > 0 && (
        <section className="rounded-lg border border-border p-3 text-sm">
          <p className="font-semibold">{t('objectives')}</p>
          <ul className="list-disc pl-5">
            {objectives.map((o) => (
              <MathText key={o} as="li" text={o} />
            ))}
          </ul>
        </section>
      )}
      <div
        className="tex-material"
        data-testid="print-material"
        dangerouslySetInnerHTML={{
          __html: renderLatexMaterial(r.lesson.materialLatex, locale as MaterialLocale),
        }}
      />
      {r.lesson.summary && (
        <section className="rounded-lg bg-muted p-3 text-sm">
          <p className="font-semibold">{t('summary')}</p>
          <MathText as="p" text={r.lesson.summary} />
        </section>
      )}
    </article>
  );
}
