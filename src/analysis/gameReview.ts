import { Chess } from 'chess.js';
import type { SavedGame, PlayerColor } from '../types/chess';
import type { PlayerLevel } from '../types/settings';
import type { EngineAnalysis } from '../engine/engine';
import type { EngineScore } from '../engine/uci';
import { classifyMove, explainMove, type MoveQuality } from '../coach/coach';

export type AnalyzeFn = (fen: string, options: { depth: number }) => Promise<EngineAnalysis | null>;

export type MoveReview = {
  /** Índice do movimento na partida (0 = primeiro movimento). */
  index: number;
  /** Número do movimento (1, 1, 2, 2, ...). */
  moveNumber: number;
  san: string;
  side: PlayerColor;
  quality: MoveQuality;
  lossCp: number;
  /** Precisão do movimento (0–100). */
  accuracy: number;
  evalBeforeWhite: EngineScore | null;
  evalAfterWhite: EngineScore | null;
  bestMoveSan: string | null;
  immediate: string;
  strategic: string;
  consequence: string;
  alternative: string | null;
};

export type ReviewCounts = Record<MoveQuality, number>;

export type GameReview = {
  gameId: string;
  analyzedAt: number;
  depth: number;
  moves: MoveReview[];
  whiteAccuracy: number | null;
  blackAccuracy: number | null;
  overallAccuracy: number | null;
  counts: ReviewCounts;
};

export const REVIEW_DEPTH = 10;

/**
 * Precisão de um movimento a partir da perda de avaliação em centipeões.
 * Perda 0 → 100; perda 50 → ~78; perda 150 → ~47; perda 300 → ~22.
 * Fórmula exponencial documentada: 100 * exp(-lossCp / 200).
 */
export function accuracyFromLoss(lossCp: number): number {
  if (!Number.isFinite(lossCp)) return 0;
  return Math.round(100 * Math.exp(-Math.max(0, lossCp) / 200));
}

export function emptyCounts(): ReviewCounts {
  return { best: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0 };
}

function averageAccuracy(moves: MoveReview[]): number | null {
  if (moves.length === 0) return null;
  const sum = moves.reduce((total, move) => total + move.accuracy, 0);
  return Math.round((sum / moves.length) * 10) / 10;
}

export type ReviewProgress = (done: number, total: number) => void;

export type ReviewResult =
  | { ok: true; review: GameReview }
  | { ok: false; error: string };

/**
 * Analisa todos os movimentos de uma partida com o Stockfish.
 * Usa uma análise por posição: a análise depois do movimento i serve de "antes" do movimento i+1.
 */
export async function reviewGame(
  game: SavedGame,
  analyze: AnalyzeFn,
  options: {
    depth?: number;
    level: PlayerLevel;
    onProgress?: ReviewProgress;
    isCancelled?: () => boolean;
  },
): Promise<ReviewResult> {
  const depth = options.depth ?? REVIEW_DEPTH;
  if (game.moves.length === 0) {
    return { ok: false, error: 'A partida não tem movimentos para analisar.' };
  }

  // Posições: positions[i] = FEN antes do movimento i; positions[n] = FEN final.
  const positions: string[] = [game.startFen];
  const chess = new Chess(game.startFen);
  for (const move of game.moves) {
    try {
      chess.move({ from: move.from, to: move.to, promotion: move.promotion });
    } catch {
      return { ok: false, error: 'A partida guardada tem um movimento inválido e não pode ser analisada.' };
    }
    positions.push(chess.fen());
  }

  const analyses: (EngineAnalysis | null)[] = [];
  const total = positions.length;
  for (let i = 0; i < total; i += 1) {
    if (options.isCancelled?.()) return { ok: false, error: 'Análise cancelada.' };
    const analysis = await analyze(positions[i], { depth });
    if (!analysis) {
      return { ok: false, error: 'O motor Stockfish não está disponível. A análise foi interrompida.' };
    }
    analyses.push(analysis);
    options.onProgress?.(i + 1, total);
  }

  const moves: MoveReview[] = [];
  const counts = emptyCounts();

  for (let i = 0; i < game.moves.length; i += 1) {
    const saved = game.moves[i];
    const before = analyses[i];
    const after = analyses[i + 1];
    if (!before || !after) continue;

    const turn = new Chess(positions[i]).turn() as PlayerColor;
    const { quality, lossCp } = classifyMove(before, after, {
      from: saved.from,
      to: saved.to,
      promotion: saved.promotion,
    });
    const explanation = explainMove({
      fenBefore: positions[i],
      san: saved.san,
      from: saved.from,
      to: saved.to,
      promotion: saved.promotion,
      mover: turn,
      level: options.level,
      before,
      after,
    });

    counts[quality] += 1;
    moves.push({
      index: i,
      moveNumber: Math.floor(i / 2) + 1,
      san: saved.san,
      side: turn,
      quality,
      lossCp,
      accuracy: accuracyFromLoss(lossCp),
      evalBeforeWhite: explanation.evalBeforeWhite,
      evalAfterWhite: explanation.evalAfterWhite,
      bestMoveSan: explanation.bestMoveSan,
      immediate: explanation.immediate,
      strategic: explanation.strategic,
      consequence: explanation.consequence,
      alternative: explanation.alternative,
    });
  }

  return {
    ok: true,
    review: {
      gameId: game.id,
      analyzedAt: Date.now(),
      depth,
      moves,
      whiteAccuracy: averageAccuracy(moves.filter((move) => move.side === 'w')),
      blackAccuracy: averageAccuracy(moves.filter((move) => move.side === 'b')),
      overallAccuracy: averageAccuracy(moves),
      counts,
    },
  };
}

export type ReviewSummary = {
  analyzedGames: number;
  averageAccuracy: number | null;
  counts: ReviewCounts;
  /** Movimentos analisados no total. */
  totalMoves: number;
};

/** Agrega os resultados guardados de várias partidas analisadas. */
export function summarizeReviews(reviews: Record<string, GameReview>): ReviewSummary {
  const list = Object.values(reviews);
  const counts = emptyCounts();
  let accuracySum = 0;
  let accuracyGames = 0;
  let totalMoves = 0;

  for (const review of list) {
    totalMoves += review.moves.length;
    for (const quality of Object.keys(counts) as MoveQuality[]) {
      counts[quality] += review.counts[quality] ?? 0;
    }
    if (review.overallAccuracy !== null) {
      accuracySum += review.overallAccuracy;
      accuracyGames += 1;
    }
  }

  return {
    analyzedGames: list.length,
    averageAccuracy: accuracyGames > 0 ? Math.round((accuracySum / accuracyGames) * 10) / 10 : null,
    counts,
    totalMoves,
  };
}
