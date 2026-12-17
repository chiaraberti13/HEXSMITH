import { STUDY_MODULES } from './study.ts';
import { LABS } from './labs.ts';

/**
 * Registro delle referenze a standard (QA-FORM-04 / EV-07).
 *
 * Fonte dichiarativa unica degli standard citati nei contenuti: ogni voce riporta
 * un identificatore autorevole (fatto verificabile: numero RFC, ID CWE, codice
 * OWASP), il *claim* che la referenza sostiene nei nostri materiali, le famiglie
 * di contenuti che la citano e, dove verificabile, l'URL canonico.
 *
 * Verifica in rete (2026-12-17). Gli host ufficiali degli standard sono stati
 * aperti e ogni URL controllato per stato HTTP 200 e corrispondenza del titolo:
 *  - 12 RFC su www.rfc-editor.org (più RFC 6265bis come draft IETF su
 *    datatracker.ietf.org), titoli combacianti;
 *  - 10 CWE su cwe.mitre.org (catalogo 5.1), titoli combacianti;
 *  - CSP Level 3 (w3.org) e Fetch Standard (whatwg.org), titoli combacianti.
 * OWASP: owasp.org risponde 403 «Vercel Security Checkpoint» (anti-bot lato
 * sito) a ogni client automatico, quindi l'URL canonico non è verificabile
 * tramite owasp.org direttamente. La verifica è fatta sulla **fonte ufficiale
 * OWASP su GitHub**, che pubblica lo stesso contenuto:
 *  - `API1:2023` confermato nel repo `OWASP/API-Security` (titolo combaciante);
 *  - le 4 citazioni del Top 10 sono state **migrate all'edizione 2025** (il Top
 *    10 2021 è ufficialmente superato, cfr. README `OWASP/Top10`). Ogni capitolo
 *    è stato confermato sul branch `gh-pages` del repo `OWASP/Top10`
 *    (`raw.githubusercontent.com/OWASP/Top10/gh-pages/2025/...`, HTTP 200,
 *    intestazione «A0x:2025 …» combaciante) e l'URL canonico punta a
 *    owasp.org/Top10/2025/. La rinumerazione 2021→2025: Broken Access Control
 *    A01→A01, Cryptographic Failures A02→A04, Injection A03→A05, Security
 *    Misconfiguration A05→A02. Gli `id` interni restano stabili.
 * Tutte le 29 referenze portano ora `verifiedOn`. Non si dichiara verificato
 * ciò che non lo è.
 * Un RFC è immutabile (il numero è la versione); CWE espone la versione di
 * catalogo; CSP3 è un Working Draft e Fetch un Living Standard (senza versione
 * puntuale), perciò si registra la data di verifica.
 */

export type ReferenceKind = 'rfc' | 'cwe' | 'owasp' | 'owasp-api' | 'spec';

/** Data della verifica in rete degli URL (ISO). */
const VERIFIED_ON = '2026-12-17';

/**
 * Famiglie di contenuti che possono citare una referenza: moduli di studio e
 * laboratori del catalogo, più le aree di contenuto senza modulo di studio
 * dedicato (contesti XSS e payload pack).
 */
export const EXTRA_FAMILIES = ['xss', 'payloads'] as const;

export const KNOWN_FAMILIES: ReadonlySet<string> = new Set<string>([
  ...STUDY_MODULES.map((m) => m.id),
  ...LABS.map((l) => l.id),
  ...EXTRA_FAMILIES,
]);

export interface StandardReference {
  /** Id stabile interno. */
  id: string;
  kind: ReferenceKind;
  /** Codice autorevole: «RFC 4648», «CWE-79», «A05:2025», «API1:2023». */
  code: string;
  /** Titolo breve e fattuale dello standard. */
  title: string;
  /** Cosa sostiene la referenza nei nostri contenuti. */
  claim: string;
  /** Famiglie di contenuti che la citano (devono stare in KNOWN_FAMILIES). */
  families: readonly string[];
  /** URL canonico della fonte. */
  url: string;
  /** Data (ISO) in cui l'URL è stato verificato in rete (200 + titolo). */
  verifiedOn?: string;
  /** true quando la fonte blocca la verifica automatica (muro anti-bot). */
  verificationBlocked?: boolean;
}

export const REFERENCES: readonly StandardReference[] = [
  // — Rappresentazione e trasformazione dei dati —
  {
    id: 'rfc4648',
    kind: 'rfc',
    code: 'RFC 4648',
    title: 'The Base16, Base32, and Base64 Data Encodings',
    claim: 'Alfabeti e padding di Base64/Base64URL e Base16 (hex).',
    families: ['encoding'],
    url: 'https://www.rfc-editor.org/rfc/rfc4648',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'rfc3986',
    kind: 'rfc',
    code: 'RFC 3986',
    title: 'Uniform Resource Identifier (URI): Generic Syntax',
    claim:
      'Percent-encoding, caratteri riservati e canonicalizzazione degli URI.',
    families: ['encoding', 'http'],
    url: 'https://www.rfc-editor.org/rfc/rfc3986',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'cwe116',
    kind: 'cwe',
    code: 'CWE-116',
    title: 'Improper Encoding or Escaping of Output',
    claim:
      'La codifica è rappresentazione, non protezione: serve output encoding contestuale.',
    families: ['encoding', 'xss'],
    url: 'https://cwe.mitre.org/data/definitions/116.html',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'cwe20',
    kind: 'cwe',
    code: 'CWE-20',
    title: 'Improper Input Validation',
    claim:
      'Decodificare non è validare: l’input va validato dopo la normalizzazione.',
    families: ['encoding', 'payloads'],
    url: 'https://cwe.mitre.org/data/definitions/20.html',
    verifiedOn: VERIFIED_ON,
  },
  // — Hashing e integrità —
  {
    id: 'rfc1321',
    kind: 'rfc',
    code: 'RFC 1321',
    title: 'The MD5 Message-Digest Algorithm',
    claim: 'Vettori di test MD5 usati dal motore di hashing.',
    families: ['hashing'],
    url: 'https://www.rfc-editor.org/rfc/rfc1321',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'rfc6151',
    kind: 'rfc',
    code: 'RFC 6151',
    title: 'Updated Security Considerations for MD5 and HMAC-MD5',
    claim: 'MD5 non è adatto a contesti anti-collisione: etichettato legacy.',
    families: ['hashing'],
    url: 'https://www.rfc-editor.org/rfc/rfc6151',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'cwe327',
    kind: 'cwe',
    code: 'CWE-327',
    title: 'Use of a Broken or Risky Cryptographic Algorithm',
    claim: 'MD5/SHA-1 come sola compatibilità; non per integrità o sicurezza.',
    families: ['hashing'],
    url: 'https://cwe.mitre.org/data/definitions/327.html',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'cwe916',
    kind: 'cwe',
    code: 'CWE-916',
    title: 'Use of Password Hash With Insufficient Computational Effort',
    claim: 'Un digest veloce non è un meccanismo di protezione delle password.',
    families: ['hashing'],
    url: 'https://cwe.mitre.org/data/definitions/916.html',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'rfc2104',
    kind: 'rfc',
    code: 'RFC 2104',
    title: 'HMAC: Keyed-Hashing for Message Authentication',
    claim: 'Costruzione HMAC e vettore noto verificato dal laboratorio.',
    families: ['hmac'],
    url: 'https://www.rfc-editor.org/rfc/rfc2104',
    verifiedOn: VERIFIED_ON,
  },
  // — Token e sessioni —
  {
    id: 'rfc7519',
    kind: 'rfc',
    code: 'RFC 7519',
    title: 'JSON Web Token (JWT)',
    claim:
      'Struttura header/payload/firma e claim registrati; decodifica ≠ verifica.',
    families: ['jwt'],
    url: 'https://www.rfc-editor.org/rfc/rfc7519',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'rfc7515',
    kind: 'rfc',
    code: 'RFC 7515',
    title: 'JSON Web Signature (JWS)',
    claim: 'Significato di `alg`, inclusa la trappola `alg:none`.',
    families: ['jwt'],
    url: 'https://www.rfc-editor.org/rfc/rfc7515',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'cwe347',
    kind: 'cwe',
    code: 'CWE-347',
    title: 'Improper Verification of Cryptographic Signature',
    claim: 'Un token leggibile e non verificato non prova alcuna identità.',
    families: ['jwt'],
    url: 'https://cwe.mitre.org/data/definitions/347.html',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'rfc6265',
    kind: 'rfc',
    code: 'RFC 6265',
    title: 'HTTP State Management Mechanism',
    claim:
      'Semantica di `Set-Cookie` e attributi Secure/HttpOnly/SameSite/Domain/Path.',
    families: ['cookie'],
    url: 'https://www.rfc-editor.org/rfc/rfc6265',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'rfc6265bis',
    kind: 'rfc',
    code: 'RFC 6265bis',
    title: 'Cookies: HTTP State Management Mechanism (bis)',
    claim: 'Prefissi `__Host-`/`__Secure-` e regole SameSite=None; Secure.',
    families: ['cookie'],
    url: 'https://datatracker.ietf.org/doc/html/draft-ietf-httpbis-rfc6265bis',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'cwe1004',
    kind: 'cwe',
    code: 'CWE-1004',
    title: "Sensitive Cookie Without 'HttpOnly' Flag",
    claim: 'Un cookie di sessione senza HttpOnly è leggibile da JavaScript.',
    families: ['cookie'],
    url: 'https://cwe.mitre.org/data/definitions/1004.html',
    verifiedOn: VERIFIED_ON,
  },
  // — Controlli di sicurezza del browser —
  {
    id: 'csp3',
    kind: 'spec',
    code: 'CSP Level 3',
    title: 'Content Security Policy Level 3 (W3C)',
    claim: 'Sintassi delle direttive, nonce e limiti di `unsafe-inline`.',
    families: ['csp'],
    url: 'https://www.w3.org/TR/CSP3/',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'cwe693',
    kind: 'cwe',
    code: 'CWE-693',
    title: 'Protection Mechanism Failure',
    claim:
      'La CSP è una difesa aggiuntiva, non un sostituto dell’output encoding.',
    families: ['csp'],
    url: 'https://cwe.mitre.org/data/definitions/693.html',
    verifiedOn: VERIFIED_ON,
  },
  {
    // id stabile (chiave interna); nel Top 10 2025 la categoria è A02.
    id: 'owasp-a05',
    kind: 'owasp',
    code: 'A02:2025',
    title: 'Security Misconfiguration (OWASP Top 10 2025)',
    claim: 'Header e policy mal configurati come classe di rischio.',
    families: ['csp', 'cors'],
    url: 'https://owasp.org/Top10/2025/A02_2025-Security_Misconfiguration/',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'fetch-standard',
    kind: 'spec',
    code: 'Fetch Standard',
    title: 'Fetch Living Standard (WHATWG)',
    claim: 'Algoritmo CORS e decisione del browser su origine/credenziali.',
    families: ['cors'],
    url: 'https://fetch.spec.whatwg.org/',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'rfc6454',
    kind: 'rfc',
    code: 'RFC 6454',
    title: 'The Web Origin Concept',
    claim: 'Definizione di «origine» alla base di SOP e CORS.',
    families: ['cors'],
    url: 'https://www.rfc-editor.org/rfc/rfc6454',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'cwe942',
    kind: 'cwe',
    code: 'CWE-942',
    title: 'Permissive Cross-domain Security Policy with Untrusted Domains',
    claim: 'Origine riflessa o jolly con credenziali: CORS ≠ autorizzazione.',
    families: ['cors'],
    url: 'https://cwe.mitre.org/data/definitions/942.html',
    verifiedOn: VERIFIED_ON,
  },
  // — Protocollo HTTP —
  {
    id: 'rfc9110',
    kind: 'rfc',
    code: 'RFC 9110',
    title: 'HTTP Semantics',
    claim: 'Semantica di metodi, header e risorsa della richiesta.',
    families: ['http'],
    url: 'https://www.rfc-editor.org/rfc/rfc9110',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'rfc9112',
    kind: 'rfc',
    code: 'RFC 9112',
    title: 'HTTP/1.1',
    claim: 'Message framing; ambiguità Content-Length + Transfer-Encoding.',
    families: ['http'],
    url: 'https://www.rfc-editor.org/rfc/rfc9112',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'cwe444',
    kind: 'cwe',
    code: 'CWE-444',
    title: 'Inconsistent Interpretation of HTTP Requests (Request Smuggling)',
    claim:
      'Framing ambiguo tra proxy e server: indicatore, non prova di exploit.',
    families: ['http', 'flow'],
    url: 'https://cwe.mitre.org/data/definitions/444.html',
    verifiedOn: VERIFIED_ON,
  },
  // — Vulnerabilità applicative —
  {
    // id stabile (chiave interna); nel Top 10 2025 resta A01.
    id: 'owasp-a01',
    kind: 'owasp',
    code: 'A01:2025',
    title: 'Broken Access Control (OWASP Top 10 2025)',
    claim: 'Controllo degli accessi lato server; classe dell’IDOR/BOLA.',
    families: ['access'],
    url: 'https://owasp.org/Top10/2025/A01_2025-Broken_Access_Control/',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'owasp-api1',
    kind: 'owasp-api',
    code: 'API1:2023',
    title: 'Broken Object Level Authorization (OWASP API Security Top 10 2023)',
    claim:
      'Autorizzazione per oggetto: un id valido non implica il diritto di accesso.',
    families: ['access'],
    url: 'https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/',
    // Canonical owasp.org page is bot-walled; identity confirmed on the official
    // OWASP/API-Security GitHub source (heading "API1:2023 Broken Object Level
    // Authorization").
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'cwe639',
    kind: 'cwe',
    code: 'CWE-639',
    title: 'Authorization Bypass Through User-Controlled Key',
    claim:
      'IDOR: una chiave controllata dall’utente senza controllo di accesso.',
    families: ['access'],
    url: 'https://cwe.mitre.org/data/definitions/639.html',
    verifiedOn: VERIFIED_ON,
  },
  {
    // id stabile (chiave interna); nel Top 10 2025 la categoria è A05.
    id: 'owasp-a03',
    kind: 'owasp',
    code: 'A05:2025',
    title: 'Injection (OWASP Top 10 2025)',
    claim: 'XSS e injection come classe; payload inerti a scopo didattico.',
    families: ['xss', 'payloads'],
    url: 'https://owasp.org/Top10/2025/A05_2025-Injection/',
    verifiedOn: VERIFIED_ON,
  },
  {
    id: 'cwe79',
    kind: 'cwe',
    code: 'CWE-79',
    title: 'Improper Neutralization of Input During Web Page Generation (XSS)',
    claim: 'Contesti di riflessione e difesa contestuale contro XSS.',
    families: ['xss'],
    url: 'https://cwe.mitre.org/data/definitions/79.html',
    verifiedOn: VERIFIED_ON,
  },
  {
    // id stabile (chiave interna); nel Top 10 2025 la categoria è A04.
    id: 'owasp-a02',
    kind: 'owasp',
    code: 'A04:2025',
    title: 'Cryptographic Failures (OWASP Top 10 2025)',
    claim: 'Uso errato di hashing/cifratura e protezione dei dati.',
    families: ['hashing', 'jwt'],
    url: 'https://owasp.org/Top10/2025/A04_2025-Cryptographic_Failures/',
    verifiedOn: VERIFIED_ON,
  },
];

export const REFERENCE_BY_ID: ReadonlyMap<string, StandardReference> = new Map(
  REFERENCES.map((ref) => [ref.id, ref]),
);

/** Referenze che citano una famiglia, nell'ordine del registro. */
export function referencesForFamily(family: string): StandardReference[] {
  return REFERENCES.filter((ref) => ref.families.includes(family));
}
