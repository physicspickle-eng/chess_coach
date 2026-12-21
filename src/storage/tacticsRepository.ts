import { getDb } from './db';

const PROGRESS_KEY = 'tactics-progress';

export type TacticProgressEntry = {
  attempts: number;
  correct: number;
  /** True se o exercício já foi resolvido sem erro depois da última falha. */
  solved: boolean;
  lastAttemptAt: number;
  /** Próxima revisão (timestamp). Null quando o exercício ainda não tem revisão. */
  dueAt: number | null;
  /** Nível atual na escada de revisão espaçada. */
  intervalIndex: number;
};

export type TacticsProgress = Record<string, TacticProgressEntry>;

/** Escada de revisão espaçada: 1 hora, 1 dia, 3 dias, 7 dias e 14 dias. */
export const REVIEW_INTERVALS_MS = [
  60 * 60 * 1000,
  24 * 60 * 60 * 1000,
  3 * 24 * 60 * 60 * 1000,
  7 * 24 * 60 * 60 * 1000,
  14 * 24 * 60 * 60 * 1000,
] as const;

function sanitizeProgress(value: unknown): TacticsProgress {
  if (typeof value !== 'object' || value === null) return {};
  const result: TacticsProgress = {};
  for (const [id, entry] of Object.entries(value as Record<string, unknown>)) {
    if (typeof entry !== 'object' || entry === null) continue;
    const record = entry as Record<string, unknown>;
    if (
      typeof record.attempts === 'number' &&
      typeof record.correct === 'number' &&
      typeof record.solved === 'boolean' &&
      typeof record.lastAttemptAt === 'number' &&
      (record.dueAt === null || typeof record.dueAt === 'number') &&
      typeof record.intervalIndex === 'number'
    ) {
      result[id] = {
        attempts: record.attempts,
        correct: record.correct,
        solved: record.solved,
        lastAttemptAt: record.lastAttemptAt,
        dueAt: record.dueAt,
        intervalIndex: record.intervalIndex,
      };
    }
  }
  return result;
}

export async function loadTacticsProgress(): Promise<TacticsProgress> {
  const db = await getDb();
  return sanitizeProgress(await db.get('kv', PROGRESS_KEY));
}

export async function saveTacticsProgress(progress: TacticsProgress): Promise<void> {
  const db = await getDb();
  await db.put('kv', progress, PROGRESS_KEY);
}

/** Calcula a próxima entrada depois de uma tentativa. Função pura para testes. */
export function nextTacticEntry(
  previous: TacticProgressEntry | undefined,
  correct: boolean,
  now: number,
): TacticProgressEntry {
  const attempts = (previous?.attempts ?? 0) + 1;
  const correctCount = (previous?.correct ?? 0) + (correct ? 1 : 0);
  if (!correct) {
    return {
      attempts,
      correct: correctCount,
      solved: false,
      lastAttemptAt: now,
      dueAt: now,
      intervalIndex: 0,
    };
  }
  const intervalIndex = Math.min((previous?.intervalIndex ?? 0) + 1, REVIEW_INTERVALS_MS.length);
  const interval = REVIEW_INTERVALS_MS[Math.min(intervalIndex - 1, REVIEW_INTERVALS_MS.length - 1)];
  return {
    attempts,
    correct: correctCount,
    solved: true,
    lastAttemptAt: now,
    dueAt: now + interval,
    intervalIndex,
  };
}

/** Regista uma tentativa e devolve o progresso atualizado. */
export async function recordTacticResult(exerciseId: string, correct: boolean): Promise<TacticsProgress> {
  const current = await loadTacticsProgress();
  const next: TacticsProgress = {
    ...current,
    [exerciseId]: nextTacticEntry(current[exerciseId], correct, Date.now()),
  };
  await saveTacticsProgress(next);
  return next;
}

export async function clearTacticsProgress(): Promise<void> {
  const db = await getDb();
  await db.delete('kv', PROGRESS_KEY);
}

export type TacticsStats = {
  total: number;
  attempted: number;
  solved: number;
  attempts: number;
  correct: number;
  /** Taxa de acerto em percentagem (0–100), ou null se ainda não houve tentativas. */
  accuracy: number | null;
  /** Exercícios para rever agora (falhados ou revisão vencida). */
  dueNow: number;
  /** Exercícios com falhas registadas. */
  hardIds: string[];
  solvedIds: string[];
};

/** Estatísticas reais calculadas a partir do progresso guardado. */
export function computeTacticsStats(
  progress: TacticsProgress,
  exerciseIds: string[],
  now: number = Date.now(),
): TacticsStats {
  let attempted = 0;
  let solved = 0;
  let attempts = 0;
  let correct = 0;
  let dueNow = 0;
  const hardIds: string[] = [];
  const solvedIds: string[] = [];

  for (const id of exerciseIds) {
    const entry = progress[id];
    if (!entry) continue;
    attempted += 1;
    attempts += entry.attempts;
    correct += entry.correct;
    if (entry.solved) {
      solved += 1;
      solvedIds.push(id);
    }
    if (entry.correct < entry.attempts) hardIds.push(id);
    if (entry.dueAt !== null && entry.dueAt <= now) dueNow += 1;
  }

  return {
    total: exerciseIds.length,
    attempted,
    solved,
    attempts,
    correct,
    accuracy: attempts > 0 ? Math.round((correct / attempts) * 100) : null,
    dueNow,
    hardIds,
    solvedIds,
  };
}
