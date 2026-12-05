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
  /** Categoria per i filtri della pagina Glossario (chiave i18n `glossary.cat.<categoria>`). */
  category: GlossaryCategory;
}

export const GLOSSARY_CATEGORIES = [
  'hashing',
  'http',
  'token',
  'cookie',
  'csp',
  'cors',
  'encoding',
] as const;
export type GlossaryCategory = (typeof GLOSSARY_CATEGORIES)[number];

const CATEGORY_OF: Readonly<Record<string, GlossaryCategory>> = {
  digest: 'hashing',
  'hash-collision': 'hashing',
  'http-host': 'http',
  'http-framing': 'http',
  jwt: 'token',
  claim: 'token',
  'alg-none': 'token',
  hs256: 'token',
  exp: 'token',
  'signature-verification': 'token',
  secure: 'cookie',
  httponly: 'cookie',
  samesite: 'cookie',
  'host-prefix': 'cookie',
  csp: 'csp',
  'unsafe-inline': 'csp',
  nonce: 'csp',
  'default-src': 'csp',
  sop: 'cors',
  cors: 'cors',
  acao: 'cors',
  acac: 'cors',
  preflight: 'cors',
  'origin-reflection': 'cors',
  base64: 'encoding',
  'percent-encoding': 'encoding',
  hex: 'encoding',
  canonicalization: 'encoding',
};

const IDS = [
  'digest',
  'hash-collision',
  'http-host',
  'http-framing',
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
  'sop',
  'cors',
  'acao',
  'acac',
  'preflight',
  'origin-reflection',
  'base64',
  'percent-encoding',
  'hex',
  'canonicalization',
] as const;

export type GlossaryId = (typeof IDS)[number];

export const GLOSSARY: readonly GlossaryTerm[] = IDS.map((id) => ({
  id,
  i18nBase: `glossary.${id}`,
  category: CATEGORY_OF[id] ?? 'token',
}));

export const GLOSSARY_BY_ID: ReadonlyMap<string, GlossaryTerm> = new Map(
  GLOSSARY.map((term) => [term.id, term]),
);
