import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { Overview } from './Overview.tsx';
import { STUDY_MODULES } from '../content/study.ts';
import { translate } from '../i18n/index.ts';

const t = (key: string) => translate('it', key);

describe('Overview', () => {
  it('marks as planned only the steps that do not exist', () => {
    render(<Overview lang="it" onNavigate={vi.fn()} />);
    const withoutLab = STUDY_MODULES.filter(
      (m) => m.labIds.length === 0,
    ).length;
    expect(screen.getAllByText(t('overview.planned'))).toHaveLength(withoutLab);
  });

  it('opens the lab of a module that has one', () => {
    const onNavigate = vi.fn();
    render(<Overview lang="it" onNavigate={onNavigate} />);
    const title = translate('it', 'study.cookie.title');
    fireEvent.click(
      screen.getByRole('button', {
        name: `${t('overview.col.lab')} — ${title}`,
      }),
    );
    expect(onNavigate).toHaveBeenCalledWith({
      section: 'labs',
      item: 'cookie',
    });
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
