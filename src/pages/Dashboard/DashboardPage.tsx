import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Gauge,
  GraduationCap,
  Play,
  PlayCircle,
  Puzzle,
  Swords,
  Target,
  UserRound,
} from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { EmptyState } from '../../components/common/EmptyState';
import { PhaseBadge } from '../../components/common/PhaseBadge';
import { StatCard } from '../../components/dashboard/StatCard';
import { GoalRow } from '../../components/dashboard/GoalRow';
import { useSettings } from '../../hooks/useSettings';
import { useStoredGames } from '../../hooks/useStoredGames';
import { useLessonProgress } from '../../hooks/useLessonProgress';
import { useGameReviews } from '../../hooks/useGameReviews';
import { useTacticsProgress } from '../../hooks/useTacticsProgress';
import { COURSES, courseProgress, lessonHref } from '../../repertoire/courses';
import { TACTIC_EXERCISES } from '../../tactics/exercises';
import { computeTacticsStats } from '../../storage/tacticsRepository';
import { formatDateTime, pluralize, resultLabel } from '../../utils/format';
import { levelLabel } from '../../utils/labels';

function greetingForHour(hour: number): string {
  if (hour < 12) return 'Bom dia';
  if (hour < 19) return 'Boa tarde';
  return 'Boa noite';
}

export function DashboardPage() {
  const { settings } = useSettings();
  const { games, stats, session, loading } = useStoredGames();
  const { progress: lessonProgress, loaded: lessonsLoaded } = useLessonProgress();
  const { summary: reviewSummary, loaded: reviewsLoaded } = useGameReviews();
  const { progress: tacticsProgress, loaded: tacticsLoaded } = useTacticsProgress();
  const tacticsStats = computeTacticsStats(
    tacticsProgress,
    TACTIC_EXERCISES.map((exercise) => exercise.id),
  );

  const hasActiveSession = session !== null && session.moves.length > 0;
  const recentGames = games.slice(0, 5);
  const lessonEntries = COURSES.flatMap((course) => course.lessons.map((lesson) => ({ course, lesson })));
  const totalModules = lessonEntries.length;
  const completedModules = lessonEntries.filter((entry) => lessonProgress[entry.lesson.id]?.completed).length;
  const nextEntry = lessonEntries.find((entry) => !lessonProgress[entry.lesson.id]?.completed) ?? lessonEntries[0];
  const nextCourseDone = courseProgress(nextEntry.course, lessonProgress);
  const nextCourseTotal = nextEntry.course.lessons.length;
  const studiedCourses = COURSES.filter(
    (course) => courseProgress(course, lessonProgress) === course.lessons.length,
  ).length;
  const engineGames = games.filter((game) => game.mode === 'engine').length;
  const greeting = greetingForHour(new Date().getHours());

  const recommendations = [
    {
      icon: GraduationCap,
      title: `${nextEntry.course.title} · ${nextEntry.lesson.title}`,
      description: `Próxima lição do percurso: módulo ${nextEntry.lesson.number} de ${nextCourseTotal}.`,
      to: lessonHref(nextEntry.course.id, nextEntry.lesson.id),
      action: 'Abrir lição',
    },
    {
      icon: Puzzle,
      title:
        tacticsLoaded && tacticsStats.dueNow > 0
          ? `${tacticsStats.dueNow} ${pluralize(tacticsStats.dueNow, 'exercício para rever', 'exercícios para rever')}`
          : `Táticas: ${tacticsLoaded ? tacticsStats.solved : 0} de ${TACTIC_EXERCISES.length} resolvidos`,
      description:
        tacticsLoaded && tacticsStats.hardIds.length > 0
          ? 'Há posições difíceis à tua espera na revisão espaçada.'
          : 'Treina a visão tática com pistas progressivas.',
      to: '/taticas',
      action: 'Treinar táticas',
    },
    games.length > 0
      ? {
          icon: BarChart3,
          title:
            reviewSummary.analyzedGames > 0
              ? `Precisão média: ${reviewSummary.averageAccuracy !== null ? `${reviewSummary.averageAccuracy.toFixed(1)}%` : '—'}`
              : 'Analisa a tua primeira partida',
          description:
            reviewSummary.analyzedGames > 0
              ? 'Revê os erros recentes e planeia a próxima sessão.'
              : 'O Stockfish classifica cada movimento e explica os erros.',
          to: '/analise',
          action: 'Abrir análise',
        }
      : {
          icon: Swords,
          title: 'Joga uma partida contra o computador',
          description: 'Escolhe a dificuldade e treina aberturas contra o Stockfish.',
          to: '/jogar',
          action: 'Abrir tabuleiro',
        },
  ];

  return (
    <div>
      <PageHeader
        eyebrow={greeting}
        title="Centro de treino"
        subtitle="Cada movimento tem um propósito. Continua o curso, treina táticas e revê as tuas partidas com o Stockfish."
        actions={
          <span className="chip border-gold/25 bg-gold-soft text-gold">
            <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
            Nível {levelLabel(settings.level)}
          </span>
        }
      />

      {/* Plano de treino + sessão */}
      <div className="mb-6 grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        <section
          className="card relative overflow-hidden p-6 sm:p-7"
          aria-labelledby="continue-title"
        >
          <div
            className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-sage/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0 max-w-xl">
              <p className="eyebrow">Plano de treino</p>
              <h2 id="continue-title" className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {nextEntry.course.title}
              </h2>
              <p className="mt-1.5 font-serif text-base text-ink-muted italic sm:text-lg">
                Módulo {nextEntry.lesson.number}. {nextEntry.lesson.title}
              </p>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs text-ink-muted">
                  <span>Progresso do curso</span>
                  <span className="font-mono">
                    {lessonsLoaded ? nextCourseDone : '…'} de {nextCourseTotal} módulos
                  </span>
                </div>
                <div
                  className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-3"
                  role="progressbar"
                  aria-label="Progresso do curso atual"
                  aria-valuemin={0}
                  aria-valuemax={nextCourseTotal}
                  aria-valuenow={nextCourseDone}
                >
                  <div
                    className="h-full rounded-full bg-sage transition-[width] duration-500"
                    style={{ width: `${Math.round((nextCourseDone / nextCourseTotal) * 100)}%` }}
                  />
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-ink-faint">
                {lessonsLoaded
                  ? completedModules === totalModules
                    ? `Todos os cursos concluídos — ${completedModules} de ${totalModules} módulos. Podes rever qualquer módulo em Aprender.`
                    : `Próximo módulo: ${nextEntry.course.title} · ${nextEntry.lesson.number}. ${nextEntry.lesson.title}`
                  : 'A carregar o progresso das lições…'}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <Link to={lessonHref(nextEntry.course.id, nextEntry.lesson.id)} className="btn-primary">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  Continuar lição
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/aberturas" className="btn-secondary">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Ver repertório
                </Link>
              </div>
            </div>

            <div className="hidden shrink-0 md:block" aria-hidden="true">
              <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-line bg-surface-3/40 p-2.5">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((cell) => (
                  <span
                    key={cell}
                    className={`h-5 w-5 rounded-[5px] ${
                      cell === 4
                        ? 'bg-gold/90'
                        : cell === 2 || cell === 6
                          ? 'bg-sage/70'
                          : (Math.floor(cell / 3) + cell) % 2 === 0
                            ? 'bg-sage/15'
                            : 'bg-transparent'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="card card-pad flex flex-col" aria-labelledby="session-title">
          <p className="eyebrow">Sessão</p>
          <h2 id="session-title" className="mt-2 text-base font-semibold text-ink">
            A tua próxima sessão de treino
          </h2>
          {hasActiveSession && session ? (
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Tens uma partida em curso com {pluralize(session.moves.length, 'jogada', 'jogadas')}, guardada
              automaticamente neste dispositivo.
            </p>
          ) : (
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Ainda não há nenhuma partida em curso. Abre o tabuleiro para começares a jogar.
            </p>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
            {hasActiveSession ? (
              <Link to="/jogar" className="btn-primary">
                <Play className="h-4 w-4" aria-hidden="true" />
                Retomar partida
              </Link>
            ) : (
              <Link to="/jogar" className="btn-primary">
                <Play className="h-4 w-4" aria-hidden="true" />
                Abrir o tabuleiro
              </Link>
            )}
            <Link to={lessonHref(nextEntry.course.id, nextEntry.lesson.id)} className="btn-secondary">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Continuar última lição
            </Link>
          </div>
        </section>
      </div>

      {/* Estatísticas */}
      <section className="mb-6" aria-label="Estatísticas">
        <h2 className="mb-3 text-xs font-semibold tracking-[0.16em] text-ink-faint uppercase">Visão geral</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          <StatCard
            icon={GraduationCap}
            label="Lições concluídas"
            value={`${completedModules} de ${totalModules}`}
            hint="London · Caro-Kann · Slav"
          />
          <StatCard
            icon={Swords}
            label="Partidas jogadas"
            value={loading ? '…' : String(stats.total)}
            hint={
              stats.total === 0
                ? 'Ainda sem partidas guardadas'
                : `${stats.finished} terminadas · ${stats.unfinished} em curso`
            }
            tone="positive"
          />
          <StatCard
            icon={Puzzle}
            label="Táticas resolvidas"
            value={`${tacticsLoaded ? tacticsStats.solved : '…'} de ${TACTIC_EXERCISES.length}`}
            hint={
              tacticsLoaded && tacticsStats.accuracy !== null
                ? `Taxa de acerto ${tacticsStats.accuracy}%`
                : 'Exercícios com revisão espaçada'
            }
          />
          <StatCard
            icon={Gauge}
            label="Precisão média"
            value={
              !reviewsLoaded
                ? '…'
                : reviewSummary.averageAccuracy !== null
                  ? `${reviewSummary.averageAccuracy.toFixed(1)}%`
                  : '—'
            }
            hint={
              reviewSummary.analyzedGames > 0
                ? `${reviewSummary.analyzedGames} ${pluralize(reviewSummary.analyzedGames, 'partida analisada', 'partidas analisadas')}`
                : 'Analisa partidas em Analisar'
            }
            tone="info"
          />
          <StatCard
            icon={BookOpen}
            label="Domínio das aberturas"
            value={`${studiedCourses} de ${COURSES.length}`}
            hint="Cursos concluídos · London, Caro-Kann, Slav"
          />
          <StatCard
            icon={Target}
            label="Tempo de treino"
            value="Não medido"
            hint="A aplicação ainda não regista o tempo de treino"
          />
        </div>
      </section>

      {/* Próximos passos */}
      <section className="mb-6" aria-labelledby="next-steps-title">
        <h2 id="next-steps-title" className="mb-3 text-xs font-semibold tracking-[0.16em] text-ink-faint uppercase">
          Próximos passos
        </h2>
        <div className="grid gap-3 md:grid-cols-3">
          {recommendations.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className="card card-hover group flex min-w-0 flex-col gap-3 p-5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sage/20 bg-sage/10 text-sage">
                <item.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-ink">{item.title}</span>
                <span className="mt-1 block text-xs leading-relaxed text-ink-muted">{item.description}</span>
              </span>
              <span className="mt-auto flex items-center gap-1.5 text-xs font-medium text-sage">
                {item.action}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-5">
        {/* Objetivos */}
        <section className="card card-pad lg:col-span-2" aria-labelledby="goals-title">
          <h2 id="goals-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
            <Target className="h-4 w-4 text-gold" aria-hidden="true" />
            Objetivos de aprendizagem
          </h2>
          <div className="mt-2 divide-y divide-line">
            <GoalRow
              label="Completar os módulos dos três cursos de aberturas"
              current={completedModules}
              target={totalModules}
              note="London, Caro-Kann e Slav disponíveis na página Aprender."
            />
            <GoalRow
              label="Resolver os exercícios táticos"
              current={tacticsLoaded ? tacticsStats.solved : 0}
              target={TACTIC_EXERCISES.length}
              note="Exercícios com pistas e revisão espaçada na página Táticas."
            />
            <GoalRow
              label="Jogar 10 partidas contra o computador"
              current={engineGames}
              target={10}
              note="Disponível no tabuleiro: escolhe “Contra o computador”."
            />
          </div>
        </section>

        {/* Atividade recente */}
        <section className="card card-pad lg:col-span-3" aria-labelledby="activity-title">
          <div className="flex items-center justify-between gap-2">
            <h2 id="activity-title" className="text-sm font-semibold text-ink">
              Atividade recente
            </h2>
            {games.length > 0 && (
              <Link to="/historico" className="text-xs font-medium text-sage transition-colors hover:text-ink">
                Ver histórico
              </Link>
            )}
          </div>

          <div className="mt-4">
            {loading ? (
              <div className="space-y-3 py-2" aria-hidden="true">
                <div className="skeleton h-12 w-full" />
                <div className="skeleton h-12 w-full" />
                <div className="skeleton h-12 w-full" />
              </div>
            ) : recentGames.length === 0 ? (
              <EmptyState
                icon={PlayCircle}
                title="Sem atividade ainda"
                description="Joga uma partida no tabuleiro local e guarda-a para começares a construir o teu histórico."
                compact
              >
                <Link to="/jogar" className="btn-primary">
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Abrir o tabuleiro
                </Link>
              </EmptyState>
            ) : (
              <ul className="divide-y divide-line">
                {recentGames.map((game) => (
                  <li key={game.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-3/50 text-ink-muted">
                        <Swords className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ink">
                          {resultLabel(game.result, game.finished)}
                        </p>
                        <p className="text-xs text-ink-faint">
                          {formatDateTime(game.updatedAt)} · {pluralize(game.moves.length, 'jogada', 'jogadas')}
                        </p>
                      </div>
                    </div>
                    <PhaseBadge
                      phase={game.finished ? game.result : 'Em curso'}
                      tone={game.finished ? 'neutral' : 'info'}
                    >
                      {game.finished ? game.result : 'Em curso'}
                    </PhaseBadge>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-ink-faint">
        Todos os números deste painel vêm apenas das partidas guardadas, das análises e dos exercícios neste dispositivo.
        Os valores “—” indicam dados que ainda não podem ser calculados.
      </p>
    </div>
  );
}
