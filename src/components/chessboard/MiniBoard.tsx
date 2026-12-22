import { useMemo } from 'react';
import { parseFenPieces } from '../../chess/fen/fen';
import { BOARD_COLORS } from './boardTheme';

const GLYPHS: Record<string, string> = {
  k: '♚',
  q: '♛',
  r: '♜',
  b: '♝',
  n: '♞',
  p: '♟',
  K: '♔',
  Q: '♕',
  R: '♖',
  B: '♗',
  N: '♘',
  P: '♙',
};

type MiniBoardProps = {
  fen: string;
  className?: string;
  /** Casas a destacar (ex.: casa de destino da ideia principal). */
  highlight?: string[];
  /** Nome acessível. Sem nome, o tabuleiro fica decorativo. */
  ariaLabel?: string;
};

/** Tabuleiro decorativo pequeno para pré-visualizar uma abertura. */
export function MiniBoard({ fen, className = '', highlight = [], ariaLabel }: MiniBoardProps) {
  const pieces = useMemo(() => parseFenPieces(fen), [fen]);
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  return (
    <div
      className={`grid aspect-square w-full grid-cols-8 overflow-hidden rounded-xl border border-line ${className}`}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : 'true'}
    >
      {Array.from({ length: 64 }, (_, index) => {
        const row = Math.floor(index / 8);
        const col = index % 8;
        const square = `${files[col]}${8 - row}`;
        const isLight = (row + col) % 2 === 0;
        const piece = pieces[square];
        return (
          <span
            key={square}
            className="flex items-center justify-center text-[clamp(10px,1.5vw,16px)] leading-none select-none"
            style={{
              backgroundColor: highlight.includes(square)
                ? 'rgba(216, 183, 122, 0.65)'
                : isLight
                  ? BOARD_COLORS.lightSquare
                  : BOARD_COLORS.darkSquare,
              color: piece && piece === piece.toUpperCase() ? '#fbfaf4' : '#131a17',
              textShadow:
                piece && piece === piece.toUpperCase()
                  ? '0 0 1px rgba(11, 16, 14, 0.95), 0 1px 1px rgba(11, 16, 14, 0.85), 0 0 2px rgba(11, 16, 14, 0.6)'
                  : 'none',
            }}
          >
            {piece ? GLYPHS[piece] ?? '' : ''}
          </span>
        );
      })}
    </div>
  );
}
