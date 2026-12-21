import { useCallback, useEffect, useMemo, useState } from 'react';
import { loadGameReviews, saveGameReview, type GameReviews } from '../storage/gameReviewRepository';
import { summarizeReviews, type GameReview } from '../analysis/gameReview';

export type UseGameReviewsResult = {
  reviews: GameReviews;
  loaded: boolean;
  summary: ReturnType<typeof summarizeReviews>;
  saveReview: (review: GameReview) => Promise<void>;
};

/** Lê e guarda as revisões de partidas feitas com o Stockfish. */
export function useGameReviews(): UseGameReviewsResult {
  const [reviews, setReviews] = useState<GameReviews>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadGameReviews()
      .then((stored) => {
        if (!cancelled) {
          setReviews(stored);
          setLoaded(true);
        }
      })
      .catch(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const saveReview = useCallback(async (review: GameReview) => {
    await saveGameReview(review);
    setReviews((current) => ({ ...current, [review.gameId]: review }));
  }, []);

  const summary = useMemo(() => summarizeReviews(reviews), [reviews]);

  return { reviews, loaded, summary, saveReview };
}
