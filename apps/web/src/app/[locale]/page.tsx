import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { redirect } from 'next/navigation';
import {
  Brain,
  CalendarCheck,
  CheckCircle2,
  GraduationCap,
  Mic,
  PenTool,
  Route,
  Stethoscope,
  Target,
  Users,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { getCurrentUser } from '@/lib/auth/session';
import { homePathForRole } from '@/lib/auth/roles';
import { PublicFooter } from '@/components/public/public-footer';

/** Bosh sahifa: o'z tilidagi asosiy manzil va boshqa tillardagi nusxalari (qidiruv tizimlari uchun). */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    alternates: {
      canonical: `/${locale}`,
      languages: { uz: '/uz', ru: '/ru', en: '/en', 'x-default': '/uz' },
    },
  };
}

/** A static picture of a board lesson: textbook material on the left, the teacher's handwriting on the right. */
function BoardPreview({ t }: { t: (k: string) => string }) {
  return (
    <div
      className="relative mx-auto w-full min-w-0 max-w-xl overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-xl"
      aria-hidden
    >
      <div className="mb-2 flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        <span className="ml-2 text-xs text-muted-foreground">{t('previewTitle')}</span>
      </div>
      <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2">
        <div className="min-w-0 space-y-2 break-words rounded-lg bg-muted/60 p-2 text-[10px] leading-snug">
          <p className="font-semibold">{t('previewDef')}</p>
          <p className="rounded bg-card p-1.5 font-serif italic">a² + b² = c²</p>
          <p className="text-muted-foreground">{t('previewText')}</p>
          <p className="rounded border-l-2 border-primary bg-card p-1.5">3² + 4² = 25 = 5²</p>
        </div>
        <div
          className="relative min-w-0 overflow-hidden break-words rounded-lg border border-border bg-white p-3 text-slate-800"
          style={{
            backgroundImage:
              'linear-gradient(#eef2f7 1px, transparent 1px), linear-gradient(90deg, #eef2f7 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        >
          <p className="font-[cursive] text-sm text-[#1971c2]">{t('previewBoard1')}</p>
          <p className="mt-1 inline-block border-2 border-[#e03131] px-1 font-serif text-base italic">
            a² + b² = c²
          </p>
          <p className="mt-1 font-serif text-sm italic">3² + 4² = 9 + 16</p>
          <p className="font-serif text-sm italic text-[#2f9e44] underline decoration-2">
            = 25 = 5²
          </p>
          <svg viewBox="0 0 100 70" className="absolute bottom-3 right-3 h-16 w-24">
            <polygon points="10,60 90,60 10,10" fill="none" stroke="#1e1e1e" strokeWidth="2" />
            <path d="M10 50 h10 v10" fill="none" stroke="#e03131" strokeWidth="1.5" />
            <text x="2" y="66" fontSize="9">
              A
            </text>
            <text x="92" y="66" fontSize="9">
              B
            </text>
            <text x="2" y="10" fontSize="9">
              C
            </text>
          </svg>
          <span className="absolute right-16 top-14 text-lg">✏️</span>
        </div>
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-lg bg-muted/60 px-2 py-1.5 text-[11px]">
        <Mic className="h-3.5 w-3.5 text-primary" />
        <span className="truncate">{t('previewSay')}</span>
      </div>
    </div>
  );
}

export default async function Landing({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await getCurrentUser();
  if (user) redirect(`/${locale}${homePathForRole(user.role)}`);
  const t = await getTranslations('landing');
  const features = [
    { icon: PenTool, title: t('f1'), desc: t('f1d') },
    { icon: Brain, title: t('f2'), desc: t('f2d') },
    { icon: CalendarCheck, title: t('f3'), desc: t('f3d') },
    { icon: Users, title: t('f4'), desc: t('f4d') },
  ];
  const steps = [
    { icon: Target, title: t('s1'), desc: t('s1d') },
    { icon: Stethoscope, title: t('s2'), desc: t('s2d') },
    { icon: Route, title: t('s3'), desc: t('s3d') },
  ];
  const programs = ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'];
  return (
    <div className="space-y-16 py-4 sm:py-8">
      <section className="grid items-center gap-10 lg:grid-cols-2 [&>*]:min-w-0">
        <div className="space-y-5 text-center lg:text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <GraduationCap className="h-4 w-4" aria-hidden /> {t('badge')}
          </span>
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            {t('hero')}
          </h1>
          <p className="text-muted-foreground sm:text-lg">{t('sub')}</p>
          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button asChild size="lg">
              <Link href="/register">{t('start')}</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/login">{t('login')}</Link>
            </Button>
          </div>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-muted-foreground lg:justify-start">
            {['b1', 'b2', 'b3'].map((k) => (
              <li key={k} className="flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4 text-success" aria-hidden /> {t(k)}
              </li>
            ))}
          </ul>
        </div>
        <BoardPreview t={(k) => t(k)} />
      </section>

      <section className="space-y-5">
        <h2 className="text-center text-2xl font-bold">{t('howTitle')}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <Card key={s.title} className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <s.icon className="h-5 w-5 text-primary" aria-hidden />
              </div>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </Card>
          ))}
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

      <section className="space-y-4 text-center">
        <h2 className="text-2xl font-bold">{t('programsTitle')}</h2>
        <div className="flex flex-wrap justify-center gap-2">
          {programs.map((k) => (
            <span key={k} className="rounded-full border border-border bg-card px-4 py-2 text-sm">
              {t(k)}
            </span>
          ))}
        </div>
        <Link href="/catalog" className="inline-block text-sm text-primary hover:underline">
          {t('allPrograms')} →
        </Link>
      </section>

      <section id="ustozlar" className="scroll-mt-20 space-y-4">
        <h2 className="text-center text-2xl font-bold">{t('teachersTitle')}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {(
            [
              ['/ustozlar/attestatsiya', 't1'],
              ['/ustozlar/sat', 't2'],
            ] as const
          ).map(([href, k]) => (
            <Link key={href} href={href} data-testid={`landing-${k}`}>
              <Card className="h-full space-y-2 transition-colors hover:border-primary">
                <h3 className="font-semibold">{t(k)}</h3>
                <p className="text-sm text-muted-foreground">{t(`${k}d`)}</p>
                <p className="text-sm text-primary">{t('more')} →</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-gradient-to-br from-primary to-primary/70 p-8 text-center text-primary-foreground sm:p-12">
        <h2 className="text-2xl font-bold sm:text-3xl">{t('ctaTitle')}</h2>
        <p className="mx-auto mt-2 max-w-xl opacity-90">{t('ctaText')}</p>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="mt-5 border-white bg-white text-primary hover:bg-white/90"
        >
          <Link href="/register">{t('start')}</Link>
        </Button>
      </section>
      <PublicFooter />
    </div>
  );
}
