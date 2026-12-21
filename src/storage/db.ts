import { openDB, deleteDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { SavedGame } from '../types/chess';

export const DB_NAME = 'ai-chess-coach';
const DB_VERSION = 1;

interface CoachDB extends DBSchema {
  games: {
    key: string;
    value: SavedGame;
    indexes: { 'by-updated': number };
  };
  kv: {
    key: string;
    value: unknown;
  };
}

let dbPromise: Promise<IDBPDatabase<CoachDB>> | null = null;

/** Abre (uma única vez) a base de dados local IndexedDB. */
export function getDb(): Promise<IDBPDatabase<CoachDB>> {
  if (!dbPromise) {
    dbPromise = openDB<CoachDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        const games = db.createObjectStore('games', { keyPath: 'id' });
        games.createIndex('by-updated', 'updatedAt');
        db.createObjectStore('kv');
      },
    });
  }
  return dbPromise;
}

/** Fecha e apaga a base de dados. Usado nos testes. */
export async function destroyDb(): Promise<void> {
  if (dbPromise) {
    const db = await dbPromise;
    db.close();
    dbPromise = null;
  }
  await deleteDB(DB_NAME);
}
