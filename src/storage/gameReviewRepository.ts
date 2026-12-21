import { getDb } from './db';
import type { GameReview } from '../analysis/gameReview';

const REVIEWS_KEY = 'game-reviews';

export type GameReviews = Record<string, GameReview>;

function sanitizeReviews(value: unknown): GameReviews {
  if (typeof value !== 'object' || value === null) return {};
  const result: GameReviews = {};
  for (const [id, entry] of Object.entries(value as Record<string, unknown>)) {
    if (typeof entry !== 'object' || entry === null) continue;
    const review = entry as Record<string, unknown>;
    if (
      typeof review.gameId === 'string' &&
      typeof review.analyzedAt === 'number' &&
      typeof review.depth === 'number' &&
      Array.isArray(review.moves) &&
      typeof review.counts === 'object' &&
      review.counts !== null
    ) {
      result[id] = entry as GameReview;
    }
  }
  return result;
}

export async function loadGameReviews(): Promise<GameReviews> {
  const db = await getDb();
  return sanitizeReviews(await db.get('kv', REVIEWS_KEY));
}

/** Guarda a revisão de uma partida, substituindo a anterior do mesmo id. */
export async function saveGameReview(review: GameReview): Promise<void> {
  const current = await loadGameReviews();
  const db = await getDb();
  await db.put('kv', { ...current, [review.gameId]: review }, REVIEWS_KEY);
}

export async function clearGameReviews(): Promise<void> {
  const db = await getDb();
  await db.delete('kv', REVIEWS_KEY);
}
