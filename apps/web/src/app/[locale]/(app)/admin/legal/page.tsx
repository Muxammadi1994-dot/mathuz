import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { legalState } from '@/lib/legal';
import { OPERATOR_FIELDS, REQUIRED_TO_PUBLISH } from '@/lib/legal-operator';
import { pageTitle } from '@/lib/page-title';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { saveLegalAction } from './actions';

export const generateMetadata = pageTitle('nav.legal');

export default async function AdminLegal({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ state?: string; field?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('adminLegal');
  const tl = await getTranslations('legal');
  const { state, field } = await searchParams;
  const { operator, published } = await legalState();
  const bad = OPERATOR_FIELDS.find((k) => k === field);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <Card className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <CardTitle className="mr-auto text-base">{t('texts')}</CardTitle>
          <Badge tone={published ? 'success' : 'muted'} data-testid="offer-state">
            {t(published ? 'live' : 'draft')}
          </Badge>
        </div>
        <p className="text-muted-foreground">{t('textsHint')}</p>
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          {(['offer', 'refund'] as const).map((k) => (
            <Link key={k} href={`/${k}`} className="text-primary underline underline-offset-2">
              {tl(k)}
            </Link>
          ))}
        </p>
      </Card>
      <Card className="space-y-3" data-testid="legal-form">
        <CardTitle className="text-base">{t('operator')}</CardTitle>
        {state === 'saved' && (
          <p role="status" className="text-sm text-success">
            {t('saved')}
          </p>
        )}
        {state === 'missing' && (
          <p role="alert" className="text-sm text-danger" data-testid="legal-missing">
            {t('missing', { fields: REQUIRED_TO_PUBLISH.map((k) => tl(`fields.${k}`)).join(', ') })}
          </p>
        )}
        {state === 'error' && (
          <p role="alert" className="text-sm text-danger">
            {t('error', { field: bad ? tl(`fields.${bad}`) : '' })}
          </p>
        )}
        <form action={saveLegalAction} className="grid gap-3 text-sm sm:grid-cols-2">
          {OPERATOR_FIELDS.map((k) => (
            <label key={k} className="space-y-1">
              <span>
                {tl(`fields.${k}`)}
                {REQUIRED_TO_PUBLISH.includes(k) && ' *'}
              </span>
              <Input
                name={k}
                defaultValue={operator[k]}
                autoComplete="off"
                inputMode={
                  k === 'inn' || k === 'account' || k === 'mfo'
                    ? 'numeric'
                    : k === 'phone'
                      ? 'tel'
                      : undefined
                }
              />
            </label>
          ))}
          <label className="flex items-start gap-2 sm:col-span-2">
            <input
              type="checkbox"
              name="publish"
              defaultChecked={!!published}
              className="mt-0.5 h-4 w-4"
              data-testid="legal-publish"
            />
            <span>{t('publish')}</span>
          </label>
          <Button type="submit" size="sm" className="justify-self-start" data-testid="legal-save">
            {t('save')}
          </Button>
        </form>
      </Card>
    </div>
  );
}
