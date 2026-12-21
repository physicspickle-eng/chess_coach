import { AlertTriangle, ArrowRight, Check, RotateCcw, ShieldAlert } from 'lucide-react';
import type { ExplanationLevel, TeachingMessage, TeachingQuality } from '../../coach/teaching';

const QUALITY_BORDER: Record<TeachingQuality, string> = {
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

type TeachingMessageViewProps = {
  message: TeachingMessage;
  level: ExplanationLevel;
  onLevelChange?: (level: ExplanationLevel) => void;
  /** Mostra os botões de voltar/explorar quando há um desvio. */
  showDeviationActions?: boolean;
  onReturn?: () => void;
  onExplore?: () => void;
};

/** Painel pedagógico contextual: explica a jogada do utilizador, não a do adversário. */
export function TeachingMessageView({
  message,
  level,
  onLevelChange,
  showDeviationActions = false,
  onReturn,
  onExplore,
}: TeachingMessageViewProps) {
  const badgeLabel = message.qualityLabel ?? message.repertoireStatusLabel;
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

  return (
    <div
      className={`mt-3 space-y-3 border-l-2 pl-4 ${
        message.quality
          ? QUALITY_BORDER[message.quality]
          : deviation?.detected
            ? 'border-l-warn'
            : message.isUserMove
              ? 'border-l-sage'
              : 'border-l-info'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-ink">
          {message.title}
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          {badgeLabel && (
            <span className={`chip ${badgeClass}`}>{badgeLabel}</span>
          )}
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
      </div>

      {deviation?.detected && (
        <div
          role="status"
          className="rounded-xl border border-warn/25 bg-warn-soft px-3 py-2.5 text-xs leading-relaxed text-ink-muted"
        >
          <p className="flex items-start gap-1.5 font-medium text-warn">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {deviation.message}
          </p>
          <p className="mt-1.5">{deviation.cause}</p>
          {deviation.expectedSan && (
            <p className="mt-1.5">
              Jogada do repertório: <span className="font-mono font-semibold text-sage">{deviation.expectedSan}</span>.{' '}
              {deviation.preferred}
            </p>
          )}
          <p className="mt-1.5">{deviation.consequence}</p>
          {deviationActions && (
            <div className="mt-2.5 flex flex-wrap gap-2">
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

      {!deviation?.detected && message.explorationNote && (
        <p className="rounded-lg border border-info/25 bg-info-soft px-3 py-2 text-xs leading-relaxed text-info">
          Fora da linha estudada: {message.explorationNote}
        </p>
      )}

      {onLevelChange && (
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Nível de explicação">
          {EXPLANATION_LEVELS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={level === item.id}
              onClick={() => onLevelChange(item.id)}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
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

      {level === 'quick' ? (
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
              )}${message.engine.lossCp > 0 ? ` · perda de ${(message.engine.lossCp / 100).toFixed(2)} pontos de peão` : ''}${
                message.engine.bestMoveSan ? ` · melhor jogada: ${message.engine.bestMoveSan}` : ''
              }${message.engine.pvSan.length > 0 ? `\nLinha principal: ${message.engine.pvSan.slice(0, 5).join(' ')}` : ''}`}
            />
          )}
          {!message.verified && message.isUserMove && (
            <p className="text-xs leading-relaxed text-ink-faint">
              O Stockfish não está disponível. Esta é orientação estratégica do repertório, não uma avaliação do motor.
            </p>
          )}
        </div>
      )}

      {message.alternative && !deviation?.detected && (
        <div>
          <p className="text-[10px] font-semibold tracking-[0.16em] text-info uppercase">Alternativa</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">
            <span className="font-mono font-semibold text-info">{message.alternative.san}</span> — {message.alternative.reason}
          </p>
        </div>
      )}

      {message.learningNote && level !== 'quick' && (
        <p className="text-xs leading-relaxed text-ink-faint">Nota de aprendizagem: {message.learningNote}</p>
      )}

      {message.followUp === 'continue' && !message.isUserMove && (
        <p className="flex items-center gap-1.5 text-xs text-ink-faint">
          <Check className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
          Comentário curto: o foco continua nas tuas jogadas.
        </p>
      )}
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
