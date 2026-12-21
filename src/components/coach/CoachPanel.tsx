import { GraduationCap, Sparkles } from 'lucide-react';
import { PhaseBadge } from '../common/PhaseBadge';
import { Toggle } from '../common/Toggle';
import type { CoachState } from '../../hooks/useCoach';
import { QUALITY_THRESHOLDS } from '../../coach/coach';
import type { ExplanationLevel } from '../../coach/teaching';
import { COURSES, type CourseId } from '../../repertoire/courses';
import { TeachingMessageView } from './TeachingMessageView';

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

/** Treinador pessoal: explica as jogadas do utilizador e segue o repertório em estudo. */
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
  const { moveNumber, san, message, loading, error, exploring } = coach;
  const course = COURSES.find((item) => item.id === courseId) ?? COURSES[0];

  return (
    <section className="card card-pad" aria-labelledby="coach-title">
      <div className="flex items-center justify-between gap-2">
        <h2 id="coach-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Sparkles className="h-4 w-4 text-sage" aria-hidden="true" />
          Treinador
        </h2>
        {message?.qualityLabel && message.isUserMove && (
          <PhaseBadge
            phase={message.qualityLabel}
            tone={message.quality === 'mistake' || message.quality === 'blunder' ? 'warn' : 'positive'}
          >
            {message.qualityLabel}
          </PhaseBadge>
        )}
      </div>

      <label className="mt-3 flex items-center justify-between gap-2 text-xs text-ink-muted">
        <span>Repertório em estudo</span>
        <select
          aria-label="Repertório em estudo"
          value={courseId}
          onChange={(event) => onChangeCourse(event.target.value as CourseId)}
          className="rounded-lg border border-line bg-surface-2 px-2 py-1 text-xs text-ink"
        >
          {COURSES.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title} ({item.sideLabel})
            </option>
          ))}
        </select>
      </label>

      {recommended ? (
        <div className="mt-3 rounded-xl border border-sage/25 bg-sage/10 px-3 py-2.5 text-xs leading-relaxed">
          <p className="font-medium text-sage">Voltámos à linha estudada.</p>
          <p className="mt-1 text-ink-muted">
            Jogada recomendada do repertório:{' '}
            <span className="font-mono font-semibold text-ink">{recommended.san}</span>. {recommended.reason}
          </p>
          <p className="mt-1 text-ink-faint">Joga esta jogada no tabuleiro. O treinador explica-a quando a fizeres.</p>
        </div>
      ) : !moveNumber ? (
        <p className="mt-3 text-xs leading-relaxed text-ink-muted">
          Estás a estudar o {course.title}. Faz uma jogada e o treinador explica a tua decisão, confirma se seguiste a
          linha estudada e indica o próximo objetivo.
        </p>
      ) : loading ? (
        <div className="mt-4 space-y-2" role="status">
          <div className="skeleton h-3.5 w-2/3" />
          <div className="skeleton h-3 w-full" />
          <div className="skeleton h-3 w-5/6" />
          <p className="pt-1 text-xs text-ink-faint">
            A analisar a jogada {moveNumber}
            {san ? ` (${san})` : ''} com o Stockfish…
          </p>
        </div>
      ) : error ? (
        <p role="alert" className="mt-3 rounded-lg border border-danger/30 bg-danger-soft px-3 py-2 text-xs text-danger">
          {error}
        </p>
      ) : message ? (
        <TeachingMessageView
          message={message}
          level={level}
          onLevelChange={onLevelChange}
          showDeviationActions={deviationActionsVisible}
          onReturn={onReturnToRepertoire}
          onExplore={onExploreAlternative}
        />
      ) : exploring ? (
        <p className="mt-3 rounded-lg border border-info/25 bg-info-soft px-3 py-2 text-xs leading-relaxed text-info">
          Fora da linha estudada: continuas a explorar fora do repertório {course.title}. O treinador continua a analisar
          as tuas jogadas.
        </p>
      ) : (
        <p className="mt-3 text-xs leading-relaxed text-ink-muted">
          Jogada do adversário sem ameaça imediata e sem mudança da linha estudada. Continua o plano do {course.title}.
        </p>
      )}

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
          dos cursos. São informações diferentes: uma jogada da linha estudada pode não ser a melhor do motor. Sem motor,
          o treinador dá orientação estratégica e indica que não foi verificada.
        </p>
      </details>
    </section>
  );
}
