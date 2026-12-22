import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import { Check, Eye, Lightbulb, RotateCcw, X } from 'lucide-react';
import { ChessBoardView } from '../chessboard/ChessBoardView';
import { PhaseBadge } from '../common/PhaseBadge';
import { legalTargetSquares } from '../../chess/rules/chessGame';
import type { TacticExercise } from '../../tactics/exercises';
import type { TacticProgressEntry } from '../../storage/tacticsRepository';
import { levelLabel } from '../../utils/labels';

type TacticPlayerProps = {
  exercise: TacticExercise;
  entry: TacticProgressEntry | undefined;
  onRecord: (correct: boolean) => Promise<void>;
};

/** Resolve um exercício tático no tabuleiro, com pistas progressivas e explicação. */
export function TacticPlayer({ exercise, entry, onRecord }: TacticPlayerProps) {
  const [fen, setFen] = useState(exercise.fen);
  const [selected, setSelected] = useState<string | null>(null);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [solved, setSolved] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [wrong, setWrong] = useState(0);
  const [hintIndex, setHintIndex] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [waitingReply, setWaitingReply] = useState(false);
  const recordedRef = useRef(false);
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const solution = exercise.solution ?? [exercise.expected];

  const finished = solved || revealed;
  const busy = finished || waitingReply;
  const sideLabel = exercise.side === 'w' ? 'brancas' : 'pretas';
  const totalUserMoves = Math.ceil(solution.length / 2);
  const currentUserMove = Math.min(totalUserMoves, Math.floor(stepIndex / 2) + 1);

  useEffect(
    () => () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    },
    [],
  );

  const legalTargets = useMemo(() => {
    if (busy || !selected) return [];
    try {
      return legalTargetSquares(new Chess(fen), selected);
    } catch {
      return [];
    }
  }, [fen, selected, busy]);

  const record = useCallback(
    async (correct: boolean) => {
      if (recordedRef.current) return;
      recordedRef.current = true;
      setSaving(true);
      setSaveError(null);
      try {
        await onRecord(correct);
      } catch {
        setSaveError('Não foi possível guardar o resultado neste dispositivo.');
      } finally {
        setSaving(false);
      }
    },
    [onRecord],
  );

  const applyMove = useCallback(
    (from: string, to: string, promotion?: string): boolean => {
      if (busy) return false;
      const chess = new Chess(fen);
      try {
        const move = chess.move({ from, to, promotion: promotion ?? 'q' });
        if (move.san !== solution[stepIndex]) {
          setSelected(null);
          setWrong((count) => count + 1);
          return true;
        }
        setSelected(null);
        const nextFen = move.after;
        setFen(nextFen);
        setLastMove({ from: move.from, to: move.to });
        const nextIndex = stepIndex + 1;
        if (nextIndex >= solution.length) {
          setSolved(true);
          setWrong(0);
          void record(true);
        } else {
          // Resposta forçada do adversário: aplica automaticamente e mantém o tabuleiro bloqueado.
          const replySan = solution[nextIndex];
          setWaitingReply(true);
          replyTimerRef.current = setTimeout(() => {
            const replyChess = new Chess(nextFen);
            try {
              const replyMove = replyChess.move(replySan);
              setFen(replyMove.after);
              setLastMove({ from: replyMove.from, to: replyMove.to });
            } catch {
              // A solução é validada nos testes; não deve falhar.
            }
            setStepIndex(nextIndex + 1);
            setWaitingReply(false);
            replyTimerRef.current = null;
          }, 450);
        }
        return true;
      } catch {
        return false;
      }
    },
    [busy, fen, record, solution, stepIndex],
  );

  const handleSquareClick = useCallback(
    (square: string) => {
      if (busy) return;
      let chess: Chess;
      try {
        chess = new Chess(fen);
      } catch {
        return;
      }
      if (selected === square) {
        setSelected(null);
        return;
      }
      if (selected && legalTargets.includes(square)) {
        applyMove(selected, square);
        return;
      }
      const piece = chess.get(square as Parameters<Chess['get']>[0]);
      if (piece && piece.color === chess.turn()) setSelected(square);
      else setSelected(null);
    },
    [applyMove, fen, busy, legalTargets, selected],
  );

  const handleMove = useCallback(
    (from: string, to: string): boolean => {
      return applyMove(from, to);
    },
    [applyMove],
  );

  const reset = () => {
    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    recordedRef.current = false;
    setFen(exercise.fen);
    setSelected(null);
    setLastMove(null);
    setSolved(false);
    setRevealed(false);
    setWrong(0);
    setHintIndex(0);
    setStepIndex(0);
    setWaitingReply(false);
    setSaveError(null);
  };

  const showSolution = () => {
    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    setWaitingReply(false);
    setRevealed(true);
    setSelected(null);
    void record(false);
  };

  return (
    <section className="card card-pad" aria-labelledby="tactic-player-title">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="eyebrow">{exercise.category}</p>
          <h2 id="tactic-player-title" className="mt-1 text-base font-semibold tracking-tight text-ink">
            {exercise.title}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">{exercise.objective}</p>
          <p className="mt-1 text-xs text-ink-faint">
            Jogas com as {sideLabel} · nível {levelLabel(exercise.difficulty)}
            {totalUserMoves > 1 ? ` · ${totalUserMoves} jogadas tuas` : ''}
          </p>
          {exercise.source && (
            <p className="mt-1 text-xs text-ink-faint">
              Fonte:{' '}
              <a
                href={exercise.source.url}
                target="_blank"
                rel="noreferrer"
                className="text-info underline-offset-2 hover:underline"
              >
                {exercise.source.name}
              </a>
              {exercise.source.rating ? ` · rating ${exercise.source.rating}` : ''}
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {entry?.solved && (
            <PhaseBadge phase="Resolvido" tone="positive">
              <Check className="h-3 w-3" aria-hidden="true" />
              Resolvido
            </PhaseBadge>
          )}
          {entry && entry.correct < entry.attempts && (
            <PhaseBadge phase="Falhado antes" tone="warn">
              Falhado antes
            </PhaseBadge>
          )}
        </div>
      </div>

      <div className="mt-4 mx-auto w-full max-w-[min(100%,520px)]">
        <ChessBoardView
          fen={fen}
          orientation={exercise.side}
          interactive={!busy}
          selectedSquare={selected}
          legalTargets={legalTargets}
          lastMove={lastMove}
          checkSquare={null}
          showLegalMoves
          highlightLastMove
          showCoordinates
          showAnimations
          onSquareClick={handleSquareClick}
          onMove={handleMove}
        />
      </div>

      <div className="mt-4 space-y-2">
        {waitingReply && (
          <p role="status" className="rounded-lg border border-line bg-surface-2 px-3 py-2 text-xs text-ink-muted">
            O adversário está a responder…
          </p>
        )}
        {!finished && !waitingReply && totalUserMoves > 1 && (
          <p className="text-xs text-ink-faint">
            Jogada {currentUserMove} de {totalUserMoves} desta combinação.
          </p>
        )}
        {solved && (
          <p role="status" className="rounded-lg border border-positive/25 bg-positive-soft px-3 py-2 text-sm text-positive">
            <span className="font-semibold">Certo: {solution.join(' ')}.</span> {exercise.explanation}
          </p>
        )}
        {revealed && !solved && (
          <p role="status" className="rounded-lg border border-warn/25 bg-warn-soft px-3 py-2 text-sm text-warn">
            <span className="font-semibold">Solução: {solution.join(' ')}.</span> {exercise.explanation}
          </p>
        )}
        {!busy && wrong > 0 && (
          <p role="alert" className="rounded-lg border border-danger/30 bg-danger-soft px-3 py-2 text-xs text-danger">
            Essa jogada não é a solução. Tenta outra vez.
          </p>
        )}
        {saveError && (
          <p role="alert" className="rounded-lg border border-danger/30 bg-danger-soft px-3 py-2 text-xs text-danger">
            {saveError}
          </p>
        )}

        {!finished && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="btn-secondary text-xs"
              onClick={() => setHintIndex((index) => Math.min(index + 1, exercise.hints.length))}
              disabled={hintIndex >= exercise.hints.length}
            >
              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
              {hintIndex >= exercise.hints.length ? 'Sem mais pistas' : `Ver pista (${hintIndex + 1}/${exercise.hints.length})`}
            </button>
            <button type="button" className="btn-ghost text-xs" onClick={showSolution} disabled={waitingReply}>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Ver solução
            </button>
            {saving && <span className="text-xs text-ink-faint">A guardar…</span>}
          </div>
        )}

        {hintIndex > 0 && (
          <ul className="space-y-1.5 text-xs text-ink-muted" aria-label="Pistas">
            {exercise.hints.slice(0, hintIndex).map((hint, index) => (
              <li key={hint} className="flex items-start gap-2">
                <span className="mt-0.5 font-semibold text-info">{index + 1}.</span>
                <span>{hint}</span>
              </li>
            ))}
          </ul>
        )}

        {finished && (
          <div className="flex items-center justify-between gap-2">
            <button type="button" className="btn-ghost text-xs" onClick={reset}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Repetir exercício
            </button>
            {solved ? (
              <span className="flex items-center gap-1 text-xs text-positive">
                <Check className="h-3.5 w-3.5" aria-hidden="true" /> Guardado no progresso
              </span>
            ) : (
              <span className="flex items-center gap-1 text-xs text-ink-faint">
                <X className="h-3.5 w-3.5" aria-hidden="true" /> Volta a aparecer na revisão
              </span>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
