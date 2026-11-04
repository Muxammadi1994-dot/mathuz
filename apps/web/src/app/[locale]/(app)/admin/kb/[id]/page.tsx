import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { AREAS, getConcept } from '@/lib/services/kb';
import { loc } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input, Label, Select, Textarea } from '@/components/ui/input';
import { MathText } from '@/components/math/math-text';
import {
  aiExpandAction,
  aiFillAction,
  addItemAction,
  addPrereqAction,
  deleteItemAction,
  linkTopicAction,
  promoteItemAction,
  removePrereqAction,
  updateConceptAction,
} from '../actions';

export default async function ConceptPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { locale, id: raw } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const id = decodeURIComponent(raw);
  const c = await getConcept(id);
  if (!c) notFound();
  const t = await getTranslations('kb');
  const ta = await getTranslations('areas');
  const tracks = await db.track.findMany({
    orderBy: { order: 'asc' },
    select: { id: true, slug: true },
  });
  const title = c.title as Record<string, string>;
  const err = (await searchParams).error;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-bold" data-testid="concept-title">
          {loc(c.title, locale)}
        </h1>
        <Badge tone={c.status === 'published' ? 'success' : 'warning'}>
          {t(`statuses.${c.status as 'draft'}`)}
        </Badge>
        <Badge tone="muted">{c.source}</Badge>
        <span className="font-mono text-xs text-muted-foreground">{c.id}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <form action={aiFillAction.bind(null, c.id)}>
          <Button size="sm" variant="outline" type="submit" data-testid="ai-fill">
            {t('aiFill')}
          </Button>
        </form>
        <form action={aiExpandAction.bind(null, c.topicId)}>
          <Button size="sm" variant="outline" type="submit" data-testid="ai-expand">
            {t('aiExpand')}
          </Button>
        </form>
      </div>
      {err === 'cycle' && (
        <p className="text-danger" role="alert">
          {t('cycle')}
        </p>
      )}

      <Card className="space-y-3">
        <CardTitle className="text-base">{t('edit')}</CardTitle>
        <form action={updateConceptAction.bind(null, c.id)} className="grid gap-3 sm:grid-cols-3">
          {(['uz', 'ru', 'en'] as const).map((l) => (
            <div key={l}>
              <Label htmlFor={`t-${l}`}>{l.toUpperCase()}</Label>
              <Input id={`t-${l}`} name={`title_${l}`} defaultValue={title[l] ?? ''} />
            </div>
          ))}
          <div className="sm:col-span-3">
            <Label htmlFor="aliases">{t('aliases')}</Label>
            <Input id="aliases" name="aliases" defaultValue={c.aliases.join(', ')} />
          </div>
          <div>
            <Label htmlFor="area">{t('area')}</Label>
            <Select id="area" name="area" defaultValue={c.area ?? ''}>
              <option value="">—</option>
              {AREAS.map((a) => (
                <option key={a} value={a}>
                  {ta(a)}
                </option>
              ))}
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label htmlFor="gf">{t('grade')} ≥</Label>
              <Input
                id="gf"
                name="gradeFrom"
                type="number"
                min={1}
                max={12}
                defaultValue={c.gradeFrom ?? undefined}
              />
            </div>
            <div>
              <Label htmlFor="gt">≤</Label>
              <Input
                id="gt"
                name="gradeTo"
                type="number"
                min={1}
                max={12}
                defaultValue={c.gradeTo ?? undefined}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="st">{t('status')}</Label>
            <Select id="st" name="status" defaultValue={c.status} data-testid="concept-status">
              {(['draft', 'review', 'published'] as const).map((s) => (
                <option key={s} value={s}>
                  {t(`statuses.${s}`)}
                </option>
              ))}
            </Select>
          </div>
          <div className="sm:col-span-3">
            <Button type="submit" size="sm" data-testid="concept-save">
              {t('save')}
            </Button>
          </div>
        </form>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="space-y-2">
          <CardTitle className="text-base">{t('requires')}</CardTitle>
          <ul className="space-y-1 text-sm" data-testid="prereq-list">
            {c.requires.map((e) => (
              <li key={e.fromId} className="flex items-center justify-between gap-2">
                <Link
                  href={`/admin/kb/${encodeURIComponent(e.fromId)}`}
                  className="text-primary underline underline-offset-2"
                >
                  {loc(e.from.title, locale)}
                </Link>
                <form action={removePrereqAction.bind(null, c.id, e.fromId)}>
                  <Button size="sm" variant="ghost" type="submit">
                    {t('remove')}
                  </Button>
                </form>
              </li>
            ))}
          </ul>
          <form action={addPrereqAction.bind(null, c.id)} className="flex gap-2">
            <Input
              name="fromId"
              placeholder={t('addPrereq')}
              aria-label={t('addPrereq')}
              data-testid="prereq-input"
            />
            <Button size="sm" type="submit" data-testid="prereq-add">
              {t('add')}
            </Button>
          </form>
          <p className="pt-2 text-sm font-medium">{t('unlocks')}</p>
          <ul className="text-sm">
            {c.prereqOf.map((e) => (
              <li key={e.toId}>
                <Link
                  href={`/admin/kb/${encodeURIComponent(e.toId)}`}
                  className="text-primary underline underline-offset-2"
                >
                  {loc(e.to.title, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="space-y-2">
          <CardTitle className="text-base">{t('programs')}</CardTitle>
          <ul className="space-y-1 text-sm">
            <li>
              {loc(c.topic.unit.track.title, locale)} › {loc(c.topic.title, locale)}{' '}
              <Badge tone="muted">{t('home')}</Badge>
            </li>
            {c.inTopics.map((x) => (
              <li key={x.topicId}>
                {loc(x.topic.unit.track.title, locale)} › {loc(x.topic.title, locale)}
              </li>
            ))}
          </ul>
          <form action={linkTopicAction.bind(null, c.id)} className="flex gap-2">
            <Input name="topicId" placeholder={t('linkTopic')} aria-label={t('linkTopic')} />
            <Button size="sm" type="submit">
              {t('link')}
            </Button>
          </form>
          {c.bookLinks.length > 0 && (
            <>
              <p className="pt-2 text-sm font-medium">{t('books')}</p>
              <ul className="text-sm">
                {c.bookLinks.map((b) => (
                  <li key={b.bookId}>
                    {b.book.title}, {b.pageFrom}–{b.pageTo}
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="text-sm">
            {t('questions')}: {c._count.questions}
          </p>
        </Card>
      </div>

      <Card className="space-y-3">
        <CardTitle className="text-base">{t('items')}</CardTitle>
        {c.theory != null && (
          <div className="rounded-lg bg-muted p-3 text-sm">
            <p className="mb-1 font-medium">{t('seedTheory')}</p>
            <MathText as="p" text={loc(c.theory, locale)} />
          </div>
        )}
        {c.items.map((it) => (
          <div
            key={it.id}
            className="space-y-1 rounded-lg border border-border p-3 text-sm"
            data-testid="kb-item"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{t(`types.${it.type as 'theory'}`)}</Badge>
              <Badge tone={it.track ? 'warning' : 'success'}>
                {it.track ? `${t('programLayer')}: ${it.track.slug}` : t('base')}
              </Badge>
              <Badge tone="muted">{it.source}</Badge>
              <span className="ml-auto flex gap-1">
                {it.track && (
                  <form action={promoteItemAction.bind(null, c.id, it.id)}>
                    <Button size="sm" variant="ghost" type="submit">
                      {t('promote')}
                    </Button>
                  </form>
                )}
                <form action={deleteItemAction.bind(null, c.id, it.id)}>
                  <Button size="sm" variant="ghost" type="submit">
                    {t('remove')}
                  </Button>
                </form>
              </span>
            </div>
            <MathText as="p" text={loc(it.content, locale)} />
          </div>
        ))}
        <form action={addItemAction.bind(null, c.id)} className="grid gap-2 sm:grid-cols-2">
          <div>
            <Label htmlFor="it-type">{t('type')}</Label>
            <Select id="it-type" name="type">
              {(['theory', 'example', 'method', 'strategy', 'note'] as const).map((x) => (
                <option key={x} value={x}>
                  {t(`types.${x}`)}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="it-track">{t('programLayer')}</Label>
            <Select id="it-track" name="trackId" defaultValue="">
              <option value="">{t('base')}</option>
              {tracks.map((tr) => (
                <option key={tr.id} value={tr.id}>
                  {tr.slug}
                </option>
              ))}
            </Select>
          </div>
          {(['uz', 'ru', 'en'] as const).map((l) => (
            <div key={l} className="sm:col-span-2">
              <Label htmlFor={`it-${l}`}>{l.toUpperCase()}</Label>
              <Textarea id={`it-${l}`} name={l} rows={2} data-testid={`item-${l}`} />
            </div>
          ))}
          <div>
            <Button size="sm" type="submit" data-testid="item-add">
              {t('addItem')}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
