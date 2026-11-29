// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { importCyberChefJson, isCyberChefRecipe } from './cyberchef.ts';
import { RECIPE_FORMAT } from './types.ts';

describe('CyberChef recipe import (RECIPE-01)', () => {
  it('recognises the CyberChef JSON shape', () => {
    expect(isCyberChefRecipe([{ op: 'From Base64', args: [] }])).toBe(true);
    expect(isCyberChefRecipe({ recipeFormat: 2, steps: [] })).toBe(false);
    expect(isCyberChefRecipe([])).toBe(false);
    expect(isCyberChefRecipe([{ foo: 'bar' }])).toBe(false);
  });

  it('maps supported encoders/decoders and hashes', () => {
    const json = JSON.stringify([
      { op: 'From Base64', args: ['A-Za-z0-9+/='] },
      { op: 'URL Decode', args: [] },
      { op: 'To Hex', args: ['Space'] },
      { op: 'SHA2', args: ['512'] },
    ]);
    const outcome = importCyberChefJson(json);
    expect(outcome.ok).toBe(true);
    expect(outcome.skipped).toEqual([]);
    expect(outcome.recipe).toEqual({
      recipeFormat: RECIPE_FORMAT,
      steps: [
        { opId: 'base64-decode', params: { urlSafe: false } },
        { opId: 'url-decode', params: { double: false } },
        { opId: 'hex-encode', params: { spaced: true } },
        { opId: 'sha-512', params: {} },
      ],
    });
  });

  it('detects the URL-safe Base64 alphabet', () => {
    const json = JSON.stringify([{ op: 'To Base64', args: ['A-Za-z0-9-_'] }]);
    const outcome = importCyberChefJson(json);
    expect(outcome.recipe?.steps[0]).toEqual({
      opId: 'base64-encode',
      params: { urlSafe: true },
    });
  });

  it('flags unsupported operations and keeps the supported ones', () => {
    const json = JSON.stringify([
      { op: 'From Base64', args: [] },
      { op: 'AES Decrypt', args: [] },
      { op: 'Gunzip', args: [] },
    ]);
    const outcome = importCyberChefJson(json);
    expect(outcome.ok).toBe(true);
    expect(outcome.skipped).toEqual(['AES Decrypt', 'Gunzip']);
    expect(outcome.recipe?.steps).toEqual([
      { opId: 'base64-decode', params: { urlSafe: false } },
    ]);
  });

  it('skips disabled operations without flagging them', () => {
    const json = JSON.stringify([
      { op: 'From Base64', args: [], disabled: true },
      { op: 'URL Decode', args: [] },
    ]);
    const outcome = importCyberChefJson(json);
    expect(outcome.skipped).toEqual([]);
    expect(outcome.recipe?.steps).toEqual([
      { opId: 'url-decode', params: { double: false } },
    ]);
  });

  it('returns empty when no operation is supported', () => {
    const json = JSON.stringify([{ op: 'AES Encrypt', args: [] }]);
    const outcome = importCyberChefJson(json);
    expect(outcome).toEqual({
      ok: false,
      reason: 'empty',
      skipped: ['AES Encrypt'],
    });
  });

  it('rejects corrupt or non-CyberChef JSON', () => {
    expect(importCyberChefJson('not json').reason).toBe('corrupt');
    expect(importCyberChefJson('{"recipeFormat":2,"steps":[]}').reason).toBe(
      'invalid',
    );
  });
});
