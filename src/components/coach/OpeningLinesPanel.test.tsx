import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { OpeningLinesPanel } from './OpeningLinesPanel';
import { COURSE_LINES } from '../../repertoire/lines';

function renderPanel(
  courseId: 'london' | 'caro-kann' | 'slav',
  moves: { san: string }[],
  openingComplete = false,
) {
  return render(
    <MemoryRouter>
      <OpeningLinesPanel courseId={courseId} moves={moves} openingComplete={openingComplete} />
    </MemoryRouter>,
  );
}

describe('OpeningLinesPanel', () => {
  it('mostra as situações estudadas e distingue a linha em estudo das linhas possíveis', () => {
    const line = COURSE_LINES.london[0];
    renderPanel('london', line.moves.slice(0, 1).map((san) => ({ san })));

    expect(screen.getByText('Linhas da abertura')).toBeInTheDocument();
    expect(screen.getByText(`${COURSE_LINES.london.length} situações`)).toBeInTheDocument();
    expect(screen.getAllByText('Em estudo')).toHaveLength(1);
    expect(screen.queryByText('Nesta linha')).not.toBeInTheDocument();
    expect(screen.getAllByText('Possível')).toHaveLength(COURSE_LINES.london.length - 1);
    expect(screen.getByText(/Treinar meio-jogo/)).toBeInTheDocument();
  });

  it('só marca a linha como concluída quando a abertura termina', () => {
    const line = COURSE_LINES.slav[0];
    const { unmount } = renderPanel('slav', line.moves.map((san) => ({ san })));

    expect(screen.getByText(`${COURSE_LINES.slav.length} situações`)).toBeInTheDocument();
    expect(screen.queryByText('Concluída')).not.toBeInTheDocument();
    expect(screen.getAllByText('Em estudo')).toHaveLength(1);
    unmount();

    renderPanel('slav', line.moves.map((san) => ({ san })), true);
    expect(screen.getByText('Concluída')).toBeInTheDocument();
    expect(screen.queryByText('Em estudo')).not.toBeInTheDocument();
    expect(screen.getByText(/Treino de meio-jogo após a Slav/)).toBeInTheDocument();
  });
});
