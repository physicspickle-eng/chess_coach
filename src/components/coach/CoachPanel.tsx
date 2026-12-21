import { GraduationCap, Sparkles } from 'lucide-react';
import { PhaseBadge } from '../common/PhaseBadge';
import { Toggle } from '../common/Toggle';
import type { CoachState } from '../../hooks/useCoach';
import type { MoveQuality } from '../../coach/coach';
import { QUALITY_THRESHOLDS } from '../../coach/coach';

type CoachPanelProps = {
  coach: CoachState;
  showArrows: boolean;
  onToggleArrows: (value: boolean) => void;
};

const QUALITY_TONES: Record<MoveQuality, 'positive' | 'warn' | 'neutral'> = {
  best: 'positive',
  good: 'positive',
  inaccuracy: 'warn',
  mistake: 'warn',
  blunder: 'warn',
};

const QUALITY_ACCENT: Record<MoveQuality, string> = {
  best: 'border-l-positive',
  good: 'border-l-sage',
  inaccuracy: 'border-l-warn',
  mistake: 'border-l-danger',
  blunder: 'border-l-danger',
};

/** Explicação pedagógica da jogada atual, com dados reais do Stockfish. */
export function CoachPanel({ coach, showArrows, onToggleArrows }: CoachPanelProps) {
  const { moveNumber, san, explanation, loading, error } = coach;

  return (
    <section className="card card-pad" aria-labelledby="coach-title">
      <div className="flex items-center justify-between gap-2">
        <h2 id="coach-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Sparkles className="h-4 w-4 text-sage" aria-hidden="true" />
          Treinador
        </h2>
        {explanation && (
          <PhaseBadge phase={explanation.qualityLabel} tone={QUALITY_TONES[explanation.quality]}>
            {explanation.qualityLabel}
          </PhaseBadge>
        )}
      </div>

      {!moveNumber ? (
        <p className="mt-3 text-xs leading-relaxed text-ink-muted">
          Faz uma jogada e o treinador explica-a: o objetivo imediato, o plano estratégico e o resultado no Stockfish.
        </p>
      ) : loading ? (
        <div className="mt-4 space-y-2" role="status">
          <div className="skeleton h-3.5 w-2/3" />
          <div className="skeleton h-3 w-full" />
          <div className="skeleton h-3 w-5/6" />
          <p className="pt-1 text-xs text-ink-faint">
            A analisar a jogada {moveNumber}
            {san ? ` (${san})` : ''} com o Stockfish…
          </p>
        </div>
      ) : error || !explanation ? (
        <p role="alert" className="mt-3 rounded-lg border border-danger/30 bg-danger-soft px-3 py-2 text-xs text-danger">
          {error ?? 'Não foi possível explicar esta jogada.'}
        </p>
      ) : (
        <div className={`mt-4 space-y-4 border-l-2 pl-4 ${QUALITY_ACCENT[explanation.quality]}`}>
          <p className="text-sm font-semibold text-ink">
            Jogada {moveNumber}: <span className="font-mono text-sage">{san}</span>
          </p>

          <ExplanationBlock label="Objetivo imediato" text={explanation.immediate} />
          <ExplanationBlock label="Ideia estratégica" text={explanation.strategic} serif />
          <ExplanationBlock label="Consequência" text={explanation.consequence} />
          {explanation.alternative && <ExplanationBlock label="Alternativa" text={explanation.alternative} accent />}

          {explanation.quality !== 'best' && explanation.lossCp > 0 && (
            <p className="text-xs text-ink-faint">
              Perda estimada de avaliação: {(explanation.lossCp / 100).toFixed(2)} pontos de peão.
            </p>
          )}
        </div>
      )}

      <div className="mt-4 border-t border-line">
        <Toggle
          label="Setas de treino"
          description="Seta sálvia para a jogada feita, dourada para imprecisões e azul para a melhor jogada do Stockfish."
          checked={showArrows}
          onChange={onToggleArrows}
        />
      </div>

      <details className="border-t border-line pt-3 text-xs text-ink-muted">
        <summary className="flex cursor-pointer items-center gap-1.5 font-medium transition-colors hover:text-ink">
          <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
          Como classificamos as jogadas?
        </summary>
        <ul className="mt-2 space-y-1 leading-relaxed">
          <li>Melhor jogada: coincide com a melhor jogada do Stockfish.</li>
          <li>Boa jogada: perde até {QUALITY_THRESHOLDS.good / 100} pontos de peão.</li>
          <li>Imprecisão: perde até {QUALITY_THRESHOLDS.inaccuracy / 100} pontos de peão.</li>
          <li>Erro: perde até {QUALITY_THRESHOLDS.mistake / 100} pontos de peão.</li>
          <li>Erro grave: perde mais de {QUALITY_THRESHOLDS.mistake / 100} pontos de peão.</li>
        </ul>
        <p className="mt-2 leading-relaxed">
          A avaliação vem do Stockfish WASM neste dispositivo, à profundidade de análise do treinador. Não é uma
          classificação oficial de xadrez.
        </p>
      </details>
    </section>
  );
}

function ExplanationBlock({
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
        className={`mt-1 text-sm leading-relaxed ${serif ? 'font-serif text-[15px] text-ink-muted italic' : 'text-ink-muted'} ${
          accent ? 'text-info' : ''
        }`}
      >
        {text}
      </p>
    </div>
  );
}
