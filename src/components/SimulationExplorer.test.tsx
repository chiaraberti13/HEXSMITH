import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SimulationExplorer } from './SimulationExplorer.tsx';
import { translate } from '../i18n/index.ts';

const t = (key: string) => translate('it', key);

function renderSim(overrides: Partial<Record<string, unknown>> = {}) {
  const props = {
    lang: 'it' as const,
    scenarioId: 'jwt',
    onScenarioChange: vi.fn(),
    onOpenStudy: vi.fn(),
    ...overrides,
  };
  return { props, ...render(<SimulationExplorer {...props} />) };
}

describe('SimulationExplorer', () => {
  it('runs the real operation and shows the output of the first scenario', async () => {
    renderSim();
    expect(screen.getByText(t('sim.jwt.standard.title'))).toBeInTheDocument();
    // jwt-inspect decodes the synthetic tokens → the report shows the HS256 alg
    // (both the standard and the expired case use HS256)
    expect((await screen.findAllByText('HS256')).length).toBeGreaterThan(0);
  });

  it('opens an explanation note with the "cannot conclude" guidance and closes it', () => {
    renderSim();
    fireEvent.click(
      screen.getAllByRole('button', { name: t('sim.explain') })[0]!,
    );
    expect(screen.getByText(t('sim.cannot'))).toBeInTheDocument();
    expect(screen.getByText(t('sim.jwt.standard.cannot'))).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: t('sim.close') }));
    expect(screen.queryByText(t('sim.cannot'))).toBeNull();
  });

  it('filters cases by verdict', () => {
    renderSim();
    fireEvent.click(
      screen.getByRole('button', { name: t('sim.verdict.dangerous') }),
    );
    expect(screen.queryByText(t('sim.jwt.standard.title'))).toBeNull();
    expect(screen.getByText(t('sim.jwt.algNone.title'))).toBeInTheDocument();
  });

  it('links to the related study module', () => {
    const { props } = renderSim();
    fireEvent.click(screen.getByRole('button', { name: t('sim.openStudy') }));
    expect(props.onOpenStudy).toHaveBeenCalledWith('jwt');
  });

  it('runs edited synthetic input only when the run button is pressed', async () => {
    renderSim({ scenarioId: 'encoding' });
    // the first preset decodes a benign Base64 string
    expect(await screen.findByText('ciao da Hexsmith')).toBeInTheDocument();

    // editing the input shows the "unrun changes" hint but does not re-run yet
    const input = screen.getByLabelText(t('sim.input'));
    fireEvent.change(input, { target: { value: 'aGVsbG8=' } });
    expect(screen.getByText(t('sim.dirty'))).toBeInTheDocument();
    expect(screen.queryByText('hello')).toBeNull();

    // launching the simulated execution runs the real operation on the new input
    fireEvent.click(screen.getByRole('button', { name: t('sim.run') }));
    expect(await screen.findByText('hello')).toBeInTheDocument();
    expect(screen.queryByText(t('sim.dirty'))).toBeNull();
  });
});
