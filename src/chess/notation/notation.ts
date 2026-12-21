import type { PlayerColor, SavedMove } from '../../types/chess';

export type MoveRef = { san: string; index: number };

export type MovePair = {
  number: number;
  white?: MoveRef;
  black?: MoveRef;
};

const PIECE_NAMES: Record<string, string> = {
  p: 'peão',
  n: 'cavalo',
  b: 'bispo',
  r: 'torre',
  q: 'dama',
  k: 'rei',
};

/** Agrupa movimentos em pares (brancas / pretas), para o histórico. */
export function toMovePairs(moves: SavedMove[]): MovePair[] {
  const pairs: MovePair[] = [];
  moves.forEach((move, index) => {
    const side = moveSide(move, index);
    if (side === 'w') {
      pairs.push({ number: pairs.length + 1, white: { san: move.san, index } });
    } else {
      const last = pairs[pairs.length - 1];
      if (last && !last.black) {
        last.black = { san: move.san, index };
      } else {
        // Partida importada que começa com as pretas a jogar.
        pairs.push({ number: pairs.length + 1, black: { san: move.san, index } });
      }
    }
  });
  return pairs;
}

/**
 * Determina de quem é o movimento. Na importação de PGN com posição
 * personalizada, o primeiro movimento pode ser das pretas.
 */
function moveSide(move: SavedMove, index: number): PlayerColor {
  if (index === 0) {
    const turnField = move.fenAfter.split(' ')[1];
    // Depois do movimento, o turno passa para o outro lado.
    return turnField === 'w' ? 'b' : 'w';
  }
  return index % 2 === 0 ? 'w' : 'b';
}

function pieceKind(san: string): string {
  const first = san[0];
  if (first && first in PIECE_NAMES && first !== 'p') return first;
  return 'p';
}

/** Descrição legível de um movimento (derivada apenas da regra e da notação). */
export function describeMove(move: SavedMove, index: number): string {
  const side = moveSide(move, index) === 'w' ? 'brancas' : 'pretas';
  const kind = pieceKind(move.san);
  const castled = move.san.startsWith('O-O');

  if (castled) {
    return move.san.startsWith('O-O-O')
      ? `Roque grande das ${side}: o rei vai para c1/c8 e a torre para d1/d8.`
      : `Roque pequeno das ${side}: o rei vai para g1/g8 e a torre para f1/f8.`;
  }

  const parts: string[] = [];
  parts.push(`${PIECE_NAMES[kind][0].toUpperCase()}${PIECE_NAMES[kind].slice(1)} de ${move.from} para ${move.to}`);
  if (move.captured) {
    const capturedName = PIECE_NAMES[move.captured] ?? move.captured;
    parts.push(`captura ${capturedName === 'peão' ? 'um peão' : capturedName}`);
  }
  if (move.promotion) {
    parts.push(`promove a ${PIECE_NAMES[move.promotion]}`);
  }
  if (move.san.includes('+')) parts.push('dá xeque');
  if (move.san.includes('#')) parts.push('dá xeque-mate');

  return `${parts.join(', ')} (${side}).`;
}

/** Legenda curta da notação algébrica usada no histórico. */
export const NOTATION_HELP: { symbol: string; meaning: string }[] = [
  { symbol: 'Nf3', meaning: 'Movimento de peça: inicial da peça + casa de destino (N = cavalo).' },
  { symbol: 'exd5', meaning: 'Captura: a letra x indica que uma peça foi capturada.' },
  { symbol: 'e8=Q', meaning: 'Promoção de peão a dama (Q = dama, R = torre, B = bispo, N = cavalo).' },
  { symbol: 'O-O / O-O-O', meaning: 'Roque pequeno / roque grande.' },
  { symbol: '+ / #', meaning: 'Xeque / xeque-mate.' },
  { symbol: 'e.p.', meaning: 'Captura en passant (indicada no histórico quando aplicável).' },
];
