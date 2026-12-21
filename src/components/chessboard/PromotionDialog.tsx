import { useEffect, useRef } from 'react';
import type { PlayerColor } from '../../types/chess';

type PromotionDialogProps = {
  color: PlayerColor;
  onSelect: (piece: 'q' | 'r' | 'b' | 'n') => void;
  onCancel: () => void;
};

const OPTIONS: { piece: 'q' | 'r' | 'b' | 'n'; label: string; white: string; black: string }[] = [
  { piece: 'q', label: 'Dama', white: '♕', black: '♛' },
  { piece: 'r', label: 'Torre', white: '♖', black: '♜' },
  { piece: 'b', label: 'Bispo', white: '♗', black: '♝' },
  { piece: 'n', label: 'Cavalo', white: '♘', black: '♞' },
];

/** Diálogo de promoção de peão, apresentado por cima do tabuleiro. */
export function PromotionDialog({ color, onSelect, onCancel }: PromotionDialogProps) {
  const firstButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    firstButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onCancel]);

  return (
    <div
      className="absolute inset-0 z-20 flex items-center justify-center rounded-[14px] bg-canvas/75 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Escolher peça de promoção"
    >
      <div className="w-full max-w-xs animate-rise rounded-2xl border border-line-strong bg-surface p-4 shadow-2xl">
        <p className="text-sm font-semibold text-ink">Promoção de peão</p>
        <p className="mt-0.5 text-xs text-ink-muted">Escolhe a peça para a qual o peão é promovido.</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {OPTIONS.map((option, index) => (
            <button
              key={option.piece}
              ref={index === 0 ? firstButtonRef : undefined}
              type="button"
              onClick={() => onSelect(option.piece)}
              className="flex flex-col items-center gap-1 rounded-xl border border-line bg-surface-2 px-3 py-3 text-ink transition-colors hover:border-info/50 hover:bg-surface-3 focus-visible:ring-2 focus-visible:ring-info/70 focus-visible:outline-none"
              aria-label={option.label}
            >
              <span
                className={`text-3xl leading-none ${color === 'w' ? 'text-ink' : 'text-ink'}`}
                style={{ textShadow: color === 'w' ? '0 1px 2px rgba(0,0,0,0.55)' : '0 0 1px rgba(233,237,243,0.6)' }}
                aria-hidden="true"
              >
                {color === 'w' ? option.white : option.black}
              </span>
              <span className="text-xs font-medium text-ink-muted">{option.label}</span>
            </button>
          ))}
        </div>
        <button type="button" className="btn-ghost mt-3 w-full" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </div>
  );
}
