import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { textToBytes } from '../core/index.ts';
import { FILES } from './vterm.ts';
import {
  analyzeArtifact,
  defangValue,
  extractIocs,
  redactIoc,
  redactedIocReport,
  type ArtifactIoc,
} from './artifact.ts';

describe('analyzeArtifact (EV-04-ART)', () => {
  it('flags the extension/signature mismatch of the synthetic invoice.pdf (a PE32)', async () => {
    const r = await analyzeArtifact('invoice.pdf', FILES['invoice.pdf']!);
    expect(r.claimedExtension).toBe('pdf');
    expect(r.signatureExtension).toBe('exe');
    expect(r.extensionMatches).toBe(false);
    expect(r.detectedType).toMatch(/PE32/);
    expect(r.magicHex.startsWith('4d 5a')).toBe(true);
    // MIME sniffing: the extension says PDF but the bytes sniff as an executable.
    expect(r.extensionMime).toBe('application/pdf');
    expect(r.signatureMime).toBe('application/x-msdownload');
  });

  it('leaves the signature MIME null for plain text and still maps the extension MIME', async () => {
    const r = await analyzeArtifact('note.txt', FILES['note.txt']!);
    expect(r.signatureMime).toBeNull();
    expect(r.extensionMime).toBe('text/plain');
  });

  it('computes hashes that match an independent implementation', async () => {
    for (const [name, bytes] of Object.entries(FILES)) {
      const r = await analyzeArtifact(name, bytes);
      const buf = Buffer.from(bytes);
      expect(r.hashes.md5, name).toBe(
        createHash('md5').update(buf).digest('hex'),
      );
      expect(r.hashes.sha1, name).toBe(
        createHash('sha1').update(buf).digest('hex'),
      );
      expect(r.hashes.sha256, name).toBe(
        createHash('sha256').update(buf).digest('hex'),
      );
      expect(r.size).toBe(bytes.length);
    }
  });

  it('extracts the synthetic indicators embedded in the PE32, without duplicating a URL host as a domain', async () => {
    const r = await analyzeArtifact('invoice.pdf', FILES['invoice.pdf']!);
    expect(r.iocs).toContainEqual({
      kind: 'url',
      value: 'http://consegna-demo.example/update.bin',
    });
    expect(r.iocs).toContainEqual({ kind: 'ipv4', value: '198.51.100.7' });
    // The URL's host must not reappear as a separate domain indicator.
    const domains = r.iocs
      .filter((i) => i.kind === 'domain')
      .map((i) => i.value);
    expect(domains).not.toContain('consegna-demo.example');
  });

  it('does not decide a match from an unknown signature (plain text)', async () => {
    const r = await analyzeArtifact('note.txt', FILES['note.txt']!);
    expect(r.signatureExtension).toBeNull();
    expect(r.extensionMatches).toBeNull();
    expect(r.detectedType).toMatch(/ASCII text/);
  });

  it('confirms a genuine match and tolerates benign aliases', async () => {
    const pdf = await analyzeArtifact(
      'report.pdf',
      textToBytes('%PDF-1.7\n...'),
    );
    expect(pdf.extensionMatches).toBe(true);
    const zip = new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0x00]);
    expect((await analyzeArtifact('bundle.jar', zip)).extensionMatches).toBe(
      true,
    );
    expect((await analyzeArtifact('photo.png', zip)).extensionMatches).toBe(
      false,
    );
  });
});

describe('extractIocs', () => {
  it('finds urls, ipv4 and plain domains, de-duplicated and deterministic', () => {
    const text =
      'see http://a.example/x and http://a.example/x again\n' +
      'host b.example reached from 203.0.113.9\n' +
      'C2=198.51.100.7';
    const iocs = extractIocs(text);
    expect(iocs.filter((i) => i.kind === 'url')).toEqual([
      { kind: 'url', value: 'http://a.example/x' },
    ]);
    expect(iocs).toContainEqual({ kind: 'domain', value: 'b.example' });
    expect(iocs).toContainEqual({ kind: 'ipv4', value: '203.0.113.9' });
    expect(iocs).toContainEqual({ kind: 'ipv4', value: '198.51.100.7' });
    // a.example is the URL host → not repeated as a domain
    expect(
      iocs.some((i) => i.kind === 'domain' && i.value === 'a.example'),
    ).toBe(false);
  });

  it('rejects malformed IPv4 (octet > 255) as an ipv4 indicator', () => {
    const iocs = extractIocs('bad 999.1.1.1 ok 10.0.0.1');
    expect(iocs.some((i) => i.kind === 'ipv4' && i.value === '999.1.1.1')).toBe(
      false,
    );
    expect(iocs).toContainEqual({ kind: 'ipv4', value: '10.0.0.1' });
  });
});

describe('indicator redaction (EV-04-ART)', () => {
  const url: ArtifactIoc = {
    kind: 'url',
    value: 'https://consegna-demo.example/update.bin',
  };
  const ip: ArtifactIoc = { kind: 'ipv4', value: '198.51.100.7' };
  const domain: ArtifactIoc = {
    kind: 'domain',
    value: 'consegna-demo.example',
  };

  it('defang neutralises the scheme and every dot', () => {
    expect(defangValue('https://a.example')).toBe('hxxps://a.example');
    expect(defangValue('http://a.example')).toBe('hxxp://a.example');
    expect(redactIoc(url, 'defang')).toBe(
      'hxxps://consegna-demo[.]example/update[.]bin',
    );
    expect(redactIoc(ip, 'defang')).toBe('198[.]51[.]100[.]7');
    // a defanged indicator is no longer a clickable/fetchable URL
    expect(redactIoc(url, 'defang')).not.toContain('https://');
  });

  it('mask removes the value and keeps only the kind', () => {
    expect(redactIoc(url, 'mask')).toBe('[redacted:url]');
    expect(redactIoc(domain, 'mask')).toBe('[redacted:domain]');
    expect(redactIoc(ip, 'mask')).not.toContain('198');
  });

  it('none leaves the observed value unchanged', () => {
    expect(redactIoc(url, 'none')).toBe(url.value);
  });

  it('builds a copy-ready block under the chosen mode', () => {
    const report = redactedIocReport([url, ip], 'defang');
    expect(report).toBe(
      'url\thxxps://consegna-demo[.]example/update[.]bin\nipv4\t198[.]51[.]100[.]7',
    );
    expect(redactedIocReport([url, ip], 'mask')).toBe(
      'url\t[redacted:url]\nipv4\t[redacted:ipv4]',
    );
  });
});
