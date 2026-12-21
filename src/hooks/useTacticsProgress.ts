import { useCallback, useEffect, useState } from 'react';
import {
  loadTacticsProgress,
  recordTacticResult,
  type TacticsProgress,
} from '../storage/tacticsRepository';

export type UseTacticsProgressResult = {
  progress: TacticsProgress;
  loaded: boolean;
  record: (exerciseId: string, correct: boolean) => Promise<void>;
};

/** Lê e atualiza o progresso dos exercícios táticos guardado neste dispositivo. */
export function useTacticsProgress(): UseTacticsProgressResult {
  const [progress, setProgress] = useState<TacticsProgress>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadTacticsProgress()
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

  const record = useCallback(async (exerciseId: string, correct: boolean) => {
    const next = await recordTacticResult(exerciseId, correct);
    setProgress(next);
  }, []);

  return { progress, loaded, record };
}
