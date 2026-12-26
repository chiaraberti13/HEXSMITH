import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { GlossaryPage } from './GlossaryPage.tsx';
import { GLOSSARY } from '../content/glossary.ts';
import { translate } from '../i18n/index.ts';

const t = (key: string) => translate('it', key);
describe('GlossaryPage – ecosystem catalog', () => {
  it('renders every original term with its definition, ordered in one card grid', () => {
    const { container } = render(
      <GlossaryPage lang="it" onNavigate={vi.fn()} />,
    );
    const cards = [...container.querySelectorAll('.eco-grid .eco-card')];
    expect(cards.length).toBe(GLOSSARY.length);
    const titles = cards.map((c) => c.querySelector('h2')?.textContent);
    expect(titles).toEqual(
      [...titles].sort((a, b) => a!.localeCompare(b!, 'it')),
    );
    for (const entry of GLOSSARY)
      expect(
        document.getElementById('wf-term-' + entry.id)?.textContent,
      ).toContain(t(entry.i18nBase + '.def'));
  });
  it('filters by category, letters and query; resets all filters', () => {
    const { container } = render(
      <GlossaryPage lang="it" onNavigate={vi.fn()} />,
    );
    const catGroup = screen.getByRole('group', {
      name: 'Filtra per categoria',
    });
    fireEvent.click(
      within(catGroup).getByRole('button', {
        name: (n: string) => n.startsWith(t('glossary.cat.csp')),
      }),
    );
    expect(container.querySelectorAll('.eco-card').length).toBe(
      GLOSSARY.filter((e) => e.category === 'csp').length,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Azzera filtri' }));
    const index = screen.getByRole('group', { name: 'Indice alfabetico' });
    fireEvent.click(within(index).getByRole('button', { name: 'A' }));
    expect(
      [...container.querySelectorAll('.eco-card h2')].every((x) =>
        x.textContent
          ?.normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toUpperCase()
          .startsWith('A'),
      ),
    ).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Azzera filtri' }));
    fireEvent.change(screen.getByLabelText('Cerca un termine'), {
      target: { value: 'zzzz-nessuno' },
    });
    expect(screen.getByRole('status')).toHaveTextContent(
      'Nessun termine trovato',
    );
  });
  it('preserves deep links, reference standards, and study and lab navigation', () => {
    const onNavigate = vi.fn();
    const scroll = vi.fn(),
      original = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = scroll;
    try {
      render(<GlossaryPage lang="it" focusId="waf" onNavigate={onNavigate} />);
      expect(document.getElementById('wf-term-waf')).toHaveAttribute(
        'data-focused',
        'true',
      );
      expect(scroll).toHaveBeenCalled();
      fireEvent.change(screen.getByLabelText('Cerca un termine'), {
        target: { value: '__Host-' },
      });
      expect(screen.getAllByText('RFC 6265').length).toBeGreaterThan(0);
      expect(screen.getAllByText('CWE-1004').length).toBeGreaterThan(0);
      const card =
        document.getElementById('wf-term-cookie-host-prefix') ??
        [...document.querySelectorAll('.eco-card')].find((e) =>
          e.querySelector('h2')?.textContent?.includes('__Host-'),
        );
      expect(card).toBeTruthy();
      fireEvent.click(
        within(card as HTMLElement).getByRole('button', { name: /^Manuale:/ }),
      );
      expect(onNavigate).toHaveBeenCalledWith({
        section: 'guide',
        item: 'cookie',
      });
      fireEvent.click(
        within(card as HTMLElement).getByRole('button', {
          name: new RegExp('^' + t('overview.col.lab') + ':'),
        }),
      );
      expect(onNavigate).toHaveBeenLastCalledWith({
        section: 'labs',
        item: 'cookie',
      });
    } finally {
      Element.prototype.scrollIntoView = original;
    }
  });
  it('distinguishes TTL’s expansion from the DNS context and recognises CA', () => {
    const { container } = render(
      <GlossaryPage lang="it" onNavigate={vi.fn()} />,
    );
    expect(container.querySelector('#wf-term-ttl-dns')?.textContent).toContain(
      'Time to Live',
    );
    expect(container.querySelector('#wf-term-ca')?.textContent).toContain(
      'Certification Authority',
    );
  });
  it('drills source acronyms and bookmarks terms', () => {
    const { container } = render(
      <GlossaryPage lang="it" onNavigate={vi.fn()} />,
    );
    const first = container.querySelector('.eco-card') as HTMLElement;
    fireEvent.click(within(first).getByRole('button', { name: /^Preferito:/ }));
    fireEvent.click(screen.getByRole('button', { name: /^Preferiti$/ }));
    expect(container.querySelectorAll('.eco-card').length).toBe(1);
    fireEvent.click(screen.getByRole('tab', { name: 'Allenamento acronimi' }));
    fireEvent.click(screen.getByRole('button', { name: 'Mostra risposta' }));
    expect(container.querySelector('.eco-drill h3')?.textContent).toBeTruthy();
  });
});
