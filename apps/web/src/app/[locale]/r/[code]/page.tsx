import { redirect } from 'next/navigation';

/** Short invite link /r/CODE → sign-up with the invite remembered. */
export default async function InviteLink({
  params,
}: {
  params: Promise<{ locale: string; code: string }>;
}) {
  const { locale, code } = await params;
  redirect(`/${locale}/register?ref=${encodeURIComponent(code.slice(0, 16))}`);
}
