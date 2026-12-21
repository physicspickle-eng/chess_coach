import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  emptyCoachMemory,
  loadCoachMemory,
  updateCoachMemory,
  type CoachMemory,
} from '../storage/coachMemoryRepository';

export type UseCoachMemoryResult = {
  memory: CoachMemory;
  loaded: boolean;
  update: (fn: (memory: CoachMemory) => CoachMemory) => Promise<CoachMemory>;
};

/**
 * Memória de aprendizagem local do treinador.
 * Por defeito é reativa (mostra recomendações). Com `reactive: false` guarda e lê a memória sem forçar
 * novas renderizações (útil no tabuleiro e na lição, onde a memória só alimenta as explicações).
 */
export function useCoachMemory(options: { reactive?: boolean } = {}): UseCoachMemoryResult {
  const reactive = options.reactive !== false;
  const [memoryState, setMemoryState] = useState<CoachMemory>(() => emptyCoachMemory());
  const memoryRef = useRef<CoachMemory>(memoryState);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadCoachMemory()
      .then((stored) => {
        if (cancelled) return;
        memoryRef.current = stored;
        if (reactive) setMemoryState(stored);
        setLoaded(true);
      })
      .catch(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, [reactive]);

  const update = useCallback(
    async (fn: (memory: CoachMemory) => CoachMemory) => {
      try {
        const next = await updateCoachMemory(fn);
        memoryRef.current = next;
        if (reactive) setMemoryState(next);
        return next;
      } catch (error) {
        // Sem armazenamento disponível: mantém a evidência só nesta sessão.
        const fallback = fn(memoryRef.current);
        memoryRef.current = fallback;
        if (reactive) setMemoryState(fallback);
        throw error;
      }
    },
    [reactive],
  );

  const memory = reactive ? memoryState : memoryRef.current;
  return useMemo(() => ({ memory, loaded, update }), [memory, loaded, update]);
}
