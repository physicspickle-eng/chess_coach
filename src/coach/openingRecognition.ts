import { Chess } from 'chess.js';
import type { PlayerColor } from '../types/chess';
import { findCourse, type CourseId } from '../repertoire/courses';
import { getOpeningTree, nodeForFen, positionKey, type OpeningNode, type TreeMove } from '../repertoire/tree';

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
  /** O utilizador está fora da linha estudada. */
  isExploring: boolean;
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
      lastNodeId: null,
    };
    return empty;
  }

  const startNode = nodeForFen(tree, chess.fen());
  let deviation: DeviationInfo | null = null;
  let lastNodeId = startNode?.id ?? null;

  for (let index = 0; index < params.moves.length; index += 1) {
    const move = params.moves[index];
    const fenBefore = chess.fen();
    const turn = chess.turn() as PlayerColor;
    const nodeBefore = nodeForFen(tree, fenBefore);

    if (nodeBefore && !deviation && turn === userSide) {
      const mainline = matchesMove(nodeBefore.expectedMoves, move);
      const alternative = matchesMove(nodeBefore.alternatives, move);
      if (!mainline && !alternative) {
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
      }
    }

    try {
      chess.move({ from: move.from, to: move.to, promotion: move.promotion });
    } catch {
      break;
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
  const userToMove = (chess.turn() as PlayerColor) === userSide;
  const expectedMoves = currentNode && userToMove ? currentNode.expectedMoves : [];
  const inRepertoire = currentNode !== null && !deviation;
  const isExploring = deviation !== null && currentNode === null;

  return {
    courseId: course.id,
    courseTitle: course.title,
    side: userSide,
    startNode,
    currentNode,
    inRepertoire,
    expectedMoves,
    expected: expectedMoves[0] ?? null,
    alternatives: currentNode && userToMove ? currentNode.alternatives : [],
    deviation,
    isExploring,
    lastNodeId,
  };
}

/** Reconhece apenas uma posição, sem histórico. */
export function recognizePosition(courseId: CourseId, fen: string): RepertoireRecognition {
  return trackRepertoire({ courseId, startFen: fen, moves: [] });
}
