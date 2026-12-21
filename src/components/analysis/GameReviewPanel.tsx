import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, PlayCircle, Swords } from 'lucide-react';
import { EmptyState } from '../common/EmptyState';
import { PhaseBadge } from '../common/PhaseBadge';
import { useStoredGames } from '../../hooks/useStoredGames';
import { useGameReviews } from '../../hooks/useGameReviews';
import { useEngine } from '../../hooks/useEngine';
import { useSettings } from '../../hooks/useSettings';
import { REVIEW_DEPTH, reviewGame, type MoveReview } from '../../analysis/gameReview';
import { QUALITY_LABELS, type MoveQuality } from '../../coach/coach';
import { formatScore } from '../../engine/uci';
import { formatDateTime, pluralize, resultLabel } from '../../utils/format';

const QUALITY_TONE: Record<MoveQuality, 'positive' | 'info' | 'warn' | 'neutral'> = {
  best: 'positive',
  good: 'info',
  inaccuracy: 'warn',
  mistake: 'warn',
  blunder: 'warn',
};

const QUALITY_STYLE: Record<MoveQuality, string> = {
  best: 'border-positive/25 bg-positive-soft text-positive',
  good: 'border-info/25 bg-info-soft text-info',
  inaccuracy: 'border-warn/25 bg-warn-soft text-warn',
  mistake: 'border-danger/25 bg-danger-soft text-danger',
  blunder: 'border-danger/30 bg-danger-soft text-danger',
};

function formatAccuracy(value: number | null): string {
  return value === null ? '—' : `${value.toFixed(1)}%`;
}

function formatEval(score: MoveReview['evalBeforeWhite']): string {
  return score ? formatScore(score) : '—';
}

/** Revisão movimento a movimento de uma partida guardada, com o Stockfish. */
export function GameReviewPanel() {
  const { games, loading } = useStoredGames();
  const { reviews, saveReview } = useGameReviews();
  const { analyze } = useEngine();
  const { settings } = useSettings();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [moveIndex, setMoveIndex] = useState<number | null>(null);
  const cancelRef = useRef(false);

  useEffect(() => {
    cancelRef.current = false;
    return () => {
      cancelRef.current = true;
    };
  }, []);

  const selectedGame = useMemo(
    () => games.find((game) => game.id === (selectedId ?? games[0]?.id)) ?? null,
    [games, selectedId],
  );
  const review = selectedGame ? (reviews[selectedGame.id] ?? null) : null;
  const selectedMove = review && moveIndex !== null ? (review.moves[moveIndex] ?? null) : null;

  const handleAnalyze = useCallback(async () => {
    if (!selectedGame || running) return;
    setError(null);
    setMoveIndex(null);
    setRunning(true);
    setProgress({ done: 0, total: selectedGame.moves.length + 1 });
    cancelRef.current = false;
    try {
      const result = await reviewGame(
        selectedGame,
        (fen, options) => analyze(fen, options),
        {
          depth: REVIEW_DEPTH,
          level: settings.level,
          onProgress: (done, total) => setProgress({ done, total }),
          isCancelled: () => cancelRef.current,
        },
      );
      if (!result.ok) {
        setError(result.error);
        return;
      }
      await saveReview(result.review);
    } catch {
      setError('Não foi possível guardar a revisão da partida neste dispositivo.');
    } finally {
      setRunning(false);
      setProgress(null);
    }
  }, [analyze, running, saveReview, selectedGame, settings.level]);

  return (
    <section className="card card-pad" aria-labelledby="game-review-title">
      <h2 id="game-review-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
        <BarChart3 className="h-4 w-4 text-ink-faint" aria-hidden="true" />
        Revisão de uma partida guardada
      </h2>
      <p className="mt-1.5 text-sm text-ink-muted">
        O Stockfish avalia cada posição da partida. Cada movimento recebe uma classificação e uma precisão a partir da
        perda de avaliação real: melhor jogada (0), boa até 20, imprecisão até 50, erro até 150 e erro grave acima de
        150 centipeões. A análise corre neste dispositivo e fica guardada.
      </p>

      {loading ? (
        <p className="mt-4 text-sm text-ink-muted">A carregar as partidas guardadas…</p>
      ) : games.length === 0 ? (
        <div className="mt-4">
          <EmptyState
            icon={Swords}
            title="Ainda não há partidas para analisar"
            description="Joga uma partida no tabuleiro e guarda-a. Depois podes revê-la aqui movimento a movimento."
            compact
          >
            <Link to="/jogar" className="btn-primary">
              <PlayCircle className="h-4 w-4" aria-hidden="true" />
              Abrir o tabuleiro
            </Link>
          </EmptyState>
        </div>
      ) : (
        <>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="min-w-0 flex-1">
              <label htmlFor="review-game" className="mb-1.5 block text-xs font-medium text-ink-muted">
                Partida
              </label>
              <select
                id="review-game"
                className="input"
                value={selectedGame?.id ?? ''}
                disabled={running}
                onChange={(event) => {
                  setSelectedId(event.target.value);
                  setMoveIndex(null);
                  setError(null);
                }}
              >
                {games.map((game) => (
                  <option key={game.id} value={game.id}>
                    {resultLabel(game.result, game.finished)} · {formatDateTime(game.updatedAt)} ·{' '}
                    {pluralize(game.moves.length, 'jogada', 'jogadas')}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              className="btn-primary shrink-0 text-xs"
              onClick={() => void handleAnalyze()}
              disabled={running || !selectedGame || selectedGame.moves.length === 0}
            >
              <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
              {running ? 'A analisar…' : review ? 'Analisar outra vez' : 'Analisar partida'}
            </button>
          </div>

          {selectedGame && selectedGame.moves.length === 0 && (
            <p className="mt-3 text-xs text-ink-muted">Esta partida não tem movimentos para analisar.</p>
          )}

          {running && progress && (
            <p role="status" className="mt-3 text-xs text-info">
              A analisar posição {progress.done} de {progress.total} com o Stockfish (profundidade {REVIEW_DEPTH})…
            </p>
          )}

          {error && (
            <p role="alert" className="mt-3 rounded-lg border border-danger/30 bg-danger-soft px-3 py-2 text-xs text-danger">
              {error}
            </p>
          )}

          {review && !running && (
            <div className="mt-5 space-y-5">
              <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-line bg-surface-2 p-3">
                  <dt className="text-xs text-ink-muted">Precisão da partida</dt>
                  <dd className="mt-1 text-xl font-semibold tracking-tight text-ink">
                    {formatAccuracy(review.overallAccuracy)}
                  </dd>
                </div>
                <div className="rounded-xl border border-line bg-surface-2 p-3">
                  <dt className="text-xs text-ink-muted">Brancas</dt>
                  <dd className="mt-1 text-xl font-semibold tracking-tight text-ink">
                    {formatAccuracy(review.whiteAccuracy)}
                  </dd>
                </div>
                <div className="rounded-xl border border-line bg-surface-2 p-3">
                  <dt className="text-xs text-ink-muted">Pretas</dt>
                  <dd className="mt-1 text-xl font-semibold tracking-tight text-ink">
                    {formatAccuracy(review.blackAccuracy)}
                  </dd>
                </div>
                <div className="rounded-xl border border-line bg-surface-2 p-3">
                  <dt className="text-xs text-ink-muted">Profundidade</dt>
                  <dd className="mt-1 text-xl font-semibold tracking-tight text-ink">{review.depth}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-2" aria-label="Classificação dos movimentos">
                {(Object.keys(QUALITY_LABELS) as MoveQuality[]).map((quality) => (
                  <PhaseBadge key={quality} phase={QUALITY_LABELS[quality]} tone={QUALITY_TONE[quality]}>
                    {QUALITY_LABELS[quality]}: {review.counts[quality]}
                  </PhaseBadge>
                ))}
              </div>

              <div className="grid gap-4 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <ol className="max-h-[420px] space-y-1 overflow-y-auto pr-1" aria-label="Movimentos analisados">
                    {review.moves.map((move) => {
                      const active = moveIndex === move.index;
                      return (
                        <li key={move.index}>
                          <button
                            type="button"
                            onClick={() => setMoveIndex(move.index)}
                            aria-pressed={active}
                            className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors focus-visible:ring-2 focus-visible:ring-info/70 focus-visible:outline-none ${
                              active ? 'bg-surface-3 text-ink' : 'text-ink-muted hover:bg-surface-2 hover:text-ink'
                            }`}
                          >
                            <span className="min-w-0 truncate font-mono">
                              <span className="text-ink-faint">
                                {move.moveNumber}
                                {move.side === 'w' ? '.' : '…'}
                              </span>{' '}
                              {move.san}
                            </span>
                            <span
                              className={`shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-medium ${QUALITY_STYLE[move.quality]}`}
                            >
                              {QUALITY_LABELS[move.quality]}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="lg:col-span-7">
                  {selectedMove ? (
                    <article className="rounded-xl border border-line bg-surface-2 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-mono text-sm font-semibold text-ink">
                          {selectedMove.moveNumber}
                          {selectedMove.side === 'w' ? '.' : '…'} {selectedMove.san}
                        </h3>
                        <span
                          className={`rounded-md border px-2 py-0.5 text-xs font-medium ${QUALITY_STYLE[selectedMove.quality]}`}
                        >
                          {QUALITY_LABELS[selectedMove.quality]} · perda {selectedMove.lossCp} cp · precisão{' '}
                          {selectedMove.accuracy}%
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-ink-faint">
                        Avaliação das brancas: antes {formatEval(selectedMove.evalBeforeWhite)}, depois{' '}
                        {formatEval(selectedMove.evalAfterWhite)}
                      </p>
                      <div className="mt-3 space-y-1.5 text-sm text-ink-muted">
                        <p>{selectedMove.immediate}</p>
                        <p>{selectedMove.strategic}</p>
                        <p>{selectedMove.consequence}</p>
                        {selectedMove.alternative && <p className="text-ink">{selectedMove.alternative}</p>}
                      </div>
                    </article>
                  ) : (
                    <p className="rounded-xl border border-line bg-surface-2 p-4 text-sm text-ink-muted">
                      Escolhe um movimento da lista para ver a explicação do treinador.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link to="/progresso" className="btn-secondary text-xs">
                  Ver progresso
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
