import type { SavedGame, SavedMove } from '../types/chess';
import type { Settings } from '../types/settings';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isSavedMove(value: unknown): value is SavedMove {
  if (!isRecord(value)) return false;
  return (
    typeof value.san === 'string' &&
    typeof value.from === 'string' &&
    typeof value.to === 'string' &&
    typeof value.fenAfter === 'string' &&
    (value.promotion === undefined || typeof value.promotion === 'string') &&
    (value.captured === undefined || typeof value.captured === 'string')
  );
}

/** Valida a forma de uma partida guardada (para dados vindos do IndexedDB ou de um ficheiro). */
export function isSavedGame(value: unknown): value is SavedGame {
  if (!isRecord(value)) return false;
  const result = value.result;
  return (
    typeof value.id === 'string' &&
    typeof value.createdAt === 'number' &&
    typeof value.updatedAt === 'number' &&
    typeof value.startFen === 'string' &&
    typeof value.pgn === 'string' &&
    typeof value.finished === 'boolean' &&
    (result === '1-0' || result === '0-1' || result === '1/2-1/2' || result === '*') &&
    Array.isArray(value.moves) &&
    value.moves.every(isSavedMove)
  );
}

/** Corrige e completa preferências com valores seguros. */
export function sanitizeSettings(value: unknown): Partial<Settings> {
  if (!isRecord(value)) return {};
  const clean: Partial<Settings> = {};
  if (value.level === 'beginner' || value.level === 'intermediate' || value.level === 'advanced') {
    clean.level = value.level;
  }
  if (value.preferredColor === 'w' || value.preferredColor === 'b') {
    clean.preferredColor = value.preferredColor;
  }
  for (const key of ['showLegalMoves', 'highlightLastMove', 'showCoordinates', 'showAnimations'] as const) {
    if (typeof value[key] === 'boolean') clean[key] = value[key] as boolean;
  }
  if (value.activeCourseId === 'london' || value.activeCourseId === 'caro-kann' || value.activeCourseId === 'slav') {
    clean.activeCourseId = value.activeCourseId;
  }
  return clean;
}
