import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import type { Arrow } from 'react-chessboard';
import { ArrowLeft, ArrowRight, Check, Eye, Lightbulb, Pause, Play as PlayIcon, RotateCcw, X } from 'lucide-react';
import { ChessBoardView } from '../chessboard/ChessBoardView';
import { MiniBoard } from '../chessboard/MiniBoard';
import { PhaseBadge } from '../common/PhaseBadge';
import { CoachBubble, TeachingMessageView } from '../coach/TeachingMessageView';
import { legalTargetSquares } from '../../chess/rules/chessGame';
import type { Lesson } from '../../repertoire/types';
import type { CourseId } from '../../repertoire/courses';
import { getOpeningTree, lessonEdge, nodeForFen, positionKey } from '../../repertoire/tree';
import {
  teachLessonMilestone,
  teachUserMove,
  type TeachingMessage,
} from '../../coach/teaching';
import { useEngine } from '../../hooks/useEngine';
import { useCoachMemory } from '../../hooks/useCoachMemory';
import {
  recordCourseStudied,
  recordDeviation,
  recordPositionAttempt,
} from '../../storage/coachMemoryRepository';

type Stage = 'theory' | 'steps' | 'quiz' | 'done';

type LessonPlayerProps = {
  courseId: CourseId;
  lesson: Lesson;
  /** Número total de módulos do curso. */
  totalModules: number;
  completed: boolean;
  hasNext: boolean;
  nextLessonTitle?: string | null;
  onComplete: (quizScore: number, quizTotal: number) => Promise<void>;
  onExit: () => void;
  onNextLesson: () => void;
};

const LESSON_DEPTH = 10;
const MIDDLEGAME_LESSON_IDS = new Set(['london-m9', 'caro-kann-m5', 'slav-m5']);
/** Tempo para ler a confirmação rápida antes de avançar automaticamente. */
const AUTO_ADVANCE_MS = 3600;
const REPLAY_REPLY_MS = 700;

/** Player de um módulo: lição contínua com treinador pessoal. */
export function LessonPlayer({
  courseId,
  lesson,
  totalModules,
  completed,
  hasNext,
  nextLessonTitle,
  onComplete,
  onExit,
  onNextLesson,
}: LessonPlayerProps) {
  const sideLabel = lesson.side === 'w' ? 'brancas' : 'pretas';
  const lessonMode = MIDDLEGAME_LESSON_IDS.has(lesson.id) ? 'middlegame' : 'opening';
  const { analyze } = useEngine();
  const { memory, update: updateMemory } = useCoachMemory({ reactive: false });
  const tree = useMemo(() => getOpeningTree(courseId), [courseId]);

  const [stage, setStage] = useState<Stage>('theory');
  const [practice, setPractice] = useState(false);

  // Posição
  const [stepIndex, setStepIndex] = useState(0);
  const step = lesson.steps[stepIndex];
  const edge = useMemo(() => (step ? lessonEdge(tree, step.fen, step.expected) : null), [tree, step]);
  const [fen, setFen] = useState(step.fen);
  const [selected, setSelected] = useState<string | null>(null);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState(0);
  const [hintShown, setHintShown] = useState(false);

  // Lição contínua + treinador
  const [message, setMessage] = useState<TeachingMessage | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [showRecommended, setShowRecommended] = useState(false);
  const [exploring, setExploring] = useState(false);
  const [paused, setPaused] = useState(false);
  const [pendingAdvance, setPendingAdvance] = useState(false);
  const [exploreNote, setExploreNote] = useState<string | null>(null);
  const [milestone, setMilestone] = useState<TeachingMessage | null>(null);

  const timers = useRef<number[]>([]);
  const runId = useRef(0);
  const pausedRef = useRef(false);
  /** Verdadeiro enquanto o utilizador acabou de pedir para continuar (avança a cadeia toda). */
  const continueRef = useRef(false);
  const memoryRef = useRef(memory);
  const pendingActionRef = useRef<(() => void) | null>(null);
  const deviationCountRef = useRef(0);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    memoryRef.current = memory;
  }, [memory]);

  const clearTimers = useCallback(() => {
    for (const id of timers.current) window.clearTimeout(id);
    timers.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.current = timers.current.filter((timer) => timer !== id);
      fn();
    }, ms);
    timers.current.push(id);
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  // Regista o curso/lição estudados (memória local).
  useEffect(() => {
    void updateMemory((current) => recordCourseStudied(current, { courseId, lessonId: lesson.id })).catch(
      () => undefined,
    );
  }, [courseId, lesson.id, updateMemory]);

  // Teste
  const [answers, setAnswers] = useState<(number | null)[]>(() => lesson.quiz.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const legalTargets = useMemo(() => {
    if (solved || (!exploring && wrong > 0) || !selected) return [];
    try {
      return legalTargetSquares(new Chess(fen), selected);
    } catch {
      return [];
    }
  }, [fen, selected, solved, exploring, wrong]);

  const startStep = useCallback(
    (index: number) => {
      clearTimers();
      runId.current += 1;
      pendingActionRef.current = null;
      continueRef.current = false;
      setStepIndex(index);
      setFen(lesson.steps[index].fen);
      setSelected(null);
      setLastMove(null);
      setSolved(false);
      setWrong(0);
      setHintShown(false);
      setMessage(null);
      setAnalyzing(false);
      setShowRecommended(false);
      setExploring(false);
      setPendingAdvance(false);
      setExploreNote(null);
    },
    [lesson, clearTimers],
  );

  const goToQuiz = useCallback(() => {
    const finishMessage = teachLessonMilestone({
      courseId,
      lessonTitle: lesson.title,
      nextLessonTitle: hasNext ? nextLessonTitle ?? 'Próximo módulo' : null,
      solvedPositions: lesson.steps.length,
      totalPositions: lesson.steps.length,
      deviations: deviationCountRef.current,
    });
    setMilestone(finishMessage);
    setAnswers(lesson.quiz.map(() => null));
    setSubmitted(false);
    setStage('quiz');
  }, [courseId, lesson, hasNext, nextLessonTitle]);

  const runPending = useCallback(() => {
    const action = pendingActionRef.current;
    pendingActionRef.current = null;
    setPendingAdvance(false);
    continueRef.current = true;
    action?.();
    continueRef.current = false;
  }, []);

  /** Analisa qualquer jogada legal do utilizador: confirma ou avisa que saiu do repertório. */
  const attemptUserMove = useCallback(
    (
      beforeFen: string,
      move: { san: string; from: string; to: string; promotion?: string; after: string },
    ) => {
      if (!step) return;
      const run = runId.current + 1;
      runId.current = run;
      pendingActionRef.current = null;
      const isExpected = move.san === step.expected;
      const memorySnapshot = memoryRef.current;

      if (isExpected) {
        setFen(move.after);
        setLastMove({ from: move.from, to: move.to });
        setSelected(null);
        setSolved(true);
        setWrong(0);
        setShowRecommended(false);
        setMessage(null);
        setAnalyzing(true);
        setPendingAdvance(false);
        void updateMemory((current) =>
          recordPositionAttempt(current, { stepId: step.id, correct: true, concept: step.id }),
        ).catch(() => undefined);

        void analyze(beforeFen, { depth: LESSON_DEPTH }).then(async (beforeAnalysis) => {
          if (run !== runId.current) return;
          const afterAnalysis = beforeAnalysis ? await analyze(move.after, { depth: LESSON_DEPTH }) : null;
          if (run !== runId.current) return;
          const built = teachUserMove({
            fenBefore: beforeFen,
            san: move.san,
            from: move.from,
            to: move.to,
            promotion: move.promotion,
            mover: lesson.side,
            courseId,
            before: beforeAnalysis,
            after: afterAnalysis,
            memory: memorySnapshot,
            lessonMode,
          });
          setAnalyzing(false);
          setMessage(built);

          const nextIndex = stepIndex + 1;
          const advance = () => {
            if (run !== runId.current) return;
            const nextStep = lesson.steps[nextIndex];
            if (!nextStep) {
              goToQuiz();
              return;
            }
            const reply = edge?.reply ?? null;
            const linked = reply && positionKey(reply.fen) === positionKey(nextStep.fen) ? reply : null;
            if (linked) {
              setFen(linked.fen);
              setLastMove({ from: linked.from, to: linked.to });
              pendingActionRef.current = () => {
                if (run !== runId.current) return;
                startStep(nextIndex);
              };
              if (pausedRef.current && !continueRef.current) {
                setPendingAdvance(true);
              } else {
                schedule(() => runPending(), REPLAY_REPLY_MS);
              }
            } else {
              startStep(nextIndex);
            }
          };
          if (pausedRef.current) {
            pendingActionRef.current = advance;
            setPendingAdvance(true);
          } else {
            pendingActionRef.current = advance;
            schedule(() => runPending(), AUTO_ADVANCE_MS);
          }
        });
        return;
      }

      // Jogada legal diferente da esperada: alternativa do repertório ou desvio.
      const nodeBefore = nodeForFen(tree, beforeFen);
      const acceptedAlternative = nodeBefore?.alternatives.find((item) => item.san === move.san) ?? null;
      setFen(move.after);
      setLastMove({ from: move.from, to: move.to });
      setSelected(null);
      setSolved(false);
      setExploring(false);
      setExploreNote(null);
      setShowRecommended(false);
      setMessage(null);
      setAnalyzing(true);
      setPendingAdvance(false);

      if (acceptedAlternative) {
        // Alternativa do repertório: não é desvio, mas também não resolve o passo.
        // Fica à escolha: voltar ao repertório ou explorar a alternativa no tabuleiro.
        setWrong(1);
        void updateMemory((current) =>
          recordPositionAttempt(current, { stepId: step.id, correct: false, concept: step.id }),
        ).catch(() => undefined);
      } else {
        deviationCountRef.current += 1;
        setWrong((count) => count + 1);
        const nodeKey = nodeBefore ? nodeBefore.key : positionKey(beforeFen);
        void updateMemory((current) =>
          recordDeviation(
            recordPositionAttempt(current, { stepId: step.id, correct: false, concept: step.id }),
            { key: nodeKey, expectedSan: step.expected },
          ),
        ).catch(() => undefined);
      }

      void analyze(beforeFen, { depth: LESSON_DEPTH }).then(async (beforeAnalysis) => {
        if (run !== runId.current) return;
        const afterAnalysis = beforeAnalysis ? await analyze(move.after, { depth: LESSON_DEPTH }) : null;
        if (run !== runId.current) return;
        const built = teachUserMove({
          fenBefore: beforeFen,
          san: move.san,
          from: move.from,
          to: move.to,
          promotion: move.promotion,
                      mover: lesson.side,
            courseId,
            before: beforeAnalysis,
            after: afterAnalysis,
            memory: memorySnapshot,
            lessonMode,
          });
          setAnalyzing(false);
          setMessage(built);
        });
    },
    [step, stepIndex, lesson, courseId, edge, tree, analyze, schedule, startStep, goToQuiz, runPending, updateMemory, lessonMode],
  );

  const tryPlayMove = useCallback(
    (from: string, to: string): boolean => {
      if (solved || (!exploring && wrong > 0)) return false;
      let chess: Chess;
      try {
        chess = new Chess(fen);
      } catch {
        return false;
      }
      try {
        const move = chess.move({ from, to, promotion: 'q' });
        setSelected(null);
        if (exploring) {
          // Modo exploração: joga livremente os dois lados sem alterar a lição.
          setFen(move.after);
          setLastMove({ from: move.from, to: move.to });
          return true;
        }
        attemptUserMove(fen, {
          san: move.san,
          from: move.from,
          to: move.to,
          promotion: move.promotion,
          after: move.after,
        });
        return true;
      } catch {
        setSelected(null);
        return false;
      }
    },
    [fen, solved, exploring, wrong, attemptUserMove],
  );

  const handleSquareClick = useCallback(
    (square: string) => {
      if (solved || (!exploring && wrong > 0)) return;
      let chess: Chess;
      try {
        chess = new Chess(fen);
      } catch {
        return;
      }
      if (selected === square) {
        setSelected(null);
        return;
      }
      if (selected && legalTargets.includes(square)) {
        tryPlayMove(selected, square);
        return;
      }
      const piece = chess.get(square as Parameters<Chess['get']>[0]);
      if (piece && piece.color === chess.turn()) {
        setSelected(square);
      } else {
        setSelected(null);
      }
    },
    [fen, legalTargets, selected, solved, exploring, wrong, tryPlayMove],
  );

  const handleMove = useCallback(
    (from: string, to: string): boolean => tryPlayMove(from, to),
    [tryPlayMove],
  );

  /** Volta à posição estudada e mostra a jogada recomendada. O utilizador decide quando a joga. */
  const handleReturnToRepertoire = useCallback(() => {
    clearTimers();
    runId.current += 1;
    pendingActionRef.current = null;
    setFen(step.fen);
    setLastMove(null);
    setSelected(null);
    setSolved(false);
    setWrong(0);
    setExploring(false);
    setAnalyzing(false);
    setMessage(null);
    setPendingAdvance(false);
    setExploreNote(null);
    setShowRecommended(true);
  }, [step, clearTimers]);

  /** Entra em modo de exploração livre a partir da alternativa do utilizador. */
  const handleExploreAlternative = useCallback(() => {
    if (!message?.deviation) return;
    clearTimers();
    runId.current += 1;
    pendingActionRef.current = null;
    setPendingAdvance(false);
    setWrong(0);
    setSelected(null);
    setHintShown(false);
    setExploreNote(null);
    setExploring(true);
  }, [message, clearTimers]);

  /** Entra em modo de exploração livre a partir de uma alternativa do repertório. */
  const handleExploreAcceptedAlternative = useCallback(() => {
    if (!message) return;
    clearTimers();
    runId.current += 1;
    pendingActionRef.current = null;
    setPendingAdvance(false);
    setWrong(0);
    setSelected(null);
    setHintShown(false);
    setExploreNote(
      `${message.san} é uma alternativa do repertório ${tree.title}. Podes jogar os dois lados no tabuleiro ou seguir para a próxima posição.`,
    );
    setExploring(true);
  }, [message, tree, clearTimers]);

  /** Sai do modo de exploração e segue para a posição seguinte do módulo. */
  const handleContinueFromExplore = useCallback(() => {
    clearTimers();
    runId.current += 1;
    pendingActionRef.current = null;
    const nextIndex = stepIndex + 1;
    if (nextIndex < lesson.steps.length) {
      startStep(nextIndex);
    } else {
      goToQuiz();
    }
  }, [clearTimers, stepIndex, lesson.steps.length, startStep, goToQuiz]);

  const handlePauseToggle = useCallback(() => {
    if (!paused) {
      setPaused(true);
      clearTimers();
      if (pendingActionRef.current) setPendingAdvance(true);
    } else {
      setPaused(false);
      if (pendingActionRef.current) runPending();
    }
  }, [paused, clearTimers, runPending]);

  const restartSteps = () => {
    deviationCountRef.current = 0;
    setMilestone(null);
    setExploreNote(null);
    startStep(0);
    setStage('steps');
  };

  const quizScore = useMemo(
    () => lesson.quiz.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0),
    [answers, lesson.quiz],
  );
  const quizPassed = submitted && quizScore === lesson.quiz.length;

  /** Tabuleiro ilustrativo da teoria: posição real do módulo depois da jogada do passo indicado. */
  const theoryBoard = useMemo(() => {
    if (!lesson.theoryBoard) return null;
    const boardStep = lesson.steps.find((item) => item.id === lesson.theoryBoard!.stepId);
    if (!boardStep) return null;
    let boardFen = boardStep.fen;
    try {
      const chess = new Chess(boardStep.fen);
      chess.move(boardStep.expected);
      boardFen = chess.fen();
    } catch {
      // Mantém a posição inicial do passo se a jogada não for legal.
    }
    return { ...lesson.theoryBoard, fen: boardFen };
  }, [lesson]);

  const finish = async () => {
    setSaving(true);
    setSaveError(null);
    try {
      await onComplete(quizScore, lesson.quiz.length);
      setStage('done');
    } catch {
      setSaveError('Não foi possível guardar o progresso neste dispositivo.');
    } finally {
      setSaving(false);
    }
  };

  const boardArrows = useMemo<Arrow[]>(() => {
    const list: Arrow[] = [];
    const push = (from: string, to: string, color: string) => {
      if (!from || !to || from === to) return;
      if (list.some((arrow) => arrow.startSquare === from && arrow.endSquare === to)) return;
      list.push({ startSquare: from, endSquare: to, color });
    };
    if (showRecommended && edge) push(edge.from, edge.to, '#9bcb91');
    if (!exploring && message?.arrows) {
      for (const arrow of message.arrows) {
        const color =
          arrow.kind === 'repertoire'
            ? '#9bcb91'
            : arrow.kind === 'better'
              ? '#91b9dc'
              : arrow.kind === 'threat'
                ? '#d98282'
                : '#b7d7a8';
        push(arrow.from, arrow.to, color);
      }
    }
    return list;
  }, [message, showRecommended, edge, exploring]);

  const awaitingAlternative = Boolean(
    message && message.repertoireStatus === 'alternative' && wrong > 0 && !exploring,
  );
  const awaitingChoice = Boolean(message?.deviation?.detected) && !exploring;
  const boardInteractive = !solved && (exploring || wrong === 0) && !awaitingAlternative;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button type="button" className="btn-secondary text-xs" onClick={onExit}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Todos os módulos
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs text-ink-faint">
            Módulo {lesson.number} de {totalModules}
          </span>
          {completed && (
            <PhaseBadge phase="Concluído" tone="positive">
              <Check className="h-3 w-3" aria-hidden="true" />
              Concluído
            </PhaseBadge>
          )}
        </div>
      </div>

      <section className="card relative overflow-hidden p-5 sm:p-6">
        <div className="pointer-events-none absolute -top-20 -right-10 h-52 w-52 rounded-full bg-sage/8 blur-3xl" aria-hidden="true" />
        <div className="relative">
          <p className="eyebrow">Módulo {lesson.number}</p>
          <h2 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">{lesson.title}</h2>
          <p className="mt-1.5 max-w-2xl font-serif text-[15px] leading-relaxed text-ink-muted italic">{lesson.summary}</p>

          <ol className="mt-4 flex flex-wrap gap-2 text-xs" aria-label="Etapas do módulo">
            {(['theory', 'steps', 'quiz'] as const).map((item, index) => {
              const labels = ['1. Teoria', '2. Posições', '3. Teste'];
              const active = stage === item;
              const reached =
                stage === item || stage === 'done' || index < (['theory', 'steps', 'quiz'] as Stage[]).indexOf(stage);
              return (
                <li
                  key={item}
                  aria-current={active ? 'step' : undefined}
                  className={`chip ${
                    active
                      ? 'border-sage/35 bg-sage/12 text-sage'
                      : reached
                        ? 'border-positive/25 bg-positive-soft text-positive'
                        : 'border-line bg-surface-3/50 text-ink-faint'
                  }`}
                >
                  {labels[index]}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {stage === 'theory' && (
        <section className="card card-pad" aria-labelledby="theory-title">
          <p className="eyebrow">Teoria</p>
          <h3 id="theory-title" className="mt-1.5 text-base font-semibold text-ink">
            Antes de jogar, entende o plano
          </h3>
          <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-start">
            <div className="max-w-3xl space-y-4">
              {lesson.theory.map((paragraph) => (
                <p key={paragraph} className="font-serif text-[15px] leading-relaxed text-ink-muted sm:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
            {theoryBoard && (
              <figure className="mx-auto w-full max-w-[240px] rounded-xl border border-line bg-surface-2 p-3 lg:mx-0">
                <MiniBoard
                  fen={theoryBoard.fen}
                  highlight={theoryBoard.highlight}
                  ariaLabel={`Tabuleiro ilustrativo: ${theoryBoard.caption}`}
                />
                <figcaption className="mt-2 text-center text-xs leading-relaxed text-ink-muted">
                  {theoryBoard.caption}
                </figcaption>
              </figure>
            )}
          </div>

          {(lesson.keyPoints?.length || lesson.commonMistakes?.length) && (
            <div className="mt-6 grid gap-4 border-t border-line pt-5 md:grid-cols-2">
              {lesson.keyPoints && lesson.keyPoints.length > 0 && (
                <section aria-labelledby="key-points-title" className="rounded-xl border border-sage/20 bg-sage/5 p-4">
                  <h4 id="key-points-title" className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-sage uppercase">
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    Pontos-chave
                  </h4>
                  <ul className="mt-2.5 space-y-1.5">
                    {lesson.keyPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {lesson.commonMistakes && lesson.commonMistakes.length > 0 && (
                <section
                  aria-labelledby="common-mistakes-title"
                  className="rounded-xl border border-warn/20 bg-warn-soft/50 p-4"
                >
                  <h4
                    id="common-mistakes-title"
                    className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-warn uppercase"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    Erros comuns
                  </h4>
                  <ul className="mt-2.5 space-y-1.5">
                    {lesson.commonMistakes.map((mistake) => (
                      <li key={mistake} className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
                        <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warn" aria-hidden="true" />
                        <span>{mistake}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
            <button type="button" className="btn-primary" onClick={() => restartSteps()} disabled={lesson.steps.length === 0}>
              Começar as posições
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-xs text-ink-faint">
              O treinador explica cada jogada e avança sozinho. Podes pausar quando quiseres.
            </span>
          </div>
        </section>
      )}

      {stage === 'steps' && step && (
        <section className="grid gap-5 lg:grid-cols-12" aria-labelledby="steps-title">
          <div className="lg:col-span-7">
            <div className="card card-pad">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 id="steps-title" className="text-sm font-semibold text-ink">
                  Posição {stepIndex + 1} de {lesson.steps.length}
                </h3>
                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-xl border border-line bg-surface-3/50 p-1" role="group" aria-label="Modo de prática">
                    <button
                      type="button"
                      aria-pressed={!practice}
                      className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                        !practice ? 'bg-sage/15 text-sage' : 'text-ink-muted hover:text-ink'
                      }`}
                      onClick={() => setPractice(false)}
                    >
                      Aprender
                    </button>
                    <button
                      type="button"
                      aria-pressed={practice}
                      className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                        practice ? 'bg-sage/15 text-sage' : 'text-ink-muted hover:text-ink'
                      }`}
                      onClick={() => setPractice(true)}
                    >
                      Praticar
                    </button>
                  </div>
                  <button type="button" className="btn-ghost text-xs" onClick={handlePauseToggle}>
                    {paused ? (
                      <>
                        <PlayIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        Retomar
                      </>
                    ) : (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        Pausar
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-3 flex items-start justify-between gap-3">
                <div className="flex items-start gap-2">
                  <span className="mt-1 h-3 w-3 shrink-0 rounded-full border border-ink/40 bg-ink" aria-hidden="true" />
                  <p className="text-sm text-ink">
                    {exploring
                      ? 'Modo exploração: joga os dois lados para testar a alternativa.'
                      : practice
                        ? `Joga a melhor jogada nesta posição com as ${sideLabel}.`
                        : step.prompt}
                  </p>
                </div>
                {!message && !analyzing && !solved && !exploring && (
                  <button
                    type="button"
                    className="btn-ghost shrink-0 text-xs"
                    onClick={() => setHintShown(true)}
                    disabled={wrong > 0 || hintShown}
                  >
                    <Lightbulb className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    {hintShown ? 'Pista visível' : 'Ver pista'}
                  </button>
                )}
              </div>

              {hintShown && (
                <p className="mt-2 rounded-xl border border-gold/25 bg-gold/5 px-3 py-2 text-xs leading-relaxed text-ink-muted">
                  <span className="font-semibold text-gold">Pista:</span> {step.hint}
                </p>
              )}

              {exploreNote && (
                <p className="mt-2 rounded-lg border border-info/25 bg-info-soft px-3 py-2 text-xs leading-relaxed text-info">
                  {exploreNote}
                </p>
              )}

              <div className="mx-auto mt-4 w-full max-w-[min(100%,560px)]">
                <ChessBoardView
                  fen={fen}
                  orientation={lesson.side}
                  interactive={boardInteractive}
                  selectedSquare={selected}
                  legalTargets={legalTargets}
                  lastMove={lastMove}
                  checkSquare={null}
                  showLegalMoves
                  highlightLastMove
                  showCoordinates
                  showAnimations
                  onSquareClick={handleSquareClick}
                  onMove={handleMove}
                  arrows={boardArrows}
                />
              </div>

              <div className="mt-4 space-y-3">
                {solved ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
                    <p role="status" className="text-xs text-positive">
                      <Check className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                      Posição resolvida: <span className="font-mono font-semibold">{step.expected}</span>
                      <span className="ml-2 text-ink-faint">
                        {paused && pendingAdvance
                          ? 'Em pausa. Continua quando quiseres.'
                          : analyzing
                            ? 'A analisar a tua jogada…'
                            : 'A avançar sozinho para a próxima posição…'}
                      </span>
                    </p>
                    <div className="flex items-center gap-2">
                      {pendingAdvance && (
                        <button type="button" className="btn-primary text-xs" onClick={runPending}>
                          Continuar
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn-ghost text-xs"
                        onClick={() => {
                          startStep(stepIndex);
                        }}
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Repetir posição
                      </button>
                    </div>
                  </div>
                ) : exploring ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
                    <p role="status" className="text-xs text-info">
                      Modo exploração: podes jogar os dois lados no tabuleiro. Quando quiseres, segue para a próxima
                      posição.
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <button type="button" className="btn-secondary text-xs" onClick={handleReturnToRepertoire}>
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Voltar ao repertório
                      </button>
                      <button type="button" className="btn-primary text-xs" onClick={handleContinueFromExplore}>
                        {stepIndex + 1 < lesson.steps.length ? 'Seguir para a próxima posição' : 'Ir para o teste'}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ) : awaitingAlternative ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
                    <p className="text-xs text-info">
                      Alternativa do repertório {tree.title}. Volta ao repertório ou explora a alternativa no tabuleiro.
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <button type="button" className="btn-secondary text-xs" onClick={handleReturnToRepertoire}>
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Voltar ao repertório
                      </button>
                      <button type="button" className="btn-primary text-xs" onClick={handleExploreAcceptedAlternative}>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        Explorar esta alternativa
                      </button>
                    </div>
                  </div>
                ) : awaitingChoice ? (
                  <p className="border-t border-line pt-4 text-xs text-warn">
                    A tua jogada saiu da linha estudada. Podes voltar ao repertório ou explorar a alternativa no
                    painel do treinador.
                  </p>
                ) : (
                  <p className="border-t border-line pt-4 text-xs text-ink-faint">
                    Clica numa peça e move-a para a casa que te parece melhor. O treinador responde à tua jogada e
                    avança sozinho.
                  </p>
                )}
              </div>
            </div>
          </div>

          <aside className="space-y-4 lg:col-span-5" aria-label="Mesa do treinador">
            <section className="card card-pad" aria-labelledby="coach-desk-title">
              <div>
                <p className="eyebrow">Mesa do treinador</p>
                <h3 id="coach-desk-title" className="mt-1.5 text-base font-semibold text-ink">
                  {practice ? `Encontra a melhor jogada das ${sideLabel}` : 'Objetivo desta posição'}
                </h3>
              </div>

              {!message && !analyzing && (
                <div className="mt-4">
                  <CoachBubble tone="quiet">
                    <p className="font-serif text-[15px] leading-relaxed text-ink-muted italic">
                      {practice
                        ? 'Sem indicação direta do objetivo. Usa a pista só se precisares.'
                        : step.prompt}
                    </p>
                  </CoachBubble>
                </div>
              )}

              {analyzing && (
                <div className="mt-4">
                  <CoachBubble tone="quiet">
                    <div className="space-y-2" role="status">
                      <div className="skeleton h-3.5 w-2/3" />
                      <div className="skeleton h-3 w-full" />
                      <p className="pt-1 text-ink-faint">A analisar a tua jogada…</p>
                    </div>
                  </CoachBubble>
                </div>
              )}

              {showRecommended && edge && !message && (
                <div className="mt-4">
                  <CoachBubble tone="sage">
                    <p className="font-medium text-sage">Voltámos à posição estudada.</p>
                    <p className="mt-1 text-ink-muted">
                      Jogada recomendada do repertório:{' '}
                      <span className="rounded-md border border-sage/25 bg-sage/15 px-1.5 py-0.5 font-mono font-semibold text-ink">
                        {edge.san}
                      </span>
                      . {nodeForFen(tree, step.fen)?.plan ?? edge.note}
                    </p>
                    <p className="mt-1 text-ink-faint">
                      Joga esta jogada no tabuleiro. O treinador explica-a quando a fizeres.
                    </p>
                  </CoachBubble>
                </div>
              )}

              {message && (
                <div className="mt-4">
                  <TeachingMessageView
                    message={message}
                    showDeviationActions={!exploring}
                    onReturn={handleReturnToRepertoire}
                    onExplore={handleExploreAlternative}
                  />
                </div>
              )}

            </section>

            <section className="card card-pad" aria-labelledby="module-steps-title">
              <h3 id="module-steps-title" className="text-sm font-semibold text-ink">
                Neste módulo
              </h3>
              <ol className="mt-3 space-y-1">
                {lesson.steps.map((item, index) => (
                  <li
                    key={item.id}
                    className={`flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm ${
                      index === stepIndex ? 'bg-sage/10 text-ink' : 'text-ink-muted'
                    }`}
                  >
                    <span className={index === stepIndex ? 'font-medium text-ink' : ''}>Posição {index + 1}</span>
                    {index < stepIndex ? (
                      <Check className="h-4 w-4 text-positive" aria-label="Concluída" />
                    ) : index === stepIndex ? (
                      <Eye className="h-4 w-4 text-sage" aria-label="Atual" />
                    ) : null}
                  </li>
                ))}
              </ol>
            </section>
          </aside>
        </section>
      )}

      {stage === 'quiz' && (
        <section className="card card-pad" aria-labelledby="quiz-title">
          <p className="eyebrow">Teste de compreensão</p>
          <h3 id="quiz-title" className="mt-1.5 text-base font-semibold text-ink">
            Confirma o que aprendeste
          </h3>
          <p className="mt-1.5 text-sm text-ink-muted">
            Responde a todas as perguntas. Precisas de todas certas para concluir o módulo.
          </p>

          {milestone && (
            <div className="mt-4 rounded-xl border border-sage/25 bg-sage/8 px-4 py-3">
              <p className="text-xs font-semibold tracking-[0.12em] text-sage uppercase">Marco do módulo</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{milestone.lines.detailed}</p>
              {milestone.learningNote && <p className="mt-1.5 text-xs text-ink-faint">{milestone.learningNote}</p>}
            </div>
          )}

          <form
            className="mt-5 space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            {lesson.quiz.map((question, qIndex) => {
              const chosen = answers[qIndex];
              const correct = submitted && chosen === question.answer;
              const wrongChoice = submitted && chosen !== question.answer;
              return (
                <fieldset key={question.question} className="rounded-xl border border-line bg-surface-3/35 p-4">
                  <legend className="px-1 text-sm font-medium text-ink">
                    {qIndex + 1}. {question.question}
                  </legend>
                  <div className="mt-2 space-y-1.5">
                    {question.options.map((option, oIndex) => (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-start gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors ${
                          chosen === oIndex ? 'bg-sage/10 text-ink' : 'text-ink-muted hover:bg-surface-3/50'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`question-${qIndex}`}
                          value={oIndex}
                          checked={chosen === oIndex}
                          disabled={submitted}
                          onChange={() =>
                            setAnswers((previous) => previous.map((value, i) => (i === qIndex ? oIndex : value)))
                          }
                          className="mt-1 accent-[#b7d7a8]"
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                  {submitted && (
                    <p className={`mt-2 flex items-start gap-1.5 text-xs ${correct ? 'text-positive' : 'text-danger'}`}>
                      {correct ? (
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <X className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {correct ? 'Certa.' : wrongChoice ? 'Errada.' : 'Sem resposta.'} {question.explanation}
                      </span>
                    </p>
                  )}
                </fieldset>
              );
            })}

            {!submitted ? (
              <div className="flex flex-wrap items-center gap-2 border-t border-line pt-5">
                <button type="submit" className="btn-primary" disabled={answers.some((answer) => answer === null)}>
                  Ver resultado
                </button>
                <button type="button" className="btn-secondary" onClick={() => restartSteps()}>
                  Voltar às posições
                </button>
              </div>
            ) : quizPassed ? (
              <div className="space-y-3 border-t border-line pt-5">
                <p role="status" className="rounded-lg border border-positive/25 bg-positive-soft px-3 py-2 text-sm text-positive">
                  Resultado: {quizScore} de {lesson.quiz.length} respostas certas. Podes concluir o módulo.
                </p>
                {saveError && (
                  <p role="alert" className="rounded-lg border border-danger/30 bg-danger-soft px-3 py-2 text-xs text-danger">
                    {saveError}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" className="btn-positive" onClick={() => void finish()} disabled={saving}>
                    {saving ? 'A guardar…' : 'Concluir módulo'}
                  </button>
                  <button type="button" className="btn-secondary" onClick={() => restartSteps()}>
                    Repetir posições
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3 border-t border-line pt-5">
                <p role="alert" className="rounded-lg border border-warn/25 bg-warn-soft px-3 py-2 text-sm text-warn">
                  Resultado: {quizScore} de {lesson.quiz.length} respostas certas. Revê a teoria e tenta outra vez.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      setAnswers(lesson.quiz.map(() => null));
                      setSubmitted(false);
                    }}
                  >
                    Tentar outra vez
                  </button>
                  <button type="button" className="btn-secondary" onClick={() => restartSteps()}>
                    Repetir posições
                  </button>
                  <button type="button" className="btn-ghost" onClick={() => setStage('theory')}>
                    Rever teoria
                  </button>
                </div>
              </div>
            )}
          </form>
        </section>
      )}

      {stage === 'done' && (
        <section className="card card-pad" aria-labelledby="done-title">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/30 bg-gold-soft text-gold">
            <Check className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 id="done-title" className="mt-3 font-display text-xl font-semibold text-ink">
            Módulo {lesson.number} concluído
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
            Acertaste em todas as posições e no teste de compreensão ({quizScore} de {lesson.quiz.length}). O progresso
            fica guardado neste dispositivo.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {hasNext && (
              <button type="button" className="btn-primary" onClick={onNextLesson}>
                Próximo módulo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button type="button" className="btn-secondary" onClick={onExit}>
              Todos os módulos
            </button>
            <button type="button" className="btn-ghost" onClick={() => setStage('theory')}>
              Rever teoria
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
