type PhaseBadgeProps = {
  phase: string;
  tone?: 'info' | 'neutral' | 'positive' | 'warn';
  children?: React.ReactNode;
};

const TONES: Record<NonNullable<PhaseBadgeProps['tone']>, string> = {
  info: 'border-info/25 bg-info-soft text-info',
  neutral: 'border-line bg-surface-3/50 text-ink-muted',
  positive: 'border-sage/25 bg-sage/10 text-sage',
  warn: 'border-gold/25 bg-gold-soft text-gold',
};

/** Etiqueta de estado/planeamento (ex.: "Fase 2", "Ativo", "Planeado"). */
export function PhaseBadge({ phase, tone = 'info', children }: PhaseBadgeProps) {
  return <span className={`chip ${TONES[tone]}`}>{children ?? phase}</span>;
}
