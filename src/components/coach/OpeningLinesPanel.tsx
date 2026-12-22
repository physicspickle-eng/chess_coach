import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { COURSE_LINES, matchOpeningLines } from '../../repertoire/lines';
import { findCourse, lessonHref, type CourseId } from '../../repertoire/courses';

type OpeningLinesPanelProps = {
  courseId: CourseId;
  moves: readonly { san: string }[];
  /** A linha teórica já terminou e o jogo está em meio-jogo. */
  openingComplete?: boolean;
};

/** Mostra as situações estudadas da abertura e acompanha a linha ativa durante o jogo. */
export function OpeningLinesPanel({ courseId, moves, openingComplete = false }: OpeningLinesPanelProps) {
  const course = findCourse(courseId);
  const lines = COURSE_LINES[courseId] ?? [];
  const match = matchOpeningLines(courseId, moves);
  const middleLesson =
    course.lessons.find((lesson) => lesson.title.startsWith('Treino de meio-jogo')) ??
    course.lessons[course.lessons.length - 1];

  return (
    <section className="card card-pad" aria-labelledby="opening-lines-title">
      <div className="flex items-start justify-between gap-2">
        <h2 id="opening-lines-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Layers className="h-4 w-4 text-sage" aria-hidden="true" />
          Linhas da abertura
        </h2>
        <span className="chip border-line bg-surface-2 text-ink-faint">
          {lines.length} situações
        </span>
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-ink-faint">
        Situações estudadas do {course.title}. A linha ativa atualiza a cada jogada. Quando a linha teórica termina, o
        treinador continua o jogo como meio-jogo.
      </p>

      <ul className="mt-3 space-y-3">
        {lines.map((line) => {
          const completed = openingComplete && match.completedLines.some((item) => item.id === line.id);
          const active = match.activeLines.some((item) => item.line.id === line.id);
          const current = match.currentLine?.id === line.id && !completed;
          return (
            <li
              key={line.id}
              className={`rounded-xl border px-3 py-2.5 ${
                current
                  ? 'border-sage/35 bg-sage/8'
                  : active
                    ? 'border-info/25 bg-info-soft/40'
                    : 'border-line bg-surface-3/30'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-semibold text-ink">{line.name}</p>
                {completed ? (
                  <span className="chip border-positive/25 bg-positive-soft text-positive">Concluída</span>
                ) : current ? (
                  <span className="chip border-sage/30 bg-sage/12 text-sage">Em estudo</span>
                ) : active ? (
                  <span className="chip border-info/25 bg-info-soft text-info">Possível</span>
                ) : null}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">{line.summary}</p>
              <p className="mt-1.5 font-mono text-[10px] leading-relaxed break-words text-ink-faint">
                {line.moves.join(' ')}
              </p>
            </li>
          );
        })}
      </ul>

      {middleLesson && (
        <Link to={lessonHref(courseId, middleLesson.id)} className="btn-secondary mt-4 text-xs">
          Treinar meio-jogo: {middleLesson.title}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      )}
    </section>
  );
}
