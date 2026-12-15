import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { TrafficInspector } from './TrafficInspector.tsx';

describe('TrafficInspector', () => {
  it('dissects the ClientHello SNI from the capture bytes', () => {
    render(<TrafficInspector lang="en" />);
    fireEvent.click(screen.getByRole('button', { name: /TLS ClientHello/ }));
    const detail = screen.getByRole('heading', {
      name: 'Frame detail',
    }).parentElement!;
    expect(within(detail).getByText('portal.example')).toBeInTheDocument();
    // SNI is computed from bytes, version is synthetic metadata.
    expect(
      within(detail).getAllByText('computed from bytes').length,
    ).toBeGreaterThan(0);
  });

  it('shows the encrypted Application Data record as opaque', () => {
    render(<TrafficInspector lang="en" />);
    fireEvent.click(
      screen.getByRole('button', { name: /TLS Application Data/ }),
    );
    expect(screen.getByRole('note')).toHaveAttribute('data-opaque', 'true');
  });

  it('confirms the HTTPS payload is not readable from the capture (the gem)', () => {
    render(<TrafficInspector lang="en" />);
    // Correct answer to "can you read the HTTPS request path?" is No.
    fireEvent.click(screen.getByLabelText('No'));
    fireEvent.click(screen.getByRole('button', { name: 'Compare' }));
    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('data-verdict', 'opaque');
    expect(status.querySelector('strong')).not.toBeNull();
  });
});
