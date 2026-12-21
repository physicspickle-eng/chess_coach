import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import type { SavedGame } from '../types/chess';
import type { EngineAnalysis } from '../engine/engine';
import { accuracyFromLoss, reviewGame, summarizeReviews, type AnalyzeFn } from './gameReview';
import { destroyDb } from '../storage/db';
import { clearGameReviews, loadGameReviews, saveGameReview } from '../storage/gameReviewRepository';

function gameFromMoves(id: string, sans: string[]): SavedGame {
  const chess = new Chess();
  const moves = sans.map((san) => {
    const move = chess.move(san);
    return {
      san: move.san,
      from: move.from,
      to: move.to,
      promotion: move.promotion,
      fenAfter: move.after,
    };
  });
  return {
    id,
    createdAt: 1,
    updatedAt: 1,
    mode: 'local',
    whiteName: 'Brancas',
    blackName: 'Pretas',
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    moves,
    pgn: '',
    result: '*',
    endReason: null,
    finished: false,
  };
}

function analysis(scoreCp: number, best?: { from: string; to: string }): EngineAnalysis {
  return {
    bestMove: best ?? null,
    score: { type: 'cp', value: scoreCp },
    depth: 10,
    pv: best ? [`${best.from}${best.to}`] : [],
  };
}

beforeEach(async () => {
  await destroyDb();
});

afterEach(async () => {
  await destroyDb();
});

describe('precisão a partir da perda de avaliação', () => {
  it('dá 100 sem perda e desce com a perda', () => {
    expect(accuracyFromLoss(0)).toBe(100);
    expect(accuracyFromLoss(-5)).toBe(100);
    expect(accuracyFromLoss(200)).toBe(37);
    expect(accuracyFromLoss(10_000)).toBe(0);
  });
});

describe('revisão de uma partida', () => {
  it('classifica os movimentos com as análises do motor e calcula a precisão', async () => {
    const game = gameFromMoves('g1', ['e4', 'e5']);
    const analyses = [
      analysis(20, { from: 'e2', to: 'e4' }),
      analysis(10, { from: 'c7', to: 'c5' }),
      analysis(300, { from: 'g1', to: 'f3' }),
    ];
    let calls = 0;
    const analyze: AnalyzeFn = async () => analyses[calls++] ?? null;

    const result = await reviewGame(game, analyze, { level: 'intermediate' });
    expect(calls).toBe(3);
    expect(result.ok).toBe(true);
    if (!result.ok) return;

    expect(result.review.moves).toHaveLength(2);
    expect(result.review.moves[0]).toMatchObject({ san: 'e4', side: 'w', quality: 'best', lossCp: 0, accuracy: 100 });
    expect(result.review.moves[1]).toMatchObject({ san: 'e5', side: 'b', quality: 'blunder', lossCp: 310 });
    expect(result.review.moves[1].accuracy).toBe(accuracyFromLoss(310));
    expect(result.review.counts).toEqual({ best: 1, good: 0, inaccuracy: 0, mistake: 0, blunder: 1 });
    expect(result.review.whiteAccuracy).toBe(100);
    expect(result.review.blackAccuracy).toBe(accuracyFromLoss(310));
    expect(result.review.overallAccuracy).toBe(Math.round(((100 + accuracyFromLoss(310)) / 2) * 10) / 10);
  });

  it('informa quando o motor não está disponível', async () => {
    const game = gameFromMoves('g1', ['e4']);
    const result = await reviewGame(game, async () => null, { level: 'beginner' });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toContain('Stockfish');
  });

  it('recusa partidas sem movimentos', async () => {
    const game = gameFromMoves('g1', []);
    const result = await reviewGame(game, async () => analysis(0), { level: 'beginner' });
    expect(result.ok).toBe(false);
  });

  it('reporta o progresso de cada posição', async () => {
    const game = gameFromMoves('g1', ['e4']);
    const steps: number[] = [];
    await reviewGame(
      game,
      async () => analysis(0, { from: 'e2', to: 'e4' }),
      { level: 'beginner', onProgress: (_done, total) => steps.push(total) },
    );
    expect(steps).toEqual([2, 2]);
  });
});

describe('resumo e armazenamento das revisões', () => {
  it('agrega precisão e contagens de várias partidas', () => {
    const base = {
      analyzedAt: 1,
      depth: 10,
      moves: [],
      whiteAccuracy: 80,
      blackAccuracy: 70,
    };
    const summary = summarizeReviews({
      a: {
        ...base,
        gameId: 'a',
        overallAccuracy: 80,
        counts: { best: 2, good: 1, inaccuracy: 0, mistake: 1, blunder: 0 },
      },
      b: {
        ...base,
        gameId: 'b',
        overallAccuracy: 60,
        counts: { best: 1, good: 0, inaccuracy: 1, mistake: 0, blunder: 2 },
      },
    });
    expect(summary.analyzedGames).toBe(2);
    expect(summary.averageAccuracy).toBe(70);
    expect(summary.counts).toEqual({ best: 3, good: 1, inaccuracy: 1, mistake: 1, blunder: 2 });
  });

  it('guarda, lê e limpa revisões no IndexedDB', async () => {
    const review = {
      gameId: 'g1',
      analyzedAt: 100,
      depth: 10,
      moves: [],
      whiteAccuracy: 90,
      blackAccuracy: 80,
      overallAccuracy: 85,
      counts: { best: 1, good: 0, inaccuracy: 0, mistake: 0, blunder: 0 },
    };
    await saveGameReview(review);
    expect((await loadGameReviews())['g1']).toEqual(review);
    await clearGameReviews();
    expect(await loadGameReviews()).toEqual({});
  });
});
