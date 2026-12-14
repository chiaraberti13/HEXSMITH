import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SqliLab } from './SqliLab.tsx';

function reveal() {
  fireEvent.click(screen.getByLabelText('Yes'));
  fireEvent.click(screen.getByRole('button', { name: 'Compare' }));
}

describe('SqliLab', () => {
  it('flags a tautology injection when the value is concatenated', () => {
    render(<SqliLab lang="en" />);
    reveal();
    expect(screen.getByRole('status')).toHaveAttribute('data-verdict', 'inj');
  });

  it('a parameterised query binds the value and is not injectable', () => {
    render(<SqliLab lang="en" />);
    fireEvent.change(screen.getByRole('combobox', { name: 'Defense' }), {
      target: { value: 'parameterized' },
    });
    reveal();
    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('data-verdict', 'safe');
    // The query carries a placeholder, not the raw value.
    expect(screen.getByText(/WHERE user = \?/)).toBeInTheDocument();
  });

  it('quote-escaping leaves a numeric parameter injectable (the gem)', () => {
    render(<SqliLab lang="en" />);
    fireEvent.change(
      screen.getByRole('combobox', { name: 'Parameter context' }),
      { target: { value: 'numeric' } },
    );
    fireEvent.change(
      screen.getByRole('combobox', { name: 'Injected value (synthetic)' }),
      { target: { value: 'numeric-tautology' } },
    );
    fireEvent.change(screen.getByRole('combobox', { name: 'Defense' }), {
      target: { value: 'escape' },
    });
    reveal();
    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('data-verdict', 'inj');
    expect(status.querySelector('[data-appropriate="false"]')).not.toBeNull();
  });
});
