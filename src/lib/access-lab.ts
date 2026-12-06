/**
 * Access-control lab engine (IDOR / broken access control). Pure and
 * deterministic: synthetic users and invoices, a closed set of server policies,
 * no network, no persistence. Models the server decision only; it never sends a
 * request.
 */
export type AccessPolicy = 'ui-only' | 'authn-only' | 'ownership';

export const ACCESS_POLICIES: readonly AccessPolicy[] = [
  'ui-only',
  'authn-only',
  'ownership',
];

export const ACCESS_USERS: readonly {
  id: string;
  name: string;
  role: 'user' | 'admin';
}[] = [
  { id: 'u-alice', name: 'alice.example', role: 'user' },
  { id: 'u-bob', name: 'bob.example', role: 'user' },
  { id: 'u-admin', name: 'admin.example', role: 'admin' },
];

export const ACCESS_INVOICES: readonly {
  id: number;
  ownerId: string;
  amount: string;
}[] = [
  { id: 1001, ownerId: 'u-alice', amount: '120.00 EUR' },
  { id: 1002, ownerId: 'u-bob', amount: '75.50 EUR' },
];

export interface AccessRequest {
  /** Authenticated caller; null models a missing/invalid session. */
  userId: string | null;
  invoiceId: number;
}

export interface AccessDecision {
  status: 200 | 401 | 403 | 404;
  /** Whether the invoice body is disclosed to the caller. */
  disclosed: boolean;
  /** Whether the caller is allowed to see it under the ownership rule. */
  authorized: boolean;
  /** Stable reason code; the UI maps it to a localized sentence. */
  reason:
    | 'not-found'
    | 'no-session'
    | 'owner'
    | 'admin'
    | 'ui-hidden-only'
    | 'authenticated-only'
    | 'not-owner';
}

export function evaluateAccess(
  policy: AccessPolicy,
  request: AccessRequest,
): AccessDecision {
  const invoice = ACCESS_INVOICES.find((i) => i.id === request.invoiceId);
  if (!invoice) {
    return {
      status: 404,
      disclosed: false,
      authorized: false,
      reason: 'not-found',
    };
  }
  const user = ACCESS_USERS.find((u) => u.id === request.userId);
  // Ground truth: a legitimate reader is the owner or an admin.
  const authorized =
    !!user && (user.id === invoice.ownerId || user.role === 'admin');

  if (policy === 'ui-only') {
    // The server trusts the client: hiding the link is the only "control".
    return {
      status: 200,
      disclosed: true,
      authorized,
      reason: 'ui-hidden-only',
    };
  }
  if (!user) {
    return {
      status: 401,
      disclosed: false,
      authorized: false,
      reason: 'no-session',
    };
  }
  if (policy === 'authn-only') {
    return {
      status: 200,
      disclosed: true,
      authorized,
      reason: 'authenticated-only',
    };
  }
  if (!authorized) {
    return {
      status: 403,
      disclosed: false,
      authorized: false,
      reason: 'not-owner',
    };
  }
  return {
    status: 200,
    disclosed: true,
    authorized: true,
    reason:
      user.role === 'admin' && user.id !== invoice.ownerId ? 'admin' : 'owner',
  };
}

/** True when the server disclosed data to a caller who was not authorized. */
export function isBrokenAccess(decision: AccessDecision): boolean {
  return decision.disclosed && !decision.authorized;
}
