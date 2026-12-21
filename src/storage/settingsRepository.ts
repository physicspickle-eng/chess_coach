import type { Settings } from '../types/settings';
import { getDb } from './db';
import { sanitizeSettings } from './validation';

const SETTINGS_KEY = 'settings';

export const DEFAULT_SETTINGS: Settings = {
  level: 'intermediate',
  preferredColor: 'w',
  showLegalMoves: true,
  highlightLastMove: true,
  showCoordinates: true,
  showAnimations: true,
  activeCourseId: 'london',
};

export async function loadSettings(): Promise<Settings> {
  const db = await getDb();
  const stored = await db.get('kv', SETTINGS_KEY);
  return { ...DEFAULT_SETTINGS, ...sanitizeSettings(stored) };
}

export async function saveSettings(settings: Settings): Promise<void> {
  const db = await getDb();
  await db.put('kv', settings, SETTINGS_KEY);
}
