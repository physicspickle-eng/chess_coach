import type { ReactNode } from 'react';
import { AlertTriangle, ArrowRight, GraduationCap, RotateCcw, ShieldAlert } from 'lucide-react';
import type { ExplanationLevel, TeachingMessage, TeachingQuality } from '../../coach/teaching';

const QUALITY_ACCENT: Record<TeachingQuality, string> = {
  excellent: 'border-l-positive',
  good: 'border-l-sage',
  interesting: 'border-l-info',
  inaccuracy: 'border-l-warn',
  mistake: 'border-l-danger',
  blunder: 'border-l-danger',
};

export const EXPLANATION_LEVELS: { id: ExplanationLevel; label: string }[] = [
  { id: 'quick', label: 'Rápido' },
  { id: 'detailed', label: 'Detalhado' },
  { id: 'deep', label: 'Análise profunda' },
];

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
  level: ExplanationLevel;
  onLevelChange?: (level: ExplanationLevel) => void;
  /** Mostra os botões de voltar/explorar quando há um desvio. */
  showDeviationActions?: boolean;
  onReturn?: () => void;
  onExplore?: () => void;
  /** Versão curta (só a mensagem rápida), usada nos avisos do adversário. */
  compact?: boolean;
};

/** Conversa do treinador em balões: explica a jogada do utilizador, não a do adversário. */
export function TeachingMessageView({
  message,
  level,
  onLevelChange,
  showDeviationActions = false,
  onReturn,
  onExplore,
  compact = false,
}: TeachingMessageViewProps) {
  const badgeLabel = message.qualityLabel ?? (message.exploring ? null : message.repertoireStatusLabel);
  const deviation = message.deviation;
  const deviationActions = Boolean(deviation?.detected && showDeviationActions && deviation.canReturn && deviation.expectedMove);
  const badgeClass = message.quality
    ? message.quality === 'excellent' || message.quality === 'good'
      ? 'border-sage/25 bg-sage/10 text-sage'
      : message.quality === 'interesting'
        ? 'border-info/25 bg-info-soft text-info'
        : 'border-warn/25 bg-warn-soft text-warn'
    : deviation?.detected
      ? 'border-warn/25 bg-warn-soft text-warn'
      : 'border-info/25 bg-info-soft text-info';
  const accent = message.quality
    ? QUALITY_ACCENT[message.quality]
    : deviation?.detected
      ? 'border-l-warn'
      : message.isUserMove
        ? 'border-l-sage'
        : 'border-l-info';
  const tone: BubbleTone = message.quality
    ? message.quality === 'excellent' || message.quality === 'good'
      ? 'sage'
      : message.quality === 'interesting'
        ? 'info'
        : 'warn'
    : deviation?.detected
      ? 'warn'
      : message.isUserMove
        ? 'sage'
        : 'info';

  return (
    <div className="space-y-2.5">
      {message.isUserMove && message.san && !compact && <UserMoveBubble san={message.san} />}

      <div className="flex items-start gap-2.5">
        <CoachAvatar tone={tone} />
        <div className="min-w-0 flex-1 space-y-2.5">
          <div
            className={`rounded-2xl rounded-tl-md border border-l-2 border-line bg-surface-2/90 px-4 py-3 shadow-card ${accent}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-ink">{message.title}</p>
              {!compact && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {badgeLabel && <span className={`chip ${badgeClass}`}>{badgeLabel}</span>}
                  {message.isUserMove && message.exploring && (
                    <span className="chip border-info/25 bg-info-soft text-info">Fora do repertório</span>
                  )}
                  {message.isUserMove && (
                    <span
                      className={`chip ${
                        message.verified
                          ? 'border-positive/25 bg-positive-soft text-positive'
                          : 'border-line bg-surface-3/50 text-ink-muted'
                      }`}
                      title={
                        message.verified
                          ? 'Classificação verificada pelo Stockfish neste dispositivo.'
                          : 'Orientação estratégica do repertório. Sem avaliação do Stockfish.'
                      }
                    >
                      {message.verified ? 'Stockfish' : 'Orientação estratégica'}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="mt-2">
              {compact || level === 'quick' ? (
                <p className="text-sm leading-relaxed text-ink-muted">{message.lines.quick}</p>
              ) : level === 'detailed' ? (
                <div className="space-y-3">
                  <Block label="Porque funciona ou falha" text={message.sections.why} />
                  <Block label="Objetivo estratégico" text={message.sections.purpose} serif />
                  <Block label="O que fazer a seguir" text={message.sections.next} />
                  {message.sections.watch && <Block label="Atenção" text={message.sections.watch} accent />}
                </div>
              ) : (
                <div className="space-y-3">
                  <Block label="Porque funciona ou falha" text={message.sections.why} />
                  <Block label="Objetivo estratégico" text={message.sections.purpose} serif />
                  <Block label="O que fazer a seguir" text={message.sections.next} />
                  {message.sections.watch && <Block label="Atenção" text={message.sections.watch} accent />}
                  {message.engine && (
                    <Block
                      label="Análise do Stockfish"
                      text={`Avaliação (brancas): antes ${formatScore(message.engine.beforeWhite)} · depois ${formatScore(
                        message.engine.afterWhite,
                      )}${
                        message.engine.lossCp > 0
                          ? ` · perda de ${(message.engine.lossCp / 100).toFixed(2)} pontos de peão`
                          : ''
                      }${
                        message.engine.bestMoveSan ? ` · melhor jogada: ${message.engine.bestMoveSan}` : ''
                      }${
                        message.engine.pvSan.length > 0
                          ? `\nLinha principal: ${message.engine.pvSan.slice(0, 5).join(' ')}`
                          : ''
                      }`}
                    />
                  )}
                  {!message.verified && message.isUserMove && (
                    <p className="text-xs leading-relaxed text-ink-faint">
                      O Stockfish não está disponível. Esta é orientação estratégica do repertório, não uma avaliação
                      do motor.
                    </p>
                  )}
                </div>
              )}
            </div>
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
              <p className="mt-1.5">{deviation.cause}</p>
              {deviation.expectedSan && (
                <p className="mt-1.5">
                  Jogada do repertório:{' '}
                  <span className="rounded-md border border-sage/25 bg-sage/10 px-1.5 py-0.5 font-mono font-semibold text-sage">
                    {deviation.expectedSan}
                  </span>
                  . {deviation.preferred}
                </p>
              )}
              <p className="mt-1.5">{deviation.consequence}</p>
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
              {message.exploring && !deviationActions && (
                <p className="mt-2 flex items-start gap-1.5 text-info">
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {deviation.explorationNote}
                </p>
              )}
            </div>
          )}

          {!deviation?.detected && message.explorationNote && !compact && (
            <p className="flex items-start gap-2 rounded-2xl rounded-tl-md border border-info/25 bg-info-soft px-4 py-2.5 text-xs leading-relaxed text-info shadow-card">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{message.explorationNote}</span>
            </p>
          )}

          {!compact && message.alternative && !deviation?.detected && (
            <div className="rounded-2xl rounded-tl-md border border-info/20 bg-info-soft/60 px-4 py-2.5 text-xs leading-relaxed text-ink-muted">
              <span className="font-semibold text-info">Alternativa:</span>{' '}
              <span className="font-mono font-semibold text-info">{message.alternative.san}</span> —{' '}
              {message.alternative.reason}
            </div>
          )}

          {!compact && message.learningNote && level !== 'quick' && (
            <p className="px-1 text-xs leading-relaxed text-ink-faint">
              Nota de aprendizagem: {message.learningNote}
            </p>
          )}

          {!compact && onLevelChange && (
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5" role="group" aria-label="Nível de explicação">
              {EXPLANATION_LEVELS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={level === item.id}
                  onClick={() => onLevelChange(item.id)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    level === item.id
                      ? 'border-sage/35 bg-sage/15 text-sage'
                      : 'border-line bg-surface-3/40 text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function formatScore(score: { type: 'cp' | 'mate'; value: number } | null): string {
  if (!score) return 'sem avaliação';
  if (score.type === 'mate') return `${score.value > 0 ? '' : '-'}M${Math.abs(score.value)}`;
  const pawns = Math.abs(score.value) / 100;
  const sign = score.value > 0 ? '+' : score.value < 0 ? '-' : '';
  return `${sign}${pawns.toFixed(2)}`;
}

function Block({
  label,
  text,
  serif = false,
  accent = false,
}: {
  label: string;
  text: string;
  serif?: boolean;
  accent?: boolean;
}) {
  return (
    <div>
      <p className={`text-[10px] font-semibold tracking-[0.16em] uppercase ${accent ? 'text-info' : 'text-ink-faint'}`}>
        {label}
      </p>
      <p
        className={`mt-1 text-sm leading-relaxed whitespace-pre-line ${
          serif ? 'font-serif text-[15px] text-ink-muted italic' : accent ? 'text-info' : 'text-ink-muted'
        }`}
      >
        {text}
      </p>
    </div>
  );
}
