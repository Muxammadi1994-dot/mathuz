import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireLearner } from '@/lib/auth/guard';
import { pageTitle } from '@/lib/page-title';
import { DESMOS_METHODS, DESMOS_SLOW } from '@/lib/sat-desmos';
import { loc } from '@/lib/utils';
import { MathText } from '@/components/math/math-text';
import { Card } from '@/components/ui/card';

export const generateMetadata = pageTitle('sat.des.title');

export default async function DesmosPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireLearner();
  const t = await getTranslations('sat');
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link href="/sat" className="text-sm text-primary underline underline-offset-2">
        ← {t('back')}
      </Link>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">{t('des.title')}</h1>
        <p className="text-muted-foreground">{t('des.desc')}</p>
      </div>
      <ol className="space-y-4">
        {DESMOS_METHODS.map((m, i) => (
          <li key={i}>
            <Card className="space-y-3" data-testid="desmos-method">
              <h2 className="font-semibold">
                {i + 1}. {loc(m.title, locale)}
              </h2>
              <p className="text-sm">
                <span className="text-muted-foreground">{t('des.example')}: </span>
                <MathText lang="en" text={m.question} />{' '}
                <span className="font-semibold whitespace-nowrap">
                  → <MathText lang="en" text={m.answer} />
                </span>
              </p>
              <div className="text-sm">
                <span className="text-muted-foreground">{t('des.type')}:</span>
                <pre className="mt-1 overflow-x-auto rounded-lg bg-muted p-3 font-mono text-sm">
                  {m.type.join('\n')}
                </pre>
              </div>
              <MathText as="p" text={loc(m.how, locale)} className="text-sm" />
              <p className="text-sm">
                <span className="font-medium">{t('des.careful')}: </span>
                <MathText text={loc(m.careful, locale)} />
              </p>
              <Link
                href={`/practice/${m.skillId}`}
                className="inline-block text-sm text-primary underline-offset-4 hover:underline"
              >
                {t('des.practice')} →
              </Link>
            </Card>
          </li>
        ))}
      </ol>
      <Card className="space-y-2">
        <h2 className="font-semibold">{t('des.slowTitle')}</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          {DESMOS_SLOW.map((x, i) => (
            <MathText key={i} as="li" text={loc(x, locale)} />
          ))}
        </ul>
      </Card>
    </div>
  );
}
