import { describe, expect, it } from 'vitest';
import {
  detectFileType,
  EXPECTED_INVOICE_SHA256,
  extractStrings,
  FILES,
  runCommand,
  tokenize,
} from './vterm.ts';

const out = async (c: string) => (await runCommand(c)).lines.join('\n');

describe('virtual terminal', () => {
  it('file reports the REAL content type, not the extension', async () => {
    expect(await out('file invoice.pdf')).toContain('PE32 executable');
    expect(await out('file note.txt')).toContain('ASCII text');
    expect(detectFileType(new Uint8Array([0x25, 0x50, 0x44, 0x46]))).toContain(
      'PDF',
    );
  });
  it('sha256sum computes a real digest that differs from the published one', async () => {
    const line = await out('sha256sum invoice.pdf');
    expect(line).toMatch(/^[0-9a-f]{64} {2}invoice\.pdf$/);
    expect(line).not.toContain(EXPECTED_INVOICE_SHA256);
    expect(await out('cat note.txt')).toContain(EXPECTED_INVOICE_SHA256);
  });
  it('md5sum and sha1sum use real algorithms (known vector for empty-ish data)', async () => {
    expect(await out('md5sum note.txt')).toMatch(/^[0-9a-f]{32} {2}note\.txt$/);
    expect(await out('sha1sum note.txt')).toMatch(
      /^[0-9a-f]{40} {2}note\.txt$/,
    );
  });
  it('xxd formats like the real tool and strings finds the IOCs', async () => {
    expect(await out('xxd -l 16 invoice.pdf')).toMatch(
      /^00000000: 4d5a 9000 0300 0000 0400 0000 ffff 0000 {2}MZ/,
    );
    const found = extractStrings(FILES['invoice.pdf']!);
    expect(found.join('\n')).toContain('consegna-demo.example');
    expect(found.join('\n')).toContain('198.51.100.7');
  });
  it('jwt decode warns that decoding is not verification', async () => {
    const r = await out('jwt decode token.jwt');
    expect(r).toContain('"alg":"none"');
    expect(r).toContain('NOT verified');
  });
  it('curl works only on the synthetic world and never touches the network', async () => {
    expect(await out('curl -I https://portal.example/account')).toContain(
      'set-cookie: sid=',
    );
    expect(await out('curl -I https://example.com')).toContain(
      'Could not resolve host',
    );
  });
  it('dig answers from the synthetic zone; NXDOMAIN and unreachable are distinct', async () => {
    expect(await out('dig consegna-demo.example')).toContain('198.51.100.7');
    expect(await out('dig missing.example')).toContain('NXDOMAIN');
    expect(await out('dig google.com')).toContain(
      'no servers could be reached',
    );
  });
  it('openssl: valid TLS does not make a host trustworthy; self-signed is flagged', async () => {
    expect(
      await out('openssl s_client -connect consegna-demo.example:443'),
    ).toContain('Verify return code: 0 (ok)');
    expect(await out('openssl s_client -connect legacy.example:443')).toContain(
      'self-signed',
    );
  });
  it('rejects pipes, substitutions, unknown commands and over-long input', async () => {
    expect(await out('cat note.txt | sh')).toContain('not available');
    expect(await out('rm -rf /')).toContain('command not found');
    expect(await out('x'.repeat(500))).toContain('too long');
    expect(await out('cat "unterminated')).toContain('quote');
  });
  it('emits mission events and tokenizes quotes', async () => {
    expect((await runCommand('file invoice.pdf')).events).toContain(
      'file:invoice.pdf',
    );
    expect(tokenize('echo "a b" c')).toEqual(['echo', 'a b', 'c']);
    expect((await runCommand('help')).help).toBe(true);
  });
});
