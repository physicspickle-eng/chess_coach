import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { destroyDb, getDb } from './db';
import {
  clearLessonProgress,
  loadLessonProgress,
  markLessonCompleted,
  type LessonProgress,
} from './lessonRepository';
import { eraseAllData } from './backupRepository';

beforeEach(async () => {
  await destroyDb();
});

afterEach(async () => {
  await destroyDb();
});

describe('progresso das lições (IndexedDB)', () => {
  it('começa vazio e guarda um módulo concluído', async () => {
    expect(await loadLessonProgress()).toEqual({});

    const progress = await markLessonCompleted('london-m1', 2, 2);
    expect(progress['london-m1']).toMatchObject({ completed: true, quizScore: 2, quizTotal: 2 });
    expect(progress['london-m1'].completedAt).toBeGreaterThan(0);

    const reloaded = await loadLessonProgress();
    expect(reloaded['london-m1']?.completed).toBe(true);
  });

  it('acumula módulos concluídos sem apagar os anteriores', async () => {
    await markLessonCompleted('london-m1', 2, 2);
    const progress = await markLessonCompleted('london-m2', 1, 2);
    expect(Object.keys(progress).sort()).toEqual(['london-m1', 'london-m2']);
  });

  it('ignora dados corrompidos guardados no armazenamento', async () => {
    const db = await getDb();
    await db.put(
      'kv',
      { 'london-m1': { completed: 'sim' }, 'london-m2': 'lixo' },
      'lesson-progress',
    );
    expect(await loadLessonProgress()).toEqual({});
  });

  it('apaga o progresso das lições ao apagar todos os dados', async () => {
    await markLessonCompleted('london-m1', 2, 2);
    await eraseAllData();
    const progress: LessonProgress = await loadLessonProgress();
    expect(progress).toEqual({});

    await markLessonCompleted('london-m1', 2, 2);
    await clearLessonProgress();
    expect(await loadLessonProgress()).toEqual({});
  });
});
