import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { HashLab } from './HashLab.tsx';
vi.mock('../lib/hash-lab.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../lib/hash-lab.ts')>()),
  compareDigest: vi.fn(async () => ({
    reference: 'a',
    observed: 'b',
    matches: false,
  })),
}));
describe('HashLab', () => {
  it('displays comparison feedback and clears it when changing variant', async () => {
    const navigate = vi.fn();
    render(<HashLab lang="en" onNavigate={navigate} />);
    fireEvent.change(screen.getByRole('combobox'), { target: { value: '1' } });
    fireEvent.click(screen.getByRole('radio', { name: 'No' }));
    fireEvent.click(screen.getByRole('button', { name: 'Compare' }));
    expect(
      await screen.findByText('Different digests: the data does not match.'),
    ).toBeInTheDocument();
    fireEvent.change(screen.getByRole('combobox'), { target: { value: '2' } });
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
