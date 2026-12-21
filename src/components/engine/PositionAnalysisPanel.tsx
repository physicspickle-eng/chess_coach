import { useCallback, useState } from 'react';
import { Search } from 'lucide-react';
import { useEngine } from '../../hooks/useEngine';
import type { EngineAnalysis } from '../../engine/engine';
import { pvToSan } from '../../engine/uci';
import { fenError, START_FEN } from '../../chess/rules/chessGame';
import { normalizeFen } from '../../chess/fen/fen';
import { EvalSummary } from './EngineEvalPanel';

const ANALYSIS_DEPTH = 14;

type Result = { fen: string; analysis: EngineAnalysis };

/** Análise de uma posição FEN com o motor Stockfish. */
export function PositionAnalysisPanel() {
  const { status, error, analyze } = useEngine();
  const [fenInput, setFenInput] = useState(START_FEN);
  const [inputError, setInputError] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<Result | null>(null);

  const handleAnalyze = useCallback(async () => {
    const validation = fenError(fenInput);
    if (validation) {
      setInputError(validation);
      return;
    }
    setInputError(null);
    const fen = normalizeFen(fenInput);
    setAnalyzing(true);
    try {
      const analysis = await analyze(fen, { depth: ANALYSIS_DEPTH });
      if (analysis) setResult({ fen, analysis });
    } finally {
      setAnalyzing(false);
    }
  }, [analyze, fenInput]);

  const bestLine = result ? pvToSan(result.fen, result.analysis.pv) : [];

  return (
    <section className="card card-pad" aria-labelledby="position-analysis-title">
      <h2 id="position-analysis-title" className="text-sm font-semibold text-ink">
        Analisar uma posição
      </h2>
      <p className="mt-1.5 text-sm text-ink-muted">
        Cola um FEN. O Stockfish calcula a avaliação, a melhor jogada e a linha principal. A análise corre neste
        dispositivo, em Web Workers.
      </p>

      <div className="mt-4">
        <label htmlFor="analysis-fen" className="mb-1.5 block text-xs font-medium text-ink-muted">
          Posição (FEN)
        </label>
        <textarea
          id="analysis-fen"
          className="input min-h-[72px] resize-y font-mono text-xs"
          value={fenInput}
          spellCheck={false}
          onChange={(event) => setFenInput(event.target.value)}
        />
        {inputError && (
          <p role="alert" className="mt-2 text-xs text-danger">
            {inputError}
          </p>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="btn-primary text-xs"
            onClick={() => void handleAnalyze()}
            disabled={analyzing || !fenInput.trim()}
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            {analyzing ? 'A analisar…' : 'Analisar posição'}
          </button>
          <button
            type="button"
            className="btn-secondary text-xs"
            onClick={() => {
              setFenInput(START_FEN);
              setInputError(null);
            }}
          >
            Posição inicial
          </button>
          <span className="text-xs text-ink-faint">Profundidade {ANALYSIS_DEPTH}</span>
        </div>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-4 rounded-lg border border-danger/30 bg-danger-soft px-3 py-2 text-xs text-danger">
          Motor Stockfish indisponível{error ? `: ${error}` : '.'}
        </p>
      )}

      {result && (
        <div className="mt-4 rounded-xl border border-line bg-surface-2 px-4 py-3" role="status">
          <EvalSummary fen={result.fen} analysis={result.analysis} />
          {result.analysis.bestMove && (
            <p className="mt-2 text-sm text-ink">
              <span className="text-ink-muted">Melhor jogada: </span>
              <span className="font-mono font-semibold">{bestLine[0] ?? '—'}</span>
            </p>
          )}
        </div>
      )}
    </section>
  );
}
