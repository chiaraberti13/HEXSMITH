import { describe, expect, it } from 'vitest';
import {
  PROXY_PRESETS,
  evaluateProxy,
  inspectedString,
  isMalicious,
  percentDecodeStable,
  type ProxyPreset,
  type ProxyRequest,
} from './proxy-waf.ts';

function preset(id: string): ProxyRequest {
  return (PROXY_PRESETS.find((p: ProxyPreset) => p.id === id) as ProxyPreset)
    .request;
}

describe('percentDecodeStable', () => {
  it('decodes %XX, including repeated passes for double-encoding', () => {
    expect(percentDecodeStable('%27%20union')).toBe("' union");
    expect(percentDecodeStable('%2527')).toBe("'"); // %2527 → %27 → '
  });
});

describe('isMalicious (structural ground truth)', () => {
  it('benign prose with a keyword is NOT malicious', () => {
    expect(isMalicious(preset('benign'))).toBe(false);
  });
  it('a union-select payload is malicious, encoded or not', () => {
    expect(isMalicious(preset('sqli-raw'))).toBe(true);
    expect(isMalicious(preset('sqli-encoded'))).toBe(true);
  });
});

describe('WAF off', () => {
  it('inspects nothing and never blocks; a malicious payload reaches the sink', () => {
    const r = evaluateProxy(preset('sqli-raw'), 'off');
    expect(r.blocked).toBe(false);
    expect(r.matched).toEqual([]);
    expect(r.sinkReached).toBe(true);
    expect(r.status).toBe(200);
  });
});

describe('naive WAF', () => {
  it('blocks a raw payload whose literal keywords match', () => {
    const r = evaluateProxy(preset('sqli-raw'), 'naive');
    expect(r.blocked).toBe(true);
    expect(r.matched).toContain('kw-union');
    expect(r.status).toBe(403);
    expect(r.sinkReached).toBe(false);
  });

  it('is BYPASSED by the same payload percent-encoded (the gem)', () => {
    const r = evaluateProxy(preset('sqli-encoded'), 'naive');
    expect(r.blocked).toBe(false);
    expect(r.malicious).toBe(true);
    expect(r.bypass).toBe(true);
    expect(r.sinkReached).toBe(true);
  });

  it('over-blocks a benign query containing a keyword (false positive)', () => {
    const r = evaluateProxy(preset('benign'), 'naive');
    expect(r.blocked).toBe(true);
    expect(r.malicious).toBe(false);
    expect(r.falsePositive).toBe(true);
  });
});

describe('normalizing WAF', () => {
  it('decodes first, so it catches the encoded payload', () => {
    const r = evaluateProxy(preset('sqli-encoded'), 'normalizing');
    expect(r.inspected).toContain('union select');
    expect(r.blocked).toBe(true);
    expect(r.bypass).toBe(false);
  });

  it('still over-blocks the benign keyword query (signatures are crude)', () => {
    const r = evaluateProxy(preset('benign'), 'normalizing');
    expect(r.falsePositive).toBe(true);
  });
});

describe('server routing after the WAF', () => {
  it('a protected route needs a valid token even when the WAF allows it', () => {
    const r = evaluateProxy(preset('admin'), 'normalizing');
    expect(r.blocked).toBe(false);
    expect(r.status).toBe(401);
    expect(r.reason).toBe('auth-required');
  });

  it('a valid token reaches the route', () => {
    const r = evaluateProxy(
      { ...preset('admin'), auth: 'valid' },
      'normalizing',
    );
    expect(r.status).toBe(200);
    expect(r.reason).toBe('ok');
  });
});

describe('inspectedString', () => {
  it('is empty when the WAF is off and raw vs decoded otherwise', () => {
    const req = preset('sqli-encoded');
    expect(inspectedString(req, 'off')).toBe('');
    expect(inspectedString(req, 'naive')).not.toContain('union select');
    expect(inspectedString(req, 'normalizing')).toContain('union select');
  });
});
