import { z } from 'zod';
import type { Operation, WfResult, WfValue } from '../core/index.ts';
import { asBytes, text, textToBytes, WfError } from '../core/index.ts';

/**
 * HMAC (RFC 2104) via WebCrypto: autentica i byte dell'input con una chiave
 * simmetrica e un hash SHA. A differenza di un semplice digest, l'HMAC richiede
 * una CHIAVE segreta.
 *
 * PRIVACY: la chiave è un parametro "segreto". Non viene mai serializzata nella
 * ricetta/URL (vedi `secretParamNames` in content/operations e lo strip in
 * recipes/serialize): si inserisce solo nel Workbench, il cui stato non lascia
 * il browser. In composizione ricetta l'HMAC non riceve una chiave e segnala
 * `MISSING_KEY`, coerentemente con la promessa "nessun segreto condiviso".
 */
export type HmacAlgorithm = 'SHA-1' | 'SHA-256' | 'SHA-384' | 'SHA-512';

export async function hmacHex(
  algorithm: HmacAlgorithm,
  key: Uint8Array,
  message: Uint8Array,
): Promise<string> {
  if (key.length === 0) throw new WfError('MISSING_KEY', {});
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    key,
    { name: 'HMAC', hash: algorithm },
    false,
    ['sign'],
  );
  const signature = await crypto.subtle.sign('HMAC', cryptoKey, message);
  const view = new Uint8Array(signature);
  let hex = '';
  for (let i = 0; i < view.length; i += 1) {
    hex += (view[i] ?? 0).toString(16).padStart(2, '0');
  }
  return hex;
}

const hmacParams = z.object({
  algorithm: z
    .enum(['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'])
    .default('SHA-256'),
  key: z.string().max(4096).default(''),
});
type HmacParams = z.infer<typeof hmacParams>;

export const hmacOp: Operation<HmacParams> = {
  id: 'hmac',
  category: 'transform',
  accepts: ['text', 'bytes'],
  produces: 'text',
  paramsSchema: hmacParams,
  async run(input: WfValue, params: HmacParams): Promise<WfResult> {
    return text(
      await hmacHex(params.algorithm, textToBytes(params.key), asBytes(input)),
    );
  },
};
