/**
 * Paleta do tabuleiro com significado fixo (DARK PREMIUM — PRECISION CHESS):
 * - dourado = última jogada e casa selecionada (foco da ação)
 * - verde  = casas legais e movimento recomendado
 * - vermelho contido = xeque
 * - azul   = alternativa do Stockfish e informações
 */
export const BOARD_COLORS = {
  lightSquare: '#dce4d4',
  darkSquare: '#718a72',
  lightNotation: 'rgba(17, 23, 21, 0.72)',
  darkNotation: 'rgba(241, 240, 232, 0.88)',
  lastMove: 'rgba(216, 183, 122, 0.42)',
  selected: 'rgba(216, 183, 122, 0.62)',
  legalDot:
    'radial-gradient(circle, rgba(41, 74, 57, 0.62) 0%, rgba(41, 74, 57, 0.62) 16%, rgba(41, 74, 57, 0) 18%)',
  legalCaptureRing: 'inset 0 0 0 4px rgba(41, 74, 57, 0.62)',
  check: 'radial-gradient(circle, rgba(217, 130, 130, 0.98) 0%, rgba(217, 130, 130, 0.55) 46%, rgba(217, 130, 130, 0) 74%)',
} as const;

/** Cores das setas de análise (jogada feita e alternativa). */
export const ANALYSIS_COLORS = {
  playedBest: '#9bcb91',
  playedOk: '#b7d7a8',
  playedInaccuracy: '#d8b77a',
  playedError: '#d98282',
  betterMove: '#91b9dc',
} as const;
