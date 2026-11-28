// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { recipeFromJson, recipeToJson } from './serialize.ts';

describe('CyberChef JSON import', () => {
  it('maps supported operations and round-trips through WebFang JSON', () => {
    const outcome = recipeFromJson(
      JSON.stringify([
        { op: 'From Hex', args: ['None'] },
        { op: 'To Base64', args: ['A-Za-z0-9+/='] },
        { op: 'To Hex', args: ['Space', 0] },
      ]),
    );
    if (!outcome.ok) throw new Error(outcome.reason);
    expect(outcome.recipe.steps).toEqual([
      { opId: 'hex-decode', params: {} },
      { opId: 'base64-encode', params: { urlSafe: false } },
      { opId: 'hex-encode', params: { spaced: true } },
    ]);
    expect(recipeFromJson(recipeToJson(outcome.recipe))).toEqual(outcome);
  });

  it('rejects the entire recipe when settings are unsupported', () => {
    expect(recipeFromJson('[{"op":"To Hex","args":["Space",8]}]')).toEqual({
      ok: false,
      reason: 'unsupported-import',
    });
  });

  it('enforces the step limit before converting', () => {
    const step = { op: 'To Hex', args: ['Space', 0] };
    expect(recipeFromJson(JSON.stringify(Array(65).fill(step)))).toEqual({
      ok: false,
      reason: 'too-large',
    });
  });
});
