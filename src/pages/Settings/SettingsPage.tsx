import { useRef, useState, type ChangeEvent } from 'react';
import { Database, Download, FileUp, Smartphone, Trash2, UserRound, Wifi, WifiOff } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { PhaseBadge } from '../../components/common/PhaseBadge';
import { Toggle } from '../../components/common/Toggle';
import { useSettings } from '../../hooks/useSettings';
import { usePwaStatus } from '../../hooks/usePwaStatus';
import type { PlayerLevel } from '../../types/settings';
import { exportAllData, importAllData, eraseAllData } from '../../storage/backupRepository';
import { downloadTextFile } from '../../utils/clipboard';
import { LEVEL_DESCRIPTIONS } from '../../utils/labels';
import { TACTIC_EXERCISES } from '../../tactics/exercises';

type Notice = { kind: 'ok' | 'error'; text: string };

const APP_STATUS = [
  { name: 'Regras de xadrez (chess.js)', detail: 'Movimentos legais, roque, en passant, promoção, xeque, mate e empates.', status: 'Ativo', tone: 'positive' as const },
  { name: 'Armazenamento local (IndexedDB)', detail: 'Partidas, sessão em curso e preferências neste dispositivo.', status: 'Ativo', tone: 'positive' as const },
  { name: 'Tabuleiro interativo', detail: 'Arrastar e largar, clique, destaques, navegação e FEN/PGN.', status: 'Ativo', tone: 'positive' as const },
  { name: 'Motor Stockfish (WASM + Web Worker)', detail: 'Análise de posições FEN e adversário configurável no tabuleiro.', status: 'Ativo', tone: 'positive' as const },
  { name: 'Teaching Engine (explicações)', detail: 'Explicações por jogada no tabuleiro, adaptadas ao nível do perfil, e setas de treino.', status: 'Ativo', tone: 'positive' as const },
  { name: 'Lições interativas (London, Caro-Kann e Slav)', detail: 'London com 12 módulos e Caro-Kann e Slav com 9 módulos cada: teoria, variantes principais, posições interativas, prática e teste de compreensão, com progresso local.', status: 'Ativo', tone: 'positive' as const },
  { name: 'Revisão de partidas (Stockfish)', detail: 'Análise movimento a movimento com classificação de erros, precisão e explicações, guardada neste dispositivo.', status: 'Ativo', tone: 'positive' as const },
  { name: 'Exercícios táticos', detail: `${TACTIC_EXERCISES.length} posições com pistas progressivas, explicação e revisão espaçada, com progresso local.`, status: 'Ativo', tone: 'positive' as const },
  {
    name: 'Modo offline (PWA)',
    detail: 'Instalação e cache dos recursos essenciais, incluindo o motor Stockfish (1,8 MB em WebAssembly).',
    status: 'Ativo',
    tone: 'positive' as const,
  },
];

export function SettingsPage() {
  const { settings, updateSettings, reloadSettings } = useSettings();
  const pwa = usePwaStatus();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [confirmErase, setConfirmErase] = useState(false);

  const handleExport = async () => {
    try {
      const data = await exportAllData();
      downloadTextFile('ai-chess-coach-dados.json', JSON.stringify(data, null, 2), 'application/json');
      setNotice({ kind: 'ok', text: `Dados exportados: ${data.games.length} partidas e as preferências.` });
    } catch {
      setNotice({ kind: 'error', text: 'Não foi possível exportar os dados.' });
    }
  };

  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const result = await importAllData(text);
      if (!result.ok) {
        setNotice({ kind: 'error', text: result.error });
        return;
      }
      await reloadSettings();
      setNotice({
        kind: 'ok',
        text: `Importação concluída: ${result.importedGames} partidas${result.settingsImported ? ' e preferências' : ''}.`,
      });
    } catch {
      setNotice({ kind: 'error', text: 'Não foi possível ler o ficheiro.' });
    }
  };

  const handleErase = async () => {
    try {
      await eraseAllData();
      await reloadSettings();
      setConfirmErase(false);
      setNotice({ kind: 'ok', text: 'Todos os dados locais foram apagados.' });
    } catch {
      setNotice({ kind: 'error', text: 'Não foi possível apagar os dados.' });
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Definições"
        title="Definições"
        subtitle="Perfil de estudo, preferências do tabuleiro e gestão dos dados guardados neste dispositivo."
      />

      {notice && (
        <p
          role={notice.kind === 'error' ? 'alert' : 'status'}
          className={`mb-5 rounded-lg border px-3 py-2 text-xs ${
            notice.kind === 'error'
              ? 'border-danger/30 bg-danger-soft text-danger'
              : 'border-positive/25 bg-positive-soft text-positive'
          }`}
        >
          {notice.text}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Perfil */}
        <section className="card card-pad" aria-labelledby="profile-title">
          <h2 id="profile-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
            <UserRound className="h-4 w-4 text-ink-faint" aria-hidden="true" />
            Perfil de estudo
          </h2>
          <div className="mt-4">
            <label htmlFor="level-select" className="mb-1.5 block text-xs font-medium text-ink-muted">
              Nível atual
            </label>
            <select
              id="level-select"
              className="input"
              value={settings.level}
              onChange={(event) => updateSettings({ level: event.target.value as PlayerLevel })}
            >
              <option value="beginner">Iniciante</option>
              <option value="intermediate">Intermédio</option>
              <option value="advanced">Avançado</option>
            </select>
            <p className="mt-2 text-xs text-ink-muted">{LEVEL_DESCRIPTIONS[settings.level]}</p>
            <p className="mt-1 text-xs text-ink-faint">
              Este nível adapta o detalhe das explicações do treinador no tabuleiro. Não é um rating de xadrez.
            </p>
          </div>
        </section>

        {/* Tabuleiro */}
        <section className="card card-pad" aria-labelledby="board-settings-title">
          <h2 id="board-settings-title" className="text-sm font-semibold text-ink">
            Tabuleiro
          </h2>

          <div className="mt-4">
            <p className="text-xs font-medium text-ink-muted">Orientação preferida</p>
            <div className="mt-2 inline-flex rounded-xl border border-line bg-surface-2 p-1" role="group" aria-label="Orientação preferida do tabuleiro">
              <button
                type="button"
                aria-pressed={settings.preferredColor === 'w'}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-info/70 focus-visible:outline-none ${
                  settings.preferredColor === 'w' ? 'bg-surface-3 text-ink' : 'text-ink-muted hover:text-ink'
                }`}
                onClick={() => updateSettings({ preferredColor: 'w' })}
              >
                Brancas em baixo
              </button>
              <button
                type="button"
                aria-pressed={settings.preferredColor === 'b'}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-info/70 focus-visible:outline-none ${
                  settings.preferredColor === 'b' ? 'bg-surface-3 text-ink' : 'text-ink-muted hover:text-ink'
                }`}
                onClick={() => updateSettings({ preferredColor: 'b' })}
              >
                Pretas em baixo
              </button>
            </div>
          </div>

          <div className="mt-3 divide-y divide-line">
            <Toggle
              label="Mostrar casas legais"
              description="Realça em azul as casas de destino da peça selecionada."
              checked={settings.showLegalMoves}
              onChange={(value) => updateSettings({ showLegalMoves: value })}
            />
            <Toggle
              label="Destacar última jogada"
              description="Marca em verde as casas de origem e destino do último movimento."
              checked={settings.highlightLastMove}
              onChange={(value) => updateSettings({ highlightLastMove: value })}
            />
            <Toggle
              label="Mostrar coordenadas"
              description="Letras das colunas e números das filas nas casas do tabuleiro."
              checked={settings.showCoordinates}
              onChange={(value) => updateSettings({ showCoordinates: value })}
            />
            <Toggle
              label="Animações das peças"
              description="Desativa para um tabuleiro mais leve em computadores modestos."
              checked={settings.showAnimations}
              onChange={(value) => updateSettings({ showAnimations: value })}
            />
          </div>
        </section>

        {/* Dados */}
        <section className="card card-pad" aria-labelledby="data-title">
          <h2 id="data-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
            <Database className="h-4 w-4 text-ink-faint" aria-hidden="true" />
            Os teus dados
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            A aplicação não tem conta e não envia dados para servidores. As partidas, a sessão em curso e as
            preferências ficam no IndexedDB deste navegador.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="btn-secondary" onClick={() => void handleExport()}>
              <Download className="h-4 w-4" aria-hidden="true" />
              Exportar dados
            </button>
            <button type="button" className="btn-secondary" onClick={() => fileInputRef.current?.click()}>
              <FileUp className="h-4 w-4" aria-hidden="true" />
              Importar dados
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              aria-label="Escolher ficheiro de dados para importar"
              onChange={(event) => void handleImportFile(event)}
            />
            {!confirmErase && (
              <button type="button" className="btn-danger" onClick={() => setConfirmErase(true)}>
                <Trash2 className="h-4 w-4" aria-hidden="true" />
                Apagar dados
              </button>
            )}
          </div>

          {confirmErase && (
            <div
              className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-danger/30 bg-danger-soft px-4 py-3"
              role="alertdialog"
              aria-label="Confirmar eliminação de dados"
            >
              <p className="text-sm text-ink">Apagar todas as partidas, a sessão e as preferências deste dispositivo?</p>
              <div className="flex items-center gap-2">
                <button type="button" className="btn-danger" onClick={() => void handleErase()}>
                  Apagar tudo
                </button>
                <button type="button" className="btn-secondary" onClick={() => setConfirmErase(false)}>
                  Cancelar
                </button>
              </div>
            </div>
          )}

          <p className="mt-3 text-xs text-ink-faint">
            A importação adiciona ou atualiza partidas pelo identificador e não apaga as partidas existentes.
          </p>
        </section>

        {/* Aplicação offline (PWA) */}
        <section className="card card-pad" aria-labelledby="pwa-title">
          <h2 id="pwa-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
            <Smartphone className="h-4 w-4 text-ink-faint" aria-hidden="true" />
            Aplicação offline (PWA)
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Na versão instalada, a aplicação e o motor Stockfish ficam guardados em cache. Depois da primeira visita
            com rede, podes abrir o tabuleiro, as lições, as táticas e analisar partidas sem internet.
          </p>

          <ul className="mt-4 divide-y divide-line text-sm">
            <li className="flex items-center justify-between gap-3 py-2.5">
              <span className="flex items-center gap-2 text-ink-muted">
                {pwa.online ? (
                  <Wifi className="h-4 w-4 text-positive" aria-hidden="true" />
                ) : (
                  <WifiOff className="h-4 w-4 text-warn" aria-hidden="true" />
                )}
                Ligação
              </span>
              <PhaseBadge phase={pwa.online ? 'Online' : 'Offline'} tone={pwa.online ? 'positive' : 'warn'} />
            </li>
            <li className="flex items-center justify-between gap-3 py-2.5">
              <span className="text-ink-muted">Modo offline (service worker)</span>
              <PhaseBadge
                phase={pwa.serviceWorkerActive ? 'Ativo' : pwa.supported ? 'Inativo' : 'Não suportado'}
                tone={pwa.serviceWorkerActive ? 'positive' : 'neutral'}
              />
            </li>
          </ul>

          <div className="mt-4">
            {pwa.canInstall ? (
              <button type="button" className="btn-primary text-xs" onClick={() => void pwa.install()}>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Instalar aplicação
              </button>
            ) : (
              <p className="text-xs text-ink-faint">
                Para instalar, usa o menu do navegador (Instalar aplicação ou Adicionar ao ecrã principal). O botão de
                instalação aparece aqui quando o navegador o permite.
              </p>
            )}
            {!pwa.serviceWorkerActive && (
              <p className="mt-2 text-xs text-ink-faint">
                O modo offline só fica ativo na versão compilada (produção), depois de o service worker ser registado.
              </p>
            )}
          </div>
        </section>

        {/* Estado */}
        <section className="card card-pad" aria-labelledby="status-title">
          <h2 id="status-title" className="text-sm font-semibold text-ink">
            Estado da aplicação
          </h2>
          <ul className="mt-3 divide-y divide-line">
            {APP_STATUS.map((item) => (
              <li key={item.name} className="flex items-start justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink">{item.name}</p>
                  <p className="text-xs text-ink-muted">{item.detail}</p>
                </div>
                <PhaseBadge phase={item.status} tone={item.tone} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
