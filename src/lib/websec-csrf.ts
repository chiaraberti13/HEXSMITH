/**
 * Web Security Lab — CSRF, closed model (EV-04-WEB).
 *
 * Pure and deterministic. A synthetic state-changing request to a synthetic
 * app is modelled from either the real site (same-site) or an attacker page
 * (cross-site), via either a top-level form POST or a top-level link GET, under
 * one of five defenses. The model decides, from real browser cookie rules and
 * the server's anti-CSRF check, whether the forged request is honoured with the
 * victim's authority. Nothing is ever sent — there is no server; the lab models
 * the decision.
 *
 * Teaching core (OWASP A01/CWE-352): CSRF abuses ambient authority (the cookie
 * the browser attaches automatically). A synchroniser token or an Origin check
 * rejects a forged request; SameSite=Strict withholds the cookie cross-site.
 * SameSite=Lax blocks a cross-site POST but STILL sends the cookie on a
 * top-level GET — so it does not protect a state-changing endpoint that accepts
 * GET. The gem: choosing Lax while routing state changes through GET.
 */

export type CsrfOrigin = 'same-site' | 'cross-site';
export type CsrfVector = 'form-post' | 'link-get';
export type CsrfDefense =
  'none' | 'csrf-token' | 'origin-check' | 'samesite-lax' | 'samesite-strict';

export const CSRF_ORIGINS: readonly CsrfOrigin[] = ['same-site', 'cross-site'];
export const CSRF_VECTORS: readonly CsrfVector[] = ['form-post', 'link-get'];
export const CSRF_DEFENSES: readonly CsrfDefense[] = [
  'none',
  'csrf-token',
  'origin-check',
  'samesite-lax',
  'samesite-strict',
];

export type CsrfReason =
  | 'legit-same-site' // same-site request: the app working normally
  | 'vulnerable-no-defense' // forged request honoured, no control at all
  | 'vulnerable-lax-get-gap' // Lax still sends the cookie on a top-level GET
  | 'blocked-token' // the synchroniser token is missing/unreadable cross-site
  | 'blocked-origin' // the server rejects the cross-site Origin
  | 'blocked-samesite'; // the cookie is withheld cross-site

export interface CsrfResult {
  origin: CsrfOrigin;
  vector: CsrfVector;
  defense: CsrfDefense;
  /** Whether the browser attached the session cookie (ambient authority). */
  cookieAttached: boolean;
  /** Whether the server accepted the request after its anti-CSRF check. */
  serverAccepts: boolean;
  /** Whether the request ran with the victim's authority. */
  honored: boolean;
  /** Whether a cross-site forged request is honoured (a real CSRF). */
  vulnerable: boolean;
  reason: CsrfReason;
  /** Whether the defense is robust for a state-changing endpoint. */
  appropriate: boolean;
  recommended: readonly CsrfDefense[];
}

/** The synthetic request line shown to the user (state-changing endpoint). */
export function requestLine(vector: CsrfVector): string {
  return vector === 'form-post'
    ? 'POST /account/email  (form submit)'
    : 'GET /account/email?new=attacker@evil.example  (top-level navigation)';
}

// SameSite=Lax sends the cookie only on top-level GET navigations, never on a
// cross-site POST. Strict withholds it on any cross-site request. The other
// defenses leave the cookie effectively cross-site-sendable (SameSite=None).
function cookieAttached(
  origin: CsrfOrigin,
  vector: CsrfVector,
  defense: CsrfDefense,
): boolean {
  if (origin === 'same-site') return true;
  if (defense === 'samesite-strict') return false;
  if (defense === 'samesite-lax') return vector === 'link-get';
  return true;
}

// Server-side anti-CSRF check. A synchroniser token or an Origin check can only
// be satisfied by a same-site request; the SameSite defenses add no server check.
function serverAccepts(origin: CsrfOrigin, defense: CsrfDefense): boolean {
  if (defense === 'csrf-token' || defense === 'origin-check') {
    return origin === 'same-site';
  }
  return true;
}

// Lax is deliberately excluded: it leaves the top-level-GET gap on a
// state-changing endpoint, so it is not robust on its own.
const RECOMMENDED: readonly CsrfDefense[] = [
  'csrf-token',
  'origin-check',
  'samesite-strict',
];

export function evaluateCsrf(
  origin: CsrfOrigin,
  vector: CsrfVector,
  defense: CsrfDefense,
): CsrfResult {
  const attached = cookieAttached(origin, vector, defense);
  const accepts = serverAccepts(origin, defense);
  const honored = attached && accepts;
  const vulnerable = origin === 'cross-site' && honored;
  const appropriate = RECOMMENDED.includes(defense);

  let reason: CsrfReason;
  if (origin === 'same-site') {
    reason = 'legit-same-site';
  } else if (honored) {
    reason =
      defense === 'samesite-lax'
        ? 'vulnerable-lax-get-gap'
        : 'vulnerable-no-defense';
  } else if (defense === 'csrf-token') {
    reason = 'blocked-token';
  } else if (defense === 'origin-check') {
    reason = 'blocked-origin';
  } else {
    reason = 'blocked-samesite';
  }

  return {
    origin,
    vector,
    defense,
    cookieAttached: attached,
    serverAccepts: accepts,
    honored,
    vulnerable,
    reason,
    appropriate,
    recommended: RECOMMENDED,
  };
}

export function recommendedDefenses(): readonly CsrfDefense[] {
  return RECOMMENDED;
}
