import { useEffect, useRef } from 'react';
import { ScrollText } from 'lucide-react';
import type { GameResult, SavedMove } from '../../types/chess';
import { describeMove, NOTATION_HELP, toMovePairs } from '../../chess/notation/notation';
import { resultShort } from '../../utils/format';

type MoveHistoryProps = {
  moves: SavedMove[];
  viewIndex: number;
  finished: boolean;
  result: GameResult;
  onNavigate: (index: number) => void;
};

/** Histórico de movimentos em pares (brancas / pretas), com navegação por clique. */
export function MoveHistory({ moves, viewIndex, finished, result, onNavigate }: MoveHistoryProps) {
  const pairs = toMovePairs(moves);
  const activeElementRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  // Faz scroll apenas dentro da lista de jogadas, sem deslocar a página nem o tabuleiro.
  useEffect(() => {
    const container = listRef.current;
    const active = activeElementRef.current;
    if (!container || !active) return;
    const containerRect = container.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    if (activeRect.top < containerRect.top) {
      container.scrollTop -= containerRect.top - activeRect.top;
    } else if (activeRect.bottom > containerRect.bottom) {
      container.scrollTop += activeRect.bottom - containerRect.bottom;
    }
  }, [viewIndex, moves.length]);

  return (
    <section className="card card-pad" aria-label="Histórico de movimentos">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
          <ScrollText className="h-4 w-4 text-ink-faint" aria-hidden="true" />
          Histórico
        </h2>
        <span className="text-xs text-ink-faint">
          {moves.length === 1 ? '1 jogada' : `${moves.length} jogadas`}
        </span>
      </div>

      {moves.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line px-4 py-6 text-center text-sm text-ink-muted">
          Ainda sem jogadas. Faz o primeiro movimento no tabuleiro.
        </p>
      ) : (
        <div ref={listRef} className="max-h-[300px] overflow-y-auto pr-1">
          <ol className="space-y-0.5" aria-label="Lista de movimentos">
            {pairs.map((pair) => (
              <li
                key={pair.number}
                className="grid grid-cols-[2.25rem_1fr_1fr] items-center gap-1 text-sm"
              >
                <span className="pr-1 text-right font-mono text-xs text-ink-faint">{pair.number}.</span>
                <MoveCell
                  side="white"
                  move={pair.white ? moves[pair.white.index] : undefined}
                  index={pair.white?.index}
                  active={pair.white !== undefined && viewIndex === pair.white.index + 1}
                  onNavigate={onNavigate}
                  activeRef={activeElementRef}
                />
                <MoveCell
                  side="black"
                  move={pair.black ? moves[pair.black.index] : undefined}
                  index={pair.black?.index}
                  active={pair.black !== undefined && viewIndex === pair.black.index + 1}
                  onNavigate={onNavigate}
                  activeRef={activeElementRef}
                />
              </li>
            ))}
          </ol>
          {finished && result !== '*' && (
            <p className="mt-2 border-t border-line pt-2 text-right font-mono text-xs text-ink-muted">
              Resultado: {resultShort(result, true)}
            </p>
          )}
        </div>
      )}

      <details className="mt-4 border-t border-line pt-3 text-sm">
        <summary className="cursor-pointer text-xs font-medium text-ink-muted transition-colors hover:text-ink">
          O que significa a notação?
        </summary>
        <dl className="mt-3 space-y-2">
          {NOTATION_HELP.map((item) => (
            <div key={item.symbol} className="grid grid-cols-[6.5rem_1fr] gap-2 text-xs">
              <dt className="font-mono text-info">{item.symbol}</dt>
              <dd className="text-ink-muted">{item.meaning}</dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  );
}

type MoveCellProps = {
  side: 'white' | 'black';
  move: SavedMove | undefined;
  index: number | undefined;
  active: boolean;
  onNavigate: (index: number) => void;
  activeRef: React.RefObject<HTMLButtonElement | null>;
};

function MoveCell({ side, move, index, active, onNavigate, activeRef }: MoveCellProps) {
  if (!move || index === undefined) {
    return <span aria-hidden="true" className="px-2 py-1.5 text-ink-faint" />;
  }

  const label = `${side === 'white' ? 'Brancas' : 'Pretas'}: ${move.san}`;

  return (
    <button
      ref={active ? activeRef : undefined}
      type="button"
      onClick={() => onNavigate(index + 1)}
      aria-current={active ? 'true' : undefined}
      aria-label={label}
      title={describeMove(move, index)}
      className={`rounded-lg px-2 py-1.5 text-left font-mono text-[13px] transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-info/70 focus-visible:outline-none ${
        active ? 'bg-info/15 font-semibold text-info' : 'text-ink hover:bg-surface-2'
      }`}
    >
      {move.san}
    </button>
  );
}
