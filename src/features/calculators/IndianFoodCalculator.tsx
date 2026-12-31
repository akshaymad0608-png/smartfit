import { Minus, Plus, RotateCcw } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { indianFoods, nutrientsFor, type Nutrients } from '@/data/indianFoods';
import { useLocalStorage } from '@/hooks/useLocalStorage';

const GROUPS = [...new Set(indianFoods.map((f) => f.group))];
const MAX = 20;
/** Shown on a first visit so the totals mean something straight away. */
const EXAMPLE: Record<string, number> = { 'roti-m': 2, toor: 1, curd: 1, fat: 1 };

const stepper =
  'grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-heading transition-colors hover:border-primary hover:text-primary disabled:opacity-40 disabled:hover:border-line disabled:hover:text-heading';

/** Adds up a plate of Indian food. The plate is kept in this browser only. */
export function IndianFoodCalculator() {
  const [plate, setPlate] = useLocalStorage<Record<string, number>>('fitsmart:plate', EXAMPLE);

  const change = (id: string, by: number) =>
    setPlate((p) => {
      const next = Math.min(MAX, Math.max(0, (p[id] ?? 0) + by));
      return { ...p, [id]: next };
    });

  const total = useMemo(() => {
    const sum: Nutrients = { kcal: 0, protein: 0, carbs: 0, fat: 0, fibre: 0 };
    for (const food of indianFoods) {
      const count = Number(plate[food.id]) || 0;
      const v = nutrientsFor(food.recipe);
      for (const k of Object.keys(sum) as (keyof Nutrients)[]) sum[k] += v[k] * count;
    }
    return sum;
  }, [plate]);

  const chosen = indianFoods.filter((f) => plate[f.id] > 0);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-start">
      <div className="order-2 space-y-6 lg:order-1">
        {GROUPS.map((group) => (
          <Card key={group} className="p-5 sm:p-6">
            <h2 className="font-bold text-heading">{group}</h2>
            <ul className="mt-2">
              {indianFoods
                .filter((f) => f.group === group)
                .map((f) => {
                  const v = nutrientsFor(f.recipe);
                  const count = plate[f.id] ?? 0;
                  return (
                    <li
                      key={f.id}
                      className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-0"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-heading">{f.name}</p>
                        <p className="text-sm text-muted">{f.serving}</p>
                        <p className="text-sm tabular-nums text-body">
                          {Math.round(v.kcal)} kcal, {v.protein.toFixed(1)} g protein
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          className={stepper}
                          onClick={() => change(f.id, -0.5)}
                          disabled={count === 0}
                          aria-label={`Remove half a portion: ${f.name}`}
                        >
                          <Minus size={16} aria-hidden />
                        </button>
                        <span className="w-8 text-center font-bold tabular-nums text-heading">
                          {count}
                        </span>
                        <button
                          type="button"
                          className={stepper}
                          // First tap adds a whole portion; after that, halves.
                          onClick={() => change(f.id, count === 0 ? 1 : 0.5)}
                          disabled={count >= MAX}
                          aria-label={`Add ${count === 0 ? 'one portion' : 'half a portion'}: ${f.name}`}
                        >
                          <Plus size={16} aria-hidden />
                        </button>
                      </div>
                    </li>
                  );
                })}
            </ul>
          </Card>
        ))}

        {/* On a phone the full total is above the list, so repeat it above the tab bar. */}
        <div
          aria-hidden
          className="sticky bottom-20 z-10 flex items-baseline justify-between rounded-2xl bg-primary py-3 pl-5 pr-16 font-bold tabular-nums text-white shadow-card lg:hidden"
        >
          <span>{Math.round(total.kcal)} kcal</span>
          <span>{total.protein.toFixed(1)} g protein</span>
        </div>
      </div>

      <Card className="order-1 p-5 sm:p-6 lg:sticky lg:top-24 lg:order-2">
        <h2 className="font-bold text-heading">Your plate</h2>
        <div role="status" aria-live="polite" aria-atomic="true">
          <p className="mt-2 text-4xl font-bold tabular-nums text-heading">
            {Math.round(total.kcal)}{' '}
            <span className="text-base font-semibold text-muted">kcal</span>
          </p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-body">
            {total.protein.toFixed(1)} g protein
          </p>
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
          {(['carbs', 'fat', 'fibre'] as const).map((k) => (
            <div key={k} className="rounded-2xl bg-surface-muted p-3">
              <dt className="capitalize text-muted">{k}</dt>
              <dd className="font-bold tabular-nums text-heading">{total[k].toFixed(1)} g</dd>
            </div>
          ))}
        </dl>
        {chosen.length > 0 ? (
          <ul className="mt-4 space-y-1 text-sm text-body">
            {chosen.map((f) => (
              <li key={f.id} className="flex justify-between gap-3">
                <span>{f.name}</span>
                <span className="tabular-nums text-muted">× {plate[f.id]}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-muted">Nothing added yet. Tap + next to a food.</p>
        )}
        <Button
          variant="outline"
          className="mt-5 w-full"
          onClick={() => setPlate({})}
          disabled={chosen.length === 0}
          leftIcon={<RotateCcw size={16} aria-hidden />}
        >
          Clear plate
        </Button>
        <p className="mt-4 text-sm text-muted">
          Compare with your own target from the{' '}
          <Link to="/calculators/calorie" className="font-semibold text-primary hover:underline">
            calorie calculator
          </Link>{' '}
          and{' '}
          <Link to="/calculators/protein" className="font-semibold text-primary hover:underline">
            protein calculator
          </Link>
          .
        </p>
      </Card>
    </div>
  );
}
