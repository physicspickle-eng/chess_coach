import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, BookOpen, Puzzle, TrendingUp } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { PhaseBadge } from '../../components/common/PhaseBadge';
import { useStoredGames } from '../../hooks/useStoredGames';
import { useGameReviews } from '../../hooks/useGameReviews';
import { useTacticsProgress } from '../../hooks/useTacticsProgress';
import { useLessonProgress } from '../../hooks/useLessonProgress';
import { computeTacticsStats } from '../../storage/tacticsRepository';
import { TACTIC_EXERCISES } from '../../tactics/exercises';
import { COURSES, courseProgress } from '../../repertoire/courses';
import { QUALITY_LABELS, type MoveQuality } from '../../coach/coach';
import { formatDateTime, pluralize } from '../../utils/format';

const QUALITY_TONE: Record<MoveQuality, 'positive' | 'info' | 'warn' | 'neutral'> = {
  best: 'positive',
  good: 'info',
  inaccuracy: 'warn',
  mistake: 'warn',
  blunder: 'warn',
};

export function ProgressPage() {
  const { games, stats, loading } = useStoredGames();
  const { summary: reviewSummary, loaded: reviewsLoaded } = useGameReviews();
  const { progress: tacticsProgress, loaded: tacticsLoaded } = useTacticsProgress();
  const { progress: lessonProgress, loaded: lessonsLoaded } = useLessonProgress();

  const tacticsStats = useMemo(
    () =>
      computeTacticsStats(
        tacticsProgress,
        TACTIC_EXERCISES.map((exercise) => exercise.id),
      ),
    [tacticsProgress],
  );
  const hardExercises = TACTIC_EXERCISES.filter((exercise) => tacticsStats.hardIds.includes(exercise.id));
  const totalModules = COURSES.reduce((sum, course) => sum + course.lessons.length, 0);
  const completedModules = COURSES.reduce((sum, course) => sum + courseProgress(course, lessonProgress), 0);

  const improvements: string[] = [];
  if (games.length > 0 && reviewSummary.analyzedGames === 0) {
    improvements.push('Analisa uma partida guardada para calculares a tua precisão real.');
  }
  if (reviewsLoaded && reviewSummary.counts.blunder + reviewSummary.counts.mistake > 0) {
    improvements.push('Revê os erros e erros graves nas partidas analisadas.');
  }
  if (tacticsLoaded && tacticsStats.dueNow > 0) {
    improvements.push(
      `Tens ${tacticsStats.dueNow} ${pluralize(tacticsStats.dueNow, 'exercício tático para rever', 'exercícios táticos para rever')}.`,
    );
  }
  if (lessonsLoaded && completedModules < totalModules && improvements.length < 2) {
    improvements.push('Continua os cursos de aberturas em Aprender.');
  }

  return (
    <div>
      <PageHeader
        eyebrow="Progresso"
        title="O teu progresso"
        subtitle="Indicadores reais calculados a partir das lições, das partidas, das análises do Stockfish e dos exercícios táticos neste dispositivo."
      />

      {/* Resumo das partidas */}
      <section className="mb-6" aria-labelledby="summary-title">
        <h2 id="summary-title" className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-ink-faint uppercase">
          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
          Partidas
        </h2>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: 'Guardadas', value: stats.total },
            { label: 'Terminadas', value: stats.finished },
            { label: 'Em curso', value: stats.unfinished },
            { label: 'Vitórias das brancas', value: stats.whiteWins },
            { label: 'Vitórias das pretas', value: stats.blackWins },
            { label: 'Empates', value: stats.draws },
          ].map((item) => (
            <div key={item.label} className="card p-4">
              <dt className="text-[11px] font-medium tracking-[0.06em] text-ink-muted uppercase">{item.label}</dt>
              <dd className="metric-value mt-1.5">{loading ? '…' : item.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-ink-faint">
          Total de jogadas registadas: {loading ? '…' : stats.totalMoves}
          {stats.lastPlayedAt !== null && ` · Última atividade: ${formatDateTime(stats.lastPlayedAt)}`}
        </p>
      </section>

      <div className="mb-6 grid gap-5 lg:grid-cols-2">
        {/* Aprendizagem */}
        <section className="card card-pad" aria-labelledby="learning-title">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="learning-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
              <BookOpen className="h-4 w-4 text-sage" aria-hidden="true" />
              Progresso de aprendizagem
            </h2>
            <Link to="/aprender" className="text-xs font-medium text-sage transition-colors hover:text-ink">
              Continuar a aprender
            </Link>
          </div>

          <p className="metric-value mt-3">
            {lessonsLoaded ? `${completedModules} de ${totalModules}` : '…'}
            <span className="ml-2 font-sans text-xs font-normal text-ink-muted">módulos concluídos</span>
          </p>

          <ul className="mt-4 space-y-4">
            {COURSES.map((course) => {
              const done = courseProgress(course, lessonProgress);
              const total = course.lessons.length;
              const percent = Math.round((done / Math.max(1, total)) * 100);
              return (
                <li key={course.id}>
                  <div className="flex items-center justify-between text-xs text-ink-muted">
                    <span className="font-medium text-ink">{course.title}</span>
                    <span className="font-mono">
                      {lessonsLoaded ? `${done} de ${total}` : '…'}
                    </span>
                  </div>
                  <div
                    className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-3"
                    role="progressbar"
                    aria-label={`Progresso de ${course.title}`}
                    aria-valuemin={0}
                    aria-valuemax={total}
                    aria-valuenow={done}
                  >
                    <div
                      className={`h-full rounded-full transition-[width] duration-500 ${percent >= 100 ? 'bg-gold' : 'bg-sage'}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Análise das partidas */}
        <section className="card card-pad" aria-labelledby="review-title">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="review-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
              <BarChart3 className="h-4 w-4 text-info" aria-hidden="true" />
              Precisão das partidas
            </h2>
            <Link to="/analise" className="text-xs font-medium text-sage transition-colors hover:text-ink">
              Analisar uma partida
            </Link>
          </div>

          <dl className="mt-3 grid grid-cols-3 gap-3">
            <div>
              <dt className="text-[11px] tracking-[0.06em] text-ink-muted uppercase">Precisão média</dt>
              <dd className="metric-value mt-1">
                {!reviewsLoaded
                  ? '…'
                  : reviewSummary.averageAccuracy !== null
                    ? `${reviewSummary.averageAccuracy.toFixed(1)}%`
                    : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.06em] text-ink-muted uppercase">Analisadas</dt>
              <dd className="metric-value mt-1">{reviewsLoaded ? reviewSummary.analyzedGames : '…'}</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.06em] text-ink-muted uppercase">Movimentos</dt>
              <dd className="metric-value mt-1">{reviewsLoaded ? reviewSummary.totalMoves : '…'}</dd>
            </div>
          </dl>

          <p className="mt-4 text-[11px] font-semibold tracking-[0.14em] text-ink-faint uppercase">Classificação dos movimentos</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {(Object.keys(QUALITY_LABELS) as MoveQuality[]).map((quality) => (
              <PhaseBadge key={quality} phase={QUALITY_LABELS[quality]} tone={QUALITY_TONE[quality]}>
                {QUALITY_LABELS[quality]}: {reviewsLoaded ? reviewSummary.counts[quality] : '…'}
              </PhaseBadge>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-ink-faint">
            A precisão média só usa partidas analisadas na página Analisar. A classificação vem da perda de avaliação real
            do Stockfish em cada movimento.
          </p>
        </section>
      </div>

      {/* Táticas e erros recorrentes */}
      <div className="mb-6 grid gap-5 lg:grid-cols-2">
        <section className="card card-pad" aria-labelledby="tactics-progress-title">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="tactics-progress-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Puzzle className="h-4 w-4 text-gold" aria-hidden="true" />
              Exercícios táticos
            </h2>
            <Link to="/taticas" className="text-xs font-medium text-sage transition-colors hover:text-ink">
              Treinar táticas
            </Link>
          </div>

          <dl className="mt-3 grid grid-cols-4 gap-3">
            <div>
              <dt className="text-[11px] tracking-[0.06em] text-ink-muted uppercase">Resolvidos</dt>
              <dd className="metric-value mt-1">
                {tacticsLoaded ? `${tacticsStats.solved}/${tacticsStats.total}` : '…'}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.06em] text-ink-muted uppercase">Acerto</dt>
              <dd className="metric-value mt-1">
                {!tacticsLoaded ? '…' : tacticsStats.accuracy !== null ? `${tacticsStats.accuracy}%` : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.06em] text-ink-muted uppercase">A rever</dt>
              <dd className="metric-value mt-1">{tacticsLoaded ? tacticsStats.dueNow : '…'}</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.06em] text-ink-muted uppercase">Difíceis</dt>
              <dd className="metric-value mt-1">{tacticsLoaded ? tacticsStats.hardIds.length : '…'}</dd>
            </div>
          </dl>

          {hardExercises.length > 0 && (
            <div className="mt-4">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-faint uppercase">Posições difíceis</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {hardExercises.map((exercise) => (
                  <li key={exercise.id}>
                    <PhaseBadge phase={exercise.title} tone="warn">
                      {exercise.title}
                    </PhaseBadge>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="mt-4 text-xs leading-relaxed text-ink-faint">
            Os exercícios falhados voltam a aparecer primeiro. Depois de acertar, a revisão passa a 1 hora, 1 dia, 3 dias,
            7 dias e 14 dias.
          </p>
        </section>

        <section className="card card-pad" aria-labelledby="improve-title">
          <h2 id="improve-title" className="text-sm font-semibold text-ink">
            Áreas a melhorar
          </h2>
          {improvements.length === 0 ? (
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Ainda não há dados suficientes. Joga, estuda e analisa partidas para veres recomendações reais aqui.
            </p>
          ) : (
            <ul className="mt-3 space-y-2.5">
              {improvements.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="card card-pad" aria-labelledby="pending-title">
        <h2 id="pending-title" className="text-sm font-semibold text-ink">
          Indicador que ainda não pode ser calculado
        </h2>
        <ul className="mt-3 divide-y divide-line">
          <li className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div>
              <p className="text-sm font-medium text-ink">Rating de xadrez</p>
              <p className="text-xs text-ink-muted">
                A aplicação não tem um sistema de classificação e não inventa um valor.
              </p>
            </div>
            <PhaseBadge phase="Não calculado" tone="neutral" />
          </li>
        </ul>
      </section>
    </div>
  );
}
