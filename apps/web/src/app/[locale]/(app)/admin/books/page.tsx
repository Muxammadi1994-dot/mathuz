import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { Card, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { pageTitle } from '@/lib/page-title';
import { BookUpload } from '@/components/admin/book-upload';

export const generateMetadata = pageTitle('nav.books');

export default async function Books({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('books');
  const books = await db.book.findMany({ orderBy: { createdAt: 'desc' } });
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <Card className="space-y-3">
        <CardTitle className="text-base">{t('upload')}</CardTitle>
        <BookUpload defaultLocale={locale} />
        <p className="text-xs text-muted-foreground">{t('scannedNote')}</p>
      </Card>
      {books.length === 0 && <p className="text-muted-foreground">{t('empty')}</p>}
      <div className="grid gap-2">
        {books.map((b) => (
          <Link key={b.id} href={`/admin/books/${b.id}`}>
            <Card className="flex items-center justify-between hover:bg-muted">
              <span>
                {b.title}{' '}
                <span className="text-xs text-muted-foreground">
                  · {t('pages', { n: b.pageCount })}
                </span>
              </span>
              <Badge
                tone={
                  b.status === 'analyzed' ? 'success' : b.status === 'failed' ? 'danger' : 'muted'
                }
              >
                {t(`status.${b.status}`)}
              </Badge>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
