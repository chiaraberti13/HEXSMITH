import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SearchX } from 'lucide-react';
import { EmptyState } from './EmptyState.tsx';

describe('EmptyState', () => {
  it('announces the empty view with a status role and the title', () => {
    render(<EmptyState icon={SearchX} title="Nessun risultato" />);
    const status = screen.getByRole('status');
    expect(status).toHaveTextContent('Nessun risultato');
  });

  it('renders the optional hint when provided', () => {
    render(
      <EmptyState icon={SearchX} title="Nessun risultato" hint="Prova altro" />,
    );
    expect(screen.getByText('Prova altro')).toBeInTheDocument();
  });

  it('omits the hint paragraph when no hint is given', () => {
    const { container } = render(
      <EmptyState icon={SearchX} title="Nessun risultato" />,
    );
    expect(container.querySelector('.wf-empty__hint')).toBeNull();
  });

  it('marks the icon decorative so the text carries the meaning', () => {
    const { container } = render(
      <EmptyState icon={SearchX} title="Nessun risultato" />,
    );
    const icon = container.querySelector('.wf-empty__icon');
    expect(icon).not.toBeNull();
    expect(icon).toHaveAttribute('aria-hidden', 'true');
  });
});
