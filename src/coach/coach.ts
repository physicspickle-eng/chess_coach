import { Chess } from 'chess.js';
import type { EngineAnalysis } from '../engine/engine';
import type { EngineMove, EngineScore } from '../engine/uci';
import { pvToSan, whitePerspective } from '../engine/uci';
import { fenError } from '../chess/rules/chessGame';
import type { PlayerColor } from '../types/chess';
import type { PlayerLevel } from '../types/settings';

export type MoveQuality = 'best' | 'good' | 'inaccuracy' | 'mistake' | 'blunder';

export type CoachInput = {
  fenBefore: string;
  san: string;
  from: string;
  to: string;
  promotion?: string;
  mover: PlayerColor;
  level: PlayerLevel;
  /** Análise do Stockfish da posição antes da jogada (lado a jogar = quem jogou). */
  before: EngineAnalysis;
  /** Análise do Stockfish da posição depois da jogada (lado a jogar = adversário). */
  after: EngineAnalysis;
};

export type CoachArrow = { from: string; to: string; kind: 'played' | 'better' };

export type MoveExplanation = {
  quality: MoveQuality;
  qualityLabel: string;
  /** Perda de avaliação em centipeões, na perspetiva de quem jogou (0 se não houve perda). */
  lossCp: number;
  /** Avaliação antes e depois, na perspetiva das casas brancas. */
  evalBeforeWhite: EngineScore | null;
  evalAfterWhite: EngineScore | null;
  immediate: string;
  strategic: string;
  consequence: string;
  alternative: string | null;
  bestMoveSan: string | null;
  arrows: CoachArrow[];
};

/**
 * Limites de classificação (em centipeões de perda de avaliação):
 * - melhor jogada: coincide com a melhor jogada do Stockfish;
 * - boa: perda até 20;
 * - imprecisão: perda até 50;
 * - erro: perda até 150;
 * - erro grave: perda superior a 150.
 */
export const QUALITY_THRESHOLDS = { good: 20, inaccuracy: 50, mistake: 150 } as const;

export const QUALITY_LABELS: Record<MoveQuality, string> = {
  best: 'Melhor jogada',
  good: 'Boa jogada',
  inaccuracy: 'Imprecisão',
  mistake: 'Erro',
  blunder: 'Erro grave',
};

const PIECE_NAMES: Record<string, string> = {
  p: 'peão',
  n: 'cavalo',
  b: 'bispo',
  r: 'torre',
  q: 'dama',
  k: 'rei',
};

const MATE_CP = 10_000;

function toCp(score: EngineScore | null): number | null {
  if (!score) return null;
  if (score.type === 'cp') return score.value;
  if (score.value > 0) return MATE_CP;
  if (score.value < 0) return -MATE_CP;
  return 0;
}

function negate(score: EngineScore | null): EngineScore | null {
  if (!score) return null;
  return { type: score.type, value: -score.value };
}

function sameMove(a: EngineMove | null, b: { from: string; to: string; promotion?: string }): boolean {
  if (!a) return false;
  if (a.from !== b.from || a.to !== b.to) return false;
  return (a.promotion ?? '') === (b.promotion ?? '');
}

/** Classifica uma jogada pela perda de avaliação real do motor. */
export function classifyMove(
  before: EngineAnalysis,
  after: EngineAnalysis,
  played: { from: string; to: string; promotion?: string },
): { quality: MoveQuality; lossCp: number } {
  if (sameMove(before.bestMove, played)) return { quality: 'best', lossCp: 0 };

  // `before.score` é da perspetiva de quem jogou; `after.score` é do adversário.
  const beforeCp = toCp(before.score);
  const afterCp = toCp(negate(after.score));
  const lossCp = beforeCp !== null && afterCp !== null ? Math.max(0, beforeCp - afterCp) : 0;

  let quality: MoveQuality = 'good';
  if (lossCp > QUALITY_THRESHOLDS.mistake) quality = 'blunder';
  else if (lossCp > QUALITY_THRESHOLDS.inaccuracy) quality = 'mistake';
  else if (lossCp > QUALITY_THRESHOLDS.good) quality = 'inaccuracy';
  return { quality, lossCp };
}

const SAN_PIECE_KINDS: Record<string, string> = { N: 'n', B: 'b', R: 'r', Q: 'q', K: 'k' };

function pieceKind(san: string): string {
  const first = san[0];
  return (first && SAN_PIECE_KINDS[first]) || 'p';
}

function isBackRank(square: string, color: PlayerColor): boolean {
  const rank = square[1];
  return color === 'w' ? rank === '1' : rank === '8';
}

function isCentralPawnMove(mover: PlayerColor, kind: string, from: string, to: string): boolean {
  if (kind !== 'p') return false;
  const fromFile = from[0];
  const toFile = to[0];
  if (fromFile !== toFile) return false;
  if (fromFile !== 'd' && fromFile !== 'e') return false;
  const targetRank = Number(to[1]);
  return mover === 'w' ? targetRank === 4 : targetRank === 5;
}

function isOpenFile(fenBefore: string, to: string): boolean {
  const file = to[0];
  // Verifica se existe algum peão nessa coluna.
  const ranks = fenBefore.split(' ')[0].split('/');
  for (const rankRow of ranks) {
    let fileIndex = 0;
    for (const char of rankRow) {
      if (/\d/.test(char)) {
        fileIndex += Number(char);
        continue;
      }
      if ('abcdefgh'[fileIndex] === file && (char === 'p' || char === 'P')) return false;
      fileIndex += 1;
    }
  }
  return true;
}

function describeImmediate(input: CoachInput, beforeChess: Chess, afterChess: Chess): string {
  const kind = pieceKind(input.san);
  const pieceName = PIECE_NAMES[kind];
  const side = input.mover === 'w' ? 'brancas' : 'pretas';

  if (input.san.startsWith('O-O-O')) return `As ${side} fazem o roque grande. O rei fica em c1/c8 e a torre em d1/d8.`;
  if (input.san.startsWith('O-O')) return `As ${side} fazem o roque pequeno. O rei fica em g1/g8 e a torre em f1/f8.`;

  const parts: string[] = [];
  if (kind === 'p') {
    parts.push(describePawnMove(input, pieceName, side));
  } else {
    parts.push(`${capitalize(pieceName)} de ${input.from} para ${input.to}.`);
  }
  if (input.san.includes('x')) {
    // Captura: descobre o tipo capturado comparando o material antes e depois.
    const captured = capturedPieceName(beforeChess, afterChess);
    if (captured) parts.push(`Captura ${captured === 'peão' ? 'um peão' : `o ${captured}`}.`);
  }
  if (input.promotion) {
    parts.push(`O peão promove a ${PIECE_NAMES[input.promotion] ?? input.promotion}.`);
  }
  if (afterChess.isCheckmate()) parts.push('É xeque-mate.');
  else if (afterChess.isCheck()) parts.push('Dá xeque.');
  return parts.join(' ');
}

function describePawnMove(input: CoachInput, _pieceName: string, _side: string): string {
  const capture = input.from[0] !== input.to[0];
  if (capture) return `O peão de ${input.from} captura em ${input.to}.`;
  return `O peão de ${input.from} avança para ${input.to}.`;
}

function capturedPieceName(beforeChess: Chess, afterChess: Chess): string | null {
  const count = (chess: Chess) => {
    const totals: Record<string, number> = { p: 0, n: 0, b: 0, r: 0, q: 0 };
    for (const row of chess.board()) {
      for (const piece of row) {
        if (piece && piece.type in totals) totals[piece.type] += 1;
      }
    }
    return totals;
  };
  const before = count(beforeChess);
  const after = count(afterChess);
  for (const type of ['q', 'r', 'b', 'n', 'p']) {
    if (after[type] < before[type]) return PIECE_NAMES[type];
  }
  return null;
}

function describeStrategic(input: CoachInput, beforeChess: Chess): string {
  const kind = pieceKind(input.san);
  const mover = input.mover;

  if (input.san.startsWith('O-O')) {
    return 'Objetivo estratégico: pôr o rei em segurança e ligar as torres para o meio-jogo.';
  }
  if (input.promotion) {
    return 'Objetivo estratégico: transformar um peão avançado numa peça decisiva.';
  }
  if (isCentralPawnMove(mover, kind, input.from, input.to)) {
    return 'Objetivo estratégico: ocupar o centro e abrir caminho para as peças.';
  }
  if ((kind === 'n' || kind === 'b') && isBackRank(input.from, mover)) {
    return 'Objetivo estratégico: desenvolver uma peça para uma casa ativa.';
  }
  if (kind === 'r' && isOpenFile(beforeChess.fen(), input.to)) {
    return 'Objetivo estratégico: colocar a torre numa coluna aberta.';
  }
  if (kind === 'q') {
    return 'Objetivo estratégico: ativar a dama para apoiar o plano das outras peças.';
  }
  return 'Objetivo estratégico: melhorar a posição das peças e preparar o plano seguinte.';
}

function formatWhiteScore(score: EngineScore | null): string {
  if (!score) return 'sem avaliação';
  if (score.type === 'mate') {
    const side = score.value > 0 ? 'as brancas' : 'as pretas';
    return `xeque-mate forçado para ${side} em ${Math.abs(score.value)}`;
  }
  const pawns = score.value / 100;
  const sign = score.value > 0 ? '+' : '';
  return `${sign}${pawns.toFixed(2)}`;
}

function describeConsequence(input: CoachInput): string {
  const beforeWhite = input.before.score ? whitePerspective(input.before.score, input.mover) : null;
  const afterWhite = input.after.score
    ? whitePerspective(input.after.score, input.mover === 'w' ? 'b' : 'w')
    : null;
  const beforeText = formatWhiteScore(beforeWhite);
  const afterText = formatWhiteScore(afterWhite);
  return `Resultado no Stockfish (perspetiva das brancas): antes ${beforeText}, depois ${afterText}.`;
}

function pvLength(level: PlayerLevel): number {
  if (level === 'beginner') return 2;
  if (level === 'intermediate') return 3;
  return 5;
}

/** Constrói a explicação pedagógica de uma jogada a partir de dados reais do motor. */
export function explainMove(input: CoachInput): MoveExplanation {
  const { quality, lossCp } = classifyMove(
    input.before,
    input.after,
    { from: input.from, to: input.to, promotion: input.promotion },
  );

  const beforeChess = new Chess(input.fenBefore);
  const afterChess = new Chess(beforeChess.fen());
  afterChess.move({ from: input.from, to: input.to, promotion: input.promotion });

  const pvSan = pvToSan(input.fenBefore, input.before.pv);
  const bestMoveSan = pvSan[0] ?? null;
  const beforeWhite = input.before.score ? whitePerspective(input.before.score, input.mover) : null;
  const afterWhite = input.after.score
    ? whitePerspective(input.after.score, input.mover === 'w' ? 'b' : 'w')
    : null;

  const immediate = describeImmediate(input, beforeChess, afterChess);
  const strategic = describeStrategic(input, beforeChess);
  const consequence = describeConsequence(input);

  let alternative: string | null = null;
  const playedBest = quality === 'best';
  if (!playedBest && input.before.bestMove && bestMoveSan) {
    const line = pvSan.slice(0, pvLength(input.level));
    const lineText = line.length > 1 ? ` Linha principal: ${line.join(' ')}.` : '';
    alternative = `O Stockfish preferia ${bestMoveSan}.${lineText}`;
  }

  const arrows: CoachArrow[] = [{ from: input.from, to: input.to, kind: 'played' }];
  if (!playedBest && input.before.bestMove) {
    arrows.push({
      from: input.before.bestMove.from,
      to: input.before.bestMove.to,
      kind: 'better',
    });
  }

  return {
    quality,
    qualityLabel: QUALITY_LABELS[quality],
    lossCp,
    evalBeforeWhite: beforeWhite,
    evalAfterWhite: afterWhite,
    immediate,
    strategic,
    consequence,
    alternative,
    bestMoveSan,
    arrows,
  };
}

/** Valida que um FEN pode ser explicado; devolve null se for válido. */
export function coachFenError(fen: string): string | null {
  return fenError(fen);
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
