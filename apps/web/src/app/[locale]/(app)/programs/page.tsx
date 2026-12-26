import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { loc } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { pageTitle } from '@/lib/page-title';
import { chooseProgramAction } from '../exam/actions';

const KINDS = ['school', 'exam', 'international'] as const;

export const generateMetadata = pageTitle('nav.programs');

export default async function Programs({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const t = await getTranslations('programs');
  const tracks = await db.track.findMany({
    where: { status: 'published' },
    orderBy: { order: 'asc' },
  });
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <p className="text-muted-foreground">{t('subtitle')}</p>
      {KINDS.map((k) => {
        const list = tracks.filter((x) => x.kind === k);
        if (!list.length) return null;
        return (
          <section key={k} className="space-y-2">
            <h2 className="text-lg font-semibold">{t(`kinds.${k}`)}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {list.map((p) => (
                <Card key={p.slug} className="space-y-2" data-testid={`program-${p.slug}`}>
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold">{loc(p.title, locale)}</p>
                    {user.trackSlug === p.slug && <Badge tone="success">{t('current')}</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground">{loc(p.description, locale)}</p>
                  {p.startGrade && (
                    <p className="text-xs text-muted-foreground">
                      {t('grades', { from: p.startGrade, to: p.endGrade ?? 11 })}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    <Button asChild size="sm" variant="outline">
                      <Link href={{ pathname: '/map', query: { track: p.slug } }}>{t('path')}</Link>
                    </Button>
                    {p.examFormat != null && (
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/exam/${p.slug}`} data-testid={`exam-${p.slug}`}>
                          {t('exam')}
                        </Link>
                      </Button>
                    )}
                    {user.role === 'student' && user.trackSlug !== p.slug && (
                      <form action={chooseProgramAction.bind(null, p.slug)}>
                        <Button size="sm" type="submit" data-testid={`choose-${p.slug}`}>
                          {t('choose')}
                        </Button>
                      </form>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
