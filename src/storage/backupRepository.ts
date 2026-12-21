import type { SavedGame } from '../types/chess';
import type { Settings } from '../types/settings';
import { getDb } from './db';
import { clearGames, listGames, saveGame } from './gamesRepository';
import { loadSettings, saveSettings } from './settingsRepository';
import { clearSession } from './sessionRepository';
import { isSavedGame, sanitizeSettings } from './validation';

export const BACKUP_APP_ID = 'ai-chess-coach';
export const BACKUP_VERSION = 1;

export type BackupPayload = {
  app: typeof BACKUP_APP_ID;
  version: number;
  exportedAt: string;
  games: SavedGame[];
  settings: Settings;
};

export type ImportResult =
  | { ok: true; importedGames: number; settingsImported: boolean }
  | { ok: false; error: string };

/** Exporta todos os dados locais (partidas + preferências) num objeto JSON. */
export async function exportAllData(): Promise<BackupPayload> {
  const [games, settings] = await Promise.all([listGames(), loadSettings()]);
  return {
    app: BACKUP_APP_ID,
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    games,
    settings,
  };
}

/**
 * Importa dados de um ficheiro de cópia de segurança.
 * As partidas são adicionadas/atualizadas por id; as existentes não são apagadas.
 */
export async function importAllData(jsonText: string): Promise<ImportResult> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return { ok: false, error: 'O ficheiro não contém JSON válido.' };
  }

  if (typeof parsed !== 'object' || parsed === null) {
    return { ok: false, error: 'Formato de dados desconhecido.' };
  }

  const data = parsed as Record<string, unknown>;
  if (data.app !== BACKUP_APP_ID) {
    return { ok: false, error: 'Este ficheiro não foi exportado pelo AI Chess Coach.' };
  }

  const rawGames = Array.isArray(data.games) ? data.games : [];
  const games = rawGames.filter(isSavedGame);
  if (rawGames.length > 0 && games.length !== rawGames.length) {
    return { ok: false, error: 'Algumas partidas do ficheiro estão corrompidas. Importação cancelada.' };
  }

  for (const game of games) {
    await saveGame(game);
  }

  const cleanSettings = sanitizeSettings(data.settings);
  const hasSettings = Object.keys(cleanSettings).length > 0;
  if (hasSettings) {
    const current = await loadSettings();
    await saveSettings({ ...current, ...cleanSettings });
  }

  return { ok: true, importedGames: games.length, settingsImported: hasSettings };
}

/** Apaga todas as partidas, a sessão em curso, o progresso das lições, as revisões e as táticas, e repõe as preferências. */
export async function eraseAllData(): Promise<void> {
  const db = await getDb();
  await clearGames();
  await clearSession();
  await db.delete('kv', 'settings');
  await db.delete('kv', 'lesson-progress');
  await db.delete('kv', 'tactics-progress');
  await db.delete('kv', 'game-reviews');
  await db.delete('kv', 'coach-memory');
}
