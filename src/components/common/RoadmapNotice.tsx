import { Info } from 'lucide-react';

type RoadmapNoticeProps = {
  phase: string;
  title: string;
  description: string;
  items?: string[];
};

/**
 * Aviso honesto para secções ainda não implementadas.
 * Não cria botões nem funcionalidades simuladas.
 */
export function RoadmapNotice({ phase, title, description, items }: RoadmapNoticeProps) {
  return (
    <section className="rounded-2xl border border-info/25 bg-info-soft p-5 sm:p-6" aria-label="Estado da funcionalidade">
      <div className="flex items-start gap-3">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-info" aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wider text-info uppercase">{phase}</p>
          <h2 className="mt-1 text-base font-semibold text-ink">{title}</h2>
          <p className="mt-1.5 text-sm text-ink-muted">{description}</p>
          {items && items.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
              {items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-info" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
