import { getDb } from './db';

const MEMORY_KEY = 'coach-memory';

export type CoachMemory = {
  /** Cursos estudados e lições concluídas. */
  studiedCourses: Record<string, { lastStudiedAt: number; lessonsCompleted: string[] }>;
  /** Posições resolvidas corretamente. */
  completedPositions: Record<string, { count: number; lastAt: number }>;
  /** Posições onde o utilizador falhou ou hesitou. */
  difficulties: Record<string, { misses: number; lastAt: number }>;
  /** Saídas da linha estudada, por nó do repertório. */
  deviations: Record<string, { count: number; lastAt: number; expectedSan: string | null }>;
  /** Jogadas repetidamente mal avaliadas, por nó e jogada. */
  misjudgedMoves: Record<string, { count: number; lastAt: number; quality: string }>;
  /** Conceitos com evidência de dificuldade (ex.: conceito de um módulo). */
  concepts: Record<string, { evidence: number; lastAt: number }>;
};

export function emptyCoachMemory(): CoachMemory {
  return {
    studiedCourses: {},
    completedPositions: {},
    difficulties: {},
    deviations: {},
    misjudgedMoves: {},
    concepts: {},
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

type SanitizedEntry = Record<string, number | string | null>;

function sanitizeNumberRecord(value: unknown, keys: string[]): Record<string, SanitizedEntry> {
  const result: Record<string, SanitizedEntry> = {};
  if (!isRecord(value)) return result;
  for (const [key, entry] of Object.entries(value)) {
    if (!isRecord(entry)) continue;
    const clean: SanitizedEntry = {};
    let valid = true;
    for (const field of keys) {
      const fieldValue = entry[field];
      if (field === 'expectedSan' || field === 'quality') {
        if (fieldValue !== null && typeof fieldValue !== 'string') valid = false;
        else clean[field] = fieldValue as string | null;
      } else if (typeof fieldValue === 'number') {
        clean[field] = fieldValue;
      } else {
        valid = false;
      }
    }
    if (valid) result[key] = clean;
  }
  return result;
}

export function sanitizeCoachMemory(value: unknown): CoachMemory {
  const base = emptyCoachMemory();
  if (!isRecord(value)) return base;

  if (isRecord(value.studiedCourses)) {
    for (const [id, entry] of Object.entries(value.studiedCourses)) {
      if (!isRecord(entry)) continue;
      if (typeof entry.lastStudiedAt !== 'number') continue;
      const lessons = Array.isArray(entry.lessonsCompleted)
        ? entry.lessonsCompleted.filter((item): item is string => typeof item === 'string')
        : [];
      base.studiedCourses[id] = { lastStudiedAt: entry.lastStudiedAt, lessonsCompleted: lessons };
    }
  }
  base.completedPositions = sanitizeNumberRecord(value.completedPositions, ['count', 'lastAt']) as CoachMemory['completedPositions'];
  base.difficulties = sanitizeNumberRecord(value.difficulties, ['misses', 'lastAt']) as CoachMemory['difficulties'];
  base.deviations = sanitizeNumberRecord(value.deviations, ['count', 'lastAt', 'expectedSan']) as CoachMemory['deviations'];
  base.misjudgedMoves = sanitizeNumberRecord(value.misjudgedMoves, ['count', 'lastAt', 'quality']) as CoachMemory['misjudgedMoves'];
  base.concepts = sanitizeNumberRecord(value.concepts, ['evidence', 'lastAt']) as CoachMemory['concepts'];
  return base;
}

export async function loadCoachMemory(): Promise<CoachMemory> {
  const db = await getDb();
  return sanitizeCoachMemory(await db.get('kv', MEMORY_KEY));
}

export async function saveCoachMemory(memory: CoachMemory): Promise<void> {
  const db = await getDb();
  await db.put('kv', memory, MEMORY_KEY);
}

export async function updateCoachMemory(update: (memory: CoachMemory) => CoachMemory): Promise<CoachMemory> {
  const current = await loadCoachMemory();
  const next = update(current);
  await saveCoachMemory(next);
  return next;
}

export async function clearCoachMemory(): Promise<void> {
  const db = await getDb();
  await db.delete('kv', MEMORY_KEY);
}

// ---- Redutores puros (testáveis sem IndexedDB) ----

export function recordCourseStudied(
  memory: CoachMemory,
  params: { courseId: string; lessonId?: string; at?: number },
): CoachMemory {
  const at = params.at ?? Date.now();
  const current = memory.studiedCourses[params.courseId] ?? { lastStudiedAt: at, lessonsCompleted: [] };
  const lessons = new Set(current.lessonsCompleted);
  if (params.lessonId) lessons.add(params.lessonId);
  return {
    ...memory,
    studiedCourses: {
      ...memory.studiedCourses,
      [params.courseId]: { lastStudiedAt: at, lessonsCompleted: [...lessons] },
    },
  };
}

export function recordPositionAttempt(
  memory: CoachMemory,
  params: { stepId: string; correct: boolean; concept?: string; at?: number },
): CoachMemory {
  const at = params.at ?? Date.now();
  const next: CoachMemory = { ...memory };
  if (params.correct) {
    const current = memory.completedPositions[params.stepId] ?? { count: 0, lastAt: at };
    next.completedPositions = {
      ...memory.completedPositions,
      [params.stepId]: { count: current.count + 1, lastAt: at },
    };
  } else {
    const current = memory.difficulties[params.stepId] ?? { misses: 0, lastAt: at };
    next.difficulties = {
      ...memory.difficulties,
      [params.stepId]: { misses: current.misses + 1, lastAt: at },
    };
    if (params.concept) {
      const concept = memory.concepts[params.concept] ?? { evidence: 0, lastAt: at };
      next.concepts = {
        ...memory.concepts,
        [params.concept]: { evidence: concept.evidence + 1, lastAt: at },
      };
    }
  }
  return next;
}

export function recordDeviation(
  memory: CoachMemory,
  params: { key: string; expectedSan: string | null; at?: number },
): CoachMemory {
  const at = params.at ?? Date.now();
  const current = memory.deviations[params.key] ?? { count: 0, lastAt: at, expectedSan: params.expectedSan };
  return {
    ...memory,
    deviations: {
      ...memory.deviations,
      [params.key]: { count: current.count + 1, lastAt: at, expectedSan: params.expectedSan },
    },
  };
}

export function recordMoveJudgement(
  memory: CoachMemory,
  params: { key: string; quality: string; at?: number },
): CoachMemory {
  const at = params.at ?? Date.now();
  const current = memory.misjudgedMoves[params.key] ?? { count: 0, lastAt: at, quality: params.quality };
  return {
    ...memory,
    misjudgedMoves: {
      ...memory.misjudgedMoves,
      [params.key]: { count: current.count + 1, lastAt: at, quality: params.quality },
    },
  };
}

/** Módulos com dificuldade registada, ordenados pela evidência mais recente. */
export function revisionRecommendations(
  memory: CoachMemory,
  lessons: { id: string; number: number; title: string; stepIds: string[] }[],
): { lessonId: string; title: string; reason: string }[] {
  const result: { lessonId: string; title: string; reason: string; weight: number }[] = [];
  for (const lesson of lessons) {
    const misses = lesson.stepIds.reduce((total, stepId) => total + (memory.difficulties[stepId]?.misses ?? 0), 0);
    if (misses > 0) {
      result.push({
        lessonId: lesson.id,
        title: lesson.title,
        reason:
          misses === 1
            ? 'Erraste uma posição deste módulo.'
            : `Erraste ${misses} posições deste módulo.`,
        weight: misses,
      });
    }
  }
  return result
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 3)
    .map(({ lessonId, title, reason }) => ({ lessonId, title, reason }));
}
