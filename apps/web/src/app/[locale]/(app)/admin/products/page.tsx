import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { Product } from '@prisma/client';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { MODES } from '@/lib/booking';
import { listProducts } from '@/lib/services/subscriptions';
import { loc } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { paymentContact } from '@/lib/settings';
import { pageTitle } from '@/lib/page-title';
import { saveProductAction, savePaymentContactAction } from './actions';

const sel = 'h-10 w-full rounded-lg border border-border bg-card px-3 text-sm';
const LOCALES = ['uz', 'ru', 'en'] as const;

async function ProductForm({ p }: { p: Product | null }) {
  const t = await getTranslations('adminProducts');
  const tp = await getTranslations('plans');
  const title = (p?.title ?? {}) as Record<string, string>;
  const desc = (p?.description ?? {}) as Record<string, string>;
  return (
    <form
      action={saveProductAction.bind(null, p?.id ?? null)}
      className="grid gap-2 text-sm sm:grid-cols-3"
      data-testid={`product-form-${p?.slug ?? 'new'}`}
    >
      <label className="space-y-1">
        <span>{t('slug')}</span>
        <Input name="slug" defaultValue={p?.slug} required />
      </label>
      <label className="space-y-1">
        <span>{t('mode')}</span>
        <select name="mode" defaultValue={p?.mode ?? 'ai'} className={sel}>
          {MODES.map((m) => (
            <option key={m} value={m}>
              {tp(`modes.${m}` as never)}
            </option>
          ))}
        </select>
      </label>
      <label className="space-y-1">
        <span>{t('tier')}</span>
        <select name="tier" defaultValue={p?.tier ?? 'plus'} className={sel}>
          {['free', 'plus', 'pro', 'center'].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      {LOCALES.map((l) => (
        <label key={l} className="space-y-1">
          <span>{t('titleL', { l: l.toUpperCase() })}</span>
          <Input name={`title_${l}`} defaultValue={title[l]} required />
        </label>
      ))}
      {LOCALES.map((l) => (
        <label key={l} className="space-y-1">
          <span>{t('descL', { l: l.toUpperCase() })}</span>
          <Input name={`desc_${l}`} defaultValue={desc[l]} />
        </label>
      ))}
      <label className="space-y-1">
        <span>{t('price')}</span>
        <Input
          name="price"
          type="number"
          min={0}
          step={1000}
          defaultValue={p?.price ?? 0}
          data-testid="product-price"
        />
      </label>
      <label className="space-y-1">
        <span>{t('lessons')}</span>
        <Input
          name="lessonsPerPeriod"
          type="number"
          min={0}
          defaultValue={p?.lessonsPerPeriod ?? 0}
        />
      </label>
      <label className="space-y-1">
        <span>{t('size')}</span>
        <Input name="groupSizeMax" type="number" min={1} defaultValue={p?.groupSizeMax ?? ''} />
      </label>
      <label className="space-y-1 sm:col-span-2">
        <span>{t('programs')}</span>
        <Input
          name="programs"
          defaultValue={p?.programs.join(', ')}
          placeholder="ege-profil, milliy-sertifikat"
        />
      </label>
      <label className="space-y-1">
        <span>{t('order')}</span>
        <Input name="order" type="number" min={0} defaultValue={p?.order ?? 0} />
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" name="active" defaultChecked={p?.active ?? true} /> {t('active')}
      </label>
      <Button
        type="submit"
        size="sm"
        className="self-end sm:col-start-3"
        data-testid="product-save"
      >
        {t('save')}
      </Button>
    </form>
  );
}

const CONTACT_EXAMPLE = {
  card: '8600 0000 0000 0000',
  holder: '',
  telegram: '@username',
  phone: '+998 90 000 00 00',
};

export const generateMetadata = pageTitle('nav.products');

export default async function AdminProducts({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ contact?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireUser(['admin']);
  const t = await getTranslations('adminProducts');
  const contactState = (await searchParams).contact;
  const contact = await paymentContact();
  const products = await listProducts(false);
  const counts = new Map(
    (
      await db.userProduct.groupBy({
        by: ['productId'],
        where: { status: 'active', validUntil: { gt: new Date() } },
        _count: true,
      })
    ).map((r) => [r.productId, r._count]),
  );
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{t('title')}</h1>
      <Card className="space-y-3" data-testid="payment-contact">
        <CardTitle className="text-base">{t('contactTitle')}</CardTitle>
        <p className="text-sm text-muted-foreground">{t('contactHint')}</p>
        {contactState === 'saved' && (
          <p role="status" className="text-sm text-success">
            {t('contactSaved')}
          </p>
        )}
        {contactState === 'error' && (
          <p role="alert" className="text-sm text-danger">
            {t('contactError')}
          </p>
        )}
        <form action={savePaymentContactAction} className="grid gap-3 text-sm sm:grid-cols-2">
          {(['card', 'holder', 'telegram', 'phone'] as const).map((k) => (
            <label key={k} className="space-y-1">
              <span>{t(`contact.${k}`)}</span>
              <Input
                name={k}
                defaultValue={contact[k]}
                placeholder={CONTACT_EXAMPLE[k]}
                inputMode={k === 'card' ? 'numeric' : k === 'phone' ? 'tel' : undefined}
                autoComplete="off"
              />
            </label>
          ))}
          <Button type="submit" size="sm" className="justify-self-start" data-testid="contact-save">
            {t('save')}
          </Button>
        </form>
      </Card>
      {products.map((p) => (
        <Card key={p.id} className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle className="mr-auto text-base">{loc(p.title, locale)}</CardTitle>
            <span className="text-sm text-muted-foreground">
              {t('subscribers', { n: counts.get(p.id) ?? 0 })}
            </span>
          </div>
          {/* folded: the list stays readable; open a product to edit it */}
          <details>
            <summary
              className="cursor-pointer text-sm text-primary"
              data-testid={`product-edit-${p.slug}`}
            >
              {t('editSummary', {
                price: p.price.toLocaleString('ru-RU'),
                active: p.active ? '✓' : '—',
              })}
            </summary>
            <div className="pt-2">
              <ProductForm p={p} />
            </div>
          </details>
        </Card>
      ))}
      <Card className="space-y-2">
        <CardTitle className="text-base">{t('new')}</CardTitle>
        <ProductForm p={null} />
      </Card>
    </div>
  );
}
