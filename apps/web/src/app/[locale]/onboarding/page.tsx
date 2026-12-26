import { getTranslations, setRequestLocale } from 'next-intl/server';
import { programOptions } from '@/lib/services/curriculum';
import { requireUser } from '@/lib/auth/guard';
import { db } from '@/lib/db';
import { DEFAULT_TRACK } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input, Label, Select } from '@/components/ui/input';
import { pageTitle } from '@/lib/page-title';
import { completeOnboarding } from './actions';

export const generateMetadata = pageTitle('onboarding.title');

export default async function Onboarding({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const user = await requireUser(['student']);
  const t = await getTranslations();
  // the grade decides where the plan starts; guessed from the birth year when not given yet
  const profile = await db.profile.findUnique({
    where: { userId: user.id },
    select: { birthYear: true },
  });
  const guess = profile?.birthYear
    ? Math.min(11, Math.max(1, new Date().getFullYear() - profile.birthYear - 6))
    : undefined;
  return (
    <Card className="mx-auto max-w-md space-y-4">
      <CardTitle as="h1">{t('onboarding.title')}</CardTitle>
      <form action={completeOnboarding} className="space-y-4">
        <div>
          <Label htmlFor="locale">{t('onboarding.language')}</Label>
          <Select id="locale" name="locale" defaultValue={user.locale}>
            <option value="uz">O&apos;zbek</option>
            <option value="ru">Русский</option>
            <option value="en">English</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="trackSlug">{t('onboarding.track')}</Label>
          <Select id="trackSlug" name="trackSlug" defaultValue={user.trackSlug ?? DEFAULT_TRACK}>
            {(await programOptions(locale)).map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.label}
              </option>
            ))}
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="grade">{t('onboarding.grade')}</Label>
            <Input
              id="grade"
              name="grade"
              type="number"
              min={1}
              max={11}
              required
              defaultValue={user.grade ?? guess}
            />
          </div>
          <div>
            <Label htmlFor="target">{t('onboarding.target')}</Label>
            <Input id="target" name="target" maxLength={20} />
          </div>
        </div>
        <Button type="submit" className="w-full">
          {t('onboarding.finish')}
        </Button>
      </form>
    </Card>
  );
}
