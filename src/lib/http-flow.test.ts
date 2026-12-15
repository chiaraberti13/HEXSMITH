import { describe, expect, it } from 'vitest';
import {
  buildFlowReport,
  buildFlowReportJson,
  DEFAULT_FLOW_CONFIG,
  diffFlow,
  evaluateFlow,
  FLOW_REQUEST_IDS,
  HARDENED_FLOW_CONFIG,
  type NotebookEntry,
} from './http-flow.ts';

const codes = (o: ReturnType<typeof evaluateFlow>) =>
  o.observations.map((x) => x.code);

describe('http flow lab', () => {
  it('weak baseline: readable cookie, no CSP, raw reflection, no WAF', () => {
    expect(codes(evaluateFlow(DEFAULT_FLOW_CONFIG, 'account'))).toContain(
      'cookie.scriptReadable',
    );
    const search = evaluateFlow(DEFAULT_FLOW_CONFIG, 'search');
    expect(codes(search)).toEqual(
      expect.arrayContaining(['reflect.raw', 'csp.absent', 'waf.off']),
    );
    expect(
      search.response.headers.some((h) => h.name === 'Content-Security-Policy'),
    ).toBe(false);
  });
  it('hardened config changes the response and the observations', () => {
    const before = evaluateFlow(DEFAULT_FLOW_CONFIG, 'account');
    const after = evaluateFlow(HARDENED_FLOW_CONFIG, 'account');
    expect(
      after.response.headers.find((h) => h.name === 'Set-Cookie')?.value,
    ).toContain('HttpOnly');
    const diff = diffFlow(before, after);
    expect(diff.headersChanged.map((h) => h.name)).toContain('Set-Cookie');
    expect(diff.observationsChanged.length).toBeGreaterThan(0);
  });
  it('WAF block stops the request before the server; detect only logs', () => {
    const blocked = evaluateFlow(
      { ...DEFAULT_FLOW_CONFIG, waf: 'block' },
      'search',
    );
    expect(blocked.response.status).toBe(403);
    expect(blocked.serverProcessed).toBe(false);
    expect(blocked.logs.map((l) => l.code)).not.toContain('served');
    const detect = evaluateFlow(
      { ...DEFAULT_FLOW_CONFIG, waf: 'detect' },
      'search',
    );
    expect(detect.response.status).toBe(200);
    expect(codes(detect)).toContain('waf.logged');
  });
  it('CSP is not sanitization: strict CSP reports blocked, yet markup stays raw', () => {
    const o = evaluateFlow({ ...DEFAULT_FLOW_CONFIG, csp: 'strict' }, 'search');
    expect(codes(o)).toEqual(
      expect.arrayContaining(['reflect.raw', 'csp.inlineBlocked']),
    );
    expect(
      codes(
        evaluateFlow({ ...DEFAULT_FLOW_CONFIG, escapeOutput: true }, 'search'),
      ),
    ).toContain('reflect.escaped');
  });
  it('CORS never prevents server processing', () => {
    for (const cors of ['none', 'reflect', 'allowlist'] as const) {
      expect(
        evaluateFlow({ ...DEFAULT_FLOW_CONFIG, cors }, 'profile')
          .serverProcessed,
      ).toBe(true);
    }
    expect(
      codes(
        evaluateFlow({ ...DEFAULT_FLOW_CONFIG, cors: 'reflect' }, 'profile'),
      ),
    ).toContain('cors.reflects');
  });
  it('is deterministic and handles every request id', () => {
    for (const id of FLOW_REQUEST_IDS) {
      expect(evaluateFlow(HARDENED_FLOW_CONFIG, id)).toEqual(
        evaluateFlow(HARDENED_FLOW_CONFIG, id),
      );
    }
  });
  it('report separates facts from hypotheses and escapes markup', () => {
    const entries: NotebookEntry[] = [
      {
        id: 1,
        kind: 'fact',
        text: 'Header <b>x</b> [a](http://e)',
        evidenceId: 'account:cookie',
        confidence: 'high',
      },
      {
        id: 2,
        kind: 'hypothesis',
        text: 'maybe',
        evidenceId: '',
        confidence: 'low',
      },
    ];
    const md = buildFlowReport(entries, {
      title: 'T',
      scope: 'S',
      facts: 'F',
      hypotheses: 'H',
      none: '-',
      limits: 'L',
      scopeText: 'x',
      limitsText: 'y',
      confidence: 'c',
    });
    expect(md.indexOf('## F')).toBeLessThan(md.indexOf('## H'));
    expect(md).not.toContain('<b>');
    expect(md).not.toContain('[a](');
  });

  it('JSON report is structured, parses, and keeps facts and hypotheses apart', () => {
    const entries: NotebookEntry[] = [
      {
        id: 1,
        kind: 'fact',
        text: 'Observed <b>header</b>',
        evidenceId: 'account:cookie',
        confidence: 'high',
      },
      {
        id: 2,
        kind: 'hypothesis',
        text: 'maybe weak',
        evidenceId: '',
        confidence: 'low',
      },
    ];
    const json = buildFlowReportJson(entries, {
      title: 'T',
      scopeText: 'S',
      limitsText: 'L',
    });
    const parsed = JSON.parse(json) as {
      schema: string;
      facts: { text: string; evidenceId: string | null; confidence: string }[];
      hypotheses: { evidenceId: string | null }[];
    };
    expect(parsed.schema).toBe('hexsmith.flow-report/1');
    expect(parsed.facts).toHaveLength(1);
    expect(parsed.facts[0]).toEqual({
      text: 'Observed <b>header</b>',
      evidenceId: 'account:cookie',
      confidence: 'high',
    });
    expect(parsed.hypotheses).toHaveLength(1);
    expect(parsed.hypotheses[0]!.evidenceId).toBeNull();
  });
});
