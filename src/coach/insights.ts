import { Chess } from 'chess.js';
import type { PlayerColor } from '../types/chess';

// ---------------------------------------------------------------------------
// Factos reais da posição para explicar uma jogada ao utilizador.
// Só usa dados verificáveis: peças no tabuleiro, regras e a linha do motor.
// ---------------------------------------------------------------------------

const PIECE_NAMES: Record<string, string> = {
  p: 'peão',
  n: 'cavalo',
  b: 'bispo',
  r: 'torre',
  q: 'dama',
  k: 'rei',
};

const PIECE_VALUES: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

type Square = Parameters<Chess['get']>[0];

function opposite(color: PlayerColor): PlayerColor {
  return color === 'w' ? 'b' : 'w';
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function joinWords(parts: string[]): string {
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0];
  return `${parts.slice(0, -1).join(', ')} e ${parts[parts.length - 1]}`;
}

function material(fen: string): Record<PlayerColor, number> {
  const totals: Record<PlayerColor, number> = { w: 0, b: 0 };
  const chess = new Chess(fen);
  for (const row of chess.board()) {
    for (const piece of row) {
      if (!piece) continue;
      totals[piece.color] += PIECE_VALUES[piece.type] ?? 0;
    }
  }
  return totals;
}

// ---------------------------------------------------------------------------
// O que a jogada fez concretamente
// ---------------------------------------------------------------------------

export type MoveEffect = {
  /** Frase em minúscula, sem ponto final. Ex.: "desenvolve o bispo de c1 para f4". */
  text: string;
  develops: boolean;
  castle: boolean;
  central: boolean;
  capture: boolean;
  /** Coloca uma peça na borda do tabuleiro (cavalo em a/h). */
  edge: boolean;
  /** Peça já ativa que volta para trás, ou para a zona inicial. */
  retreat: boolean;
};

export function describeMove(
  fenBefore: string,
  move: { from: string; to: string; promotion?: string; san: string },
  mover: PlayerColor,
): MoveEffect | null {
  let chess: Chess;
  try {
    chess = new Chess(fenBefore);
  } catch {
    return null;
  }
  const piece = chess.get(move.from as Square);
  if (!piece) return null;
  let applied;
  try {
    applied = chess.move({ from: move.from, to: move.to, promotion: move.promotion });
  } catch {
    return null;
  }
  const san = applied.san;
  const parts: string[] = [];
  let develops = false;
  let castle = false;
  let central = false;
  let edge = false;
  let retreat = false;
  const capture = Boolean(applied.captured);
  const capturedName = applied.captured
    ? applied.captured === 'p'
      ? 'um peão'
      : `o ${PIECE_NAMES[applied.captured]}`
    : '';

  if (san.startsWith('O-O-O') || san.startsWith('O-O')) {
    castle = true;
    parts.push(san.startsWith('O-O-O') ? 'faz o roque grande' : 'faz o roque pequeno');
    parts.push('tira o rei do centro e liga as torres');
  } else if (piece.type === 'p') {
    if (capture) {
      parts.push(`o peão de ${move.from} captura ${capturedName} em ${move.to}`);
    } else {
      const targetRank = Number(move.to[1]);
      const centralTarget = mover === 'w' ? targetRank === 4 : targetRank === 5;
      const centralFile = move.to[0] === 'd' || move.to[0] === 'e';
      if (centralTarget && centralFile) {
        central = true;
        parts.push(`avança o peão de ${move.from} para ${move.to} e ocupa o centro`);
      } else {
        parts.push(`avança o peão de ${move.from} para ${move.to}`);
      }
    }
  } else {
    const homeRank = mover === 'w' ? '1' : '8';
    const fromHome = move.from[1] === homeRank;
    const toHome = move.to[1] === homeRank;
    const name = PIECE_NAMES[piece.type];
    if ((piece.type === 'n' || piece.type === 'b') && fromHome) {
      develops = true;
      parts.push(`desenvolve o ${name} de ${move.from} para ${move.to}`);
    } else if (toHome) {
      retreat = true;
      parts.push(`recua o ${name} de ${move.from} para ${move.to}, para a zona inicial`);
    } else if (toHome === false && !fromHome && piece.type !== 'q') {
      retreat = true;
      parts.push(`move outra vez o ${name} de ${move.from} para ${move.to}`);
    } else {
      parts.push(`move o ${name} de ${move.from} para ${move.to}`);
    }
    if (piece.type === 'n' && (move.to[0] === 'a' || move.to[0] === 'h')) {
      edge = true;
      parts.push('coloca o cavalo na borda, onde controla menos casas');
    }
    if (capture) parts.push(`captura ${capturedName}`);
  }

  if (chess.isCheckmate()) parts.push('dá xeque-mate');
  else if (chess.isCheck()) parts.push('dá xeque');

  return { text: joinWords(parts), develops, castle, central, capture, edge, retreat };
}

// ---------------------------------------------------------------------------
// Desenvolvimento da posição
// ---------------------------------------------------------------------------

export type DevelopmentState = {
  undeveloped: string[];
  kingStatus: 'home' | 'castled' | 'moved';
  /** Frase sem "Desenvolvimento:" e sem ponto final. */
  sentence: string;
};

export function developmentState(fen: string, side: PlayerColor): DevelopmentState | null {
  let chess: Chess;
  try {
    chess = new Chess(fen);
  } catch {
    return null;
  }
  const home =
    side === 'w'
      ? [
          { square: 'b1', type: 'n' },
          { square: 'g1', type: 'n' },
          { square: 'c1', type: 'b' },
          { square: 'f1', type: 'b' },
        ]
      : [
          { square: 'b8', type: 'n' },
          { square: 'g8', type: 'n' },
          { square: 'c8', type: 'b' },
          { square: 'f8', type: 'b' },
        ];
  const undeveloped: string[] = [];
  for (const item of home) {
    const piece = chess.get(item.square as Square);
    if (piece && piece.type === item.type && piece.color === side) {
      undeveloped.push(`o ${PIECE_NAMES[item.type]} de ${item.square}`);
    }
  }
  let kingSquare: string | null = null;
  for (const row of chess.board()) {
    for (const piece of row) {
      if (piece && piece.type === 'k' && piece.color === side) kingSquare = piece.square;
    }
  }
  const startSquare = side === 'w' ? 'e1' : 'e8';
  const castleSquares = side === 'w' ? ['g1', 'c1'] : ['g8', 'c8'];
  const kingStatus: DevelopmentState['kingStatus'] =
    kingSquare === startSquare ? 'home' : kingSquare && castleSquares.includes(kingSquare) ? 'castled' : 'moved';
  const minors =
    undeveloped.length === 0
      ? 'todas as peças menores estão desenvolvidas'
      : `ainda tens ${joinWords(undeveloped)} por desenvolver`;
  const king =
    kingStatus === 'home'
      ? 'o rei ainda está no centro'
      : kingStatus === 'castled'
        ? 'o rei já está em roque'
        : 'o rei já saiu da casa inicial';
  return { undeveloped, kingStatus, sentence: `${minors}; ${king}` };
}

// ---------------------------------------------------------------------------
// Perda de material na linha principal do Stockfish
// ---------------------------------------------------------------------------

export type MaterialEvidence = {
  /** Pontos de material perdidos por quem jogou no fim da linha do motor. */
  loss: number;
  /** Linha em SAN, desde a posição depois da jogada. */
  line: string[];
  /** Início da linha, até à primeira captura do adversário. */
  prefix: string;
  /** Peça ganha pelo adversário. Ex.: "o bispo em c7". */
  captured: string | null;
};

export function materialEvidence(
  fenAfter: string,
  pvUci: string[],
  mover: PlayerColor,
): MaterialEvidence | null {
  if (pvUci.length === 0) return null;
  let chess: Chess;
  try {
    chess = new Chess(fenAfter);
  } catch {
    return null;
  }
  const start = material(fenAfter);
  const startDiff = start[mover] - start[opposite(mover)];
  const line: string[] = [];
  let prefix = '';
  let captured: string | null = null;
  let endDiff = startDiff;

  for (let index = 0; index < pvUci.length; index += 1) {
    const uci = pvUci[index];
    const from = uci.slice(0, 2);
    const to = uci.slice(2, 4);
    const promotion = uci[4];
    let applied;
    try {
      applied = chess.move({ from, to, promotion });
    } catch {
      break;
    }
    line.push(applied.san);
    // A primeira jogada da linha é do adversário; as seguintes alternam.
    const plyMover = index % 2 === 0 ? opposite(mover) : mover;
    if (plyMover === opposite(mover) && applied.captured && captured === null) {
      captured = applied.captured === 'p' ? `um peão em ${to}` : `o ${PIECE_NAMES[applied.captured]} em ${to}`;
      prefix = line.join(' ');
    }
    const totals = material(chess.fen());
    endDiff = totals[mover] - totals[opposite(mover)];
  }

  const loss = startDiff - endDiff;
  if (loss <= 0) return null;
  return { loss, line, prefix: prefix || line.join(' '), captured };
}

// ---------------------------------------------------------------------------
// Peças atacadas e sem defesa suficiente
// ---------------------------------------------------------------------------

export function loosePieces(fen: string, owner: PlayerColor): string[] {
  let chess: Chess;
  try {
    chess = new Chess(fen);
  } catch {
    return [];
  }
  const enemy = opposite(owner);
  const result: string[] = [];
  for (const row of chess.board()) {
    for (const piece of row) {
      if (!piece || piece.color !== owner) continue;
      const value = PIECE_VALUES[piece.type] ?? 0;
      if (value < 3) continue;
      const attackers = chess.attackers(piece.square, enemy);
      if (attackers.length === 0) continue;
      const defenders = chess.attackers(piece.square, owner);
      const cheapest = Math.min(
        ...attackers.map((square) => PIECE_VALUES[chess.get(square as Square)?.type ?? 'p'] ?? 99),
      );
      if (defenders.length === 0) {
        result.push(`${PIECE_NAMES[piece.type]} em ${piece.square}, sem defesa`);
      } else if (cheapest < value) {
        result.push(`${PIECE_NAMES[piece.type]} em ${piece.square}, atacado por uma peça de menor valor`);
      }
    }
  }
  return result;
}

/** Peças do adversário que ficam ameaçadas (ataque rentável ou peça sem defesa). */
export function attackedTargets(fen: string, attacker: PlayerColor): string[] {
  return loosePieces(fen, opposite(attacker)).map((text) => text.replace(/,.*$/, ''));
}

/** Aplica uma jogada e devolve o FEN resultante, ou null se for ilegal. */
export function fenAfterMove(
  fenBefore: string,
  move: { from: string; to: string; promotion?: string },
): string | null {
  try {
    const chess = new Chess(fenBefore);
    chess.move({ from: move.from, to: move.to, promotion: move.promotion });
    return chess.fen();
  } catch {
    return null;
  }
}

export { capitalize as capitalizeSentence };
