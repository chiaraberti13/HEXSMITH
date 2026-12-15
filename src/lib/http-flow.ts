import {
  buildSetCookie,
  evaluateCookie,
  type CookieLabConfig,
} from './cookie-lab.ts';

/**
 * HTTP flow lab engine (HS-G01): virtual browser → simulated WAF → simulated
 * server → response. Pure and deterministic over a CLOSED set of synthetic
 * requests and server policies. It models what a browser and a server would do;
 * it never sends traffic, never executes scripts and has no persistence.
 */
export type CspMode = 'none' | 'weak' | 'strict';
export type CorsMode = 'none' | 'reflect' | 'allowlist';
export type WafMode = 'off' | 'detect' | 'block';

export interface FlowConfig {
  cookie: CookieLabConfig;
  csp: CspMode;
  cors: CorsMode;
  waf: WafMode;
  /** Context-aware output encoding on the reflected page. */
  escapeOutput: boolean;
}

export const FLOW_REQUEST_IDS = ['account', 'search', 'profile'] as const;
export type FlowRequestId = (typeof FLOW_REQUEST_IDS)[number];

export const DEFAULT_FLOW_CONFIG: FlowConfig = {
  cookie: {
    secure: false,
    httpOnly: false,
    sameSite: 'unset',
    hostPrefix: false,
    domain: false,
  },
  csp: 'none',
  cors: 'none',
  waf: 'off',
  escapeOutput: false,
};

export const HARDENED_FLOW_CONFIG: FlowConfig = {
  cookie: {
    secure: true,
    httpOnly: true,
    sameSite: 'Strict',
    hostPrefix: true,
    domain: false,
  },
  csp: 'strict',
  cors: 'allowlist',
  waf: 'detect',
  escapeOutput: true,
};

export interface Header {
  name: string;
  value: string;
}

export type ObservationCode =
  | 'cookie.scriptReadable'
  | 'cookie.scriptHidden'
  | 'cookie.crossSiteSent'
  | 'cookie.crossSiteBlocked'
  | 'cookie.plainHttpSent'
  | 'cookie.rejected'
  | 'csp.absent'
  | 'csp.inlineAllowed'
  | 'csp.inlineBlocked'
  | 'reflect.raw'
  | 'reflect.escaped'
  | 'cors.reflects'
  | 'cors.allowlisted'
  | 'cors.none'
  | 'waf.off'
  | 'waf.logged'
  | 'waf.blocked';

export interface Observation {
  /** Stable id, also used as the evidence reference in the notebook. */
  id: string;
  code: ObservationCode;
  /** Header or log line the observation is based on. */
  source: string;
}

export interface FlowLog {
  /** Synthetic UTC time, `HH:MM:SS.mmm`. */
  time: string;
  actor: 'browser' | 'waf' | 'server';
  code:
    | 'request'
    | 'waf.pass'
    | 'waf.logged'
    | 'waf.blocked'
    | 'served'
    | 'response';
}

export interface FlowOutcome {
  requestId: FlowRequestId;
  request: { method: string; url: string; headers: Header[] };
  response: { status: number; headers: Header[] };
  /** Whether the server processed the request (CORS does not stop that). */
  serverProcessed: boolean;
  observations: Observation[];
  logs: FlowLog[];
}

const REQUESTS: Record<
  FlowRequestId,
  { method: string; url: string; headers: Header[] }
> = {
  account: {
    method: 'GET',
    url: 'https://portal.example/account',
    headers: [
      { name: 'Host', value: 'portal.example' },
      { name: 'Accept', value: 'application/json' },
    ],
  },
  search: {
    method: 'GET',
    url: 'https://portal.example/search?q=%3Cdemo-tag%3E',
    headers: [
      { name: 'Host', value: 'portal.example' },
      { name: 'Accept', value: 'text/html' },
    ],
  },
  profile: {
    method: 'GET',
    url: 'https://api.portal.example/profile',
    headers: [
      { name: 'Host', value: 'api.portal.example' },
      { name: 'Origin', value: 'https://other.example' },
      { name: 'Accept', value: 'application/json' },
    ],
  },
};

const CSP_VALUE: Record<Exclude<CspMode, 'none'>, string> = {
  weak: "default-src 'self'; script-src 'self' 'unsafe-inline'",
  strict: "default-src 'self'; script-src 'self'; object-src 'none'",
};

export function evaluateFlow(
  config: FlowConfig,
  requestId: FlowRequestId,
): FlowOutcome {
  const request = REQUESTS[requestId];
  // The search request carries an inert marker that looks like markup to the WAF.
  const markup = requestId === 'search';
  const logs: FlowLog[] = [
    { time: '10:42:01.000', actor: 'browser', code: 'request' },
  ];
  const observations: Observation[] = [];
  const headers: Header[] = [];

  // WAF stage: only matches the inert marker, never executes anything.
  let blocked = false;
  if (markup && config.waf === 'block') {
    blocked = true;
    logs.push({ time: '10:42:01.012', actor: 'waf', code: 'waf.blocked' });
    observations.push({
      id: `${requestId}:waf`,
      code: 'waf.blocked',
      source: 'waf log',
    });
  } else if (markup && config.waf === 'detect') {
    logs.push({ time: '10:42:01.012', actor: 'waf', code: 'waf.logged' });
    observations.push({
      id: `${requestId}:waf`,
      code: 'waf.logged',
      source: 'waf log',
    });
  } else {
    logs.push({ time: '10:42:01.012', actor: 'waf', code: 'waf.pass' });
    if (markup) {
      observations.push({
        id: `${requestId}:waf`,
        code: 'waf.off',
        source: 'waf log',
      });
    }
  }

  if (blocked) {
    logs.push({ time: '10:42:01.020', actor: 'browser', code: 'response' });
    return {
      requestId,
      request,
      response: {
        status: 403,
        headers: [{ name: 'Content-Type', value: 'text/plain' }],
      },
      serverProcessed: false,
      observations,
      logs,
    };
  }

  logs.push({ time: '10:42:01.040', actor: 'server', code: 'served' });
  headers.push({
    name: 'Content-Type',
    value:
      requestId === 'search' ? 'text/html; charset=utf-8' : 'application/json',
  });

  if (requestId === 'account') {
    const cookie = evaluateCookie(config.cookie);
    headers.push({ name: 'Set-Cookie', value: buildSetCookie(config.cookie) });
    if (!cookie.accepted) {
      observations.push({
        id: 'account:cookie',
        code: 'cookie.rejected',
        source: 'Set-Cookie',
      });
    } else {
      const fact = (id: string) => cookie.facts.find((f) => f.id === id)?.value;
      observations.push(
        {
          id: 'account:cookie-script',
          code: fact('scriptRead')
            ? 'cookie.scriptReadable'
            : 'cookie.scriptHidden',
          source: 'Set-Cookie',
        },
        {
          id: 'account:cookie-xsite',
          code: fact('crossSitePost')
            ? 'cookie.crossSiteSent'
            : 'cookie.crossSiteBlocked',
          source: 'Set-Cookie',
        },
      );
      if (fact('plainHttp')) {
        observations.push({
          id: 'account:cookie-http',
          code: 'cookie.plainHttpSent',
          source: 'Set-Cookie',
        });
      }
    }
  }

  if (config.csp !== 'none') {
    headers.push({
      name: 'Content-Security-Policy',
      value: CSP_VALUE[config.csp],
    });
  }

  if (requestId === 'search') {
    observations.push({
      id: 'search:reflect',
      code: config.escapeOutput ? 'reflect.escaped' : 'reflect.raw',
      source: 'response body',
    });
    if (!config.escapeOutput) {
      observations.push({
        id: 'search:csp',
        code:
          config.csp === 'none'
            ? 'csp.absent'
            : config.csp === 'weak'
              ? 'csp.inlineAllowed'
              : 'csp.inlineBlocked',
        source: 'Content-Security-Policy',
      });
    }
  }

  if (requestId === 'profile') {
    if (config.cors === 'reflect') {
      headers.push(
        { name: 'Access-Control-Allow-Origin', value: 'https://other.example' },
        { name: 'Access-Control-Allow-Credentials', value: 'true' },
      );
    } else if (config.cors === 'allowlist') {
      headers.push({
        name: 'Access-Control-Allow-Origin',
        value: 'https://app.portal.example',
      });
    }
    observations.push({
      id: 'profile:cors',
      code:
        config.cors === 'reflect'
          ? 'cors.reflects'
          : config.cors === 'allowlist'
            ? 'cors.allowlisted'
            : 'cors.none',
      source: 'Access-Control-Allow-Origin',
    });
  }

  logs.push({ time: '10:42:01.055', actor: 'browser', code: 'response' });
  return {
    requestId,
    request,
    response: { status: 200, headers },
    serverProcessed: true,
    observations,
    logs,
  };
}

export interface FlowDiff {
  status?: { before: number; after: number };
  headersAdded: Header[];
  headersRemoved: Header[];
  headersChanged: { name: string; before: string; after: string }[];
  observationsChanged: {
    id: string;
    before?: ObservationCode | undefined;
    after?: ObservationCode | undefined;
  }[];
}

export function diffFlow(before: FlowOutcome, after: FlowOutcome): FlowDiff {
  const b = new Map(before.response.headers.map((h) => [h.name, h.value]));
  const a = new Map(after.response.headers.map((h) => [h.name, h.value]));
  const diff: FlowDiff = {
    headersAdded: [],
    headersRemoved: [],
    headersChanged: [],
    observationsChanged: [],
  };
  if (before.response.status !== after.response.status) {
    diff.status = {
      before: before.response.status,
      after: after.response.status,
    };
  }
  for (const [name, value] of a) {
    if (!b.has(name)) diff.headersAdded.push({ name, value });
    else if (b.get(name) !== value) {
      diff.headersChanged.push({ name, before: b.get(name)!, after: value });
    }
  }
  for (const [name, value] of b) {
    if (!a.has(name)) diff.headersRemoved.push({ name, value });
  }
  const bo = new Map(before.observations.map((o) => [o.id, o.code]));
  const ao = new Map(after.observations.map((o) => [o.id, o.code]));
  for (const id of new Set([...bo.keys(), ...ao.keys()])) {
    if (bo.get(id) !== ao.get(id)) {
      diff.observationsChanged.push({
        id,
        before: bo.get(id),
        after: ao.get(id),
      });
    }
  }
  return diff;
}

export type NoteKind = 'fact' | 'hypothesis';
export type Confidence = 'low' | 'medium' | 'high';
export interface NotebookEntry {
  id: number;
  kind: NoteKind;
  text: string;
  /** Observation id the entry rests on; empty for free hypotheses. */
  evidenceId: string;
  confidence: Confidence;
}

/**
 * Markdown report of the notebook. Facts and hypotheses are kept apart; text is
 * escaped so notebook content cannot inject markup or links.
 */
export function buildFlowReport(
  entries: readonly NotebookEntry[],
  labels: Record<
    | 'title'
    | 'scope'
    | 'facts'
    | 'hypotheses'
    | 'none'
    | 'limits'
    | 'scopeText'
    | 'limitsText'
    | 'confidence',
    string
  >,
): string {
  const esc = (s: string) =>
    s.replace(/[\\`*_{}[\]<>()#+!|~]/g, '\\$&').replace(/\s+/g, ' ');
  const line = (e: NotebookEntry) =>
    `- ${esc(e.text)}${e.evidenceId ? ` (${e.evidenceId})` : ''} — ${labels.confidence}: ${e.confidence}`;
  const part = (kind: NoteKind) => {
    const list = entries.filter((e) => e.kind === kind).map(line);
    return list.length ? list.join('\n') : `- ${labels.none}`;
  };
  return [
    `# ${labels.title}`,
    `## ${labels.scope}`,
    labels.scopeText,
    `## ${labels.facts}`,
    part('fact'),
    `## ${labels.hypotheses}`,
    part('hypothesis'),
    `## ${labels.limits}`,
    labels.limitsText,
  ].join('\n\n');
}

export interface FlowReportMeta {
  title: string;
  scopeText: string;
  limitsText: string;
}

/**
 * Structured (JSON) report of the notebook, for a machine-readable export.
 * Deterministic and dependency-free; facts and hypotheses stay apart, each with
 * its evidence reference and confidence. No escaping gymnastics are needed —
 * JSON.stringify quotes the synthetic text safely. Keys are stable so the shape
 * can be relied on (schema version included).
 */
export function buildFlowReportJson(
  entries: readonly NotebookEntry[],
  meta: FlowReportMeta,
): string {
  const pick = (kind: NoteKind) =>
    entries
      .filter((e) => e.kind === kind)
      .map((e) => ({
        text: e.text,
        evidenceId: e.evidenceId || null,
        confidence: e.confidence,
      }));
  return JSON.stringify(
    {
      schema: 'hexsmith.flow-report/1',
      title: meta.title,
      scope: meta.scopeText,
      facts: pick('fact'),
      hypotheses: pick('hypothesis'),
      limits: meta.limitsText,
    },
    null,
    2,
  );
}
