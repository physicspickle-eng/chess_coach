import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { destroyDb, getDb } from './db';
import {
  REVIEW_INTERVALS_MS,
  clearTacticsProgress,
  computeTacticsStats,
  loadTacticsProgress,
  nextTacticEntry,
  recordTacticResult,
} from './tacticsRepository';

beforeEach(async () => {
  await destroyDb();
});

afterEach(async () => {
  await destroyDb();
});

describe('progresso dos exercícios táticos', () => {
  it('acertar avança a escada de revisão e falhar repõe a revisão para agora', () => {
    const now = 1_000_000;
    expect(nextTacticEntry(undefined, false, now)).toEqual({
      attempts: 1,
      correct: 0,
      solved: false,
      lastAttemptAt: now,
      dueAt: now,
      intervalIndex: 0,
    });

    const first = nextTacticEntry(undefined, true, now);
    expect(first.solved).toBe(true);
    expect(first.dueAt).toBe(now + REVIEW_INTERVALS_MS[0]);

    const second = nextTacticEntry(first, true, now + 10);
    expect(second.intervalIndex).toBe(2);
    expect(second.dueAt).toBe(now + 10 + REVIEW_INTERVALS_MS[1]);

    const failed = nextTacticEntry(second, false, now + 20);
    expect(failed.solved).toBe(false);
    expect(failed.dueAt).toBe(now + 20);
    expect(failed.attempts).toBe(3);
    expect(failed.correct).toBe(2);
  });

  it('guarda tentativas no IndexedDB e limpa o progresso', async () => {
    await recordTacticResult('mate-back-rank', false);
    const progress = await recordTacticResult('mate-back-rank', true);
    const entry = progress['mate-back-rank'];
    expect(entry.solved).toBe(true);
    expect(entry.attempts).toBe(2);
    expect(entry.correct).toBe(1);
    expect((await loadTacticsProgress())['mate-back-rank'].solved).toBe(true);

    await clearTacticsProgress();
    expect(await loadTacticsProgress()).toEqual({});
  });

  it('calcula estatísticas reais e ignora dados corrompidos', async () => {
    const now = 5_000_000;
    const stats = computeTacticsStats(
      {
        a: { attempts: 2, correct: 1, solved: true, lastAttemptAt: 1, dueAt: now + 1000, intervalIndex: 1 },
        b: { attempts: 1, correct: 0, solved: false, lastAttemptAt: 1, dueAt: now - 1, intervalIndex: 0 },
      },
      ['a', 'b', 'c'],
      now,
    );
    expect(stats).toMatchObject({
      total: 3,
      attempted: 2,
      solved: 1,
      attempts: 3,
      correct: 1,
      accuracy: 33,
      dueNow: 1,
    });
    // 'a' teve uma falha antes de ser resolvido; 'b' ainda não está resolvido.
    expect(stats.hardIds).toEqual(['a', 'b']);
    expect(stats.solvedIds).toEqual(['a']);

    const database = await getDb();
    await database.put('kv', { a: { lixo: true } }, 'tactics-progress');
    expect(await loadTacticsProgress()).toEqual({});
  });
});
