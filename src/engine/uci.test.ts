import { describe, expect, it } from 'vitest';
import { formatScore, parseBestMove, parseInfoLine, pvToSan, whitePerspective } from './uci';
import { ENGINE_PRESETS, engineLevelFromPlayerLevel, presetFor } from './difficulty';

describe('protocolo UCI — linhas do Stockfish', () => {
  it('lê profundidade, avaliação e linha principal de uma linha info', () => {
    const info = parseInfoLine(
      'info depth 12 seldepth 18 multipv 1 score cp 34 nodes 120000 nps 80000 hashfull 12 tbhits 0 time 1500 pv e2e4 e7e5 g1f3 b8c6',
    );
    expect(info).toEqual({
      depth: 12,
      multipv: 1,
      score: { type: 'cp', value: 34 },
      pv: ['e2e4', 'e7e5', 'g1f3', 'b8c6'],
    });
  });

  it('lê xeque-mate e ignora currmove e linhas info string', () => {
    expect(parseInfoLine('info depth 7 score mate 3 pv h5f7 e8f7 d1h5')).toMatchObject({
      depth: 7,
      score: { type: 'mate', value: 3 },
    });
    expect(parseInfoLine('info depth 2 currmove e2e4 currmovenumber 1 score cp 12 nodes 50 nps 1000')).toMatchObject({
      depth: 2,
      score: { type: 'cp', value: 12 },
      pv: [],
    });
    expect(parseInfoLine('info string NNUE evaluation using nn-61e7af4bb97d.nnue')).toBeNull();
    expect(parseInfoLine('info depth 5 nodes 100 seldepth 5')).toBeNull();
    expect(parseInfoLine('bestmove e2e4')).toBeNull();
  });

  it('lê a melhor jogada, incluindo promoção, e devolve null para (none)', () => {
    expect(parseBestMove('bestmove e2e4 ponder e7e5')).toEqual({ from: 'e2', to: 'e4', promotion: undefined });
    expect(parseBestMove('bestmove a7a8q')).toEqual({ from: 'a7', to: 'a8', promotion: 'q' });
    expect(parseBestMove('bestmove (none)')).toBeNull();
    expect(parseBestMove('info depth 1')).toBeNull();
  });
});

describe('avaliação e notação', () => {
  it('formata centipeões e mates', () => {
    expect(formatScore({ type: 'cp', value: 35 })).toBe('+0.35');
    expect(formatScore({ type: 'cp', value: -120 })).toBe('-1.20');
    expect(formatScore({ type: 'cp', value: 0 })).toBe('0.00');
    expect(formatScore({ type: 'mate', value: 3 })).toBe('M3');
    expect(formatScore({ type: 'mate', value: -2 })).toBe('-M2');
  });

  it('converte a avaliação para a perspetiva das brancas', () => {
    expect(whitePerspective({ type: 'cp', value: 50 }, 'w')).toEqual({ type: 'cp', value: 50 });
    expect(whitePerspective({ type: 'cp', value: 50 }, 'b')).toEqual({ type: 'cp', value: -50 });
    expect(whitePerspective({ type: 'mate', value: 2 }, 'b')).toEqual({ type: 'mate', value: -2 });
  });

  it('converte a linha principal UCI em SAN', () => {
    const fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
    expect(pvToSan(fen, ['e2e4', 'e7e5', 'g1f3', 'b8c6'])).toEqual(['e4', 'e5', 'Nf3', 'Nc6']);
    expect(pvToSan(fen, ['e2e9'])).toEqual([]);
  });
});

describe('níveis do adversário', () => {
  it('tem três níveis com profundidade crescente e skill válido', () => {
    const easy = presetFor('easy');
    const medium = presetFor('medium');
    const hard = presetFor('hard');
    expect(easy.depth).toBeLessThan(medium.depth);
    expect(medium.depth).toBeLessThan(hard.depth);
    for (const preset of Object.values(ENGINE_PRESETS)) {
      expect(preset.skill).toBeGreaterThanOrEqual(0);
      expect(preset.skill).toBeLessThanOrEqual(20);
    }
  });

  it('mapeia o nível do perfil para o nível do motor', () => {
    expect(engineLevelFromPlayerLevel('beginner')).toBe('easy');
    expect(engineLevelFromPlayerLevel('intermediate')).toBe('medium');
    expect(engineLevelFromPlayerLevel('advanced')).toBe('hard');
  });
});
