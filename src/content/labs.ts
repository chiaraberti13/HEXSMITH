import type { GlossaryId } from './glossary.ts';

/**
 * Catalogo dei laboratori: esperimenti controllati su un solo concetto (vedi
 * docs/LEARNING_MODEL.md). Dati dichiarativi; i testi stanno nei cataloghi i18n
 * (`lab.<id>.…`). Un laboratorio collegato a un modulo di studio è citato anche dal
 * modulo (`labIds`): il test di integrità del catalogo verifica la bidirezionalità.
 */
export interface LabDef {
  id: string;
  /** Base i18n: `lab.<id>.…`. */
  i18nBase: string;
  /** Modulo di studio collegato (assente per i laboratori senza modulo dedicato). */
  moduleId?: string;
  /** Operazioni del catalogo strumenti usate o richiamate dal laboratorio. */
  toolIds: readonly string[];
  glossary: readonly GlossaryId[];
}

export const LABS: readonly LabDef[] = [
  {
    id: 'cookie',
    i18nBase: 'lab.cookie',
    moduleId: 'cookie',
    toolIds: ['cookie-inspect'],
    glossary: ['secure', 'httponly', 'samesite', 'host-prefix'],
  },
  {
    id: 'http',
    i18nBase: 'lab.http',
    moduleId: 'http',
    toolIds: ['http-inspect'],
    glossary: ['http-host', 'http-framing'],
  },
  {
    id: 'hashing',
    i18nBase: 'lab.hashing',
    moduleId: 'hashing',
    toolIds: ['sha-256'],
    glossary: ['digest', 'hash-collision'],
  },
  {
    id: 'hmac',
    i18nBase: 'lab.hmac',
    moduleId: 'hashing',
    toolIds: [],
    glossary: ['digest'],
  },
  {
    id: 'terminal',
    i18nBase: 'lab.term',
    toolIds: ['sha-256', 'md5'],
    glossary: [
      'dns',
      'a-record',
      'cname',
      'txt-record',
      'dns-resolver',
      'ttl-dns',
      'tls',
      'tls-handshake',
      'certificate',
      'ca',
      'chain-of-trust',
      'sni',
      'cipher-suite',
      'self-signed',
      'x509',
      'san',
    ],
  },
  {
    id: 'flow',
    i18nBase: 'lab.flow',
    toolIds: ['http-inspect'],
    glossary: [],
  },
  {
    id: 'access',
    i18nBase: 'lab.access',
    toolIds: [],
    glossary: [
      'access-control',
      'idor',
      'bola',
      'authorization-vs-authentication',
    ],
  },
  {
    id: 'artifact',
    i18nBase: 'lab.artifact',
    toolIds: ['sha-256', 'md5'],
    glossary: ['hex', 'digest', 'sha256', 'md5', 'checksum'],
  },
  {
    id: 'websec',
    i18nBase: 'lab.websec',
    toolIds: [],
    glossary: [
      'xss',
      'output-encoding',
      'html-entity',
      'csp',
      'unsafe-inline',
      'script-src',
      'nonce',
    ],
  },
  {
    id: 'sqli',
    i18nBase: 'lab.sqli',
    toolIds: [],
    glossary: ['sqli', 'parameterized-query'],
  },
  {
    id: 'csrf',
    i18nBase: 'lab.csrf',
    toolIds: [],
    glossary: [
      'csrf',
      'synchronizer-token',
      'samesite',
      'session-cookie',
      'origin-header',
    ],
  },
  {
    id: 'traffic',
    i18nBase: 'lab.traffic',
    toolIds: [],
    glossary: [
      'dns',
      'a-record',
      'sni',
      'tls',
      'tls-handshake',
      'http-host',
      'dns-cache',
      'tls-record',
      'application-data',
    ],
  },
  {
    id: 'proxy',
    i18nBase: 'lab.proxy',
    toolIds: [],
    glossary: [
      'sqli',
      'percent-encoding',
      'double-encoding',
      'canonicalization',
      'waf',
      'signature-detection',
      'defense-in-depth',
      'false-positive',
    ],
  },
  {
    id: 'playground',
    i18nBase: 'lab.playground',
    toolIds: [],
    glossary: [],
  },
];

export const LAB_BY_ID: ReadonlyMap<string, LabDef> = new Map(
  LABS.map((lab) => [lab.id, lab]),
);
