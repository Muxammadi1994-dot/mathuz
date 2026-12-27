import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { getSkill } from '@/lib/services/curriculum';
import { loc } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mathAnswer } from '@/lib/math-answer';
import { MathText } from '@/components/math/math-text';
import { QuestionStem } from '@/components/math/question-stem';

interface Example {
  problem: Record<string, string>;
  steps: Record<string, string[]>;
  answer: string;
  answerLocalized?: Record<string, string>;
  figure?: unknown;
}

export default async function SkillPage({
  params,
}: {
  params: Promise<{ locale: string; skillId: string }>;
}) {
  const { locale, skillId } = await params;
  setRequestLocale(locale);
  await requireUser();
  const skill = await getSkill(skillId);
  if (!skill) notFound();
  const t = await getTranslations('skill');
  const examples = (skill.examples as Example[] | null) ?? [];
  return (
    <article className="space-y-5">
      <p className="text-sm text-muted-foreground">
        {loc(skill.topic.unit.track.title, locale)} · {loc(skill.topic.unit.title, locale)}
      </p>
      <h1 className="text-2xl font-bold">{loc(skill.title, locale)}</h1>
      {skill.theory != null && (
        <Card>
          <CardTitle className="mb-2">{t('theory')}</CardTitle>
          <MathText as="p" className="whitespace-pre-line" text={loc(skill.theory, locale)} />
        </Card>
      )}
      {examples.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">{t('examples')}</h2>
          {examples.map((ex, i) => (
            <Card key={i} className="space-y-2">
              <p className="text-sm font-medium text-primary">{t('example', { n: i + 1 })}</p>
              <QuestionStem text={loc(ex.problem, locale)} figure={ex.figure} locale={locale} />
              <ol className="list-decimal space-y-1 pl-5 text-sm">
                {(ex.steps[locale] ?? ex.steps.uz ?? []).map((s, k) => (
                  <MathText key={k} as="li" text={s} />
                ))}
              </ol>
              <p className="text-sm">
                <span className="font-medium">{t('answer')}: </span>
                <MathText
                  text={mathAnswer(
                    ex.answerLocalized ? loc(ex.answerLocalized, locale) : ex.answer,
                  )}
                />
              </p>
            </Card>
          ))}
        </section>
      )}
      <div className="flex gap-2">
        <Button asChild>
          <Link href={`/practice/${skill.id}`}>{t('practice')}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={`/stage/concept/${skill.id}`}>{t('lesson')}</Link>
        </Button>
      </div>
    </article>
  );
}
