import { Chess } from 'chess.js';
import type { PlayerColor } from '../types/chess';

/** Avaliação do Stockfish, na perspetiva do lado que tem de jogar. */
export type EngineScore = { type: 'cp' | 'mate'; value: number };

/** Jogada em notação UCI (ex.: e2e4, e7e8q). */
export type EngineMove = { from: string; to: string; promotion?: string };

export type EngineInfo = {
  depth: number | null;
  multipv: number;
  score: EngineScore | null;
  pv: string[];
};

const UCI_MOVE = /^[a-h][1-8][a-h][1-8][qrbn]?$/;

function toInt(token: string | undefined): number | null {
  if (token === undefined) return null;
  const value = Number(token);
  return Number.isInteger(value) ? value : null;
}

/** Lê uma linha `info` do protocolo UCI. Devolve null para linhas sem dados úteis. */
export function parseInfoLine(line: string): EngineInfo | null {
  if (!line.startsWith('info ') || line.startsWith('info string')) return null;
  const tokens = line.trim().split(/\s+/);
  let depth: number | null = null;
  let multipv = 1;
  let score: EngineScore | null = null;
  let pv: string[] = [];

  for (let i = 1; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (token === 'depth') {
      depth = toInt(tokens[i + 1]);
      i += 1;
    } else if (token === 'multipv') {
      multipv = toInt(tokens[i + 1]) ?? 1;
      i += 1;
    } else if (token === 'score') {
      const kind = tokens[i + 1];
      const value = toInt(tokens[i + 2]);
      if ((kind === 'cp' || kind === 'mate') && value !== null) {
        score = { type: kind, value };
      }
      i += 2;
    } else if (token === 'pv') {
      pv = tokens.slice(i + 1).filter((move) => UCI_MOVE.test(move));
      break;
    }
  }

  if (score === null && pv.length === 0) return null;
  return { depth, multipv, score, pv };
}

/** Lê a linha `bestmove` do protocolo UCI. Devolve null se não houver jogada. */
export function parseBestMove(line: string): EngineMove | null {
  if (!line.startsWith('bestmove')) return null;
  const token = line.trim().split(/\s+/)[1];
  if (!token || !UCI_MOVE.test(token)) return null;
  return {
    from: token.slice(0, 2),
    to: token.slice(2, 4),
    promotion: token[4],
  };
}

/** Converte a avaliação (lado a jogar) para a perspetiva das casas brancas. */
export function whitePerspective(score: EngineScore, turn: PlayerColor): EngineScore {
  if (turn === 'w') return score;
  return { type: score.type, value: -score.value };
}

/** Texto curto da avaliação, na perspetiva recebida. Ex.: "+0.35", "-M3". */
export function formatScore(score: EngineScore): string {
  if (score.type === 'mate') {
    if (score.value === 0) return 'M0';
    return score.value > 0 ? `M${score.value}` : `-M${Math.abs(score.value)}`;
  }
  const pawns = Math.abs(score.value) / 100;
  const sign = score.value > 0 ? '+' : score.value < 0 ? '-' : '';
  return `${sign}${pawns.toFixed(2)}`;
}

/** Converte uma linha principal UCI em SAN, a partir da posição indicada. */
export function pvToSan(fen: string, pv: string[]): string[] {
  let chess: Chess;
  try {
    chess = new Chess(fen);
  } catch {
    return [];
  }
  const result: string[] = [];
  for (const uci of pv) {
    const move = parseBestMove(`bestmove ${uci}`);
    if (!move) break;
    try {
      const applied = chess.move({ from: move.from, to: move.to, promotion: move.promotion });
      result.push(applied.san);
    } catch {
      break;
    }
  }
  return result;
}
