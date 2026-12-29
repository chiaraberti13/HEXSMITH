import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { StudyGuide } from './StudyGuide.tsx';
import { translate } from '../i18n/index.ts';

const t = (key: string) => translate('it', key);

function renderGuide(overrides: Partial<Record<string, unknown>> = {}) {
  const props = {
    lang: 'it' as const,
    moduleId: 'jwt',
    onModuleChange: vi.fn(),
    onOpenSimulation: vi.fn(),
    onOpenLab: vi.fn(),
    onOpenAssessment: vi.fn(),
    ...overrides,
  };
  return { props, ...render(<StudyGuide {...props} />) };
}

describe('StudyGuide', () => {
  it('filters the catalog on theory and opens a deep-linked module', () => {
    const { props, container } = renderGuide({ moduleId: undefined });
    expect(container.querySelectorAll('.eco-manual-card')).toHaveLength(7);
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'JWT' },
    });
    expect(
      container.querySelectorAll('.eco-manual-card').length,
    ).toBeGreaterThan(0);
    fireEvent.click(
      screen
        .getByRole('heading', { name: t('study.jwt.title') })
        .closest('button')!,
    );
    expect(props.onModuleChange).toHaveBeenCalledWith('jwt');
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'nothing-here-9f4f' },
    });
    expect(container.querySelectorAll('.eco-manual-card')).toHaveLength(0);
    fireEvent.click(screen.getByRole('button', { name: t('practice.reset') }));
    expect(container.querySelectorAll('.eco-manual-card')).toHaveLength(7);
  });
  it('keeps the in-page rail and actual previous/next module destinations', () => {
    const { props } = renderGuide();
    const rail = screen.getByRole('navigation', { name: t('study.contents') });
    expect(rail).toHaveTextContent(t('study.checklist'));
    fireEvent.click(screen.getByRole('button', { name: /^Modulo precedente/ }));
    expect(props.onModuleChange).toHaveBeenCalledWith('http');
    fireEvent.click(screen.getByRole('button', { name: /^Modulo successivo/ }));
    expect(props.onModuleChange).toHaveBeenCalledWith('cookie');
  });

  it('shows the base level by default and switches to advanced', () => {
    renderGuide();
    expect(
      screen.getByRole('heading', { name: t('study.section.goal') }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: t('study.section.internals') }),
    ).toBeNull();

    fireEvent.click(
      screen.getByRole('button', { name: t('study.level.advanced') }),
    );
    expect(
      screen.getByRole('heading', { name: t('study.section.internals') }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(t('study.jwt.advanced.internals')),
    ).toBeInTheDocument();
  });

  it('opens a glossary definition and closes it with Escape', () => {
    renderGuide();
    const def = t('glossary.jwt.def');
    expect(screen.queryByText(def)).toBeNull();

    fireEvent.click(
      screen.getByRole('button', { name: t('glossary.jwt.term') }),
    );
    expect(screen.getByText(def)).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByText(def)).toBeNull();
  });

  it('links back to the related simulation', () => {
    const { props } = renderGuide();
    fireEvent.click(screen.getByRole('button', { name: t('study.openSim') }));
    expect(props.onOpenSimulation).toHaveBeenCalledWith('jwt');
  });

  it('shows an ordered module path and marks the current step', () => {
    renderGuide();
    const path = screen.getByRole('region', { name: t('study.path.title') });
    // jwt has no labs and an assessment: base → advanced → simulation → assessment.
    const kinds = Array.from(path.querySelectorAll('[data-step-kind]')).map(
      (el) => el.getAttribute('data-step-kind'),
    );
    expect(kinds).toEqual([
      'theory-base',
      'theory-advanced',
      'simulation',
      'assessment',
    ]);
    // First step is current by default.
    const current = path.querySelector('[aria-current="step"]');
    expect(current?.getAttribute('data-step-kind')).toBe('theory-base');
  });

  it('advances to advanced theory when "next step" is pressed', () => {
    renderGuide();
    expect(
      screen.queryByRole('heading', { name: t('study.section.internals') }),
    ).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: t('study.path.next') }));
    // The advanced content is now shown and the pointer moved.
    expect(
      screen.getByRole('heading', { name: t('study.section.internals') }),
    ).toBeInTheDocument();
    const path = screen.getByRole('region', { name: t('study.path.title') });
    expect(
      path
        .querySelector('[aria-current="step"]')
        ?.getAttribute('data-step-kind'),
    ).toBe('theory-advanced');
  });

  it('a path step triggers its linked practice', () => {
    const { props } = renderGuide({ moduleId: 'hashing' });
    const path = screen.getByRole('region', { name: t('study.path.title') });
    const labBtn = path.querySelector(
      '[data-step-kind="lab"]',
    ) as HTMLElement | null;
    expect(labBtn).not.toBeNull();
    fireEvent.click(labBtn!);
    expect(props.onOpenLab).toHaveBeenCalledWith('hashing');
  });
  it('explains JWT validation concepts without treating decoding as verification', () => {
    renderGuide();
    const flow = screen.getByRole('region', {
      name: t('manual.flow.jwt.title'),
    });
    expect(flow).toHaveTextContent(t('manual.flow.jwt.decode.detail'));
    fireEvent.click(
      screen.getByRole('button', { name: t('manual.flow.jwt.verify.label') }),
    );
    expect(flow).toHaveTextContent(t('manual.flow.jwt.verify.detail'));
    expect(flow).not.toHaveTextContent(t('manual.flow.jwt.decode.detail'));
  });
});
