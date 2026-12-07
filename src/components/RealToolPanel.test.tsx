import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { RealToolPanel } from './RealToolPanel.tsx';
import { realToolFor } from '../lib/sim-tools.ts';

async function run(command: string) {
  fireEvent.change(screen.getByLabelText('Command'), {
    target: { value: command },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Run' }));
  await screen.findByText(command, { selector: 'pre' });
}

describe('RealToolPanel', () => {
  it('reaches the goal only when the real command ran on the case data', async () => {
    const tool = realToolFor('sha-256', 'abc')!;
    render(<RealToolPanel lang="en" tool={tool} />);
    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('data-reached', 'false');

    await run('ls');
    expect(status).toHaveAttribute('data-reached', 'false');

    await run(tool.command);
    expect(
      await screen.findByText(
        /^ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad\s+case\.txt$/,
      ),
    ).toBeInTheDocument();
    expect(status).toHaveAttribute('data-reached', 'true');
    expect(screen.getByText(/Goal reached/)).toBeInTheDocument();
  });
});
