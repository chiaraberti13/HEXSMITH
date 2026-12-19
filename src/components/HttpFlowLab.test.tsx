import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { HttpFlowLab } from './HttpFlowLab.tsx';

describe('HttpFlowLab (HS-G01)', () => {
  it('select request, change policy, compare, note evidence, report', () => {
    render(<HttpFlowLab lang="en" />);

    // 1. Weak baseline on the cookie request: script-readable cookie evidence.
    expect(screen.getByText(/readable by page scripts/)).toBeInTheDocument();
    expect(screen.getByText(/Set-Cookie/)).toBeInTheDocument();

    // 2. Change the simulated server policy and observe the difference.
    fireEvent.click(
      screen.getByRole('button', { name: 'Hardened configuration' }),
    );
    expect(screen.getByText(/not readable by scripts/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /Compare/ }));
    expect(
      screen.getByRole('heading', { name: /Changed.*Set-Cookie/ }),
    ).toBeInTheDocument();

    // 3. Annotate evidence as a fact and add a hypothesis; report keeps them apart.
    fireEvent.click(
      screen.getAllByRole('button', { name: 'Add to notebook as fact' })[0]!,
    );
    fireEvent.click(screen.getByRole('tab', { name: /Notebook/ }));
    fireEvent.change(screen.getByLabelText('Text'), {
      target: { value: 'Session theft needs more than one flag' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Add hypothesis' }));
    const preview = screen.getByText(/Observed facts/, { selector: 'code' });
    expect(preview.textContent).toMatch(/Observed facts[\s\S]*Hypotheses/);
    expect(preview.textContent).toContain('account:cookie');

    // 4. WAF block stops the flow before the server and the page stays inert.
    fireEvent.click(screen.getByRole('radio', { name: /GET \/search/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Weak configuration' }));
    fireEvent.change(screen.getByLabelText('Simulated WAF'), {
      target: { value: 'block' },
    });
    expect(screen.getByText(/not reached/)).toBeInTheDocument();
    expect(screen.getByText(/No network request is sent/)).toBeInTheDocument();
  });
  it('selects only reached flow events and adjusts playback speed', () => {
    const { container } = render(<HttpFlowLab lang="en" />);
    fireEvent.click(screen.getByRole('button', { name: /Server.*processed/i }));
    expect(container.querySelector('[aria-current="step"]')).toHaveTextContent(
      'Server',
    );
    fireEvent.change(screen.getByLabelText('Speed'), {
      target: { value: '2' },
    });
    expect(screen.getByLabelText('Speed')).toHaveValue('2');
    fireEvent.click(screen.getByRole('radio', { name: /GET \/search/ }));
    fireEvent.change(screen.getByLabelText('Simulated WAF'), {
      target: { value: 'block' },
    });
    expect(
      screen.queryByRole('button', { name: /Server.*not reached/i }),
    ).not.toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', { name: /Response.*HTTP 403/i }),
    );
    expect(container.querySelector('[aria-current="step"]')).toHaveTextContent(
      'HTTP 403',
    );
  });
  it('resets playback on a changed request and navigates inspector tabs by keyboard', () => {
    const { container } = render(<HttpFlowLab lang="en" />);
    fireEvent.click(screen.getByRole('button', { name: 'Step' }));
    expect(
      container.querySelector('[aria-current="step"]'),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: /GET \/search/ }));
    expect(container.querySelector('[aria-current="step"]')).toBeNull();
    const headers = screen.getByRole('tab', { name: 'Headers' });
    fireEvent.keyDown(headers, { key: 'ArrowRight' });
    const logs = screen.getByRole('tab', { name: 'Log' });
    expect(logs).toHaveFocus();
    expect(logs).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Log' })).toBeInTheDocument();
  });
});
