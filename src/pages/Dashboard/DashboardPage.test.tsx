import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { DashboardPage } from './DashboardPage';
import { SettingsProvider } from '../../hooks/useSettings';
import { destroyDb } from '../../storage/db';
import { saveGame } from '../../storage/gamesRepository';
import type { SavedGame } from '../../types/chess';
import { allLessons } from '../../repertoire/courses';

function renderDashboard() {
  return render(
    <MemoryRouter>
      <SettingsProvider>
        <DashboardPage />
      </SettingsProvider>
    </MemoryRouter>,
  );
}

function finishedGame(): SavedGame {
  return {
    id: 'g1',
    createdAt: 1000,
    updatedAt: 5000,
    mode: 'local',
    whiteName: 'Brancas',
    blackName: 'Pretas',
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    moves: [
      {
        san: 'e4',
        from: 'e2',
        to: 'e4',
        fenAfter: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
      },
    ],
    pgn: '1. e4 *',
    result: '1-0',
    endReason: 'checkmate',
    finished: true,
  };
}

beforeEach(async () => {
  await destroyDb();
});

afterEach(async () => {
  await destroyDb();
});

describe('Dashboard', () => {
  it('mostra estados vazios honestos quando não existem dados', async () => {
    renderDashboard();

    expect(await screen.findByText('Sem atividade ainda')).toBeInTheDocument();
    expect(screen.getByText('Ainda sem partidas guardadas')).toBeInTheDocument();
    expect(screen.getByText(`0 de ${allLessons().length}`)).toBeInTheDocument();
    expect(screen.getByText('—')).toBeInTheDocument();
    expect(screen.getByText('Ainda não há nenhuma partida em curso. Abre o tabuleiro para começares a jogar.')).toBeInTheDocument();

    // O botão de continuar lição abre o primeiro módulo do London System.
    expect(screen.getByRole('link', { name: /Continuar última lição/ })).toHaveAttribute(
      'href',
      '/aprender?modulo=london-m1',
    );
    const boardLinks = screen.getAllByRole('link', { name: /Abrir o tabuleiro/ });
    expect(boardLinks.length).toBeGreaterThan(0);
    expect(boardLinks[0]).toHaveAttribute('href', '/jogar');
  });

  it('mostra as partidas guardadas e estatísticas reais', async () => {
    await saveGame(finishedGame());
    renderDashboard();

    expect(await screen.findByText('Vitória das brancas')).toBeInTheDocument();
    expect(screen.getByText('1 terminadas · 0 em curso')).toBeInTheDocument();
    expect(screen.queryByText('Sem atividade ainda')).not.toBeInTheDocument();
  });
});
