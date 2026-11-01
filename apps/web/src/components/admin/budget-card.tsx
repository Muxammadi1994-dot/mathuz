import { getTranslations } from 'next-intl/server';
import { platformSpendThisMonth } from '@/lib/ai/usage';
import { monthlyBudgetUsd } from '@/lib/settings';
import { Card, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { setBudgetAction } from '@/app/[locale]/(app)/admin/usage/actions';

/** Monthly AI budget: spend vs. cap, editable by the admin. New AI work stops at the cap. */
export async function BudgetCard() {
  const t = await getTranslations('budget');
  const [spent, budget] = await Promise.all([platformSpendThisMonth(), monthlyBudgetUsd()]);
  const share = budget > 0 ? Math.min(1, spent / budget) : 1;
  return (
    <Card className="space-y-3" data-testid="budget-card">
      <CardTitle className="text-base">{t('title')}</CardTitle>
      <p className="text-sm">
        {t('spent', { spent: `$${spent.toFixed(2)}`, budget: `$${budget.toFixed(2)}` })}
      </p>
      <Progress value={share} />
      {share >= 1 && <p className="text-sm text-danger">{t('reached')}</p>}
      <p className="text-xs text-muted-foreground">{t('hint')}</p>
      <form action={setBudgetAction} className="flex items-end gap-2">
        <label className="space-y-1 text-sm">
          <span>{t('label')}</span>
          <Input
            name="budget"
            type="number"
            min={0}
            step={1}
            defaultValue={budget}
            className="w-32"
            data-testid="budget-input"
          />
        </label>
        <Button type="submit" size="sm" data-testid="budget-save">
          {t('save')}
        </Button>
      </form>
    </Card>
  );
}
