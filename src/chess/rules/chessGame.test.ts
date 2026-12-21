import { describe, expect, it } from 'vitest';
import {
  START_FEN,
  buildChessAt,
  createChess,
  fenError,
  findKingSquare,
  getGameStatus,
  isValidFen,
  legalTargetSquares,
  needsPromotion,
  toSavedMove,
  tryMove,
} from './chessGame';
import { fenMoveNumber, fenTurn, parseFenPieces } from '../fen/fen';
import type { SavedMove } from '../../types/chess';

function playSan(chess: ReturnType<typeof createChess>, moves: string[]) {
  for (const san of moves) chess.move(san);
}

describe('regras de xadrez (chess.js)', () => {
  it('começa na posição inicial com 20 movimentos legais', () => {
    const chess = createChess();
    expect(chess.fen()).toBe(START_FEN);
    expect(chess.moves()).toHaveLength(20);
    expect(getGameStatus(chess).headline).toBe('Vez das brancas');
  });

  it('rejeita movimentos ilegais', () => {
    const chess = createChess();
    expect(tryMove(chess, { from: 'e2', to: 'e5' })).toBeNull();
    expect(tryMove(chess, { from: 'e7', to: 'e5' })).toBeNull();
    expect(tryMove(chess, { from: 'e4', to: 'e5' })).toBeNull();
    expect(chess.fen()).toBe(START_FEN);
    expect(legalTargetSquares(chess, 'e2')).toEqual(['e3', 'e4']);
    expect(legalTargetSquares(chess, 'b1')).toEqual(['a3', 'c3']);
  });

  it('aplica movimentos legais e atualiza o FEN', () => {
    const chess = createChess();
    const move = tryMove(chess, { from: 'e2', to: 'e4' });
    expect(move?.san).toBe('e4');
    expect(chess.turn()).toBe('b');
    expect(chess.fen()).not.toBe(START_FEN);
    expect(chess.get('e4')).toEqual({ type: 'p', color: 'w' });
  });

  it('permite o roque pequeno e o roque grande', () => {
    const white = createChess('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1');
    const short = tryMove(white, { from: 'e1', to: 'g1' });
    expect(short?.san).toBe('O-O');
    expect(white.get('g1')?.type).toBe('k');
    expect(white.get('f1')?.type).toBe('r');

    const long = createChess('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1');
    const castleLong = tryMove(long, { from: 'e1', to: 'c1' });
    expect(castleLong?.san).toBe('O-O-O');
    expect(long.get('c1')?.type).toBe('k');
    expect(long.get('d1')?.type).toBe('r');

    const black = createChess('r3k2r/8/8/8/8/8/8/R3K2R b KQkq - 0 1');
    const blackShort = tryMove(black, { from: 'e8', to: 'g8' });
    expect(blackShort?.san).toBe('O-O');
    expect(black.get('g8')?.type).toBe('k');
  });

  it('não permite rocar através de casas atacadas', () => {
    const chess = createChess('4k3/8/8/8/8/8/5r2/R3K2R w KQ - 0 1');
    // f1 é atacada pela torre de f2: o roque pequeno é ilegal.
    expect(tryMove(chess, { from: 'e1', to: 'g1' })).toBeNull();
    // O roque grande continua legal.
    expect(tryMove(chess, { from: 'e1', to: 'c1' })?.san).toBe('O-O-O');
  });

  it('permite a captura en passant', () => {
    const chess = createChess();
    playSan(chess, ['e4', 'a6', 'e5', 'd5']);
    const ep = tryMove(chess, { from: 'e5', to: 'd6' });
    expect(ep?.san).toBe('exd6');
    expect(ep?.isEnPassant()).toBe(true);
    expect(chess.get('d5')).toBeUndefined();
    expect(chess.get('d6')).toEqual({ type: 'p', color: 'w' });
  });

  it('exige e aplica a promoção de peão', () => {
    const fen = '8/P6k/8/8/8/8/8/7K w - - 0 1';
    const chess = createChess(fen);
    expect(needsPromotion(chess, 'a7', 'a8')).toBe(true);
    expect(needsPromotion(chess, 'h1', 'h2')).toBe(false);
    expect(tryMove(chess, { from: 'a7', to: 'a8' })).toBeNull();

    const queen = createChess(fen);
    expect(tryMove(queen, { from: 'a7', to: 'a8', promotion: 'q' })?.san).toBe('a8=Q');
    expect(queen.get('a8')).toEqual({ type: 'q', color: 'w' });

    const knight = createChess(fen);
    expect(tryMove(knight, { from: 'a7', to: 'a8', promotion: 'n' })?.san).toBe('a8=N');
    expect(knight.get('a8')).toEqual({ type: 'n', color: 'w' });
  });

  it('deteta xeque', () => {
    const chess = createChess();
    playSan(chess, ['e4', 'f6', 'Qh5+']);
    const status = getGameStatus(chess);
    expect(status.inCheck).toBe(true);
    expect(status.over).toBe(false);
    expect(status.headline).toBe('Xeque');
    expect(findKingSquare(chess)).toBe('e8');
  });

  it('deteta xeque-mate e calcula o resultado', () => {
    const chess = createChess();
    playSan(chess, ['e4', 'e5', 'Bc4', 'Nc6', 'Qh5', 'Nf6', 'Qxf7#']);
    const status = getGameStatus(chess);
    expect(status.over).toBe(true);
    expect(status.endReason).toBe('checkmate');
    expect(status.result).toBe('1-0');
    expect(status.winner).toBe('w');
    expect(status.headline).toBe('Xeque-mate');
  });

  it('deteta xeque-mate das pretas', () => {
    const chess = createChess();
    playSan(chess, ['f3', 'e5', 'g4', 'Qh4#']);
    const status = getGameStatus(chess);
    expect(status.over).toBe(true);
    expect(status.result).toBe('0-1');
    expect(status.winner).toBe('b');
  });

  it('deteta afogamento (empate por rei sem movimentos)', () => {
    const chess = createChess('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1');
    const status = getGameStatus(chess);
    expect(status.over).toBe(true);
    expect(status.endReason).toBe('stalemate');
    expect(status.result).toBe('1/2-1/2');
    expect(status.winner).toBeNull();
  });

  it('deteta empate por material insuficiente', () => {
    const chess = createChess('8/8/8/4k3/8/8/8/4K3 w - - 0 1');
    const status = getGameStatus(chess);
    expect(status.over).toBe(true);
    expect(status.endReason).toBe('insufficient-material');
    expect(status.result).toBe('1/2-1/2');
  });

  it('deteta empate pela regra dos 50 movimentos', () => {
    const chess = createChess('4k3/8/8/8/8/8/8/4K2R w - - 100 60');
    const status = getGameStatus(chess);
    expect(status.over).toBe(true);
    expect(status.endReason).toBe('fifty-moves');
    expect(status.result).toBe('1/2-1/2');
  });

  it('deteta empate por tripla repetição', () => {
    const chess = createChess();
    playSan(chess, ['Nf3', 'Nf6', 'Ng1', 'Ng8', 'Nf3', 'Nf6', 'Ng1', 'Ng8']);
    expect(chess.isThreefoldRepetition()).toBe(true);
    const status = getGameStatus(chess);
    expect(status.over).toBe(true);
    expect(status.endReason).toBe('threefold-repetition');
    expect(status.result).toBe('1/2-1/2');
  });
});

describe('FEN e reconstrução da partida', () => {
  it('valida FEN', () => {
    expect(isValidFen(START_FEN)).toBe(true);
    expect(isValidFen('não é um fen')).toBe(false);
    expect(fenError('')).toBe('Introduz um FEN.');
    expect(fenError(START_FEN)).toBeNull();
    expect(fenError('8/8/8/8/8/8/8/8 w - - 0 1')).toContain('FEN inválido');
  });

  it('lê campos e peças do FEN', () => {
    expect(fenTurn(START_FEN)).toBe('w');
    expect(fenTurn('8/8/8/8/8/8/8/8 b - - 0 1')).toBe('b');
    expect(fenMoveNumber('8/8/8/8/8/8/8/8 b - - 0 12')).toBe(12);
    const pieces = parseFenPieces(START_FEN);
    expect(pieces.a1).toBe('R');
    expect(pieces.e8).toBe('k');
    expect(pieces.e4).toBeUndefined();
    expect(Object.keys(pieces)).toHaveLength(32);
    expect(parseFenPieces('8/P6k/8/8/8/8/8/7K w - - 0 1').a7).toBe('P');
  });

  it('reconstrói a posição a partir do histórico', () => {
    const chess = createChess();
    const moves: SavedMove[] = [
      toSavedMove(chess.move({ from: 'e2', to: 'e4' })),
      toSavedMove(chess.move({ from: 'e7', to: 'e5' })),
      toSavedMove(chess.move({ from: 'g1', to: 'f3' })),
    ];
    expect(moves.map((m) => m.san)).toEqual(['e4', 'e5', 'Nf3']);

    const atStart = buildChessAt(START_FEN, moves, 0);
    expect(atStart.fen()).toBe(START_FEN);

    const atOne = buildChessAt(START_FEN, moves, 1);
    expect(atOne.fen()).toBe(moves[0].fenAfter);

    const atEnd = buildChessAt(START_FEN, moves);
    expect(atEnd.fen()).toBe(moves[2].fenAfter);
    expect(atEnd.history()).toEqual(['e4', 'e5', 'Nf3']);
  });
});
