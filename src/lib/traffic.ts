/**
 * Traffic Inspector — synthetic capture, real dissectors (EV-04-TRF).
 *
 * Pure and deterministic. A small synthetic packet capture of two flows is
 * modelled from fixed wire bytes; the dissectors below are REAL parsers of real
 * wire formats (DNS message RFC 1035, TLS server_name extension RFC 6066, HTTP
 * message head RFC 9110/9112) applied only to invented data (`.example` hosts,
 * RFC 5737 addresses). Nothing is captured and nothing is sent: there is no
 * network here. The capture bytes are the only input; the inspector derives
 * every field from them by parsing, never from pre-written text.
 *
 * Teaching core: the destination hostname of an HTTPS flow leaks in cleartext
 * via the DNS query and the TLS SNI, even though the HTTP payload is encrypted;
 * on a plain-HTTP flow the whole request — path, headers, cookies — is on the
 * wire. The gem: TLS protects the payload, not the metadata; and a captured
 * hostname does not by itself prove the user intended to visit it.
 */

/** Parse a lowercase hex string into bytes. Throws on malformed input. */
export function hexToBytes(hex: string): Uint8Array {
  const clean = hex.replace(/\s+/g, '');
  if (clean.length % 2 !== 0 || /[^0-9a-f]/i.test(clean)) {
    throw new Error('invalid hex');
  }
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function u16(b: Uint8Array, off: number): number {
  return (b[off]! << 8) | b[off + 1]!;
}
function u32(b: Uint8Array, off: number): number {
  return (
    b[off]! * 0x1000000 + (b[off + 1]! << 16) + (b[off + 2]! << 8) + b[off + 3]!
  );
}

/** RR/QTYPE numbers we recognise (RFC 1035). */
const DNS_TYPE: Readonly<Record<number, string>> = {
  1: 'A',
  5: 'CNAME',
  16: 'TXT',
  28: 'AAAA',
};

function dnsTypeName(n: number): string {
  return DNS_TYPE[n] ?? `TYPE${n}`;
}

export interface DnsName {
  name: string;
  /** Offset just past the name in the message. */
  next: number;
}

/**
 * Decode a DNS name at `off`, following label lengths and 0xC0 compression
 * pointers (RFC 1035 §4.1.4). Real parser: walks the label bytes.
 */
export function decodeDnsName(bytes: Uint8Array, off: number): DnsName {
  const labels: string[] = [];
  let i = off;
  let next = -1;
  let guard = 0;
  while (bytes[i] !== 0) {
    if (guard++ > 128) throw new Error('dns name loop');
    const len = bytes[i]!;
    if ((len & 0xc0) === 0xc0) {
      // Compression pointer: the rest of the name lives at the pointed offset.
      const ptr = ((len & 0x3f) << 8) | bytes[i + 1]!;
      if (next < 0) next = i + 2;
      i = ptr;
      continue;
    }
    let label = '';
    for (let j = 0; j < len; j++)
      label += String.fromCharCode(bytes[i + 1 + j]!);
    labels.push(label);
    i += len + 1;
  }
  if (next < 0) next = i + 1;
  return { name: labels.join('.'), next };
}

export interface DnsQuestion {
  name: string;
  type: string;
}
export interface DnsAnswer {
  name: string;
  type: string;
  ttl: number;
  address: string;
}
export interface DnsMessage {
  id: number;
  isResponse: boolean;
  question: DnsQuestion;
  answers: DnsAnswer[];
}

/** Decode an IPv4 address from 4 bytes. */
function ipv4(bytes: Uint8Array, off: number): string {
  return `${bytes[off]}.${bytes[off + 1]}.${bytes[off + 2]}.${bytes[off + 3]}`;
}

/**
 * Parse a DNS message (header + question + answers) from wire bytes. Real
 * parser: reads the header counts and walks the sections. Only A answers are
 * rendered as addresses; others expose type and TTL.
 */
export function decodeDnsMessage(hex: string): DnsMessage {
  const b = hexToBytes(hex);
  if (b.length < 12) throw new Error('dns too short');
  const id = u16(b, 0);
  const flags = u16(b, 2);
  const isResponse = (flags & 0x8000) !== 0;
  const qd = u16(b, 4);
  const an = u16(b, 6);
  if (qd < 1) throw new Error('dns no question');

  const q = decodeDnsName(b, 12);
  const qtype = u16(b, q.next);
  let off = q.next + 4; // qtype(2) + qclass(2)
  const question: DnsQuestion = { name: q.name, type: dnsTypeName(qtype) };

  const answers: DnsAnswer[] = [];
  for (let k = 0; k < an; k++) {
    const nm = decodeDnsName(b, off);
    off = nm.next;
    const type = u16(b, off);
    const ttl = u32(b, off + 4);
    const rdlen = u16(b, off + 8);
    const rdoff = off + 10;
    answers.push({
      name: nm.name,
      type: dnsTypeName(type),
      ttl,
      address: type === 1 && rdlen === 4 ? ipv4(b, rdoff) : '',
    });
    off = rdoff + rdlen;
  }
  return { id, isResponse, question, answers };
}

/**
 * Parse the server name from a TLS `server_name` extension (RFC 6066). Real
 * parser: walks extension type, lengths and the host_name entry. Input is the
 * extension bytes as they appear in the ClientHello.
 */
export function decodeSniExtension(hex: string): string {
  const b = hexToBytes(hex);
  if (u16(b, 0) !== 0x0000) throw new Error('not a server_name extension');
  // [0..1] ext type, [2..3] ext len, [4..5] server_name_list len,
  // [6] name type (0 = host_name), [7..8] name len, [9..] name bytes.
  const nameType = b[6]!;
  if (nameType !== 0x00) throw new Error('not a host_name entry');
  const len = u16(b, 7);
  let name = '';
  for (let i = 0; i < len; i++) name += String.fromCharCode(b[9 + i]!);
  return name;
}

export interface HttpRequestHead {
  method: string;
  target: string;
  version: string;
  headers: [string, string][];
  host: string;
}
export interface HttpResponseHead {
  version: string;
  status: number;
  reason: string;
  headers: [string, string][];
}

function parseHeaders(lines: string[]): [string, string][] {
  const out: [string, string][] = [];
  for (const line of lines) {
    const idx = line.indexOf(':');
    if (idx < 0) continue;
    out.push([line.slice(0, idx).trim(), line.slice(idx + 1).trim()]);
  }
  return out;
}

/** Parse an HTTP request head from raw text (CRLF or LF). Real parser. */
export function parseHttpRequestHead(text: string): HttpRequestHead {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const start = lines.shift() ?? '';
  const [method = '', target = '', version = ''] = start.split(' ');
  const headers = parseHeaders(lines);
  const host = headers.find(([k]) => k.toLowerCase() === 'host')?.[1] ?? '';
  return { method, target, version, headers, host };
}

/** Parse an HTTP response head from raw text (CRLF or LF). Real parser. */
export function parseHttpResponseHead(text: string): HttpResponseHead {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const start = lines.shift() ?? '';
  const sp = start.indexOf(' ');
  const version = start.slice(0, sp);
  const rest = start.slice(sp + 1);
  const sp2 = rest.indexOf(' ');
  const status = parseInt(rest.slice(0, sp2), 10);
  const reason = rest.slice(sp2 + 1);
  return { version, status, reason, headers: parseHeaders(lines) };
}

// --- Synthetic capture ------------------------------------------------------

export type FrameKind =
  | 'dns-query'
  | 'dns-response'
  | 'tls-clienthello'
  | 'tls-appdata'
  | 'http-request'
  | 'http-response';

export type FlowId = 'A' | 'B';

export interface CaptureFrame {
  id: string;
  flow: FlowId;
  /** Relative time in the capture, milliseconds. */
  time: number;
  kind: FrameKind;
  /** Transport summary, synthetic (addresses are RFC 5737). */
  transport: string;
  /** Wire bytes for DNS / TLS frames (hex). */
  hex?: string;
  /** Raw text for HTTP frames. */
  text?: string;
  /** Opaque byte length for an encrypted record (no dissection possible). */
  opaqueBytes?: number;
  /** Synthetic handshake metadata, shown but not derived from bytes. */
  tlsVersion?: string;
  tlsCipher?: string;
}

/** The fixed synthetic capture: flow A over HTTPS, flow B over plain HTTP. */
export const CAPTURE: readonly CaptureFrame[] = [
  {
    id: 'f1',
    flow: 'A',
    time: 0,
    kind: 'dns-query',
    transport: 'UDP 192.0.2.5:51514 → 192.0.2.53:53',
    hex: '1a2b0100000100000000000006706f7274616c076578616d706c650000010001',
  },
  {
    id: 'f2',
    flow: 'A',
    time: 12,
    kind: 'dns-response',
    transport: 'UDP 192.0.2.53:53 → 192.0.2.5:51514',
    hex: '1a2b8180000100010000000006706f7274616c076578616d706c650000010001c00c000100010000012c0004c633640a',
  },
  {
    id: 'f3',
    flow: 'A',
    time: 41,
    kind: 'tls-clienthello',
    transport: 'TCP 192.0.2.5:49832 → 198.51.100.10:443',
    hex: '00000013001100000e706f7274616c2e6578616d706c65',
    tlsVersion: 'TLS 1.3',
    tlsCipher: 'TLS_AES_128_GCM_SHA256',
  },
  {
    id: 'f4',
    flow: 'A',
    time: 73,
    kind: 'tls-appdata',
    transport: 'TCP 192.0.2.5:49832 → 198.51.100.10:443',
    opaqueBytes: 517,
  },
  {
    id: 'f5',
    flow: 'B',
    time: 95,
    kind: 'dns-query',
    transport: 'UDP 192.0.2.5:51515 → 192.0.2.53:53',
    hex: '7c3d0100000100000000000006737461747573076578616d706c650000010001',
  },
  {
    id: 'f6',
    flow: 'B',
    time: 108,
    kind: 'dns-response',
    transport: 'UDP 192.0.2.53:53 → 192.0.2.5:51515',
    hex: '7c3d8180000100010000000006737461747573076578616d706c650000010001c00c000100010000003c0004cb007114',
  },
  {
    id: 'f7',
    flow: 'B',
    time: 134,
    kind: 'http-request',
    transport: 'TCP 192.0.2.5:49833 → 203.0.113.20:80',
    text:
      'GET /health HTTP/1.1\r\n' +
      'Host: status.example\r\n' +
      'User-Agent: workbench-demo/1.0\r\n' +
      'Accept: application/json\r\n' +
      'Cookie: session=demo-7f3a\r\n\r\n',
  },
  {
    id: 'f8',
    flow: 'B',
    time: 150,
    kind: 'http-response',
    transport: 'TCP 203.0.113.20:80 → 192.0.2.5:49833',
    text:
      'HTTP/1.1 200 OK\r\n' +
      'Content-Type: application/json\r\n' +
      'Cache-Control: no-store\r\n' +
      'Content-Length: 27\r\n\r\n',
  },
];

export interface DissectRow {
  /** Field key (i18n: `lab.traffic.field.<key>`). */
  key: string;
  value: string;
  /** True when the value was computed by parsing the frame's bytes/text. */
  computed: boolean;
}

/** Dissect one frame into labelled rows by running the real parsers. */
export function dissectFrame(frame: CaptureFrame): DissectRow[] {
  switch (frame.kind) {
    case 'dns-query': {
      const m = decodeDnsMessage(frame.hex!);
      return [
        { key: 'dns.qname', value: m.question.name, computed: true },
        { key: 'dns.qtype', value: m.question.type, computed: true },
      ];
    }
    case 'dns-response': {
      const m = decodeDnsMessage(frame.hex!);
      const a = m.answers[0];
      return [
        { key: 'dns.qname', value: m.question.name, computed: true },
        { key: 'dns.answer', value: a ? a.address : '', computed: true },
        { key: 'dns.ttl', value: a ? `${a.ttl} s` : '', computed: true },
      ];
    }
    case 'tls-clienthello': {
      const sni = decodeSniExtension(frame.hex!);
      return [
        { key: 'tls.sni', value: sni, computed: true },
        { key: 'tls.version', value: frame.tlsVersion ?? '', computed: false },
        { key: 'tls.cipher', value: frame.tlsCipher ?? '', computed: false },
      ];
    }
    case 'tls-appdata':
      return [];
    case 'http-request': {
      const r = parseHttpRequestHead(frame.text!);
      const rows: DissectRow[] = [
        { key: 'http.method', value: r.method, computed: true },
        { key: 'http.target', value: r.target, computed: true },
        { key: 'http.host', value: r.host, computed: true },
      ];
      for (const [k, v] of r.headers) {
        if (k.toLowerCase() === 'cookie') {
          rows.push({ key: 'http.cookie', value: v, computed: true });
        }
      }
      return rows;
    }
    case 'http-response': {
      const r = parseHttpResponseHead(frame.text!);
      return [
        {
          key: 'http.status',
          value: `${r.status} ${r.reason}`,
          computed: true,
        },
        {
          key: 'http.ctype',
          value:
            r.headers.find(([k]) => k.toLowerCase() === 'content-type')?.[1] ??
            '',
          computed: true,
        },
      ];
    }
  }
}

export type HostSource = 'dns' | 'sni' | 'http-host';

export interface FlowAnalysis {
  flow: FlowId;
  scheme: 'https' | 'http';
  host: string;
  /** Cleartext sources from which the host can be read in this capture. */
  hostSources: HostSource[];
  /** Whether the HTTP request/response payload is readable from the capture. */
  payloadObservable: boolean;
}

/** All flow ids present in the capture, in first-seen order. */
export function flows(): FlowId[] {
  const seen: FlowId[] = [];
  for (const f of CAPTURE) if (!seen.includes(f.flow)) seen.push(f.flow);
  return seen;
}

/**
 * Analyse a flow by reading its frames with the real dissectors: which scheme
 * it uses, the destination host and where it leaks, and whether the payload is
 * observable. The host is never taken from a label — it is parsed from the DNS
 * query, the SNI and/or the HTTP Host header.
 */
export function analyzeFlow(flow: FlowId): FlowAnalysis {
  const frames = CAPTURE.filter((f) => f.flow === flow);
  const sources: HostSource[] = [];
  let host = '';
  let scheme: 'https' | 'http' = 'http';
  let payloadObservable = false;

  for (const f of frames) {
    if (f.kind === 'dns-query') {
      host = decodeDnsMessage(f.hex!).question.name;
      sources.push('dns');
    } else if (f.kind === 'tls-clienthello') {
      scheme = 'https';
      host = decodeSniExtension(f.hex!);
      sources.push('sni');
    } else if (f.kind === 'tls-appdata') {
      payloadObservable = false;
    } else if (f.kind === 'http-request') {
      const h = parseHttpRequestHead(f.text!).host;
      if (h) host = h;
      sources.push('http-host');
      payloadObservable = true;
    }
  }
  return { flow, scheme, host, hostSources: sources, payloadObservable };
}
