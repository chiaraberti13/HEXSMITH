/**
 * Glossario contestuale della Guida allo Studio. Dati dichiarativi: ogni termine
 * porta solo un id e la base i18n; le definizioni (bilingui) stanno nei cataloghi
 * (`glossary.<id>.{term,def}`). Nessun contenuto reale/sensibile: solo concetti.
 */
export interface GlossaryTerm {
  /** Identificatore unico del termine. */
  id: string;
  /** Base i18n: `glossary.<id>.{term,def}`. */
  i18nBase: string;
}

const IDS = [
  'jwt',
  'claim',
  'alg-none',
  'hs256',
  'exp',
  'signature-verification',
  'secure',
  'httponly',
  'samesite',
  'host-prefix',
  'csp',
  'unsafe-inline',
  'nonce',
  'default-src',
  'base64',
  'percent-encoding',
  'hex',
  'canonicalization',
] as const;

export type GlossaryId = (typeof IDS)[number];

export const GLOSSARY: readonly GlossaryTerm[] = IDS.map((id) => ({
  id,
  i18nBase: `glossary.${id}`,
}));

export const GLOSSARY_BY_ID: ReadonlyMap<string, GlossaryTerm> = new Map(
  GLOSSARY.map((term) => [term.id, term]),
);
