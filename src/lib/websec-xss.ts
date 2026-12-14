/**
 * Web Security Lab — reflected XSS, closed model (EV-04-WEB).
 *
 * Pure and deterministic. A synthetic, attacker-controlled value is reflected
 * into one of four HTML sinks (element content, quoted attribute, JS string
 * literal, `href` URL). A chosen output encoder is applied as a REAL string
 * transform; whether the result is executable is then analysed on the real
 * transformed output, per context. The world is closed: a fixed set of
 * payloads, contexts and defenses, all synthetic. Nothing is ever executed,
 * sent, or persisted — the lab models browser parsing, it does not run it.
 *
 * Teaching core (OWASP XSS Prevention Cheat Sheet): output encoding must match
 * the context. The right encoder in the wrong context can leave the payload
 * executable (e.g. HTML-entity encoding does not neutralise a `javascript:`
 * URL), and an encoder can neutralise execution yet still be the wrong tool.
 */

export type XssContext = 'html' | 'attr' | 'js' | 'url';
export type XssDefense =
  'none' | 'html-encode' | 'js-encode' | 'url-validate' | 'sanitize';

export const XSS_CONTEXTS: readonly XssContext[] = [
  'html',
  'attr',
  'js',
  'url',
];
export const XSS_DEFENSES: readonly XssDefense[] = [
  'none',
  'html-encode',
  'js-encode',
  'url-validate',
  'sanitize',
];

export interface XssPayload {
  id: string;
  /** Raw, inert synthetic value. Never executed; only ever a string. */
  value: string;
}

/** Closed set of synthetic payloads (inert strings). */
export const XSS_PAYLOADS: readonly XssPayload[] = [
  { id: 'script', value: '<script>alert(1)</script>' },
  { id: 'attr-breakout', value: '"><script>alert(1)</script>' },
  { id: 'js-breakout', value: '";alert(1);//' },
  { id: 'url-scheme', value: 'javascript:alert(1)' },
  { id: 'benign', value: 'Mario <b>Rossi</b>' },
];

export type XssReason =
  | 'exec-script' // a new <script>/handler node is introduced
  | 'exec-attr' // the quoted attribute is broken out of
  | 'exec-js' // the JS string / <script> element is broken out of
  | 'exec-url-scheme' // the href carries a dangerous scheme
  | 'blocked-encode' // the context metacharacters were encoded away
  | 'blocked-sanitize' // the sanitizer stripped the dangerous construct
  | 'blocked-url' // the URL scheme was rejected
  | 'inert'; // the payload was never dangerous in this context

export interface XssResult {
  context: XssContext;
  defense: XssDefense;
  payloadId: string;
  /** The payload after the chosen encoder (a real string transform). */
  encoded: string;
  /** The full synthetic HTML fragment the value is reflected into. */
  rendered: string;
  /** Whether, under browser parsing of this context, the value would execute. */
  executes: boolean;
  reason: XssReason;
  /** Whether the chosen encoder is the appropriate tool for this context. */
  appropriate: boolean;
  /** The encoder(s) that fit this context. */
  recommended: readonly XssDefense[];
}

// ---------------------------------------------------------------------------
// Real encoders
// ---------------------------------------------------------------------------

/** HTML-entity encoding of the five significant characters. */
export function htmlEntityEncode(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * JavaScript string-literal escaping: every non-alphanumeric ASCII character is
 * emitted as a `\xHH` escape (OWASP-style). This neutralises `"`, `'`, `\`,
 * `<`, `>` and `/` so neither the JS string nor the surrounding `<script>`
 * element can be broken out of.
 */
export function jsStringEscape(s: string): string {
  let out = '';
  for (const ch of s) {
    const code = ch.codePointAt(0)!;
    if (/[0-9A-Za-z]/.test(ch) || code > 0x7f) {
      out += ch;
    } else {
      out += '\\x' + code.toString(16).padStart(2, '0');
    }
  }
  return out;
}

/**
 * URL scheme validation: keep http/https and scheme-relative/relative URLs;
 * replace anything else (javascript:, data:, vbscript:, …) with a blocked
 * placeholder. Leading control characters and whitespace are ignored when
 * reading the scheme, as browsers do.
 */
export function validateUrl(s: string): string {
  // Browsers ignore leading control characters and whitespace when reading a
  // URL scheme, so stripping them is part of matching real parsing behaviour.
  // eslint-disable-next-line no-control-regex
  const stripped = s.replace(/[\u0000- ]+/g, '');
  const m = /^([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(stripped);
  if (!m) return s; // relative or scheme-relative URL: allowed
  const scheme = m[1]!.toLowerCase();
  return scheme === 'http' || scheme === 'https'
    ? s
    : 'about:blank#blocked-scheme';
}

/**
 * Allowlist sanitizer MODEL (not DOMPurify). Removes `<script>` elements,
 * strips inline event-handler attributes (`on*=`) and neutralises
 * `javascript:`/`data:` URLs inside href/src. Formatting tags such as
 * `<b>`/`<i>` are kept. This is a teaching model of what an allowlist
 * sanitizer does; a production sanitizer is far more thorough.
 */
export function sanitizeHtml(s: string): string {
  return s
    .replace(/<\s*script\b[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi, '')
    .replace(/<\s*script\b[^>]*>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(
      /(href|src)\s*=\s*("|')?\s*(javascript|data|vbscript):/gi,
      '$1=$2',
    );
}

function encode(defense: XssDefense, value: string): string {
  switch (defense) {
    case 'html-encode':
      return htmlEntityEncode(value);
    case 'js-encode':
      return jsStringEscape(value);
    case 'url-validate':
      return validateUrl(value);
    case 'sanitize':
      return sanitizeHtml(value);
    case 'none':
      return value;
  }
}

// ---------------------------------------------------------------------------
// Context model: how the value is reflected, and what executes there
// ---------------------------------------------------------------------------

const APPROPRIATE: Readonly<Record<XssContext, readonly XssDefense[]>> = {
  html: ['html-encode', 'sanitize'],
  attr: ['html-encode'],
  js: ['js-encode'],
  url: ['url-validate'],
};

function render(context: XssContext, encoded: string): string {
  switch (context) {
    case 'html':
      return `<section id="comment">${encoded}</section>`;
    case 'attr':
      return `<input type="text" value="${encoded}">`;
    case 'js':
      return `<script>\n  const q = "${encoded}";\n</script>`;
    case 'url':
      return `<a href="${encoded}">dettagli</a>`;
  }
}

const SCRIPT_RE = /<\s*script\b/i;
const HANDLER_RE = /<[^>]*\son\w+\s*=/i;
const DANGEROUS_SCHEME_RE = /^(javascript|data|vbscript):/i;
const CLOSE_SCRIPT_RE = /<\s*\/\s*script/i;

/**
 * Decide whether the transformed value is executable in the given context, by
 * analysing the real transformed output. Returns a stable reason code.
 */
function analyse(
  context: XssContext,
  encoded: string,
): { executes: boolean; reason: XssReason } {
  switch (context) {
    case 'html': {
      if (SCRIPT_RE.test(encoded) || HANDLER_RE.test(encoded)) {
        return { executes: true, reason: 'exec-script' };
      }
      return { executes: false, reason: 'inert' };
    }
    case 'attr': {
      // Breakout needs a raw double quote to close value="…", then a tag/handler.
      const hasQuote = encoded.includes('"');
      if (hasQuote && (SCRIPT_RE.test(encoded) || HANDLER_RE.test(encoded))) {
        return { executes: true, reason: 'exec-attr' };
      }
      return { executes: false, reason: 'inert' };
    }
    case 'js': {
      // A raw " closes the string; a literal </script closes the element.
      if (encoded.includes('"') || CLOSE_SCRIPT_RE.test(encoded)) {
        return { executes: true, reason: 'exec-js' };
      }
      return { executes: false, reason: 'inert' };
    }
    case 'url': {
      // eslint-disable-next-line no-control-regex
      const scheme = encoded.replace(/[\u0000- ]+/g, '');
      if (DANGEROUS_SCHEME_RE.test(scheme)) {
        return { executes: true, reason: 'exec-url-scheme' };
      }
      return { executes: false, reason: 'inert' };
    }
  }
}

/** Evaluate one (context, defense, payload) cell of the closed model. */
export function evaluateXss(
  context: XssContext,
  defense: XssDefense,
  payloadId: string,
): XssResult {
  const payload =
    XSS_PAYLOADS.find((p) => p.id === payloadId) ?? XSS_PAYLOADS[0]!;
  const encoded = encode(defense, payload.value);
  const rendered = render(context, encoded);
  const { executes, reason } = analyse(context, encoded);
  const recommended = APPROPRIATE[context];
  const appropriate = recommended.includes(defense);

  // Refine the blocked reason so the UI can explain *why* it is inert.
  let finalReason: XssReason = reason;
  if (!executes && reason === 'inert') {
    const wasDangerous = analyse(context, payload.value).executes;
    if (wasDangerous) {
      finalReason =
        defense === 'sanitize'
          ? 'blocked-sanitize'
          : defense === 'url-validate'
            ? 'blocked-url'
            : defense === 'none'
              ? 'inert'
              : 'blocked-encode';
    }
  }

  return {
    context,
    defense,
    payloadId: payload.id,
    encoded,
    rendered,
    executes,
    reason: finalReason,
    appropriate,
    recommended,
  };
}

/** The appropriate encoder(s) for a context (first is the primary choice). */
export function appropriateDefenses(
  context: XssContext,
): readonly XssDefense[] {
  return APPROPRIATE[context];
}
