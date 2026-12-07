import { digestHex } from './hash.ts';
import { md5Hex } from './md5.ts';
import { base64Decode, base64Encode } from './base64.ts';
import { inspectJwt } from './jwt.ts';
import {
  DEFAULT_FLOW_CONFIG,
  evaluateFlow,
  type FlowRequestId,
} from './http-flow.ts';
import { bytesToText, textToBytes } from '../core/index.ts';

/**
 * Virtual terminal engine. The WORLD is synthetic (.example names, RFC 5737
 * addresses, fictitious files and certificates); the TOOLS are real in what they
 * compute: digests, magic-byte detection, hex dumps, string extraction, base64
 * and JWT decoding run on the actual bytes. Closed command set: no shell, no
 * pipes, no redirects, no network, no persistence. Output mimics the real
 * tools' format so the skill transfers.
 */
export const COMMANDS = [
  'help',
  'ls',
  'cat',
  'file',
  'xxd',
  'strings',
  'sha256sum',
  'sha1sum',
  'md5sum',
  'base64',
  'jwt',
  'curl',
  'dig',
  'openssl',
  'echo',
  'clear',
] as const;
export type CommandName = (typeof COMMANDS)[number];

export const EXPECTED_INVOICE_SHA256 =
  'b773d4ef8fc36cbb91210ad8bda678e42a970f50de4c10f6fa4231524c781a36';
const SYNTHETIC_JWT =
  'eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJ1LWFsaWNlIiwicm9sZSI6ImFkbWluIiwiZXhwIjoxNzY1MDAwMDAwfQ.';

const ascii = (s: string) => Array.from(s, (c) => c.charCodeAt(0));
const INVOICE_BYTES = new Uint8Array([
  0x4d,
  0x5a,
  0x90,
  0x00,
  0x03,
  0x00,
  0x00,
  0x00,
  0x04,
  0x00,
  0x00,
  0x00,
  0xff,
  0xff,
  0x00,
  0x00,
  0xb8,
  0x00,
  0x00,
  0x00,
  0x00,
  0x00,
  0x00,
  0x00,
  ...ascii('!This program cannot be run in DOS mode.'),
  0x00,
  0x01,
  0x02,
  ...ascii('GET http://consegna-demo.example/update.bin'),
  0x00,
  0x00,
  ...ascii('C2=198.51.100.7'),
  0x00,
]);

const NOTE = [
  'Ticket 4412 (synthetic exercise data)',
  'Attachment invoice.pdf received from billing@consegna-demo.example',
  'Vendor-published SHA-256 for the genuine invoice:',
  EXPECTED_INVOICE_SHA256,
].join('\n');

const HEADERS_TXT = [
  'HTTP/1.1 200 OK',
  'Content-Type: application/json',
  'Set-Cookie: sid=demo-session-0001; Path=/',
  '',
].join('\n');

export const FILES: Readonly<Record<string, Uint8Array>> = {
  'invoice.pdf': INVOICE_BYTES,
  'note.txt': textToBytes(NOTE + '\n'),
  'token.jwt': textToBytes(SYNTHETIC_JWT + '\n'),
  'headers.txt': textToBytes(HEADERS_TXT),
};
export const FILE_NAMES = Object.keys(FILES);

export interface TermResult {
  lines: string[];
  /** Stable event ids for mission tracking, e.g. `file:invoice.pdf`. */
  events: string[];
  /** The UI shows the localized help instead of lines. */
  help?: boolean;
  clear?: boolean;
}

const MAX_INPUT = 200;

export function tokenize(input: string): string[] | null {
  const out: string[] = [];
  let cur = '';
  let quote: string | null = null;
  let has = false;
  for (const ch of input) {
    if (quote) {
      if (ch === quote) quote = null;
      else cur += ch;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      has = true;
    } else if (/\s/.test(ch)) {
      if (cur || has) out.push(cur);
      cur = '';
      has = false;
    } else {
      cur += ch;
    }
  }
  if (quote) return null;
  if (cur || has) out.push(cur);
  return out;
}

const hexRow = (bytes: Uint8Array, offset: number) => {
  const slice = bytes.slice(offset, offset + 16);
  const groups: string[] = [];
  for (let i = 0; i < 16; i += 2) {
    const a = slice[i];
    const b = slice[i + 1];
    groups.push(
      (a === undefined ? '' : a.toString(16).padStart(2, '0')) +
        (b === undefined ? '' : b.toString(16).padStart(2, '0')),
    );
  }
  const text = Array.from(slice, (b) =>
    b >= 0x20 && b < 0x7f ? String.fromCharCode(b) : '.',
  ).join('');
  return `${offset.toString(16).padStart(8, '0')}: ${groups.join(' ').padEnd(39)}  ${text}`;
};

export function detectFileType(bytes: Uint8Array): string {
  const starts = (sig: number[]) => sig.every((v, i) => bytes[i] === v);
  if (starts([0x4d, 0x5a]))
    return 'PE32 executable (GUI) Intel 80386, for MS Windows';
  if (starts([0x25, 0x50, 0x44, 0x46])) return 'PDF document, version 1.7';
  if (starts([0x89, 0x50, 0x4e, 0x47])) return 'PNG image data';
  if (starts([0x50, 0x4b, 0x03, 0x04])) return 'Zip archive data';
  if (starts([0x7f, 0x45, 0x4c, 0x46])) return 'ELF executable';
  const printable = bytes.every((b) => b === 10 || (b >= 0x20 && b < 0x7f));
  return printable ? 'ASCII text' : 'data';
}

export function extractStrings(bytes: Uint8Array, min = 4): string[] {
  const found: string[] = [];
  let cur = '';
  for (const b of bytes) {
    if (b >= 0x20 && b < 0x7f) cur += String.fromCharCode(b);
    else {
      if (cur.length >= min) found.push(cur);
      cur = '';
    }
  }
  if (cur.length >= min) found.push(cur);
  return found;
}

interface Zone {
  [name: string]: { type: string; ttl: number; data: string }[];
}
const ZONE: Zone = {
  'portal.example': [
    { type: 'A', ttl: 300, data: '203.0.113.10' },
    { type: 'MX', ttl: 300, data: '10 mail.portal.example.' },
    { type: 'TXT', ttl: 300, data: '"v=spf1 ip4:203.0.113.0/24 -all"' },
  ],
  'api.portal.example': [{ type: 'A', ttl: 60, data: '203.0.113.11' }],
  'consegna-demo.example': [
    { type: 'A', ttl: 60, data: '198.51.100.7' },
    { type: 'TXT', ttl: 60, data: '"no spf record published"' },
  ],
  'legacy.example': [{ type: 'A', ttl: 3600, data: '192.0.2.44' }],
};

const CERTS: Record<
  string,
  {
    subject: string;
    issuer: string;
    from: string;
    to: string;
    san: string;
    code: string;
  }
> = {
  'portal.example': {
    subject: 'CN=portal.example',
    issuer: 'CN=Demo Intermediate CA',
    from: 'Oct  1 00:00:00 2026 GMT',
    to: 'Jan  1 00:00:00 2027 GMT',
    san: 'DNS:portal.example, DNS:api.portal.example',
    code: '0 (ok)',
  },
  'consegna-demo.example': {
    subject: 'CN=consegna-demo.example',
    issuer: 'CN=Demo Intermediate CA',
    from: 'Dec  1 00:00:00 2026 GMT',
    to: 'Mar  1 2027 GMT'.replace('2027 GMT', '00:00:00 2027 GMT'),
    san: 'DNS:consegna-demo.example',
    code: '0 (ok)',
  },
  'legacy.example': {
    subject: 'CN=legacy.example',
    issuer: 'CN=legacy.example',
    from: 'Jan  1 00:00:00 2019 GMT',
    to: 'Jan  1 00:00:00 2020 GMT',
    san: 'DNS:legacy.example',
    code: '18 (self-signed certificate)',
  },
};

function curlRequest(
  url: string,
): { host: string; id: FlowRequestId | null } | null {
  let parsed: URL;
  try {
    parsed = new URL(/^https?:\/\//.test(url) ? url : `https://${url}`);
  } catch {
    return null;
  }
  const host = parsed.hostname;
  if (host === 'portal.example' && parsed.pathname === '/account')
    return { host, id: 'account' };
  if (host === 'portal.example' && parsed.pathname === '/search')
    return { host, id: 'search' };
  if (host === 'api.portal.example' && parsed.pathname === '/profile')
    return { host, id: 'profile' };
  return { host, id: null };
}

const resolves = (host: string) => host in ZONE;

/** Files visible to the commands. Passing one isolates the terminal to that directory. */
export type Workspace = Readonly<Record<string, Uint8Array>>;

/** Synthetic HTTP servers of a closed world, keyed by host (reserved `.example` names). */
export type Servers = Readonly<
  Record<
    string,
    { status: number; headers: readonly (readonly [string, string])[] }
  >
>;

export async function runCommand(
  rawInput: string,
  workspace: Workspace = FILES,
  servers: Servers = {},
): Promise<TermResult> {
  const res = (lines: string[], events: string[] = []): TermResult => ({
    lines,
    events,
  });
  const input = rawInput.trim();
  if (!input) return res([]);
  if (input.length > MAX_INPUT) return res(['bash: input too long']);
  if (/[|;&><`$]/.test(input.replace(/(["']).*?\1/g, ''))) {
    return res([
      'bash: pipes, redirects and substitutions are not available in this simulator',
    ]);
  }
  const tokens = tokenize(input);
  if (!tokens)
    return res(['bash: unexpected EOF while looking for matching quote']);
  const [cmd = '', ...args] = tokens;
  if (!(COMMANDS as readonly string[]).includes(cmd)) {
    return res([`bash: ${cmd}: command not found`]);
  }
  const fileArg = (name: string | undefined, tool: string) => {
    if (!name) return { error: `${tool}: missing file operand` } as const;
    const bytes = workspace[name];
    return bytes
      ? ({ bytes, name } as const)
      : ({ error: `${tool}: ${name}: No such file or directory` } as const);
  };

  switch (cmd as CommandName) {
    case 'help':
      return { lines: [], events: [], help: true };
    case 'clear':
      return { lines: [], events: [], clear: true };
    case 'echo':
      return res([args.join(' ')]);
    case 'ls':
      return res(
        Object.keys(workspace).map(
          (n) =>
            `-rw-r--r-- 1 analyst analyst ${String(workspace[n]!.length).padStart(5)} Dec  6 10:40 ${n}`,
        ),
      );
    case 'cat': {
      const f = fileArg(args[0], 'cat');
      if ('error' in f) return res([f.error]);
      const printable = f.bytes.every(
        (b) => b === 10 || b === 9 || (b >= 0x20 && b < 0x7f),
      );
      return res(
        printable
          ? bytesToText(f.bytes).replace(/\n$/, '').split('\n')
          : ['cat: binary file; use xxd or strings'],
        [`cat:${f.name}`],
      );
    }
    case 'file': {
      const f = fileArg(args[0], 'file');
      if ('error' in f) return res([f.error]);
      return res([`${f.name}: ${detectFileType(f.bytes)}`], [`file:${f.name}`]);
    }
    case 'xxd': {
      const lIdx = args.indexOf('-l');
      const limit =
        lIdx >= 0
          ? Math.min(Math.max(Number(args[lIdx + 1]) || 0, 1), 256)
          : 96;
      const name = args.find((a, i) => a !== '-l' && args[i - 1] !== '-l');
      const f = fileArg(name, 'xxd');
      if ('error' in f) return res([f.error]);
      const bytes = f.bytes.slice(0, limit);
      const rows: string[] = [];
      for (let o = 0; o < bytes.length; o += 16) rows.push(hexRow(bytes, o));
      return res(rows, [`xxd:${f.name}`]);
    }
    case 'strings': {
      const f = fileArg(args[0], 'strings');
      if ('error' in f) return res([f.error]);
      return res(extractStrings(f.bytes), [`strings:${f.name}`]);
    }
    case 'sha256sum':
    case 'sha1sum':
    case 'md5sum': {
      const f = fileArg(args[0], cmd);
      if ('error' in f) return res([f.error]);
      const digest =
        cmd === 'md5sum'
          ? md5Hex(f.bytes)
          : await digestHex(cmd === 'sha1sum' ? 'SHA-1' : 'SHA-256', f.bytes);
      return res([`${digest}  ${f.name}`], [`${cmd}:${f.name}`]);
    }
    case 'base64': {
      const decode = args[0] === '-d';
      const f = fileArg(decode ? args[1] : args[0], 'base64');
      if ('error' in f) return res([f.error]);
      if (!decode) return res([base64Encode(f.bytes)]);
      try {
        return res(
          [bytesToText(base64Decode(bytesToText(f.bytes).trim()))],
          [`base64:${f.name}`],
        );
      } catch {
        return res(['base64: invalid input']);
      }
    }
    case 'jwt': {
      if (args[0] !== 'decode') return res(['usage: jwt decode <file>']);
      const f = fileArg(args[1], 'jwt');
      if ('error' in f) return res([f.error]);
      try {
        const r = inspectJwt(bytesToText(f.bytes));
        return res(
          [
            'header:  ' + JSON.stringify(r.header),
            'payload: ' + JSON.stringify(r.payload),
            r.signaturePresent
              ? 'signature: present (NOT verified: decoding is not verification)'
              : 'signature: absent (NOT verified)',
          ],
          [`jwt:${f.name}`],
        );
      } catch {
        return res(['jwt: invalid token']);
      }
    }
    case 'curl': {
      const flags: string[] = [];
      const sentHeaders: string[] = [];
      let url: string | undefined;
      for (let i = 0; i < args.length; i += 1) {
        const a = args[i]!;
        if (a === '-H' || a === '--header') {
          const value = args[i + 1];
          if (value !== undefined) sentHeaders.push(value);
          i += 1;
        } else if (a.startsWith('-')) flags.push(a);
        else if (url === undefined) url = a;
      }
      if (!url) return res(["curl: try 'curl --help' for more information"]);
      const req = curlRequest(url);
      const served = req ? servers[req.host] : undefined;
      if (!req || !(resolves(req.host) || served)) {
        return res([
          `curl: (6) Could not resolve host: ${req?.host ?? url}`,
          '(simulated resolver: only .example names exist; no real network)',
        ]);
      }
      if (served) {
        const lines = [
          `HTTP/2 ${served.status}`,
          ...served.headers.map(([n, v]) => `${n.toLowerCase()}: ${v}`),
        ];
        const showHead = flags.includes('-I') || flags.includes('-i');
        return res(showHead ? lines : ['(synthetic body omitted)'], [
          `curl:${req.host}`,
        ]);
      }
      const head = flags.includes('-I') || flags.includes('-i');
      if (!req.id) {
        return res(
          head ? ['HTTP/2 404', 'content-type: text/plain'] : ['not found'],
          [`curl:${req.host}`],
        );
      }
      const out = evaluateFlow(DEFAULT_FLOW_CONFIG, req.id);
      const reason = out.response.status === 200 ? 'OK' : 'Forbidden';
      const lines = [
        `HTTP/2 ${out.response.status}`,
        ...out.response.headers.map(
          (h) => `${h.name.toLowerCase()}: ${h.value}`,
        ),
      ];
      return res(
        head
          ? lines
          : [
              ...(flags.includes('-i') ? lines : []),
              `(${reason}; synthetic body omitted)`,
            ],
        [`curl:${req.host}`],
      );
    }
    case 'dig': {
      const type =
        args.find((a) => /^(A|MX|TXT|NS)$/i.test(a))?.toUpperCase() ?? 'A';
      const name = args
        .find((a) => !/^(A|MX|TXT|NS)$/i.test(a))
        ?.replace(/\.$/, '');
      if (!name) return res(['usage: dig [type] name']);
      const head = `; <<>> DiG 9.18 <<>> ${name} ${type}`;
      if (!name.endsWith('.example')) {
        return res([
          head,
          ';; communications error: no servers could be reached',
          ';; (simulated resolver: only .example names exist)',
        ]);
      }
      const rrs = (ZONE[name] ?? []).filter((r) => r.type === type);
      const status = ZONE[name] ? 'NOERROR' : 'NXDOMAIN';
      return res(
        [
          head,
          `;; ->>HEADER<<- opcode: QUERY, status: ${status}, id: 4242`,
          `;; ANSWER SECTION: ${rrs.length} record(s)`,
          ...rrs.map((r) => `${name}.\t${r.ttl}\tIN\t${r.type}\t${r.data}`),
          ';; SERVER: 192.0.2.53#53 (simulated)',
        ],
        [`dig:${name}`],
      );
    }
    case 'openssl': {
      const i = args.indexOf('-connect');
      const target = i >= 0 ? args[i + 1] : undefined;
      if (args[0] !== 's_client' || !target)
        return res(['usage: openssl s_client -connect host:443']);
      const host = target.split(':')[0] ?? '';
      const cert = CERTS[host];
      if (!cert)
        return res([
          `connect: Name or service not known (simulated; only .example names exist)`,
        ]);
      return res(
        [
          `CONNECTED(00000003)`,
          `depth=0 ${cert.subject}`,
          `Certificate chain`,
          ` 0 s:${cert.subject}`,
          `   i:${cert.issuer}`,
          `   v:NotBefore: ${cert.from}; NotAfter: ${cert.to}`,
          `subjectAltName: ${cert.san}`,
          `Protocol  : TLSv1.3`,
          `Verify return code: ${cert.code}`,
        ],
        [`openssl:${host}`],
      );
    }
  }
}
