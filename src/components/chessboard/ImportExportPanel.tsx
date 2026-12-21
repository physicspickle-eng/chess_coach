import { useEffect, useRef, useState } from 'react';
import { Copy, Download, FileDown, FileUp, X } from 'lucide-react';
import { copyText, downloadTextFile } from '../../utils/clipboard';

type ImportExportPanelProps = {
  fen: string;
  pgn: string;
  hasMoves: boolean;
  /** Aplica um FEN válido. Devolve uma mensagem de erro, ou null se aceite. */
  onImportFen: (fen: string) => string | null;
  /** Aplica um PGN. Devolve uma mensagem de erro, ou null se aceite. */
  onImportPgn: (pgn: string) => string | null;
};

type Feedback = { kind: 'ok' | 'error'; text: string };

/** Painel para importar/exportar a posição atual em FEN e PGN (tudo local, sem rede). */
export function ImportExportPanel({ fen, pgn, hasMoves, onImportFen, onImportPgn }: ImportExportPanelProps) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const notify = (next: Feedback) => {
    setFeedback(next);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setFeedback(null), 3500);
  };

  const handleCopy = async (value: string, label: string) => {
    const ok = await copyText(value);
    notify(ok ? { kind: 'ok', text: `${label} copiado para a área de transferência.` } : { kind: 'error', text: 'Não foi possível copiar.' });
  };

  const handleDownloadPgn = () => {
    downloadTextFile('partida.pgn', pgn, 'application/x-chess-pgn');
    notify({ kind: 'ok', text: 'Ficheiro partida.pgn descarregado.' });
  };

  const handleImportFen = () => {
    const error = onImportFen(text);
    if (error) {
      notify({ kind: 'error', text: error });
      return;
    }
    notify({ kind: 'ok', text: 'Posição FEN carregada no tabuleiro.' });
    setOpen(false);
    setText('');
  };

  const handleImportPgn = () => {
    const error = onImportPgn(text);
    if (error) {
      notify({ kind: 'error', text: error });
      return;
    }
    notify({ kind: 'ok', text: 'Partida PGN carregada no tabuleiro.' });
    setOpen(false);
    setText('');
  };

  return (
    <section className="card card-pad" aria-label="Importar e exportar">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-ink">Importar / Exportar</h2>
        <button
          type="button"
          className="btn-ghost px-2 py-1 text-xs"
          aria-expanded={open}
          aria-controls="import-export-area"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Fechar
            </>
          ) : (
            <>
              <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
              Importar FEN ou PGN
            </>
          )}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="btn-secondary text-xs" onClick={() => handleCopy(fen, 'FEN')}>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          Copiar FEN
        </button>
        <button type="button" className="btn-secondary text-xs" onClick={() => handleCopy(pgn, 'PGN')} disabled={!hasMoves}>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          Copiar PGN
        </button>
        <button type="button" className="btn-secondary text-xs" onClick={handleDownloadPgn} disabled={!hasMoves}>
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          Descarregar PGN
        </button>
      </div>

      {open && (
        <div id="import-export-area" className="mt-4 space-y-3 border-t border-line pt-4">
          <label htmlFor="import-text" className="block text-xs font-medium text-ink-muted">
            Cola aqui um FEN (posição) ou um PGN (partida)
          </label>
          <textarea
            id="import-text"
            className="input min-h-[96px] resize-y font-mono text-xs leading-relaxed"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={'Ex.: rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1\nou [Event "..."] 1. e4 e5 2. Nf3 ...'}
            spellCheck={false}
          />
          <p className="text-xs text-ink-faint">
            Carregar um FEN ou PGN substitui a partida atual no tabuleiro. As partidas guardadas no histórico não
            são alteradas.
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-primary text-xs" onClick={handleImportFen} disabled={!text.trim()}>
              <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
              Carregar FEN
            </button>
            <button type="button" className="btn-secondary text-xs" onClick={handleImportPgn} disabled={!text.trim()}>
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              Carregar PGN
            </button>
          </div>
        </div>
      )}

      {feedback && (
        <p
          role={feedback.kind === 'error' ? 'alert' : 'status'}
          className={`mt-3 rounded-lg border px-3 py-2 text-xs ${
            feedback.kind === 'error'
              ? 'border-danger/30 bg-danger-soft text-danger'
              : 'border-positive/25 bg-positive-soft text-positive'
          }`}
        >
          {feedback.text}
        </p>
      )}
    </section>
  );
}
