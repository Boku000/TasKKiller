export type Habit = {
  id: string;
  name: string;
  emoji: string;
  createdAt: string; // YYYY-MM-DD
  completions: string[]; // YYYY-MM-DD list
};

const HABITS_KEY = 'taskkiller.habits';
const THEME_KEY = 'taskkiller.theme';

export type Theme = 'light' | 'dark';

export function todayKey(): string {
  const d = new Date();
  return dateKey(d);
}

export function dateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function lastNDayKeys(n: number): string[] {
  const keys: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    keys.push(dateKey(d));
  }
  return keys;
}

const RU_DAYS_SHORT = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

export function shortDayName(key: string): string {
  const [y, m, d] = key.split('-').map(Number);
  return RU_DAYS_SHORT[new Date(y, m - 1, d).getDay()];
}

export function dayNumber(key: string): number {
  return Number(key.split('-')[2]);
}

export function loadHabits(): Habit[] {
  try {
    const raw = localStorage.getItem(HABITS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((h) => h && typeof h.id === 'string' && typeof h.name === 'string')
      .map((h) => ({
        id: h.id,
        name: h.name,
        emoji: typeof h.emoji === 'string' ? h.emoji : '✅',
        createdAt: typeof h.createdAt === 'string' ? h.createdAt : todayKey(),
        completions: Array.isArray(h.completions)
          ? h.completions.filter((c: unknown) => typeof c === 'string')
          : [],
      }));
  } catch {
    return [];
  }
}

export function saveHabits(habits: Habit[]): void {
  localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
}

export function loadTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function saveTheme(theme: Theme): void {
  localStorage.setItem(THEME_KEY, theme);
}

export function makeId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Доля выполнения за день: учитываются только привычки, добавленные не позже этого дня. */
export function dayProgress(habits: Habit[], key: string): { done: number; total: number; percent: number } {
  const active = habits.filter((h) => h.createdAt <= key);
  const done = active.filter((h) => h.completions.includes(key)).length;
  const percent = active.length === 0 ? 0 : Math.round((done / active.length) * 100);
  return { done, total: active.length, percent };
}

/** Сколько дней подряд привычка выполнялась (включая сегодня, если отмечена). */
export function streak(habit: Habit): number {
  let count = 0;
  const start = new Date();
  if (!habit.completions.includes(todayKey())) {
    start.setDate(start.getDate() - 1);
  }
  for (let i = 0; i < 3650; i++) {
    const key = dateKey(start);
    if (key < habit.createdAt) break;
    if (!habit.completions.includes(key)) break;
    count++;
    start.setDate(start.getDate() - 1);
  }
  return count;
}
