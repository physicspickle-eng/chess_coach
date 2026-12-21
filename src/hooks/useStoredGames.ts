import { useCallback, useEffect, useMemo, useState } from 'react';
import type { SavedGame } from '../types/chess';
import {
  clearGames,
  computeGameStats,
  deleteGame,
  listGames,
  type GameStats,
} from '../storage/gamesRepository';
import { clearSession, loadSession } from '../storage/sessionRepository';

export type StoredGamesState = {
  games: SavedGame[];
  stats: GameStats;
  /** Partida em curso guardada automaticamente (se existir). */
  session: SavedGame | null;
  loading: boolean;
  refresh: () => Promise<void>;
  removeGame: (id: string) => Promise<void>;
  clearAll: () => Promise<void>;
};

/** Lê do IndexedDB as partidas guardadas, a sessão em curso e as estatísticas reais. */
export function useStoredGames(): StoredGamesState {
  const [games, setGames] = useState<SavedGame[]>([]);
  const [session, setSession] = useState<SavedGame | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const [list, current] = await Promise.all([listGames(), loadSession()]);
      setGames(list);
      setSession(current);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [list, current] = await Promise.all([listGames(), loadSession()]);
        if (cancelled) return;
        setGames(list);
        setSession(current);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const removeGame = useCallback(
    async (id: string) => {
      await deleteGame(id);
      await refresh();
    },
    [refresh],
  );

  const clearAll = useCallback(async () => {
    await clearGames();
    await clearSession();
    await refresh();
  }, [refresh]);

  const stats = useMemo(() => computeGameStats(games), [games]);

  return { games, stats, session, loading, refresh, removeGame, clearAll };
}
