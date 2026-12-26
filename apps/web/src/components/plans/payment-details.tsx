import { getTranslations } from 'next-intl/server';
import { paymentContact } from '@/lib/settings';
import { env } from '@/lib/env';
import { CopyButton } from '@/components/ui/copy-button';

/** Links to the administrator (Telegram, phone, e-mail); nothing when none is set. */
export async function SupportContacts() {
  const c = await paymentContact();
  const email = env().SUPPORT_EMAIL;
  const links = [
    c.telegram && { href: `https://t.me/${c.telegram}`, label: `Telegram: @${c.telegram}` },
    c.phone && { href: `tel:${c.phone.replace(/[^\d+]/g, '')}`, label: c.phone },
    email && { href: `mailto:${email}`, label: email },
  ].filter((x): x is { href: string; label: string } => !!x);
  if (!links.length) return null;
  return (
    <span className="inline-flex flex-wrap gap-x-3 gap-y-1" data-testid="support-contacts">
      {links.map((l) => (
        <a key={l.href} href={l.href} className="text-primary underline underline-offset-2">
          {l.label}
        </a>
      ))}
    </span>
  );
}

/** How to pay for a requested plan: transfer to the card, send the receipt, the plan turns on. */
export async function PaymentDetails({ login }: { login: string }) {
  const [t, c] = await Promise.all([getTranslations('payDetails'), paymentContact()]);
  const reachable = !!(c.telegram || c.phone || env().SUPPORT_EMAIL);
  if (!c.card)
    return (
      <div className="space-y-1 text-sm" data-testid="payment-details">
        <p>{reachable ? t('write', { login }) : t('wait')}</p>
        <SupportContacts />
      </div>
    );
  return (
    <ol className="list-decimal space-y-2 pl-5 text-sm" data-testid="payment-details">
      <li>
        {t('transfer')}
        <span className="mt-1 flex flex-wrap items-center gap-2">
          <b className="text-base tabular-nums">{c.card}</b>
          <CopyButton text={c.card.replace(/\s/g, '')} label={t('copy')} done={t('copied')} />
        </span>
        {c.holder && <span className="block text-muted-foreground">{c.holder}</span>}
      </li>
      <li>
        {reachable ? t('receipt', { login }) : t('wait')}
        <span className="mt-1 block">
          <SupportContacts />
        </span>
      </li>
      <li>{t('activated')}</li>
    </ol>
  );
}
