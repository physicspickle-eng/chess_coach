import { useEffect, useState } from 'react';
import { Bot, Cpu, Users } from 'lucide-react';
import type { GameMode, PlayerColor } from '../../types/chess';
import type { EngineStatus } from '../../hooks/useEngine';
import { ENGINE_LEVELS, ENGINE_PRESETS, type EngineLevel } from '../../engine/difficulty';

export type GameSetup = { mode: GameMode; playerColor: PlayerColor; level: EngineLevel };

type GameSetupPanelProps = {
  mode: GameMode;
  playerColor: PlayerColor;
  level: EngineLevel;
  engineStatus: EngineStatus;
  engineError: string | null;
  thinking: boolean;
  hasMoves: boolean;
  onApply: (setup: GameSetup) => void;
};

const SEGMENT_BASE =
  'rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-info/70 focus-visible:outline-none';

/** Escolha do modo de jogo: dois jogadores ou contra o Stockfish. */
export function GameSetupPanel({
  mode,
  playerColor,
  level,
  engineStatus,
  engineError,
  thinking,
  hasMoves,
  onApply,
}: GameSetupPanelProps) {
  const [draft, setDraft] = useState<GameSetup>({ mode, playerColor, level });
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    setDraft({ mode, playerColor, level });
    setConfirming(false);
  }, [mode, playerColor, level]);

  const change = (patch: Partial<GameSetup>) => {
    const next = { ...draft, ...patch };
    setDraft(next);
    if (hasMoves) {
      setConfirming(true);
    } else {
      setConfirming(false);
      onApply(next);
    }
  };

  const confirm = () => {
    setConfirming(false);
    onApply(draft);
  };

  const cancel = () => {
    setConfirming(false);
    setDraft({ mode, playerColor, level });
  };

  const preset = ENGINE_PRESETS[draft.level];

  return (
    <section className="card card-pad" aria-labelledby="game-setup-title">
      <h2 id="game-setup-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
        <Bot className="h-4 w-4 text-ink-faint" aria-hidden="true" />
        Modo de jogo
      </h2>

      <div className="mt-3 inline-flex rounded-xl border border-line bg-surface-2 p-1" role="group" aria-label="Modo de jogo">
        <button
          type="button"
          aria-pressed={draft.mode === 'local'}
          className={`${SEGMENT_BASE} inline-flex items-center gap-1.5 ${
            draft.mode === 'local' ? 'bg-surface-3 text-ink' : 'text-ink-muted hover:text-ink'
          }`}
          onClick={() => change({ mode: 'local' })}
        >
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          Dois jogadores
        </button>
        <button
          type="button"
          aria-pressed={draft.mode === 'engine'}
          className={`${SEGMENT_BASE} inline-flex items-center gap-1.5 ${
            draft.mode === 'engine' ? 'bg-surface-3 text-ink' : 'text-ink-muted hover:text-ink'
          }`}
          onClick={() => change({ mode: 'engine' })}
        >
          <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
          Contra o computador
        </button>
      </div>

      {draft.mode === 'engine' && (
        <div className="mt-4 space-y-4">
          <div>
            <p className="text-xs font-medium text-ink-muted">A tua cor</p>
            <div
              className="mt-2 inline-flex rounded-xl border border-line bg-surface-2 p-1"
              role="group"
              aria-label="Cor do jogador"
            >
              <button
                type="button"
                aria-pressed={draft.playerColor === 'w'}
                className={`${SEGMENT_BASE} ${
                  draft.playerColor === 'w' ? 'bg-surface-3 text-ink' : 'text-ink-muted hover:text-ink'
                }`}
                onClick={() => change({ playerColor: 'w' })}
              >
                Brancas
              </button>
              <button
                type="button"
                aria-pressed={draft.playerColor === 'b'}
                className={`${SEGMENT_BASE} ${
                  draft.playerColor === 'b' ? 'bg-surface-3 text-ink' : 'text-ink-muted hover:text-ink'
                }`}
                onClick={() => change({ playerColor: 'b' })}
              >
                Pretas
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="engine-level" className="mb-1.5 block text-xs font-medium text-ink-muted">
              Dificuldade do computador
            </label>
            <select
              id="engine-level"
              className="input"
              value={draft.level}
              onChange={(event) => change({ level: event.target.value as EngineLevel })}
            >
              {ENGINE_LEVELS.map((id) => (
                <option key={id} value={id}>
                  {ENGINE_PRESETS[id].label}
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs text-ink-muted">{preset.description}</p>
            <p className="mt-1 text-xs text-ink-faint">
              Stockfish WASM neste dispositivo · profundidade de procura {preset.depth}
            </p>
          </div>

          <EngineStatusLine status={engineStatus} error={engineError} thinking={thinking} />
        </div>
      )}

      {confirming && (
        <div
          className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-warn/25 bg-warn-soft px-4 py-3"
          role="alertdialog"
          aria-label="Confirmar nova partida com estas opções"
        >
          <p className="text-sm text-ink">
            Começar uma nova partida com estas opções? A partida atual no tabuleiro é substituída. O histórico guardado
            não é apagado.
          </p>
          <div className="flex items-center gap-2">
            <button type="button" className="btn-primary" onClick={confirm}>
              Confirmar
            </button>
            <button type="button" className="btn-secondary" onClick={cancel}>
              Cancelar
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function EngineStatusLine({
  status,
  error,
  thinking,
}: {
  status: EngineStatus;
  error: string | null;
  thinking: boolean;
}) {
  if (status === 'error') {
    return (
      <p role="alert" className="rounded-lg border border-danger/30 bg-danger-soft px-3 py-2 text-xs text-danger">
        Motor Stockfish indisponível{error ? `: ${error}` : '.'} O computador não pode jogar neste ambiente.
      </p>
    );
  }
  if (thinking) {
    return (
      <p role="status" className="flex items-center gap-2 text-xs text-info">
        <span className="h-2 w-2 animate-pulse rounded-full bg-info" aria-hidden="true" />
        O computador está a pensar…
      </p>
    );
  }
  let label = 'Motor Stockfish em espera. Faz um movimento para o computador responder.';
  if (status === 'loading') label = 'A carregar o motor Stockfish…';
  else if (status === 'ready') label = 'Motor Stockfish pronto.';
  return <p className="text-xs text-ink-faint">{label}</p>;
}
