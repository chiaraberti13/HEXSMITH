import { digestHex } from './hash.ts';
import { md5Hex } from './md5.ts';
import { detectFileType, extractStrings } from './vterm.ts';

/**
 * Artifact Explorer engine (EV-04-ART / HS-G02): REAL analysis of synthetic bytes.
 *
 * Every value here is computed from the bytes with the same primitives the virtual
 * terminal uses (`file`, `xxd`, `strings`, `sha256sum`/`md5sum`): magic-byte
 * signature detection, declared-extension comparison, cryptographic hashes, printable
 * strings and indicator extraction. Nothing is pre-written. The data is always
 * synthetic (reserved `.example` names, RFC 5737 addresses); no file is ever opened,
 * executed or fetched — the explorer only reads the bytes it is given.
 *
 * Teaching intent: the declared extension is not evidence of the content (a `.pdf`
 * can be a PE32), and an extracted indicator (a URL, an IP, a `C2=` label) is an
 * observation to verify, never by itself proof of malicious behaviour.
 */

export type IocKind = 'url' | 'ipv4' | 'domain';

export interface ArtifactIoc {
  kind: IocKind;
  value: string;
}

export interface ArtifactReport {
  name: string;
  size: number;
  /** First bytes as lowercase hex pairs, e.g. "4d 5a 90 00". */
  magicHex: string;
  /** Human description from the magic bytes (same as `file`). */
  detectedType: string;
  /** Extension claimed by the file name, lowercase without dot, or null. */
  claimedExtension: string | null;
  /** Extension the magic bytes imply, or null when the signature is unknown. */
  signatureExtension: string | null;
  /**
   * true/false when the signature is known and can be compared with the claimed
   * extension; null when the signature is unknown (plain text or opaque data), so
   * the UI says "cannot decide from the signature" rather than implying a match.
   */
  extensionMatches: boolean | null;
  /** MIME the magic bytes imply (what a browser would sniff), or null if unknown. */
  signatureMime: string | null;
  /** MIME the declared extension suggests, or null when the extension is unknown. */
  extensionMime: string | null;
  hashes: { md5: string; sha1: string; sha256: string };
  /** Printable runs (same as `strings`), capped for display. */
  strings: string[];
  /** Indicators extracted from the printable strings (synthetic data only). */
  iocs: ArtifactIoc[];
}

/** Magic-byte signatures → the extension and MIME that content normally carries. */
const SIGNATURES: readonly {
  sig: readonly number[];
  extension: string;
  mime: string;
}[] = [
  { sig: [0x4d, 0x5a], extension: 'exe', mime: 'application/x-msdownload' },
  { sig: [0x25, 0x50, 0x44, 0x46], extension: 'pdf', mime: 'application/pdf' },
  { sig: [0x89, 0x50, 0x4e, 0x47], extension: 'png', mime: 'image/png' },
  { sig: [0x50, 0x4b, 0x03, 0x04], extension: 'zip', mime: 'application/zip' },
  {
    sig: [0x7f, 0x45, 0x4c, 0x46],
    extension: 'elf',
    mime: 'application/x-executable',
  },
];

/** Declared extension → the MIME a server would usually label it with. */
const EXTENSION_MIME: Readonly<Record<string, string>> = {
  pdf: 'application/pdf',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  zip: 'application/zip',
  exe: 'application/x-msdownload',
  txt: 'text/plain',
  json: 'application/json',
  jwt: 'application/jwt',
  html: 'text/html',
  csv: 'text/csv',
};

function signatureOf(bytes: Uint8Array): (typeof SIGNATURES)[number] | null {
  for (const entry of SIGNATURES) {
    if (entry.sig.every((v, i) => bytes[i] === v)) return entry;
  }
  return null;
}

function claimedExtension(name: string): string | null {
  const dot = name.lastIndexOf('.');
  if (dot <= 0 || dot === name.length - 1) return null;
  return name.slice(dot + 1).toLowerCase();
}

const URL_RE = /\bhttps?:\/\/[^\s'"<>]+/gi;
const IPV4_RE = /\b(?:\d{1,3}\.){3}\d{1,3}\b/g;
const DOMAIN_RE = /\b(?:[a-z0-9-]+\.)+[a-z]{2,}\b/gi;

const isByteValue = (n: number) => Number.isInteger(n) && n >= 0 && n <= 255;
const isIpv4 = (v: string) =>
  v.split('.').length === 4 &&
  v.split('.').every((p) => p !== '' && isByteValue(Number(p)));

/**
 * Extract indicators from printable text. Order and de-duplication are deterministic.
 * Domains that are the host of an already-listed URL, and bare IPv4 strings, are not
 * repeated as separate domain indicators.
 */
export function extractIocs(text: string): ArtifactIoc[] {
  const seen = new Set<string>();
  const out: ArtifactIoc[] = [];
  const add = (kind: IocKind, value: string) => {
    const key = `${kind}:${value}`;
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ kind, value });
  };

  const urls = text.match(URL_RE) ?? [];
  const urlHosts = new Set<string>();
  for (const raw of urls) {
    const value = raw.replace(/[.,;)]+$/, '');
    add('url', value);
    try {
      urlHosts.add(new URL(value).hostname.toLowerCase());
    } catch {
      /* not a parseable URL host; still reported as a url indicator */
    }
  }

  for (const v of text.match(IPV4_RE) ?? []) if (isIpv4(v)) add('ipv4', v);

  for (const raw of text.match(DOMAIN_RE) ?? []) {
    const value = raw.toLowerCase().replace(/\.$/, '');
    if (isIpv4(value)) continue; // an IPv4 is reported as ipv4, not domain
    if (urlHosts.has(value)) continue; // already covered by its url
    add('domain', value);
  }

  return out;
}

export async function analyzeArtifact(
  name: string,
  bytes: Uint8Array,
): Promise<ArtifactReport> {
  const magic = Array.from(bytes.slice(0, 8), (b) =>
    b.toString(16).padStart(2, '0'),
  ).join(' ');
  const sig = signatureOf(bytes);
  const sigExt = sig?.extension ?? null;
  const claimed = claimedExtension(name);
  const extensionMatches =
    sigExt === null ? null : claimed === sigExt || aliasMatch(claimed, sigExt);

  const strings = extractStrings(bytes);
  const iocs = extractIocs(strings.join('\n'));

  const [sha1, sha256] = await Promise.all([
    digestHex('SHA-1', bytes),
    digestHex('SHA-256', bytes),
  ]);

  return {
    name,
    size: bytes.length,
    magicHex: magic,
    detectedType: detectFileType(bytes),
    claimedExtension: claimed,
    signatureExtension: sigExt,
    extensionMatches,
    signatureMime: sig?.mime ?? null,
    extensionMime: claimed ? (EXTENSION_MIME[claimed] ?? null) : null,
    hashes: { md5: md5Hex(bytes), sha1, sha256 },
    strings,
    iocs,
  };
}

/**
 * Indicator redaction for safe sharing. Two real, standard transforms applied
 * to the (synthetic) indicator values:
 *  - 'defang' neutralises the indicator so it is not clickable or auto-fetched
 *    in a recipient's tools (`http`→`hxxp`, every `.`→`[.]`), the convention
 *    used in threat-intel reports.
 *  - 'mask' removes the value entirely, keeping only its kind, for a report
 *    shared outside a trust boundary.
 * 'none' leaves the value as observed. Nothing here fetches or resolves the
 * indicator; it is pure text transformation.
 */
export type RedactionMode = 'none' | 'defang' | 'mask';

export function defangValue(value: string): string {
  return value.replace(/^https?/i, (m) => (m.length === 5 ? 'hxxps' : 'hxxp'));
}

export function redactIoc(ioc: ArtifactIoc, mode: RedactionMode): string {
  if (mode === 'mask') return `[redacted:${ioc.kind}]`;
  if (mode === 'defang') return defangValue(ioc.value).replace(/\./g, '[.]');
  return ioc.value;
}

/** A copy-ready block of the indicators under the chosen redaction mode. */
export function redactedIocReport(
  iocs: readonly ArtifactIoc[],
  mode: RedactionMode,
): string {
  return iocs.map((ioc) => `${ioc.kind}\t${redactIoc(ioc, mode)}`).join('\n');
}

/** A few benign extension aliases so a real match is not flagged as a mismatch. */
function aliasMatch(claimed: string | null, sigExt: string): boolean {
  if (!claimed) return false;
  const aliases: Readonly<Record<string, readonly string[]>> = {
    zip: ['jar', 'apk', 'docx', 'xlsx', 'pptx'],
    exe: ['dll', 'sys'],
  };
  return (aliases[sigExt] ?? []).includes(claimed);
}
