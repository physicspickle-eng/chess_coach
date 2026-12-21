import type { CourseId } from './courses';

/**
 * Alternativas teóricas conhecidas e erros frequentes por curso.
 * Cada posição é identificada pelo FEN real. As jogadas são validadas por testes.
 */
export type KnownMoveSpec = {
  /** FEN da posição onde a jogada é feita. */
  fen: string;
  /** Jogada em notação algébrica (SAN). */
  san: string;
  /** Explicação curta do papel da jogada. */
  note: string;
};

export type CommonMistakeSpec = {
  fen: string;
  san: string;
  reason: string;
};

const LONDON_START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const LONDON_AFTER_D4_D5 = 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2';

export const KNOWN_ALTERNATIVES: Record<CourseId, KnownMoveSpec[]> = {
  london: [
    {
      fen: LONDON_START,
      san: 'Nf3',
      note: 'Ordem de jogadas alternativa: Nf3 primeiro e d4 depois chega à mesma estrutura London.',
    },
    {
      fen: LONDON_AFTER_D4_D5,
      san: 'Nf3',
      note: 'Nf3 primeiro desenvolve o cavalo e mantém Bf4 para a jogada seguinte — mesma estrutura London.',
    },
  ],
  'caro-kann': [],
  slav: [],
};

export const COMMON_MISTAKES: Record<CourseId, CommonMistakeSpec[]> = {
  london: [
    {
      fen: LONDON_AFTER_D4_D5,
      san: 'e3',
      reason:
        'Jogar e3 antes de Bf4 fecha a diagonal do bispo de c1. O bispo de f4 deve sair primeiro para não ficar bloqueado.',
    },
  ],
  'caro-kann': [
    {
      fen: 'rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq - 0 4',
      san: 'e6',
      reason: 'Jogar ...e6 antes de ...Bf5 fecha o bispo de casas claras. O bispo deve sair primeiro.',
    },
  ],
  slav: [],
};
