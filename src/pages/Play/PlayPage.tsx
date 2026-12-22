import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { ChessBoardView } from '../../components/chessboard/ChessBoardView';
import { PromotionDialog } from '../../components/chessboard/PromotionDialog';
import { GameStatusBanner } from '../../components/chessboard/GameStatusBanner';
import { BoardControls } from '../../components/chessboard/BoardControls';
import { MoveHistory } from '../../components/chessboard/MoveHistory';
import { ImportExportPanel } from '../../components/chessboard/ImportExportPanel';
import { GameSetupPanel, type GameSetup } from '../../components/engine/GameSetupPanel';
import { EngineEvalPanel } from '../../components/engine/EngineEvalPanel';
import { CoachPanel } from '../../components/coach/CoachPanel';
import { OpeningLinesPanel } from '../../components/coach/OpeningLinesPanel';
import { useLocalGame } from '../../hooks/useLocalGame';
import { useSettings } from '../../hooks/useSettings';
import { useEngine } from '../../hooks/useEngine';
import { useCoach } from '../../hooks/useCoach';
import { useCoachMemory } from '../../hooks/useCoachMemory';
import { recordDeviation, recordMoveJudgement } from '../../storage/coachMemoryRepository';
import type { TeachingArrow } from '../../coach/teaching';
import { findCourse, type CourseId } from '../../repertoire/courses';
import { positionKey } from '../../repertoire/tree';
import { buildChessAt } from '../../chess/rules/chessGame';
import type { Arrow } from 'react-chessboard';
import { engineLevelFromPlayerLevel, presetFor, type EngineLevel } from '../../engine/difficulty';
import type { PlayerColor } from '../../types/chess';
import { fenError } from '../../chess/rules/chessGame';
import { isEngineTurn, playerNames } from '../../chess/rules/localGame';
import { importPgn, pgnFromState } from '../../chess/pgn/pgn';
import { ANALYSIS_COLORS } from '../../components/chessboard/boardTheme';

export function PlayPage() {
  const { settings, updateSettings } = useSettings();
  const game = useLocalGame();
  const engine = useEngine();

  const [orientation, setOrientation] = useState<PlayerColor>(() => settings.preferredColor);
  const [level, setLevel] = useState<EngineLevel>(() => engineLevelFromPlayerLevel(settings.level));
  const [thinking, setThinking] = useState(false);
  const [showArrows, setShowArrows] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [exploredAt, setExploredAt] = useState<number | null>(null);
  const [returnHint, setReturnHint] = useState<{
    positionKey: string;
    san: string;
    from: string;
    to: string;
    reason: string;
  } | null>(null);
  const courseId: CourseId = settings.activeCourseId;
  const { memory: coachMemory, update: updateCoachMemory } = useCoachMemory({ reactive: false });
  const recordedRef = useRef<string | null>(null);

  // Aplica a orientação preferida quando as preferências terminam de carregar.
  useEffect(() => {
    setOrientation(settings.preferredColor);
  }, [settings.preferredColor]);

  // No modo contra o computador, o tabuleiro fica orientado para o jogador.
  useEffect(() => {
    if (game.state.mode === 'engine') setOrientation(game.state.playerColor);
  }, [game.state.mode, game.state.playerColor]);

  const {
    state,
    loaded,
    fen,
    finalFen,
    finalStatus,
    viewStatus,
    isReviewing,
    legalTargets,
    lastMove,
    checkSquare,
    savedInHistory,
    newGame,
    selectSquare,
    move,
    choosePromotion,
    cancelPromotion,
    undo,
    navigate,
    importPgnGame,
    save,
  } = game;

  const userSide = state.mode === 'engine' ? state.playerColor : findCourse(courseId).lessons[0]?.side ?? 'w';

  const coach = useCoach({
    startFen: state.startFen,
    moves: state.moves,
    viewIndex: state.viewIndex,
    courseId,
    userSide,
    memory: coachMemory,
  });

  const activeReturnHint = returnHint && positionKey(fen) === returnHint.positionKey ? returnHint : null;

  // Guarda na memória local apenas evidência real: desvios e jogadas mal avaliadas.
  useEffect(() => {
    const message = coach.message;
    if (!message || !coach.isUserMove || coach.moveNumber === null) return;
    const quality = message.quality;
    const hasDeviation = Boolean(message.deviation?.detected && message.deviation.expectedSan);
    const badMove = quality === 'mistake' || quality === 'blunder' || quality === 'inaccuracy';
    if (!hasDeviation && !badMove) return;
    const recordKey = `${message.courseId}:${coach.moveNumber}:${message.san}`;
    if (recordedRef.current === recordKey) return;
    recordedRef.current = recordKey;
    const nodeKey = `${message.courseId}:${coach.moveNumber}:${message.from}`;
    void updateCoachMemory((memory) => {
        let next = memory;
        if (hasDeviation && message.deviation?.expectedSan) {
          next = recordDeviation(next, { key: nodeKey, expectedSan: message.deviation.expectedSan });
        }
        if (badMove && quality) {
          next = recordMoveJudgement(next, { key: `${nodeKey}:${message.san}`, quality });
        }
        return next;
      })
      .catch(() => {
        // Sem armazenamento disponível neste ambiente.
      });
  }, [coach.message, coach.isUserMove, coach.moveNumber, updateCoachMemory]);

  const arrows = useMemo<Arrow[]>(() => {
    if (!showArrows) return [];
    const list: Arrow[] = [];
    if (activeReturnHint) {
      list.push({ startSquare: activeReturnHint.from, endSquare: activeReturnHint.to, color: ANALYSIS_COLORS.playedBest });
    }
    // As setas da mensagem só fazem sentido na posição que essa mensagem analisa.
    if (!coach.message || coach.moveNumber !== state.viewIndex) return list;
    const colorFor = (kind: TeachingArrow['kind']) => {
      if (kind === 'better') return ANALYSIS_COLORS.betterMove;
      if (kind === 'repertoire') return ANALYSIS_COLORS.playedBest;
      if (kind === 'threat') return ANALYSIS_COLORS.playedError;
      if (kind === 'played') {
        const quality = coach.message?.quality;
        if (quality === 'excellent' || quality === 'good' || quality === 'interesting') return ANALYSIS_COLORS.playedOk;
        if (quality === 'inaccuracy') return ANALYSIS_COLORS.playedInaccuracy;
        if (quality === 'mistake' || quality === 'blunder') return ANALYSIS_COLORS.playedError;
        return ANALYSIS_COLORS.playedBest;
      }
      return ANALYSIS_COLORS.playedOk;
    };
    for (const arrow of coach.message.arrows) {
      if (list.some((item) => item.startSquare === arrow.from && item.endSquare === arrow.to)) continue;
      list.push({
        startSquare: arrow.from,
        endSquare: arrow.to,
        color: colorFor(arrow.kind),
      });
    }
    return list;
  }, [activeReturnHint, coach.message, coach.moveNumber, showArrows, state.viewIndex]);

  const names = useMemo(() => playerNames(state), [state]);
  const pgn = useMemo(
    () => pgnFromState(state.startFen, state.moves, names.whiteName, names.blackName),
    [state.startFen, state.moves, names],
  );

  const engineTurn =
    state.mode === 'engine' && !finalStatus.over && !isReviewing && state.pendingPromotion === null && isEngineTurn(state, finalStatus.turn);

  // O Stockfish joga automaticamente quando é a vez dele.
  useEffect(() => {
    if (!loaded || !engineTurn) {
      setThinking(false);
      return;
    }
    let cancelled = false;
    const preset = presetFor(level);
    setThinking(true);
    void engine.analyze(finalFen, { depth: preset.depth, skill: preset.skill }).then((analysis) => {
      if (cancelled) return;
      setThinking(false);
      if (analysis?.bestMove) {
        move(analysis.bestMove.from, analysis.bestMove.to, analysis.bestMove.promotion);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [loaded, engineTurn, finalFen, level, engine, move]);

  const handleFlip = useCallback(() => {
    setOrientation((current) => (current === 'w' ? 'b' : 'w'));
  }, []);

  const handleBoardMove = useCallback(
    (from: string, to: string): boolean => {
      setReturnHint(null);
      return move(from, to);
    },
    [move],
  );

  const handleReturnToRepertoire = useCallback(() => {
    setExploredAt(null);
    const deviation = coach.message?.deviation;
    const expected = deviation?.expectedMove;
    if (expected && coach.moveNumber !== null) {
      try {
        const positionBefore = buildChessAt(state.startFen, state.moves, coach.moveNumber - 1);
        setReturnHint({
          positionKey: positionKey(positionBefore.fen()),
          san: expected.san,
          from: expected.from,
          to: expected.to,
          reason: deviation?.expectedNote ?? deviation?.preferred ?? '',
        });
      } catch {
        setReturnHint(null);
      }
    }
    if (isReviewing) {
      navigate(Math.max(0, state.viewIndex - 1));
    } else {
      undo(userSide);
    }
  }, [coach.message, coach.moveNumber, isReviewing, navigate, state.startFen, state.moves, state.viewIndex, undo, userSide]);

  const handleExploreAlternative = useCallback(() => {
    setReturnHint(null);
    setExploredAt(coach.moveNumber);
  }, [coach.moveNumber]);

  const handleSave = useCallback(async () => {
    setSaving(true);
    setSaveError(null);
    try {
      await save();
    } catch {
      setSaveError('Não foi possível guardar a partida neste dispositivo.');
    } finally {
      setSaving(false);
    }
  }, [save]);

  const handleNewGame = useCallback(() => {
    setSaveError(null);
    setReturnHint(null);
    setExploredAt(null);
    newGame();
  }, [newGame]);

  const handleApplySetup = useCallback(
    (setup: GameSetup) => {
      setSaveError(null);
      setLevel(setup.level);
      setReturnHint(null);
      setExploredAt(null);
      newGame({ mode: setup.mode, playerColor: setup.playerColor });
    },
    [newGame],
  );

  const handleUndo = useCallback(() => {
    undo(state.mode === 'engine' ? state.playerColor : undefined);
  }, [state.mode, state.playerColor, undo]);

  const handleImportFen = useCallback(
    (value: string): string | null => {
      const error = fenError(value);
      if (error) return error;
      setSaveError(null);
      setReturnHint(null);
      setExploredAt(null);
      newGame({ fen: value });
      return null;
    },
    [newGame],
  );

  const handleImportPgn = useCallback(
    (value: string): string | null => {
      const result = importPgn(value);
      if (!result.ok) return `Não foi possível ler o PGN: ${result.error}`;
      setSaveError(null);
      importPgnGame(result.startFen, result.moves);
      return null;
    },
    [importPgnGame],
  );

  const boardInteractive =
    loaded && !isReviewing && !finalStatus.over && state.pendingPromotion === null && !engineTurn && !thinking;
  const canUndo = state.moves.length > 0 && !isReviewing && !thinking;
  const hasMoves = state.moves.length > 0;
  const engineActive = state.mode === 'engine';

  const subtitle = engineActive
    ? 'Modo contra o computador: jogas contra o Stockfish, que corre no teu dispositivo. As regras são validadas em cada movimento e a partida é guardada neste dispositivo.'
    : 'Modo local: joga os dois lados no mesmo tabuleiro, ou escolhe “Contra o computador” para jogar contra o Stockfish. As regras são validadas em cada movimento e a partida é guardada neste dispositivo.';

  return (
    <div>
      <PageHeader
        eyebrow="Jogar"
        title="Tabuleiro"
        subtitle={subtitle}
        actions={
          <span className="chip border-positive/25 bg-positive-soft text-positive">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            100% local
          </span>
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <section className="lg:col-span-8" aria-label="Tabuleiro e controlos">
          <div className="card card-pad lg:p-6">
            <div className="space-y-4">
              <GameStatusBanner
                status={isReviewing ? viewStatus : finalStatus}
                isReviewing={isReviewing}
                viewIndex={state.viewIndex}
                totalMoves={state.moves.length}
                onReturnToCurrent={() => navigate(state.moves.length)}
              />

              {engineActive && !finalStatus.over && !isReviewing && (
                <p className="text-xs text-ink-muted" role="status">
                  {names.blackName === 'Stockfish' ? 'Stockfish: pretas' : 'Stockfish: brancas'} · tu jogas com as{' '}
                  {state.playerColor === 'w' ? 'brancas' : 'pretas'}
                  {thinking ? ' · o computador está a pensar…' : ''}
                </p>
              )}

              <div className="relative mx-auto w-full max-w-[min(100%,680px)]">
                <ChessBoardView
                  fen={fen}
                  orientation={orientation}
                  interactive={boardInteractive}
                  selectedSquare={state.selectedSquare}
                  legalTargets={legalTargets}
                  lastMove={lastMove}
                  checkSquare={checkSquare}
                  showLegalMoves={settings.showLegalMoves}
                  highlightLastMove={settings.highlightLastMove}
                  showCoordinates={settings.showCoordinates}
                  showAnimations={settings.showAnimations}
                  onSquareClick={selectSquare}
                  onMove={handleBoardMove}
                  arrows={arrows}
                />

                {state.pendingPromotion && (
                  <PromotionDialog
                    color={state.pendingPromotion.color}
                    onSelect={choosePromotion}
                    onCancel={cancelPromotion}
                  />
                )}
              </div>

              <BoardControls
                viewIndex={state.viewIndex}
                totalMoves={state.moves.length}
                onNavigate={navigate}
                canUndo={canUndo}
                onUndo={handleUndo}
                onFlip={handleFlip}
                onSave={() => void handleSave()}
                saving={saving}
                savedInHistory={savedInHistory}
                canSave={loaded && hasMoves}
                onNewGame={handleNewGame}
                hasMoves={hasMoves}
              />

              {saveError && (
                <p role="alert" className="rounded-lg border border-danger/30 bg-danger-soft px-3 py-2 text-xs text-danger">
                  {saveError}
                </p>
              )}
            </div>
          </div>

          <p className="mt-3 text-xs text-ink-faint">
            O adversário e o treinador usam o Stockfish WASM, que corre em Web Workers neste dispositivo, sem enviar
            dados para servidores. O treinador explica cada jogada com a avaliação real do motor.
          </p>
        </section>

        <aside className="space-y-4 lg:col-span-4" aria-label="Treinador, modo de jogo, avaliação, histórico e importação">
          <CoachPanel
            coach={coach}
            courseId={courseId}
            onChangeCourse={(next) => updateSettings({ activeCourseId: next })}
            showArrows={showArrows}
            onToggleArrows={setShowArrows}
            onReturnToRepertoire={handleReturnToRepertoire}
            onExploreAlternative={handleExploreAlternative}
            deviationActionsVisible={exploredAt !== coach.moveNumber}
            recommended={activeReturnHint ? { san: activeReturnHint.san, reason: activeReturnHint.reason } : null}
          />

          <OpeningLinesPanel courseId={courseId} moves={state.moves} openingComplete={coach.openingComplete} />

          <GameSetupPanel
            mode={state.mode}
            playerColor={state.playerColor}
            level={level}
            engineStatus={engine.status}
            engineError={engine.error}
            thinking={thinking}
            hasMoves={hasMoves}
            onApply={handleApplySetup}
          />

          <EngineEvalPanel fen={finalFen} />

          <MoveHistory
            moves={state.moves}
            viewIndex={state.viewIndex}
            finished={finalStatus.over}
            result={finalStatus.result}
            onNavigate={navigate}
          />

          <ImportExportPanel
            fen={fen}
            pgn={pgn}
            hasMoves={hasMoves}
            onImportFen={handleImportFen}
            onImportPgn={handleImportPgn}
          />
        </aside>
      </div>
    </div>
  );
}
