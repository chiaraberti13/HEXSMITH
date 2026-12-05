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
  it('shows the base level by default and switches to advanced', () => {
    renderGuide();
    expect(screen.getByText(t('study.section.goal'))).toBeInTheDocument();
    expect(screen.queryByText(t('study.section.internals'))).toBeNull();

    fireEvent.click(
      screen.getByRole('button', { name: t('study.level.advanced') }),
    );
    expect(screen.getByText(t('study.section.internals'))).toBeInTheDocument();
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
});
