import { sha256Hex } from './hash.ts';
import { textToBytes } from '../core/index.ts';

export const HASH_REFERENCE = 'invoice-demo-v1';
export const HASH_VARIANTS = [
  'invoice-demo-v1',
  'invoice-demo-v2',
  'invoice-demo-v1 ',
] as const;
export async function compareDigest(candidate: string) {
  const [reference, observed] = await Promise.all([
    sha256Hex(textToBytes(HASH_REFERENCE)),
    sha256Hex(textToBytes(candidate)),
  ]);
  return { reference, observed, matches: reference === observed };
}
