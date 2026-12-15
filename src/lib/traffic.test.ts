import { describe, expect, it } from 'vitest';
import {
  CAPTURE,
  analyzeFlow,
  decodeDnsMessage,
  decodeDnsName,
  decodeSniExtension,
  dissectFrame,
  flows,
  hexToBytes,
  parseHttpRequestHead,
  parseHttpResponseHead,
} from './traffic.ts';

describe('hexToBytes', () => {
  it('parses hex into bytes and rejects malformed input', () => {
    expect(Array.from(hexToBytes('00ff1a'))).toEqual([0, 255, 26]);
    expect(() => hexToBytes('xyz')).toThrow();
    expect(() => hexToBytes('abc')).toThrow();
  });
});

describe('decodeDnsName', () => {
  it('decodes label-format names', () => {
    const bytes = hexToBytes('06706f7274616c076578616d706c6500');
    expect(decodeDnsName(bytes, 0).name).toBe('portal.example');
  });
});

describe('decodeDnsMessage', () => {
  it('parses a query question', () => {
    const q = CAPTURE.find((f) => f.id === 'f1')!;
    const m = decodeDnsMessage(q.hex!);
    expect(m.isResponse).toBe(false);
    expect(m.question).toEqual({ name: 'portal.example', type: 'A' });
    expect(m.answers).toHaveLength(0);
  });

  it('parses a response answer with a compression pointer', () => {
    const r = CAPTURE.find((f) => f.id === 'f2')!;
    const m = decodeDnsMessage(r.hex!);
    expect(m.isResponse).toBe(true);
    expect(m.question.name).toBe('portal.example');
    expect(m.answers[0]).toEqual({
      name: 'portal.example',
      type: 'A',
      ttl: 300,
      address: '198.51.100.10',
    });
  });

  it('parses the second flow (status.example, RFC 5737 TEST-NET-3)', () => {
    const r = CAPTURE.find((f) => f.id === 'f6')!;
    const m = decodeDnsMessage(r.hex!);
    expect(m.question.name).toBe('status.example');
    expect(m.answers[0]!.address).toBe('203.0.113.20');
    expect(m.answers[0]!.ttl).toBe(60);
  });
});

describe('decodeSniExtension', () => {
  it('extracts the server name from the TLS server_name extension', () => {
    const ch = CAPTURE.find((f) => f.id === 'f3')!;
    expect(decodeSniExtension(ch.hex!)).toBe('portal.example');
  });
});

describe('http head parsers', () => {
  it('parses a request head including the Host and Cookie', () => {
    const req = CAPTURE.find((f) => f.id === 'f7')!;
    const r = parseHttpRequestHead(req.text!);
    expect(r.method).toBe('GET');
    expect(r.target).toBe('/health');
    expect(r.host).toBe('status.example');
    expect(r.headers.find(([k]) => k === 'Cookie')?.[1]).toBe(
      'session=demo-7f3a',
    );
  });

  it('parses a response status line', () => {
    const res = CAPTURE.find((f) => f.id === 'f8')!;
    const r = parseHttpResponseHead(res.text!);
    expect(r.status).toBe(200);
    expect(r.reason).toBe('OK');
  });
});

describe('dissectFrame', () => {
  it('marks SNI as computed and version/cipher as synthetic metadata', () => {
    const ch = CAPTURE.find((f) => f.id === 'f3')!;
    const rows = dissectFrame(ch);
    const sni = rows.find((r) => r.key === 'tls.sni')!;
    expect(sni.value).toBe('portal.example');
    expect(sni.computed).toBe(true);
    expect(rows.find((r) => r.key === 'tls.version')!.computed).toBe(false);
  });

  it('returns no rows for an opaque encrypted record', () => {
    const app = CAPTURE.find((f) => f.id === 'f4')!;
    expect(dissectFrame(app)).toEqual([]);
    expect(app.opaqueBytes).toBeGreaterThan(0);
  });

  it('exposes the plain-HTTP request path and cookie', () => {
    const req = CAPTURE.find((f) => f.id === 'f7')!;
    const rows = dissectFrame(req);
    expect(rows.find((r) => r.key === 'http.target')!.value).toBe('/health');
    expect(rows.find((r) => r.key === 'http.cookie')!.value).toBe(
      'session=demo-7f3a',
    );
  });
});

describe('analyzeFlow', () => {
  it('HTTPS flow: host leaks via DNS and SNI, payload opaque (the gem)', () => {
    const a = analyzeFlow('A');
    expect(a.scheme).toBe('https');
    expect(a.host).toBe('portal.example');
    expect(a.hostSources).toEqual(['dns', 'sni']);
    expect(a.payloadObservable).toBe(false);
  });

  it('plain-HTTP flow: whole request observable', () => {
    const b = analyzeFlow('B');
    expect(b.scheme).toBe('http');
    expect(b.host).toBe('status.example');
    expect(b.hostSources).toEqual(['dns', 'http-host']);
    expect(b.payloadObservable).toBe(true);
  });

  it('lists both flows in capture order', () => {
    expect(flows()).toEqual(['A', 'B']);
  });
});
