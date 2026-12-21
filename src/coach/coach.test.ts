import { describe, expect, it } from 'vitest';
import { classifyMove, explainMove, type CoachInput } from './coach';
import type { EngineAnalysis } from '../engine/engine';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

function analysis(overrides: Partial<EngineAnalysis> = {}): EngineAnalysis {
  return { bestMove: null, score: null, depth: 10, pv: [], ...overrides };
}

describe('classificação de jogadas por perda de avaliação', () => {
  it('marca como melhor jogada a que coincide com a do motor', () => {
    const before = analysis({ bestMove: { from: 'e2', to: 'e4' }, score: { type: 'cp', value: 30 } });
    const after = analysis({ score: { type: 'cp', value: 999 } });
    expect(classifyMove(before, after, { from: 'e2', to: 'e4' })).toEqual({ quality: 'best', lossCp: 0 });
  });

  it('aplica os limites de perda: boa, imprecisão, erro e erro grave', () => {
    const before = analysis({ score: { type: 'cp', value: 30 } });
    const played = { from: 'g1', to: 'f3' };
    // after.score é da perspetiva do adversário: -10 equivale a +10 para quem jogou.
    expect(classifyMove(before, analysis({ score: { type: 'cp', value: -10 } }), played).quality).toBe('good');
    expect(classifyMove(before, analysis({ score: { type: 'cp', value: 0 } }), played)).toMatchObject({
      quality: 'inaccuracy',
      lossCp: 30,
    });
    expect(classifyMove(before, analysis({ score: { type: 'cp', value: 60 } }), played)).toMatchObject({
      quality: 'mistake',
      lossCp: 90,
    });
    expect(classifyMove(before, analysis({ score: { type: 'cp', value: 200 } }), played)).toMatchObject({
      quality: 'blunder',
      lossCp: 230,
    });
  });

  it('trata xeque-mate como avaliação decisiva', () => {
    const before = analysis({ score: { type: 'cp', value: 20 } });
    const played = { from: 'd8', to: 'h4' };
    const after = analysis({ score: { type: 'mate', value: -1 } });
    // Xeque-mate do adversário (mate -1 da perspetiva dele = +mate para quem jogou).
    const result = classifyMove(before, analysis({ score: { type: 'mate', value: 1 } }), played);
    expect(result.quality).toBe('blunder');
    expect(result.lossCp).toBeGreaterThan(1000);
    // Antes o adversário tinha mate e agora não: o motor considerava a posição ganha.
    const lostWin = classifyMove(
      analysis({ score: { type: 'mate', value: 3 } }),
      analysis({ score: { type: 'mate', value: 1 } }),
      played,
    );
    expect(lostWin.quality).toBe('blunder');
    expect(after.score).toEqual({ type: 'mate', value: -1 });
  });
});

describe('explicação pedagógica de uma jogada', () => {
  function input(overrides: Partial<CoachInput> = {}): CoachInput {
    return {
      fenBefore: START,
      san: 'e4',
      from: 'e2',
      to: 'e4',
      mover: 'w',
      level: 'intermediate',
      before: analysis({
        bestMove: { from: 'e2', to: 'e4' },
        score: { type: 'cp', value: 25 },
        pv: ['e2e4', 'e7e5', 'g1f3'],
      }),
      after: analysis({ score: { type: 'cp', value: 20 }, pv: ['g8f6'] }),
      ...overrides,
    };
  }

  it('explica a melhor jogada sem alternativa e com uma seta', () => {
    const explanation = explainMove(input());
    expect(explanation.quality).toBe('best');
    expect(explanation.qualityLabel).toBe('Melhor jogada');
    expect(explanation.immediate).toBe('O peão de e2 avança para e4.');
    expect(explanation.strategic).toContain('centro');
    expect(explanation.consequence).toContain('+0.25');
    expect(explanation.consequence).toContain('-0.20');
    expect(explanation.alternative).toBeNull();
    expect(explanation.arrows).toEqual([{ from: 'e2', to: 'e4', kind: 'played' }]);
  });

  it('mostra a alternativa e uma segunda seta quando a jogada não é a melhor', () => {
    const explanation = explainMove(
      input({
        san: 'd4',
        from: 'd2',
        to: 'd4',
        after: analysis({ score: { type: 'cp', value: 150 } }),
      }),
    );
    expect(explanation.quality).toBe('blunder');
    expect(explanation.bestMoveSan).toBe('e4');
    expect(explanation.alternative).toContain('e4');
    expect(explanation.alternative).toContain('Linha principal');
    expect(explanation.arrows).toEqual([
      { from: 'd2', to: 'd4', kind: 'played' },
      { from: 'e2', to: 'e4', kind: 'better' },
    ]);
  });

  it('descreve capturas, roque e xeque-mate com factos do tabuleiro', () => {
    const capture = explainMove(
      input({
        fenBefore: 'rnbqkbnr/ppp1pppp/8/3p4/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        san: 'exd5',
        from: 'e4',
        to: 'd5',
        before: analysis({ bestMove: { from: 'e4', to: 'd5' }, score: { type: 'cp', value: 40 } }),
      }),
    );
    expect(capture.immediate).toContain('O peão de e4 captura em d5.');
    expect(capture.immediate).toContain('Captura um peão.');

    const castle = explainMove(
      input({
        fenBefore: 'rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
        san: 'O-O',
        from: 'e1',
        to: 'g1',
        before: analysis({ bestMove: { from: 'e1', to: 'g1' }, score: { type: 'cp', value: 15 } }),
      }),
    );
    expect(castle.immediate).toContain('roque pequeno');
    expect(castle.strategic).toContain('rei em segurança');

    const mate = explainMove(
      input({
        fenBefore: 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2',
        san: 'Qh4#',
        from: 'd8',
        to: 'h4',
        mover: 'b',
        before: analysis({ bestMove: { from: 'd8', to: 'h4' }, score: { type: 'mate', value: 1 } }),
        after: analysis({ score: { type: 'mate', value: 0 } }),
      }),
    );
    expect(mate.immediate).toContain('Dama de d8 para h4.');
    expect(mate.immediate).toContain('É xeque-mate.');
  });
});
