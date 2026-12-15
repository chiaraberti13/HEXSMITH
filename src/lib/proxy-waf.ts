/**
 * Intercepting Proxy & WAF console — closed model (EV-04-CON).
 *
 * Pure and deterministic. The user edits a synthetic HTTP request; a WAF with a
 * closed set of real signature rules inspects it, then a simulated server routes
 * what the WAF lets through. Nothing is sent: there is no network and no server;
 * the model decides the outcome from real string operations (percent-decoding
 * and pattern matching) on invented data only.
 *
 * Two distinctions are taught side by side:
 *  - WAF signatures are crude keyword matches (as weak WAFs really are) and run
 *    either on the raw query ("naive") or after normalisation ("normalizing").
 *    A percent-encoded payload BYPASSES the naive WAF but is caught once decoded.
 *  - Ground-truth maliciousness is decided STRUCTURALLY on the fully decoded
 *    query. So a benign query that merely contains a keyword ("select your
 *    seat") is a FALSE POSITIVE, and an encoded real payload that slips past is
 *    a BYPASS. The gem: a WAF is a mitigation that normalises imperfectly and
 *    over-blocks; it is not a fix for the vulnerable sink behind it.
 */

export type WafMode = 'off' | 'naive' | 'normalizing';
export const WAF_MODES: readonly WafMode[] = ['off', 'naive', 'normalizing'];

export type ProxyMethod = 'GET' | 'POST';
export const PROXY_METHODS: readonly ProxyMethod[] = ['GET', 'POST'];

export type AuthState = 'none' | 'valid' | 'invalid';
export const AUTH_STATES: readonly AuthState[] = ['none', 'valid', 'invalid'];

export interface ProxyRequest {
  method: ProxyMethod;
  /** Request path (closed set). `/admin` requires a valid token. */
  path: '/search' | '/admin';
  /** Attacker-controlled query value; may be percent-encoded. */
  query: string;
  /** Synthetic bearer-token state the request carries. */
  auth: AuthState;
}

export interface Signature {
  id: string;
  /** Crude keyword pattern, as weak WAF signatures tend to be. */
  pattern: RegExp;
}

/**
 * The WAF's crude keyword signatures. Deliberately coarse: they over-match
 * benign text (`select`, `union`) — this is how signature WAFs produce false
 * positives — and they match literal keywords, so an encoded payload slips past
 * until it is normalised.
 */
export const WAF_SIGNATURES: readonly Signature[] = [
  { id: 'kw-select', pattern: /\bselect\b/i },
  { id: 'kw-union', pattern: /\bunion\b/i },
  { id: 'kw-script', pattern: /<?\bscript\b/i },
  { id: 'kw-onerror', pattern: /\bonerror\b/i },
  { id: 'kw-traversal', pattern: /\.\.\//i },
];

/**
 * Structural detectors defining ground-truth maliciousness on the FULLY decoded
 * query. Unlike the WAF signatures, these require real attack structure, not a
 * bare keyword, so benign prose that contains a keyword is not malicious.
 */
const STRUCTURAL: readonly RegExp[] = [
  /union\s+select/i,
  /'\s*or\s+/i,
  /\bor\s+1\s*=\s*1/i,
  /;\s*drop\s+/i,
  /<script[\s>]/i,
  /javascript:/i,
  /onerror\s*=/i,
  /(^|\/)\.\.\//,
];

/**
 * Percent-decode a string repeatedly until it stops changing (bounded), so a
 * double-encoded payload is fully revealed. Real transformation: decodes `%XX`.
 */
export function percentDecodeStable(input: string): string {
  let s = input;
  for (let i = 0; i < 3; i++) {
    const next = s.replace(/%[0-9a-fA-F]{2}/g, (m) =>
      String.fromCharCode(parseInt(m.slice(1), 16)),
    );
    if (next === s) break;
    s = next;
  }
  return s;
}

/** The string the WAF inspects, given its mode (raw vs normalised). */
export function inspectedString(req: ProxyRequest, mode: WafMode): string {
  if (mode === 'off') return '';
  const raw = `${req.path}?q=${req.query}`;
  return mode === 'normalizing' ? percentDecodeStable(raw) : raw;
}

/** Ground-truth: is the decoded query actually an attack payload? */
export function isMalicious(req: ProxyRequest): boolean {
  const decoded = percentDecodeStable(`${req.path}?q=${req.query}`);
  return STRUCTURAL.some((r) => r.test(decoded));
}

export type ProxyReason = 'waf-blocked' | 'auth-required' | 'ok';

export interface ProxyResult {
  /** The exact string the WAF matched against. */
  inspected: string;
  /** Signature ids that fired. */
  matched: string[];
  /** Whether the WAF blocked the request. */
  blocked: boolean;
  /** Ground-truth maliciousness (structural, on the decoded query). */
  malicious: boolean;
  /** Malicious payload that the WAF failed to block (evasion). */
  bypass: boolean;
  /** Benign request blocked by a crude signature (over-blocking). */
  falsePositive: boolean;
  /** HTTP status the simulated server returns. */
  status: number;
  reason: ProxyReason;
  /** Whether the payload reached the vulnerable app sink (WAF did not block). */
  sinkReached: boolean;
}

/**
 * Evaluate the request through the WAF and the simulated server. Pure: every
 * field follows from real string operations on the synthetic request.
 */
export function evaluateProxy(req: ProxyRequest, mode: WafMode): ProxyResult {
  const inspected = inspectedString(req, mode);
  const matched =
    mode === 'off'
      ? []
      : WAF_SIGNATURES.filter((s) => s.pattern.test(inspected)).map(
          (s) => s.id,
        );
  const blocked = matched.length > 0;
  const malicious = isMalicious(req);

  let status: number;
  let reason: ProxyReason;
  if (blocked) {
    status = 403;
    reason = 'waf-blocked';
  } else if (req.path === '/admin' && req.auth !== 'valid') {
    status = 401;
    reason = 'auth-required';
  } else {
    status = 200;
    reason = 'ok';
  }

  return {
    inspected,
    matched,
    blocked,
    malicious,
    bypass: malicious && !blocked,
    falsePositive: blocked && !malicious,
    status,
    reason,
    sinkReached: !blocked && malicious,
  };
}

/** Teaching presets: a benign query, a raw payload, and an encoded payload. */
export interface ProxyPreset {
  id: string;
  request: ProxyRequest;
}

export const PROXY_PRESETS: readonly ProxyPreset[] = [
  {
    id: 'benign',
    // Benign prose that merely contains the keyword "select" → false positive.
    request: {
      method: 'GET',
      path: '/search',
      query: 'select your seat',
      auth: 'none',
    },
  },
  {
    id: 'sqli-raw',
    // Real payload with literal keywords: the naive WAF catches it in raw form.
    request: {
      method: 'GET',
      path: '/search',
      query: "1' union select name--",
      auth: 'none',
    },
  },
  {
    id: 'sqli-encoded',
    // The same structure percent-encoded: no literal keyword, so the naive WAF
    // is bypassed; the normalizing WAF decodes it first and blocks it.
    request: {
      method: 'GET',
      path: '/search',
      query: '%27%20%75%6e%69%6f%6e%20%73%65%6c%65%63%74%20name--',
      auth: 'none',
    },
  },
  {
    id: 'admin',
    // Benign request to a protected route: the WAF is irrelevant; auth decides.
    request: {
      method: 'POST',
      path: '/admin',
      query: 'rotate-keys',
      auth: 'invalid',
    },
  },
];
