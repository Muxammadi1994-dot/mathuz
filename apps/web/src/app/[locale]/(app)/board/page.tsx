import { formatDate } from '@/lib/dates';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { listBoards } from '@/lib/services/whiteboard';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { pageTitle } from '@/lib/page-title';
import { createBoardAction } from './actions';

export const generateMetadata = pageTitle('nav.board');

export default async function Boards({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const t = await getTranslations('board');
  const boards = await listBoards(user.id);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <form action={createBoardAction} className="flex gap-2">
        <Input
          name="title"
          placeholder={t('untitled')}
          aria-label={t('untitled')}
          className="max-w-xs"
        />
        <Button type="submit" data-testid="new-board">
          {t('new')}
        </Button>
      </form>
      {boards.length === 0 && <p className="text-muted-foreground">{t('empty')}</p>}
      <div className="grid gap-2 sm:grid-cols-2">
        {boards.map((b) => (
          <Link key={b.id} href={`/board/${b.id}`}>
            <Card className="hover:bg-muted">
              <p className="font-medium">{b.title}</p>
              <p className="text-xs text-muted-foreground">
                {formatDate(b.updatedAt, locale, 'dateTime')}
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
