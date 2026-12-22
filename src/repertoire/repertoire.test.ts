import { describe, expect, it } from 'vitest';
import { Chess, validateFen } from 'chess.js';
import { COURSES, allLessons, lessonHref } from './courses';

describe('cursos do repertório (London, Caro-Kann e Slav)', () => {
  it('cada curso cobre os módulos do currículo, pela mesma ordem e com os mesmos títulos', () => {
    for (const course of COURSES) {
      expect(course.lessons.length).toBeGreaterThanOrEqual(4);
      expect(course.lessons.map((lesson) => lesson.id)).toEqual(course.modules.map((module) => module.id));
      expect(course.lessons.map((lesson) => lesson.title)).toEqual(course.modules.map((module) => module.title));
      expect(course.lessons.map((lesson) => lesson.number)).toEqual(
        course.modules.map((_module, index) => index + 1),
      );
    }
  });

  it('todas as posições têm FEN válido, vez do lado do curso e jogada esperada legal', () => {
    const stepIds = new Set<string>();
    for (const lesson of allLessons()) {
      expect(lesson.side === 'w' || lesson.side === 'b').toBe(true);
      expect(lesson.theory.length).toBeGreaterThanOrEqual(5);
      expect(lesson.steps.length).toBeGreaterThanOrEqual(8);
      expect(lesson.keyPoints?.length ?? 0).toBeGreaterThanOrEqual(4);
      expect(lesson.commonMistakes?.length ?? 0).toBeGreaterThanOrEqual(3);
      for (const step of lesson.steps) {
        expect(stepIds.has(step.id)).toBe(false);
        stepIds.add(step.id);
        expect(validateFen(step.fen).ok).toBe(true);
        const chess = new Chess(step.fen);
        expect(chess.turn()).toBe(lesson.side);
        expect(step.prompt.trim().length).toBeGreaterThan(0);
        expect(step.hint.trim().length).toBeGreaterThan(0);
        expect(step.feedback.trim().length).toBeGreaterThan(0);
        const move = chess.move(step.expected);
        expect(move.san).toBe(step.expected);
      }
    }
  });

  it('cada módulo tem um tabuleiro ilustrativo com passo real, legenda e casas válidas', () => {
    for (const lesson of allLessons()) {
      expect(lesson.theoryBoard).toBeDefined();
      const board = lesson.theoryBoard!;
      const step = lesson.steps.find((item) => item.id === board.stepId);
      expect(step).toBeDefined();
      expect(board.caption.trim().length).toBeGreaterThan(0);
      for (const square of board.highlight ?? []) {
        expect(square).toMatch(/^[a-h][1-8]$/);
      }
      const chess = new Chess(step!.fen);
      chess.move(step!.expected);
      expect(validateFen(chess.fen()).ok).toBe(true);
    }
  });

  it('todos os testes de compreensão têm perguntas válidas e uma única resposta certa', () => {
    for (const lesson of allLessons()) {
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

  it('os links dos módulos usam o curso certo', () => {
    expect(lessonHref('london', 'london-m1')).toBe('/aprender?modulo=london-m1');
    expect(lessonHref('caro-kann', 'caro-kann-m1')).toBe('/aprender?curso=caro-kann&modulo=caro-kann-m1');
    expect(lessonHref('slav', 'slav-m1')).toBe('/aprender?curso=slav&modulo=slav-m1');
  });
});
