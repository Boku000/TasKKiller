import { useState } from 'react';
import { Check, Flame, Pencil, Trash2, X } from 'lucide-react';
import type { Habit } from '@/lib/storage';
import { streak } from '@/lib/storage';

type Props = {
  habit: Habit;
  doneToday: boolean;
  onToggle: (id: string) => void;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
};

export default function HabitCard({ habit, doneToday, onToggle, onRename, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(habit.name);
  const [confirming, setConfirming] = useState(false);
  const days = streak(habit);

  const startEdit = () => {
    setDraft(habit.name);
    setEditing(true);
  };

  const submitEdit = () => {
    const name = draft.trim();
    if (name) onRename(habit.id, name);
    setEditing(false);
  };

  return (
    <li
      className={`rounded-2xl bg-surface shadow-sm transition-all duration-300 hover:shadow-md ${
        doneToday ? 'ring-1 ring-accent' : ''
      }`}
    >
      <div className="flex items-center gap-3 p-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-muted text-2xl">
          {habit.emoji}
        </span>

        <div className="min-w-0 flex-1">
          {editing ? (
            <div className="flex items-center gap-1">
              <input
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') submitEdit();
                  if (e.key === 'Escape') setEditing(false);
                }}
                maxLength={60}
                className="w-full min-w-0 rounded-lg border border-accent bg-transparent px-2 py-1 text-sm font-medium text-primary outline-none focus:ring-2 focus:ring-accent/40"
              />
              <button
                onClick={submitEdit}
                aria-label="Сохранить название"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-accent transition-colors hover:bg-accent-muted"
              >
                <Check size={16} />
              </button>
              <button
                onClick={() => setEditing(false)}
                aria-label="Отменить редактирование"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-secondary transition-colors hover:bg-muted"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={startEdit}
                title="Изменить название"
                className="group flex items-center gap-1.5 text-left"
              >
                <span className="truncate font-medium text-primary">{habit.name}</span>
                <Pencil
                  size={13}
                  className="shrink-0 text-secondary opacity-0 transition-opacity group-hover:opacity-100"
                />
              </button>
              <div className="mt-0.5 flex items-center gap-1 text-xs text-secondary">
                {days > 0 ? (
                  <>
                    <Flame size={13} className="text-warning" />
                    <span>
                      {days} {pluralDays(days)} подряд
                    </span>
                  </>
                ) : (
                  <span>Серия: 0 дней</span>
                )}
              </div>
            </>
          )}
        </div>

        <button
          onClick={() => onToggle(habit.id)}
          aria-pressed={doneToday}
          aria-label={doneToday ? 'Снять отметку' : 'Отметить выполненной'}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-200 active:scale-90 ${
            doneToday
              ? 'bg-accent text-white shadow-sm'
              : 'bg-muted text-secondary hover:bg-accent-muted hover:text-accent'
          }`}
        >
          <Check size={22} strokeWidth={3} />
        </button>

        {confirming ? (
          <div className="flex shrink-0 items-center gap-1">
            <button
              onClick={() => onDelete(habit.id)}
              className="rounded-lg px-2 py-1.5 text-xs font-semibold text-danger transition-colors hover:bg-danger-muted"
            >
              Удалить
            </button>
            <button
              onClick={() => setConfirming(false)}
              aria-label="Отменить удаление"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-secondary transition-colors hover:bg-muted"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirming(true)}
            aria-label={`Удалить привычку «${habit.name}»`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-secondary opacity-60 transition-all hover:bg-danger-muted hover:text-danger hover:opacity-100"
          >
            <Trash2 size={17} />
          </button>
        )}
      </div>
    </li>
  );
}

function pluralDays(n: number): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'день';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'дня';
  return 'дней';
}
