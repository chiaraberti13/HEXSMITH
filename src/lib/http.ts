import { z } from 'zod';
import type {
  Operation,
  Report,
  ReportField,
  WfResult,
  WfValue,
} from '../core/index.ts';
import { WfError } from '../core/index.ts';

/**
 * Ispezione LOCALE di una richiesta HTTP testuale (famiglia analyze → report).
 * Scompone la request-line (metodo, target, versione) e gli header, ed evidenzia
 * ambiguità di interpretazione rilevanti per la sicurezza: Host assente o
 * duplicato e la compresenza di `Content-Length` e `Transfer-Encoding`
 * (classico vettore di request smuggling). NON invia nulla in rete: legge soltanto.
 *
 * Riferimenti: RFC 9112 (HTTP/1.1 message syntax), CWE-444 (interpretazione
 * incoerente delle richieste HTTP / request smuggling).
 */
export interface HttpHeader {
  name: string;
  value: string;
}

export interface ParsedHttpRequest {
  method: string;
  target: string;
  version: string;
  headers: HttpHeader[];
}

// METODO SP request-target SP HTTP-version (es. "GET /a HTTP/1.1").
const REQUEST_LINE = /^([A-Za-z]+)[ \t]+(\S+)[ \t]+(HTTP\/\d(?:\.\d)?)$/;

export function parseHttpRequest(raw: string): ParsedHttpRequest {
  // Normalizza le terminazioni di riga e isola la sezione header dall'eventuale
  // corpo (separato da una riga vuota).
  const normalized = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const head = normalized.split('\n\n', 1)[0] ?? '';
  const lines = head.split('\n').filter((line) => line.trim().length > 0);
  if (lines.length === 0) throw new WfError('INVALID_INPUT', {});

  const match = REQUEST_LINE.exec(lines[0]!.trim());
  if (!match) throw new WfError('INVALID_INPUT', {});
  const [, method, target, version] = match;

  const headers: HttpHeader[] = [];
  for (const line of lines.slice(1)) {
    const idx = line.indexOf(':');
    // Un header valido ha un nome non vuoto prima dei due punti.
    if (idx <= 0) throw new WfError('INVALID_INPUT', {});
    headers.push({
      name: line.slice(0, idx).trim(),
      value: line.slice(idx + 1).trim(),
    });
  }

  return {
    method: method!.toUpperCase(),
    target: target!,
    version: version!,
    headers,
  };
}

export function httpRequestReport(request: ParsedHttpRequest): Report {
  const fields: ReportField[] = [
    { label: 'method', labelKey: 'report.http.method', value: request.method },
    { label: 'target', labelKey: 'report.http.target', value: request.target },
    {
      label: 'version',
      labelKey: 'report.http.version',
      value: request.version,
    },
  ];

  for (const header of request.headers) {
    fields.push({ label: header.name, value: header.value });
  }

  const lowered = request.headers.map((header) => header.name.toLowerCase());
  const count = (name: string) =>
    lowered.filter((candidate) => candidate === name).length;

  const hostCount = count('host');
  if (hostCount === 0) {
    fields.push({
      label: 'Host',
      value: 'missing',
      valueKey: 'report.http.hostMissing',
      severity: 'warn',
    });
  } else if (hostCount > 1) {
    fields.push({
      label: 'Host',
      value: 'duplicate',
      valueKey: 'report.http.hostDuplicate',
      severity: 'warn',
    });
  }

  if (count('content-length') > 0 && count('transfer-encoding') > 0) {
    fields.push({
      label: 'Content-Length + Transfer-Encoding',
      value: 'ambiguous',
      valueKey: 'report.http.clTe',
      severity: 'danger',
    });
  }

  return { title: 'HTTP request', fields };
}

const noParams = z.object({});
type NoParams = z.infer<typeof noParams>;

export const httpInspectOp: Operation<NoParams> = {
  id: 'http-inspect',
  category: 'analyze',
  accepts: ['text'],
  produces: 'report',
  paramsSchema: noParams,
  run(input: WfValue): WfResult {
    const raw = input.kind === 'text' ? input.value : '';
    if (raw.trim() === '') throw new WfError('INVALID_INPUT', {});
    return { kind: 'report', report: httpRequestReport(parseHttpRequest(raw)) };
  },
};
