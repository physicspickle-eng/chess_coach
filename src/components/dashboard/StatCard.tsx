import type { LucideIcon } from 'lucide-react';

type StatCardProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
  tone?: 'neutral' | 'positive' | 'info';
};

const ICON_TONES: Record<NonNullable<StatCardProps['tone']>, string> = {
  neutral: 'border-line bg-surface-3/50 text-ink-faint',
  positive: 'border-sage/20 bg-sage/10 text-sage',
  info: 'border-info/20 bg-info/10 text-info',
};

export function StatCard({ icon: Icon, label, value, hint, tone = 'neutral' }: StatCardProps) {
  return (
    <article className="card card-hover flex min-w-0 flex-col gap-3 p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <p className="pt-0.5 text-[11px] font-medium tracking-[0.08em] text-ink-muted uppercase">{label}</p>
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${ICON_TONES[tone]}`}>
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
      <div>
        <p className="metric-value">{value}</p>
        {hint && <p className="mt-1.5 text-xs leading-relaxed text-ink-faint">{hint}</p>}
      </div>
    </article>
  );
}
