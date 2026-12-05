import { DollarSign, PieChart } from 'lucide-react';
import { useMemo } from 'react';
import type { WidgetGridItem } from './widget-grid';
import WidgetGrid from './widget-grid';
import MetricCard, { type MetricPoint } from './metric-card';
import SpendingRing, { type SpendingCategory } from './spending-ring';

export interface PublishedFinanceRecord {
  amount_usd: number | null;
  category: string | null;
  date: string | null;
}

interface AdminFinanceWidgetsProps {
  incomeRecords: PublishedFinanceRecord[] | null;
  expenseRecords: PublishedFinanceRecord[] | null;
  asOfDate?: string;
}

const INCOME_CATEGORIES = [
  { key: 'donation', label: 'Donaciones' },
  { key: 'event', label: 'Eventos' },
  { key: 'other', label: 'Otros' },
] as const;

const EXPENSE_CATEGORY_LABELS: Record<string, string> = {
  food: 'Alimentación',
  medical: 'Atención médica',
  veterinary: 'Atención veterinaria',
  infrastructure: 'Infraestructura',
  services: 'Servicios',
  marketing: 'Difusión',
  salary: 'Personal',
  utilities: 'Servicios básicos',
  supplies: 'Insumos',
  other: 'Otros',
};

const EXPENSE_COLORS = [
  ['stroke-sky-500 dark:stroke-sky-400', 'bg-sky-500 dark:bg-sky-400'],
  ['stroke-emerald-500 dark:stroke-emerald-400', 'bg-emerald-500 dark:bg-emerald-400'],
  ['stroke-rose-500 dark:stroke-rose-400', 'bg-rose-500 dark:bg-rose-400'],
  ['stroke-amber-400 dark:stroke-amber-300', 'bg-amber-400 dark:bg-amber-300'],
  ['stroke-violet-500 dark:stroke-violet-400', 'bg-violet-500 dark:bg-violet-400'],
  ['stroke-cyan-500 dark:stroke-cyan-400', 'bg-cyan-500 dark:bg-cyan-400'],
  ['stroke-orange-500 dark:stroke-orange-400', 'bg-orange-500 dark:bg-orange-400'],
  ['stroke-zinc-400 dark:stroke-zinc-500', 'bg-zinc-400 dark:bg-zinc-500'],
] as const;

function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function dateFromKey(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) || dateKey(date) !== value ? null : date;
}

function shiftDays(value: string, days: number) {
  const date = dateFromKey(value);
  if (!date) return value;
  date.setDate(date.getDate() + days);
  return dateKey(date);
}

export function getPublishedFinanceWindow(asOfDate = dateKey(new Date())) {
  const today = dateFromKey(asOfDate) ? asOfDate : dateKey(new Date());
  const monthStart = `${today.slice(0, 8)}01`;
  const previousMonthDate = new Date(`${monthStart}T12:00:00`);
  previousMonthDate.setMonth(previousMonthDate.getMonth() - 1);
  const previousMonthStart = dateKey(new Date(
    previousMonthDate.getFullYear(),
    previousMonthDate.getMonth(),
    1,
    12,
  ));

  return {
    today,
    incomeStart: shiftDays(today, -59),
    expenseStart: previousMonthStart,
  };
}

function recordAmount(record: PublishedFinanceRecord) {
  return typeof record.amount_usd === 'number' && Number.isFinite(record.amount_usd)
    ? record.amount_usd
    : null;
}

function recordDate(record: PublishedFinanceRecord) {
  const value = record.date?.slice(0, 10);
  return value && dateFromKey(value) ? value : null;
}

function emptyRangeMessage(records: PublishedFinanceRecord[] | null, chart: 'income' | 'expense') {
  if (records === null) return 'No se pudo consultar esta información publicada. Revisa el aviso de errores y vuelve a actualizar.';
  return chart === 'income'
    ? 'No hay ingresos publicados en los últimos 60 días para mostrar la comparación.'
    : 'No hay egresos publicados en el mes actual para mostrar la distribución.';
}

export function AdminFinanceWidgets({ incomeRecords, expenseRecords, asOfDate }: AdminFinanceWidgetsProps) {
  const { today, incomeStart, expenseStart: previousMonthStart } = getPublishedFinanceWindow(asOfDate);
  const startOfMonth = `${today.slice(0, 8)}01`;
  const currentDay = Number(today.slice(-2));
  const previousMonthDate = new Date(`${previousMonthStart}T12:00:00`);
  const previousMonthLastDay = new Date(previousMonthDate.getFullYear(), previousMonthDate.getMonth() + 1, 0, 12).getDate();
  const previousMonthEnd = `${previousMonthStart.slice(0, 8)}${String(Math.min(currentDay, previousMonthLastDay)).padStart(2, '0')}`;

  const incomeData = useMemo(() => {
    if (!incomeRecords) return null;
    const byDay = new Map<string, number[]>();
    let hasRecentIncome = false;
    for (const record of incomeRecords) {
      const date = recordDate(record);
      const amount = recordAmount(record);
      if (!date || amount === null || date < incomeStart || date > today) continue;
      hasRecentIncome ||= amount !== 0;
      const parts = byDay.get(date) ?? [0, 0, 0];
      const categoryIndex = INCOME_CATEGORIES.findIndex((category) => category.key === record.category);
      parts[categoryIndex === -1 ? 2 : categoryIndex] += amount;
      byDay.set(date, parts);
    }
    const data: MetricPoint[] = Array.from({ length: 60 }, (_, index) => {
      const date = shiftDays(today, index - 59);
      return { date, parts: byDay.get(date) ?? [0, 0, 0] };
    });
    return hasRecentIncome ? data : null;
  }, [incomeRecords, incomeStart, today]);

  const expenseCategories = useMemo(() => {
    if (!expenseRecords) return null;
    const currentTotals = new Map<string, number>();
    const previousTotals = new Map<string, number>();
    for (const record of expenseRecords) {
      const date = recordDate(record);
      const amount = recordAmount(record);
      if (!date || amount === null || amount <= 0) continue;
      const category = EXPENSE_CATEGORY_LABELS[record.category ?? ''] ? record.category! : 'other';
      if (date >= startOfMonth && date <= today) {
        currentTotals.set(category, (currentTotals.get(category) ?? 0) + amount);
      } else if (date >= previousMonthStart && date <= previousMonthEnd) {
        previousTotals.set(category, (previousTotals.get(category) ?? 0) + amount);
      }
    }
    const categories: SpendingCategory[] = [...currentTotals.entries()]
      .filter(([, amount]) => amount > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([category, amount], index) => {
        const previous = previousTotals.get(category) ?? 0;
        const [stroke, dot] = EXPENSE_COLORS[index % EXPENSE_COLORS.length];
        return {
          name: EXPENSE_CATEGORY_LABELS[category] ?? EXPENSE_CATEGORY_LABELS.other,
          amount,
          change: previous > 0 ? ((amount - previous) / previous) * 100 : undefined,
          stroke,
          dot,
        };
      });
    return categories.length ? categories : null;
  }, [expenseRecords, previousMonthEnd, previousMonthStart, startOfMonth, today]);

  const items: WidgetGridItem[] = [];
  if (incomeData) {
    items.push({
      id: 'published-income-trend',
      title: 'Ingresos publicados',
      icon: <DollarSign className="size-3.5" aria-hidden="true" />,
      defaultSpan: 6,
      render: () => (
        <MetricCard
          className="h-full max-w-none border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-card-foreground)]"
          currency="USD"
          data={incomeData}
          defaultPeriod={30}
          events={[]}
          label="Ingresos publicados"
          periods={[7, 30]}
          segments={INCOME_CATEGORIES.map((category) => category.label)}
        />
      ),
    });
  }
  if (expenseCategories) {
    items.push({
      id: 'published-expense-breakdown',
      title: 'Egresos del mes',
      icon: <PieChart className="size-3.5" aria-hidden="true" />,
      defaultSpan: 3,
      render: () => (
        <SpendingRing
          categories={expenseCategories}
          className="border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-card-foreground)]"
          currency="USD"
          title="Egresos publicados · mes actual"
        />
      ),
    });
  }

  const incomeMessage = incomeData ? null : emptyRangeMessage(incomeRecords, 'income');
  const expenseMessage = expenseCategories ? null : emptyRangeMessage(expenseRecords, 'expense');

  return (
    <section aria-labelledby="published-finance-title" className="space-y-4">
      <div>
        <h2 id="published-finance-title" className="font-heading text-lg font-bold">Finanzas publicadas</h2>
        <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">Solo registros publicados y excluidos de la vista de práctica. Los controles de movimiento y tamaño también funcionan con teclado.</p>
      </div>
      {items.length > 0 && (
        <WidgetGrid
          className="[--wg-accent:var(--color-primary)]"
          defaultLayout={items.map((item) => ({ id: item.id, span: item.defaultSpan ?? 3 }))}
          items={items}
          rowHeight={430}
        />
      )}
      {(incomeMessage || expenseMessage) && (
        <div className="grid gap-3 sm:grid-cols-2">
          {incomeMessage && <p className="rounded-2xl border border-[var(--color-border)] p-4 text-sm text-[var(--color-muted-foreground)]">{incomeMessage}</p>}
          {expenseMessage && <p className="rounded-2xl border border-[var(--color-border)] p-4 text-sm text-[var(--color-muted-foreground)]">{expenseMessage}</p>}
        </div>
      )}
    </section>
  );
}
