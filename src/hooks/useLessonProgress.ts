import { useCallback, useEffect, useState } from 'react';
import {
  loadLessonProgress,
  markLessonCompleted,
  type LessonProgress,
} from '../storage/lessonRepository';

export type UseLessonProgressResult = {
  progress: LessonProgress;
  loaded: boolean;
  completeLesson: (moduleId: string, quizScore: number, quizTotal: number) => Promise<void>;
};

/** Lê e atualiza o progresso das lições guardado neste dispositivo. */
export function useLessonProgress(): UseLessonProgressResult {
  const [progress, setProgress] = useState<LessonProgress>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadLessonProgress()
      .then((stored) => {
        if (!cancelled) {
          setProgress(stored);
          setLoaded(true);
        }
      })
      .catch(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const completeLesson = useCallback(async (moduleId: string, quizScore: number, quizTotal: number) => {
    const next = await markLessonCompleted(moduleId, quizScore, quizTotal);
    setProgress(next);
  }, []);

  return { progress, loaded, completeLesson };
}
