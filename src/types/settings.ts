import type { PlayerColor } from './chess';

/** Nível de estudo escolhido pelo utilizador (não é um rating). */
export type PlayerLevel = 'beginner' | 'intermediate' | 'advanced';

/** Preferências guardadas localmente. */
export type Settings = {
  level: PlayerLevel;
  preferredColor: PlayerColor;
  showLegalMoves: boolean;
  highlightLastMove: boolean;
  showCoordinates: boolean;
  showAnimations: boolean;
};
