import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import {
  teachGameFinished,
  teachLessonMilestone,
  teachOpponentMove,
  teachUserMove,
  type TeachUserMoveInput,
} from './teaching';
import { trackRepertoire } from './openingRecognition';
import { getOpeningTree, positionKey } from '../repertoire/tree';
import { COURSE_LINES } from '../repertoire/lines';
import type { EngineAnalysis } from '../engine/engine';
import {
  emptyCoachMemory,
  recordCourseStudied,
  recordDeviation,
  recordPositionAttempt,
  revisionRecommendations,
} from '../storage/coachMemoryRepository';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

function analysis(overrides: Partial<EngineAnalysis> = {}): EngineAnalysis {
  return { bestMove: null, score: null, depth: 10, pv: [], ...overrides };
}

function uciSan(fen: string, move: { from: string; to: string; promotion?: string }): string {
  const chess = new Chess(fen);
  return chess.move(move).san;
}

function play(fen: string, san: string): { fen: string; san: string; from: string; to: string; promotion?: string } {
  const chess = new Chess(fen);
  const move = chess.move(san);
  return { fen: chess.fen(), san: move.san, from: move.from, to: move.to, promotion: move.promotion };
}

/** Constrói o histórico a partir do início (SAN). */
function history(fens: string[], sans: string[]): { moves: { san: string; from: string; to: string; promotion?: string }[]; endFen: string } {
  let fen = fens[0];
  const moves: { san: string; from: string; to: string; promotion?: string }[] = [];
  let last = fen;
  for (const san of sans) {
    const played = play(fen, san);
    moves.push({ san: played.san, from: played.from, to: played.to, promotion: played.promotion });
    last = played.fen;
    fen = played.fen;
  }
  return { moves, endFen: last };
}

function userInput(overrides: Partial<TeachUserMoveInput>): TeachUserMoveInput {
  return {
    fenBefore: START,
    san: 'd4',
    from: 'd2',
    to: 'd4',
    mover: 'w',
    courseId: 'london',
    before: null,
    after: null,
    ...overrides,
  };
}

describe('TEST 1 — segue a linha London System', () => {
  it('confirma a jogada, explica o propósito e indica o próximo plano', () => {
    // 1.d4 d5 2.Bf4 — posição antes de Bf4
    const beforeFen = 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2';
    const played = play(beforeFen, 'Bf4');
    const before = analysis({
      bestMove: { from: played.from, to: played.to },
      score: { type: 'cp', value: 30 },
      pv: ['c1f4'],
    });
    const after = analysis({ score: { type: 'cp', value: -25 } });

    const message = teachUserMove(
      userInput({
        fenBefore: beforeFen,
        san: played.san,
        from: played.from,
        to: played.to,
        before,
        after,
      }),
    );
    expect(message).not.toBeNull();
    expect(message!.event).toBe('UserMovePlayed');
    expect(message!.repertoireStatus).toBe('mainline');
    expect(message!.inRepertoire).toBe(true);
    expect(message!.verified).toBe(true);
    expect(message!.quality).toBe('excellent');
    expect(message!.deviation).toBeNull();
    expect(message!.lines.detailed).toContain('London System');
    expect(message!.sections.why).toContain('Bf4');
    expect(message!.sections.next).toContain('e3');
    expect(message!.sections.next).toContain('Nf6');
    // O nível rápido também indica o próximo objetivo da linha.
    expect(message!.lines.quick).toContain('Bf4');
    expect(message!.lines.quick).toContain('A seguir na linha estudada: e3');
    expect(message!.lines.quick).toContain('Nf6');
    expect(message!.arrows[0]).toEqual({ from: played.from, to: played.to, kind: 'played' });
  });
});

describe('TEST 2 — sai da linha London System', () => {
  it('avisa do desvio, mostra a jogada esperada e oferece voltar ou explorar', () => {
    // 1.d4 d5 2.Bf4 — jogada fora do repertório: 2.e4
    const beforeFen = 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2';
    const played = play(beforeFen, 'e4');
    const message = teachUserMove(
      userInput({
        fenBefore: beforeFen,
        san: played.san,
        from: played.from,
        to: played.to,
        before: analysis({ score: { type: 'cp', value: 25 }, bestMove: { from: 'c1', to: 'f4' } }),
        after: analysis({ score: { type: 'cp', value: -20 } }),
      }),
    );
    expect(message).not.toBeNull();
    expect(message!.event).toBe('OpeningDeviationDetected');
    expect(message!.repertoireStatus).toBe('unexplored');
    expect(message!.deviation?.detected).toBe(true);
    expect(message!.deviation?.message).toContain('London System');
    expect(message!.deviation?.cause).toContain('e4');
    expect(message!.deviation?.expectedSan).toBe('Bf4');
    expect(message!.deviation?.preferred).toContain('Bispo');
    expect(message!.deviation?.canReturn).toBe(true);
    expect(message!.deviation?.expectedMove).toMatchObject({ san: 'Bf4', from: 'c1', to: 'f4' });
    expect(message!.deviation?.explorationNote).toContain('explorar fora do repertório');
    expect(message!.deviation?.expectedNote).toContain('Bispo');
    // A qualidade vem do Stockfish; não recebe o rótulo de alternativa do repertório.
    expect(message!.qualityLabel).not.toBe('Alternativa do repertório');
    expect(message!.lines.quick).toContain('fica fora da linha estudada');
    expect(message!.lines.quick).not.toContain('Classificação');
    expect(message!.lines.quick).not.toContain('Saíste da linha');
  });
});

describe('TEST 3 — voltar ao repertório', () => {
  it('a jogada recomendada é legal e leva exatamente ao nó seguinte da árvore', () => {
    const tree = getOpeningTree('london');
    const beforeFen = 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2';
    const played = play(beforeFen, 'e4');
    const message = teachUserMove(
      userInput({
        fenBefore: beforeFen,
        san: played.san,
        from: played.from,
        to: played.to,
      }),
    );
    const recommended = message!.deviation!.expectedMove!;
    // A posição original não foi alterada pelo treinador; a jogada recomendada é legal nela.
    const chess = new Chess(beforeFen);
    const applied = chess.move(recommended.san);
    expect(applied.san).toBe('Bf4');
    expect(recommended.from).toBe('c1');
    expect(recommended.to).toBe('f4');
    // A posição resultante é a posição do passo seguinte do módulo 1 (após ...Nf6, outra posição da árvore).
    const afterNormalized = positionKey(played.fen);
    expect(afterNormalized).not.toBe(positionKey(beforeFen));
    // Depois de Bf4 + ...Nf6 a posição existe na árvore.
    const nextFen = 'rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 2 3';
    expect(tree.nodesByKey.has(positionKey(nextFen))).toBe(true);
    const replyChess = new Chess(applied.after);
    replyChess.move('Nf6');
    expect(positionKey(replyChess.fen())).toBe(positionKey(nextFen));
  });
});

describe('TEST 4 — alternativa conhecida', () => {
  it('identifica Nf3 como alternativa conhecida e não como erro', () => {
    const played = play(START, 'Nf3');
    const message = teachUserMove(
      userInput({
        fenBefore: START,
        san: played.san,
        from: played.from,
        to: played.to,
        before: analysis({ score: { type: 'cp', value: 25 }, bestMove: { from: 'd2', to: 'd4' } }),
        after: analysis({ score: { type: 'cp', value: -20 } }),
      }),
    );
    expect(message).not.toBeNull();
    expect(message!.repertoireStatus).toBe('alternative');
    expect(message!.repertoireStatusLabel).toBe('Alternativa do repertório');
    expect(message!.deviation).toBeNull();
    expect(message!.quality).toBe('interesting');
    expect(message!.qualityLabel).toBe('Alternativa do repertório');
    expect(message!.sections.why).toContain('alternativa do repertório');
    expect(message!.lines.quick).toContain('alternativa do repertório');
  });

  it('classifica e3 antes de Bf4 como erro estratégico do repertório', () => {
    const beforeFen = 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2';
    const played = play(beforeFen, 'e3');
    const message = teachUserMove(
      userInput({
        fenBefore: beforeFen,
        san: played.san,
        from: played.from,
        to: played.to,
      }),
    );
    expect(message!.repertoireStatus).toBe('strategic-mistake');
    expect(message!.deviation?.cause).toContain('e3');
    expect(message!.deviation?.consequence).toContain('bispo');
  });
});

describe('TEST 5 — o adversário cria uma ameaça', () => {
  it('produz um comentário curto com a ameaça e a resposta recomendada', () => {
    // 1.d4 d5 2.Bf4 e5 — ...e5 ataca o peão de d4 e o bispo em f4... resposta da linha: e3.
    const beforeFen = 'rnbqkbnr/ppp1pppp/8/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR b KQkq - 1 2';
    const played = play(beforeFen, 'Nf6');
    // Nf6 é a resposta esperada da linha: não deve gerar comentário longo.
    const quiet = teachOpponentMove({
      fenBefore: beforeFen,
      san: played.san,
      from: played.from,
      to: played.to,
      mover: 'b',
      courseId: 'london',
    });
    expect(quiet).toBeNull();

    // 2...e5 ataca o peão de d4 (ameaça real).
    const threatMove = play(beforeFen, 'e5');
    const threat = teachOpponentMove({
      fenBefore: beforeFen,
      san: threatMove.san,
      from: threatMove.from,
      to: threatMove.to,
      mover: 'b',
      courseId: 'london',
    });
    expect(threat).not.toBeNull();
    expect(threat!.event).toBe('TacticalThreatDetected');
    expect(threat!.isUserMove).toBe(false);
    expect(threat!.lines.quick.length).toBeLessThan(220);
    expect(threat!.sections.why).toContain('e5');
    expect(threat!.sections.next.length).toBeGreaterThan(10);
  });
});

describe('TEST 6 — erro tático do utilizador', () => {
  it('explica a perda tática e mostra a melhor alternativa do Stockfish', () => {
    // 1.d4 d5 2.Bf4 Nf6 3.e3 — em vez de e3, o utilizador joga 3.Bxc7?? (perde o bispo para ...Qxc7).
    const beforeFen = 'rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 2 3';
    const played = play(beforeFen, 'Bxc7');
    const before = analysis({
      bestMove: { from: 'e2', to: 'e3' },
      score: { type: 'cp', value: 35 },
      pv: ['e2e3'],
    });
    const after = analysis({ score: { type: 'cp', value: 350 } });
    const message = teachUserMove(
      userInput({
        fenBefore: beforeFen,
        san: played.san,
        from: played.from,
        to: played.to,
        before,
        after,
      }),
    );
    expect(message).not.toBeNull();
    expect(message!.repertoireStatus).toBe('tactical-blunder');
    expect(message!.quality).toBe('blunder');
    expect(message!.qualityLabel).toBe('Erro grave');
    expect(message!.sections.why).toContain('Stockfish');
    expect(message!.alternative).not.toBeNull();
    expect(message!.alternative!.from).toBe('e2');
    expect(message!.alternative!.to).toBe('e3');
    expect(message!.arrows.some((arrow) => arrow.kind === 'better')).toBe(true);
  });

  it('sem motor, não inventa classificação tática', () => {
    const beforeFen = 'rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 2 3';
    const played = play(beforeFen, 'Bxc7');
    const message = teachUserMove(
      userInput({
        fenBefore: beforeFen,
        san: played.san,
        from: played.from,
        to: played.to,
        before: null,
        after: null,
      }),
    );
    expect(message!.verified).toBe(false);
    expect(message!.quality).toBeNull();
    expect(message!.engine).toBeNull();
    expect(message!.sections.why).toContain('Sem avaliação do motor');
  });
});

describe('TEST 7 — transposição por ordem de jogadas diferente', () => {
  it('reconhece a posição London através de outra ordem de jogadas', () => {
    const tree = getOpeningTree('london');
    // Ordem A (lição): 1.d4 d5 2.Bf4 Nf6 3.e3 e6 -> posição do passo m1-s4
    const target = 'rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq - 0 4';
    expect(tree.nodesByKey.has(positionKey(target))).toBe(true);
    // Ordem B: 1.d4 e6 2.Bf4 d5 3.e3 Nf6 -> mesma posição, outra sequência
    const { moves, endFen } = history([START], ['d4', 'e6', 'Bf4', 'd5', 'e3', 'Nf6']);
    // Notar: Bf4 em 2 antes de d5 é legal? c1-f4 precisa de e2-e3? não: Bf4 é legal com peão em d4.
    expect(positionKey(endFen)).toBe(positionKey(target));
    const recognition = trackRepertoire({ courseId: 'london', startFen: START, moves });
    expect(recognition.inRepertoire).toBe(true);
    expect(recognition.currentNode).not.toBeNull();
    expect(recognition.expected?.san).toBe('Nf3');
    expect(recognition.deviation).toBeNull();
  });
});

describe('TEST 8 — lição contínua', () => {
  it('liga cada passo ao passo seguinte com a resposta real do adversário', () => {
    const tree = getOpeningTree('london');
    const s1 = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
    const node = tree.nodesByKey.get(positionKey(s1))!;
    const d4 = node.expectedMoves[0];
    expect(d4.san).toBe('d4');
    expect(d4.reply?.san).toBe('d5');
    expect(d4.nextNodeId).not.toBeNull();
    const next = tree.nodesById.get(d4.nextNodeId!)!;
    expect(positionKey(next.fen)).toBe(
      positionKey('rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2'),
    );
    expect(next.expectedMoves[0].san).toBe('Bf4');

    // Marco de lição sem desvios
    const milestone = teachLessonMilestone({
      courseId: 'london',
      lessonTitle: 'Fundamentos e estrutura do London System',
      nextLessonTitle: 'Respostas contra ...d5 e ...e6',
      solvedPositions: 5,
      totalPositions: 5,
      deviations: 0,
    });
    expect(milestone.event).toBe('LessonMilestoneReached');
    expect(milestone.lines.quick).toContain('sem sair do repertório');
  });
});

describe('TEST 9 — explorar uma alternativa fora da linha', () => {
  it('continua a analisar a posição do utilizador e mantém o aviso de exploração', () => {
    const beforeFen = 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2';
    const deviated = play(beforeFen, 'e4');
    // Histórico completo: 1.d4 d5 2.e4
    const { moves, endFen } = history([START], ['d4', 'd5', 'e4']);
    const recognition = trackRepertoire({ courseId: 'london', startFen: START, moves });
    expect(recognition.isExploring).toBe(true);
    expect(recognition.deviation?.san).toBe('e4');
    expect(recognition.deviation?.expectedSan).toBe('Bf4');
    expect(recognition.inRepertoire).toBe(false);

    // Jogada seguinte do utilizador, já fora da linha: continua a ser analisada.
    const opponentReply = play(endFen, 'Nf6');
    const userNext = play(opponentReply.fen, 'Nc3');
    const recognitionAfter = trackRepertoire({
      courseId: 'london',
      startFen: START,
      moves: [
        ...moves,
        { san: opponentReply.san, from: opponentReply.from, to: opponentReply.to },
        { san: userNext.san, from: userNext.from, to: userNext.to },
      ],
    });
    expect(recognitionAfter.isExploring).toBe(true);
    const message = teachUserMove(
      userInput({
        fenBefore: opponentReply.fen,
        san: userNext.san,
        from: userNext.from,
        to: userNext.to,
        recognition: recognitionAfter,
      }),
    );
    expect(message).not.toBeNull();
    expect(message!.exploring).toBe(true);
    expect(message!.repertoireStatus).toBe('not-applicable');
    // O estado de exploração continua visível nas jogadas seguintes.
    expect(message!.explorationNote).toContain('Continuas fora da linha estudada');
    expect(message!.lines.quick).toContain('Fora da linha estudada');
    // A posição original escolhida pelo utilizador não foi alterada.
    expect(deviated.san).toBe('e4');
  });
});

describe('TEST 10 — comentário centrado nas jogadas do utilizador', () => {
  it('não gera comentário automático para jogadas normais do adversário', () => {
    const afterE4 = play(START, 'e4');
    // Caro-Kann: 1.e4 é do utilizador (brancas); o adversário responde ...c6 (esperado, sem ameaça)
    const quiet = teachOpponentMove({
      fenBefore: afterE4.fen,
      san: 'c6',
      from: 'c7',
      to: 'c6',
      mover: 'b',
      courseId: 'caro-kann',
    });
    expect(quiet).toBeNull();

    // No Caro-Kann o utilizador joga as pretas: 1...c6 gera mensagem completa (mesmo sem motor).
    const playedC6 = play(afterE4.fen, 'c6');
    const user = teachUserMove(
      userInput({
        fenBefore: afterE4.fen,
        san: playedC6.san,
        from: playedC6.from,
        to: playedC6.to,
        mover: 'b',
        courseId: 'caro-kann',
      }),
    );
    expect(user).not.toBeNull();
    expect(user!.isUserMove).toBe(true);
    expect(user!.event).toBe('UserMovePlayed');
  });

  it('termina a partida com um resumo curto e pedagógico', () => {
    const finished = teachGameFinished({
      courseId: 'london',
      result: '1-0',
      userSide: 'w',
      winner: 'w',
      studiedMoves: 4,
      deviations: 1,
      totalUserMoves: 6,
    });
    expect(finished.event).toBe('GameFinished');
    expect(finished.lines.quick).toContain('1-0');
    expect(finished.sections.next).toContain('Aprender');
  });
});

describe('TEST 11 — adversário sai da linha estudada', () => {
  it('marca a posição como fora do repertório e continua a analisar o utilizador', () => {
    // 1.d4 d5 segue a linha estudada.
    const onLine = history([START], ['d4', 'd5']);
    const recognitionOnLine = trackRepertoire({ courseId: 'london', startFen: START, moves: onLine.moves });
    expect(recognitionOnLine.isExploring).toBe(false);

    // 1.d4 Nc6: o adversário sai de todas as linhas estudadas do London.
    const { moves, endFen } = history([START], ['d4', 'Nc6']);
    const recognition = trackRepertoire({ courseId: 'london', startFen: START, moves });
    expect(recognition.isExploring).toBe(true);
    expect(recognition.opponentLeftLine).toBe(true);

    const userMove = play(endFen, 'a3');
    const recognitionAfter = trackRepertoire({
      courseId: 'london',
      startFen: START,
      moves: [...moves, { san: userMove.san, from: userMove.from, to: userMove.to }],
    });
    expect(recognitionAfter.isExploring).toBe(true);

    const message = teachUserMove(
      userInput({
        fenBefore: endFen,
        san: userMove.san,
        from: userMove.from,
        to: userMove.to,
        recognition: recognitionAfter,
      }),
    );
    expect(message).not.toBeNull();
    expect(message!.exploring).toBe(true);
    expect(message!.explorationNote).toContain('Continuas fora da linha estudada');
    expect(message!.qualityLabel).not.toBe('Alternativa do repertório');

    // Com motor: fora do repertório avalia a qualidade e explica o motivo, sem recomendar a jogada já feita.
    const withEngine = teachUserMove(
      userInput({
        fenBefore: endFen,
        san: userMove.san,
        from: userMove.from,
        to: userMove.to,
        recognition: recognitionAfter,
        before: analysis({
          bestMove: { from: userMove.from, to: userMove.to },
          score: { type: 'cp', value: 20 },
          pv: [`${userMove.from}${userMove.to}`],
        }),
        after: analysis({ score: { type: 'cp', value: -15 } }),
      }),
    );
    expect(withEngine!.quality).toBe('excellent');
    expect(withEngine!.qualityLabel).toBe('Excelente');
    expect(withEngine!.lines.quick).toContain('classifica a jogada como excelente');
    expect(withEngine!.lines.quick).not.toContain(`procura ${userMove.san}`);
    expect(withEngine!.sections.why).toContain('Stockfish avalia a tua jogada como excelente');
    expect(withEngine!.sections.why).toContain('Resultado no Stockfish');
  });
});

describe('TEST 12b — exercício de meio-jogo', () => {
  it('confirma a resposta certa sem falar em linha estudada da abertura', () => {
    const beforeFen = 'r1bq1rk1/p4ppp/1pnbpn2/2pp4/3P4/2PBPNB1/PP1N1PPP/R2QK2R w KQ - 0 9';
    const played = play(beforeFen, 'e4');
    const message = teachUserMove(
      userInput({
        fenBefore: beforeFen,
        san: played.san,
        from: played.from,
        to: played.to,
        lessonMode: 'middlegame',
      }),
    );
    expect(message).not.toBeNull();
    expect(message!.repertoireStatus).toBe('mainline');
    expect(message!.lines.quick).toContain('Resposta certa do exercício: e4.');
    expect(message!.lines.quick).toContain('quebra central');
    expect(message!.lines.quick).not.toMatch(/linha estudada/i);
    expect(message!.lines.quick).not.toContain('A seguir na linha estudada');
  });
});

describe('TEST 12 — fim da linha teórica e transição para meio-jogo', () => {
  it('reconhece o fim da linha estudada e continua o coaching como jogo normal', () => {
    const line = COURSE_LINES.london[0];
    const full = history([START], [...line.moves, 'a6']);
    const recognition = trackRepertoire({ courseId: 'london', startFen: START, moves: full.moves });
    expect(recognition.openingComplete).toBe(true);
    expect(recognition.isExploring).toBe(false);
    expect(recognition.opponentLeftLine).toBe(false);
    expect(recognition.openingLineName).toBe(line.name);

    const userMove = play(full.endFen, 'a4');
    const recognitionAfter = trackRepertoire({
      courseId: 'london',
      startFen: START,
      moves: [...full.moves, { san: userMove.san, from: userMove.from, to: userMove.to }],
    });
    expect(recognitionAfter.openingComplete).toBe(true);
    expect(recognitionAfter.isExploring).toBe(false);

    const message = teachUserMove(
      userInput({
        fenBefore: full.endFen,
        san: userMove.san,
        from: userMove.from,
        to: userMove.to,
        recognition: recognitionAfter,
      }),
    );
    expect(message).not.toBeNull();
    expect(message!.exploring).toBe(false);
    expect(message!.deviation).toBeNull();
    expect(message!.lines.quick).toContain('meio-jogo');
    expect(message!.lines.quick).not.toContain('Fora da linha estudada');
  });
});

describe('memória de aprendizagem', () => {
  it('adapta as explicações e recomenda revisão apenas com evidência', () => {
    let memory = emptyCoachMemory();
    memory = recordCourseStudied(memory, { courseId: 'london', lessonId: 'london-m1', at: 100 });
    memory = recordPositionAttempt(memory, { stepId: 'm1-s2', correct: false, concept: 'm1-s2', at: 101 });
    memory = recordPositionAttempt(memory, { stepId: 'm1-s2', correct: false, concept: 'm1-s2', at: 102 });
    const beforeFen = 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2';
    memory = recordDeviation(memory, { key: positionKey(beforeFen), expectedSan: 'Bf4', at: 103 });
    memory = recordDeviation(memory, { key: positionKey(beforeFen), expectedSan: 'Bf4', at: 104 });

    const played = play(beforeFen, 'e4');
    const message = teachUserMove(
      userInput({
        fenBefore: beforeFen,
        san: played.san,
        from: played.from,
        to: played.to,
        memory,
      }),
    );
    expect(message!.learningNote).toContain('2 vezes');

    const recs = revisionRecommendations(memory, [
      { id: 'london-m1', number: 1, title: 'Fundamentos', stepIds: ['m1-s1', 'm1-s2', 'm1-s3'] },
    ]);
    expect(recs).toHaveLength(1);
    expect(recs[0].lessonId).toBe('london-m1');
    expect(recs[0].reason).toContain('2');
  });

  it('não assume dificuldades sem evidência', () => {
    const recs = revisionRecommendations(emptyCoachMemory(), [
      { id: 'london-m1', number: 1, title: 'Fundamentos', stepIds: ['m1-s1'] },
    ]);
    expect(recs).toEqual([]);
    // Sanidade: o helper uciSan funciona com FEN inicial.
    expect(uciSan(START, { from: 'e2', to: 'e4' })).toBe('e4');
  });
});
