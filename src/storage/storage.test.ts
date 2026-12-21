import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { SavedGame } from '../types/chess';
import { destroyDb, getDb } from './db';
import {
  clearGames,
  computeGameStats,
  deleteGame,
  getGame,
  getGameStats,
  listGames,
  saveGame,
} from './gamesRepository';
import { clearSession, loadSession, saveSession } from './sessionRepository';
import { DEFAULT_SETTINGS, loadSettings, saveSettings } from './settingsRepository';
import { eraseAllData, exportAllData, importAllData } from './backupRepository';

function makeGame(id: string, overrides: Partial<SavedGame> = {}): SavedGame {
  return {
    id,
    createdAt: 1000,
    updatedAt: 2000,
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
    result: '*',
    endReason: null,
    finished: false,
    ...overrides,
  };
}

beforeEach(async () => {
  await destroyDb();
});

afterEach(async () => {
  await destroyDb();
});

describe('partidas guardadas (IndexedDB)', () => {
  it('guarda, lê, lista por data e elimina partidas', async () => {
    await saveGame(makeGame('a', { updatedAt: 100 }));
    await saveGame(makeGame('b', { updatedAt: 300 }));
    await saveGame(makeGame('c', { updatedAt: 200 }));

    expect((await getGame('b'))?.id).toBe('b');
    expect(await getGame('missing')).toBeNull();

    const list = await listGames();
    expect(list.map((g) => g.id)).toEqual(['b', 'c', 'a']);

    await deleteGame('b');
    expect((await listGames()).map((g) => g.id)).toEqual(['c', 'a']);

    await clearGames();
    expect(await listGames()).toEqual([]);
  });

  it('atualiza uma partida existente sem duplicar', async () => {
    await saveGame(makeGame('a'));
    await saveGame(makeGame('a', { result: '1-0', finished: true, updatedAt: 5000 }));
    const list = await listGames();
    expect(list).toHaveLength(1);
    expect(list[0].result).toBe('1-0');
    expect(list[0].finished).toBe(true);
  });

  it('calcula estatísticas reais a partir das partidas guardadas', () => {
    const stats = computeGameStats([
      makeGame('a', { finished: true, result: '1-0', updatedAt: 10 }),
      makeGame('b', { finished: true, result: '0-1', updatedAt: 30 }),
      makeGame('c', { finished: true, result: '1/2-1/2', updatedAt: 20 }),
      makeGame('d', { finished: false, result: '*', updatedAt: 5 }),
    ]);
    expect(stats.total).toBe(4);
    expect(stats.finished).toBe(3);
    expect(stats.unfinished).toBe(1);
    expect(stats.whiteWins).toBe(1);
    expect(stats.blackWins).toBe(1);
    expect(stats.draws).toBe(1);
    expect(stats.totalMoves).toBe(4);
    expect(stats.lastPlayedAt).toBe(30);
  });

  it('getGameStats lê do armazenamento', async () => {
    await saveGame(makeGame('a', { finished: true, result: '1-0' }));
    const stats = await getGameStats();
    expect(stats.total).toBe(1);
    expect(stats.whiteWins).toBe(1);
    expect(computeGameStats([])).toEqual({
      total: 0,
      finished: 0,
      unfinished: 0,
      whiteWins: 0,
      blackWins: 0,
      draws: 0,
      totalMoves: 0,
      lastPlayedAt: null,
    });
  });
});

describe('sessão em curso e preferências', () => {
  it('guarda e limpa a sessão em curso', async () => {
    expect(await loadSession()).toBeNull();
    await saveSession(makeGame('session-1'));
    expect((await loadSession())?.id).toBe('session-1');
    await clearSession();
    expect(await loadSession()).toBeNull();
  });

  it('ignora dados de sessão corrompidos', async () => {
    const db = await getDb();
    await db.put('kv', { id: 123, lixo: true }, 'current-game');
    expect(await loadSession()).toBeNull();
  });

  it('usa preferências por omissão quando não existem dados guardados', async () => {
    const settings = await loadSettings();
    expect(settings).toEqual(DEFAULT_SETTINGS);
  });

  it('guarda preferências e descarta valores inválidos', async () => {
    await saveSettings({ ...DEFAULT_SETTINGS, level: 'advanced', preferredColor: 'b', showAnimations: false });
    expect(await loadSettings()).toEqual({
      ...DEFAULT_SETTINGS,
      level: 'advanced',
      preferredColor: 'b',
      showAnimations: false,
    });

    const db = await getDb();
    await db.put('kv', { level: 'super', showLegalMoves: 'sim', preferredColor: 'b' }, 'settings');
    const sanitized = await loadSettings();
    expect(sanitized.level).toBe(DEFAULT_SETTINGS.level);
    expect(sanitized.showLegalMoves).toBe(true);
    expect(sanitized.preferredColor).toBe('b');
  });
});

describe('exportar, importar e apagar dados', () => {
  it('exporta e reimporta todos os dados', async () => {
    await saveGame(makeGame('a', { updatedAt: 50, finished: true, result: '1-0' }));
    await saveSettings({ ...DEFAULT_SETTINGS, level: 'beginner', showCoordinates: false });

    const backup = await exportAllData();
    expect(backup.app).toBe('ai-chess-coach');
    expect(backup.version).toBe(1);
    expect(backup.games).toHaveLength(1);

    await eraseAllData();
    expect(await listGames()).toEqual([]);
    expect(await loadSettings()).toEqual(DEFAULT_SETTINGS);

    const result = await importAllData(JSON.stringify(backup));
    expect(result).toEqual({ ok: true, importedGames: 1, settingsImported: true });
    expect((await listGames())[0].id).toBe('a');
    expect((await loadSettings()).level).toBe('beginner');
    expect((await loadSettings()).showCoordinates).toBe(false);
  });

  it('não apaga partidas existentes ao importar', async () => {
    await saveGame(makeGame('existing'));
    const backup = await exportAllData();
    await saveGame(makeGame('b'));
    const result = await importAllData(JSON.stringify(backup));
    expect(result.ok).toBe(true);
    expect((await listGames()).map((g) => g.id).sort()).toEqual(['b', 'existing']);
  });

  it('rejeita ficheiros inválidos ou de outra aplicação', async () => {
    expect((await importAllData('não é json')).ok).toBe(false);
    expect((await importAllData('{"app":"outra"}')).ok).toBe(false);
    const badGame = JSON.stringify({ app: 'ai-chess-coach', version: 1, games: [{ id: 'x' }], settings: {} });
    const result = await importAllData(badGame);
    expect(result.ok).toBe(false);
    expect(await listGames()).toEqual([]);
  });
});
