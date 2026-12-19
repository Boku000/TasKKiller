import { useState } from 'react';
import { X } from 'lucide-react';

const EMOJIS = [
  '💧', '🏃', '📖', '🧘', '🥗', '💪', '🌱', '☀️',
  '😴', '✍️', '🎯', '🧠', '🚭', '🚲', '🎹', '🧹',
];

type Props = {
  open: boolean;
  onClose: () => void;
  onAdd: (name: string, emoji: string) => void;
};

export default function AddHabitModal({ open, onClose, onAdd }: Props) {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState(EMOJIS[0]);

  if (!open) return null;

  const submit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd(trimmed, emoji);
    setName('');
    setEmoji(EMOJIS[0]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl bg-surface p-5 shadow-xl sm:rounded-3xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-primary">Новая привычка</h2>
          <button
            onClick={onClose}
            aria-label="Закрыть"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-secondary transition-colors hover:bg-muted"
          >
            <X size={18} />
          </button>
        </div>

        <label className="mt-4 block text-sm font-medium text-secondary">
          Название
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submit();
              if (e.key === 'Escape') onClose();
            }}
            maxLength={60}
            placeholder="Например: Пить воду"
            className="mt-1.5 w-full rounded-xl border border-row bg-transparent px-3 py-2.5 text-sm text-primary placeholder:text-secondary/60 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30"
          />
        </label>

        <p className="mt-4 text-sm font-medium text-secondary">Иконка</p>
        <div className="mt-2 grid grid-cols-8 gap-1.5">
          {EMOJIS.map((e) => (
            <button
              key={e}
              onClick={() => setEmoji(e)}
              aria-label={`Выбрать иконку ${e}`}
              className={`flex h-9 w-9 items-center justify-center rounded-lg text-xl transition-all active:scale-90 ${
                emoji === e ? 'bg-accent-muted ring-2 ring-accent' : 'hover:bg-muted'
              }`}
            >
              {e}
            </button>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-xl bg-muted px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-accent-muted"
          >
            Отмена
          </button>
          <button
            onClick={submit}
            disabled={!name.trim()}
            className="flex-1 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Добавить
          </button>
        </div>
      </div>
    </div>
  );
}
