import type { PlayerColor } from '../../types/chess';
import { START_FEN, isValidFen } from '../rules/chessGame';

export { START_FEN, isValidFen };

/** Lado a jogar indicado no FEN (2.º campo). */
export function fenTurn(fen: string): PlayerColor {
  const fields = fen.trim().split(/\s+/);
  return fields[1] === 'b' ? 'b' : 'w';
}

/** Número do lance completo indicado no FEN (6.º campo). */
export function fenMoveNumber(fen: string): number {
  const fields = fen.trim().split(/\s+/);
  const value = Number(fields[5]);
  return Number.isFinite(value) && value > 0 ? Math.floor(value) : 1;
}

/** Limpa espaços extra de um FEN colado pelo utilizador. */
export function normalizeFen(fen: string): string {
  return fen.trim().replace(/\s+/g, ' ');
}

/** Mapa casa → letra da peça (maiúscula = brancas, minúscula = pretas), a partir de um FEN. */
export function parseFenPieces(fen: string): Record<string, string> {
  const placement = fen.trim().split(/\s+/)[0] ?? '';
  const rows = placement.split('/');
  const pieces: Record<string, string> = {};

  rows.forEach((row, rowIndex) => {
    const rank = 8 - rowIndex;
    if (rank < 1 || rank > 8) return;
    let fileIndex = 0;
    for (const char of row) {
      if (/\d/.test(char)) {
        fileIndex += Number(char);
        continue;
      }
      if (fileIndex >= 0 && fileIndex < 8) {
        const file = String.fromCharCode(97 + fileIndex);
        pieces[`${file}${rank}`] = char;
      }
      fileIndex += 1;
    }
  });

  return pieces;
}
