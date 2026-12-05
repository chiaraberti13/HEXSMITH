// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { corsReport, parseCorsHeaders } from './cors.ts';
import { isWfError } from '../core/index.ts';
import { translate } from '../i18n/index.ts';

describe('CORS analyzer', () => {
  it('parses the recognised headers case-insensitively', () => {
    const headers = parseCorsHeaders(
      'Origin: https://app.example\nAccess-Control-Allow-Origin: *\nACCESS-CONTROL-ALLOW-CREDENTIALS: true',
    );
    expect(headers.origin).toBe('https://app.example');
    expect(headers.acao).toBe('*');
    expect(headers.acac).toBe('true');
  });

  it('flags a reflected origin with credentials as dangerous', () => {
    const report = corsReport(
      parseCorsHeaders(
        'Origin: https://evil.example\nAccess-Control-Allow-Origin: https://evil.example\nAccess-Control-Allow-Credentials: true',
      ),
    );
    const acao = report.fields.find(
      (f) => f.label === 'access-control-allow-origin',
    );
    expect(acao?.valueKey).toBe('report.cors.acaoReflect');
    expect(acao?.severity).toBe('danger');
    expect(acao?.valueParams).toEqual({ origin: 'https://evil.example' });
  });

  it('treats a reflected origin without credentials as a warning only', () => {
    const report = corsReport(
      parseCorsHeaders(
        'Origin: https://app.example\nAccess-Control-Allow-Origin: https://app.example',
      ),
    );
    const acao = report.fields.find(
      (f) => f.label === 'access-control-allow-origin',
    );
    expect(acao?.severity).toBe('warn');
  });

  it('flags a null origin as dangerous and a wildcard as a warning', () => {
    const nullReport = corsReport(
      parseCorsHeaders('Access-Control-Allow-Origin: null'),
    );
    expect(nullReport.fields[0]?.severity).toBe('danger');
    const wildcardReport = corsReport(
      parseCorsHeaders('Access-Control-Allow-Origin: *'),
    );
    expect(wildcardReport.fields[0]?.severity).toBe('warn');
  });

  it('notes that a wildcard with credentials is not honored by browsers', () => {
    const report = corsReport(
      parseCorsHeaders(
        'Access-Control-Allow-Origin: *\nAccess-Control-Allow-Credentials: true',
      ),
    );
    expect(
      report.fields.some(
        (f) => f.valueKey === 'report.cors.wildcardCredentials',
      ),
    ).toBe(true);
  });

  it('treats a specific allowlisted origin as informational', () => {
    const report = corsReport(
      parseCorsHeaders('Access-Control-Allow-Origin: https://partner.example'),
    );
    const acao = report.fields[0];
    expect(acao?.severity).toBe('info');
    expect(acao?.valueKey).toBeUndefined();
    expect(acao?.value).toBe('https://partner.example');
  });

  it('localizes report phrases to the selected language', () => {
    const report = corsReport(
      parseCorsHeaders('Access-Control-Allow-Origin: *'),
    );
    const acao = report.fields[0];
    expect(acao?.valueKey).toBeDefined();
    expect(translate('it', acao!.valueKey!)).toBe(
      'qualsiasi origine può leggere la risposta',
    );
    expect(translate('en', acao!.valueKey!)).toBe(
      'any origin may read the response',
    );
  });

  it('rejects input without any recognised header', () => {
    try {
      parseCorsHeaders('just some text\nno headers here');
      expect.unreachable();
    } catch (error) {
      expect(isWfError(error) && error.code).toBe('INVALID_INPUT');
    }
  });
});
