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
    <header className="wf-pagehead">
      <p className="wf-eyebrow">{eyebrow}</p>
      <h2 className="wf-pagehead__title">{title}</h2>
      {subtitle ? <p className="wf-pagehead__sub">{subtitle}</p> : null}
    </header>
  );
}
