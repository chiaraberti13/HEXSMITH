import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { CsrfLab } from './CsrfLab.tsx';

function reveal(predict: 'Yes' | 'No') {
  fireEvent.click(screen.getByLabelText(predict));
  fireEvent.click(screen.getByRole('button', { name: 'Compare' }));
}

describe('CsrfLab', () => {
  it('a cross-site form POST with no defense is vulnerable', () => {
    render(<CsrfLab lang="en" />);
    reveal('Yes');
    expect(screen.getByRole('status')).toHaveAttribute('data-verdict', 'vuln');
  });

  it('a CSRF token blocks the forged request', () => {
    render(<CsrfLab lang="en" />);
    fireEvent.change(screen.getByRole('combobox', { name: 'Defense' }), {
      target: { value: 'csrf-token' },
    });
    reveal('No');
    expect(screen.getByRole('status')).toHaveAttribute('data-verdict', 'safe');
  });

  it('SameSite=Lax still leaves a top-level GET state change exposed (the gem)', () => {
    render(<CsrfLab lang="en" />);
    fireEvent.change(screen.getByRole('combobox', { name: 'Vector' }), {
      target: { value: 'link-get' },
    });
    fireEvent.change(screen.getByRole('combobox', { name: 'Defense' }), {
      target: { value: 'samesite-lax' },
    });
    reveal('Yes');
    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('data-verdict', 'vuln');
    expect(status.querySelector('[data-appropriate="false"]')).not.toBeNull();
  });
});
