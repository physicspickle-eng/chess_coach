import type { SavedGame } from '../types/chess';
import { getDb } from './db';

export type GameStats = {
  total: number;
  finished: number;
  unfinished: number;
  whiteWins: number;
  blackWins: number;
  draws: number;
  totalMoves: number;
  lastPlayedAt: number | null;
};

/** Insere ou atualiza uma partida no histórico local. */
export async function saveGame(game: SavedGame): Promise<void> {
  const db = await getDb();
  await db.put('games', game);
}

export async function getGame(id: string): Promise<SavedGame | null> {
  const db = await getDb();
  return (await db.get('games', id)) ?? null;
}

/** Partidas guardadas, da mais recente para a mais antiga. */
export async function listGames(): Promise<SavedGame[]> {
  const db = await getDb();
  const games = await db.getAllFromIndex('games', 'by-updated');
  return games.reverse();
}

export async function deleteGame(id: string): Promise<void> {
  const db = await getDb();
  await db.delete('games', id);
}

export async function clearGames(): Promise<void> {
  const db = await getDb();
  await db.clear('games');
}

/** Estatísticas reais calculadas a partir das partidas guardadas. */
export function computeGameStats(games: SavedGame[]): GameStats {
  const stats: GameStats = {
    total: games.length,
    finished: 0,
    unfinished: 0,
    whiteWins: 0,
    blackWins: 0,
    draws: 0,
    totalMoves: 0,
    lastPlayedAt: null,
  };

  for (const game of games) {
    stats.totalMoves += game.moves.length;
    if (stats.lastPlayedAt === null || game.updatedAt > stats.lastPlayedAt) {
      stats.lastPlayedAt = game.updatedAt;
    }
    if (!game.finished) {
      stats.unfinished += 1;
      continue;
    }
    stats.finished += 1;
    if (game.result === '1-0') stats.whiteWins += 1;
    else if (game.result === '0-1') stats.blackWins += 1;
    else if (game.result === '1/2-1/2') stats.draws += 1;
  }

  return stats;
}

export async function getGameStats(): Promise<GameStats> {
  return computeGameStats(await listGames());
}
