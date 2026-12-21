import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { GameMode, PlayerColor, SavedGame, SavedMove } from '../types/chess';
import {
  buildChessAt,
  findKingSquare,
  getGameStatus,
  legalMovesFrom,
  legalTargetSquares,
  type GameStatus,
} from '../chess/rules/chessGame';
import {
  createEmptyGameState,
  localGameReducer,
  toSavedGame,
  type LocalGameAction,
  type LocalGameState,
  type PendingPromotion,
} from '../chess/rules/localGame';
import { createId } from '../utils/id';
import { getGame, saveGame } from '../storage/gamesRepository';
import { clearSession, loadSession, saveSession } from '../storage/sessionRepository';

export type NewGameOptions = { fen?: string; mode?: GameMode; playerColor?: PlayerColor };

export type UseLocalGameResult = {
  state: LocalGameState;
  loaded: boolean;
  /** FEN da posição que está a ser mostrada. */
  fen: string;
  /** FEN da posição atual (última jogada), mesmo em modo revisão. */
  finalFen: string;
  /** Estado da posição final da partida. */
  finalStatus: GameStatus;
  /** Estado da posição mostrada (pode ser uma posição anterior em modo revisão). */
  viewStatus: GameStatus;
  isReviewing: boolean;
  legalTargets: string[];
  lastMove: { from: string; to: string } | null;
  checkSquare: string | null;
  savedInHistory: boolean;
  newGame: (options?: NewGameOptions) => void;
  selectSquare: (square: string) => void;
  /** Tenta jogar por arrastar e largar. Devolve true se o movimento foi aplicado. */
  move: (from: string, to: string, promotion?: string) => boolean;
  choosePromotion: (piece: string) => void;
  cancelPromotion: () => void;
  /** Desfaz a última jogada. Com `toColor`, desfaz até ser a vez dessa cor. */
  undo: (toColor?: PlayerColor) => void;
  navigate: (index: number) => void;
  importPgnGame: (startFen: string, moves: SavedMove[]) => void;
  save: () => Promise<void>;
};

/**
 * Estado e ações do tabuleiro.
 * A sessão em curso é guardada automaticamente; quando a partida termina,
 * é também guardada no histórico local.
 */
export function useLocalGame(): UseLocalGameResult {
  const [state, setState] = useState<LocalGameState>(() => createEmptyGameState(undefined, Date.now(), createId()));
  const [loaded, setLoaded] = useState(false);
  const [savedInHistory, setSavedInHistory] = useState(false);
  const stateRef = useRef(state);
  stateRef.current = state;

  const dispatch = useCallback((action: LocalGameAction) => {
    setState((previous) => localGameReducer(previous, action));
  }, []);

  // 1. Restaura a sessão em curso (se existir).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const session = await loadSession();
        if (cancelled) return;
        if (session) {
          setState((previous) => localGameReducer(previous, { type: 'load-game', game: session }));
          const stored = await getGame(session.id);
          if (!cancelled) setSavedInHistory(stored !== null);
        }
      } catch {
        // Sem sessão guardada: começa uma partida nova.
      } finally {
        if (!cancelled) setLoaded(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const viewChess = useMemo(
    () => buildChessAt(state.startFen, state.moves, state.viewIndex),
    [state.startFen, state.moves, state.viewIndex],
  );
  const finalChess = useMemo(() => buildChessAt(state.startFen, state.moves), [state.startFen, state.moves]);
  const finalStatus = useMemo(() => getGameStatus(finalChess), [finalChess]);
  const viewStatus = useMemo(() => getGameStatus(viewChess), [viewChess]);

  const isReviewing = state.viewIndex < state.moves.length;
  const fen = viewChess.fen();
  const finalFen = finalChess.fen();
  const checkSquare: string | null = viewStatus.inCheck ? findKingSquare(viewChess) : null;

  const lastMove = useMemo(() => {
    if (state.viewIndex === 0) return null;
    const move = state.moves[state.viewIndex - 1];
    return move ? { from: move.from, to: move.to } : null;
  }, [state.moves, state.viewIndex]);

  const legalTargets = useMemo(() => {
    if (isReviewing || !state.selectedSquare) return [];
    const chess = buildChessAt(state.startFen, state.moves);
    return legalTargetSquares(chess, state.selectedSquare);
  }, [isReviewing, state.selectedSquare, state.startFen, state.moves]);

  // 2. Guarda automaticamente a sessão em curso (sem guardar ao navegar no histórico).
  useEffect(() => {
    if (!loaded) return;
    const snapshot = toSavedGame(stateRef.current, Date.now());
    void saveSession(snapshot).catch(() => {
      // Armazenamento indisponível: a partida continua em memória.
    });
  }, [loaded, state.gameId, state.startFen, state.moves, state.mode, state.playerColor]);

  // 3. Quando a partida termina, guarda-a no histórico local.
  useEffect(() => {
    if (!loaded || !finalStatus.over || state.moves.length === 0) return;
    const snapshot = toSavedGame(stateRef.current, Date.now());
    void saveGame(snapshot)
      .then(() => setSavedInHistory(true))
      .catch(() => {
        // Falha de armazenamento: o utilizador pode tentar "Guardar" novamente.
      });
  }, [loaded, finalStatus.over, state.gameId, state.moves, state.mode, state.playerColor]);

  const newGame = useCallback(
    (options?: NewGameOptions) => {
      setSavedInHistory(false);
      void clearSession().catch(() => {});
      dispatch({
        type: 'new-game',
        now: Date.now(),
        fen: options?.fen,
        id: createId(),
        mode: options?.mode,
        playerColor: options?.playerColor,
      });
    },
    [dispatch],
  );

  const selectSquare = useCallback(
    (square: string) => {
      dispatch({ type: 'square-click', square });
    },
    [dispatch],
  );

  const move = useCallback((from: string, to: string, promotion?: string): boolean => {
    const current = stateRef.current;
    if (current.viewIndex < current.moves.length || current.pendingPromotion) return false;
    const chess = buildChessAt(current.startFen, current.moves);
    const targets = legalMovesFrom(chess, from).filter((m) => m.to === to);
    if (targets.length === 0) return false;
    if (promotion) {
      if (!targets.some((m) => m.promotion === promotion)) return false;
      setState((previous) => localGameReducer(previous, { type: 'move', from, to, promotion }));
      return true;
    }
    setState((previous) => localGameReducer(previous, { type: 'move', from, to }));
    // Se for promoção, o movimento só fica aplicado depois de escolher a peça.
    return !targets.some((m) => m.promotion !== undefined);
  }, []);

  const choosePromotion = useCallback(
    (piece: string) => {
      dispatch({ type: 'choose-promotion', promotion: piece });
    },
    [dispatch],
  );

  const cancelPromotion = useCallback(() => {
    dispatch({ type: 'cancel-promotion' });
  }, [dispatch]);

  const undo = useCallback(
    (toColor?: PlayerColor) => {
      dispatch({ type: 'undo', toColor });
    },
    [dispatch],
  );

  const navigate = useCallback(
    (index: number) => {
      dispatch({ type: 'navigate', index });
    },
    [dispatch],
  );

  const importPgnGame = useCallback(
    (startFen: string, moves: SavedMove[]) => {
      setSavedInHistory(false);
      dispatch({ type: 'import-pgn', now: Date.now(), id: createId(), startFen, moves });
    },
    [dispatch],
  );

  const save = useCallback(async () => {
    const snapshot: SavedGame = toSavedGame(stateRef.current, Date.now());
    await saveGame(snapshot);
    setSavedInHistory(true);
  }, []);

  return {
    state,
    loaded,
    fen,
    finalFen,
    finalStatus,
    viewStatus,
    isReviewing,
    legalTargets,
    lastMove,
    checkSquare,
    savedInHistory,
    newGame,
    selectSquare,
    move,
    choosePromotion,
    cancelPromotion,
    undo,
    navigate,
    importPgnGame,
    save,
  };
}

export type { PendingPromotion };
