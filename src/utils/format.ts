import type { GameResult } from '../types/chess';

const dateTimeFormatter = new Intl.DateTimeFormat('pt-PT', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

const dateFormatter = new Intl.DateTimeFormat('pt-PT', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

export function formatDateTime(timestamp: number): string {
  return dateTimeFormatter.format(new Date(timestamp));
}

export function formatDate(timestamp: number): string {
  return dateFormatter.format(new Date(timestamp));
}

/** Texto legível do resultado, opcionalmente na perspetiva de uma cor. */
export function resultLabel(result: GameResult, finished: boolean): string {
  if (!finished || result === '*') return 'Em curso';
  if (result === '1-0') return 'Vitória das brancas';
  if (result === '0-1') return 'Vitória das pretas';
  return 'Empate';
}

export function resultShort(result: GameResult, finished: boolean): string {
  if (!finished || result === '*') return '…';
  return result;
}

export function pluralize(count: number, singular: string, plural: string): string {
  return count === 1 ? `${count} ${singular}` : `${count} ${plural}`;
}

/** Texto percentual; devolve "—" quando não há dados. */
export function percentLabel(value: number | null): string {
  if (value === null) return '—';
  return `${Math.round(value)}%`;
}
