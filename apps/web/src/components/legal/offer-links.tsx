import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { offerPublished } from '@/lib/legal';

const cls = 'text-primary underline underline-offset-2';

/** Links to the offer and the refund rules once the admin has published them. */
export async function OfferLinks({ before = '' }: { before?: string }) {
  if (!(await offerPublished())) return null;
  const t = await getTranslations('legal');
  return (['offer', 'refund'] as const).map((k) => (
    <span key={k}>
      {before}
      <Link href={`/${k}`} className={cls}>
        {t(k)}
      </Link>
    </span>
  ));
}

/** "By paying you accept the offer" — next to the pay buttons, once there is an offer. */
export async function OfferNote() {
  if (!(await offerPublished())) return null;
  const t = await getTranslations('legal');
  return (
    <p className="text-xs text-muted-foreground" data-testid="offer-note">
      {t.rich('accept', {
        offer: (c) => (
          <Link href="/offer" className={cls}>
            {c}
          </Link>
        ),
        refund: (c) => (
          <Link href="/refund" className={cls}>
            {c}
          </Link>
        ),
      })}
    </p>
  );
}
