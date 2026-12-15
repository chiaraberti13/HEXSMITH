import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { ArtifactExplorer } from './ArtifactExplorer.tsx';

describe('ArtifactExplorer', () => {
  it('analyses the selected artifact with the real engine and shows the mismatch verdict', async () => {
    render(<ArtifactExplorer lang="en" />);
    // Default artifact is invoice.pdf — a PE32, so the verdict is a mismatch.
    const verdict = await screen.findByRole('status');
    expect(verdict).toHaveAttribute('data-verdict', 'mismatch');
    expect(verdict.textContent).toMatch(/Mismatch/);

    // Real hashes and the embedded synthetic indicators are shown.
    expect(
      await screen.findByText('http://consegna-demo.example/update.bin'),
    ).toBeInTheDocument();
    expect(screen.getByText('198.51.100.7')).toBeInTheDocument();
    expect(screen.getByText('SHA256')).toBeInTheDocument();
  });

  it('does not decide a match for a plain-text artifact', async () => {
    render(<ArtifactExplorer lang="en" />);
    fireEvent.change(screen.getByLabelText('Artifact'), {
      target: { value: 'note.txt' },
    });
    const verdict = await screen.findByRole('status');
    expect(verdict).toHaveAttribute('data-verdict', 'unknown');
  });

  it('defangs indicators for safe sharing when redaction is enabled', async () => {
    const { container } = render(<ArtifactExplorer lang="en" />);
    await screen.findByRole('status');
    fireEvent.change(screen.getByLabelText('Indicator redaction'), {
      target: { value: 'defang' },
    });
    // Scope to the indicator list (the raw URL also appears in the strings block).
    const iocs = within(container.querySelector('.wf-artifact__iocs')!);
    expect(
      iocs.getByText('hxxp://consegna-demo[.]example/update[.]bin'),
    ).toBeInTheDocument();
    expect(
      iocs.queryByText('http://consegna-demo.example/update.bin'),
    ).toBeNull();
  });
});
