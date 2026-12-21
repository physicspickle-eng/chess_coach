type GoalRowProps = {
  label: string;
  current: number;
  target: number;
  note?: string;
};

/** Objetivo de aprendizagem com barra de progresso baseada em dados reais. */
export function GoalRow({ label, current, target, note }: GoalRowProps) {
  const safeTarget = Math.max(1, target);
  const percent = Math.max(0, Math.min(100, Math.round((current / safeTarget) * 100)));
  const complete = percent >= 100;

  return (
    <div className="py-3.5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-ink">{label}</p>
        <span className={`shrink-0 font-mono text-xs ${complete ? 'text-gold' : 'text-ink-muted'}`}>
          {current}/{target}
        </span>
      </div>
      <div
        className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-3"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={safeTarget}
        aria-valuenow={current}
      >
        <div
          className={`h-full rounded-full transition-[width] duration-500 ease-out ${
            complete ? 'bg-gold' : 'bg-sage'
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
      {note && <p className="mt-2 text-xs leading-relaxed text-ink-faint">{note}</p>}
    </div>
  );
}
