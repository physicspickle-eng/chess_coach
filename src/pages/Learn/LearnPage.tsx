import { Link, useSearchParams } from 'react-router-dom';
import { Check, GraduationCap, MousePointerClick, Play, Sparkles } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { PhaseBadge } from '../../components/common/PhaseBadge';
import { LessonPlayer } from '../../components/learn/LessonPlayer';
import { COURSES, courseHref, courseProgress, findCourse, lessonHref, type CourseId } from '../../repertoire/courses';
import { useLessonProgress } from '../../hooks/useLessonProgress';
import { useCoachMemory } from '../../hooks/useCoachMemory';
import { revisionRecommendations } from '../../storage/coachMemoryRepository';

const LEARNING_MODES = [
  {
    name: 'Learn Mode',
    description:
      'O professor acompanha cada movimento. Antes de jogares: explica a posição e indica o objetivo. Depois: valida a escolha e explica as consequências com a avaliação real do Stockfish.',
    icon: Sparkles,
  },
  {
    name: 'Practice Mode',
    description:
      'Jogas a posição sem receberes logo a indicação do objetivo. Podes pedir uma pista e repetir a posição. Os erros mostram apenas que a jogada não é a melhor.',
    icon: MousePointerClick,
  },
];

export function LearnPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { progress, loaded, completeLesson } = useLessonProgress();
  const { memory } = useCoachMemory();

  const course = findCourse(searchParams.get('curso'));
  const recommendations = revisionRecommendations(
    memory,
    course.lessons.map((lesson) => ({
      id: lesson.id,
      number: lesson.number,
      title: lesson.title,
      stepIds: lesson.steps.map((item) => item.id),
    })),
  );
  const selectedId = searchParams.get('modulo');
  const selectedIndex = course.lessons.findIndex((lesson) => lesson.id === selectedId);
  const selected = selectedIndex >= 0 ? course.lessons[selectedIndex] : null;
  const completedCount = courseProgress(course, progress);

  const openCourse = (courseId: CourseId) => {
    if (courseId === course.id) return;
    if (courseId === 'london') setSearchParams({});
    else setSearchParams({ curso: courseId });
  };

  const openLesson = (id: string | null) => {
    if (id) setSearchParams({ modulo: id });
    else if (course.id === 'london') setSearchParams({});
    else setSearchParams({ curso: course.id });
  };

  if (selected) {
    const next = course.lessons[selectedIndex + 1];
    return (
      <div>
        <PageHeader
          eyebrow="Aprender"
          title={`Curso ${course.title}`}
          subtitle={`Teoria, posições interativas e teste de compreensão. Jogas com as ${course.sideLabel.toLowerCase()}. O progresso fica guardado neste dispositivo.`}
        />
        <LessonPlayer
          key={selected.id}
          courseId={course.id}
          lesson={selected}
          totalModules={course.lessons.length}
          completed={Boolean(progress[selected.id]?.completed)}
          hasNext={Boolean(next)}
          nextLessonTitle={next?.title ?? null}
          onComplete={(score, total) => completeLesson(selected.id, score, total)}
          onExit={() => openLesson(null)}
          onNextLesson={() => next && openLesson(next.id)}
        />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Aprender"
        title="Cursos de aberturas"
        subtitle="Três cursos com teoria, posições interativas e teste de compreensão: London System (brancas), Caro-Kann e Slav Defense (pretas). O progresso fica guardado neste dispositivo."
      />

      <section aria-labelledby="courses-title" className="mb-6">
        <h2 id="courses-title" className="mb-3 text-sm font-semibold text-ink">
          Escolhe um curso
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {COURSES.map((item) => {
            const active = item.id === course.id;
            const done = courseProgress(item, progress);
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => openCourse(item.id)}
                className={`card min-w-0 p-4 text-left transition-colors focus-visible:ring-2 focus-visible:ring-info/70 focus-visible:outline-none ${
                  active ? 'border-info/40 bg-info-soft' : 'hover:bg-surface-2'
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-ink">{item.title}</span>
                  {active && <PhaseBadge phase="Ativo" tone="positive" />}
                </span>
                <span className="mt-0.5 block text-xs font-medium text-ink-faint">{item.sideLabel}</span>
                <span className="mt-1.5 block text-xs text-ink-muted">{item.description}</span>
                <span className="mt-2 block text-xs text-ink-faint">
                  {loaded ? done : '…'} de {item.lessons.length} módulos concluídos
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="card card-pad mb-6" aria-labelledby="structure-title">
        <h2 id="structure-title" className="text-sm font-semibold text-ink">
          Estrutura-base do {course.title}
        </h2>
        <p className="mt-1.5 text-sm text-ink-muted">
          Sequência de referência — não é obrigatória. Cada módulo mostra como adaptar o plano às respostas reais do
          adversário.
        </p>
        <ol className="mt-4 flex flex-wrap gap-2">
          {course.baseSequence.map((move, index) => (
            <li key={move} className="flex items-center gap-1.5">
              <span className="chip border-line bg-surface-2 font-mono text-ink">
                <span className="text-ink-faint">{index + 1}.</span> {move}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {recommendations.length > 0 && (
        <section className="card card-pad mb-6" aria-labelledby="revision-title">
          <h2 id="revision-title" className="text-sm font-semibold text-ink">
            Revisão recomendada
          </h2>
          <p className="mt-1.5 text-xs text-ink-muted">
            Sugestões baseadas nas posições onde erraste neste dispositivo.
          </p>
          <ul className="mt-3 space-y-2">
            {recommendations.map((item) => (
              <li key={item.lessonId} className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-ink-muted">
                  <span className="font-medium text-ink">{item.title}</span> — {item.reason}
                </span>
                <Link to={lessonHref(course.id, item.lessonId)} className="btn-secondary text-xs">
                  Rever módulo
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="modules-title" className="mb-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 id="modules-title" className="text-sm font-semibold text-ink">
            Módulos do curso {course.title}
          </h2>
          <span className="text-xs text-ink-faint">
            {loaded ? completedCount : '…'} de {course.lessons.length} concluídos
          </span>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2">
          {course.lessons.map((lesson) => {
            const done = Boolean(progress[lesson.id]?.completed);
            return (
              <li key={lesson.id} className="card flex min-w-0 flex-col gap-2 p-4">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 font-mono text-xs font-semibold text-ink-muted">
                    {lesson.number}
                  </span>
                  {done ? (
                    <PhaseBadge phase="Concluído" tone="positive">
                      <Check className="h-3 w-3" aria-hidden="true" />
                      Concluído
                    </PhaseBadge>
                  ) : (
                    <PhaseBadge phase="Disponível" tone="info" />
                  )}
                </div>
                <h3 className="text-sm font-semibold text-ink">{lesson.title}</h3>
                <p className="text-xs leading-relaxed text-ink-muted">{lesson.summary}</p>
                <p className="text-xs text-ink-faint">
                  {lesson.theory.length} blocos de teoria · {lesson.steps.length} posições · {lesson.quiz.length}{' '}
                  perguntas
                </p>
                <div className="mt-auto pt-2">
                  <Link
                    to={lessonHref(course.id, lesson.id)}
                    className={done ? 'btn-secondary text-xs' : 'btn-primary text-xs'}
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    {done ? 'Rever módulo' : 'Abrir módulo'}
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="card card-pad" aria-labelledby="modes-title">
        <h2 id="modes-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
          <GraduationCap className="h-4 w-4 text-ink-faint" aria-hidden="true" />
          Modos de aprendizagem
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {LEARNING_MODES.map((mode) => (
            <article key={mode.name} className="rounded-xl border border-line bg-surface-2 p-4">
              <div className="flex items-center gap-2">
                <mode.icon className="h-4 w-4 text-info" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-ink">{mode.name}</h3>
                <PhaseBadge phase="Ativo" tone="positive" />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">{mode.description}</p>
            </article>
          ))}
        </div>
      </section>

      <p className="mt-6 text-xs text-ink-faint">
        <Link to={courseHref('london')} className="font-medium text-info hover:text-ink">
          London System
        </Link>{' '}
        · Outros cursos disponíveis nas Aberturas.
      </p>
    </div>
  );
}
