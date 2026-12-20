interface PageHeaderProps {
  /** Occhiello (prodotto/sezione), es. «Hexsmith». */
  eyebrow: string;
  /** Titolo della pagina (H2 nel tabpanel). */
  title: string;
  /** Sottotitolo descrittivo opzionale. */
  subtitle?: string;
}

/**
 * Intestazione di pagina coerente in tutte le sezioni (occhiello + titolo +
 * sottotitolo), nello stile del design system Studio. Solo presentazione:
 * nessuno stato, nessun effetto collaterale.
 */
export function PageHeader({ eyebrow, title, subtitle }: PageHeaderProps) {
  return (
    <header className="ds-page-head wf-pagehead">
      <p className="ds-eyebrow">{eyebrow}</p>
      <h1 className="ds-h1">{title}</h1>
      {subtitle ? <p className="ds-lead">{subtitle}</p> : null}
    </header>
  );
}
