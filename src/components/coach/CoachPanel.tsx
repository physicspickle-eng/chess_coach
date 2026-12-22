import { GraduationCap, ShieldAlert, Sparkles } from 'lucide-react';
import { Toggle } from '../common/Toggle';
import type { CoachState } from '../../hooks/useCoach';
import { COURSES, type CourseId } from '../../repertoire/courses';
import { CoachBubble, TeachingMessageView } from './TeachingMessageView';

type CoachPanelProps = {
  coach: CoachState;
  courseId: CourseId;
  onChangeCourse: (courseId: CourseId) => void;
  showArrows: boolean;
  onToggleArrows: (value: boolean) => void;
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
  onReturnToRepertoire,
  onExploreAlternative,
  deviationActionsVisible,
  recommended,
}: CoachPanelProps) {
  const {
    moveNumber,
    san,
    lastMoveSan,
    message,
    notice,
    loading,
    error,
    exploring,
    opponentLeftLine,
    openingComplete,
    openingLineName,
  } = coach;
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

      {openingComplete ? (
        <p className="mt-3 rounded-xl border border-positive/25 bg-positive-soft px-3 py-2 text-xs leading-relaxed text-positive">
          Abertura concluída. A linha teórica terminou; o treinador continua a analisar as tuas jogadas como
          meio-jogo.
        </p>
      ) : openingLineName ? (
        <p className="mt-2 text-[11px] text-ink-faint">Linha em estudo: {openingLineName}</p>
      ) : null}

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
            {notice && <TeachingMessageView message={notice} compact />}
            {loading && (
              <p className="pl-10 text-[11px] text-ink-faint" role="status">
                A verificar a resposta do adversário…
              </p>
            )}
          </>
        ) : notice ? (
          <TeachingMessageView message={notice} compact />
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
          Como o treinador explica as jogadas?
        </summary>
        <ul className="mt-2 space-y-1 leading-relaxed">
          <li>O que a jogada fez: desenvolve uma peça, faz o roque, ocupa o centro ou captura material.</li>
          <li>Erro e porquê: se a jogada é imprecisa, erro ou erro grave, o treinador mostra a linha do Stockfish que ganha material, a peça que fica sem defesa e o tempo que se perde.</li>
          <li>Desenvolvimento: peças menores que ainda estão em casa e se o rei está no centro ou em roque.</li>
          <li>Melhor jogada: o que a jogada do Stockfish faz na posição, não só o resultado em números.</li>
          <li>Linha estudada: a jogada principal do curso.</li>
          <li>Alternativa do repertório: jogada conhecida do curso, fora da linha principal do módulo.</li>
          <li>Fora do repertório: jogada que sai da linha estudada; o Stockfish classifica-a na mesma como boa, imprecisa ou erro e explica porquê.</li>
          <li>Sugestão do Stockfish: melhor jogada do motor quando não é a tua jogada nem a do repertório.</li>
        </ul>
        <p className="mt-2 leading-relaxed">
          O treinador explica cada jogada com factos do tabuleiro e a avaliação real do Stockfish, que corre neste
          dispositivo. Se o Stockfish não estiver disponível, o treinador diz que não classifica a jogada.
        </p>
      </details>
    </section>
  );
}
