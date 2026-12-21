import { describe, expect, it } from 'vitest';
import {
  createEmptyGameState,
  localGameReducer,
  toSavedGame,
  type LocalGameState,
} from './localGame';
import { START_FEN, legalTargetSquares, buildChessAt } from './chessGame';
import { importPgn } from '../pgn/pgn';

const NOW = 1_700_000_000_000;

function fresh(fen?: string): LocalGameState {
  return createEmptyGameState(fen, NOW, 'game-1');
}

describe('tabuleiro local — seleção e movimentos por clique', () => {
  it('seleciona uma peça do lado a jogar e mostra as casas legais', () => {
    let state = localGameReducer(fresh(), { type: 'square-click', square: 'e2' });
    expect(state.selectedSquare).toBe('e2');
    const chess = buildChessAt(state.startFen, state.moves);
    expect(legalTargetSquares(chess, 'e2')).toEqual(['e3', 'e4']);
  });

  it('joga um movimento por clique e passa o turno', () => {
    let state = localGameReducer(fresh(), { type: 'square-click', square: 'e2' });
    state = localGameReducer(state, { type: 'square-click', square: 'e4' });
    expect(state.moves).toHaveLength(1);
    expect(state.moves[0].san).toBe('e4');
    expect(state.moves[0].from).toBe('e2');
    expect(state.moves[0].to).toBe('e4');
    expect(state.viewIndex).toBe(1);
    expect(state.selectedSquare).toBeNull();
    const chess = buildChessAt(state.startFen, state.moves);
    expect(chess.turn()).toBe('b');
  });

  it('ignora casas não legais e peças do adversário', () => {
    let state = localGameReducer(fresh(), { type: 'square-click', square: 'e7' });
    expect(state.selectedSquare).toBeNull();

    state = localGameReducer(state, { type: 'square-click', square: 'e2' });
    state = localGameReducer(state, { type: 'square-click', square: 'e5' });
    expect(state.moves).toHaveLength(0);
    expect(state.selectedSquare).toBeNull();
  });

  it('clique na mesma casa anula a seleção', () => {
    let state = localGameReducer(fresh(), { type: 'square-click', square: 'd2' });
    state = localGameReducer(state, { type: 'square-click', square: 'd2' });
    expect(state.selectedSquare).toBeNull();
  });

  it('permite trocar de peça selecionada', () => {
    let state = localGameReducer(fresh(), { type: 'square-click', square: 'e2' });
    state = localGameReducer(state, { type: 'square-click', square: 'g1' });
    expect(state.selectedSquare).toBe('g1');
  });
});

describe('tabuleiro local — arrastar e largar e promoção', () => {
  it('joga por arrastar e largar e rejeita movimentos ilegais', () => {
    let state = localGameReducer(fresh(), { type: 'move', from: 'e7', to: 'e5' });
    expect(state.moves).toHaveLength(0);

    state = localGameReducer(state, { type: 'move', from: 'e2', to: 'e4' });
    expect(state.moves[0].san).toBe('e4');

    state = localGameReducer(state, { type: 'move', from: 'e7', to: 'e5' });
    expect(state.moves[1].san).toBe('e5');
  });

  it('pede a peça de promoção e aplica a escolha', () => {
    let state = fresh('8/P6k/8/8/8/8/8/7K w - - 0 1');
    state = localGameReducer(state, { type: 'move', from: 'a7', to: 'a8' });
    expect(state.moves).toHaveLength(0);
    expect(state.pendingPromotion).toEqual({ from: 'a7', to: 'a8', color: 'w' });

    state = localGameReducer(state, { type: 'choose-promotion', promotion: 'q' });
    expect(state.pendingPromotion).toBeNull();
    expect(state.moves[0].san).toBe('a8=Q');
    expect(state.moves[0].promotion).toBe('q');
  });

  it('promoção por clique e cancelamento', () => {
    let state = fresh('8/P6k/8/8/8/8/8/7K w - - 0 1');
    state = localGameReducer(state, { type: 'square-click', square: 'a7' });
    state = localGameReducer(state, { type: 'square-click', square: 'a8' });
    expect(state.pendingPromotion).not.toBeNull();
    expect(state.moves).toHaveLength(0);

    // Com o diálogo aberto, cliques e movimentos são ignorados.
    const blocked = localGameReducer(state, { type: 'square-click', square: 'h1' });
    expect(blocked).toBe(state);

    state = localGameReducer(state, { type: 'cancel-promotion' });
    expect(state.pendingPromotion).toBeNull();
    expect(state.moves).toHaveLength(0);

    state = localGameReducer(state, { type: 'square-click', square: 'a7' });
    state = localGameReducer(state, { type: 'square-click', square: 'a8' });
    state = localGameReducer(state, { type: 'choose-promotion', promotion: 'n' });
    expect(state.moves[0].san).toBe('a8=N');
  });

  it('ignora peça de promoção inválida', () => {
    let state = fresh('8/P6k/8/8/8/8/8/7K w - - 0 1');
    state = localGameReducer(state, { type: 'move', from: 'a7', to: 'a8' });
    const same = localGameReducer(state, { type: 'choose-promotion', promotion: 'k' });
    expect(same).toBe(state);
  });
});

describe('tabuleiro local — histórico, revisão e partida', () => {
  function withMoves(count: number): LocalGameState {
    let state = fresh();
    const line = ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6'];
    for (const san of line.slice(0, count)) {
      const chess = buildChessAt(state.startFen, state.moves);
      const move = chess.move(san);
      state = localGameReducer(state, { type: 'move', from: move.from, to: move.to });
    }
    return state;
  }

  it('desfaz o último movimento', () => {
    let state = withMoves(3);
    state = localGameReducer(state, { type: 'undo' });
    expect(state.moves.map((m) => m.san)).toEqual(['e4', 'e5']);
    expect(state.viewIndex).toBe(2);
  });

  it('navega no histórico e bloqueia jogadas em modo revisão', () => {
    let state = withMoves(4);
    state = localGameReducer(state, { type: 'navigate', index: 1 });
    expect(state.viewIndex).toBe(1);

    // Em revisão não se seleciona nem se joga.
    expect(localGameReducer(state, { type: 'square-click', square: 'g1' })).toBe(state);
    expect(localGameReducer(state, { type: 'move', from: 'g1', to: 'f3' })).toBe(state);
    // Desfazer também não altera a partida durante a revisão.
    expect(localGameReducer(state, { type: 'undo' })).toBe(state);

    state = localGameReducer(state, { type: 'navigate', index: 4 });
    expect(state.viewIndex).toBe(4);
    state = localGameReducer(state, { type: 'move', from: 'f1', to: 'b5' });
    expect(state.moves).toHaveLength(5);
    expect(state.moves[4].san).toBe('Bb5');
  });

  it('limita a navegação aos movimentos existentes', () => {
    let state = withMoves(2);
    expect(localGameReducer(state, { type: 'navigate', index: 99 }).viewIndex).toBe(2);
    state = localGameReducer(state, { type: 'navigate', index: -5 });
    expect(state.viewIndex).toBe(0);
  });

  it('nova partida repõe o estado e aceita um FEN inicial', () => {
    let state = withMoves(2);
    state = localGameReducer(state, { type: 'new-game', now: NOW + 1, id: 'game-2' });
    expect(state.moves).toHaveLength(0);
    expect(state.startFen).toBe(START_FEN);
    expect(state.gameId).toBe('game-2');

    state = localGameReducer(state, {
      type: 'new-game',
      now: NOW + 2,
      id: 'game-3',
      fen: '8/P6k/8/8/8/8/8/7K w - - 0 1',
    });
    expect(state.startFen).toBe('8/P6k/8/8/8/8/8/7K w - - 0 1');
  });

  it('importa uma partida PGN para o estado', () => {
    const imported = importPgn('1. e4 e5 2. Nf3 Nc6');
    expect(imported.ok).toBe(true);
    if (!imported.ok) return;
    const state = localGameReducer(fresh(), {
      type: 'import-pgn',
      now: NOW,
      id: 'pgn-1',
      startFen: imported.startFen,
      moves: imported.moves,
    });
    expect(state.moves).toHaveLength(4);
    expect(state.viewIndex).toBe(4);
  });

  it('converte o estado numa partida guardável', () => {
    let state = withMoves(2);
    let saved = toSavedGame(state, NOW + 10);
    expect(saved.id).toBe('game-1');
    expect(saved.finished).toBe(false);
    expect(saved.result).toBe('*');
    expect(saved.endReason).toBeNull();
    expect(saved.moves).toHaveLength(2);
    expect(saved.pgn).toContain('1. e4 e5');
    expect(saved.updatedAt).toBe(NOW + 10);

    state = fresh();
    for (const san of ['e4', 'e5', 'Bc4', 'Nc6', 'Qh5', 'Nf6', 'Qxf7#']) {
      const chess = buildChessAt(state.startFen, state.moves);
      const move = chess.move(san);
      state = localGameReducer(state, { type: 'move', from: move.from, to: move.to });
    }
    saved = toSavedGame(state, NOW + 20);
    expect(saved.finished).toBe(true);
    expect(saved.result).toBe('1-0');
    expect(saved.endReason).toBe('checkmate');
    expect(saved.pgn).toContain('[Result "1-0"]');
  });
});
