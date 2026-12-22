import { describe, expect, it } from 'vitest';
import { Chess, validateFen } from 'chess.js';
import { LONDON_LESSONS } from './lessons';
import { LONDON_MODULES } from './curriculum';

describe('conteúdo das lições do London System', () => {
  it('cobre os 12 módulos do currículo, pela mesma ordem e com os mesmos títulos', () => {
    expect(LONDON_LESSONS).toHaveLength(12);
    expect(LONDON_LESSONS.map((lesson) => lesson.id)).toEqual(LONDON_MODULES.map((module) => module.id));
    expect(LONDON_LESSONS.map((lesson) => lesson.title)).toEqual(LONDON_MODULES.map((module) => module.title));
    expect(LONDON_LESSONS.map((lesson) => lesson.number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  });

  it('todas as posições têm FEN válido, vez das brancas e jogada esperada legal', () => {
    const stepIds = new Set<string>();
    for (const lesson of LONDON_LESSONS) {
      expect(lesson.theory.length).toBeGreaterThanOrEqual(5);
      expect(lesson.steps.length).toBeGreaterThanOrEqual(8);
      expect(lesson.keyPoints?.length ?? 0).toBeGreaterThanOrEqual(4);
      expect(lesson.commonMistakes?.length ?? 0).toBeGreaterThanOrEqual(3);
      for (const step of lesson.steps) {
        expect(stepIds.has(step.id)).toBe(false);
        stepIds.add(step.id);
        expect(validateFen(step.fen).ok).toBe(true);
        const chess = new Chess(step.fen);
        expect(chess.turn()).toBe('w');
        expect(step.prompt.trim().length).toBeGreaterThan(0);
        expect(step.hint.trim().length).toBeGreaterThan(0);
        expect(step.feedback.trim().length).toBeGreaterThan(0);
        const move = chess.move(step.expected);
        expect(move.san).toBe(step.expected);
      }
    }
  });

  it('todos os testes de compreensão têm perguntas válidas e uma única resposta certa', () => {
    for (const lesson of LONDON_LESSONS) {
      expect(lesson.quiz.length).toBeGreaterThanOrEqual(3);
      for (const question of lesson.quiz) {
        expect(question.options.length).toBeGreaterThanOrEqual(2);
        expect(new Set(question.options).size).toBe(question.options.length);
        expect(Number.isInteger(question.answer)).toBe(true);
        expect(question.answer).toBeGreaterThanOrEqual(0);
        expect(question.answer).toBeLessThan(question.options.length);
        expect(question.explanation.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
