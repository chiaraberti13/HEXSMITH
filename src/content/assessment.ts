import type { GlossaryId } from './glossary.ts';

/**
 * Verifica (autovalutazione): esercizi scenario-based sui moduli di studio. Dati
 * dichiarativi; testi bilingui nei cataloghi i18n: `assess.<id>.q` (domanda con
 * evidenza sintetica), `assess.<id>.o<n>` (opzioni) e `assess.<id>.w<n>` (perché
 * l'opzione è giusta o sbagliata: ogni distrattore ha una spiegazione).
 *
 * Gli esercizi premiano il ragionamento sulle evidenze, inclusa la risposta "dati
 * insufficienti" quando è quella corretta (`kind: 'uncertainty'`). Solo dati sintetici.
 */
export type AssessmentKind =
  'concept' | 'evidence' | 'decision' | 'uncertainty';
export type AssessmentLevel = 'base' | 'advanced';

export const ASSESSMENT_OPTIONS = 4;

export interface AssessmentItem {
  id: string;
  /** Modulo di studio verificato (la Guida rimanda qui e viceversa). */
  moduleId: string;
  level: AssessmentLevel;
  kind: AssessmentKind;
  /** Indice (0-based) dell'unica risposta corretta. */
  correct: number;
  glossary: readonly GlossaryId[];
}

export const ASSESSMENT_ITEMS: readonly AssessmentItem[] = [
  {
    id: 'hashing-trust',
    moduleId: 'hashing',
    level: 'base',
    kind: 'uncertainty',
    correct: 2,
    glossary: ['digest'],
  },
  {
    id: 'hashing-collision',
    moduleId: 'hashing',
    level: 'advanced',
    kind: 'decision',
    correct: 0,
    glossary: ['hash-collision'],
  },
  {
    id: 'http-host',
    moduleId: 'http',
    level: 'base',
    kind: 'evidence',
    correct: 3,
    glossary: ['http-host'],
  },
  {
    id: 'http-framing',
    moduleId: 'http',
    level: 'advanced',
    kind: 'uncertainty',
    correct: 1,
    glossary: ['http-framing'],
  },
  {
    id: 'cookie-httponly',
    moduleId: 'cookie',
    level: 'base',
    kind: 'evidence',
    correct: 1,
    glossary: ['httponly'],
  },
  {
    id: 'cookie-secure',
    moduleId: 'cookie',
    level: 'base',
    kind: 'decision',
    correct: 3,
    glossary: ['secure'],
  },
  {
    id: 'cookie-lax-post',
    moduleId: 'cookie',
    level: 'advanced',
    kind: 'decision',
    correct: 0,
    glossary: ['samesite'],
  },
  {
    id: 'cookie-host-limits',
    moduleId: 'cookie',
    level: 'advanced',
    kind: 'uncertainty',
    correct: 2,
    glossary: ['host-prefix'],
  },
  {
    id: 'jwt-alg-none',
    moduleId: 'jwt',
    level: 'base',
    kind: 'evidence',
    correct: 3,
    glossary: ['alg-none'],
  },
  {
    id: 'jwt-decode-not-verify',
    moduleId: 'jwt',
    level: 'base',
    kind: 'evidence',
    correct: 1,
    glossary: ['signature-verification'],
  },
  {
    id: 'jwt-expired-ok',
    moduleId: 'jwt',
    level: 'advanced',
    kind: 'uncertainty',
    correct: 2,
    glossary: ['exp'],
  },
  {
    id: 'csp-unsafe-inline',
    moduleId: 'csp',
    level: 'base',
    kind: 'evidence',
    correct: 0,
    glossary: ['unsafe-inline'],
  },
  {
    id: 'csp-nonce',
    moduleId: 'csp',
    level: 'base',
    kind: 'decision',
    correct: 0,
    glossary: ['nonce'],
  },
  {
    id: 'csp-redirect',
    moduleId: 'csp',
    level: 'advanced',
    kind: 'uncertainty',
    correct: 2,
    glossary: ['csp'],
  },
  {
    id: 'cors-sop-default',
    moduleId: 'cors',
    level: 'base',
    kind: 'evidence',
    correct: 1,
    glossary: ['sop'],
  },
  {
    id: 'cors-reflection',
    moduleId: 'cors',
    level: 'base',
    kind: 'evidence',
    correct: 3,
    glossary: ['origin-reflection'],
  },
  {
    id: 'cors-wildcard-scope',
    moduleId: 'cors',
    level: 'advanced',
    kind: 'uncertainty',
    correct: 1,
    glossary: ['acao'],
  },
  {
    id: 'encoding-base64',
    moduleId: 'encoding',
    level: 'base',
    kind: 'evidence',
    correct: 0,
    glossary: ['base64'],
  },
  {
    id: 'encoding-double',
    moduleId: 'encoding',
    level: 'base',
    kind: 'evidence',
    correct: 3,
    glossary: ['percent-encoding'],
  },
  {
    id: 'encoding-canonical',
    moduleId: 'encoding',
    level: 'advanced',
    kind: 'decision',
    correct: 2,
    glossary: ['canonicalization'],
  },
];

export const ASSESSMENT_BY_ID: ReadonlyMap<string, AssessmentItem> = new Map(
  ASSESSMENT_ITEMS.map((item) => [item.id, item]),
);

export const ASSESSMENT_BY_MODULE: ReadonlyMap<
  string,
  readonly AssessmentItem[]
> = ASSESSMENT_ITEMS.reduce((map, item) => {
  map.set(item.moduleId, [...(map.get(item.moduleId) ?? []), item]);
  return map;
}, new Map<string, readonly AssessmentItem[]>());

/** Esito di un tentativo: solo id, correttezza e data (nessun dato sensibile). */
export interface AssessmentAttempt {
  correct: boolean;
  /** Data ISO (solo giorno). */
  at: string;
}

export interface AssessmentSummary {
  answered: number;
  correct: number;
  total: number;
}

export function summarize(
  items: readonly AssessmentItem[],
  attempts: Readonly<Record<string, AssessmentAttempt>>,
): AssessmentSummary {
  let answered = 0;
  let correct = 0;
  for (const item of items) {
    const attempt = attempts[item.id];
    if (!attempt) continue;
    answered += 1;
    if (attempt.correct) correct += 1;
  }
  return { answered, correct, total: items.length };
}
