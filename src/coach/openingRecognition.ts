import { Chess } from 'chess.js';
import type { PlayerColor } from '../types/chess';
import { findCourse, type CourseId } from '../repertoire/courses';
import { getOpeningTree, nodeForFen, positionKey, type OpeningNode, type TreeMove, type TreeReply } from '../repertoire/tree';
import { matchOpeningLines } from '../repertoire/lines';

export type PlayedMove = {
  san: string;
  from: string;
  to: string;
  promotion?: string;
};

export type DeviationInfo = {
  /** Índice (0 = primeira jogada) do lance do utilizador que saiu da linha. */
  moveIndex: number;
  san: string;
  from: string;
  to: string;
  fenBefore: string;
  nodeId: string;
  positionKeyAfter: string;
  expectedMoves: TreeMove[];
  expectedSan: string | null;
  /** Posição depois da jogada continua a existir na árvore do repertório. */
  inRepertoireAfter: boolean;
};

export type RepertoireRecognition = {
  courseId: CourseId;
  courseTitle: string;
  side: PlayerColor;
  /** Nó correspondente à posição inicial analisada. */
  startNode: OpeningNode | null;
  /** Nó correspondente à posição atual (null se estiver fora da árvore). */
  currentNode: OpeningNode | null;
  inRepertoire: boolean;
  expectedMoves: TreeMove[];
  expected: TreeMove | null;
  alternatives: TreeMove[];
  deviation: DeviationInfo | null;
  /** O utilizador está fora da linha estudada (por desvio próprio ou do adversário). */
  isExploring: boolean;
  /** O adversário saiu da linha estudada (jogada diferente da resposta esperada). */
  opponentLeftLine: boolean;
  /** A linha teórica estudada terminou e o jogo entrou em meio-jogo normal. */
  openingComplete: boolean;
  /** Nome da linha estudada que corresponde à posição atual. */
  openingLineName: string | null;
  lastNodeId: string | null;
};

function matchesMove(moves: TreeMove[], move: PlayedMove): TreeMove | null {
  return moves.find((item) => item.san === move.san) ?? null;
}

/** Reconhece a posição atual e (opcionalmente) todo o histórico de jogadas. */
export function trackRepertoire(params: {
  courseId: CourseId;
  startFen: string;
  moves: PlayedMove[];
}): RepertoireRecognition {
  const course = findCourse(params.courseId);
  const tree = getOpeningTree(course.id);
  const userSide = tree.side;

  let chess: Chess;
  try {
    chess = new Chess(params.startFen);
  } catch {
    const empty: RepertoireRecognition = {
      courseId: course.id,
      courseTitle: course.title,
      side: userSide,
      startNode: null,
      currentNode: null,
      inRepertoire: false,
      expectedMoves: [],
      expected: null,
      alternatives: [],
      deviation: null,
      isExploring: false,
      opponentLeftLine: false,
      openingComplete: false,
      openingLineName: null,
      lastNodeId: null,
    };
    return empty;
  }

  const startNode = nodeForFen(tree, chess.fen());
  let deviation: DeviationInfo | null = null;
  let offLine = false;
  let opponentLeftLine = false;
  let expectedReply: TreeReply | null = null;
  let lastNodeId = startNode?.id ?? null;
  const playedSoFar: PlayedMove[] = [];

  for (let index = 0; index < params.moves.length; index += 1) {
    const move = params.moves[index];
    playedSoFar.push(move);
    const lineCovered = matchOpeningLines(course.id, playedSoFar).covered;
    const fenBefore = chess.fen();
    const turn = chess.turn() as PlayerColor;
    const nodeBefore = nodeForFen(tree, fenBefore);
    const isUserTurn = turn === userSide;
    const opponentHadExpectedReply = !isUserTurn && expectedReply !== null;

    if (isUserTurn) {
      if (!deviation && !offLine) {
        if (nodeBefore) {
          const mainline = matchesMove(nodeBefore.expectedMoves, move);
          const alternative = matchesMove(nodeBefore.alternatives, move);
          if (!mainline && !alternative && !lineCovered) {
            deviation = {
              moveIndex: index,
              san: move.san,
              from: move.from,
              to: move.to,
              fenBefore,
              nodeId: nodeBefore.id,
              positionKeyAfter: '',
              expectedMoves: nodeBefore.expectedMoves,
              expectedSan: nodeBefore.expectedMoves[0]?.san ?? null,
              inRepertoireAfter: false,
            };
            expectedReply = null;
          } else {
            expectedReply = (mainline ?? alternative)?.reply ?? null;
          }
        } else {
          // A posição já não está na árvore. Pode ser um FEN inicial fora do curso,
          // uma linha estudada mais profunda ou uma jogada fora da linha.
          if (!lineCovered) offLine = true;
          expectedReply = null;
        }
      } else {
        expectedReply = null;
      }
      try {
        chess.move({ from: move.from, to: move.to, promotion: move.promotion });
      } catch {
        break;
      }
    } else {
      if (!deviation && !offLine) {
        if (opponentHadExpectedReply) {
          if ((!expectedReply || move.san !== expectedReply.san) && !lineCovered) {
            offLine = true;
            opponentLeftLine = true;
          }
        }
      }
      try {
        chess.move({ from: move.from, to: move.to, promotion: move.promotion });
      } catch {
        break;
      }
      if (!deviation && !offLine && !opponentHadExpectedReply) {
        // Sem resposta esperada (início de um curso de pretas ou fim da linha):
        // continuamos dentro do repertório se a posição entrar na árvore ou numa linha estudada.
        const afterNode = tree.nodesByKey.get(positionKey(chess.fen())) ?? null;
        if (!afterNode && !lineCovered) {
          offLine = true;
          opponentLeftLine = true;
        }
      }
      expectedReply = null;
    }

    const afterKey = positionKey(chess.fen());
    const afterNode = tree.nodesByKey.get(afterKey) ?? null;
    if (afterNode) lastNodeId = afterNode.id;
    if (deviation && !deviation.positionKeyAfter) {
      deviation.positionKeyAfter = afterKey;
      deviation.inRepertoireAfter = afterNode !== null;
    }
  }

  const currentFen = chess.fen();
  const currentNode = nodeForFen(tree, currentFen);
  const currentTurn = chess.turn() as PlayerColor;
  const userToMove = currentTurn === userSide;
  const lineMatch = matchOpeningLines(course.id, params.moves);
  // A linha termina quando já foi toda jogada e o próximo lance é do utilizador
  // (a linha acabou num lance do adversário), ou quando o jogo já avançou além dela.
  const openingComplete = lineMatch.completedLines.some(
    (line) => params.moves.length > line.moves.length || currentTurn === userSide,
  );
  const expectedMoves = currentNode && userToMove && !openingComplete ? currentNode.expectedMoves : [];
  const inRepertoire = currentNode !== null && !deviation && !openingComplete;
  const isExploring = (deviation !== null || offLine) && currentNode === null && !openingComplete;

  return {
    courseId: course.id,
    courseTitle: course.title,
    side: userSide,
    startNode,
    currentNode,
    inRepertoire,
    expectedMoves,
    expected: expectedMoves[0] ?? null,
    alternatives: currentNode && userToMove && !openingComplete ? currentNode.alternatives : [],
    deviation,
    isExploring,
    opponentLeftLine: opponentLeftLine && !openingComplete,
    openingComplete,
    openingLineName: lineMatch.currentLine?.name ?? null,
    lastNodeId,
  };
}
