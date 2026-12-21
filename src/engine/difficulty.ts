import type { PlayerLevel } from '../types/settings';

/** Nível do adversário Stockfish. */
export type EngineLevel = 'easy' | 'medium' | 'hard';

export type EnginePreset = {
  id: EngineLevel;
  label: string;
  /** Opção UCI "Skill Level" (0–20). */
  skill: number;
  /** Profundidade máxima de procura (jogadas de procura). */
  depth: number;
  description: string;
};

export const ENGINE_PRESETS: Record<EngineLevel, EnginePreset> = {
  easy: {
    id: 'easy',
    label: 'Fácil',
    skill: 0,
    depth: 3,
    description: 'Comete erros frequentes. Bom para aprender as primeiras aberturas.',
  },
  medium: {
    id: 'medium',
    label: 'Médio',
    skill: 6,
    depth: 8,
    description: 'Joga bem, mas ainda falha em táticas de várias jogadas.',
  },
  hard: {
    id: 'hard',
    label: 'Difícil',
    skill: 16,
    depth: 12,
    description: 'Muito forte. Aproveita quase todos os erros.',
  },
};

export const ENGINE_LEVELS: EngineLevel[] = ['easy', 'medium', 'hard'];

export function presetFor(level: EngineLevel): EnginePreset {
  return ENGINE_PRESETS[level];
}

/** Sugere um nível do motor a partir do nível de estudo do perfil. */
export function engineLevelFromPlayerLevel(level: PlayerLevel): EngineLevel {
  if (level === 'beginner') return 'easy';
  if (level === 'advanced') return 'hard';
  return 'medium';
}
