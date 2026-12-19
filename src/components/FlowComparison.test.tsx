import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FlowComparison } from './FlowComparison.tsx';
import {
  DEFAULT_FLOW_CONFIG,
  diffFlow,
  evaluateFlow,
  HARDENED_FLOW_CONFIG,
} from '../lib/http-flow.ts';

describe('FlowComparison', () => {
  const baseline = evaluateFlow(DEFAULT_FLOW_CONFIG, 'search');

  it('displays equal outcomes without pretending there were differences', () => {
    render(
      <FlowComparison
        baseline={baseline}
        outcome={baseline}
        diff={diffFlow(baseline, baseline)}
        lang="en"
      />,
    );
    expect(screen.getByRole('status')).toHaveTextContent('No difference');
    expect(screen.getAllByText('HTTP 200')).toHaveLength(2);
  });

  it('displays the actual blocked response and removed response headers', () => {
    const outcome = evaluateFlow(
      { ...HARDENED_FLOW_CONFIG, waf: 'block' },
      'search',
    );
    render(
      <FlowComparison
        baseline={baseline}
        outcome={outcome}
        diff={diffFlow(baseline, outcome)}
        lang="it"
      />,
    );
    expect(
      within(
        screen.getByRole('region', { name: 'Debole (riferimento)' }),
      ).getByText('HTTP 200'),
    ).toBeVisible();
    expect(
      within(
        screen.getByRole('region', { name: 'Configurazione corrente' }),
      ).getByText('HTTP 403'),
    ).toBeVisible();
    expect(screen.getByText('Server: non raggiunto')).toBeVisible();
    expect(screen.getAllByText('Non presente').length).toBeGreaterThan(0);
  });
});
