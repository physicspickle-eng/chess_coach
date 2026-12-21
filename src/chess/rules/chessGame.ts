import { Chess, validateFen, type Move, type Square } from 'chess.js';
import type {
  GameEndReason,
  GameResult,
  PlayerColor,
  SavedMove,
} from '../../types/chess';

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export type ChessMoveInput = { from: string; to: string; promotion?: string };

export type GameStatus = {
  over: boolean;
  inCheck: boolean;
  result: GameResult;
  endReason: GameEndReason | null;
  winner: PlayerColor | null;
  turn: PlayerColor;
  /** Título curto do estado (ex.: "Vez das brancas", "Xeque-mate"). */
  headline: string;
  /** Explicação curta do estado. */
  detail: string;
};

export function createChess(fen: string = START_FEN): Chess {
  return new Chess(fen);
}

export function isValidFen(fen: string): boolean {
  return validateFen(fen.trim()).ok;
}

/** Devolve uma mensagem de erro em português, ou null se o FEN for válido. */
export function fenError(fen: string): string | null {
  const trimmed = fen.trim();
  if (!trimmed) return 'Introduz um FEN.';
  const result = validateFen(trimmed);
  if (result.ok) return null;
  return `FEN inválido${result.error ? `: ${result.error}` : '.'}`;
}

/**
 * Reconstrói a posição depois de `count` movimentos do histórico.
 * Usa a posição inicial guardada (que pode ser uma posição personalizada).
 */
export function buildChessAt(startFen: string, moves: SavedMove[], count: number = moves.length): Chess {
  const chess = createChess(startFen);
  const limit = Math.max(0, Math.min(count, moves.length));
  for (let i = 0; i < limit; i += 1) {
    const move = moves[i];
    chess.move({ from: move.from, to: move.to, promotion: move.promotion });
  }
  return chess;
}

export function toSavedMove(move: Move): SavedMove {
  return {
    san: move.san,
    from: move.from,
    to: move.to,
    promotion: move.promotion,
    fenAfter: move.after,
    captured: move.captured,
  };
}

export function legalMovesFrom(chess: Chess, square: string): Move[] {
  try {
    return chess.moves({ square: square as Square, verbose: true });
  } catch {
    return [];
  }
}

/** Casas de destino legais para a peça que está em `from`. */
export function legalTargetSquares(chess: Chess, from: string): string[] {
  return [...new Set(legalMovesFrom(chess, from).map((move) => move.to))].sort();
}

/** True se o movimento from→to for uma promoção de peão. */
export function needsPromotion(chess: Chess, from: string, to: string): boolean {
  return legalMovesFrom(chess, from).some((move) => move.to === to && move.promotion !== undefined);
}

/** Tenta aplicar um movimento. Devolve null se o movimento for ilegal. */
export function tryMove(chess: Chess, input: ChessMoveInput): Move | null {
  try {
    return chess.move({ from: input.from, to: input.to, promotion: input.promotion });
  } catch {
    return null;
  }
}

export function opposite(color: PlayerColor): PlayerColor {
  return color === 'w' ? 'b' : 'w';
}

export function sideName(color: PlayerColor): string {
  return color === 'w' ? 'brancas' : 'pretas';
}

/** Casa do rei do lado que tem de jogar, ou null se não existir. */
export function findKingSquare(chess: Chess): string | null {
  const squares = chess.findPiece({ type: 'k', color: chess.turn() });
  return squares[0] ?? null;
}

/** Estado completo da posição: turno, xeque, fim de jogo e resultado oficial. */
export function getGameStatus(chess: Chess): GameStatus {
  const turn = chess.turn() as PlayerColor;

  if (chess.isCheckmate()) {
    const winner = opposite(turn);
    const result: GameResult = winner === 'w' ? '1-0' : '0-1';
    return {
      over: true,
      inCheck: true,
      result,
      endReason: 'checkmate',
      winner,
      turn,
      headline: 'Xeque-mate',
      detail: `As ${sideName(winner)} vencem a partida.`,
    };
  }

  if (chess.isStalemate()) {
    return drawStatus(turn, 'stalemate', 'Empate por afogamento', 'O lado a jogar não tem movimentos legais e não está em xeque.');
  }
  if (chess.isInsufficientMaterial()) {
    return drawStatus(turn, 'insufficient-material', 'Empate por material insuficiente', 'Não há peças suficientes para dar xeque-mate.');
  }
  if (chess.isThreefoldRepetition()) {
    return drawStatus(turn, 'threefold-repetition', 'Empate por tripla repetição', 'A mesma posição ocorreu três vezes.');
  }
  if (chess.isDrawByFiftyMoves()) {
    return drawStatus(turn, 'fifty-moves', 'Empate pela regra dos 50 movimentos', 'Cinquenta movimentos de cada lado sem captura nem movimento de peão.');
  }
  if (chess.isDraw()) {
    return drawStatus(turn, 'draw', 'Empate', 'A partida terminou em empate.');
  }

  if (chess.isCheck()) {
    return {
      over: false,
      inCheck: true,
      result: '*',
      endReason: null,
      winner: null,
      turn,
      headline: 'Xeque',
      detail: `As ${sideName(turn)} têm de responder ao xeque.`,
    };
  }

  return {
    over: false,
    inCheck: false,
    result: '*',
    endReason: null,
    winner: null,
    turn,
    headline: turn === 'w' ? 'Vez das brancas' : 'Vez das pretas',
    detail: 'Clica numa peça ou arrasta-a para uma casa legal.',
  };
}

function drawStatus(turn: PlayerColor, endReason: GameEndReason, headline: string, detail: string): GameStatus {
  return {
    over: true,
    inCheck: false,
    result: '1/2-1/2',
    endReason,
    winner: null,
    turn,
    headline,
    detail,
  };
}
