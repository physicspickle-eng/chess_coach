import { Chess } from 'chess.js';
import type { GameResult, SavedMove } from '../../types/chess';
import { START_FEN, buildChessAt, getGameStatus, toSavedMove } from '../rules/chessGame';
import { normalizeFen } from '../fen/fen';

export type PgnMeta = {
  whiteName: string;
  blackName: string;
  result: GameResult;
  date?: Date;
};

export type PgnImportResult =
  | {
      ok: true;
      startFen: string;
      moves: SavedMove[];
      headers: Record<string, string>;
      result: GameResult;
    }
  | { ok: false; error: string };

function pgnDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

/**
 * Gera o PGN de uma partida (jogadas + cabeçalhos).
 * Se a posição inicial não for a padrão, inclui os cabeçalhos SetUp e FEN.
 */
export function buildPgn(startFen: string, moves: SavedMove[], meta: PgnMeta): string {
  const chess = createChessWithHeaders(startFen, meta);
  for (const move of moves) {
    chess.move({ from: move.from, to: move.to, promotion: move.promotion });
  }
  return chess.pgn();
}

function createChessWithHeaders(startFen: string, meta: PgnMeta): Chess {
  const start = normalizeFen(startFen);
  // Carrega a posição inicial real (padrão ou personalizada) antes de aplicar os movimentos.
  const chess = new Chess(start);
  chess.setHeader('Event', 'Partida local');
  chess.setHeader('Site', 'AI Chess Coach');
  chess.setHeader('Date', pgnDate(meta.date ?? new Date()));
  chess.setHeader('White', meta.whiteName);
  chess.setHeader('Black', meta.blackName);
  chess.setHeader('Result', meta.result);
  if (start !== START_FEN) {
    chess.setHeader('SetUp', '1');
    chess.setHeader('FEN', start);
  }
  return chess;
}

/** Lê um PGN e devolve a posição inicial, os movimentos e o resultado. */
export function importPgn(pgnText: string): PgnImportResult {
  const text = pgnText.trim();
  if (!text) return { ok: false, error: 'Introduz um PGN.' };

  try {
    const chess = new Chess();
    chess.loadPgn(text);
    const history = chess.history({ verbose: true });
    const headers = chess.getHeaders();
    const startFen = history.length > 0 ? history[0].before : (headers.FEN ? normalizeFen(headers.FEN) : START_FEN);
    const status = getGameStatus(chess);
    const headerResult = headers.Result;
    const declaredResult: GameResult =
      headerResult === '1-0' || headerResult === '0-1' || headerResult === '1/2-1/2' ? headerResult : '*';

    return {
      ok: true,
      startFen,
      moves: history.map(toSavedMove),
      headers,
      result: status.over ? status.result : declaredResult,
    };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'PGN inválido.' };
  }
}

/** Reconstrói o PGN a partir do estado atual, com o resultado real da posição. */
export function pgnFromState(startFen: string, moves: SavedMove[], whiteName: string, blackName: string): string {
  const finalChess = buildChessAt(startFen, moves);
  const status = getGameStatus(finalChess);
  return buildPgn(startFen, moves, {
    whiteName,
    blackName,
    result: status.over ? status.result : '*',
  });
}
