import type { WfValue } from '../core/index.ts';

const PREVIEW_SIZE = 16;

export function compareBytePreview(input: string, output: WfValue) {
  const encoder = new TextEncoder();
  const before = encoder.encode(input);
  const after =
    output.kind === 'bytes' ? output.value : encoder.encode(output.value);
  const count = Math.min(PREVIEW_SIZE, Math.max(before.length, after.length));
  const rows = Array.from({ length: count }, (_, index) => {
    const from = before[index];
    const to = after[index];
    return { index, from, to, changed: from !== to };
  });
  return { beforeLength: before.length, afterLength: after.length, rows };
}
