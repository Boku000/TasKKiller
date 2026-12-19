type Props = {
  percent: number;
  done: number;
  total: number;
};

export default function ProgressRing({ percent, done, total }: Props) {
  const size = 128;
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;

  return (
    <div className="flex items-center gap-5 rounded-2xl bg-surface px-5 py-4 shadow-sm sm:px-6 sm:py-5">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            strokeWidth={stroke}
            className="stroke-accent-muted"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            className="stroke-accent transition-[stroke-dashoffset] duration-700 ease-out"
            strokeDasharray={c}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-primary">{percent}%</span>
        </div>
      </div>
      <div className="min-w-0">
        <p className="text-sm text-secondary">Сегодня</p>
        <p className="mt-1 text-lg font-semibold leading-snug text-primary">
          {total === 0 ? 'Нет привычек' : `Выполнено ${done} из ${total}`}
        </p>
        <p className="mt-1 text-sm text-secondary">
          {total > 0 && percent === 100
            ? 'Все привычки выполнены. Отлично!'
            : total > 0
              ? 'Продолжай в том же духе!'
              : 'Добавь первую привычку'}
        </p>
      </div>
    </div>
  );
}
