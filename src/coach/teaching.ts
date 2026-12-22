import { Chess } from 'chess.js';
import type { EngineAnalysis } from '../engine/engine';
import type { EngineScore } from '../engine/uci';
import { pvToSan, whitePerspective } from '../engine/uci';
import { classifyMove, type MoveQuality } from './coach';
import type { PlayerColor } from '../types/chess';
import { getOpeningTree, mainMove, nodeForFen, positionKey, type OpeningNode, type TreeMove } from '../repertoire/tree';
import type { CourseId } from '../repertoire/courses';
import type { PlayedMove, RepertoireRecognition } from './openingRecognition';
import type { CoachMemory } from '../storage/coachMemoryRepository';
import {
  attackedTargets,
  capitalizeSentence,
  describeMove,
  developmentState,
  fenAfterMove,
  loosePieces,
  materialEvidence,
} from './insights';

// ---------------------------------------------------------------------------
// Tipos públicos do Teaching Engine
// ---------------------------------------------------------------------------

export type TeachingEventType =
  | 'UserMovePlayed'
  | 'OpponentMovePlayed'
  | 'OpeningDeviationDetected'
  | 'TacticalThreatDetected'
  | 'LessonMilestoneReached'
  | 'GameFinished';

export type ExplanationLevel = 'quick' | 'detailed' | 'deep';

export type TeachingQuality = 'excellent' | 'good' | 'interesting' | 'inaccuracy' | 'mistake' | 'blunder';

export type RepertoireMoveStatus =
  | 'mainline'
  | 'alternative'
  | 'unexplored'
  | 'strategic-mistake'
  | 'tactical-blunder'
  | 'not-applicable';

export const TEACHING_QUALITY_LABELS: Record<TeachingQuality, string> = {
  excellent: 'Excelente',
  good: 'Boa jogada',
  interesting: 'Alternativa do repertório',
  inaccuracy: 'Imprecisão',
  mistake: 'Erro',
  blunder: 'Erro grave',
};

export const REPERTOIRE_STATUS_LABELS: Record<RepertoireMoveStatus, string> = {
  mainline: 'Linha estudada',
  alternative: 'Alternativa do repertório',
  unexplored: 'Fora do repertório',
  'strategic-mistake': 'Erro estratégico',
  'tactical-blunder': 'Erro tático',
  'not-applicable': 'Fora da abertura estudada',
};

export type TeachingArrow = { from: string; to: string; kind: 'played' | 'repertoire' | 'better' | 'threat' };

export type TeachingDeviation = {
  detected: boolean;
  expectedSan: string | null;
  expectedMove: { from: string; to: string; san: string; promotion?: string } | null;
  /** Frase de aviso clara e amigável. */
  message: string;
  /** Porque a jogada feita sai da linha estudada. */
  cause: string;
  /** Porque a jogada do repertório é preferida. */
  preferred: string;
  /** O que muda com a alternativa escolhida. */
  consequence: string;
  /** Explicação curta da jogada do repertório. */
  expectedNote: string | null;
  /** A jogada recomendada é legal na posição antes da jogada do utilizador. */
  canReturn: boolean;
  explorationNote: string;
};

export type TeachingMessage = {
  event: TeachingEventType;
  /** A mensagem inclui classificação verificada pelo Stockfish. */
  verified: boolean;
  courseId: CourseId;
  courseTitle: string;
  mover: PlayerColor;
  isUserMove: boolean;
  san: string;
  from: string;
  to: string;
  title: string;
  quality: TeachingQuality | null;
  qualityLabel: string | null;
  repertoireStatus: RepertoireMoveStatus;
  repertoireStatusLabel: string;
  inRepertoire: boolean;
  exploring: boolean;
  /** Aviso de exploração fora da linha estudada (visível enquanto durar a exploração). */
  explorationNote: string | null;
  deviation: TeachingDeviation | null;
  sections: {
    why: string;
    purpose: string;
    next: string;
    watch: string | null;
  };
  lines: {
    quick: string;
    detailed: string;
    deep: string;
  };
  alternative: { san: string; reason: string; from: string; to: string } | null;
  arrows: TeachingArrow[];
  highlights: string[];
  engine: {
    beforeWhite: EngineScore | null;
    afterWhite: EngineScore | null;
    lossCp: number;
    bestMoveSan: string | null;
    pvSan: string[];
  } | null;
  learningNote: string | null;
  /** O que a interface deve fazer a seguir. */
};

export type TeachUserMoveInput = {
  fenBefore: string;
  san: string;
  from: string;
  to: string;
  promotion?: string;
  mover: PlayerColor;
  courseId: CourseId;
  /** Análise real da posição antes da jogada (lado a jogar = quem jogou). */
  before?: EngineAnalysis | null;
  /** Análise real da posição depois da jogada (lado a jogar = adversário). */
  after?: EngineAnalysis | null;
  /** Reconhecimento do histórico (opcional). Sem ele, avalia só a posição atual. */
  recognition?: RepertoireRecognition | null;
  memory?: CoachMemory | null;
  /** Em exercícios de meio-jogo, a mensagem não fala em linha estudada da abertura. */
  lessonMode?: 'opening' | 'middlegame';
};

export type TeachOpponentMoveInput = {
  fenBefore: string;
  san: string;
  from: string;
  to: string;
  promotion?: string;
  mover: PlayerColor;
  courseId: CourseId;
  recognition?: RepertoireRecognition | null;
};

export type LessonMilestoneInput = {
  courseId: CourseId;
  lessonTitle: string;
  nextLessonTitle: string | null;
  solvedPositions: number;
  totalPositions: number;
  deviations: number;
};

export type GameFinishedInput = {
  courseId: CourseId;
  result: string;
  userSide: PlayerColor;
  winner: PlayerColor | null;
  studiedMoves: number;
  deviations: number;
  totalUserMoves: number;
};

// ---------------------------------------------------------------------------
// Utilitários de factos do tabuleiro (sem invenções: só dados reais)
// ---------------------------------------------------------------------------

const PIECE_NAMES: Record<string, string> = {
  p: 'peão',
  n: 'cavalo',
  b: 'bispo',
  r: 'torre',
  q: 'dama',
  k: 'rei',
};

const PIECE_VALUES: Record<string, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };

function opposite(color: PlayerColor): PlayerColor {
  return color === 'w' ? 'b' : 'w';
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

type MoveFacts = {
  san: string;
  from: string;
  to: string;
  piece: string;
  captured: string | null;
  castle: 'short' | 'long' | null;
  check: boolean;
  mate: boolean;
};

function moveFacts(fenBefore: string, move: PlayedMove): MoveFacts | null {
  let chess: Chess;
  try {
    chess = new Chess(fenBefore);
  } catch {
    return null;
  }
  const pieceBefore = chess.get(move.from as Parameters<Chess['get']>[0]);
  const piece = pieceBefore?.type ?? 'p';
  let applied;
  try {
    applied = chess.move({ from: move.from, to: move.to, promotion: move.promotion });
  } catch {
    return null;
  }
  const castle = move.san.startsWith('O-O-O') ? 'long' : move.san.startsWith('O-O') ? 'short' : null;
  return {
    san: applied.san,
    from: move.from,
    to: move.to,
    piece,
    captured: applied.captured ?? null,
    castle,
    check: chess.isCheck(),
    mate: chess.isCheckmate(),
  };
}

function describeFacts(facts: MoveFacts | null, mover: PlayerColor): string {
  if (!facts) return '';
  const side = mover === 'w' ? 'brancas' : 'pretas';
  if (facts.castle === 'short') return `As ${side} fazem o roque pequeno. O rei fica em segurança.`;
  if (facts.castle === 'long') return `As ${side} fazem o roque grande. O rei fica em segurança.`;
  const parts: string[] = [];
  if (facts.piece === 'p' && !facts.captured) {
    parts.push(`O peão de ${facts.from} avança para ${facts.to}.`);
  } else if (facts.piece === 'p' && facts.captured) {
    parts.push(`O peão de ${facts.from} captura em ${facts.to}.`);
  } else {
    parts.push(`${capitalize(PIECE_NAMES[facts.piece] ?? 'peça')} de ${facts.from} para ${facts.to}.`);
    if (facts.captured) parts.push(`Captura ${facts.captured === 'p' ? 'um peão' : `o ${PIECE_NAMES[facts.captured]}`}.`);
  }
  if (facts.mate) parts.push('É xeque-mate.');
  else if (facts.check) parts.push('Dá xeque.');
  return parts.join(' ');
}

function formatEval(score: EngineScore | null): string {
  if (!score) return 'sem avaliação';
  if (score.type === 'mate') {
    const side = score.value > 0 ? 'as brancas' : 'as pretas';
    return `xeque-mate forçado para ${side} em ${Math.abs(score.value)}`;
  }
  const pawns = score.value / 100;
  const sign = score.value > 0 ? '+' : '';
  return `${sign}${pawns.toFixed(2)}`;
}

/** Ameaças reais do adversário depois da jogada dele (ataques a peças, xeque, captura). */
function detectThreats(fenAfter: string, opponent: PlayerColor): string[] {
  let chess: Chess;
  try {
    chess = new Chess(fenAfter);
  } catch {
    return [];
  }
  const user = opposite(opponent);
  const threats: string[] = [];
  if (chess.isCheck()) threats.push('dá xeque ao teu rei');
  for (const row of chess.board()) {
    for (const piece of row) {
      if (!piece || piece.color !== user) continue;
      const attackers = chess.attackers(piece.square, opponent);
      if (attackers.length === 0) continue;
      const defenders = chess.attackers(piece.square, user);
      const pieceValue = PIECE_VALUES[piece.type] ?? 0;
      const minAttacker = Math.min(...attackers.map((square) => PIECE_VALUES[chess.get(square)?.type ?? 'p'] ?? 99));
      if (pieceValue >= 3 && (defenders.length === 0 || minAttacker < pieceValue)) {
        const threat = `ameaça o teu ${PIECE_NAMES[piece.type]} em ${piece.square}`;
        if (!threats.includes(threat)) threats.push(threat);
      }
    }
  }
  return threats;
}

// ---------------------------------------------------------------------------
// Classificação integrada: motor + repertório
// ---------------------------------------------------------------------------

function mapEngineQuality(quality: MoveQuality): TeachingQuality {
  switch (quality) {
    case 'best':
      return 'excellent';
    case 'good':
      return 'good';
    case 'inaccuracy':
      return 'inaccuracy';
    case 'mistake':
      return 'mistake';
    case 'blunder':
      return 'blunder';
  }
}

function repertoireStatus(params: {
  nodeBefore: OpeningNode | null;
  mainline: TreeMove | null;
  alternative: TreeMove | null;
  commonMistake: { san: string; reason: string } | null;
  engineQuality: MoveQuality | null;
}): RepertoireMoveStatus {
  const { nodeBefore, mainline, alternative, commonMistake, engineQuality } = params;
  if (mainline) return 'mainline';
  if (alternative) return 'alternative';
  if (engineQuality === 'blunder') return 'tactical-blunder';
  if (commonMistake && engineQuality !== 'mistake') return 'strategic-mistake';
  if (engineQuality === 'mistake') return 'strategic-mistake';
  if (nodeBefore) return 'unexplored';
  return 'not-applicable';
}

function resolveQuality(params: {
  verified: boolean;
  engineQuality: MoveQuality | null;
  status: RepertoireMoveStatus;
}): TeachingQuality | null {
  const { verified, engineQuality, status } = params;
  if (!verified || !engineQuality) return null;
  const mapped = mapEngineQuality(engineQuality);
  if (status === 'alternative' && mapped !== 'mistake' && mapped !== 'blunder') return 'interesting';
  return mapped;
}

// ---------------------------------------------------------------------------
// Handler: UserMovePlayed (e OpeningDeviationDetected quando aplicável)
// ---------------------------------------------------------------------------

/** Analisa a jogada do utilizador e constrói a explicação pedagógica. */
export function teachUserMove(input: TeachUserMoveInput): TeachingMessage | null {
  const tree = getOpeningTree(input.courseId);
  const facts = moveFacts(input.fenBefore, {
    san: input.san,
    from: input.from,
    to: input.to,
    promotion: input.promotion,
  });
  if (!facts) return null;

  const openingComplete = input.recognition?.openingComplete ?? false;
  const middleGameLesson = input.lessonMode === 'middlegame';
  const theoryNode = nodeForFen(tree, input.fenBefore);
  // Depois de a linha teórica terminar, o treinador passa a explicar como meio-jogo normal.
  const nodeBefore = openingComplete ? null : theoryNode;
  const mainline = nodeBefore?.expectedMoves.find((move) => move.san === input.san) ?? null;
  const alternative = nodeBefore?.alternatives.find((move) => move.san === input.san) ?? null;
  const commonMistake = nodeBefore?.commonMistakes.find((item) => item.san === input.san) ?? null;

  const before = input.before ?? null;
  const after = input.after ?? null;
  const verified = Boolean(before && after);

  let engineQuality: MoveQuality | null = null;
  let lossCp = 0;
  let bestMoveSan: string | null = null;
  let pvSan: string[] = [];
  let beforeWhite: EngineScore | null = null;
  let afterWhite: EngineScore | null = null;
  let betterMove: { from: string; to: string; san: string } | null = null;

  if (verified && before && after) {
    const classified = classifyMove(before, after, {
      from: input.from,
      to: input.to,
      promotion: input.promotion,
    });
    engineQuality = classified.quality;
    lossCp = classified.lossCp;
    pvSan = pvToSan(input.fenBefore, before.pv);
    bestMoveSan = pvSan[0] ?? null;
    if (before.bestMove && bestMoveSan) {
      betterMove = { from: before.bestMove.from, to: before.bestMove.to, san: bestMoveSan };
    }
    beforeWhite = before.score ? whitePerspective(before.score, input.mover) : null;
    afterWhite = after.score ? whitePerspective(after.score, opposite(input.mover)) : null;
  }

  const betterMoveIsOther = Boolean(betterMove && (betterMove.from !== input.from || betterMove.to !== input.to));
  const status = repertoireStatus({ nodeBefore, mainline, alternative, commonMistake, engineQuality });
  const wasExploring = !openingComplete && (input.recognition?.isExploring ?? false);
  const isDeviation = !openingComplete && nodeBefore !== null && !mainline && !alternative;
  const exploring = !openingComplete && (wasExploring || isDeviation);
  const quality = resolveQuality({ verified, engineQuality, status });
  const qualityLabel = quality ? TEACHING_QUALITY_LABELS[quality] : null;
  const qualityLower = qualityLabel ? qualityLabel.toLowerCase() : null;

  // --- Factos da posição depois da jogada ---
  const fenAfter =
    fenAfterMove(input.fenBefore, { from: input.from, to: input.to, promotion: input.promotion }) ?? input.fenBefore;
  const playedEffect = describeMove(
    input.fenBefore,
    { from: input.from, to: input.to, promotion: input.promotion, san: facts.san },
    input.mover,
  );
  const playedSentence = playedEffect ? `${capitalizeSentence(playedEffect.text)}.` : describeFacts(facts, input.mover);
  const devAfter = developmentState(fenAfter, input.mover);
  const devSentence = devAfter ? `Desenvolvimento: ${devAfter.sentence}.` : '';
  const material = verified && after ? materialEvidence(fenAfter, after.pv, input.mover) : null;
  const bestEffect =
    betterMoveIsOther && betterMove
      ? describeMove(
          input.fenBefore,
          { from: betterMove.from, to: betterMove.to, san: betterMove.san },
          input.mover,
        )
      : null;
  const bestFen = betterMoveIsOther && betterMove ? fenAfterMove(input.fenBefore, betterMove) : null;
  const bestTargets = bestFen ? attackedTargets(bestFen, input.mover) : [];
  const betterSentence =
    betterMoveIsOther && betterMove
      ? `A melhor jogada era ${betterMove.san}${bestEffect ? `, que ${bestEffect.text}` : ''}${
          bestTargets.length > 0 ? `, e ameaça ${bestTargets[0]}` : ''
        }.`
      : '';

  const isBadMove = quality === 'inaccuracy' || quality === 'mistake' || quality === 'blunder';
  let errorReason = '';
  if (isBadMove) {
    const bits: string[] = [];
    if (material && material.loss >= 1) {
      const captureText = material.captured ? ` e ganha ${material.captured}` : '';
      bits.push(
        `Depois da tua jogada, o adversário joga ${material.prefix}${captureText}: ficas a perder ${
          material.loss
        } ${material.loss === 1 ? 'ponto' : 'pontos'} de material.`,
      );
    } else {
      const loose = loosePieces(fenAfter, input.mover);
      if (loose.length > 0) bits.push(`Deixa ${loose[0]}.`);
    }
    if (playedEffect && playedEffect.retreat && !playedEffect.capture) {
      bits.push('A jogada não ganha nada em troca e gasta um tempo.');
    } else if (
      playedEffect &&
      !playedEffect.develops &&
      !playedEffect.castle &&
      !playedEffect.central &&
      !playedEffect.capture &&
      !playedEffect.retreat &&
      devAfter &&
      devAfter.undeveloped.length > 0
    ) {
      bits.push('A jogada também não desenvolve nenhuma peça.');
    }
    if (bits.length === 0) {
      bits.push(`A posição piora ${(lossCp / 100).toFixed(2)} pontos de peão face à melhor jogada.`);
    }
    errorReason = bits.join(' ');
  }

  const expectedMove = mainMove(nodeBefore);
  const baseExplorationNote = `Estás a explorar fora do repertório ${tree.title}. O treinador continua a analisar as tuas jogadas, mas já não é a linha estudada.`;
  const explorationNote = isDeviation
    ? baseExplorationNote
    : wasExploring
      ? `Continuas fora da linha estudada do ${tree.title}. O treinador analisa as tuas jogadas, mas já não seguem o repertório.`
      : null;

  // --- Consequência real da jogada ---
  const engineSentence = verified
    ? `Resultado no Stockfish (brancas): antes ${formatEval(beforeWhite)}, depois ${formatEval(afterWhite)}.${
        lossCp > 0 && quality !== 'excellent' ? ` Perda de ${(lossCp / 100).toFixed(2)} pontos de peão.` : ''
      }`
    : 'O Stockfish não está disponível: esta explicação é orientação estratégica do repertório, não uma avaliação do motor.';
  const betterNote = betterSentence ? ` ${betterSentence}` : '';
  const outsideEvaluation = verified
    ? [
        qualityLower ? `O Stockfish avalia a tua jogada como ${qualityLower}.` : '',
        isBadMove ? errorReason : '',
        engineSentence,
        betterSentence,
      ]
        .filter(Boolean)
        .join(' ')
    : 'Sem avaliação do motor, não posso dizer se a jogada é boa ou má.';

  // --- Porque funciona ou falha ---
  let why: string;
  if (mainline) {
    why = middleGameLesson
      ? `Resposta certa do exercício: ${mainline.san}. ${playedSentence} ${mainline.note}`.trim()
      : `Segue a linha ${tree.title} que estamos a estudar: ${mainline.san} está na linha estudada. ${playedSentence} ${mainline.note}`.trim();
    if (verified && engineQuality === 'best') why += ' O Stockfish também escolhe esta jogada.';
  } else if (alternative) {
    why = `É uma alternativa do repertório ${tree.title}, não um erro automático. ${playedSentence} ${alternative.note}`.trim();
    if (verified) why += ` ${engineSentence}`;
  } else if (status === 'tactical-blunder') {
    why = `Esta jogada tem uma consequência tática direta e o Stockfish classifica-a como ${qualityLower ?? 'erro'}. ${playedSentence} ${errorReason} ${engineSentence}${betterNote}`.trim();
  } else if (status === 'strategic-mistake') {
    const reason = commonMistake?.reason ?? `A linha estudada prevê ${expectedMove?.san ?? 'outra jogada'}.`;
    why = `${playedSentence} ${reason} ${outsideEvaluation}`.trim();
  } else if (nodeBefore) {
    why = `Esta jogada é legal, mas está fora do repertório que estamos a estudar. ${playedSentence} ${outsideEvaluation}`.trim();
  } else {
    const prefix = wasExploring ? `Continuas fora da linha estudada do ${tree.title}. ` : '';
    why = `${prefix}${playedSentence} ${outsideEvaluation}`.trim();
  }
  if (devSentence) why += ` ${devSentence}`;

  // --- Objetivo estratégico ---
  let purpose: string;
  if (mainline) {
    purpose = nodeBefore?.objective ? `${nodeBefore.objective} ${mainline.note}` : mainline.note;
  } else if (alternative) {
    purpose = alternative.note;
  } else if (nodeBefore) {
    purpose = `O plano estudado desta posição era: ${nodeBefore.objective || nodeBefore.plan}`;
  } else {
    purpose = 'Melhorar a posição das peças, proteger o rei e disputar o centro.';
  }

  // --- O que fazer a seguir ---
  const nextNodeId = mainline?.nextNodeId ?? nodeBefore?.nextNodeIds[0] ?? null;
  const nextNode = nextNodeId ? tree.nodesById.get(nextNodeId) ?? null : null;
  const nextExpected = mainMove(nextNode);
  let next: string;
  if (mainline) {
    if (middleGameLesson) {
      next = 'Este exercício está concluído. O módulo continua com a próxima posição ou o teste.';
    } else if (nextExpected) {
      next = `Próximo objetivo: ${nextExpected.note || nextNode?.objective || `continua com ${nextExpected.san}`} A jogada da linha é ${nextExpected.san}.`;
      if (mainline.reply) next += ` Conta com a resposta do adversário ${mainline.reply.san}.`;
    } else {
      next = nodeBefore?.plan ? `${nodeBefore.plan} Continua o desenvolvimento e prepara o meio-jogo.` : 'Continua o desenvolvimento e prepara o meio-jogo.';
    }
  } else if (alternative) {
    next = `Podes continuar com esta alternativa do repertório. Mantém o plano do ${tree.title}: ${nodeBefore?.objective || 'desenvolve as peças e protege o rei.'}`;
  } else if (nodeBefore && expectedMove) {
    next = `Para voltares à linha estudada, a jogada do repertório era ${expectedMove.san}. Se continuares a explorar, segue o plano da abertura: desenvolve as peças, protege o rei e disputa o centro.`;
  } else {
    next = betterMoveIsOther ? `Na próxima oportunidade, procura ${betterMove!.san}.` : 'Continua o plano: desenvolve as peças, protege o rei e disputa o centro.';
  }

  // --- O que vigiar ---
  let watch: string | null = null;
  if (verified && after?.pv && after.pv.length > 0) {
    const replySan = pvToSan(fenAfter, after.pv)[0];
    if (replySan) watch = `O adversário pode responder ${replySan}.`;
  }
  if (!watch && mainline?.reply) watch = `Atenção à resposta esperada do adversário: ${mainline.reply.san}.`;
  if (!watch && nodeBefore?.hint) watch = nodeBefore.hint;

  // --- Desvio do repertório ---
  let deviation: TeachingDeviation | null = null;
  if (isDeviation && nodeBefore) {
    const expectedNote = expectedMove ? expectedMove.note || nodeBefore.objective : null;
    const expectedLegal =
      expectedMove !== null &&
      (() => {
        try {
          const chess = new Chess(input.fenBefore);
          const applied = chess.move(expectedMove.san);
          return applied.san === expectedMove.san;
        } catch {
          return false;
        }
      })();
    const consequence =
      status === 'tactical-blunder'
        ? `A tua jogada perde material ou permite uma tática imediata${betterMove ? `; ${betterMove.san} evita o problema` : ''}.`
        : status === 'strategic-mistake'
          ? commonMistake?.reason ?? `A jogada não é um erro tático imediato, mas afasta-te do plano estudado: ${nodeBefore.objective}`
          : verified
            ? quality && (quality === 'inaccuracy' || quality === 'mistake' || quality === 'blunder')
              ? `A jogada não pertence à linha estudada e o Stockfish classifica-a como ${qualityLower}. ${engineSentence}${betterNote}`
              : `A jogada é jogável e o Stockfish não encontra uma perda relevante, mas não pertence à linha estudada. O adversário pode agora sair do tema do módulo.`
            : `A jogada é legal, mas não pertence à linha estudada. Sem motor, não classifico a qualidade tática; a referência do plano deste módulo perde-se.`;
    deviation = {
      detected: true,
      expectedSan: expectedMove?.san ?? null,
      expectedMove:
        expectedMove && expectedLegal
          ? {
              from: expectedMove.from,
              to: expectedMove.to,
              san: expectedMove.san,
              promotion: expectedMove.promotion,
            }
          : null,
      message: middleGameLesson
        ? 'Esta jogada não é a resposta certa do exercício.'
        : `Saíste da linha ${tree.title} que estamos a estudar.`,
      cause: middleGameLesson
        ? `${input.san} não é a jogada esperada desta posição de meio-jogo.`
        : `${input.san} não pertence à linha estudada a partir desta posição.`,
      preferred: expectedMove
        ? expectedMove.note || nodeBefore.objective
        : 'Esta posição não tem jogada principal definida no repertório.',
      consequence,
      expectedNote,
      canReturn: expectedLegal,
      explorationNote: baseExplorationNote,
    };
  }

  // --- Memória de aprendizagem (só com evidência registada) ---
  let learningNote: string | null = null;
  const memory = input.memory ?? null;
  if (memory) {
    const nodeKey = nodeBefore?.key ?? positionKey(input.fenBefore);
    const deviations = memory.deviations[nodeKey]?.count ?? 0;
    if (isDeviation && deviations >= 2) {
      learningNote = `Já saíste desta posição ${deviations} vezes. Revê este módulo antes de continuares.`;
    } else if (nodeBefore && mainline) {
      const misses = nodeBefore.stepIds.reduce(
        (total, stepId) => total + (memory.difficulties[stepId]?.misses ?? 0),
        0,
      );
      if (misses >= 2) learningNote = `Esta posição já te deu dificuldades (${misses} falhas). Boa recuperação.`;
    }
    const misjudged = nodeBefore ? memory.misjudgedMoves[`${nodeBefore.id}:${input.san}`]?.count ?? 0 : 0;
    if (misjudged >= 2 && quality && (quality === 'mistake' || quality === 'blunder')) {
      learningNote = `Já erraste a jogada ${input.san} nesta posição ${misjudged} vezes. Marca-a para revisão.`;
    }
  }

  // --- Setas e casas destacadas ---
  const arrows: TeachingArrow[] = [{ from: input.from, to: input.to, kind: 'played' }];
  if (deviation?.expectedMove) {
    arrows.push({ from: deviation.expectedMove.from, to: deviation.expectedMove.to, kind: 'repertoire' });
  }
  if (betterMove && quality !== 'excellent') {
    const duplicate = betterMove.from === input.from && betterMove.to === input.to;
    if (!duplicate) {
      const existing = arrows.find((arrow) => arrow.from === betterMove.from && arrow.to === betterMove.to);
      if (existing) existing.kind = 'better';
      else arrows.push({ from: betterMove.from, to: betterMove.to, kind: 'better' });
    }
  }
  const highlights = [input.from, input.to];
  if (deviation?.expectedMove) highlights.push(deviation.expectedMove.from, deviation.expectedMove.to);

  // --- Alternativa recomendada ---
  let alt: TeachingMessage['alternative'] = null;
  if (!mainline) {
    if (expectedMove && nodeBefore && deviation) {
      alt = { san: expectedMove.san, reason: expectedMove.note || nodeBefore.objective, from: expectedMove.from, to: expectedMove.to };
    } else if (betterMove && quality && quality !== 'excellent') {
      alt = {
        san: betterMove.san,
        reason: bestEffect
          ? `${capitalizeSentence(bestEffect.text)}.`
          : verified
            ? 'Melhor avaliação para esta posição.'
            : 'Jogada sugerida pela análise.',
        from: betterMove.from,
        to: betterMove.to,
      };
    }
  }

  let quick: string;
  if (mainline) {
    if (middleGameLesson) {
      quick = [`Resposta certa do exercício: ${input.san}.`, playedSentence, mainline.note, devSentence]
        .filter(Boolean)
        .join(' ');
    } else {
      const nextStep = nextExpected
        ? `A seguir na linha estudada: ${nextExpected.san}${
            mainline.reply ? `, se o adversário jogar ${mainline.reply.san}` : ''
          } — ${nextNode?.objective || nextExpected.note}`
        : next;
      quick = [`Segue a linha estudada do ${tree.title}: ${input.san}.`, playedSentence, mainline.note, nextStep]
        .filter(Boolean)
        .join(' ');
    }
  } else if (alternative) {
    quick = [
      `${input.san} é uma alternativa do repertório ${tree.title}.`,
      playedSentence,
      alternative.note,
    ]
      .filter(Boolean)
      .join(' ');
  } else if (deviation) {
    quick = middleGameLesson
      ? 'A tua jogada não é a resposta certa do exercício.'
      : `A tua jogada fica fora da linha estudada do ${tree.title}.`;
    if (isBadMove) {
      if (verified && qualityLower) {
        quick += ` O Stockfish classifica-a como ${qualityLower}.`;
        if (errorReason) quick += ` ${errorReason}`;
        if (betterSentence) quick += ` ${betterSentence}`;
      } else if (!verified) {
        quick += ' Sem avaliação do Stockfish, não há classificação tática.';
      }
      if (devSentence) quick += ` ${devSentence}`;
    } else {
      quick += ` ${playedSentence}`;
      if (verified && qualityLower) {
        quick += ` O Stockfish classifica-a como ${qualityLower}.`;
      } else if (!verified) {
        quick += ' Sem avaliação do Stockfish, não há classificação tática.';
      }
      if (devSentence) quick += ` ${devSentence}`;
    }
  } else {
    const phaseNote = openingComplete ? 'A linha teórica terminou; agora é meio-jogo. ' : '';
    const exploreNote = wasExploring ? 'Fora da linha estudada. ' : '';
    const evalNote =
      verified && qualityLower
        ? [
            `O Stockfish classifica a jogada como ${qualityLower}.`,
            isBadMove ? errorReason : '',
            isBadMove ? betterSentence : '',
          ]
            .filter(Boolean)
            .join(' ')
        : !verified
          ? 'Sem avaliação do Stockfish, não há classificação tática.'
          : '';
    quick = [`${phaseNote}${exploreNote}${isBadMove ? '' : playedSentence}`, evalNote, devSentence, next]
      .filter(Boolean)
      .join(' ');
  }

  const detailed = [why, `Objetivo: ${purpose}`, `A seguir: ${next}`, watch ? `Atenção: ${watch}` : '']
    .filter(Boolean)
    .join('\n');

  const deepParts = [detailed, engineSentence];
  if (pvSan.length > 0) deepParts.push(`Linha principal do Stockfish: ${pvSan.slice(0, 5).join(' ')}.`);
  if (learningNote) deepParts.push(`Nota de aprendizagem: ${learningNote}`);
  const deep = deepParts.filter(Boolean).join('\n');

  return {
    event: isDeviation ? 'OpeningDeviationDetected' : 'UserMovePlayed',
    verified,
    courseId: tree.courseId,
    courseTitle: tree.title,
    mover: input.mover,
    isUserMove: true,
    san: facts.san,
    from: input.from,
    to: input.to,
    title: `A tua jogada: ${facts.san}`,
    quality,
    qualityLabel,
    repertoireStatus: status,
    repertoireStatusLabel: REPERTOIRE_STATUS_LABELS[status],
    inRepertoire: mainline !== null || alternative !== null || (Boolean(nodeBefore) && !isDeviation),
    exploring,
    explorationNote: isDeviation || wasExploring ? explorationNote : null,
    deviation,
    sections: { why, purpose, next, watch },
    lines: { quick, detailed, deep },
    alternative: alt,
    arrows,
    highlights,
    engine: verified
      ? { beforeWhite, afterWhite, lossCp, bestMoveSan, pvSan }
      : null,
    learningNote,
  };
}

// ---------------------------------------------------------------------------
// Handler: OpponentMovePlayed / TacticalThreatDetected
// ---------------------------------------------------------------------------

/**
 * Comentário curto sobre a jogada do adversário.
 * Devolve null quando a jogada não cria ameaça, não muda a linha teórica e não exige reação.
 */
export function teachOpponentMove(input: TeachOpponentMoveInput): TeachingMessage | null {
  const tree = getOpeningTree(input.courseId);
  const userSide = tree.side;
  if (input.mover === userSide) return null;

  const facts = moveFacts(input.fenBefore, {
    san: input.san,
    from: input.from,
    to: input.to,
    promotion: input.promotion,
  });
  if (!facts) return null;

  let fenAfter: string;
  try {
    const chess = new Chess(input.fenBefore);
    chess.move({ from: input.from, to: input.to, promotion: input.promotion });
    fenAfter = chess.fen();
  } catch {
    return null;
  }

  const threats = detectThreats(fenAfter, input.mover);
  if (facts.captured) {
    threats.unshift(`capturou o teu ${facts.captured === 'p' ? 'peão' : PIECE_NAMES[facts.captured]} em ${facts.to}`);
  }

  const nodeBefore = nodeForFen(tree, input.fenBefore);
  const nodeAfter = nodeForFen(tree, fenAfter);
  const expectedReply = nodeBefore?.expectedMoves[0]?.reply ?? null;
  const exploring = input.recognition?.isExploring ?? false;

  const leftStudiedBranch = nodeBefore !== null && expectedReply !== null && expectedReply.san !== input.san;
  const repertoireNote: string | null =
    nodeAfter !== null
      ? `A posição continua na linha ${tree.title}. Jogada de referência: ${mainMove(nodeAfter)?.san ?? '—'}.`
      : nodeBefore !== null
        ? `O adversário saiu da linha estudada. A posição já não está na árvore do ${tree.title}.`
        : null;

  const hasThreat = threats.length > 0;
  const notable = hasThreat || leftStudiedBranch || facts.check || facts.mate;
  if (!notable) return null;

  const expected = mainMove(nodeAfter);
  const next = expected
    ? `Responde com ${expected.san}: ${expected.note || nodeAfter?.objective}`
    : nodeAfter?.objective
      ? `Responde à ameaça e mantém o plano: ${nodeAfter.objective}`
      : 'Responde à ameaça e mantém o plano da abertura: desenvolve as peças e protege o rei.';

  const why = hasThreat
    ? `O adversário jogou ${facts.san}: ${threats.join('; ')}.`
    : nodeBefore && leftStudiedBranch
      ? `O adversário jogou ${facts.san}, que sai da linha estudada${repertoireNote ? ` ${repertoireNote}` : ''}`
      : `${facts.san}: ${repertoireNote ?? 'muda o contexto da posição.'}`;

  const watch = hasThreat ? 'Responde à ameaça antes de continuares o desenvolvimento.' : null;

  const lines = {
    quick: hasThreat ? `${facts.san}: ${threats.join('; ')}. ${next}` : `${facts.san}. ${next}`,
    detailed: `${why}\n${next}${watch ? `\nAtenção: ${watch}` : ''}`,
    deep: `${why}\n${next}${watch ? `\nAtenção: ${watch}` : ''}${repertoireNote ? `\n${repertoireNote}` : ''}`,
  };

  const arrows: TeachingArrow[] = [{ from: input.from, to: input.to, kind: hasThreat ? 'threat' : 'played' }];
  if (expected) arrows.push({ from: expected.from, to: expected.to, kind: 'repertoire' });

  return {
    event: hasThreat ? 'TacticalThreatDetected' : 'OpponentMovePlayed',
    verified: false,
    courseId: tree.courseId,
    courseTitle: tree.title,
    mover: input.mover,
    isUserMove: false,
    san: facts.san,
    from: input.from,
    to: input.to,
    title: `Jogada do adversário: ${facts.san}`,
    quality: null,
    qualityLabel: null,
    repertoireStatus: 'not-applicable',
    repertoireStatusLabel: 'Jogada do adversário',
    inRepertoire: nodeAfter !== null,
    exploring,
    explorationNote: null,
    deviation: null,
    sections: { why, purpose: 'Reagir à jogada do adversário sem perder o plano.', next, watch },
    lines,
    alternative: expected
      ? { san: expected.san, reason: expected.note || nodeAfter?.objective || '', from: expected.from, to: expected.to }
      : null,
    arrows,
    highlights: [input.from, input.to],
    engine: null,
    learningNote: null,
  };
}

// ---------------------------------------------------------------------------
// Handler: LessonMilestoneReached
// ---------------------------------------------------------------------------

export function teachLessonMilestone(input: LessonMilestoneInput): TeachingMessage {
  const tree = getOpeningTree(input.courseId);
  const perfect = input.deviations === 0;
  const quick = perfect
    ? `Módulo concluído: ${input.solvedPositions} de ${input.totalPositions} posições na linha ${tree.title}, sem sair do repertório.`
    : `Módulo concluído: ${input.solvedPositions} de ${input.totalPositions} posições. Saíste da linha ${input.deviations} ${
        input.deviations === 1 ? 'vez' : 'vezes'
      } — revê essas posições.`;
  const next = input.nextLessonTitle
    ? `Próximo módulo: ${input.nextLessonTitle}.`
    : 'Revê os módulos anteriores na página Aprender quando quiseres.';

  return {
    event: 'LessonMilestoneReached',
    verified: false,
    courseId: tree.courseId,
    courseTitle: tree.title,
    mover: tree.side,
    isUserMove: true,
    san: '',
    from: '',
    to: '',
    title: `Marco do módulo: ${input.lessonTitle}`,
    quality: perfect ? 'good' : null,
    qualityLabel: perfect ? 'Percurso completo' : null,
    repertoireStatus: 'mainline',
    repertoireStatusLabel: 'Lição concluída',
    inRepertoire: perfect,
    exploring: false,
    explorationNote: null,
    deviation: null,
    sections: {
      why: `Concluíste ${input.totalPositions} posições do módulo ${input.lessonTitle}.`,
      purpose: 'Consolidar a estrutura e o plano do sistema que estudas.',
      next,
      watch: input.deviations > 0 ? 'Revisita as posições onde saíste da linha estudada.' : null,
    },
    lines: { quick, detailed: `${quick}\n${next}`, deep: quick },
    alternative: null,
    arrows: [],
    highlights: [],
    engine: null,
    learningNote: input.deviations > 0 ? `Registei ${input.deviations} saídas da linha neste módulo para revisão.` : null,
  };
}

// ---------------------------------------------------------------------------
// Handler: GameFinished
// ---------------------------------------------------------------------------

export function teachGameFinished(input: GameFinishedInput): TeachingMessage {
  const tree = getOpeningTree(input.courseId);
  const stayed = input.deviations === 0 && input.totalUserMoves > 0;
  const resultText =
    input.result === '1-0' || input.result === '0-1' || input.result === '1/2-1/2' ? input.result : 'em curso';
  const quick = stayed
    ? `Fim da partida (${resultText}). Mantiveste-te na linha ${tree.title} nas ${input.totalUserMoves} jogadas analisadas.`
    : `Fim da partida (${resultText}). ${input.studiedMoves} de ${input.totalUserMoves} jogadas seguiram a linha ${tree.title}.`;
  const next =
    input.deviations > 0
      ? 'Revê na página Aprender as posições onde saíste do repertório.'
      : 'Continua a praticar as respostas do adversário nos módulos seguintes.';

  return {
    event: 'GameFinished',
    verified: false,
    courseId: tree.courseId,
    courseTitle: tree.title,
    mover: input.userSide,
    isUserMove: true,
    san: '',
    from: '',
    to: '',
    title: `Fim da partida (${resultText})`,
    quality: null,
    qualityLabel: null,
    repertoireStatus: stayed ? 'mainline' : 'unexplored',
    repertoireStatusLabel: stayed ? 'Dentro do repertório' : 'Com desvios',
    inRepertoire: stayed,
    exploring: false,
    explorationNote: null,
    deviation: null,
    sections: {
      why: quick,
      purpose: `O objetivo é jogar o ${tree.title} com confiança.`,
      next,
      watch: input.deviations > 0 ? `${input.deviations} ${input.deviations === 1 ? 'desvio' : 'desvios'} da linha estudada.` : null,
    },
    lines: { quick, detailed: `${quick}\n${next}`, deep: quick },
    alternative: null,
    arrows: [],
    highlights: [],
    engine: null,
    learningNote: null,
  };
}


