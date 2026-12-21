import { Eye } from 'lucide-react';
import type { GameStatus } from '../../chess/rules/chessGame';

type GameStatusBannerProps = {
  status: GameStatus;
  isReviewing: boolean;
  viewIndex: number;
  totalMoves: number;
  onReturnToCurrent: () => void;
};

/** Faixa de estado acima do tabuleiro: turno, xeque, fim de jogo ou modo revisão. */
export function GameStatusBanner({
  status,
  isReviewing,
  viewIndex,
  totalMoves,
  onReturnToCurrent,
}: GameStatusBannerProps) {
  if (isReviewing) {
    return (
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-info/25 bg-info-soft px-4 py-3"
        role="status"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-info/15 text-info">
            <Eye className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">
              Modo revisão — jogada {viewIndex} de {totalMoves}
            </p>
            <p className="text-xs text-ink-muted">Estás a ver uma posição anterior. O tabuleiro está bloqueado.</p>
          </div>
        </div>
        <button type="button" className="btn-secondary" onClick={onReturnToCurrent}>
          Voltar à posição atual
        </button>
      </div>
    );
  }

  const tone = status.over
    ? 'border-gold/25 bg-gold-soft'
    : status.inCheck
      ? 'border-danger/30 bg-danger-soft'
      : 'border-line bg-surface-3/40';

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 ${tone}`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3">
        {!status.over && (
          <span
            className={`h-3 w-3 shrink-0 rounded-full border ${
              status.turn === 'w' ? 'border-ink/60 bg-ink' : 'border-ink-faint bg-canvas'
            }`}
            aria-hidden="true"
          />
        )}
        <div>
          <p className={`text-sm font-semibold ${status.inCheck && !status.over ? 'text-danger' : 'text-ink'}`}>
            {status.headline}
          </p>
          <p className="text-xs text-ink-muted">{status.detail}</p>
        </div>
      </div>
      {status.over && (
        <span className="chip border-line-strong bg-surface-3 font-mono text-ink" aria-label={`Resultado ${status.result}`}>
          {status.result}
        </span>
      )}
    </div>
  );
}
