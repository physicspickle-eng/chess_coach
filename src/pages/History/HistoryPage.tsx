import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, Swords, Trash2 } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { EmptyState } from '../../components/common/EmptyState';
import { PhaseBadge } from '../../components/common/PhaseBadge';
import { useStoredGames } from '../../hooks/useStoredGames';
import { formatDateTime, pluralize, resultLabel } from '../../utils/format';

/** Histórico de partidas guardadas neste dispositivo. */
export function HistoryPage() {
  const { games, loading, removeGame, clearAll } = useStoredGames();
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setError(null);
    try {
      await removeGame(id);
      setConfirmDeleteId(null);
    } catch {
      setError('Não foi possível eliminar a partida.');
    }
  };

  const handleClearAll = async () => {
    setError(null);
    try {
      await clearAll();
      setConfirmClearAll(false);
    } catch {
      setError('Não foi possível apagar as partidas.');
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Histórico"
        title="Histórico de treino"
        subtitle="Todas as partidas guardadas neste dispositivo. Revê uma partida na página Analisar ou elimina as que já não precisas."
      />

      {error && (
        <p role="alert" className="mb-4 rounded-lg border border-danger/30 bg-danger-soft px-3 py-2 text-xs text-danger">
          {error}
        </p>
      )}

      <section className="card card-pad" aria-labelledby="games-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="games-title" className="text-sm font-semibold text-ink">
              Partidas guardadas
            </h2>
            <p className="mt-0.5 text-xs text-ink-faint">
              {loading ? 'A carregar…' : `${pluralize(games.length, 'partida', 'partidas')} neste dispositivo`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/analise" className="btn-secondary text-xs">
              Analisar uma partida
            </Link>
            {games.length > 0 && !confirmClearAll && (
              <button type="button" className="btn-danger text-xs" onClick={() => setConfirmClearAll(true)}>
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Apagar todas
              </button>
            )}
          </div>
        </div>

        {confirmClearAll && (
          <div
            className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-danger/30 bg-danger-soft px-4 py-3"
            role="alertdialog"
            aria-label="Confirmar eliminação de todas as partidas"
          >
            <p className="text-sm text-ink">Apagar todas as partidas guardadas e a sessão em curso? Esta ação não pode ser anulada.</p>
            <div className="flex items-center gap-2">
              <button type="button" className="btn-danger" onClick={() => void handleClearAll()}>
                Apagar tudo
              </button>
              <button type="button" className="btn-secondary" onClick={() => setConfirmClearAll(false)}>
                Cancelar
              </button>
            </div>
          </div>
        )}

        <div className="mt-4">
          {loading ? (
            <div className="space-y-3 py-2" aria-hidden="true">
              <div className="skeleton h-14 w-full" />
              <div className="skeleton h-14 w-full" />
            </div>
          ) : games.length === 0 ? (
            <EmptyState
              icon={Swords}
              title="Ainda não há partidas guardadas"
              description="As partidas terminadas são guardadas automaticamente. Também podes guardar uma partida em curso com o botão Guardar no tabuleiro."
              compact
            >
              <Link to="/jogar" className="btn-primary">
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
                Abrir o tabuleiro
              </Link>
            </EmptyState>
          ) : (
            <ul className="divide-y divide-line">
              {games.map((game) => (
                <li key={game.id} className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-3/60 text-ink-muted">
                      <Swords className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink">{resultLabel(game.result, game.finished)}</p>
                      <p className="text-xs text-ink-faint">
                        {formatDateTime(game.updatedAt)} · {pluralize(game.moves.length, 'jogada', 'jogadas')} ·{' '}
                        {game.endReason === 'checkmate'
                          ? 'Xeque-mate'
                          : game.finished
                            ? 'Empate'
                            : 'Guardada em curso'}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <PhaseBadge phase={game.finished ? game.result : 'Em curso'} tone={game.finished ? 'neutral' : 'info'}>
                      {game.finished ? game.result : 'Em curso'}
                    </PhaseBadge>
                    {confirmDeleteId === game.id ? (
                      <>
                        <button type="button" className="btn-danger px-2.5 py-1.5 text-xs" onClick={() => void handleDelete(game.id)}>
                          Confirmar
                        </button>
                        <button
                          type="button"
                          className="btn-secondary px-2.5 py-1.5 text-xs"
                          onClick={() => setConfirmDeleteId(null)}
                        >
                          Cancelar
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        className="btn-ghost px-2 py-1.5 text-xs"
                        aria-label={`Eliminar partida de ${formatDateTime(game.updatedAt)}`}
                        onClick={() => setConfirmDeleteId(game.id)}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
