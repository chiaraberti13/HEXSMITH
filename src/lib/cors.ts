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
 * Analizza un insieme sintetico di header CORS (famiglia analyze → report) e la
 * decisione del browser che ne deriva. Riconosce `Origin` della richiesta e gli
 * header di risposta `Access-Control-Allow-Origin/-Credentials/-Methods/-Headers`
 * ed evidenzia le configurazioni rischiose: riflessione dell'origine, jolly `*`,
 * origine `null`, jolly con credenziali. Solo ispezione: nessuna rete.
 *
 * Riferimento: Fetch Standard (WHATWG), sezione CORS; Same-Origin Policy.
 */
const CORS_HEADERS = new Set([
  'origin',
  'access-control-allow-origin',
  'access-control-allow-credentials',
  'access-control-allow-methods',
  'access-control-allow-headers',
]);

export interface CorsHeaders {
  /** Origine della richiesta (header `Origin`). */
  origin?: string;
  /** `Access-Control-Allow-Origin`. */
  acao?: string;
  /** `Access-Control-Allow-Credentials`. */
  acac?: string;
  /** `Access-Control-Allow-Methods`. */
  methods?: string;
  /** `Access-Control-Allow-Headers`. */
  headers?: string;
}

export function parseCorsHeaders(input: string): CorsHeaders {
  const result: CorsHeaders = {};
  let recognised = false;
  for (const raw of input.split('\n')) {
    const line = raw.trim();
    if (line === '') continue;
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const name = line.slice(0, idx).trim().toLowerCase();
    const value = line.slice(idx + 1).trim();
    if (!CORS_HEADERS.has(name)) continue;
    recognised = true;
    switch (name) {
      case 'origin':
        if (result.origin === undefined) result.origin = value;
        break;
      case 'access-control-allow-origin':
        if (result.acao === undefined) result.acao = value;
        break;
      case 'access-control-allow-credentials':
        if (result.acac === undefined) result.acac = value;
        break;
      case 'access-control-allow-methods':
        if (result.methods === undefined) result.methods = value;
        break;
      case 'access-control-allow-headers':
        if (result.headers === undefined) result.headers = value;
        break;
    }
  }
  if (!recognised) throw new WfError('INVALID_INPUT', {});
  return result;
}

export function corsReport(headers: CorsHeaders): Report {
  const fields: ReportField[] = [];
  const credentials = (headers.acac ?? '').toLowerCase() === 'true';

  // Access-Control-Allow-Origin: la direttiva che autorizza (o meno) la lettura.
  if (headers.acao === undefined) {
    fields.push({
      label: 'access-control-allow-origin',
      value: 'none',
      valueKey: 'report.cors.acaoMissing',
      severity: 'info',
    });
  } else if (headers.acao === '*') {
    fields.push({
      label: 'access-control-allow-origin',
      value: '*',
      valueKey: 'report.cors.acaoWildcard',
      severity: 'warn',
    });
  } else if (headers.acao.toLowerCase() === 'null') {
    fields.push({
      label: 'access-control-allow-origin',
      value: 'null',
      valueKey: 'report.cors.acaoNull',
      severity: 'danger',
    });
  } else if (headers.origin !== undefined && headers.acao === headers.origin) {
    fields.push({
      label: 'access-control-allow-origin',
      value: `reflected: ${headers.acao}`,
      valueKey: 'report.cors.acaoReflect',
      valueParams: { origin: headers.acao },
      severity: credentials ? 'danger' : 'warn',
    });
  } else {
    fields.push({
      label: 'access-control-allow-origin',
      value: headers.acao,
      severity: 'info',
    });
  }

  // Access-Control-Allow-Credentials: condivide cookie e header di autorizzazione.
  if (headers.acac !== undefined) {
    fields.push(
      credentials
        ? {
            label: 'access-control-allow-credentials',
            value: 'true',
            valueKey: 'report.cors.acacTrue',
            severity: 'warn',
          }
        : {
            label: 'access-control-allow-credentials',
            value: headers.acac,
            valueKey: 'report.cors.acacFalse',
            severity: 'info',
          },
    );
  }

  // Jolly + credenziali: combinazione che i browser rifiutano (la risposta è bloccata).
  if (headers.acao === '*' && credentials) {
    fields.push({
      label: 'access-control-allow-origin + credentials',
      value: 'ignored',
      valueKey: 'report.cors.wildcardCredentials',
      severity: 'warn',
    });
  }

  if (headers.methods !== undefined) {
    fields.push(
      headers.methods === '*'
        ? {
            label: 'access-control-allow-methods',
            value: '*',
            valueKey: 'report.cors.methodsWildcard',
            severity: 'warn',
          }
        : {
            label: 'access-control-allow-methods',
            value: headers.methods,
            severity: 'info',
          },
    );
  }

  if (headers.headers !== undefined) {
    fields.push(
      headers.headers === '*'
        ? {
            label: 'access-control-allow-headers',
            value: '*',
            valueKey: 'report.cors.headersWildcard',
            severity: 'warn',
          }
        : {
            label: 'access-control-allow-headers',
            value: headers.headers,
            severity: 'info',
          },
    );
  }

  return { title: 'Cross-Origin Resource Sharing', fields };
}

const noParams = z.object({});
type NoParams = z.infer<typeof noParams>;

export const corsAnalyzeOp: Operation<NoParams> = {
  id: 'cors-analyze',
  category: 'analyze',
  accepts: ['text'],
  produces: 'report',
  run(input: WfValue): WfResult {
    const text = input.kind === 'text' ? input.value : '';
    if (text.trim() === '') throw new WfError('INVALID_INPUT', {});
    return { kind: 'report', report: corsReport(parseCorsHeaders(text)) };
  },
  paramsSchema: noParams,
};
