import { GraduationCap, ShieldAlert, Sparkles } from 'lucide-react';
import { Toggle } from '../common/Toggle';
import type { CoachState } from '../../hooks/useCoach';
import { QUALITY_THRESHOLDS } from '../../coach/coach';
import type { ExplanationLevel } from '../../coach/teaching';
import { COURSES, type CourseId } from '../../repertoire/courses';
import { CoachBubble, TeachingMessageView } from './TeachingMessageView';

type CoachPanelProps = {
  coach: CoachState;
  courseId: CourseId;
  onChangeCourse: (courseId: CourseId) => void;
  showArrows: boolean;
  onToggleArrows: (value: boolean) => void;
  level: ExplanationLevel;
  onLevelChange: (level: ExplanationLevel) => void;
  onReturnToRepertoire: () => void;
  onExploreAlternative: () => void;
  deviationActionsVisible: boolean;
  /** Jogada do repertório depois de voltar à linha estudada. */
  recommended?: { san: string; reason: string } | null;
};

/** Treinador pessoal em balões: explica as jogadas do utilizador e segue o repertório em estudo. */
export function CoachPanel({
  coach,
  courseId,
  onChangeCourse,
  showArrows,
  onToggleArrows,
  level,
  onLevelChange,
  onReturnToRepertoire,
  onExploreAlternative,
  deviationActionsVisible,
  recommended,
}: CoachPanelProps) {
  const { moveNumber, san, lastMoveSan, message, notice, loading, error, exploring, opponentLeftLine } = coach;
  const course = COURSES.find((item) => item.id === courseId) ?? COURSES[0];

  return (
    <section className="card card-pad" aria-labelledby="coach-title">
      <div className="flex items-center justify-between gap-2">
        <h2 id="coach-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Sparkles className="h-4 w-4 text-sage" aria-hidden="true" />
          Treinador
        </h2>
        <label className="flex items-center gap-1.5 text-[11px] text-ink-faint">
          <span className="sr-only">Repertório em estudo</span>
          <select
            aria-label="Repertório em estudo"
            value={courseId}
            onChange={(event) => onChangeCourse(event.target.value as CourseId)}
            className="max-w-[11rem] rounded-lg border border-line bg-surface-2 px-2 py-1 text-[11px] text-ink-muted"
          >
            {COURSES.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title} ({item.sideLabel})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 space-y-3">
        {recommended ? (
          <CoachBubble tone="sage">
            <p className="font-medium text-sage">Voltámos à linha estudada.</p>
            <p className="mt-1 text-ink-muted">
              Jogada recomendada do repertório:{' '}
              <span className="rounded-md border border-sage/25 bg-sage/15 px-1.5 py-0.5 font-mono font-semibold text-ink">
                {recommended.san}
              </span>
              . {recommended.reason}
            </p>
            <p className="mt-1 text-ink-faint">Joga esta jogada no tabuleiro. O treinador explica-a quando a fizeres.</p>
          </CoachBubble>
        ) : !moveNumber ? (
          <CoachBubble tone="quiet">
            <p className="text-ink-muted">
              Estás a estudar o {course.title}. Faz uma jogada e o treinador explica a tua decisão, confirma se
              seguiste a linha estudada e indica o próximo objetivo.
            </p>
          </CoachBubble>
        ) : loading && !message && !notice ? (
          <CoachBubble tone="quiet">
            <div className="space-y-2" role="status">
              <div className="skeleton h-3.5 w-2/3" />
              <div className="skeleton h-3 w-full" />
              <div className="skeleton h-3 w-5/6" />
              <p className="pt-1 text-ink-faint">
                A analisar a jogada {moveNumber}
                {san ? ` (${san})` : ''} com o Stockfish…
              </p>
            </div>
          </CoachBubble>
        ) : error ? (
          <CoachBubble tone="warn">
            <p role="alert" className="text-danger">
              {error}
            </p>
          </CoachBubble>
        ) : message ? (
          <>
            <TeachingMessageView
              message={message}
              level={level}
              onLevelChange={onLevelChange}
              showDeviationActions={deviationActionsVisible}
              onReturn={onReturnToRepertoire}
              onExplore={onExploreAlternative}
            />
            {exploring && !message.exploring && (
              <CoachBubble tone="info">
                <p className="flex items-start gap-1.5 text-info">
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {opponentLeftLine && lastMoveSan
                      ? `O adversário jogou ${lastMoveSan}, fora da linha estudada do ${course.title}. O treinador continua a analisar as tuas jogadas.`
                      : `Estás fora da linha estudada do ${course.title}. O treinador continua a analisar as tuas jogadas.`}
                  </span>
                </p>
              </CoachBubble>
            )}
            {notice && <TeachingMessageView message={notice} level="quick" compact />}
            {loading && (
              <p className="pl-10 text-[11px] text-ink-faint" role="status">
                A verificar a resposta do adversário…
              </p>
            )}
          </>
        ) : notice ? (
          <TeachingMessageView message={notice} level="quick" compact />
        ) : exploring ? (
          <CoachBubble tone="info">
            <p className="text-info">
              Fora da linha estudada: continuas a explorar fora do repertório {course.title}. O treinador continua a
              analisar as tuas jogadas.
            </p>
          </CoachBubble>
        ) : (
          <CoachBubble tone="quiet">
            <p className="text-ink-muted">
              O adversário jogou{lastMoveSan ? ` ${lastMoveSan}` : ''}, sem ameaça imediata e sem mudança da linha
              estudada. Continua o plano do {course.title}.
            </p>
          </CoachBubble>
        )}
      </div>

      <div className="mt-4 border-t border-line">
        <Toggle
          label="Setas de treino"
          description="Seta para a tua jogada, verde para a jogada do repertório e azul para a melhor jogada do Stockfish."
          checked={showArrows}
          onChange={onToggleArrows}
        />
      </div>

      <details className="border-t border-line pt-3 text-xs text-ink-muted">
        <summary className="flex cursor-pointer items-center gap-1.5 font-medium transition-colors hover:text-ink">
          <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
          Como classificamos as jogadas?
        </summary>
        <ul className="mt-2 space-y-1 leading-relaxed">
          <li>Excelente: coincide com a melhor jogada do Stockfish.</li>
          <li>Boa jogada: perde até {QUALITY_THRESHOLDS.good / 100} pontos de peão.</li>
          <li>Alternativa interessante: fora da linha principal, mas jogável segundo o motor.</li>
          <li>Imprecisão: perde até {QUALITY_THRESHOLDS.inaccuracy / 100} pontos de peão.</li>
          <li>Erro: perde até {QUALITY_THRESHOLDS.mistake / 100} pontos de peão.</li>
          <li>Erro grave: perde mais de {QUALITY_THRESHOLDS.mistake / 100} pontos de peão.</li>
        </ul>
        <p className="mt-2 leading-relaxed">
          A classificação de qualidade vem do Stockfish WASM neste dispositivo. A linha do repertório e os planos vêm
          dos cursos. São informações diferentes: uma jogada da linha estudada pode não ser a melhor do motor. Sem
          motor, o treinador dá orientação estratégica e indica que não foi verificada.
        </p>
      </details>
    </section>
  );
}
