import { redirect } from 'next/navigation';

/**
 * Where Payme and Click send the buyer back: /plans/order/<order number>[/<child id>]. A path instead of a query,
 * because of Payme's links (see paymeLink); the plans page checks who may see what.
 */
export default async function OrderReturnPage({
  params,
}: {
  params: Promise<{ locale: string; ref: string[] }>;
}) {
  const { locale, ref } = await params;
  const q = new URLSearchParams({ order: ref[0] ?? '' });
  if (ref[1]) q.set('child', ref[1]);
  redirect(`/${locale}/plans?${q}`);
}
