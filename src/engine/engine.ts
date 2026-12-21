import {
  parseBestMove,
  parseInfoLine,
  type EngineInfo,
  type EngineMove,
  type EngineScore,
} from './uci';

export type EngineAnalysis = {
  bestMove: EngineMove | null;
  /** Avaliação na perspetiva do lado que tem de jogar na posição analisada. */
  score: EngineScore | null;
  depth: number | null;
  /** Linha principal em notação UCI. */
  pv: string[];
};

export class EngineError extends Error {}

const ENGINE_URL = `${import.meta.env.BASE_URL}engine/stockfish-19-lite-single.js`;
const INIT_TIMEOUT_MS = 20_000;
const SEARCH_TIMEOUT_MS = 60_000;

/**
 * Cliente do Stockfish WASM (build lite, single-threaded) num Web Worker.
 * Fala o protocolo UCI por postMessage e serializa os pedidos numa fila.
 */
export class StockfishEngine {
  private worker: Worker | null = null;
  private initializing: Promise<void> | null = null;
  private listeners = new Set<(line: string) => void>();
  private queue: Promise<unknown> = Promise.resolve();

  /** Carrega o motor e os ficheiros WASM. Pode ser chamado várias vezes. */
  init(): Promise<void> {
    if (typeof Worker === 'undefined') {
      return Promise.reject(new EngineError('Este ambiente não suporta Web Workers.'));
    }
    if (!this.initializing) {
      this.initializing = this.start().catch((error: unknown) => {
        this.reset();
        throw error;
      });
    }
    return this.initializing;
  }

  private async start(): Promise<void> {
    let worker: Worker;
    try {
      worker = new Worker(ENGINE_URL, { name: 'stockfish' });
    } catch {
      throw new EngineError('Não foi possível iniciar o Web Worker do Stockfish.');
    }
    this.worker = worker;
    worker.onmessage = (event: MessageEvent) => {
      const data: unknown = event.data;
      const lines = typeof data === 'string' ? data.split('\n') : [];
      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed) this.emit(trimmed);
      }
    };
    worker.onerror = () => {
      this.emit('__error__');
    };

    const uciok = this.waitFor((line) => line === 'uciok', INIT_TIMEOUT_MS);
    this.post('uci');
    await uciok;

    const readyok = this.waitFor((line) => line === 'readyok', INIT_TIMEOUT_MS);
    this.post('isready');
    await readyok;
  }

  /** Analisa uma posição FEN e devolve a melhor jogada e a avaliação do motor. */
  analyze(fen: string, options: { depth: number; skill?: number }): Promise<EngineAnalysis> {
    return this.enqueue(async () => {
      await this.init();
      if (!this.worker) throw new EngineError('O motor não está disponível.');

      if (options.skill !== undefined) {
        this.post(`setoption name Skill Level value ${clampSkill(options.skill)}`);
      }

      const holder: { info: EngineInfo | null } = { info: null };
      const collect = (line: string) => {
        const info = parseInfoLine(line);
        if (!info || info.score === null) return;
        if (holder.info === null || (info.depth ?? 0) >= (holder.info.depth ?? 0)) {
          holder.info = info;
        }
      };
      this.listeners.add(collect);
      const bestmoveLine = this.waitFor((line) => line.startsWith('bestmove'), SEARCH_TIMEOUT_MS);
      this.post(`position fen ${fen}`);
      this.post(`go depth ${Math.max(1, Math.trunc(options.depth))}`);

      try {
        const line = await bestmoveLine;
        const finalInfo: EngineInfo | null = holder.info;
        return {
          bestMove: parseBestMove(line),
          score: finalInfo?.score ?? null,
          depth: finalInfo?.depth ?? null,
          pv: finalInfo?.pv ?? [],
        };
      } finally {
        this.listeners.delete(collect);
      }
    });
  }

  /** Pede ao motor para terminar a procura em curso. */
  stop(): void {
    this.post('stop');
  }

  /** Termina o Web Worker. */
  dispose(): void {
    this.reset();
  }

  private reset(): void {
    if (this.worker) {
      this.worker.onmessage = null;
      this.worker.onerror = null;
      this.worker.terminate();
    }
    this.worker = null;
    this.initializing = null;
    this.listeners.clear();
  }

  private post(command: string): void {
    this.worker?.postMessage(command);
  }

  private emit(line: string): void {
    for (const listener of [...this.listeners]) listener(line);
  }

  private waitFor(match: (line: string) => boolean, timeoutMs: number): Promise<string> {
    return new Promise((resolve, reject) => {
      const listener = (line: string) => {
        if (line === '__error__') {
          cleanup();
          reject(new EngineError('O motor Stockfish falhou ao carregar.'));
          return;
        }
        if (match(line)) {
          cleanup();
          resolve(line);
        }
      };
      const timer = setTimeout(() => {
        cleanup();
        reject(new EngineError('O motor Stockfish não respondeu a tempo.'));
      }, timeoutMs);
      const cleanup = () => {
        clearTimeout(timer);
        this.listeners.delete(listener);
      };
      this.listeners.add(listener);
    });
  }

  private enqueue<T>(task: () => Promise<T>): Promise<T> {
    const run = this.queue.then(task, task);
    this.queue = run.catch(() => undefined);
    return run;
  }
}

function clampSkill(skill: number): number {
  return Math.max(0, Math.min(20, Math.trunc(skill)));
}

let singleton: StockfishEngine | null = null;

/** Instância partilhada do motor (uma só por separador do navegador). */
export function getEngine(): StockfishEngine {
  if (!singleton) singleton = new StockfishEngine();
  return singleton;
}
