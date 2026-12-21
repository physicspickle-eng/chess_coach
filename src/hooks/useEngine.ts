import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getEngine, type EngineAnalysis } from '../engine/engine';

export type EngineStatus = 'idle' | 'loading' | 'ready' | 'error';

export type AnalyzeOptions = { depth: number; skill?: number };

export type UseEngineResult = {
  status: EngineStatus;
  error: string | null;
  analyze: (fen: string, options: AnalyzeOptions) => Promise<EngineAnalysis | null>;
};

/**
 * Acesso ao motor Stockfish a partir de um componente.
 * Se o Web Worker falhar, devolve null e expõe o erro em vez de rebentar.
 */
export function useEngine(): UseEngineResult {
  const [status, setStatus] = useState<EngineStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const analyze = useCallback(async (fen: string, options: AnalyzeOptions): Promise<EngineAnalysis | null> => {
    if (mountedRef.current) setStatus((previous) => (previous === 'ready' ? previous : 'loading'));
    try {
      const engine = getEngine();
      await engine.init();
      if (mountedRef.current) {
        setStatus('ready');
        setError(null);
      }
      return await engine.analyze(fen, options);
    } catch (err) {
      if (mountedRef.current) {
        setStatus('error');
        setError(err instanceof Error ? err.message : 'O motor Stockfish não está disponível.');
      }
      return null;
    }
  }, []);

  return useMemo(() => ({ status, error, analyze }), [status, error, analyze]);
}
