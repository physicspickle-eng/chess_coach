import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { TacticPlayer } from './TacticPlayer';
import type { TacticExercise } from '../../tactics/exercises';

const PUZZLE: TacticExercise = {
  id: 'test-mate-two',
  title: 'Mate em dois de teste',
  category: 'Mate em dois',
  difficulty: 'intermediate',
  fen: '4r3/1k6/pp3P2/1b5p/3R1p2/P1R2P2/1P4PP/6K1 b - - 0 35',
  side: 'b',
  expected: 'Re1+',
  solution: ['Re1+', 'Kf2', 'Rf1#'],
  objective: 'Encontra o mate em dois.',
  hints: ['Procura um xeque.', 'O rei branco tem de sair.', 'A torre dá mate na primeira fila.'],
  explanation: 'Re1+ Kf2 Rf1#.',
};

function clickSquare(square: string) {
  const element = document.querySelector(`[data-square="${square}"]`);
  if (!element) throw new Error(`Casa não encontrada: ${square}`);
  fireEvent.click(element);
}

describe('TacticPlayer — solução multi-lance', () => {
  it('aplica a resposta forçada do adversário e conclui a sequência', async () => {
    const onRecord = vi.fn(async () => undefined);
    render(<TacticPlayer exercise={PUZZLE} entry={undefined} onRecord={onRecord} />);

    // Re1+ (torre de e8 para e1).
    clickSquare('e8');
    clickSquare('e1');
    expect(await screen.findByText(/O adversário está a responder/)).toBeInTheDocument();

    // O adversário responde Kf2 e o utilizador continua com Rf1#.
    await waitFor(() => {
      expect(screen.getByText('Jogada 2 de 2 desta combinação.')).toBeInTheDocument();
    });
    clickSquare('e1');
    clickSquare('f1');

    expect(await screen.findByText(/Certo: Re1\+ Kf2 Rf1#/)).toBeInTheDocument();
    expect(onRecord).toHaveBeenCalledWith(true);
  });
});
