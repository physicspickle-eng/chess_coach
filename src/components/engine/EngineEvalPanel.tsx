import { useEffect, useState } from 'react';
import { Gauge } from 'lucide-react';
import { useEngine } from '../../hooks/useEngine';
import type { EngineAnalysis } from '../../engine/engine';
import type { EngineScore } from '../../engine/uci';
import { formatScore, pvToSan, whitePerspective } from '../../engine/uci';

const EVAL_DEPTH = 10;

/** Avaliação automática da posição atual com o Stockfish. */
export function EngineEvalPanel({ fen }: { fen: string }) {
  const { status, error, analyze } = useEngine();
  const [result, setResult] = useState<EngineAnalysis | null>(null);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setResult(null);
    setSearching(true);
    const timer = setTimeout(() => {
      void analyze(fen, { depth: EVAL_DEPTH }).then((analysis) => {
        if (cancelled) return;
        setSearching(false);
        setResult(analysis);
      });
    }, 350);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [fen, analyze]);

  return (
    <section className="card card-pad" aria-labelledby="engine-eval-title">
      <div className="flex items-center justify-between gap-2">
        <h2 id="engine-eval-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Gauge className="h-4 w-4 text-ink-faint" aria-hidden="true" />
          Avaliação do Stockfish
        </h2>
        {searching && status !== 'error' && (
          <span className="text-xs text-ink-faint" role="status">
            a calcular…
          </span>
        )}
      </div>

      {status === 'error' ? (
        <p className="mt-3 text-xs text-danger">Motor indisponível{error ? `: ${error}` : '.'}</p>
      ) : result ? (
        <EvalSummary fen={fen} analysis={result} />
      ) : (
        <p className="mt-3 text-xs text-ink-muted">A avaliar a posição…</p>
      )}
    </section>
  );
}

/** Converte uma avaliação (brancas) numa percentagem 0–100 para a barra visual. */
export function evalBarPercent(score: EngineScore | null): number {
  if (!score) return 50;
  if (score.type === 'mate') {
    if (score.value === 0) return 50;
    return score.value > 0 ? 100 : 0;
  }
  return Math.round(50 + 50 * Math.tanh(score.value / 400));
}

export function EvalSummary({ fen, analysis }: { fen: string; analysis: EngineAnalysis }) {
  const turn = fen.split(' ')[1] === 'b' ? 'b' : 'w';
  const score = analysis.score ? whitePerspective(analysis.score, turn) : null;
  const line = pvToSan(fen, analysis.pv).slice(0, 6);
  const whitePercent = evalBarPercent(score);

  return (
    <div className="mt-3 space-y-3">
      <div className="flex items-baseline gap-2">
        <span className="font-display text-2xl font-semibold tracking-tight text-ink" aria-label="Avaliação">
          {score ? formatScore(score) : '—'}
        </span>
        <span className="text-xs text-ink-muted">
          {score ? 'perspetiva das brancas' : 'sem avaliação'}
          {analysis.depth !== null && ` · profundidade ${analysis.depth}`}
        </span>
      </div>
      {score && (
        <div
          className="relative h-2 w-full overflow-hidden rounded-full bg-surface-3"
          role="img"
          aria-label={`Barra de avaliação: ${whitePercent}% para as brancas`}
        >
          <div
            className="h-full rounded-full bg-sage transition-[width] duration-500 ease-out"
            style={{ width: `${whitePercent}%` }}
          />
          <span className="absolute top-1/2 left-1/2 h-3 w-px -translate-y-1/2 bg-ink/30" aria-hidden="true" />
        </div>
      )}
      {line.length > 0 && (
        <p className="text-xs text-ink-muted">
          <span className="text-ink-faint">Linha principal: </span>
          <span className="font-mono text-ink">{line.join(' ')}</span>
        </p>
      )}
    </div>
  );
}
