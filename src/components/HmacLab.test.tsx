import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { HmacLab } from './HmacLab.tsx';

vi.mock('../lib/hmac-lab.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../lib/hmac-lab.ts')>()),
  compareMac: vi.fn(async () => ({
    reference: 'a',
    observed: 'b',
    matches: false,
  })),
}));
describe('HmacLab', () => {
  it('compares a changed key and resets feedback', async () => {
    render(<HmacLab lang="en" onNavigate={vi.fn()} />);
    fireEvent.change(screen.getByRole('combobox'), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('radio', { name: 'No' }));
    fireEvent.click(screen.getByRole('button', { name: 'Compare' }));
    expect(await screen.findByText('Tags differ.')).toBeInTheDocument();
    fireEvent.change(screen.getByRole('combobox'), { target: { value: '0' } });
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
