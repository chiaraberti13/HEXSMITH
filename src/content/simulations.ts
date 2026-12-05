import { base64Encode } from '../lib/base64.ts';
import { textToBytes } from '../core/index.ts';

/**
 * Simulazioni pratiche guidate: casi realistici con dati SOLO sintetici (domini
 * riservati `.example`, IP RFC 5737) su cui l'utente prova gli strumenti reali di
 * Hexsmith e impara cosa osservare, cosa significa, cosa NON può concludere e quale
 * azione intraprendere. Ogni caso ESEGUE un'operazione vera del catalogo
 * (`opId`) sull'input: niente rete, niente file, niente link aperti.
 *
 * Dati dichiarativi: aggiungere un caso = aggiungere una voce qui + i testi nei
 * cataloghi i18n (`sim.<scenario>.<caso>.{title,observe,meaning,cannot,action}`).
 */

export type SimDifficulty = 'intro' | 'practitioner' | 'advanced';

/** Esito didattico del caso: corretto, pericoloso o ambiguo (da verificare altrove). */
export type SimVerdict = 'correct' | 'dangerous' | 'ambiguous';

export interface SimulationCase {
  /** Identificatore unico tra tutti i casi. */
  id: string;
  /** Base i18n: `sim.<scenario>.<caso>.{title,observe,meaning,cannot,action}`. */
  i18nBase: string;
  difficulty: SimDifficulty;
  verdict: SimVerdict;
  /** Operazione del catalogo eseguita sull'input. */
  opId: string;
  /** Parametri espliciti dell'operazione (altrimenti i default del catalogo). */
  params?: Record<string, unknown>;
  /** Input sintetico caricato nello strumento. */
  input: string;
}

export interface Simulation {
  /** Identificatore dello scenario, es. 'jwt'. */
  id: string;
  /** Base i18n: `sim.<id>.{label,intro}`. */
  i18nBase: string;
  cases: SimulationCase[];
}

export const SIM_DIFFICULTIES: readonly SimDifficulty[] = [
  'intro',
  'practitioner',
  'advanced',
];

export const SIM_VERDICTS: readonly SimVerdict[] = [
  'correct',
  'dangerous',
  'ambiguous',
];

// --- costruttori di token JWT sintetici (nessun segreto reale) ---
const b64u = (value: unknown): string =>
  base64Encode(textToBytes(JSON.stringify(value)), { urlSafe: true });

/** JWT sintetico; la firma è un segnaposto inerte, non una firma reale. */
function jwt(
  header: unknown,
  payload: unknown,
  signature = 'c2lnbmF0dXJl',
): string {
  return `${b64u(header)}.${b64u(payload)}.${signature}`;
}

const JWT_STANDARD = jwt(
  { alg: 'HS256', typ: 'JWT' },
  {
    iss: 'https://auth.example',
    sub: 'user-001',
    name: 'Alex Example',
    iat: 1700000000,
    exp: 4102444800, // anno 2100: non scaduto
  },
);

const JWT_ALG_NONE = jwt(
  { alg: 'none', typ: 'JWT' },
  { sub: 'admin', role: 'admin' },
  '',
);

const JWT_EXPIRED = jwt(
  { alg: 'HS256', typ: 'JWT' },
  { iss: 'https://auth.example', sub: 'user-001', exp: 1000000000 }, // 2001: scaduto
);

export const SIMULATIONS: readonly Simulation[] = [
  {
    id: 'http',
    i18nBase: 'sim.http',
    cases: [
      {
        id: 'http-normal',
        i18nBase: 'sim.http.normal',
        difficulty: 'intro',
        verdict: 'correct',
        opId: 'http-inspect',
        input: 'GET /account HTTP/1.1\nHost: portal.example',
      },
      {
        id: 'http-duplicate',
        i18nBase: 'sim.http.duplicate',
        difficulty: 'practitioner',
        verdict: 'dangerous',
        opId: 'http-inspect',
        input:
          'GET /account HTTP/1.1\nHost: portal.example\nHost: other.example',
      },
      {
        id: 'http-missing',
        i18nBase: 'sim.http.missing',
        difficulty: 'advanced',
        verdict: 'ambiguous',
        opId: 'http-inspect',
        input: 'GET /account HTTP/1.1',
      },
    ],
  },
  {
    id: 'jwt',
    i18nBase: 'sim.jwt',
    cases: [
      {
        id: 'jwt-standard',
        i18nBase: 'sim.jwt.standard',
        difficulty: 'intro',
        verdict: 'correct',
        opId: 'jwt-inspect',
        input: JWT_STANDARD,
      },
      {
        id: 'jwt-alg-none',
        i18nBase: 'sim.jwt.algNone',
        difficulty: 'practitioner',
        verdict: 'dangerous',
        opId: 'jwt-inspect',
        input: JWT_ALG_NONE,
      },
      {
        id: 'jwt-expired',
        i18nBase: 'sim.jwt.expired',
        difficulty: 'practitioner',
        verdict: 'ambiguous',
        opId: 'jwt-inspect',
        input: JWT_EXPIRED,
      },
    ],
  },
  {
    id: 'cookie',
    i18nBase: 'sim.cookie',
    cases: [
      {
        id: 'cookie-hardened',
        i18nBase: 'sim.cookie.hardened',
        difficulty: 'intro',
        verdict: 'correct',
        opId: 'cookie-inspect',
        input:
          '__Host-session=9f1c0a; Path=/; Secure; HttpOnly; SameSite=Strict',
      },
      {
        id: 'cookie-insecure',
        i18nBase: 'sim.cookie.insecure',
        difficulty: 'intro',
        verdict: 'dangerous',
        opId: 'cookie-inspect',
        input: 'session=9f1c0a; Path=/',
      },
      {
        id: 'cookie-samesite-none',
        i18nBase: 'sim.cookie.samesiteNone',
        difficulty: 'practitioner',
        verdict: 'ambiguous',
        opId: 'cookie-inspect',
        input: 'track=1; Secure; SameSite=None; Domain=app.example',
      },
    ],
  },
  {
    id: 'csp',
    i18nBase: 'sim.csp',
    cases: [
      {
        id: 'csp-strict',
        i18nBase: 'sim.csp.strict',
        difficulty: 'intro',
        verdict: 'correct',
        opId: 'csp-analyze',
        input: "default-src 'self'; object-src 'none'; base-uri 'none'",
      },
      {
        id: 'csp-unsafe-inline',
        i18nBase: 'sim.csp.unsafeInline',
        difficulty: 'practitioner',
        verdict: 'dangerous',
        opId: 'csp-analyze',
        input: "default-src 'self'; script-src 'self' 'unsafe-inline'",
      },
      {
        id: 'csp-wildcard-img',
        i18nBase: 'sim.csp.wildcardImg',
        difficulty: 'advanced',
        verdict: 'ambiguous',
        opId: 'csp-analyze',
        input: "default-src 'self'; object-src 'none'; img-src *",
      },
    ],
  },
  {
    id: 'cors',
    i18nBase: 'sim.cors',
    cases: [
      {
        id: 'cors-allowlist',
        i18nBase: 'sim.cors.allowlist',
        difficulty: 'intro',
        verdict: 'correct',
        opId: 'cors-analyze',
        input:
          'Access-Control-Allow-Origin: https://partner.example\nAccess-Control-Allow-Credentials: true\nVary: Origin',
      },
      {
        id: 'cors-reflect',
        i18nBase: 'sim.cors.reflect',
        difficulty: 'practitioner',
        verdict: 'dangerous',
        opId: 'cors-analyze',
        input:
          'Origin: https://attacker.example\nAccess-Control-Allow-Origin: https://attacker.example\nAccess-Control-Allow-Credentials: true',
      },
      {
        id: 'cors-wildcard',
        i18nBase: 'sim.cors.wildcard',
        difficulty: 'advanced',
        verdict: 'ambiguous',
        opId: 'cors-analyze',
        input: 'Origin: https://app.example\nAccess-Control-Allow-Origin: *',
      },
    ],
  },
  {
    id: 'encoding',
    i18nBase: 'sim.encoding',
    cases: [
      {
        id: 'encoding-base64-benign',
        i18nBase: 'sim.encoding.base64Benign',
        difficulty: 'intro',
        verdict: 'correct',
        opId: 'base64-decode',
        params: { urlSafe: false },
        input: 'Y2lhbyBkYSBIZXhzbWl0aA==',
      },
      {
        id: 'encoding-double-url',
        i18nBase: 'sim.encoding.doubleUrl',
        difficulty: 'practitioner',
        verdict: 'dangerous',
        opId: 'url-decode',
        params: { double: true },
        input: '%252e%252e%252f%252e%252e%252fetc%252fpasswd',
      },
      {
        id: 'encoding-hex-ambiguous',
        i18nBase: 'sim.encoding.hexAmbiguous',
        difficulty: 'advanced',
        verdict: 'ambiguous',
        opId: 'hex-decode',
        input: '6465616462656566',
      },
    ],
  },
  {
    id: 'hashing',
    i18nBase: 'sim.hashing',
    cases: [
      {
        id: 'hashing-baseline',
        i18nBase: 'sim.hashing.baseline',
        difficulty: 'intro',
        verdict: 'correct',
        opId: 'sha-256',
        input: 'invoice-demo-v1',
      },
      {
        id: 'hashing-legacy',
        i18nBase: 'sim.hashing.legacy',
        difficulty: 'practitioner',
        verdict: 'dangerous',
        opId: 'md5',
        input: 'invoice-demo-v1',
      },
      {
        id: 'hashing-untrusted',
        i18nBase: 'sim.hashing.untrusted',
        difficulty: 'advanced',
        verdict: 'ambiguous',
        opId: 'sha-256',
        input: 'invoice-demo-v2',
      },
    ],
  },
];

export const ALL_SIMULATION_CASES: readonly SimulationCase[] =
  SIMULATIONS.flatMap((scenario) => scenario.cases);

export const SIMULATION_BY_ID: ReadonlyMap<string, Simulation> = new Map(
  SIMULATIONS.map((scenario) => [scenario.id, scenario]),
);
