import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Moon, Plus, Sun, Target } from 'lucide-react';
import AddHabitModal from '@/components/AddHabitModal';
import HabitCard from '@/components/HabitCard';
import ProgressRing from '@/components/ProgressRing';
import WeekStats from '@/components/WeekStats';
import type { Habit, Theme } from '@/lib/storage';
import {
  dayProgress,
  loadHabits,
  loadTheme,
  makeId,
  saveHabits,
  saveTheme,
  todayKey,
} from '@/lib/storage';

export default function App() {
  const [habits, setHabits] = useState<Habit[]>(() => loadHabits());
  const [theme, setTheme] = useState<Theme>(() => loadTheme());
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveHabits(habits);
  }, [habits]);

  const today = todayKey();
  const progress = useMemo(() => dayProgress(habits, today), [habits, today]);

  const addHabit = (name: string, emoji: string) => {
    setHabits((prev) => [
      ...prev,
      { id: makeId(), name, emoji, createdAt: todayKey(), completions: [] },
    ]);
    setModalOpen(false);
  };

  const toggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === id
          ? {
              ...h,
              completions: h.completions.includes(today)
                ? h.completions.filter((c) => c !== today)
                : [...h.completions, today],
            }
          : h,
      ),
    );
  };

  const renameHabit = (id: string, name: string) => {
    setHabits((prev) => prev.map((h) => (h.id === id ? { ...h, name } : h)));
  };

  const deleteHabit = (id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  return (
    <div className="min-h-screen bg-page pb-16 transition-colors duration-300">
      <header className="sticky top-0 z-40 bg-page/90 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Target size={22} className="text-accent" />
            <h1 className="text-xl font-bold tracking-tight text-primary">TasKKiller</h1>
          </div>
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label={theme === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему'}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-secondary shadow-sm transition-all hover:text-accent active:scale-90"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 sm:px-6">
        <ProgressRing percent={progress.percent} done={progress.done} total={progress.total} />

        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-semibold text-primary">Привычки на сегодня</h2>
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 active:scale-95"
            >
              <Plus size={16} strokeWidth={2.5} />
              Добавить
            </button>
          </div>

          {habits.length === 0 ? (
            <div className="flex flex-col items-center rounded-2xl bg-surface px-6 py-12 text-center shadow-sm">
              <CheckCircle2 size={44} className="text-accent" />
              <p className="mt-4 font-semibold text-primary">Пока нет привычек</p>
              <p className="mt-1 max-w-xs text-sm text-secondary">
                Добавьте первую привычку — и уже сегодня можно сделать шаг к лучшей версии себя.
              </p>
              <button
                onClick={() => setModalOpen(true)}
                className="mt-5 flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 active:scale-95"
              >
                <Plus size={16} strokeWidth={2.5} />
                Добавить привычку
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {habits.map((h) => (
                <HabitCard
                  key={h.id}
                  habit={h}
                  doneToday={h.completions.includes(today)}
                  onToggle={toggleHabit}
                  onRename={renameHabit}
                  onDelete={deleteHabit}
                />
              ))}
            </ul>
          )}
        </section>

        <section className="mt-8">
          <h2 className="mb-3 text-base font-semibold text-primary">Статистика за неделю</h2>
          <WeekStats habits={habits} />
        </section>
      </main>

      <AddHabitModal open={modalOpen} onClose={() => setModalOpen(false)} onAdd={addHabit} />
    </div>
  );
}
