import { Chess } from 'chess.js';
import type { PlayerColor } from '../types/chess';
import { findCourse, type Course, type CourseId } from './courses';
import type { LessonStep } from './types';
import { COMMON_MISTAKES, KNOWN_ALTERNATIVES } from './alternatives';
import { COURSE_LINES } from './lines';

export type MoveRole = 'mainline' | 'alternative';

export type TreeReply = {
  san: string;
  from: string;
  to: string;
  fen: string;
};

export type TreeMove = {
  san: string;
  from: string;
  to: string;
  promotion?: string;
  role: MoveRole;
  /** Explicação do objetivo da jogada. */
  note: string;
  /** Resposta esperada do adversário que leva ao nó seguinte. */
  reply: TreeReply | null;
  nextNodeId: string | null;
};

export type CommonMistake = { san: string; reason: string };

export type OpeningNode = {
  id: string;
  courseId: CourseId;
  /** Identidade da posição (peças, vez, roque e en passant). */
  key: string;
  fen: string;
  turn: PlayerColor;
  /** Lado que o utilizador joga neste curso. */
  side: PlayerColor;
  mainline: boolean;
  expectedMoves: TreeMove[];
  alternatives: TreeMove[];
  /** Objetivo estratégico da posição. */
  objective: string;
  /** Plano de desenvolvimento típico. */
  plan: string;
  hint: string | null;
  commonMistakes: CommonMistake[];
  lessonIds: string[];
  stepIds: string[];
  nextNodeIds: string[];
};

export type OpeningTree = {
  courseId: CourseId;
  title: string;
  side: PlayerColor;
  nodes: OpeningNode[];
  nodesByKey: Map<string, OpeningNode>;
  nodesById: Map<string, OpeningNode>;
};

/**
 * Identidade de uma posição independente da ordem de jogadas.
 * Ignora os contadores de meio-movimento e de jogadas, para reconhecer transposições.
 */
export function positionKey(fen: string): string {
  const parts = fen.trim().split(/\s+/);
  return [parts[0] ?? '', parts[1] ?? 'w', parts[2] ?? '-', parts[3] ?? '-'].join(' ');
}

export function nodeId(courseId: CourseId, key: string): string {
  return `${courseId}:${key}`;
}

function applySan(fen: string, san: string): { from: string; to: string; promotion?: string; fen: string } | null {
  try {
    const chess = new Chess(fen);
    const move = chess.move(san);
    return { from: move.from, to: move.to, promotion: move.promotion, fen: chess.fen() };
  } catch {
    return null;
  }
}

function buildTree(course: Course): OpeningTree {
  const nodes: OpeningNode[] = [];
  const nodesByKey = new Map<string, OpeningNode>();
  const nodesById = new Map<string, OpeningNode>();

  const ensureNode = (fen: string, side: PlayerColor): OpeningNode => {
    const key = positionKey(fen);
    const existing = nodesByKey.get(key);
    if (existing) return existing;
    const chess = new Chess(fen);
    const node: OpeningNode = {
      id: nodeId(course.id, key),
      courseId: course.id,
      key,
      fen,
      turn: chess.turn() as PlayerColor,
      side,
      mainline: true,
      expectedMoves: [],
      alternatives: [],
      objective: '',
      plan: '',
      hint: null,
      commonMistakes: [],
      lessonIds: [],
      stepIds: [],
      nextNodeIds: [],
    };
    nodes.push(node);
    nodesByKey.set(key, node);
    nodesById.set(node.id, node);
    return node;
  };

  const linkNext = (node: OpeningNode, nextId: string) => {
    if (!node.nextNodeIds.includes(nextId)) node.nextNodeIds.push(nextId);
  };

  // 1. Nós principais a partir dos passos das lições existentes.
  for (const lesson of course.lessons) {
    for (let index = 0; index < lesson.steps.length; index += 1) {
      const step: LessonStep = lesson.steps[index];
      const node = ensureNode(step.fen, lesson.side);
      if (!node.objective) node.objective = step.prompt;
      if (!node.plan) node.plan = step.feedback;
      if (!node.hint) node.hint = step.hint;
      if (!node.lessonIds.includes(lesson.id)) node.lessonIds.push(lesson.id);
      if (!node.stepIds.includes(step.id)) node.stepIds.push(step.id);

      const played = applySan(node.fen, step.expected);
      if (!played) continue;
      let move = node.expectedMoves.find((item) => item.san === step.expected);
      if (!move) {
        move = {
          san: step.expected,
          from: played.from,
          to: played.to,
          promotion: played.promotion,
          role: 'mainline',
          note: step.feedback,
          reply: null,
          nextNodeId: null,
        };
        node.expectedMoves.push(move);
      }

      const nextStep = lesson.steps[index + 1];
      if (nextStep) {
        const nextNode = ensureNode(nextStep.fen, lesson.side);
        linkNext(node, nextNode.id);
        if (!move.nextNodeId) {
          // Tenta encontrar a resposta do adversário que leva exatamente à posição seguinte.
          const afterUser = new Chess(played.fen);
          let reply: TreeReply | null = null;
          for (const opponentMove of afterUser.moves({ verbose: true })) {
            const applied = afterUser.move({
              from: opponentMove.from,
              to: opponentMove.to,
              promotion: opponentMove.promotion,
            });
            const keyAfter = positionKey(afterUser.fen());
            const fenAfter = afterUser.fen();
            afterUser.undo();
            if (keyAfter === nextNode.key) {
              reply = { san: applied.san, from: applied.from, to: applied.to, fen: fenAfter };
              break;
            }
          }
          move.reply = reply;
          move.nextNodeId = nextNode.id;
        }
      }
    }
  }

  // 1b. Linhas teóricas estudadas (aprofunda a árvore e liga as situações da abertura).
  const courseSide = course.lessons[0]?.side ?? 'w';
  for (const line of COURSE_LINES[course.id] ?? []) {
    const fens: string[] = [];
    const chess = new Chess();
    let valid = true;
    fens.push(chess.fen());
    for (const san of line.moves) {
      try {
        chess.move(san);
      } catch {
        valid = false;
        break;
      }
      fens.push(chess.fen());
    }
    if (!valid) continue;

    for (let index = 0; index < line.moves.length; index += 1) {
      const san = line.moves[index];
      const fenBefore = fens[index];
      const turn = new Chess(fenBefore).turn();
      if (turn !== courseSide) continue;
      const node = ensureNode(fenBefore, courseSide);
      if (!node.objective) node.objective = line.summary;
      if (!node.plan) node.plan = line.summary;
      const played = applySan(node.fen, san);
      if (!played) continue;
      let move =
        node.expectedMoves.find((item) => item.san === san) ??
        node.alternatives.find((item) => item.san === san) ??
        null;
      if (!move) {
        move = {
          san,
          from: played.from,
          to: played.to,
          promotion: played.promotion,
          role: node.expectedMoves.length === 0 ? 'mainline' : 'alternative',
          note: `${line.name}: jogada estudada da linha.`,
          reply: null,
          nextNodeId: null,
        };
        if (node.expectedMoves.length === 0) node.expectedMoves.push(move);
        else node.alternatives.push(move);
      }
      // Liga a resposta do adversário e a posição seguinte do utilizador.
      if (index + 1 < line.moves.length) {
        const replySan = line.moves[index + 1];
        const replyPlayed = applySan(fens[index + 1], replySan);
        if (replyPlayed) {
          if (!move.reply) {
            move.reply = { san: replySan, from: replyPlayed.from, to: replyPlayed.to, fen: replyPlayed.fen };
          }
          const nextFen = fens[index + 2];
          if (nextFen) {
            const nextTurn = new Chess(nextFen).turn();
            if (nextTurn === courseSide) {
              const nextNode = ensureNode(nextFen, courseSide);
              if (!nextNode.objective) nextNode.objective = line.summary;
              if (!nextNode.plan) nextNode.plan = line.summary;
              linkNext(node, nextNode.id);
              if (!move.nextNodeId) move.nextNodeId = nextNode.id;
            }
          }
        }
      }
    }
  }

  // 2. Alternativas teóricas conhecidas.
  for (const spec of KNOWN_ALTERNATIVES[course.id] ?? []) {
    const node = nodesByKey.get(positionKey(spec.fen));
    if (!node) continue;
    const played = applySan(node.fen, spec.san);
    if (!played) continue;
    if (node.expectedMoves.some((item) => item.san === spec.san)) continue;
    if (node.alternatives.some((item) => item.san === spec.san)) continue;
    const nextNode = nodesByKey.get(positionKey(played.fen)) ?? null;
    if (nextNode) linkNext(node, nextNode.id);
    node.alternatives.push({
      san: spec.san,
      from: played.from,
      to: played.to,
      promotion: played.promotion,
      role: 'alternative',
      note: spec.note,
      reply: null,
      nextNodeId: nextNode?.id ?? null,
    });
  }

  // 3. Erros frequentes com explicação pedagógica.
  for (const spec of COMMON_MISTAKES[course.id] ?? []) {
    const node = nodesByKey.get(positionKey(spec.fen));
    if (!node) continue;
    if (node.commonMistakes.some((item) => item.san === spec.san)) continue;
    const played = applySan(node.fen, spec.san);
    if (!played) continue;
    node.commonMistakes.push({ san: spec.san, reason: spec.reason });
  }

  return {
    courseId: course.id,
    title: course.title,
    side: course.lessons[0]?.side ?? 'w',
    nodes,
    nodesByKey,
    nodesById,
  };
}

const treeCache = new Map<CourseId, OpeningTree>();

/** Constrói (uma vez) a árvore de uma abertura a partir dos cursos. */
export function getOpeningTree(courseId: CourseId): OpeningTree {
  const cached = treeCache.get(courseId);
  if (cached) return cached;
  const course = findCourse(courseId);
  const tree = buildTree(course);
  treeCache.set(courseId, tree);
  return tree;
}

/** Nó do repertório que corresponde a uma posição (reconhece transposições). */
export function nodeForFen(tree: OpeningTree, fen: string): OpeningNode | null {
  return tree.nodesByKey.get(positionKey(fen)) ?? null;
}

/** Jogada esperada principal de um nó. */
export function mainMove(node: OpeningNode | null): TreeMove | null {
  return node?.expectedMoves[0] ?? null;
}

/** Último nó da lição e ligação a partir de um passo concreto. */
export function lessonEdge(tree: OpeningTree, fen: string, expectedSan: string): TreeMove | null {
  const node = nodeForFen(tree, fen);
  return node?.expectedMoves.find((move) => move.san === expectedSan) ?? null;
}
