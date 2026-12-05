import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { GlossaryPage } from './GlossaryPage.tsx';
import { GLOSSARY } from '../content/glossary.ts';
import { translate } from '../i18n/index.ts';

const t = (key: string, params?: Record<string, string | number>) =>
  translate('it', key, params);

describe('GlossaryPage', () => {
  it('shows every term, sorted, with its definition', () => {
    render(<GlossaryPage lang="it" onNavigate={vi.fn()} />);
    expect(
      screen.getByText(t('glossary.count', { n: GLOSSARY.length })),
    ).toBeInTheDocument();
    const titles = screen
      .getAllByRole('term')
      .map((el) => el.querySelector('strong')?.textContent ?? '');
    expect(titles).toEqual([...titles].sort(new Intl.Collator('it').compare));
    expect(screen.getByText(t('glossary.jwt.def'))).toBeInTheDocument();
  });

  it('searches ignoring case and accents, and reports an empty result', () => {
    render(<GlossaryPage lang="it" onNavigate={vi.fn()} />);
    const input = screen.getByLabelText(t('glossary.search'));
    fireEvent.change(input, { target: { value: 'HTTPONLY' } });
    expect(screen.getByText(t('glossary.count', { n: 1 }))).toBeInTheDocument();
    fireEvent.change(input, { target: { value: 'zzzz-nessuno' } });
    expect(screen.getByText(t('glossary.empty'))).toBeInTheDocument();
  });

  it('filters by category', () => {
    render(<GlossaryPage lang="it" onNavigate={vi.fn()} />);
    fireEvent.click(
      screen.getByRole('button', { name: t('glossary.cat.csp') }),
    );
    expect(screen.getByText(t('glossary.count', { n: 4 }))).toBeInTheDocument();
  });

  it('links a term to its study module and lab', () => {
    const onNavigate = vi.fn();
    render(<GlossaryPage lang="it" onNavigate={onNavigate} />);
    fireEvent.change(screen.getByLabelText(t('glossary.search')), {
      target: { value: 'httponly' },
    });
    fireEvent.click(
      screen.getByRole('button', {
        name: new RegExp(`^${t('glossary.openModule')}:`),
      }),
    );
    expect(onNavigate).toHaveBeenCalledWith({
      section: 'guide',
      item: 'cookie',
    });
    fireEvent.click(
      screen.getByRole('button', {
        name: new RegExp(`^${t('overview.col.lab')}:`),
      }),
    );
    expect(onNavigate).toHaveBeenLastCalledWith({
      section: 'labs',
      item: 'cookie',
    });
  });
});
