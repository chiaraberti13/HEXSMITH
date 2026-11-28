import { z } from 'zod';
import { asBytes, text, type Operation } from '../core/index.ts';
import { hexEncode } from './hex.ts';

const paramsSchema = z.object({ key: z.string().min(1).max(4096) });

export const hmacSha256Op: Operation<z.infer<typeof paramsSchema>> = {
  id: 'hmac-sha-256',
  category: 'transform',
  accepts: ['text', 'bytes'],
  produces: 'text',
  paramsSchema,
  async run(input, { key }) {
    const secret = new TextEncoder().encode(key);
    const signingKey = await crypto.subtle.importKey(
      'raw',
      secret,
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign'],
    );
    const tag = await crypto.subtle.sign('HMAC', signingKey, asBytes(input));
    return text(hexEncode(new Uint8Array(tag)));
  },
};
