import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ByteComparison } from './ByteComparison.tsx';
import { compareBytePreview } from '../lib/byte-comparison.ts';

describe('ByteComparison', () => {
  it('uses actual UTF-8 bytes and distinguishes positions absent in output', () => {
    const result = compareBytePreview('é', {
      kind: 'bytes',
      value: Uint8Array.of(0xc3),
    });
    expect(result.beforeLength).toBe(2);
    expect(result.afterLength).toBe(1);
    expect(result.rows).toEqual([
      { index: 0, from: 0xc3, to: 0xc3, changed: false },
      { index: 1, from: 0xa9, to: undefined, changed: true },
    ]);
  });
  it('bounds displayed positions to 16 while preserving true lengths', () => {
    const result = compareBytePreview('a'.repeat(48), {
      kind: 'text',
      encoding: 'utf-8',
      value: 'b'.repeat(64),
    });
    expect(result).toMatchObject({ beforeLength: 48, afterLength: 64 });
    expect(result.rows).toHaveLength(16);
    expect(result.rows.every((row) => row.changed)).toBe(true);
  });
  it('renders actual lengths and labels changed bytes', () => {
    const { container } = render(
      <ByteComparison
        input="a"
        output={{ kind: 'text', encoding: 'utf-8', value: 'b' }}
        lang="en"
      />,
    );
    expect(screen.getByText('1 → 1 bytes')).toBeInTheDocument();
    expect(container.querySelector('[data-changed="true"]')).toHaveAttribute(
      'aria-label',
      'Position 0: 61 → 62',
    );
  });
});
