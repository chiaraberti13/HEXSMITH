import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { ProxyWafConsole } from './ProxyWafConsole.tsx';

function reveal(predict: 'Yes' | 'No') {
  fireEvent.click(screen.getByLabelText(predict));
  fireEvent.click(screen.getByRole('button', { name: 'Compare' }));
}

describe('ProxyWafConsole', () => {
  it('the naive WAF blocks a raw payload with literal keywords', () => {
    render(<ProxyWafConsole lang="en" />);
    reveal('Yes'); // default preset is the raw SQLi payload, WAF mode = raw
    expect(screen.getByRole('status')).toHaveAttribute(
      'data-verdict',
      'blocked',
    );
  });

  it('a percent-encoded payload bypasses the naive WAF (the gem)', () => {
    render(<ProxyWafConsole lang="en" />);
    fireEvent.click(screen.getByRole('button', { name: 'SQLi encoded' }));
    reveal('No');
    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('data-verdict', 'bypass');
    expect(status.querySelector('[data-flag="bypass"]')).not.toBeNull();
    expect(status.querySelector('[data-flag="sink"]')).not.toBeNull();
  });

  it('a crude signature over-blocks a benign keyword query (false positive)', () => {
    render(<ProxyWafConsole lang="en" />);
    fireEvent.click(screen.getByRole('button', { name: 'Benign' }));
    reveal('Yes');
    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('data-verdict', 'blocked');
    expect(within(status).getByText(/False positive/i)).toBeInTheDocument();
  });
});
