import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  /** Lucide icon component rendered as a decorative glyph. */
  icon: LucideIcon;
  /** Primary line: what is empty, stated plainly. */
  title: string;
  /** Optional secondary line: a hint on what to try next. */
  hint?: string;
}

/**
 * Stato vuoto coerente: un blocco centrato con icona decorativa, un titolo e un
 * suggerimento opzionale. È puro e i18n-agnostico (riceve stringhe già tradotte),
 * così la stessa resa vale per ricerca, glossario e qualsiasi vista "nessun
 * risultato". `role="status"` annuncia il cambiamento alle tecnologie assistive;
 * l'icona è `aria-hidden` perché il significato è già nel testo.
 */
export function EmptyState({ icon: Icon, title, hint }: EmptyStateProps) {
  return (
    <div className="wf-empty" role="status">
      <Icon className="wf-empty__icon" aria-hidden="true" />
      <p className="wf-empty__title">{title}</p>
      {hint ? <p className="wf-empty__hint">{hint}</p> : null}
    </div>
  );
}
