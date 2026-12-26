import { getTranslations, setRequestLocale } from 'next-intl/server';
import { requireUser } from '@/lib/auth/guard';
import { formatDate } from '@/lib/dates';
import { CLIENT_SERIOUS, KEEP_DAYS, listErrors } from '@/lib/errors';
import { pageTitle } from '@/lib/page-title';
import { Link } from '@/i18n/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ConfirmButton } from '@/components/ui/confirm-button';
import { resolveErrorsAction, testErrorAction } from './actions';

export const generateMetadata = pageTitle('nav.errors');

const TONE = { server: 'danger', worker: 'danger', client: 'warning' } as const;

export default async function AdminErrors({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ resolved?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('adminErrors');
  const resolved = (await searchParams).resolved === '1';
  const rows = await listErrors(resolved);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-bold">{t('title')}</h1>
        <form action={testErrorAction}>
          <Button type="submit" size="sm" variant="ghost" data-testid="errors-test">
            {t('test')}
          </Button>
        </form>
        {!resolved && rows.length > 1 && (
          <form action={resolveErrorsAction.bind(null, null)}>
            <ConfirmButton size="sm" variant="outline" question={t('allQuestion')}>
              {t('all')}
            </ConfirmButton>
          </form>
        )}
      </div>
      <p className="text-sm text-muted-foreground">
        {t('hint', { n: CLIENT_SERIOUS, days: KEEP_DAYS })}
      </p>
      <nav className="flex gap-2 text-sm">
        {[false, true].map((r) => (
          <Link
            key={String(r)}
            href={r ? '/admin/errors?resolved=1' : '/admin/errors'}
            aria-current={r === resolved ? 'page' : undefined}
            className={`rounded-full border px-3 py-1 ${r === resolved ? 'border-primary bg-accent text-primary' : 'border-border'}`}
          >
            {t(r ? 'resolvedTab' : 'openTab')}
          </Link>
        ))}
      </nav>
      {rows.length === 0 && (
        <Card className="text-sm text-muted-foreground" data-testid="errors-none">
          {t('none')}
        </Card>
      )}
      {rows.map((e) => (
        <Card key={e.id} className="space-y-2" data-testid="error-row">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <Badge tone={TONE[e.source as keyof typeof TONE] ?? 'muted'}>
              {t(`source.${e.source}` as never)}
            </Badge>
            <span className="font-medium">{t('times', { n: e.count })}</span>
            <span className="mr-auto text-muted-foreground">
              {t('last', { date: formatDate(e.lastAt, locale, 'dateTime') })}
            </span>
            {!resolved && (
              <form action={resolveErrorsAction.bind(null, e.id)}>
                <Button type="submit" size="sm" variant="outline" data-testid="error-resolve">
                  {t('resolve')}
                </Button>
              </form>
            )}
          </div>
          <p className="break-words font-mono text-sm">{e.message}</p>
          {e.path && <p className="break-all text-xs text-muted-foreground">{e.path}</p>}
          {e.stack && (
            <details>
              <summary className="cursor-pointer text-xs text-primary">{t('details')}</summary>
              <pre className="mt-1 max-h-60 overflow-auto rounded-lg bg-muted p-2 text-xs">
                {e.stack}
              </pre>
            </details>
          )}
        </Card>
      ))}
    </div>
  );
}
