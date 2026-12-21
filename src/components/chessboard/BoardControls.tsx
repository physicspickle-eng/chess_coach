import { useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  RotateCw,
  Save,
  SkipBack,
  SkipForward,
  Undo2,
} from 'lucide-react';

type BoardControlsProps = {
  viewIndex: number;
  totalMoves: number;
  onNavigate: (index: number) => void;
  canUndo: boolean;
  onUndo: () => void;
  onFlip: () => void;
  onSave: () => void;
  saving: boolean;
  savedInHistory: boolean;
  canSave: boolean;
  onNewGame: () => void;
  hasMoves: boolean;
};

/** Barra de controlos do tabuleiro: navegação, desfazer, rodar, guardar e nova partida. */
export function BoardControls({
  viewIndex,
  totalMoves,
  onNavigate,
  canUndo,
  onUndo,
  onFlip,
  onSave,
  saving,
  savedInHistory,
  canSave,
  onNewGame,
  hasMoves,
}: BoardControlsProps) {
  const [confirmingNewGame, setConfirmingNewGame] = useState(false);

  const handleNewGameClick = () => {
    if (hasMoves) {
      setConfirmingNewGame(true);
    } else {
      onNewGame();
    }
  };

  const confirmNewGame = () => {
    setConfirmingNewGame(false);
    onNewGame();
  };

  return (
    <div className="mt-4 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div
          className="flex items-center gap-1 rounded-xl border border-line bg-surface-2 p-1"
          role="group"
          aria-label="Navegação no histórico de movimentos"
        >
          <button
            type="button"
            className="btn-ghost h-8 w-8 px-0"
            aria-label="Ir para o início"
            disabled={viewIndex === 0}
            onClick={() => onNavigate(0)}
          >
            <SkipBack className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn-ghost h-8 w-8 px-0"
            aria-label="Jogada anterior"
            disabled={viewIndex === 0}
            onClick={() => onNavigate(viewIndex - 1)}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="min-w-[4.5rem] px-2 text-center font-mono text-xs text-ink-muted" aria-live="polite">
            {viewIndex} / {totalMoves}
          </span>
          <button
            type="button"
            className="btn-ghost h-8 w-8 px-0"
            aria-label="Jogada seguinte"
            disabled={viewIndex >= totalMoves}
            onClick={() => onNavigate(viewIndex + 1)}
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn-ghost h-8 w-8 px-0"
            aria-label="Ir para a última jogada"
            disabled={viewIndex >= totalMoves}
            onClick={() => onNavigate(totalMoves)}
          >
            <SkipForward className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          className="btn-secondary"
          onClick={onUndo}
          disabled={!canUndo}
          title="Retira a última jogada da partida"
        >
          <Undo2 className="h-4 w-4" aria-hidden="true" />
          Desfazer
        </button>

        <div className="ml-auto flex flex-wrap items-center gap-2">
          <button type="button" className="btn-secondary" onClick={onFlip} aria-label="Rodar o tabuleiro">
            <RotateCw className="h-4 w-4" aria-hidden="true" />
            Rodar
          </button>

          {savedInHistory ? (
            <span className="chip border-positive/25 bg-positive-soft text-positive" role="status">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Guardada
            </span>
          ) : (
            <button
              type="button"
              className="btn-positive"
              onClick={onSave}
              disabled={!canSave || saving}
              title="Guardar a partida no histórico deste dispositivo"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              {saving ? 'A guardar…' : 'Guardar'}
            </button>
          )}

          <button type="button" className="btn-secondary" onClick={handleNewGameClick}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Nova partida
          </button>
        </div>
      </div>

      {confirmingNewGame && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-warn/25 bg-warn-soft px-4 py-3"
          role="alertdialog"
          aria-label="Confirmar nova partida"
        >
          <p className="text-sm text-ink">
            Substituir a partida atual no tabuleiro? O histórico guardado não é apagado.
          </p>
          <div className="flex items-center gap-2">
            <button type="button" className="btn-primary" onClick={confirmNewGame}>
              Confirmar
            </button>
            <button type="button" className="btn-secondary" onClick={() => setConfirmingNewGame(false)}>
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
