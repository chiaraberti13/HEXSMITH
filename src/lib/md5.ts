import { z } from 'zod';
import type { Operation, WfResult, WfValue } from '../core/index.ts';
import { asBytes, text } from '../core/index.ts';

/**
 * MD5 (RFC 1321), implementato a mano e senza dipendenze, operando sul contratto
 * a byte. È incluso SOLO per compatibilità con sistemi legacy e a scopo didattico:
 * MD5 è crittograficamente ROTTO (collisioni pratiche) e non va usato per integrità,
 * firme o password. Vedi CWE-327. WebCrypto non espone MD5, da qui l'implementazione
 * esplicita.
 */

// Shift per round e costanti K[i] = floor(2^32 · |sin(i+1)|).
const S = [
  7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5,
  9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11,
  16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15,
  21,
];
const K = Array.from({ length: 64 }, (_, i) =>
  Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32),
);

function rotl(x: number, c: number): number {
  return ((x << c) | (x >>> (32 - c))) >>> 0;
}

function wordToHex(word: number): string {
  // MD5 emette ogni parola a 32 bit in ordine little-endian (byte meno significativo per primo).
  let hex = '';
  for (let i = 0; i < 4; i += 1) {
    hex += ((word >>> (i * 8)) & 0xff).toString(16).padStart(2, '0');
  }
  return hex;
}

export function md5Hex(message: Uint8Array): string {
  let a0 = 0x67452301;
  let b0 = 0xefcdab89 | 0;
  let c0 = 0x98badcfe | 0;
  let d0 = 0x10325476;

  const msgLen = message.length;
  const bitLenLo = (msgLen << 3) >>> 0;
  const bitLenHi = Math.floor(msgLen / 0x20000000) >>> 0; // msgLen·8 / 2^32

  // Padding: 0x80, zeri fino a lunghezza ≡ 56 (mod 64), poi lunghezza in bit (LE 64 bit).
  const padZeros = (56 - ((msgLen + 1) % 64) + 64) % 64;
  const totalLen = msgLen + 1 + padZeros + 8;
  const data = new Uint8Array(totalLen);
  data.set(message);
  data[msgLen] = 0x80;
  data[totalLen - 8] = bitLenLo & 0xff;
  data[totalLen - 7] = (bitLenLo >>> 8) & 0xff;
  data[totalLen - 6] = (bitLenLo >>> 16) & 0xff;
  data[totalLen - 5] = (bitLenLo >>> 24) & 0xff;
  data[totalLen - 4] = bitLenHi & 0xff;
  data[totalLen - 3] = (bitLenHi >>> 8) & 0xff;
  data[totalLen - 2] = (bitLenHi >>> 16) & 0xff;
  data[totalLen - 1] = (bitLenHi >>> 24) & 0xff;

  const M = new Int32Array(16);
  for (let chunk = 0; chunk < totalLen; chunk += 64) {
    for (let i = 0; i < 16; i += 1) {
      const j = chunk + i * 4;
      M[i] =
        data[j]! |
        (data[j + 1]! << 8) |
        (data[j + 2]! << 16) |
        (data[j + 3]! << 24);
    }

    let A = a0;
    let B = b0;
    let C = c0;
    let D = d0;

    for (let i = 0; i < 64; i += 1) {
      let f: number;
      let g: number;
      if (i < 16) {
        f = (B & C) | (~B & D);
        g = i;
      } else if (i < 32) {
        f = (D & B) | (~D & C);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        f = B ^ C ^ D;
        g = (3 * i + 5) % 16;
      } else {
        f = C ^ (B | ~D);
        g = (7 * i) % 16;
      }
      f = (f + A + K[i]! + M[g]!) >>> 0;
      A = D;
      D = C;
      C = B;
      B = (B + rotl(f, S[i]!)) >>> 0;
    }

    a0 = (a0 + A) >>> 0;
    b0 = (b0 + B) >>> 0;
    c0 = (c0 + C) >>> 0;
    d0 = (d0 + D) >>> 0;
  }

  return wordToHex(a0) + wordToHex(b0) + wordToHex(c0) + wordToHex(d0);
}

const noParams = z.object({});
type NoParams = z.infer<typeof noParams>;

export const md5Op: Operation<NoParams> = {
  id: 'md5',
  category: 'transform',
  accepts: ['text', 'bytes'],
  produces: 'text',
  paramsSchema: noParams,
  run(input: WfValue): WfResult {
    return text(md5Hex(asBytes(input)));
  },
};
