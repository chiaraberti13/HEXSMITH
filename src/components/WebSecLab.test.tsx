import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { WebSecLab } from './WebSecLab.tsx';

function reveal() {
  // A verdict appears only after predicting and comparing.
  fireEvent.click(screen.getByLabelText('Yes'));
  fireEvent.click(screen.getByRole('button', { name: 'Compare' }));
}

describe('WebSecLab', () => {
  it('shows an executable verdict for a raw script in the HTML body', () => {
    render(<WebSecLab lang="en" />);
    reveal();
    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('data-verdict', 'exec');
    // The raw <script> payload is reflected into the parsed source.
    expect(screen.getByText(/<section id="comment">/)).toBeInTheDocument();
  });

  it('turns the same payload inert once HTML-entity encoding is applied', () => {
    render(<WebSecLab lang="en" />);
    fireEvent.change(
      screen.getByRole('combobox', { name: 'Defense (output encoding)' }),
      { target: { value: 'html-encode' } },
    );
    reveal();
    expect(screen.getByRole('status')).toHaveAttribute('data-verdict', 'safe');
  });

  it('keeps a javascript: URL executable under HTML-entity encoding (wrong tool)', () => {
    render(<WebSecLab lang="en" />);
    fireEvent.change(
      screen.getByRole('combobox', { name: 'Reflection context' }),
      { target: { value: 'url' } },
    );
    fireEvent.change(
      screen.getByRole('combobox', { name: 'Injected value (synthetic)' }),
      { target: { value: 'url-scheme' } },
    );
    fireEvent.change(
      screen.getByRole('combobox', { name: 'Defense (output encoding)' }),
      { target: { value: 'html-encode' } },
    );
    reveal();
    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('data-verdict', 'exec');
    // The defense ran but is flagged as not appropriate for the URL context.
    expect(status.querySelector('[data-appropriate="false"]')).not.toBeNull();
  });
});
