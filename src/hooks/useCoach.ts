import { useEffect, useMemo, useRef, useState } from 'react';
import type { PlayerColor, SavedMove } from '../types/chess';
import { buildChessAt } from '../chess/rules/chessGame';
import { teachOpponentMove, teachUserMove, type TeachingMessage } from '../coach/teaching';
import { trackRepertoire } from '../coach/openingRecognition';
import { getOpeningTree } from '../repertoire/tree';
import type { CourseId } from '../repertoire/courses';
import type { CoachMemory } from '../storage/coachMemoryRepository';
import { useEngine } from './useEngine';

export type CoachState = {
  /** Jogada analisada (1 = primeira jogada do histórico), ou null se estiver no início. */
  moveNumber: number | null;
  san: string | null;
  mover: PlayerColor | null;
  isUserMove: boolean;
  /** A posição atual está fora do repertório estudado (desvio já registado). */
  exploring: boolean;
  message: TeachingMessage | null;
  loading: boolean;
  error: string | null;
};

const COACH_DEPTH = 10;

/**
 * Ensina a partir da jogada que termina na posição mostrada (`viewIndex`).
 * - Jogada do utilizador: explicação completa (UserMovePlayed / OpeningDeviationDetected).
 * - Jogada do adversário: comentário curto só quando cria ameaça ou muda a linha (OpponentMovePlayed / TacticalThreatDetected).
 * Usa o Stockfish real quando disponível; sem motor, marca a mensagem como orientação estratégica.
 */
export function useCoach(params: {
  startFen: string;
  moves: SavedMove[];
  viewIndex: number;
  courseId: CourseId;
  userSide?: PlayerColor;
  memory?: CoachMemory | null;
}): CoachState {
  const { startFen, moves, viewIndex, courseId, userSide, memory } = params;
  const { analyze } = useEngine();
  const memoryRef = useRef<CoachMemory | null>(memory ?? null);
  useEffect(() => {
    memoryRef.current = memory ?? null;
  }, [memory]);

  const [state, setState] = useState<CoachState>({
    moveNumber: null,
    san: null,
    mover: null,
    isUserMove: false,
    exploring: false,
    message: null,
    loading: false,
    error: null,
  });

  const move = viewIndex > 0 ? moves[viewIndex - 1] : undefined;

  useEffect(() => {
    if (!move) {
      setState({
        moveNumber: null,
        san: null,
        mover: null,
        isUserMove: false,
        exploring: false,
        message: null,
        loading: false,
        error: null,
      });
      return;
    }
    let cancelled = false;
    const tree = getOpeningTree(courseId);
    const side = userSide ?? tree.side;
    let beforeChess;
    try {
      beforeChess = buildChessAt(startFen, moves, viewIndex - 1);
    } catch (err) {
      setState({
        moveNumber: viewIndex,
        san: move.san,
        mover: null,
        isUserMove: false,
        exploring: false,
        message: null,
        loading: false,
        error: err instanceof Error ? err.message : 'Não foi possível reconstruir a posição.',
      });
      return;
    }
    const mover = beforeChess.turn() as PlayerColor;
    const isUserMove = mover === side;
    const fenBefore = beforeChess.fen();
    let fenAfter: string;
    try {
      const afterChess = buildChessAt(startFen, moves, viewIndex);
      fenAfter = afterChess.fen();
    } catch (err) {
      setState({
        moveNumber: viewIndex,
        san: move.san,
        mover,
        isUserMove,
        exploring: false,
        message: null,
        loading: false,
        error: err instanceof Error ? err.message : 'A jogada não é legal nesta posição.',
      });
      return;
    }

    setState({
      moveNumber: viewIndex,
      san: move.san,
      mover,
      isUserMove,
      exploring: false,
      message: null,
      loading: true,
      error: null,
    });

    const playedHistory = moves.slice(0, viewIndex).map((item) => ({
      san: item.san,
      from: item.from,
      to: item.to,
      promotion: item.promotion,
    }));
    const recognition = trackRepertoire({ courseId, startFen, moves: playedHistory });

    (async () => {
      try {
        if (!isUserMove) {
          const message = teachOpponentMove({
            fenBefore,
            san: move.san,
            from: move.from,
            to: move.to,
            promotion: move.promotion,
            mover,
            courseId,
            recognition,
          });
          if (cancelled) return;
          setState({
            moveNumber: viewIndex,
            san: move.san,
            mover,
            isUserMove,
            exploring: recognition.isExploring,
            message,
            loading: false,
            error: null,
          });
          return;
        }

        const before = await analyze(fenBefore, { depth: COACH_DEPTH });
        if (cancelled) return;
        const after = before ? await analyze(fenAfter, { depth: COACH_DEPTH }) : null;
        if (cancelled) return;
        const message = teachUserMove({
          fenBefore,
          san: move.san,
          from: move.from,
          to: move.to,
          promotion: move.promotion,
          mover,
          courseId,
          before,
          after,
          recognition,
          memory: memoryRef.current,
        });
        if (cancelled) return;
        setState({
          moveNumber: viewIndex,
          san: move.san,
          mover,
          isUserMove,
          exploring: recognition.isExploring,
          message,
          loading: false,
          error: message ? null : 'Não foi possível analisar esta jogada.',
        });
      } catch (err) {
        if (cancelled) return;
        setState({
          moveNumber: viewIndex,
          san: move.san,
          mover,
          isUserMove,
          exploring: false,
          message: null,
          loading: false,
          error: err instanceof Error ? err.message : 'Não foi possível explicar a jogada.',
        });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [startFen, moves, viewIndex, move, courseId, userSide, analyze]);

  return useMemo(() => state, [state]);
}
