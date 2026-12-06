import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { AccessLab } from './AccessLab.tsx';

describe('AccessLab', () => {
  it('flags IDOR under authentication-only and resets', () => {
    render(<AccessLab lang="en" />);
    fireEvent.click(screen.getByRole('radio', { name: 'Yes' }));
    fireEvent.click(screen.getByRole('button', { name: 'Compare' }));
    expect(screen.getByText(/Broken access/)).toBeInTheDocument();
    fireEvent.change(screen.getAllByRole('combobox')[0]!, {
      target: { value: 'ownership' },
    });
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: 'No' }));
    fireEvent.click(screen.getByRole('button', { name: 'Compare' }));
    expect(screen.getByText(/HTTP 403/)).toBeInTheDocument();
    expect(screen.getByText(/consistent with/)).toBeInTheDocument();
  });
});
