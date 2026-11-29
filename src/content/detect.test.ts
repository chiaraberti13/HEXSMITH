// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { detectFormats } from './detect.ts';

const ops = (input: string) => detectFormats(input).map((d) => d.opId);

describe('format auto-detect (UX-02)', () => {
  it('returns nothing for empty or plain text (false-positive control)', () => {
    expect(detectFormats('')).toEqual([]);
    expect(detectFormats('   ')).toEqual([]);
    expect(detectFormats('hello world')).toEqual([]);
    expect(detectFormats('Just a normal sentence.')).toEqual([]);
  });

  it('recognises a JWT with high confidence', () => {
    const jwt =
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9' +
      '.eyJzdWIiOiIxMjM0NTY3ODkwIn0' +
      '.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
    const result = detectFormats(jwt);
    expect(result[0]).toEqual({
      opId: 'jwt-inspect',
      reasonKey: 'detect.reason.jwt',
      confidence: 'high',
    });
  });

  it('recognises percent-encoding', () => {
    expect(ops('%3Cscript%3E')).toContain('url-decode');
    const single = detectFormats('a%20b');
    expect(single.find((d) => d.opId === 'url-decode')?.confidence).toBe(
      'medium',
    );
  });

  it('recognises HTML entities', () => {
    expect(ops('&lt;div&gt; &amp; &#169;')).toContain('html-decode');
  });

  it('recognises Unicode escapes', () => {
    expect(ops('\\u0041\\u{1F600}')).toContain('unicode-unescape');
  });

  it('recognises standard base64 with padding as high confidence', () => {
    const result = detectFormats('V2ViRmFuZw==');
    expect(result.find((d) => d.opId === 'base64-decode')?.confidence).toBe(
      'high',
    );
  });

  it('offers both hex and base64 for an ambiguous token, ranked', () => {
    // "deadbeef": valid hex AND valid base64 alphabet, length 8.
    const result = detectFormats('deadbeef');
    const ids = result.map((d) => d.opId);
    expect(ids).toContain('hex-decode');
    expect(ids).toContain('base64-decode');
    // sorted by confidence: medium (hex) before low (base64 without +/=)
    expect(ids.indexOf('hex-decode')).toBeLessThan(
      ids.indexOf('base64-decode'),
    );
  });

  it('does not suggest hex for odd-length or non-hex strings', () => {
    expect(ops('abc')).not.toContain('hex-decode'); // odd length
    expect(ops('xyz0')).not.toContain('hex-decode'); // non-hex letters
  });

  it('is deterministic across repeated calls (no regex state leak)', () => {
    const input = '&lt;a&gt;';
    expect(detectFormats(input)).toEqual(detectFormats(input));
    expect(detectFormats('\\u0041')).toEqual(detectFormats('\\u0041'));
  });
});
