import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { COURSE_LINES, matchOpeningLines } from './lines';
import type { CourseId } from './courses';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

describe('linhas teóricas estudadas', () => {
  it('todas as linhas são legais e aprofundam a abertura', () => {
    for (const courseId of Object.keys(COURSE_LINES) as CourseId[]) {
      const lines = COURSE_LINES[courseId];
      expect(lines.length).toBeGreaterThanOrEqual(12);
      const ids = new Set<string>();
      for (const line of lines) {
        expect(ids.has(line.id)).toBe(false);
        ids.add(line.id);
        expect(line.name.trim().length).toBeGreaterThan(0);
        expect(line.summary.trim().length).toBeGreaterThan(0);
        expect(line.moves.length).toBeGreaterThanOrEqual(10);
        const chess = new Chess(START);
        for (const san of line.moves) {
          expect(chess.move(san).san).toBe(san);
        }
      }
    }
  });

  it('reconhece o prefixo da linha e marca a linha completa', () => {
    const line = COURSE_LINES.london[0];
    const partial = matchOpeningLines('london', line.moves.slice(0, 5));
    expect(partial.covered).toBe(true);
    expect(partial.currentLine?.id).toBe(line.id);
    expect(partial.currentNextMove).toBe(line.moves[5]);
    expect(partial.completedLines.some((item) => item.id === line.id)).toBe(false);

    const full = matchOpeningLines('london', line.moves);
    expect(full.completedLines.some((item) => item.id === line.id)).toBe(true);
    expect(full.currentLine?.id).toBe(line.id);
  });

  it('marca como coberto um desvio que não segue nenhuma linha estudada', () => {
    expect(matchOpeningLines('london', ['a3']).covered).toBe(false);
    expect(matchOpeningLines('london', ['d4', 'Nc6']).covered).toBe(false);
  });
});
