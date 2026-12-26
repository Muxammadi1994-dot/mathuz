import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  BookOpen,
  Calendar,
  CreditCard,
  Dumbbell,
  Home,
  Library,
  PenTool,
  Presentation,
  Route,
  Stethoscope,
  Target,
  Timer,
  User,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { requireUser } from '@/lib/auth/guard';
import type { L, LList } from '@/content/guide';
import { GUIDE_ROLES, ROLE_GUIDES, guideRoleFor, type GuideRole } from '@/content/guide-roles';
import { NAV_ICONS } from '@/components/layout/nav-icons';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { pageTitle } from '@/lib/page-title';
import { Button } from '@/components/ui/button';

const ICONS: Record<string, LucideIcon> = {
  home: Home,
  target: Target,
  route: Route,
  stethoscope: Stethoscope,
  book: BookOpen,
  presentation: Presentation,
  dumbbell: Dumbbell,
  timer: Timer,
  library: Library,
  pen: PenTool,
  users: Users,
  calendar: Calendar,
  card: CreditCard,
  user: User,
};

export const generateMetadata = pageTitle('nav.guide');

export default async function GuidePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ role?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser();
  const t = await getTranslations('guide');
  const own = guideRoleFor(user.role);
  // everyone may read the other public guides; the administrator guide is for administrators only
  const visible = GUIDE_ROLES.filter((r) => r !== 'admin' || user.role === 'admin');
  const asked = (await searchParams).role as GuideRole | undefined;
  const role = asked && visible.includes(asked) ? asked : own;
  const guide = ROLE_GUIDES[role];
  const GUIDE_INTRO = guide;
  const GUIDE_SECTIONS = guide.sections;
  const l = (locale in GUIDE_INTRO.title ? locale : 'uz') as keyof L;
  const tx = (v: L) => v[l];
  const list = (v: LList) => v[l];
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label={t('forRole')}>
        {visible.map((r) => (
          <Link
            key={r}
            href={`/guide?role=${r}`}
            role="tab"
            aria-selected={r === role}
            data-testid={`guide-role-${r}`}
            className={cn(
              'rounded-full border px-3 py-1 text-sm',
              r === role ? 'border-primary bg-primary text-primary-foreground' : 'hover:bg-muted',
            )}
          >
            {t(`roles.${r}` as never)}
          </Link>
        ))}
      </div>
      <h1 className="text-2xl font-bold">{tx(GUIDE_INTRO.title)}</h1>
      <p className="text-muted-foreground">{tx(GUIDE_INTRO.lead)}</p>

      <Card className="space-y-2 border-primary/40 bg-primary/5" data-testid="guide-week">
        <p className="font-semibold">{tx(GUIDE_INTRO.week.title)}</p>
        <ol className="list-decimal space-y-1 pl-5 text-sm">
          {list(GUIDE_INTRO.week.items).map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      </Card>

      <nav aria-label={t('contents')} className="flex flex-wrap gap-2">
        {GUIDE_SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="rounded-full border px-3 py-1 text-sm hover:bg-muted"
          >
            {tx(s.title)}
          </a>
        ))}
      </nav>

      {GUIDE_SECTIONS.map((s, i) => {
        const Icon = ICONS[s.icon] ?? NAV_ICONS[s.icon] ?? BookOpen;
        return (
          <Card
            key={s.id}
            id={s.id}
            className="scroll-mt-20 space-y-3"
            data-testid={`guide-${s.id}`}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h2 className="text-lg font-semibold">
                {i + 1}. {tx(s.title)}
              </h2>
            </div>
            <p className="text-sm">{tx(s.what)}</p>
            <div>
              <p className="mb-1 text-sm font-medium">{t('howTo')}</p>
              <ol className="list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
                {list(s.steps).map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </div>
            {s.tip && <p className="rounded-lg bg-success/10 p-2 text-sm">💡 {tx(s.tip)}</p>}
            <Button asChild size="sm" variant="outline">
              <Link href={s.href}>{t('open')}</Link>
            </Button>
          </Card>
        );
      })}
    </div>
  );
}
