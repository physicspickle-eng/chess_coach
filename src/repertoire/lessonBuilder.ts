import { Chess } from 'chess.js';
import type { PlayerColor } from '../types/chess';
import type { Lesson, LessonStep, QuizQuestion } from './types';

/**
 * Cria um passo a partir do histórico completo de jogadas (SAN) e da jogada esperada.
 * O histórico é validado pelo chess.js: uma sequência ilegal falha ao carregar o módulo.
 */
export function stepFromLine(
  id: string,
  moves: readonly string[],
  expected: string,
  prompt: string,
  hint: string,
  feedback: string,
): LessonStep {
  const chess = new Chess();
  for (const san of moves) chess.move(san);
  const fen = chess.fen();
  const played = chess.move(expected);
  return { id, fen, expected: played.san, prompt, hint, feedback };
}

/** Cria um passo a partir de uma posição concreta, validando as jogadas seguintes. */
export function stepFromFen(
  id: string,
  fen: string,
  moves: readonly string[],
  expected: string,
  prompt: string,
  hint: string,
  feedback: string,
): LessonStep {
  const chess = new Chess(fen);
  for (const san of moves) chess.move(san);
  const before = chess.fen();
  const played = chess.move(expected);
  return { id, fen: before, expected: played.san, prompt, hint, feedback };
}

/** Conteúdo adicional de um módulo: aprofunda a teoria, os passos e o teste. */
export type LessonExpansion = {
  theory?: string[];
  keyPoints?: string[];
  commonMistakes?: string[];
  steps?: LessonStep[];
  quiz?: QuizQuestion[];
};

const PIECE_NAMES: Record<string, string> = {
  p: 'peão',
  n: 'cavalo',
  b: 'bispo',
  r: 'torre',
  q: 'dama',
  k: 'rei',
};

type LineStepsOptions = {
  startFen?: string;
  prompt: string;
  theme?: string;
  /** Explicação específica para cada jogada do lado do curso, na ordem da linha. */
  notes?: readonly string[];
  firstStepNumber?: number;
};

/** Cria passos para todas as jogadas do lado do curso numa linha SAN validada. */
export function lineSteps(
  idPrefix: string,
  moves: readonly string[],
  side: PlayerColor,
  options: LineStepsOptions,
): LessonStep[] {
  const chess = new Chess(options.startFen);
  const steps: LessonStep[] = [];
  let userIndex = 0;
  const firstNumber = options.firstStepNumber ?? 1;

  for (const san of moves) {
    const turn = chess.turn() as PlayerColor;
    const fenBefore = chess.fen();
    let move;
    try {
      move = chess.move(san);
    } catch (error) {
      throw new Error(`Linha inválida em ${idPrefix}: ${san} (${(error as Error).message})`);
    }
    if (turn !== side) continue;

    const isCastle = move.flags.includes('k') || move.flags.includes('q');
    const isPromotion = move.flags.includes('p');
    const isCapture = Boolean(move.captured) || move.flags.includes('e');
    let hint: string;
    if (isCastle) {
      hint = move.flags.includes('k') ? 'Faz o roque curto, para o lado do rei.' : 'Faz o roque longo, para o lado da dama.';
    } else if (isPromotion) {
      hint = `Leva o peão até ${move.to} e promove.`;
    } else {
      hint = `Move o ${PIECE_NAMES[move.piece] ?? 'peão'} para ${move.to}${isCapture ? ' e captura.' : '.'}`;
    }
    const fallback = isCapture
      ? `${move.san}: captura e mantém a iniciativa.${options.theme ? ` ${options.theme}` : ''}`
      : isCastle
        ? `${move.san}: põe o rei em segurança e liga as torres.${options.theme ? ` ${options.theme}` : ''}`
        : move.piece === 'p'
          ? `${move.san}: ganha espaço e controla casas importantes.${options.theme ? ` ${options.theme}` : ''}`
          : `${move.san}: desenvolve a peça para uma casa ativa.${options.theme ? ` ${options.theme}` : ''}`;

    steps.push({
      id: `${idPrefix}-s${firstNumber + userIndex}`,
      fen: fenBefore,
      expected: move.san,
      prompt: options.prompt,
      hint,
      feedback: options.notes?.[userIndex] ?? fallback,
    });
    userIndex += 1;
  }
  return steps;
}

/** Junta o conteúdo extra de cada módulo ao conteúdo base, sem alterar os passos existentes. */
export function expandLessons(
  lessons: Lesson[],
  ...expansionRecords: Record<string, LessonExpansion>[]
): Lesson[] {
  return lessons.map((lesson) => {
    const extras = expansionRecords
      .map((record) => record[lesson.id])
      .filter((extra): extra is LessonExpansion => Boolean(extra));
    if (extras.length === 0) return lesson;
    const theory = extras.flatMap((extra) => extra.theory ?? []);
    const keyPoints = extras.flatMap((extra) => extra.keyPoints ?? []);
    const commonMistakes = extras.flatMap((extra) => extra.commonMistakes ?? []);
    const steps = extras.flatMap((extra) => extra.steps ?? []);
    const quiz = extras.flatMap((extra) => extra.quiz ?? []);
    return {
      ...lesson,
      theory: [...lesson.theory, ...theory],
      keyPoints: [...(lesson.keyPoints ?? []), ...keyPoints],
      commonMistakes: [...(lesson.commonMistakes ?? []), ...commonMistakes],
      steps: [...lesson.steps, ...steps],
      quiz: [...lesson.quiz, ...quiz],
    };
  });
}
