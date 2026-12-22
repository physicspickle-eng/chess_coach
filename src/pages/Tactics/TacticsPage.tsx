import { useMemo, useState } from 'react';
import { Check, Clock, Puzzle, Target, TrendingUp } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { PhaseBadge } from '../../components/common/PhaseBadge';
import { TacticPlayer } from '../../components/tactics/TacticPlayer';
import { TACTIC_CATEGORIES, TACTIC_EXERCISES, exercisesByCategory } from '../../tactics/exercises';
import { useTacticsProgress } from '../../hooks/useTacticsProgress';
import { computeTacticsStats } from '../../storage/tacticsRepository';

export function TacticsPage() {
  const { progress, loaded, record } = useTacticsProgress();
  const stats = useMemo(
    () =>
      computeTacticsStats(
        progress,
        TACTIC_EXERCISES.map((exercise) => exercise.id),
      ),
    [progress],
  );

  const defaultId = useMemo(() => {
    const now = Date.now();
    const due = TACTIC_EXERCISES.find((exercise) => {
      const entry = progress[exercise.id];
      return entry && entry.dueAt !== null && entry.dueAt <= now;
    });
    const unsolved = TACTIC_EXERCISES.find((exercise) => !progress[exercise.id]?.solved);
    return (due ?? unsolved ?? TACTIC_EXERCISES[0]).id;
  }, [progress]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [category, setCategory] = useState<string>('all');
  const filtered = useMemo(
    () => (category === 'all' ? TACTIC_EXERCISES : TACTIC_EXERCISES.filter((exercise) => exercise.category === category)),
    [category],
  );
  const selected = TACTIC_EXERCISES.find((exercise) => exercise.id === (selectedId ?? defaultId)) ?? TACTIC_EXERCISES[0];

  const changeCategory = (next: string) => {
    setCategory(next);
    const list = next === 'all' ? TACTIC_EXERCISES : TACTIC_EXERCISES.filter((exercise) => exercise.category === next);
    if (list.length > 0 && !list.some((exercise) => exercise.id === selected.id)) {
      setSelectedId(list[0].id);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Táticas"
        title="Exercícios táticos"
        subtitle="Desafios de tática com solução multi-lance, pistas progressivas e explicação. Inclui puzzles reais da base aberta da Lichess (com fonte e rating) e exercícios locais. O progresso fica guardado neste dispositivo."
      />

      <section className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Resumo das táticas">
        <div className="card p-4">
          <p className="flex items-center gap-1.5 text-xs text-ink-muted">
            <Target className="h-3.5 w-3.5" aria-hidden="true" /> Resolvidos
          </p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-ink">
            {loaded ? stats.solved : '…'} de {TACTIC_EXERCISES.length}
          </p>
        </div>
        <div className="card p-4">
          <p className="flex items-center gap-1.5 text-xs text-ink-muted">
            <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" /> Taxa de acerto
          </p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-ink">
            {loaded ? (stats.accuracy !== null ? `${stats.accuracy}%` : '—') : '…'}
          </p>
        </div>
        <div className="card p-4">
          <p className="flex items-center gap-1.5 text-xs text-ink-muted">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Para rever agora
          </p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-ink">{loaded ? stats.dueNow : '…'}</p>
        </div>
        <div className="card p-4">
          <p className="flex items-center gap-1.5 text-xs text-ink-muted">
            <Puzzle className="h-3.5 w-3.5" aria-hidden="true" /> Posições difíceis
          </p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-ink">{loaded ? stats.hardIds.length : '…'}</p>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <TacticPlayer
            key={selected.id}
            exercise={selected}
            entry={progress[selected.id]}
            onRecord={(correct) => record(selected.id, correct)}
          />
        </div>

        <aside className="space-y-4 lg:col-span-5">
          <section className="card card-pad" aria-labelledby="exercise-list-title">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="exercise-list-title" className="text-sm font-semibold text-ink">
                Exercícios
              </h2>
              <select
                aria-label="Filtrar por categoria"
                value={category}
                onChange={(event) => changeCategory(event.target.value)}
                className="max-w-[13rem] rounded-lg border border-line bg-surface-2 px-2 py-1 text-xs text-ink-muted"
              >
                <option value="all">Todas as categorias ({TACTIC_EXERCISES.length})</option>
                {TACTIC_CATEGORIES.filter((item) => exercisesByCategory(item.name).length > 0).map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name} ({exercisesByCategory(item.name).length})
                  </option>
                ))}
              </select>
            </div>
            <ul className="mt-3 divide-y divide-line">
              {filtered.map((exercise) => {
                const entry = progress[exercise.id];
                const active = exercise.id === selected.id;
                return (
                  <li key={exercise.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(exercise.id)}
                      aria-pressed={active}
                      className={`flex w-full items-start justify-between gap-3 rounded-lg px-2 py-2.5 text-left transition-colors focus-visible:ring-2 focus-visible:ring-info/70 focus-visible:outline-none ${
                        active ? 'bg-surface-3' : 'hover:bg-surface-2'
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-ink">{exercise.title}</span>
                        <span className="block text-xs text-ink-faint">{exercise.category}</span>
                      </span>
                      {entry?.solved ? (
                        <span className="flex shrink-0 items-center gap-1 text-xs text-positive">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" /> Resolvido
                        </span>
                      ) : entry && entry.correct < entry.attempts ? (
                        <PhaseBadge phase="Falhado" tone="warn" />
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="card card-pad" aria-labelledby="categories-title">
            <h2 id="categories-title" className="text-sm font-semibold text-ink">
              Categorias
            </h2>
            <ul className="mt-3 space-y-2">
              {TACTIC_CATEGORIES.map((category) => {
                const count = exercisesByCategory(category.name).length;
                return (
                  <li key={category.name} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink">{category.name}</p>
                      <p className="text-xs text-ink-muted">{category.description}</p>
                    </div>
                    <PhaseBadge phase={count > 0 ? `${count} exercício${count > 1 ? 's' : ''}` : 'Sem exercícios'} tone={count > 0 ? 'positive' : 'neutral'} />
                  </li>
                );
              })}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
