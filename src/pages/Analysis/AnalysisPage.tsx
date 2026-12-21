import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PageHeader } from '../../components/common/PageHeader';
import { PositionAnalysisPanel } from '../../components/engine/PositionAnalysisPanel';
import { GameReviewPanel } from '../../components/analysis/GameReviewPanel';

export function AnalysisPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Analisar"
        title="Análise de posições e partidas"
        subtitle="Avaliação real do motor Stockfish para uma posição FEN e revisão movimento a movimento das partidas guardadas, com classificação de erros e precisão. Tudo corre neste dispositivo."
      />

      <div className="space-y-6">
        <PositionAnalysisPanel />
        <GameReviewPanel />

        <section className="card card-pad" aria-labelledby="available-now-title">
          <h2 id="available-now-title" className="text-sm font-semibold text-ink">
            Outras ferramentas
          </h2>
          <p className="mt-1.5 text-sm text-ink-muted">
            Podes jogar contra o Stockfish no tabuleiro, tratar posições FEN ou partidas PGN e treinar táticas com
            exercícios e revisão espaçada.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/jogar" className="btn-secondary">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Abrir o tabuleiro
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/taticas" className="btn-secondary">
              Treinar táticas
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
