import { STUDY_MODULES } from './study.ts';
import { LABS } from './labs.ts';

/**
 * Registro delle referenze a standard (QA-FORM-04).
 *
 * Fonte dichiarativa unica degli standard citati nei contenuti: ogni voce riporta
 * un identificatore autorevole (fatto verificabile: numero RFC, ID CWE, codice
 * OWASP), il *claim* che la referenza sostiene nei nostri materiali e le famiglie
 * di contenuti che la citano.
 *
 * NB — sull'assenza di URL. Il criterio di chiusura di QA-FORM-04 è «verificare e
 * registrare URL, versione e claim supportato» aprendo la fonte in rete. In questa
 * sessione la rete verso i siti degli standard (rfc-editor.org, cwe.mitre.org,
 * owasp.org, spec WHATWG/W3C) non è consentita, quindi NON si registrano URL per
 * non dichiarare verificato ciò che non lo è: l'aggiunta di `url` + `version` +
 * `retrieved`, previa conferma in rete, resta tracciata come EV-07. Qui si
 * consolidano gli identificatori (non inventati) e la loro integrità strutturale,
 * verificata da `references.test.ts`.
 */

export type ReferenceKind = 'rfc' | 'cwe' | 'owasp' | 'owasp-api' | 'spec';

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
  /** Codice autorevole: «RFC 4648», «CWE-79», «A03:2021», «API1:2023». */
  code: string;
  /** Titolo breve e fattuale dello standard. */
  title: string;
  /** Cosa sostiene la referenza nei nostri contenuti. */
  claim: string;
  /** Famiglie di contenuti che la citano (devono stare in KNOWN_FAMILIES). */
  families: readonly string[];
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
  },
  {
    id: 'rfc3986',
    kind: 'rfc',
    code: 'RFC 3986',
    title: 'Uniform Resource Identifier (URI): Generic Syntax',
    claim:
      'Percent-encoding, caratteri riservati e canonicalizzazione degli URI.',
    families: ['encoding', 'http'],
  },
  {
    id: 'cwe116',
    kind: 'cwe',
    code: 'CWE-116',
    title: 'Improper Encoding or Escaping of Output',
    claim:
      'La codifica è rappresentazione, non protezione: serve output encoding contestuale.',
    families: ['encoding', 'xss'],
  },
  {
    id: 'cwe20',
    kind: 'cwe',
    code: 'CWE-20',
    title: 'Improper Input Validation',
    claim:
      'Decodificare non è validare: l’input va validato dopo la normalizzazione.',
    families: ['encoding', 'payloads'],
  },
  // — Hashing e integrità —
  {
    id: 'rfc1321',
    kind: 'rfc',
    code: 'RFC 1321',
    title: 'The MD5 Message-Digest Algorithm',
    claim: 'Vettori di test MD5 usati dal motore di hashing.',
    families: ['hashing'],
  },
  {
    id: 'rfc6151',
    kind: 'rfc',
    code: 'RFC 6151',
    title: 'Updated Security Considerations for MD5 and HMAC-MD5',
    claim: 'MD5 non è adatto a contesti anti-collisione: etichettato legacy.',
    families: ['hashing'],
  },
  {
    id: 'cwe327',
    kind: 'cwe',
    code: 'CWE-327',
    title: 'Use of a Broken or Risky Cryptographic Algorithm',
    claim: 'MD5/SHA-1 come sola compatibilità; non per integrità o sicurezza.',
    families: ['hashing'],
  },
  {
    id: 'cwe916',
    kind: 'cwe',
    code: 'CWE-916',
    title: 'Use of Password Hash With Insufficient Computational Effort',
    claim: 'Un digest veloce non è un meccanismo di protezione delle password.',
    families: ['hashing'],
  },
  {
    id: 'rfc2104',
    kind: 'rfc',
    code: 'RFC 2104',
    title: 'HMAC: Keyed-Hashing for Message Authentication',
    claim: 'Costruzione HMAC e vettore noto verificato dal laboratorio.',
    families: ['hmac'],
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
  },
  {
    id: 'rfc7515',
    kind: 'rfc',
    code: 'RFC 7515',
    title: 'JSON Web Signature (JWS)',
    claim: 'Significato di `alg`, inclusa la trappola `alg:none`.',
    families: ['jwt'],
  },
  {
    id: 'cwe347',
    kind: 'cwe',
    code: 'CWE-347',
    title: 'Improper Verification of Cryptographic Signature',
    claim: 'Un token leggibile e non verificato non prova alcuna identità.',
    families: ['jwt'],
  },
  {
    id: 'rfc6265',
    kind: 'rfc',
    code: 'RFC 6265',
    title: 'HTTP State Management Mechanism',
    claim:
      'Semantica di `Set-Cookie` e attributi Secure/HttpOnly/SameSite/Domain/Path.',
    families: ['cookie'],
  },
  {
    id: 'rfc6265bis',
    kind: 'rfc',
    code: 'RFC 6265bis',
    title: 'Cookies: HTTP State Management Mechanism (bis)',
    claim: 'Prefissi `__Host-`/`__Secure-` e regole SameSite=None; Secure.',
    families: ['cookie'],
  },
  {
    id: 'cwe1004',
    kind: 'cwe',
    code: 'CWE-1004',
    title: 'Sensitive Cookie Without HttpOnly Flag',
    claim: 'Un cookie di sessione senza HttpOnly è leggibile da JavaScript.',
    families: ['cookie'],
  },
  // — Controlli di sicurezza del browser —
  {
    id: 'csp3',
    kind: 'spec',
    code: 'CSP Level 3',
    title: 'Content Security Policy Level 3 (W3C)',
    claim: 'Sintassi delle direttive, nonce e limiti di `unsafe-inline`.',
    families: ['csp'],
  },
  {
    id: 'cwe693',
    kind: 'cwe',
    code: 'CWE-693',
    title: 'Protection Mechanism Failure',
    claim:
      'La CSP è una difesa aggiuntiva, non un sostituto dell’output encoding.',
    families: ['csp'],
  },
  {
    id: 'owasp-a05',
    kind: 'owasp',
    code: 'A05:2021',
    title: 'Security Misconfiguration (OWASP Top 10 2021)',
    claim: 'Header e policy mal configurati come classe di rischio.',
    families: ['csp', 'cors'],
  },
  {
    id: 'fetch-standard',
    kind: 'spec',
    code: 'Fetch Standard',
    title: 'Fetch Living Standard (WHATWG)',
    claim: 'Algoritmo CORS e decisione del browser su origine/credenziali.',
    families: ['cors'],
  },
  {
    id: 'rfc6454',
    kind: 'rfc',
    code: 'RFC 6454',
    title: 'The Web Origin Concept',
    claim: 'Definizione di «origine» alla base di SOP e CORS.',
    families: ['cors'],
  },
  {
    id: 'cwe942',
    kind: 'cwe',
    code: 'CWE-942',
    title: 'Permissive Cross-domain Policy with Untrusted Domains',
    claim: 'Origine riflessa o jolly con credenziali: CORS ≠ autorizzazione.',
    families: ['cors'],
  },
  // — Protocollo HTTP —
  {
    id: 'rfc9110',
    kind: 'rfc',
    code: 'RFC 9110',
    title: 'HTTP Semantics',
    claim: 'Semantica di metodi, header e risorsa della richiesta.',
    families: ['http'],
  },
  {
    id: 'rfc9112',
    kind: 'rfc',
    code: 'RFC 9112',
    title: 'HTTP/1.1',
    claim: 'Message framing; ambiguità Content-Length + Transfer-Encoding.',
    families: ['http'],
  },
  {
    id: 'cwe444',
    kind: 'cwe',
    code: 'CWE-444',
    title: 'Inconsistent Interpretation of HTTP Requests (Request Smuggling)',
    claim:
      'Framing ambiguo tra proxy e server: indicatore, non prova di exploit.',
    families: ['http', 'flow'],
  },
  // — Vulnerabilità applicative —
  {
    id: 'owasp-a01',
    kind: 'owasp',
    code: 'A01:2021',
    title: 'Broken Access Control (OWASP Top 10 2021)',
    claim: 'Controllo degli accessi lato server; classe dell’IDOR/BOLA.',
    families: ['access'],
  },
  {
    id: 'owasp-api1',
    kind: 'owasp-api',
    code: 'API1:2023',
    title: 'Broken Object Level Authorization (OWASP API Security Top 10 2023)',
    claim:
      'Autorizzazione per oggetto: un id valido non implica il diritto di accesso.',
    families: ['access'],
  },
  {
    id: 'owasp-a03',
    kind: 'owasp',
    code: 'A03:2021',
    title: 'Injection (OWASP Top 10 2021)',
    claim: 'XSS e injection come classe; payload inerti a scopo didattico.',
    families: ['xss', 'payloads'],
  },
  {
    id: 'cwe79',
    kind: 'cwe',
    code: 'CWE-79',
    title: 'Improper Neutralization of Input During Web Page Generation (XSS)',
    claim: 'Contesti di riflessione e difesa contestuale contro XSS.',
    families: ['xss'],
  },
  {
    id: 'owasp-a02',
    kind: 'owasp',
    code: 'A02:2021',
    title: 'Cryptographic Failures (OWASP Top 10 2021)',
    claim: 'Uso errato di hashing/cifratura e protezione dei dati.',
    families: ['hashing', 'jwt'],
  },
];

export const REFERENCE_BY_ID: ReadonlyMap<string, StandardReference> = new Map(
  REFERENCES.map((ref) => [ref.id, ref]),
);

/** Referenze che citano una famiglia, nell'ordine del registro. */
export function referencesForFamily(family: string): StandardReference[] {
  return REFERENCES.filter((ref) => ref.families.includes(family));
}
