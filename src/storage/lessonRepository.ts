import { getDb } from './db';

const PROGRESS_KEY = 'lesson-progress';

export type LessonProgressEntry = {
  completed: boolean;
  completedAt: number;
  /** Respostas certas no teste de compreensão da última conclusão. */
  quizScore: number;
  quizTotal: number;
};

export type LessonProgress = Record<string, LessonProgressEntry>;

function sanitizeProgress(value: unknown): LessonProgress {
  if (typeof value !== 'object' || value === null) return {};
  const result: LessonProgress = {};
  for (const [id, entry] of Object.entries(value as Record<string, unknown>)) {
    if (typeof entry !== 'object' || entry === null) continue;
    const record = entry as Record<string, unknown>;
    if (
      typeof record.completed === 'boolean' &&
      typeof record.completedAt === 'number' &&
      typeof record.quizScore === 'number' &&
      typeof record.quizTotal === 'number'
    ) {
      result[id] = {
        completed: record.completed,
        completedAt: record.completedAt,
        quizScore: record.quizScore,
        quizTotal: record.quizTotal,
      };
    }
  }
  return result;
}

/** Progresso das lições guardado neste dispositivo. */
export async function loadLessonProgress(): Promise<LessonProgress> {
  const db = await getDb();
  return sanitizeProgress(await db.get('kv', PROGRESS_KEY));
}

export async function saveLessonProgress(progress: LessonProgress): Promise<void> {
  const db = await getDb();
  await db.put('kv', progress, PROGRESS_KEY);
}

/** Marca um módulo como concluído e devolve o progresso atualizado. */
export async function markLessonCompleted(
  moduleId: string,
  quizScore: number,
  quizTotal: number,
): Promise<LessonProgress> {
  const current = await loadLessonProgress();
  const next: LessonProgress = {
    ...current,
    [moduleId]: {
      completed: true,
      completedAt: Date.now(),
      quizScore,
      quizTotal,
    },
  };
  await saveLessonProgress(next);
  return next;
}

export async function clearLessonProgress(): Promise<void> {
  const db = await getDb();
  await db.delete('kv', PROGRESS_KEY);
}
