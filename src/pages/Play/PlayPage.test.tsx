import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { PlayPage } from './PlayPage';
import { SettingsProvider } from '../../hooks/useSettings';
import type { SavedGame } from '../../types/chess';
import { COURSE_LINES } from '../../repertoire/lines';

// Armazenamento em memória para testar a integração da página sem depender do estado entre testes.
const memory = vi.hoisted(() => ({
  games: new Map<string, SavedGame>(),
  session: null as SavedGame | null,
  reset() {
    this.games.clear();
    this.session = null;
  },
}));

vi.mock('../../storage/sessionRepository', () => ({
  loadSession: async () => memory.session,
  saveSession: async (game: SavedGame) => {
    memory.session = game;
  },
  clearSession: async () => {
    memory.session = null;
  },
}));

vi.mock('../../storage/gamesRepository', () => ({
  saveGame: async (game: SavedGame) => {
    memory.games.set(game.id, game);
  },
  getGame: async (id: string) => memory.games.get(id) ?? null,
}));

beforeEach(() => {
  memory.reset();
});

function renderPlay() {
  return render(
    <MemoryRouter>
      <SettingsProvider>
        <PlayPage />
      </SettingsProvider>
    </MemoryRouter>,
  );
}

function clickSquare(square: string) {
  const element = document.querySelector(`[data-square="${square}"]`);
  if (!element) throw new Error(`Casa ${square} não encontrada no tabuleiro.`);
  fireEvent.click(element);
}

describe('página do tabuleiro (integração)', () => {
  it('desenha as 64 casas e joga um movimento por clique', async () => {
    renderPlay();
    await screen.findByText('Vez das brancas');

    expect(document.querySelectorAll('[data-square]')).toHaveLength(64);
    expect(screen.getByText('Linhas da abertura')).toBeInTheDocument();
    expect(screen.getByText(`${COURSE_LINES.london.length} situações`)).toBeInTheDocument();
    expect(screen.getByText('London clássico com ...d5 e ...e6')).toBeInTheDocument();

    clickSquare('e2');
    clickSquare('e4');

    expect(await screen.findByRole('button', { name: 'Brancas: e4' })).toBeInTheDocument();
    expect(await screen.findByText('Vez das pretas')).toBeInTheDocument();

    // Movimento ilegal não entra no histórico.
    clickSquare('e4');
    clickSquare('e5');
    expect(screen.queryByRole('button', { name: 'Brancas: e5' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Brancas: e4' })).toBeInTheDocument();
  });

  it('não desloca a página quando uma jogada entra no histórico', async () => {
    const scrollSpy = vi.spyOn(Element.prototype, 'scrollIntoView');
    renderPlay();
    await screen.findByText('Vez das brancas');

    clickSquare('e2');
    clickSquare('e4');
    await screen.findByRole('button', { name: 'Brancas: e4' });
    clickSquare('e7');
    clickSquare('e5');
    await screen.findByRole('button', { name: 'Pretas: e5' });

    expect(scrollSpy).not.toHaveBeenCalled();
    scrollSpy.mockRestore();
  });

  it('mantém o feedback da última jogada do utilizador depois da resposta do adversário', async () => {
    renderPlay();
    await screen.findByText('Vez das brancas');

    clickSquare('e2');
    clickSquare('e4');
    expect(await screen.findByText('A tua jogada: e4')).toBeInTheDocument();

    clickSquare('e7');
    clickSquare('e5');
    expect(await screen.findByRole('button', { name: 'Pretas: e5' })).toBeInTheDocument();
    expect(screen.getByText('A tua jogada: e4')).toBeInTheDocument();
    expect(screen.queryByText('A tua jogada: e5')).not.toBeInTheDocument();
  });

  it('desfaz, navega no histórico e inicia nova partida com confirmação', async () => {
    renderPlay();
    await screen.findByText('Vez das brancas');

    clickSquare('e2');
    clickSquare('e4');
    await screen.findByRole('button', { name: 'Brancas: e4' });
    clickSquare('e7');
    clickSquare('e5');
    await screen.findByRole('button', { name: 'Pretas: e5' });

    // Desfazer retira apenas o último movimento.
    fireEvent.click(screen.getByRole('button', { name: /Desfazer/ }));
    await waitFor(() => {
      expect(screen.queryByRole('button', { name: 'Pretas: e5' })).not.toBeInTheDocument();
    });
    expect(screen.getByRole('button', { name: 'Brancas: e4' })).toBeInTheDocument();

    // Navegar para o início mostra o modo revisão.
    fireEvent.click(screen.getByRole('button', { name: 'Ir para o início' }));
    expect(await screen.findByText(/Modo revisão — jogada 0 de 1/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Voltar à posição atual' }));
    expect(await screen.findByText('Vez das pretas')).toBeInTheDocument();

    // Nova partida pede confirmação quando já existem jogadas.
    fireEvent.click(screen.getByRole('button', { name: /Nova partida/ }));
    expect(await screen.findByText(/Substituir a partida atual/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar' }));
    expect(await screen.findByText(/Ainda sem jogadas/)).toBeInTheDocument();
  });

  it('carrega um FEN, promove um peão e guarda a partida', async () => {
    renderPlay();
    await screen.findByText('Vez das brancas');

    fireEvent.click(screen.getByRole('button', { name: /Importar FEN ou PGN/ }));
    const textarea = screen.getByLabelText(/Cola aqui um FEN/);
    fireEvent.change(textarea, { target: { value: '8/P6k/8/8/8/8/8/7K w - - 0 1' } });
    fireEvent.click(screen.getByRole('button', { name: /Carregar FEN/ }));

    expect(await screen.findByText('Vez das brancas')).toBeInTheDocument();

    clickSquare('a7');
    clickSquare('a8');
    expect(await screen.findByRole('dialog', { name: 'Escolher peça de promoção' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Dama' }));
    expect(await screen.findByRole('button', { name: 'Brancas: a8=Q' })).toBeInTheDocument();

    // A posição com dama em a8 e rei preto em h7 não é xeque-mate: é a vez das pretas.
    expect(await screen.findByText('Vez das pretas')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Guardar$/ }));
    expect(await screen.findByText('Guardada')).toBeInTheDocument();
    expect(memory.games.size).toBe(1);
  });

  it('rejeita um FEN inválido sem alterar a posição', async () => {
    renderPlay();
    await screen.findByText('Vez das brancas');

    fireEvent.click(screen.getByRole('button', { name: /Importar FEN ou PGN/ }));
    fireEvent.change(screen.getByLabelText(/Cola aqui um FEN/), { target: { value: 'fen inválido' } });
    fireEvent.click(screen.getByRole('button', { name: /Carregar FEN/ }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/FEN inválido/);
    expect(screen.getByText('Vez das brancas')).toBeInTheDocument();
  });
});
