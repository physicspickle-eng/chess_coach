import { useEffect, useMemo, useState } from 'react';
import type { SavedMove } from '../types/chess';
import type { PlayerLevel } from '../types/settings';
import { buildChessAt } from '../chess/rules/chessGame';
import { explainMove, type MoveExplanation } from '../coach/coach';
import { useEngine } from './useEngine';

export type CoachState = {
  /** Jogada explicada (1 = primeira jogada do histórico), ou null se estiver no início. */
  moveNumber: number | null;
  san: string | null;
  explanation: MoveExplanation | null;
  loading: boolean;
  error: string | null;
};

const COACH_DEPTH = 10;

/**
 * Explica a jogada que termina na posição mostrada (`viewIndex`).
 * Usa duas análises reais do Stockfish: a posição antes e depois da jogada.
 */
export function useCoach(params: {
  startFen: string;
  moves: SavedMove[];
  viewIndex: number;
  level: PlayerLevel;
}): CoachState {
  const { startFen, moves, viewIndex, level } = params;
  const { analyze } = useEngine();
  const [state, setState] = useState<CoachState>({
    moveNumber: null,
    san: null,
    explanation: null,
    loading: false,
    error: null,
  });

  const move = viewIndex > 0 ? moves[viewIndex - 1] : undefined;

  useEffect(() => {
    if (!move) {
      setState({ moveNumber: null, san: null, explanation: null, loading: false, error: null });
      return;
    }
    let cancelled = false;
    setState({ moveNumber: viewIndex, san: move.san, explanation: null, loading: true, error: null });
    (async () => {
      try {
        const beforeChess = buildChessAt(startFen, moves, viewIndex - 1);
        const mover = beforeChess.turn();
        const fenBefore = beforeChess.fen();
        const afterChess = buildChessAt(startFen, moves, viewIndex);
        const fenAfter = afterChess.fen();

        const before = await analyze(fenBefore, { depth: COACH_DEPTH });
        const after = before ? await analyze(fenAfter, { depth: COACH_DEPTH }) : null;
        if (cancelled) return;
        if (!before || !after) {
          setState({
            moveNumber: viewIndex,
            san: move.san,
            explanation: null,
            loading: false,
            error: 'O treinador precisa do motor Stockfish, que não está disponível neste ambiente.',
          });
          return;
        }
        const explanation = explainMove({
          fenBefore,
          san: move.san,
          from: move.from,
          to: move.to,
          promotion: move.promotion,
          mover,
          level,
          before,
          after,
        });
        setState({ moveNumber: viewIndex, san: move.san, explanation, loading: false, error: null });
      } catch (err) {
        if (cancelled) return;
        setState({
          moveNumber: viewIndex,
          san: move.san,
          explanation: null,
          loading: false,
          error: err instanceof Error ? err.message : 'Não foi possível explicar a jogada.',
        });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [startFen, moves, viewIndex, move, level, analyze]);

  return useMemo(() => state, [state]);
}
