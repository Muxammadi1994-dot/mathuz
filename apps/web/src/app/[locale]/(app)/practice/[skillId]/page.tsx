import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { getSkill } from '@/lib/services/curriculum';
import { pickNextQuestion, toPublic } from '@/lib/services/practice';
import { isSatSkill } from '@/lib/services/sat';
import { db } from '@/lib/db';
import { loc } from '@/lib/utils';
import { PracticeSession } from '@/components/practice/practice-session';

export default async function PracticePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; skillId: string }>;
  searchParams: Promise<{ level?: string }>;
}) {
  const { locale, skillId } = await params;
  const raw = (await searchParams).level;
  const level = raw === 'a' || raw === 'b' || raw === 'c' ? raw : undefined;
  setRequestLocale(locale);
  const user = await requireUser();
  const skill = await getSkill(skillId);
  if (!skill) notFound();
  const t = await getTranslations('practice');
  const sat = isSatSkill(skillId);
  const q = await pickNextQuestion(user.id, skillId, undefined, level);
  const m = await db.skillMastery.findUnique({
    where: { userId_skillId: { userId: user.id, skillId } },
  });
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <Link
        href={sat ? '/sat' : '/map'}
        className="text-sm text-primary underline underline-offset-2"
      >
        ← {sat ? (await getTranslations('sat'))('back') : t('back')}
      </Link>
      <h1 className="text-xl font-bold">
        {t('title')}: {loc(skill.title, locale)}
      </h1>
      {level && (
        <p className="text-sm text-muted-foreground" data-testid="practice-level">
          {t(`level.${level}`)}
        </p>
      )}
      <PracticeSession
        skillId={skillId}
        initial={q ? toPublic(q, locale) : null}
        initialMastery={m?.pKnown ?? 0}
        level={level}
      />
    </div>
  );
}
