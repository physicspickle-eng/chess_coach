import { Chess } from 'chess.js';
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

/** Junta o conteúdo extra de cada módulo ao conteúdo base, sem alterar os passos existentes. */
export function expandLessons(lessons: Lesson[], expansions: Record<string, LessonExpansion>): Lesson[] {
  return lessons.map((lesson) => {
    const extra = expansions[lesson.id];
    if (!extra) return lesson;
    return {
      ...lesson,
      theory: [...lesson.theory, ...(extra.theory ?? [])],
      keyPoints: [...(lesson.keyPoints ?? []), ...(extra.keyPoints ?? [])],
      commonMistakes: [...(lesson.commonMistakes ?? []), ...(extra.commonMistakes ?? [])],
      steps: [...lesson.steps, ...(extra.steps ?? [])],
      quiz: [...lesson.quiz, ...(extra.quiz ?? [])],
    };
  });
}
