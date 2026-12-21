import type { Square } from 'chess.js';
import type { GameEndReason, GameMode, PlayerColor, SavedGame, SavedMove } from '../../types/chess';
import { ENGINE_PLAYER_NAME, HUMAN_PLAYER_NAME } from '../../types/chess';
import { pgnFromState } from '../pgn/pgn';
import { normalizeFen } from '../fen/fen';
import {
  START_FEN,
  buildChessAt,
  getGameStatus,
  legalMovesFrom,
  needsPromotion,
  toSavedMove,
  tryMove,
} from './chessGame';

export type PendingPromotion = { from: string; to: string; color: PlayerColor };

/** Estado serializável do tabuleiro (partida local ou contra o motor). */
export type LocalGameState = {
  gameId: string;
  createdAt: number;
  startFen: string;
  moves: SavedMove[];
  /** Número de movimentos visíveis no tabuleiro (0..moves.length). */
  viewIndex: number;
  selectedSquare: string | null;
  pendingPromotion: PendingPromotion | null;
  /** 'local' (dois jogadores) ou 'engine' (contra o Stockfish). */
  mode: GameMode;
  /** Cor do utilizador no modo 'engine'. Ignorada no modo local. */
  playerColor: PlayerColor;
};

export type GameSetup = { mode: GameMode; playerColor: PlayerColor };

export type LocalGameAction =
  | { type: 'new-game'; now: number; fen?: string; id: string; mode?: GameMode; playerColor?: PlayerColor }
  | { type: 'load-game'; game: SavedGame }
  | { type: 'square-click'; square: string }
  | { type: 'move'; from: string; to: string; promotion?: string }
  | { type: 'choose-promotion'; promotion: string }
  | { type: 'cancel-promotion' }
  | { type: 'undo'; toColor?: PlayerColor }
  | { type: 'navigate'; index: number }
  | { type: 'import-pgn'; now: number; id: string; startFen: string; moves: SavedMove[] };

const PROMOTION_PIECES = new Set(['q', 'r', 'b', 'n']);

export function createEmptyGameState(
  fen: string | undefined,
  now: number,
  id: string,
  setup: GameSetup = { mode: 'local', playerColor: 'w' },
): LocalGameState {
  return {
    gameId: id,
    createdAt: now,
    startFen: fen ? normalizeFen(fen) : START_FEN,
    moves: [],
    viewIndex: 0,
    selectedSquare: null,
    pendingPromotion: null,
    mode: setup.mode,
    playerColor: setup.playerColor,
  };
}

function applyMove(state: LocalGameState, input: { from: string; to: string; promotion?: string }): LocalGameState {
  const chess = buildChessAt(state.startFen, state.moves);
  const move = tryMove(chess, input);
  if (!move) {
    return { ...state, selectedSquare: null, pendingPromotion: null };
  }
  const moves = [...state.moves.slice(0, state.viewIndex), toSavedMove(move)];
  return { ...state, moves, viewIndex: moves.length, selectedSquare: null, pendingPromotion: null };
}

function blockedByReview(state: LocalGameState): boolean {
  return state.viewIndex < state.moves.length || state.pendingPromotion !== null;
}

/** Descobre o modo e a cor do utilizador de uma partida guardada. */
export function setupFromSavedGame(game: SavedGame): GameSetup {
  if (game.mode !== 'engine') return { mode: 'local', playerColor: 'w' };
  return { mode: 'engine', playerColor: game.blackName === ENGINE_PLAYER_NAME ? 'w' : 'b' };
}

/** True se é o Stockfish a jogar na posição indicada. */
export function isEngineTurn(state: LocalGameState, turn: PlayerColor): boolean {
  return state.mode === 'engine' && turn !== state.playerColor;
}

/** Redutor puro do tabuleiro. Todas as validações usam as regras do chess.js. */
export function localGameReducer(state: LocalGameState, action: LocalGameAction): LocalGameState {
  switch (action.type) {
    case 'new-game':
      return createEmptyGameState(action.fen, action.now, action.id, {
        mode: action.mode ?? state.mode,
        playerColor: action.playerColor ?? state.playerColor,
      });

    case 'load-game': {
      const setup = setupFromSavedGame(action.game);
      return {
        gameId: action.game.id,
        createdAt: action.game.createdAt,
        startFen: action.game.startFen,
        moves: action.game.moves,
        viewIndex: action.game.moves.length,
        selectedSquare: null,
        pendingPromotion: null,
        mode: setup.mode,
        playerColor: setup.playerColor,
      };
    }

    case 'import-pgn':
      return {
        gameId: action.id,
        createdAt: action.now,
        startFen: action.startFen,
        moves: action.moves,
        viewIndex: action.moves.length,
        selectedSquare: null,
        pendingPromotion: null,
        mode: 'local',
        playerColor: 'w',
      };

    case 'navigate': {
      const viewIndex = Math.max(0, Math.min(action.index, state.moves.length));
      return { ...state, viewIndex, selectedSquare: null, pendingPromotion: null };
    }

    case 'undo': {
      if (state.moves.length === 0 || state.viewIndex !== state.moves.length) return state;
      let moves = state.moves.slice(0, -1);
      // No modo contra o computador, desfaz até devolver a vez ao utilizador.
      if (action.toColor) {
        while (moves.length > 0 && buildChessAt(state.startFen, moves).turn() !== action.toColor) {
          moves = moves.slice(0, -1);
        }
      }
      return { ...state, moves, viewIndex: moves.length, selectedSquare: null, pendingPromotion: null };
    }

    case 'cancel-promotion':
      return { ...state, pendingPromotion: null, selectedSquare: null };

    case 'choose-promotion': {
      if (!state.pendingPromotion || !PROMOTION_PIECES.has(action.promotion)) return state;
      const { from, to } = state.pendingPromotion;
      return applyMove(state, { from, to, promotion: action.promotion });
    }

    case 'move': {
      if (blockedByReview(state)) return state;
      const chess = buildChessAt(state.startFen, state.moves);
      const matching = legalMovesFrom(chess, action.from).filter((m) => m.to === action.to);
      if (matching.length === 0) return { ...state, selectedSquare: null };
      if (action.promotion) {
        if (!matching.some((m) => m.promotion === action.promotion)) {
          return { ...state, selectedSquare: null };
        }
        return applyMove(state, { from: action.from, to: action.to, promotion: action.promotion });
      }
      if (needsPromotion(chess, action.from, action.to)) {
        return {
          ...state,
          selectedSquare: null,
          pendingPromotion: { from: action.from, to: action.to, color: matching[0].color },
        };
      }
      return applyMove(state, { from: action.from, to: action.to });
    }

    case 'square-click': {
      if (blockedByReview(state)) return state;

      const chess = buildChessAt(state.startFen, state.moves);
      const turn = chess.turn();

      if (state.selectedSquare === action.square) {
        return { ...state, selectedSquare: null };
      }

      if (state.selectedSquare) {
        const matching = legalMovesFrom(chess, state.selectedSquare).filter((m) => m.to === action.square);
        if (matching.length > 0) {
          if (needsPromotion(chess, state.selectedSquare, action.square)) {
            return {
              ...state,
              pendingPromotion: { from: state.selectedSquare, to: action.square, color: turn },
            };
          }
          return applyMove(state, { from: state.selectedSquare, to: action.square });
        }
      }

      const piece = chess.get(action.square as Square);
      if (piece && piece.color === turn) {
        return { ...state, selectedSquare: action.square };
      }
      return { ...state, selectedSquare: null };
    }

    default:
      return state;
  }
}

/** Nomes dos dois lados para o histórico e o PGN. */
export function playerNames(state: LocalGameState): { whiteName: string; blackName: string } {
  if (state.mode !== 'engine') return { whiteName: 'Brancas', blackName: 'Pretas' };
  return {
    whiteName: state.playerColor === 'w' ? HUMAN_PLAYER_NAME : ENGINE_PLAYER_NAME,
    blackName: state.playerColor === 'b' ? HUMAN_PLAYER_NAME : ENGINE_PLAYER_NAME,
  };
}

/** Converte o estado do tabuleiro numa partida pronta a guardar. */
export function toSavedGame(state: LocalGameState, now: number): SavedGame {
  const finalChess = buildChessAt(state.startFen, state.moves);
  const status = getGameStatus(finalChess);
  const names = playerNames(state);
  return {
    id: state.gameId,
    createdAt: state.createdAt,
    updatedAt: now,
    mode: state.mode,
    whiteName: names.whiteName,
    blackName: names.blackName,
    startFen: state.startFen,
    moves: state.moves,
    pgn: pgnFromState(state.startFen, state.moves, names.whiteName, names.blackName),
    result: status.over ? status.result : '*',
    endReason: status.endReason as GameEndReason | null,
    finished: status.over,
  };
}
