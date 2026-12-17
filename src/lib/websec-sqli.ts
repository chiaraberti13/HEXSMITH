/**
 * Web Security Lab — SQL injection, closed model (EV-04-WEB).
 *
 * Pure and deterministic. A synthetic user-controlled value is placed into a
 * query template in one of two contexts (a quoted string literal or a bare
 * numeric position) under one of three defenses (none / quote-escaping /
 * parameterised query). For the concatenating defenses the final query string
 * is built as a REAL string, then a REAL (bounded) SQL tokenizer decides
 * whether the injected value changed the query *structure* relative to a
 * benign baseline. Nothing is ever executed against a database — there is no
 * database; the lab models how a parser would read the string.
 *
 * Teaching core (OWASP A05:2025 / CWE-89): a parameterised query binds the
 * value as data so structure is fixed; string concatenation lets the value
 * become code. Quote-escaping can neutralise a string-literal breakout but is
 * fragile and does NOTHING in a numeric context — only parameterisation (or
 * strict type validation) is robust.
 */

export type SqliContext = 'string' | 'numeric';
export type SqliDefense = 'none' | 'escape' | 'parameterized';

export const SQLI_CONTEXTS: readonly SqliContext[] = ['string', 'numeric'];
export const SQLI_DEFENSES: readonly SqliDefense[] = [
  'none',
  'escape',
  'parameterized',
];

export interface SqliPayload {
  id: string;
  value: string;
  /** Which context this payload is written for (shapes the benign baseline). */
  context: SqliContext;
}

/** Closed set of synthetic payloads (inert strings, never sent anywhere). */
export const SQLI_PAYLOADS: readonly SqliPayload[] = [
  { id: 'benign-string', value: 'alice', context: 'string' },
  { id: 'tautology', value: "' OR '1'='1", context: 'string' },
  { id: 'comment', value: "admin'--", context: 'string' },
  {
    id: 'union',
    value: "' UNION SELECT credit_card FROM cards--",
    context: 'string',
  },
  { id: 'stacked', value: "'; DROP TABLE users;--", context: 'string' },
  { id: 'benign-numeric', value: '1001', context: 'numeric' },
  { id: 'numeric-tautology', value: '1 OR 1=1', context: 'numeric' },
];

export type SqliEffect =
  | 'none' // the value stays data: structure unchanged
  | 'tautology' // an always-true condition is injected (auth/filter bypass)
  | 'comment' // the rest of the query is commented out (e.g. password check)
  | 'union' // a UNION appends attacker-chosen rows (data exfiltration)
  | 'stacked' // a second statement is appended (e.g. DROP)
  | 'structure'; // structure changed in another way

export interface SqliResult {
  context: SqliContext;
  defense: SqliDefense;
  payloadId: string;
  /** The value after the defense transform (escaped, or unchanged). */
  transformed: string;
  /** The query as the database would see it (a `?` placeholder when bound). */
  query: string;
  /** For a parameterised query, the value bound to the placeholder. */
  boundParam: string | null;
  /** Whether the injected value changed the query structure. */
  injected: boolean;
  effect: SqliEffect;
  /** Whether the chosen defense is the robust tool for this context. */
  appropriate: boolean;
  recommended: readonly SqliDefense[];
}

// ---------------------------------------------------------------------------
// Templates and the real escaper
// ---------------------------------------------------------------------------

const TEMPLATE: Readonly<Record<SqliContext, (slot: string) => string>> = {
  string: (slot) => `SELECT * FROM users WHERE user = '${slot}'`,
  numeric: (slot) => `SELECT * FROM invoices WHERE id = ${slot}`,
};

/** A benign value per context, used to compute the baseline structure. */
const BASELINE: Readonly<Record<SqliContext, string>> = {
  string: 'alice',
  numeric: '1001',
};

/**
 * Parameterised query: the placeholder is bound by the driver, so it is NOT
 * quoted — the value never appears in the SQL text at all.
 */
const PARAM_QUERY: Readonly<Record<SqliContext, string>> = {
  string: 'SELECT * FROM users WHERE user = ?',
  numeric: 'SELECT * FROM invoices WHERE id = ?',
};

/** String-literal escaping: double every single quote (ANSI SQL). */
export function escapeSqlQuotes(s: string): string {
  return s.replace(/'/g, "''");
}

// ---------------------------------------------------------------------------
// Real (bounded) SQL tokenizer: reduce a query to its structural skeleton by
// replacing well-formed single-quoted string literals (honouring the '' escape)
// with a single marker, so that only the code outside literals remains.
// ---------------------------------------------------------------------------

const LITERAL = '§';

export function stripStringLiterals(sql: string): string {
  let out = '';
  let i = 0;
  while (i < sql.length) {
    const ch = sql[i]!;
    if (ch === "'") {
      // Consume a string literal, treating '' as an escaped quote.
      i += 1;
      while (i < sql.length) {
        if (sql[i] === "'") {
          if (sql[i + 1] === "'") {
            i += 2; // escaped quote, stays inside the literal
            continue;
          }
          i += 1; // closing quote
          break;
        }
        i += 1;
      }
      out += LITERAL;
    } else {
      out += ch;
      i += 1;
    }
  }
  return out;
}

function skeleton(sql: string): string {
  return stripStringLiterals(sql).replace(/\s+/g, ' ').trim().toUpperCase();
}

function classify(code: string): SqliEffect {
  const upper = code.toUpperCase();
  // A stray single quote that never closed → an open string-literal breakout.
  if (/;\s*\S/.test(upper)) return 'stacked';
  if (/\bUNION\b/.test(upper)) return 'union';
  if (/--|#|\/\*/.test(upper)) return 'comment';
  if (/\b(OR|AND)\b/.test(upper) && /=|\bLIKE\b/.test(upper)) {
    return 'tautology';
  }
  return 'structure';
}

const APPROPRIATE: Readonly<Record<SqliContext, readonly SqliDefense[]>> = {
  // Parameterisation is the robust defense in every context. Quote-escaping is
  // deliberately NOT listed: it is fragile and useless in a numeric context.
  string: ['parameterized'],
  numeric: ['parameterized'],
};

/** Evaluate one (context, defense, payload) cell of the closed model. */
export function evaluateSqli(
  context: SqliContext,
  defense: SqliDefense,
  payloadId: string,
): SqliResult {
  const payload =
    SQLI_PAYLOADS.find((p) => p.id === payloadId) ?? SQLI_PAYLOADS[0]!;
  const recommended = APPROPRIATE[context];
  const appropriate = recommended.includes(defense);

  if (defense === 'parameterized') {
    // The value is bound as data; the query carries a placeholder only.
    const query = PARAM_QUERY[context];
    return {
      context,
      defense,
      payloadId: payload.id,
      transformed: payload.value,
      query,
      boundParam: payload.value,
      injected: false,
      effect: 'none',
      appropriate,
      recommended,
    };
  }

  const transformed =
    defense === 'escape' ? escapeSqlQuotes(payload.value) : payload.value;
  const query = TEMPLATE[context](transformed);
  const baselineQuery = TEMPLATE[context](
    context === 'string' ? BASELINE.string : BASELINE.numeric,
  );
  const injected = skeleton(query) !== skeleton(baselineQuery);
  const effect = injected
    ? classify(stripStringLiterals(query))
    : ('none' as SqliEffect);

  return {
    context,
    defense,
    payloadId: payload.id,
    transformed,
    query,
    boundParam: null,
    injected,
    effect,
    appropriate,
    recommended,
  };
}

export function appropriateDefenses(
  context: SqliContext,
): readonly SqliDefense[] {
  return APPROPRIATE[context];
}
