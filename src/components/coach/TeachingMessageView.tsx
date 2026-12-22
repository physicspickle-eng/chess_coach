import type { ReactNode } from 'react';
import { AlertTriangle, ArrowRight, GraduationCap, RotateCcw } from 'lucide-react';
import type { TeachingMessage } from '../../coach/teaching';

export type BubbleTone = 'sage' | 'info' | 'warn' | 'quiet';

const TONE_BUBBLE: Record<BubbleTone, string> = {
  sage: 'border-sage/25 bg-sage/10',
  info: 'border-info/25 bg-info-soft',
  warn: 'border-warn/25 bg-warn-soft',
  quiet: 'border-line bg-surface-2/80',
};

/** Avatar do treinador usado nos balões de mensagem. */
export function CoachAvatar({ tone = 'sage' }: { tone?: BubbleTone }) {
  const toneClass =
    tone === 'warn'
      ? 'border-warn/30 bg-warn-soft text-warn'
      : tone === 'info'
        ? 'border-info/25 bg-info-soft text-info'
        : tone === 'quiet'
          ? 'border-line bg-surface-3/60 text-ink-muted'
          : 'border-sage/30 bg-sage/10 text-sage';
  return (
    <span
      aria-hidden="true"
      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border shadow-card ${toneClass}`}
    >
      <GraduationCap className="h-4 w-4" />
    </span>
  );
}

/** Balão simples do treinador para avisos e notas. */
export function CoachBubble({
  children,
  tone = 'quiet',
  className = '',
}: {
  children: ReactNode;
  tone?: BubbleTone;
  className?: string;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <CoachAvatar tone={tone} />
      <div
        className={`min-w-0 flex-1 rounded-2xl rounded-tl-md border px-4 py-3 text-xs leading-relaxed shadow-card ${TONE_BUBBLE[tone]} ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

/** Bolha pequena do utilizador (jogada feita no tabuleiro). */
export function UserMoveBubble({ san }: { san: string }) {
  return (
    <div className="flex items-center justify-end gap-2">
      <span className="text-[10px] font-semibold tracking-[0.14em] text-ink-faint uppercase">Tu</span>
      <span className="rounded-2xl rounded-br-md border border-sage/25 bg-sage/10 px-3 py-1.5 font-mono text-sm font-semibold text-ink shadow-card">
        {san}
      </span>
    </div>
  );
}

type TeachingMessageViewProps = {
  message: TeachingMessage;
  /** Mostra os botões de voltar/explorar quando há um desvio. */
  showDeviationActions?: boolean;
  onReturn?: () => void;
  onExplore?: () => void;
  /** Versão curta (só a mensagem rápida), usada nos avisos do adversário. */
  compact?: boolean;
};

/** Balão do treinador: uma explicação curta, sem excesso de etiquetas. */
export function TeachingMessageView({
  message,
  showDeviationActions = false,
  onReturn,
  onExplore,
  compact = false,
}: TeachingMessageViewProps) {
  const deviation = message.deviation;
  const deviationActions = Boolean(
    deviation?.detected && showDeviationActions && deviation.canReturn && deviation.expectedMove,
  );
  const tone: BubbleTone = deviation?.detected
    ? 'warn'
    : message.exploring
      ? 'info'
      : message.isUserMove
        ? 'sage'
        : 'info';
  const accent = deviation?.detected ? 'border-l-warn' : message.exploring ? 'border-l-info' : 'border-l-sage';
  const qualityTone =
    message.quality === 'excellent' || message.quality === 'good'
      ? 'border-positive/25 bg-positive-soft text-positive'
      : message.quality === 'inaccuracy'
        ? 'border-warn/25 bg-warn-soft text-warn'
        : 'border-danger/25 bg-danger-soft text-danger';

  return (
    <div className="space-y-2.5">
      {message.isUserMove && message.san && !compact && <UserMoveBubble san={message.san} />}

      <div className="flex items-start gap-2.5">
        <CoachAvatar tone={tone} />
        <div className="min-w-0 flex-1 space-y-2.5">
          <div
            className={`rounded-2xl rounded-tl-md border border-l-2 border-line bg-surface-2/90 px-4 py-3 shadow-card ${accent}`}
          >
            <p className="text-sm font-semibold text-ink">{message.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{message.lines.quick}</p>
            {message.isUserMove &&
              !compact &&
              (Boolean(message.qualityLabel) || message.repertoireStatus === 'alternative' || message.exploring) && (
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {message.qualityLabel && message.quality && message.quality !== 'interesting' && (
                    <span className={`chip ${qualityTone}`}>{message.qualityLabel}</span>
                  )}
                  {message.repertoireStatus === 'alternative' && (
                    <span className="chip border-info/25 bg-info-soft text-info">Alternativa do repertório</span>
                  )}
                  {message.exploring && (
                    <span className="chip border-info/25 bg-info-soft text-info">Fora do repertório</span>
                  )}
                </div>
              )}
          </div>

          {deviation?.detected && (
            <div
              role="status"
              className="rounded-2xl rounded-tl-md border border-warn/25 bg-warn-soft px-4 py-3 text-xs leading-relaxed text-ink-muted shadow-card"
            >
              <p className="flex items-start gap-1.5 font-medium text-warn">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {deviation.message}
              </p>
              {deviation.expectedSan && (
                <p className="mt-1.5">
                  Jogada do repertório:{' '}
                  <span className="rounded-md border border-sage/25 bg-sage/10 px-1.5 py-0.5 font-mono font-semibold text-sage">
                    {deviation.expectedSan}
                  </span>
                  . {deviation.expectedNote ?? deviation.preferred}
                </p>
              )}
              {deviationActions && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" className="btn-primary text-xs" onClick={onReturn}>
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Voltar ao repertório
                  </button>
                  <button type="button" className="btn-secondary text-xs" onClick={onExplore}>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    Explorar esta alternativa
                  </button>
                </div>
              )}
            </div>
          )}

          {!compact && message.alternative && !deviation?.detected && (
            <div className="rounded-2xl rounded-tl-md border border-info/20 bg-info-soft/60 px-4 py-2.5 text-xs leading-relaxed text-ink-muted">
              <span className="font-semibold text-info">
                {message.verified ? 'Sugestão do Stockfish' : 'Sugestão da análise'}:
              </span>{' '}
              <span className="font-mono font-semibold text-info">{message.alternative.san}</span> —{' '}
              {message.alternative.reason}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
