import { useMemo, type CSSProperties } from 'react';
import { Chessboard, type Arrow, type ChessboardOptions, type PieceHandlerArgs } from 'react-chessboard';
import type { PlayerColor } from '../../types/chess';
import { fenTurn, parseFenPieces } from '../../chess/fen/fen';
import { BOARD_COLORS } from './boardTheme';

export type ChessBoardViewProps = {
  fen: string;
  orientation: PlayerColor;
  /** Permite arrastar e clicar para jogar. */
  interactive: boolean;
  selectedSquare: string | null;
  legalTargets: string[];
  lastMove: { from: string; to: string } | null;
  checkSquare: string | null;
  showLegalMoves: boolean;
  highlightLastMove: boolean;
  showCoordinates: boolean;
  showAnimations: boolean;
  onSquareClick: (square: string) => void;
  onMove: (from: string, to: string) => boolean;
  /** Setas pedagógicas (preparado para a Fase 3). */
  arrows?: Arrow[];
};

/**
 * Tabuleiro interativo (react-chessboard) com a camada visual pedagógica.
 * As regras são validadas fora deste componente (chess.js).
 */
export function ChessBoardView({
  fen,
  orientation,
  interactive,
  selectedSquare,
  legalTargets,
  lastMove,
  checkSquare,
  showLegalMoves,
  highlightLastMove,
  showCoordinates,
  showAnimations,
  onSquareClick,
  onMove,
  arrows,
}: ChessBoardViewProps) {
  const pieces = useMemo(() => parseFenPieces(fen), [fen]);
  const turn = fenTurn(fen);

  const squareStyles = useMemo(() => {
    const styles: Record<string, CSSProperties> = {};
    const add = (square: string, style: CSSProperties) => {
      styles[square] = { ...(styles[square] ?? {}), ...style };
    };

    if (highlightLastMove && lastMove) {
      add(lastMove.from, { backgroundColor: BOARD_COLORS.lastMove });
      add(lastMove.to, { backgroundColor: BOARD_COLORS.lastMove });
    }

    if (checkSquare) {
      add(checkSquare, { background: BOARD_COLORS.check });
    }

    if (selectedSquare) {
      add(selectedSquare, { backgroundColor: BOARD_COLORS.selected });
    }

    if (showLegalMoves && selectedSquare) {
      for (const square of legalTargets) {
        if (pieces[square]) {
          add(square, { boxShadow: BOARD_COLORS.legalCaptureRing });
        } else {
          add(square, { background: BOARD_COLORS.legalDot });
        }
      }
    }

    return styles;
  }, [checkSquare, highlightLastMove, lastMove, legalTargets, pieces, selectedSquare, showLegalMoves]);

  const options = useMemo<ChessboardOptions>(
    () => ({
      id: 'coach-board',
      position: fen,
      boardOrientation: orientation === 'w' ? 'white' : 'black',
      allowDragging: interactive,
      allowDragOffBoard: false,
      canDragPiece: ({ piece }: PieceHandlerArgs) => interactive && piece.pieceType[0] === turn,
      onPieceDrop: ({ sourceSquare, targetSquare }) =>
        targetSquare ? onMove(sourceSquare, targetSquare) : false,
      onSquareClick: ({ square }) => {
        if (interactive) onSquareClick(square);
      },
      squareStyles,
      darkSquareStyle: { backgroundColor: BOARD_COLORS.darkSquare },
      lightSquareStyle: { backgroundColor: BOARD_COLORS.lightSquare },
      darkSquareNotationStyle: { color: BOARD_COLORS.darkNotation },
      lightSquareNotationStyle: { color: BOARD_COLORS.lightNotation },
      showNotation: showCoordinates,
      showAnimations,
      animationDurationInMs: showAnimations ? 180 : 0,
      boardStyle: {
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow:
          '0 30px 70px -34px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.06), 0 0 0 6px rgba(23, 31, 27, 0.55)',
      },
      allowDrawingArrows: false,
      clearArrowsOnClick: false,
      clearArrowsOnPositionChange: false,
      arrows: arrows ?? [],
      arrowOptions: {
        colors: { default: '#91b9dc', shift: '#d98282', ctrl: '#b7d7a8', alt: '#d8b77a', meta: '#91b9dc' },
        color: '#91b9dc',
        secondaryColor: '#d98282',
        tertiaryColor: '#9bcb91',
        arrowLengthReducerDenominator: 9,
        sameTargetArrowLengthReducerDenominator: 9,
        arrowWidthDenominator: 9,
        activeArrowWidthMultiplier: 1.4,
        opacity: 0.82,
        activeOpacity: 1,
        arrowStartOffset: 0,
      },
    }),
    [
      arrows,
      checkSquare,
      fen,
      interactive,
      legalTargets,
      onMove,
      onSquareClick,
      orientation,
      selectedSquare,
      showAnimations,
      showCoordinates,
      squareStyles,
      turn,
    ],
  );

  return (
    <div className="w-full select-none" data-testid="chessboard-wrapper">
      <Chessboard options={options} />
    </div>
  );
}
