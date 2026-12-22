import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { LessonPlayer } from './LessonPlayer';
import { LONDON_LESSONS } from '../../repertoire/london/lessons';

const mocks = vi.hoisted(() => ({
  analyze: vi.fn(),
  updateMemory: vi.fn(async () => ({})),
}));

vi.mock('../../hooks/useEngine', () => ({
  useEngine: () => ({ analyze: mocks.analyze }),
}));

vi.mock('../../hooks/useCoachMemory', () => ({
  useCoachMemory: () => ({ memory: null, loaded: true, update: mocks.updateMemory }),
}));

function renderLesson(lesson = LONDON_LESSONS[0]) {
  render(
    <LessonPlayer
      courseId="london"
      lesson={lesson}
      totalModules={12}
      completed={false}
      hasNext
      nextLessonTitle="Módulo 2"
      onComplete={vi.fn(async () => undefined)}
      onExit={vi.fn()}
      onNextLesson={vi.fn()}
    />,
  );
  return lesson;
}

async function openPositions(lesson = LONDON_LESSONS[0]) {
  renderLesson(lesson);
  fireEvent.click(screen.getByRole('button', { name: /Começar as posições/ }));
  await screen.findByText(`Posição 1 de ${lesson.steps.length}`);
}

function clickSquare(square: string) {
  const element = document.querySelector(`[data-square="${square}"]`);
  if (!element) throw new Error(`Casa não encontrada: ${square}`);
  fireEvent.click(element);
}

function playMove(from: string, to: string) {
  clickSquare(from);
  clickSquare(to);
}

beforeEach(() => {
  cleanup();
  mocks.analyze.mockReset();
  mocks.updateMemory.mockClear();
  // Análise determinística: Stockfish sugere d4 (presente na pv) com avaliação estável.
  mocks.analyze.mockImplementation(async () => ({
    bestMove: { from: 'd2', to: 'd4' },
    score: { type: 'cp', value: 20 },
    depth: 10,
    pv: ['d2d4'],
  }));
});

describe('LessonPlayer — alternativa do repertório', () => {
  it('mostra a alternativa do repertório separada da sugestão do Stockfish e não fica presa', async () => {
    await openPositions();

    // 1.Nf3 é uma alternativa do repertório, não a jogada principal (1.d4).
    playMove('g1', 'f3');

    expect(await screen.findByText('A tua jogada: Nf3')).toBeInTheDocument();
    expect(screen.getByText('Alternativa do repertório')).toBeInTheDocument();
    expect(screen.getByText(/Nf3 é uma alternativa do repertório London System/)).toBeInTheDocument();

    // A sugestão do motor aparece identificada como Stockfish, não como alternativa do repertório.
    expect(screen.getByText(/Sugestão do Stockfish/)).toBeInTheDocument();
    expect(screen.queryByText('Alternativa:')).not.toBeInTheDocument();
    expect(screen.queryByText(/alternativa conhecida/i)).not.toBeInTheDocument();

    // Não avança sozinha nem bloqueia o utilizador.
    expect(screen.getByText(`Posição 1 de ${LONDON_LESSONS[0].steps.length}`)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Explorar esta alternativa/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Voltar ao repertório/ })).toBeInTheDocument();
    expect(screen.queryByText(/Posição resolvida/)).not.toBeInTheDocument();

    // Voltar ao repertório repõe a posição estudada e recomenda d4.
    fireEvent.click(screen.getByRole('button', { name: /Voltar ao repertório/ }));
    expect(await screen.findByText('Voltámos à posição estudada.')).toBeInTheDocument();
    expect(screen.getByText(/Jogada recomendada do repertório/)).toHaveTextContent('d4');
    expect(screen.getByText(`Posição 1 de ${LONDON_LESSONS[0].steps.length}`)).toBeInTheDocument();
    expect(screen.queryByText('Alternativa do repertório')).not.toBeInTheDocument();

    // A jogada recomendada resolve a posição.
    playMove('d2', 'd4');
    expect(await screen.findByText('A tua jogada: d4')).toBeInTheDocument();
    expect(screen.getByText(/Posição resolvida/)).toBeInTheDocument();
  });
});

describe('LessonPlayer — desvio', () => {
  it('avalia a3 com o Stockfish mesmo fora do repertório e explica o motivo', async () => {
    await openPositions();

    playMove('a2', 'a3');

    expect(await screen.findByText('A tua jogada: a3')).toBeInTheDocument();
    expect(screen.getByText('Fora do repertório')).toBeInTheDocument();
    expect(
      screen.getByText(/A tua jogada fica fora da linha estudada do London System\. .*O Stockfish classifica-a como/),
    ).toBeInTheDocument();
    const deviationBubble = screen.getByText(/Saíste da linha London System/).closest('[role="status"]');
    expect(deviationBubble).toBeInTheDocument();
    expect(deviationBubble).toHaveTextContent(/Jogada do repertório:\s*d4/);
    expect(screen.queryByText(/não pertence à linha estudada/)).not.toBeInTheDocument();

    // O treinador classifica a jogada com o Stockfish e explica a perda de avaliação.
    expect(screen.getByText('Imprecisão')).toBeInTheDocument();
    expect(screen.getByText(/O Stockfish classifica-a como imprecisão/)).toBeInTheDocument();
    expect(screen.queryByText('Alternativa do repertório')).not.toBeInTheDocument();
    expect(screen.queryByText(/Sugestão do Stockfish/)).not.toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Nível de explicação' })).not.toBeInTheDocument();

    // Ações disponíveis para voltar ou explorar.
    expect(screen.getByRole('button', { name: /Voltar ao repertório/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Explorar esta alternativa/ })).toBeInTheDocument();
    expect(screen.getByText(`Posição 1 de ${LONDON_LESSONS[0].steps.length}`)).toBeInTheDocument();
  });
});

describe('LessonPlayer — exploração', () => {
  it('explora uma alternativa do repertório sem saltar de posição e segue para a próxima', async () => {
    await openPositions();

    playMove('g1', 'f3');
    await screen.findByText('A tua jogada: Nf3');
    fireEvent.click(screen.getByRole('button', { name: /Explorar esta alternativa/ }));

    // Entra em exploração e mantém a posição atual.
    expect(await screen.findByText(/Modo exploração: podes jogar os dois lados no tabuleiro/)).toBeInTheDocument();
    expect(screen.getByText(`Posição 1 de ${LONDON_LESSONS[0].steps.length}`)).toBeInTheDocument();
    expect(
      screen.getByText(/Nf3 é uma alternativa do repertório London System\. Podes jogar os dois lados/),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Seguir para a próxima posição/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Voltar ao repertório/ })).toBeInTheDocument();

    // Joga o lado das pretas sem sair da exploração nem avançar.
    playMove('e7', 'e5');
    expect(screen.getByText(/Modo exploração: podes jogar os dois lados no tabuleiro/)).toBeInTheDocument();
    expect(screen.getByText(`Posição 1 de ${LONDON_LESSONS[0].steps.length}`)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Seguir para a próxima posição/ }));
    expect(await screen.findByText(`Posição 2 de ${LONDON_LESSONS[0].steps.length}`)).toBeInTheDocument();
    expect(screen.getByText(`Posição 2 de ${LONDON_LESSONS[0].steps.length}`)).toBeInTheDocument();
    expect(screen.queryByText(/Modo exploração/)).not.toBeInTheDocument();
  });

  it('explora um desvio e volta ao repertório repondo a posição estudada', async () => {
    await openPositions();

    playMove('a2', 'a3');
    await screen.findByText('A tua jogada: a3');
    fireEvent.click(screen.getByRole('button', { name: /Explorar esta alternativa/ }));

    expect(await screen.findByText(/Modo exploração: podes jogar os dois lados no tabuleiro/)).toBeInTheDocument();
    expect(screen.getByText(`Posição 1 de ${LONDON_LESSONS[0].steps.length}`)).toBeInTheDocument();
    expect(screen.getByText('Fora do repertório')).toBeInTheDocument();

    // Explora livremente com as pretas.
    playMove('e7', 'e5');
    expect(screen.getByText(`Posição 1 de ${LONDON_LESSONS[0].steps.length}`)).toBeInTheDocument();

    // Volta à posição estudada e permite resolver com a jogada recomendada.
    fireEvent.click(screen.getByRole('button', { name: /Voltar ao repertório/ }));
    expect(await screen.findByText('Voltámos à posição estudada.')).toBeInTheDocument();
    expect(screen.getByText(/Jogada recomendada do repertório/)).toHaveTextContent('d4');
    expect(screen.getByText(`Posição 1 de ${LONDON_LESSONS[0].steps.length}`)).toBeInTheDocument();
    expect(screen.queryByText('Fora do repertório')).not.toBeInTheDocument();
    expect(screen.queryByText(/Modo exploração/)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Ver pista/ })).toBeInTheDocument();

    playMove('d2', 'd4');
    expect(await screen.findByText('A tua jogada: d4')).toBeInTheDocument();
    expect(screen.getByText(/Posição resolvida/)).toBeInTheDocument();
  });
});

describe('LessonPlayer — tabuleiro ilustrativo da teoria', () => {
  it('mostra o tabuleiro ilustrativo com legenda na etapa de teoria', () => {
    renderLesson(LONDON_LESSONS[0]);

    const board = screen.getByRole('img', { name: /Tabuleiro ilustrativo/ });
    expect(board).toBeInTheDocument();
    expect(board.children).toHaveLength(64);
    expect(
      screen.getByText('Estrutura London com peões em d4, c3 e e3, bispo em f4 e cavalo em f3.'),
    ).toBeInTheDocument();
    expect(screen.getByText('Pontos-chave')).toBeInTheDocument();
    expect(screen.getByText('Erros comuns')).toBeInTheDocument();
  });
});

describe('LessonPlayer — módulo de meio-jogo', () => {
  it('não chama linha estudada à resposta do exercício de meio-jogo', async () => {
    await openPositions(LONDON_LESSONS[8]);

    playMove('e3', 'e4');

    expect(await screen.findByText('A tua jogada: e4')).toBeInTheDocument();
    expect(screen.getByText(/Resposta certa do exercício: e4/)).toBeInTheDocument();
    expect(screen.queryByText(/Segue a linha estudada/)).not.toBeInTheDocument();
    expect(screen.queryByText(/A seguir na linha estudada/)).not.toBeInTheDocument();
  });
});
