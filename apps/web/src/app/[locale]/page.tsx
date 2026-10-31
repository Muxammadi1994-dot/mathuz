import { getTranslations, setRequestLocale } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { BookOpen, Brain, CalendarCheck, Users } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { getCurrentUser } from '@/lib/auth/session';
import { homePathForRole } from '@/lib/auth/roles';

export default async function Landing({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await getCurrentUser();
  if (user) redirect(`/${locale}${homePathForRole(user.role)}`);
  const t = await getTranslations('landing');
  const features = [
    { icon: BookOpen, title: t('f1'), desc: t('f1d') },
    { icon: Brain, title: t('f2'), desc: t('f2d') },
    { icon: CalendarCheck, title: t('f3'), desc: t('f3d') },
    { icon: Users, title: t('f4'), desc: t('f4d') },
  ];
  return (
    <div className="space-y-10 py-6">
      <section className="space-y-4 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{t('hero')}</h1>
        <p className="mx-auto max-w-2xl text-muted-foreground sm:text-lg">{t('sub')}</p>
        <div className="flex justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/register">{t('start')}</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/login">{t('login')}</Link>
          </Button>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <Card key={f.title} className="space-y-2">
            <f.icon className="h-6 w-6 text-primary" aria-hidden />
            <h2 className="font-semibold">{f.title}</h2>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}
