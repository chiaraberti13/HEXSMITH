// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { httpRequestReport, parseHttpRequest } from './http.ts';
import { isWfError } from '../core/index.ts';
import { translate } from '../i18n/index.ts';

describe('HTTP request inspector', () => {
  it('parses the request line and headers (CRLF or LF)', () => {
    const request = parseHttpRequest(
      'GET /path?q=1 HTTP/1.1\r\nHost: example.com\r\nAccept: */*\r\n',
    );
    expect(request.method).toBe('GET');
    expect(request.target).toBe('/path?q=1');
    expect(request.version).toBe('HTTP/1.1');
    expect(request.headers).toEqual([
      { name: 'Host', value: 'example.com' },
      { name: 'Accept', value: '*/*' },
    ]);
  });

  it('keeps colons inside a header value (Host with port)', () => {
    const request = parseHttpRequest('GET / HTTP/1.1\nHost: example.com:8443');
    expect(request.headers[0]).toEqual({
      name: 'Host',
      value: 'example.com:8443',
    });
  });

  it('stops at the blank line separating headers from the body', () => {
    const request = parseHttpRequest(
      'POST /a HTTP/1.1\nHost: x\n\nbody: not-a-header\n',
    );
    expect(request.headers).toEqual([{ name: 'Host', value: 'x' }]);
  });

  it('warns when the Host header is missing', () => {
    const report = httpRequestReport(parseHttpRequest('GET / HTTP/1.1'));
    const host = report.fields.find((f) => f.label === 'Host');
    expect(host?.severity).toBe('warn');
    expect(host?.valueKey).toBe('report.http.hostMissing');
  });

  it('warns on a duplicate Host header', () => {
    const report = httpRequestReport(
      parseHttpRequest('GET / HTTP/1.1\nHost: a\nHost: b'),
    );
    const host = report.fields.filter((f) => f.label === 'Host').at(-1);
    expect(host?.valueKey).toBe('report.http.hostDuplicate');
    expect(host?.severity).toBe('warn');
  });

  it('flags Content-Length together with Transfer-Encoding as dangerous', () => {
    const report = httpRequestReport(
      parseHttpRequest(
        'POST / HTTP/1.1\nHost: x\nContent-Length: 5\nTransfer-Encoding: chunked',
      ),
    );
    const note = report.fields.find((f) => f.valueKey === 'report.http.clTe');
    expect(note?.severity).toBe('danger');
    expect(translate('it', note!.valueKey!)).toMatch(/smuggling/);
    expect(translate('en', note!.valueKey!)).toMatch(/smuggling/);
  });

  it('rejects a malformed request line with a structured error', () => {
    for (const bad of ['not a request', 'GET /', 'GET / HTTP/1.1 extra', '']) {
      try {
        parseHttpRequest(bad);
        expect.unreachable();
      } catch (error) {
        expect(isWfError(error) && error.code).toBe('INVALID_INPUT');
      }
    }
  });

  it('rejects a malformed header line', () => {
    try {
      parseHttpRequest('GET / HTTP/1.1\nnot-a-header');
      expect.unreachable();
    } catch (error) {
      expect(isWfError(error) && error.code).toBe('INVALID_INPUT');
    }
  });
});

it('evaluates all HTTP learning fixtures with the actual inspector', async () => {
  const { SIMULATION_BY_ID } = await import('../content/simulations.ts');
  const cases = SIMULATION_BY_ID.get('http')!.cases;
  expect(cases).toHaveLength(3);
  const fields = cases.map(
    (item) => httpRequestReport(parseHttpRequest(item.input)).fields,
  );
  expect(fields[0]!.some((field) => field.severity === 'warn')).toBe(false);
  expect(
    fields[1]!.some((field) => field.valueKey === 'report.http.hostDuplicate'),
  ).toBe(true);
  expect(
    fields[2]!.some((field) => field.valueKey === 'report.http.hostMissing'),
  ).toBe(true);
});
