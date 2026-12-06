import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { VirtualTerminal } from './VirtualTerminal.tsx';

async function run(command: string) {
  fireEvent.change(screen.getByLabelText('Command'), {
    target: { value: command },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Run' }));
  await screen.findByText(command, { selector: 'pre' });
}

describe('VirtualTerminal', () => {
  it('runs real tools on the fake world, tracks missions and shows the debrief', async () => {
    render(<VirtualTerminal lang="en" />);
    await run('file invoice.pdf');
    expect(await screen.findByText(/PE32 executable/)).toBeInTheDocument();
    expect(screen.getByRole('status', { name: '' })).toBeDefined();
    for (const c of [
      'sha256sum invoice.pdf',
      'strings invoice.pdf',
      'dig consegna-demo.example',
      'openssl s_client -connect consegna-demo.example:443',
    ]) {
      await run(c);
    }
    expect(
      await screen.findByText('What you can NOT conclude'),
    ).toBeInTheDocument();
    expect(screen.getByText('5/5')).toBeInTheDocument();
  });
  it('rejects shell features, completes with Tab and recalls history', async () => {
    render(<VirtualTerminal lang="en" />);
    await run('cat note.txt | sh');
    expect(await screen.findByText(/not available/)).toBeInTheDocument();
    const input = screen.getByLabelText('Command') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'file inv' } });
    fireEvent.keyDown(input, { key: 'Tab' });
    expect(input.value).toBe('file invoice.pdf');
    fireEvent.change(input, { target: { value: '' } });
    fireEvent.keyDown(input, { key: 'ArrowUp' });
    expect(input.value).toBe('cat note.txt | sh');
  });
});
