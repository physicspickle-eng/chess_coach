import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, Layers, Target } from 'lucide-react';
import { Chess } from 'chess.js';
import { PageHeader } from '../../components/common/PageHeader';
import { PhaseBadge } from '../../components/common/PhaseBadge';
import { MiniBoard } from '../../components/chessboard/MiniBoard';
import { REPERTOIRE_SYSTEMS } from '../../repertoire/systems';
import { COURSES, courseHref, courseProgress, type Course } from '../../repertoire/courses';
import { useLessonProgress } from '../../hooks/useLessonProgress';

const DIFFICULTY: Record<string, string> = {
  london: 'Iniciante a intermédio',
  'caro-kann': 'Intermédio',
  slav: 'Intermédio a avançado',
};

const STRATEGIC_IDEA: Record<string, string> = {
  london: 'Estrutura sólida com d4, Bf4 e e3. Desenvolvimento natural e quebra central no momento certo.',
  'caro-kann': 'Centro sólido com ...c6 e ...d5. O bispo de casas claras sai antes de ...e6.',
  slav: '...d5 e ...c6 sem fechar o bispo de c8. Pressão no centro e desenvolvimento harmonioso.',
};

function previewFen(course: Course): string {
  const chess = new Chess();
  for (const san of course.baseSequence) {
    try {
      chess.move(san);
    } catch {
      break;
    }
  }
  return chess.fen();
}

function OpeningCard({
  system,
  course,
  done,
  loaded,
  featured = false,
}: {
  system: (typeof REPERTOIRE_SYSTEMS)[number];
  course: Course;
  done: number;
  loaded: boolean;
  featured?: boolean;
}) {
  const total = course.lessons.length;
  const percent = Math.round((done / Math.max(1, total)) * 100);

  return (
    <article
      className={`card card-hover flex min-w-0 flex-col overflow-hidden ${
        featured ? 'lg:col-span-2 lg:flex-row' : ''
      }`}
    >
      <div className={`flex flex-col p-5 sm:p-6 ${featured ? 'lg:flex-1' : ''}`}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="eyebrow">{featured ? 'Abertura principal' : 'Sistema de pretas'}</p>
            <h2 className={`mt-1.5 font-display font-semibold tracking-tight text-ink ${featured ? 'text-2xl' : 'text-lg'}`}>
              {system.name}
            </h2>
            <p className="mt-0.5 text-xs font-medium text-ink-faint">
              {system.side} · contra {system.against}
            </p>
          </div>
          <PhaseBadge phase="Disponível" tone="positive">
            {done === total && loaded ? 'Concluída' : 'Disponível'}
          </PhaseBadge>
        </div>

        <p className={`mt-3 text-sm leading-relaxed text-ink-muted ${featured ? 'font-serif text-[15px] max-w-xl' : ''}`}>
          {system.summary}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-line bg-surface-3/40 px-3 py-2">
            <dt className="text-ink-faint">Dificuldade</dt>
            <dd className="mt-0.5 font-medium text-ink">{DIFFICULTY[system.id] ?? 'Intermédio'}</dd>
          </div>
          <div className="rounded-xl border border-line bg-surface-3/40 px-3 py-2">
            <dt className="text-ink-faint">Variações e lições</dt>
            <dd className="mt-0.5 flex items-center gap-1.5 font-medium text-ink">
              <Layers className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              {total} módulos
            </dd>
          </div>
        </dl>

        <div className="mt-4">
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span>Progresso</span>
            <span className="font-mono">{loaded ? `${done} de ${total}` : '…'}</span>
          </div>
          <div
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-3"
            role="progressbar"
            aria-label={`Progresso do curso ${system.name}`}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done}
          >
            <div
              className={`h-full rounded-full transition-[width] duration-500 ${percent >= 100 ? 'bg-gold' : 'bg-sage'}`}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <ul className={`mt-4 space-y-1.5 text-xs text-ink-muted ${featured ? 'sm:grid sm:grid-cols-2 sm:gap-x-4 sm:space-y-0' : ''}`}>
          {system.topics.map((topic) => (
            <li key={topic} className="flex items-start gap-2 py-0.5">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage" aria-hidden="true" />
              <span>{topic}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <p className="flex items-start gap-1.5 text-xs leading-relaxed text-ink-faint">
            <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            {STRATEGIC_IDEA[system.id]}
          </p>
          <Link to={courseHref(course.id)} className="btn-primary mt-3 text-xs">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {done > 0 ? 'Continuar estudo' : 'Estudar abertura'}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div
        className={`flex items-center justify-center border-line bg-surface/60 p-5 ${
          featured ? 'border-t lg:w-[300px] lg:border-t-0 lg:border-l' : 'border-t'
        }`}
      >
        <div className="w-full max-w-[220px]">
          <MiniBoard
            fen={previewFen(course)}
            highlight={system.id === 'london' ? ['d4', 'f4', 'd3'] : system.id === 'caro-kann' ? ['c6', 'd5', 'f5'] : ['d5', 'c6', 'f5']}
          />
          <p className="mt-2 text-center font-mono text-[10px] text-ink-faint">
            {course.baseSequence.join(' · ')}
          </p>
        </div>
      </div>
    </article>
  );
}

export function OpeningsPage() {
  const { progress, loaded } = useLessonProgress();
  const london = REPERTOIRE_SYSTEMS.find((system) => system.id === 'london')!;
  const others = REPERTOIRE_SYSTEMS.filter((system) => system.id !== 'london');

  return (
    <div>
      <PageHeader
        eyebrow="Aberturas"
        title="Repertório de aberturas"
        subtitle="Três sistemas para cobrir brancas e pretas. Cada um tem lições interativas, posições reais e planos explicados passo a passo."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <OpeningCard
          system={london}
          course={COURSES.find((item) => item.id === 'london')!}
          done={courseProgress(COURSES.find((item) => item.id === 'london')!, progress)}
          loaded={loaded}
          featured
        />
        {others.map((system) => {
          const course = COURSES.find((item) => item.id === system.id)!;
          return (
            <OpeningCard
              key={system.id}
              system={system}
              course={course}
              done={courseProgress(course, progress)}
              loaded={loaded}
            />
          );
        })}
      </div>

      <p className="mt-6 text-xs leading-relaxed text-ink-faint">
        O progresso fica guardado neste dispositivo. Abre cada curso para ver os módulos, a teoria e as posições
        interativas.
      </p>
    </div>
  );
}
