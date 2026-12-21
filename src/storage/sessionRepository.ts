import type { SavedGame } from '../types/chess';
import { getDb } from './db';
import { isSavedGame } from './validation';

const SESSION_KEY = 'current-game';

/** Partida em curso guardada automaticamente, para retomar mais tarde. */
export async function loadSession(): Promise<SavedGame | null> {
  const db = await getDb();
  const value = await db.get('kv', SESSION_KEY);
  return isSavedGame(value) ? value : null;
}

export async function saveSession(game: SavedGame): Promise<void> {
  const db = await getDb();
  await db.put('kv', game, SESSION_KEY);
}

export async function clearSession(): Promise<void> {
  const db = await getDb();
  await db.delete('kv', SESSION_KEY);
}
