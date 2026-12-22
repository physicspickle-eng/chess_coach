import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { OpeningLinesPanel } from './OpeningLinesPanel';
import { COURSE_LINES } from '../../repertoire/lines';

function renderPanel(courseId: 'london' | 'caro-kann' | 'slav', moves: { san: string }[]) {
  return render(
    <MemoryRouter>
      <OpeningLinesPanel courseId={courseId} moves={moves} />
    </MemoryRouter>,
  );
}

describe('OpeningLinesPanel', () => {
  it('mostra as situações estudadas e marca a linha ativa', () => {
    const line = COURSE_LINES.london[0];
    renderPanel('london', line.moves.slice(0, 3).map((san) => ({ san })));

    expect(screen.getByText('Linhas da abertura')).toBeInTheDocument();
    expect(screen.getByText('5 situações')).toBeInTheDocument();
    expect(screen.getByText('Em estudo')).toBeInTheDocument();
    expect(screen.getByText(/Treinar meio-jogo/)).toBeInTheDocument();
  });

  it('marca a linha como concluída e mostra o módulo de meio-jogo do curso', () => {
    const line = COURSE_LINES.slav[0];
    renderPanel('slav', line.moves.map((san) => ({ san })));

    expect(screen.getByText('4 situações')).toBeInTheDocument();
    expect(screen.getByText('Concluída')).toBeInTheDocument();
    expect(screen.getByText(/Treino de meio-jogo após a Slav/)).toBeInTheDocument();
  });
});
