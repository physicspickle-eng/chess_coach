import { describe, expect, it } from 'vitest';
import { Chess, validateFen } from 'chess.js';
import { TACTIC_CATEGORIES, TACTIC_EXERCISES, exercisesByCategory } from './exercises';

describe('exercícios táticos', () => {
  it('todas as posições têm FEN válido, vez do lado certo e solução legal', () => {
    const ids = new Set<string>();
    for (const exercise of TACTIC_EXERCISES) {
      expect(ids.has(exercise.id)).toBe(false);
      ids.add(exercise.id);
      expect(validateFen(exercise.fen).ok).toBe(true);
      const chess = new Chess(exercise.fen);
      expect(chess.turn()).toBe(exercise.side);
      expect(exercise.objective.trim().length).toBeGreaterThan(0);
      expect(exercise.hints.length).toBeGreaterThanOrEqual(1);
      expect(exercise.explanation.trim().length).toBeGreaterThan(0);
      const move = chess.move(exercise.expected);
      expect(move.san).toBe(exercise.expected);

      // A solução completa (incluindo respostas do adversário) tem de ser legal.
      const line = exercise.solution ?? [exercise.expected];
      expect(line.length % 2).toBe(1);
      expect(line[0]).toBe(exercise.expected);
      const full = new Chess(exercise.fen);
      for (const san of line) {
        expect(full.move(san).san).toBe(san);
      }
    }
  });

  it('os mates em um dão xeque-mate', () => {
    for (const exercise of TACTIC_EXERCISES.filter((item) => item.category === 'Mate em um')) {
      const chess = new Chess(exercise.fen);
      chess.move(exercise.expected);
      expect(chess.isCheckmate()).toBe(true);
    }
  });

  it('o conjunto tem 200 exercícios, com puzzles reais da Lichess', () => {
    expect(TACTIC_EXERCISES).toHaveLength(200);
    const lichess = TACTIC_EXERCISES.filter((exercise) => exercise.id.startsWith('lichess-'));
    expect(lichess).toHaveLength(193);
    for (const exercise of lichess) {
      expect(exercise.source?.name).toContain('Lichess');
      expect(exercise.source?.url).toMatch(/^https:\/\/lichess\.org\/training\//);
      expect(exercise.source?.rating).toBeGreaterThanOrEqual(600);
      expect(exercise.solution?.length).toBeGreaterThanOrEqual(1);
      expect(exercise.hints.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('cada categoria com exercícios existe na lista de categorias', () => {
    const names = TACTIC_CATEGORIES.map((category) => category.name);
    for (const exercise of TACTIC_EXERCISES) {
      expect(names).toContain(exercise.category);
      expect(exercisesByCategory(exercise.category).length).toBeGreaterThan(0);
    }
  });
});
