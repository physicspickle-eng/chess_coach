/** Cor de um lado: 'w' = brancas, 'b' = pretas. */
export type PlayerColor = 'w' | 'b';

/** Resultado PGN. '*' significa partida em curso ou sem resultado. */
export type GameResult = '1-0' | '0-1' | '1/2-1/2' | '*';

/** Motivo pelo qual a partida terminou. */
export type GameEndReason =
  | 'checkmate'
  | 'stalemate'
  | 'threefold-repetition'
  | 'fifty-moves'
  | 'insufficient-material'
  | 'draw';

/**
 * Modos de partida.
 * 'local': dois jogadores no mesmo tabuleiro.
 * 'engine': um jogador contra o Stockfish (Fase 2).
 * 'coach' (Learn/Practice) chega numa fase seguinte.
 */
export type GameMode = 'local' | 'engine';

/** Nome guardado no histórico para o lado jogado pelo Stockfish. */
export const ENGINE_PLAYER_NAME = 'Stockfish';
/** Nome guardado no histórico para o lado jogado pelo utilizador. */
export const HUMAN_PLAYER_NAME = 'Jogador';

/** Movimento guardado: notação algébrica + dados suficientes para reconstruir a posição. */
export type SavedMove = {
  san: string;
  from: string;
  to: string;
  promotion?: string;
  /** FEN imediatamente depois deste movimento. */
  fenAfter: string;
  /** Peça capturada (código algébrico minúsculo), se existir. */
  captured?: string;
};

/** Partida guardada localmente (IndexedDB). */
export type SavedGame = {
  id: string;
  createdAt: number;
  updatedAt: number;
  mode: GameMode;
  whiteName: string;
  blackName: string;
  /** FEN da posição inicial (pode ser uma posição personalizada). */
  startFen: string;
  moves: SavedMove[];
  pgn: string;
  result: GameResult;
  endReason: GameEndReason | null;
  finished: boolean;
};
