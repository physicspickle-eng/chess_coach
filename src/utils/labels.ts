import type { PlayerLevel } from '../types/settings';

export const LEVEL_LABELS: Record<PlayerLevel, string> = {
  beginner: 'Iniciante',
  intermediate: 'Intermédio',
  advanced: 'Avançado',
};

export const LEVEL_DESCRIPTIONS: Record<PlayerLevel, string> = {
  beginner: 'Aprendizagem das regras, da notação e dos primeiros planos.',
  intermediate: 'Estruturas, planos típicos e explicações com vocabulário de xadrez.',
  advanced: 'Planos mais profundos, variantes e análise crítica das decisões.',
};

export function levelLabel(level: PlayerLevel): string {
  return LEVEL_LABELS[level];
}
