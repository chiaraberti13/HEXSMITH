import type { GlossaryId } from './glossary.ts';

/**
 * Guida allo Studio multi-livello. Dati dichiarativi: ogni modulo descrive uno
 * strumento reale del catalogo (`toolIds`) ed è collegato in modo bidirezionale a
 * uno scenario di simulazione (`simulationId`). I contenuti (bilingui, due livelli
 * Base/Avanzato, checklist, glossario) stanno nei cataloghi i18n
 * (`study.<id>.…`, `glossary.<id>.…`), non qui.
 *
 * Aggiungere un modulo = aggiungere una voce qui + i testi nei cataloghi + un
 * eventuale scenario corrispondente in `content/simulations.ts`.
 */

export type StudyLevel = 'base' | 'advanced';

export const STUDY_LEVELS: readonly StudyLevel[] = ['base', 'advanced'];

/** Sezioni testuali per livello (chiavi i18n `study.<id>.<level>.<section>`). */
export const STUDY_BASE_SECTIONS = [
  'goal',
  'how',
  'walkthrough',
  'mistakes',
] as const;

export const STUDY_ADV_SECTIONS = [
  'internals',
  'standards',
  'edge',
  'correlation',
  'limits',
] as const;

/** Sezioni rese come elenco puntato (contenuto separato da `\n`). */
export const STUDY_LIST_SECTIONS: readonly string[] = [
  'walkthrough',
  'mistakes',
  'edge',
];

export const STUDY_CHECKLIST_SECTIONS = [
  'pre',
  'during',
  'post',
  'donts',
] as const;

export interface StudyModule {
  /** Identificatore del modulo, es. 'jwt'. */
  id: string;
  /** Base i18n: `study.<id>.…`. */
  i18nBase: string;
  /** Scenario di simulazione collegato (bidirezionale). */
  simulationId: string;
  /** Operazioni del catalogo trattate dal modulo. */
  toolIds: readonly string[];
  /** Termini del glossario rilevanti (id in `content/glossary.ts`). */
  glossary: readonly GlossaryId[];
  /** Laboratori collegati (id in `content/labs.ts`; il laboratorio cita a sua volta il modulo). */
  labIds: readonly string[];
}

export const STUDY_MODULES: readonly StudyModule[] = [
  {
    id: 'http',
    i18nBase: 'study.http',
    simulationId: 'http',
    toolIds: ['http-inspect'],
    glossary: [
      'http-host',
      'http-framing',
      'http-method',
      'status-code',
      'request-header',
      'response-header',
      'content-type',
      'location-header',
      'cache-control',
      'redirect',
      'idempotency',
    ],
    labIds: ['http'],
  },
  {
    id: 'jwt',
    i18nBase: 'study.jwt',
    simulationId: 'jwt',
    toolIds: ['jwt-inspect'],
    glossary: [
      'jwt',
      'claim',
      'alg-none',
      'hs256',
      'exp',
      'signature-verification',
      'rs256',
      'jws',
      'bearer-token',
      'access-token',
      'refresh-token',
      'aud',
      'iss',
      'iat',
      'kid',
      'jwks',
    ],
    labIds: [],
  },
  {
    id: 'cookie',
    i18nBase: 'study.cookie',
    simulationId: 'cookie',
    toolIds: ['cookie-inspect'],
    glossary: [
      'secure',
      'httponly',
      'samesite',
      'host-prefix',
      'set-cookie',
      'session-cookie',
      'domain-attribute',
      'path-attribute',
    ],
    labIds: ['cookie'],
  },
  {
    id: 'csp',
    i18nBase: 'study.csp',
    simulationId: 'csp',
    toolIds: ['csp-analyze'],
    glossary: [
      'csp',
      'unsafe-inline',
      'nonce',
      'default-src',
      'script-src',
      'frame-ancestors',
      'object-src-none',
      'strict-dynamic',
      'report-uri',
      'unsafe-eval',
    ],
    labIds: [],
  },
  {
    id: 'cors',
    i18nBase: 'study.cors',
    simulationId: 'cors',
    toolIds: ['cors-analyze'],
    glossary: [
      'sop',
      'cors',
      'acao',
      'acac',
      'preflight',
      'origin-reflection',
      'origin-header',
      'acam',
      'acah',
      'simple-request',
      'null-origin',
      'vary-origin',
    ],
    labIds: [],
  },
  {
    id: 'encoding',
    i18nBase: 'study.encoding',
    simulationId: 'encoding',
    toolIds: ['base64-decode', 'url-decode', 'hex-decode'],
    glossary: [
      'base64',
      'percent-encoding',
      'hex',
      'canonicalization',
      'url-encoding',
      'html-entity',
      'base64url',
      'utf8',
      'double-encoding',
      'unicode-normalization',
    ],
    labIds: [],
  },
  {
    id: 'hashing',
    i18nBase: 'study.hashing',
    simulationId: 'hashing',
    toolIds: ['md5', 'sha-1', 'sha-256', 'sha-384', 'sha-512'],
    glossary: [
      'digest',
      'hash-collision',
      'preimage-resistance',
      'second-preimage',
      'md5',
      'sha256',
      'sha1',
      'checksum',
      'salt',
      'pepper',
      'kdf',
      'hmac',
      'symmetric-encryption',
      'asymmetric-encryption',
      'public-key',
      'private-key',
      'digital-signature',
      'ciphertext',
      'plaintext',
      'entropy',
      'encoding-vs-encryption',
    ],
    labIds: ['hashing', 'hmac'],
  },
];

export const STUDY_BY_ID: ReadonlyMap<string, StudyModule> = new Map(
  STUDY_MODULES.map((module) => [module.id, module]),
);

export const STUDY_BY_SIMULATION: ReadonlyMap<string, StudyModule> = new Map(
  STUDY_MODULES.map((module) => [module.simulationId, module]),
);
