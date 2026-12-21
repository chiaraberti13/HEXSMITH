import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { GlossaryPage } from './GlossaryPage.tsx';
import { GLOSSARY } from '../content/glossary.ts';
import { translate } from '../i18n/index.ts';

const t = (key: string, params?: Record<string, string | number>) =>
  translate('it', key, params);

/** Replica la normalizzazione di ricerca della pagina (minuscole, senza diacritici). */
const fold = (value: string): string =>
  value.toLocaleLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Conta le voci che corrispondono a un needle su titolo+definizione (IT). */
const countMatching = (needle: string): number =>
  GLOSSARY.filter((term) =>
    fold(`${t(`${term.i18nBase}.term`)} ${t(`${term.i18nBase}.def`)}`).includes(
      fold(needle),
    ),
  ).length;

/** Conta le voci di una categoria. */
const countCategory = (category: string): number =>
  GLOSSARY.filter((term) => term.category === category).length;

describe('GlossaryPage', () => {
  it('shows every term, sorted, with its definition', () => {
    render(<GlossaryPage lang="it" onNavigate={vi.fn()} />);
    expect(
      screen.getByText(
        t('glossary.count', { n: GLOSSARY.length, total: GLOSSARY.length }),
      ),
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
    expect(
      screen.getByText(
        t('glossary.count', {
          n: countMatching('httponly'),
          total: GLOSSARY.length,
        }),
      ),
    ).toBeInTheDocument();
    fireEvent.change(input, { target: { value: 'zzzz-nessuno' } });
    expect(screen.getByText(t('glossary.empty'))).toBeInTheDocument();
    // Lo stato vuoto usa il pattern coerente: titolo + suggerimento guidato.
    expect(screen.getByText(t('glossary.emptyHint'))).toBeInTheDocument();
  });

  it('offers an A–Z index that jumps present letters and dims empty ones', () => {
    render(<GlossaryPage lang="it" onNavigate={vi.fn()} />);
    const index = screen.getByRole('navigation', { name: t('glossary.index') });
    // "A" is present (Access token…) so it is a real jump button.
    const a = within(index).getByText('A');
    expect(a.tagName).toBe('BUTTON');
    const scroll = vi.fn();
    const original = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = scroll;
    fireEvent.click(a);
    expect(scroll).toHaveBeenCalled();
    Element.prototype.scrollIntoView = original;
    // No term starts with "Z": it is shown but not a button, and hidden from AT.
    const z = within(index).getByText('Z');
    expect(z.tagName).not.toBe('BUTTON');
    expect(z).toHaveAttribute('data-empty', 'true');
  });

  it('filters by category', () => {
    render(<GlossaryPage lang="it" onNavigate={vi.fn()} />);
    fireEvent.click(
      screen.getByRole('button', { name: t('glossary.cat.csp') }),
    );
    expect(
      screen.getByText(
        t('glossary.count', {
          n: countCategory('csp'),
          total: GLOSSARY.length,
        }),
      ),
    ).toBeInTheDocument();
  });

  it('shows reference standards for a term with a known family', () => {
    render(<GlossaryPage lang="it" onNavigate={vi.fn()} />);
    fireEvent.change(screen.getByLabelText(t('glossary.search')), {
      target: { value: '__Host-' },
    });
    expect(screen.getByText(t('glossary.standards'))).toBeInTheDocument();
    // La categoria cookie mappa alla famiglia `cookie` del registro referenze.
    expect(screen.getByText('RFC 6265')).toBeInTheDocument();
    expect(screen.getByText('CWE-1004')).toBeInTheDocument();
  });

  it('scrolls the focused term into view on a deep link', () => {
    const scroll = vi.fn();
    const original = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = scroll;
    try {
      render(<GlossaryPage lang="it" focusId="waf" onNavigate={vi.fn()} />);
      const entry = document.getElementById('wf-term-waf');
      expect(entry).not.toBeNull();
      expect(entry).toHaveAttribute('data-focused', 'true');
      expect(scroll).toHaveBeenCalled();
    } finally {
      Element.prototype.scrollIntoView = original;
    }
  });

  it('links a term to its study module and lab', () => {
    const onNavigate = vi.fn();
    render(<GlossaryPage lang="it" onNavigate={onNavigate} />);
    fireEvent.change(screen.getByLabelText(t('glossary.search')), {
      target: { value: '__Host-' },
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
