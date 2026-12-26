import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input, Label, Textarea } from '@/components/ui/input';
import { pageTitle } from '@/lib/page-title';
import { createCourseAction } from './actions';

export const generateMetadata = pageTitle('nav.courses');

export default async function AdminCourses({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('courses');
  const courses = await db.course.findMany({
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { lessons: true } }, book: true },
  });
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">{t('admin')}</h1>
      <div className="grid gap-2">
        {courses.map((c) => (
          <Link key={c.id} href={`/admin/courses/${c.id}`} data-testid="admin-course">
            <Card className="flex items-center justify-between hover:bg-muted">
              <div>
                <p className="font-medium">{c.title}</p>
                <p className="text-xs text-muted-foreground">
                  {t('lessons', { count: c._count.lessons })} · {c.locales.join(', ')}
                  {c.book ? ` · ${t('fromBook', { title: c.book.title })}` : ''}
                </p>
              </div>
              <Badge tone={c.status === 'published' ? 'success' : 'muted'}>{t(c.status)}</Badge>
            </Card>
          </Link>
        ))}
      </div>
      <Card className="space-y-3">
        <CardTitle className="text-base">{t('create')}</CardTitle>
        <form action={createCourseAction} className="space-y-3">
          <div>
            <Label htmlFor="c-title">{t('titleField')}</Label>
            <Input id="c-title" name="title" required />
          </div>
          <div>
            <Label htmlFor="c-desc">{t('description')}</Label>
            <Input id="c-desc" name="description" />
          </div>
          <fieldset className="flex gap-4 text-sm">
            <legend className="mb-1 text-sm font-medium">{t('locales')}</legend>
            {(['uz', 'ru', 'en'] as const).map((l) => (
              <label key={l} className="flex items-center gap-1">
                <input type="checkbox" name={`locale_${l}`} defaultChecked={l === locale} />{' '}
                {l.toUpperCase()}
              </label>
            ))}
          </fieldset>
          <div>
            <Label htmlFor="c-topics">{t('topics')}</Label>
            <Textarea id="c-topics" name="topics" rows={8} placeholder={t('topicsHint')} required />
          </div>
          <Button type="submit" data-testid="create-course">
            {t('create')}
          </Button>
        </form>
      </Card>
    </div>
  );
}
