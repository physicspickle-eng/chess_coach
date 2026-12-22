import { useEffect, useMemo, useRef, useState } from 'react';
import type { PlayerColor, SavedMove } from '../types/chess';
import type { EngineAnalysis } from '../engine/engine';
import { buildChessAt } from '../chess/rules/chessGame';
import { teachOpponentMove, teachUserMove, type TeachingMessage } from '../coach/teaching';
import { trackRepertoire } from '../coach/openingRecognition';
import { getOpeningTree } from '../repertoire/tree';
import type { CourseId } from '../repertoire/courses';
import type { CoachMemory } from '../storage/coachMemoryRepository';
import { useEngine } from './useEngine';

export type CoachState = {
  /** Número da jogada analisada (1 = primeira jogada do histórico), ou null se não há análise. */
  moveNumber: number | null;
  /** SAN da jogada analisada no painel principal. */
  san: string | null;
  /** SAN da última jogada feita no tabuleiro. */
  lastMoveSan: string | null;
  isUserMove: boolean;
  /** A posição atual está fora do repertório estudado (desvio do utilizador ou do adversário). */
  exploring: boolean;
  /** O adversário saiu da linha estudada. */
  opponentLeftLine: boolean;
  /** A linha teórica estudada terminou e o jogo entrou em meio-jogo normal. */
  openingComplete: boolean;
  /** Nome da linha estudada correspondente à posição atual. */
  openingLineName: string | null;
  /** Mensagem principal: jogada do utilizador (ou jogada do adversário em revisão). */
  message: TeachingMessage | null;
  /** Aviso curto da jogada do adversário (ameaça ou mudança de linha). */
  notice: TeachingMessage | null;
  loading: boolean;
  error: string | null;
};

const COACH_DEPTH = 10;

const createInitialState = (): CoachState => ({
  moveNumber: null,
  san: null,
  lastMoveSan: null,
  isUserMove: false,
  exploring: false,
  opponentLeftLine: false,
  openingComplete: false,
  openingLineName: null,
  message: null,
  notice: null,
  loading: false,
  error: null,
});

// Cache das análises do Stockfish por FEN, para não repetir a mesma análise
// quando o adversário responde e o treinador mantém o foco na jogada do utilizador.
const ANALYSIS_CACHE_LIMIT = 64;
const analysisCache = new Map<string, EngineAnalysis>();

async function analyzeCached(
  analyze: (fen: string, options: { depth: number }) => Promise<EngineAnalysis | null>,
  fen: string,
  depth: number,
): Promise<EngineAnalysis | null> {
  const key = `${fen}|${depth}`;
  const cached = analysisCache.get(key);
  if (cached) return cached;
  const result = await analyze(fen, { depth });
  if (result) {
    if (analysisCache.size >= ANALYSIS_CACHE_LIMIT) {
      const oldest = analysisCache.keys().next().value;
      if (oldest) analysisCache.delete(oldest);
    }
    analysisCache.set(key, result);
  }
  return result;
}

type MoveContext = {
  move: SavedMove;
  mover: PlayerColor;
  fenBefore: string;
  fenAfter: string;
};

function contextAt(startFen: string, moves: SavedMove[], moveNumber: number): MoveContext | null {
  const move = moves[moveNumber - 1];
  if (!move) return null;
  try {
    const before = buildChessAt(startFen, moves, moveNumber - 1);
    const after = buildChessAt(startFen, moves, moveNumber);
    return { move, mover: before.turn() as PlayerColor, fenBefore: before.fen(), fenAfter: after.fen() };
  } catch {
    return null;
  }
}

function playedHistory(moves: SavedMove[], count: number) {
  return moves.slice(0, count).map((item) => ({
    san: item.san,
    from: item.from,
    to: item.to,
    promotion: item.promotion,
  }));
}

/**
 * Ensina a partir do tabuleiro.
 * - Depois de uma jogada do utilizador: explica essa jogada (UserMovePlayed / OpeningDeviationDetected).
 * - Depois da resposta do adversário: mantém a explicação da última jogada do utilizador e, se o
 *   adversário criar ameaça ou mudar a linha, acrescenta apenas um aviso curto (OpponentMovePlayed / TacticalThreatDetected).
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

  const primaryCacheRef = useRef<{ key: string; message: TeachingMessage } | null>(null);
  const [state, setState] = useState<CoachState>(createInitialState);

  const currentMove = viewIndex > 0 ? moves[viewIndex - 1] : undefined;

  useEffect(() => {
    if (!currentMove) {
      setState(createInitialState());
      return;
    }
    let cancelled = false;
    const tree = getOpeningTree(courseId);
    const side = userSide ?? tree.side;
    const current = contextAt(startFen, moves, viewIndex);
    if (!current) {
      setState({
        ...createInitialState(),
        lastMoveSan: currentMove.san,
        error: 'Não foi possível reconstruir esta posição.',
      });
      return;
    }

    const currentIsUser = current.mover === side;
    const isLivePosition = viewIndex === moves.length;
    const recognitionCurrent = trackRepertoire({
      courseId,
      startFen,
      moves: playedHistory(moves, viewIndex),
    });

    // Enquanto a posição mostrada é a última e a jogada atual é do adversário,
    // o painel principal continua a explicar a última jogada do utilizador.
    let primaryNumber: number | null = null;
    if (currentIsUser) {
      primaryNumber = viewIndex;
    } else if (isLivePosition) {
      for (let index = viewIndex - 1; index >= 1; index -= 1) {
        const candidate = contextAt(startFen, moves, index);
        if (candidate?.mover === side) {
          primaryNumber = index;
          break;
        }
      }
    }

    const primaryMove = primaryNumber ? moves[primaryNumber - 1] : null;
    const primaryKey = primaryNumber && primaryMove ? `${courseId}:${primaryNumber}:${primaryMove.san}` : null;
    const cachedPrimary =
      primaryKey && primaryCacheRef.current?.key === primaryKey ? primaryCacheRef.current.message : null;

    setState((previous) => ({
      moveNumber: primaryNumber ?? viewIndex,
      san: primaryMove?.san ?? current.move.san,
      lastMoveSan: current.move.san,
      isUserMove: primaryNumber !== null || currentIsUser,
      exploring: recognitionCurrent.isExploring,
      opponentLeftLine: recognitionCurrent.opponentLeftLine,
      openingComplete: recognitionCurrent.openingComplete,
      openingLineName: recognitionCurrent.openingLineName,
      message: cachedPrimary ?? (primaryKey && previous.message && previous.moveNumber === primaryNumber ? previous.message : null),
      notice: null,
      loading: true,
      error: null,
    }));

    (async () => {
      try {
        let notice: TeachingMessage | null = null;
        if (!currentIsUser) {
          notice = teachOpponentMove({
            fenBefore: current.fenBefore,
            san: current.move.san,
            from: current.move.from,
            to: current.move.to,
            promotion: current.move.promotion,
            mover: current.mover,
            courseId,
            recognition: recognitionCurrent,
          });
        }
        if (cancelled) return;

        let message: TeachingMessage | null = null;
        if (primaryNumber && primaryMove) {
          const primary = contextAt(startFen, moves, primaryNumber);
          if (primary) {
            const recognitionPrimary = trackRepertoire({
              courseId,
              startFen,
              moves: playedHistory(moves, primaryNumber),
            });
            const before = await analyzeCached(analyze, primary.fenBefore, COACH_DEPTH);
            if (cancelled) return;
            const after = before ? await analyzeCached(analyze, primary.fenAfter, COACH_DEPTH) : null;
            if (cancelled) return;
            message = teachUserMove({
              fenBefore: primary.fenBefore,
              san: primary.move.san,
              from: primary.move.from,
              to: primary.move.to,
              promotion: primary.move.promotion,
              mover: primary.mover,
              courseId,
              before,
              after,
              recognition: recognitionPrimary,
              memory: memoryRef.current,
            });
            if (message && primaryKey) {
              primaryCacheRef.current = { key: primaryKey, message };
            }
          }
        }

        if (cancelled) return;
        setState({
          moveNumber: primaryNumber ?? viewIndex,
          san: primaryMove?.san ?? current.move.san,
          lastMoveSan: current.move.san,
          isUserMove: primaryNumber !== null || currentIsUser,
          exploring: recognitionCurrent.isExploring,
          opponentLeftLine: recognitionCurrent.opponentLeftLine,
          openingComplete: recognitionCurrent.openingComplete,
          openingLineName: recognitionCurrent.openingLineName,
          message,
          notice,
          loading: false,
          error: currentIsUser && !message ? 'Não foi possível analisar esta jogada.' : null,
        });
      } catch (err) {
        if (cancelled) return;
        setState({
          moveNumber: primaryNumber ?? viewIndex,
          san: primaryMove?.san ?? current.move.san,
          lastMoveSan: current.move.san,
          isUserMove: primaryNumber !== null || currentIsUser,
          exploring: recognitionCurrent.isExploring,
          opponentLeftLine: recognitionCurrent.opponentLeftLine,
          openingComplete: recognitionCurrent.openingComplete,
          openingLineName: recognitionCurrent.openingLineName,
          message: null,
          notice: null,
          loading: false,
          error: err instanceof Error ? err.message : 'Não foi possível explicar a jogada.',
        });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [startFen, moves, viewIndex, currentMove, courseId, userSide, analyze]);

  return useMemo(() => state, [state]);
}
