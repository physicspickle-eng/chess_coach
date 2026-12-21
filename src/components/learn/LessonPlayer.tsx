import { useCallback, useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import { ArrowLeft, ArrowRight, Check, Eye, Lightbulb, RotateCcw, X } from 'lucide-react';
import { ChessBoardView } from '../chessboard/ChessBoardView';
import { PhaseBadge } from '../common/PhaseBadge';
import { legalTargetSquares } from '../../chess/rules/chessGame';
import type { Lesson } from '../../repertoire/types';

type Stage = 'theory' | 'steps' | 'quiz' | 'done';

type LessonPlayerProps = {
  lesson: Lesson;
  /** Número total de módulos do curso. */
  totalModules: number;
  completed: boolean;
  hasNext: boolean;
  onComplete: (quizScore: number, quizTotal: number) => Promise<void>;
  onExit: () => void;
  onNextLesson: () => void;
};

/** Player de um módulo: teoria, posições interativas, teste e conclusão. */
export function LessonPlayer({ lesson, totalModules, completed, hasNext, onComplete, onExit, onNextLesson }: LessonPlayerProps) {
  const sideLabel = lesson.side === 'w' ? 'brancas' : 'pretas';
  const [stage, setStage] = useState<Stage>('theory');
  const [practice, setPractice] = useState(false);

  // Posições
  const [stepIndex, setStepIndex] = useState(0);
  const step = lesson.steps[stepIndex];
  const [fen, setFen] = useState(step.fen);
  const [selected, setSelected] = useState<string | null>(null);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState(0);
  const [hintShown, setHintShown] = useState(false);

  // Teste
  const [answers, setAnswers] = useState<(number | null)[]>(() => lesson.quiz.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const legalTargets = useMemo(() => {
    if (solved || !selected) return [];
    try {
      return legalTargetSquares(new Chess(fen), selected);
    } catch {
      return [];
    }
  }, [fen, selected, solved]);

  const startStep = useCallback(
    (index: number) => {
      setStepIndex(index);
      setFen(lesson.steps[index].fen);
      setSelected(null);
      setLastMove(null);
      setSolved(false);
      setWrong(0);
      setHintShown(false);
    },
    [lesson],
  );

  const handleSquareClick = useCallback(
    (square: string) => {
      if (solved) return;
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
        try {
          const move = chess.move({ from: selected, to: square, promotion: 'q' });
          if (move.san === step.expected) {
            setFen(move.after);
            setLastMove({ from: move.from, to: move.to });
            setSelected(null);
            setSolved(true);
            setWrong(0);
          } else {
            setSelected(null);
            setWrong((count) => count + 1);
          }
        } catch {
          setSelected(null);
        }
        return;
      }
      const piece = chess.get(square as Parameters<Chess['get']>[0]);
      if (piece && piece.color === chess.turn()) {
        setSelected(square);
      } else {
        setSelected(null);
      }
    },
    [fen, legalTargets, selected, solved, step.expected],
  );

  const handleMove = useCallback(
    (from: string, to: string): boolean => {
      if (solved) return false;
      const chess = new Chess(fen);
      try {
        const move = chess.move({ from, to, promotion: 'q' });
        if (move.san === step.expected) {
          setFen(move.after);
          setLastMove({ from: move.from, to: move.to });
          setSelected(null);
          setSolved(true);
          setWrong(0);
        } else {
          setSelected(null);
          setWrong((count) => count + 1);
        }
        return true;
      } catch {
        return false;
      }
    },
    [fen, solved, step.expected],
  );

  const nextStep = () => {
    if (stepIndex + 1 < lesson.steps.length) {
      startStep(stepIndex + 1);
    } else {
      setAnswers(lesson.quiz.map(() => null));
      setSubmitted(false);
      setStage('quiz');
    }
  };

  const restartSteps = () => {
    startStep(0);
    setStage('steps');
  };

  const quizScore = useMemo(
    () => lesson.quiz.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0),
    [answers, lesson.quiz],
  );
  const quizPassed = submitted && quizScore === lesson.quiz.length;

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
          <div className="mt-4 max-w-3xl space-y-4">
            {lesson.theory.map((paragraph) => (
              <p key={paragraph} className="font-serif text-[15px] leading-relaxed text-ink-muted sm:text-base">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
            <button type="button" className="btn-primary" onClick={() => restartSteps()} disabled={lesson.steps.length === 0}>
              Começar as posições
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-xs text-ink-faint">
              Critério de conclusão: acertar em todas as posições e no teste de compreensão.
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
              </div>

              <div className="mt-3 flex items-center gap-2">
                <span className="h-3 w-3 shrink-0 rounded-full border border-ink/40 bg-ink" aria-hidden="true" />
                <p className="text-sm text-ink">
                  {practice ? `Joga a melhor jogada nesta posição com as ${sideLabel}.` : step.prompt}
                </p>
              </div>

              <div className="mx-auto mt-4 w-full max-w-[min(100%,560px)]">
                <ChessBoardView
                  fen={fen}
                  orientation={lesson.side}
                  interactive={!solved}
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
                />
              </div>

              <div className="mt-4 space-y-3">
                {solved ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
                    <p role="status" className="text-xs text-positive">
                      <Check className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
                      Posição resolvida: <span className="font-mono font-semibold">{step.expected}</span>
                    </p>
                    <div className="flex items-center gap-2">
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
                      <button type="button" className="btn-primary text-xs" onClick={nextStep}>
                        {stepIndex + 1 < lesson.steps.length ? 'Próxima posição' : 'Ir para o teste'}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="border-t border-line pt-4 text-xs text-ink-faint">
                    {wrong > 0
                      ? 'Essa jogada não é a melhor nesta posição. Revê a ideia e tenta outra vez.'
                      : 'Clica numa peça e move-a para a casa que te parece melhor. O tabuleiro valida as regras.'}
                  </p>
                )}
              </div>
            </div>
          </div>

          <aside className="space-y-4 lg:col-span-5" aria-label="Mesa do treinador">
            <section className="card card-pad" aria-labelledby="coach-desk-title">
              <p className="eyebrow">Mesa do treinador</p>
              <h3 id="coach-desk-title" className="mt-1.5 text-base font-semibold text-ink">
                {practice ? `Encontra a melhor jogada das ${sideLabel}` : 'Objetivo desta posição'}
              </h3>
              <p className="mt-2 font-serif text-[15px] leading-relaxed text-ink-muted italic">
                {practice
                  ? 'Sem indicação direta do objetivo. Usa a pista só se precisares e repete a posição se falhares.'
                  : step.prompt}
              </p>

              <div className="mt-5 border-t border-line pt-4">
                <p className="text-[10px] font-semibold tracking-[0.16em] text-ink-faint uppercase">Pista progressiva</p>
                {hintShown ? (
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.hint}</p>
                ) : (
                  <button
                    type="button"
                    className="btn-secondary mt-2 text-xs"
                    onClick={() => setHintShown(true)}
                    disabled={solved}
                  >
                    <Lightbulb className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    Ver pista
                  </button>
                )}
              </div>

              {solved && (
                <div className="mt-5 border-l-2 border-l-sage pl-4">
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-sage uppercase">Ideia estratégica</p>
                  <p className="mt-1.5 font-serif text-[15px] leading-relaxed text-ink">{step.feedback}</p>
                </div>
              )}

              {!solved && wrong > 0 && (
                <p role="alert" className="mt-5 rounded-xl border border-warn/25 bg-warn-soft px-3 py-2.5 text-xs leading-relaxed text-warn">
                  Essa jogada não é a melhor nesta posição. Não é um erro definitivo: pensa no objetivo e tenta outra vez.
                </p>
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
