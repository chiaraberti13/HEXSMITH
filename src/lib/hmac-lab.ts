import { hmacHex } from './hmac.ts';
import { textToBytes } from '../core/index.ts';

export const HMAC_FIXTURES = [
  { message: 'invoice-demo-v1', key: 'demo-key-A' },
  { message: 'invoice-demo-v2', key: 'demo-key-A' },
  { message: 'invoice-demo-v1', key: 'demo-key-B' },
] as const;

/** Only synthetic fixture values: no user keys, network or persistence. */
export async function compareMac(index: number) {
  const candidate = HMAC_FIXTURES[index];
  if (!candidate) throw new RangeError('Unknown fixture');
  const baseline = HMAC_FIXTURES[0];
  const [reference, observed] = await Promise.all([
    hmacHex(
      'SHA-256',
      textToBytes(baseline.key),
      textToBytes(baseline.message),
    ),
    hmacHex(
      'SHA-256',
      textToBytes(candidate.key),
      textToBytes(candidate.message),
    ),
  ]);
  return { reference, observed, matches: reference === observed };
}
