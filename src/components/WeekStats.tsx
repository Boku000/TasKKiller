import type { Habit } from '@/lib/storage';
import { dayNumber, lastNDayKeys, shortDayName } from '@/lib/storage';

type Props = {
  habits: Habit[];
};

export default function WeekStats({ habits }: Props) {
  const days = lastNDayKeys(7);
  const active = habits.filter((h) => days.some((d) => d >= h.createdAt));

  if (active.length === 0) {
    return (
      <p className="rounded-2xl bg-surface p-5 text-sm text-secondary shadow-sm">
        Статистика появится, когда вы добавите привычки.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl bg-surface p-4 shadow-sm sm:p-5">
      <table className="w-full min-w-[480px] border-collapse">
        <thead>
          <tr>
            <th className="pb-2 pr-2 text-left text-xs font-medium text-secondary">Привычка</th>
            {days.map((d) => (
              <th key={d} className="px-1 pb-2 text-center text-xs font-medium text-secondary">
                <div>{shortDayName(d)}</div>
                <div className="font-semibold text-primary">{dayNumber(d)}</div>
              </th>
            ))}
            <th className="pb-2 pl-2 text-center text-xs font-medium text-secondary">Сред.</th>
          </tr>
        </thead>
        <tbody>
          {active.map((h) => (
            <tr key={h.id} className="border-t border-row">
              <td className="py-2 pr-2">
                <span className="flex items-center gap-2">
                  <span className="text-lg">{h.emoji}</span>
                  <span className="max-w-[140px] truncate text-sm text-primary sm:max-w-none">
                    {h.name}
                  </span>
                </span>
              </td>
              {days.map((d) => {
                const available = d >= h.createdAt;
                const done = h.completions.includes(d);
                return (
                  <td key={d} className="px-1 py-2 text-center">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs ${
                        !available
                          ? 'bg-transparent text-secondary/40'
                          : done
                            ? 'bg-accent text-white'
                            : 'bg-muted text-secondary/50'
                      }`}
                      title={!available ? 'Привычка ещё не добавлена' : done ? 'Выполнено' : 'Не выполнено'}
                    >
                      {done ? '✓' : available ? '·' : '—'}
                    </span>
                  </td>
                );
              })}
              <td className="py-2 pl-2 text-center text-sm font-semibold text-primary">
                {weekPercent(h, days)}%
              </td>
            </tr>
          ))}
          <tr className="border-t border-row">
            <td className="py-3 pr-2 text-xs font-medium text-secondary">Прогресс дня</td>
            {days.map((d) => {
              const activeHabits = active.filter((h) => d >= h.createdAt);
              const done = activeHabits.filter((h) => h.completions.includes(d)).length;
              const percent = activeHabits.length === 0 ? null : Math.round((done / activeHabits.length) * 100);
              return (
                <td key={d} className="px-1 py-3 text-center text-xs font-semibold text-primary">
                  {percent === null ? '—' : `${percent}%`}
                </td>
              );
            })}
            <td className="py-3 pl-2" />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function weekPercent(h: Habit, days: string[]): number {
  const available = days.filter((d) => d >= h.createdAt);
  if (available.length === 0) return 0;
  const done = available.filter((d) => h.completions.includes(d)).length;
  return Math.round((done / available.length) * 100);
}
