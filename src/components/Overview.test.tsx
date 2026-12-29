import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { Overview } from './Overview.tsx';
import { translate } from '../i18n/index.ts';
import { PROGRESSION_STAGES, modulesInStage } from '../content/progression.ts';
import { useAppStore } from '../store.ts';
import { ASSESSMENT_ITEMS } from '../content/assessment.ts';

const t = (key: string) => translate('it', key);

describe('Overview', () => {
  it('starts the path from the first module of the first stage', () => {
    const onNavigate = vi.fn();
    render(<Overview lang="it" onNavigate={onNavigate} />);
    const first = modulesInStage(PROGRESSION_STAGES[0])[0];
    fireEvent.click(
      screen.getByRole('button', { name: t('overview.hero.ctaPrimary') }),
    );
    expect(onNavigate).toHaveBeenCalledWith({ section: 'guide', item: first });
  });

  it('offers the four canonical doors with exact destinations', () => {
    const onNavigate = vi.fn();
    const { container } = render(
      <Overview lang="it" onNavigate={onNavigate} />,
    );
    const cards = container.querySelectorAll('.eco-dashboard-card');
    const sections = ['guide', 'practice', 'glossary', 'assessment'];
    expect(cards).toHaveLength(4);
    cards.forEach((card, i) => {
      expect(card).toHaveTextContent(t(`section.${sections[i]}`));
      fireEvent.click(card);
      expect(onNavigate).toHaveBeenLastCalledWith({ section: sections[i] });
    });
  });

  it('reports real assessment attempts and selects the next module', () => {
    const first = ASSESSMENT_ITEMS[0]!;
    useAppStore.getState().recordAssessment(first.id, true);
    try {
      const onNavigate = vi.fn();
      render(<Overview lang="it" onNavigate={onNavigate} />);
      const progress = screen.getByRole('progressbar', {
        name: t('overview.progress.attempted'),
      });
      expect(progress).toHaveAttribute('value', '1');
      expect(progress).toHaveAttribute('max', String(ASSESSMENT_ITEMS.length));
      fireEvent.click(
        screen.getByRole('button', { name: t('overview.progress.resume') }),
      );
      expect(onNavigate).toHaveBeenLastCalledWith({
        section: 'assessment',
        item: ASSESSMENT_ITEMS[1]!.moduleId,
      });
    } finally {
      act(() => useAppStore.getState().resetAssessment());
    }
  });

  it('keeps the honest "planned" note about modules without a lab', () => {
    render(<Overview lang="it" onNavigate={vi.fn()} />);
    expect(screen.getByText(/pianificati/)).toBeInTheDocument();
  });

  it('shows the four learning-path stages and opens a lab from one', () => {
    const onNavigate = vi.fn();
    render(<Overview lang="it" onNavigate={onNavigate} />);
    for (const stage of ['data', 'protocols', 'controls', 'vulnerabilities']) {
      expect(
        screen.getByText(t(`progression.stage.${stage}`)),
      ).toBeInTheDocument();
    }
    fireEvent.click(
      screen.getByRole('button', { name: t('lab.traffic.title') }),
    );
    expect(onNavigate).toHaveBeenCalledWith({
      section: 'labs',
      item: 'traffic',
    });
  });

  it('global search finds a lab and navigates to it', () => {
    const onNavigate = vi.fn();
    render(<Overview lang="it" onNavigate={onNavigate} />);
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'traffic' },
    });
    const list = screen.getByRole('list', { name: t('search.results') });
    const hit = within(list).getByText(t('lab.traffic.title'));
    fireEvent.click(hit);
    expect(onNavigate).toHaveBeenCalledWith({
      section: 'labs',
      item: 'traffic',
    });
  });

  it('shows a coherent empty state when the search finds nothing', () => {
    render(<Overview lang="it" onNavigate={vi.fn()} />);
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'zzzz-nessuno' },
    });
    expect(
      screen.queryByRole('list', { name: t('search.results') }),
    ).not.toBeInTheDocument();
    expect(screen.getByText(t('search.empty'))).toBeInTheDocument();
    expect(screen.getByText(t('search.emptyHint'))).toBeInTheDocument();
  });

  it('offers quick access to every tool', () => {
    const onNavigate = vi.fn();
    render(<Overview lang="it" onNavigate={onNavigate} />);
    fireEvent.click(screen.getByRole('button', { name: t('tab.regex') }));
    expect(onNavigate).toHaveBeenCalledWith({
      section: 'tools',
      item: 'regex',
    });
  });
});
