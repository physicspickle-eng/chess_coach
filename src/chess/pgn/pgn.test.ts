import { describe, expect, it } from 'vitest';
import { buildPgn, importPgn, pgnFromState } from './pgn';
import { START_FEN, createChess, toSavedMove } from '../rules/chessGame';
import type { SavedMove } from '../../types/chess';

function movesFrom(sans: string[]): SavedMove[] {
  const chess = createChess();
  return sans.map((san) => toSavedMove(chess.move(san)));
}

describe('PGN', () => {
  it('exporta uma partida com cabeçalhos e movimentos', () => {
    const moves = movesFrom(['e4', 'e5', 'Nf3', 'Nc6']);
    const pgn = buildPgn(START_FEN, moves, { whiteName: 'Brancas', blackName: 'Pretas', result: '*' });
    expect(pgn).toContain('[White "Brancas"]');
    expect(pgn).toContain('[Black "Pretas"]');
    expect(pgn).toContain('[Result "*"]');
    expect(pgn).toContain('1. e4 e5');
    expect(pgn).toContain('2. Nf3 Nc6');
    expect(pgn).not.toContain('[FEN ');
  });

  it('importa um PGN e deteta o resultado real', () => {
    const pgn = '1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7#';
    const result = importPgn(pgn);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.startFen).toBe(START_FEN);
    expect(result.moves).toHaveLength(7);
    expect(result.moves[6].san).toBe('Qxf7#');
    expect(result.result).toBe('1-0');
  });

  it('mantém o resultado em curso quando a partida não terminou', () => {
    const moves = movesFrom(['d4', 'd5', 'Bf4']);
    const pgn = buildPgn(START_FEN, moves, { whiteName: 'Brancas', blackName: 'Pretas', result: '*' });
    const result = importPgn(pgn);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.result).toBe('*');
    expect(result.moves.map((m) => m.san)).toEqual(['d4', 'd5', 'Bf4']);
  });

  it('preserva a posição inicial personalizada (SetUp/FEN)', () => {
    const startFen = '8/P6k/8/8/8/8/8/7K w - - 0 1';
    const chess = createChess(startFen);
    const moves = [toSavedMove(chess.move({ from: 'a7', to: 'a8', promotion: 'q' }))];
    const pgn = buildPgn(startFen, moves, { whiteName: 'Brancas', blackName: 'Pretas', result: '*' });
    expect(pgn).toContain('[SetUp "1"]');
    expect(pgn).toContain(`[FEN "${startFen}"]`);

    const imported = importPgn(pgn);
    expect(imported.ok).toBe(true);
    if (!imported.ok) return;
    expect(imported.startFen).toBe(startFen);
    expect(imported.moves[0].san).toBe('a8=Q');
  });

  it('rejeita PGN vazio ou inválido', () => {
    expect(importPgn('').ok).toBe(false);
    const invalid = importPgn('1. e4 e5 2. Ke3');
    expect(invalid.ok).toBe(false);
  });

  it('pgnFromState usa o resultado da posição final', () => {
    const pgn = pgnFromState(START_FEN, movesFrom(['e4', 'e5', 'Bc4', 'Nc6', 'Qh5', 'Nf6', 'Qxf7#']), 'Brancas', 'Pretas');
    expect(pgn).toContain('[Result "1-0"]');
    expect(pgn).toContain('Qxf7#');
  });
});
