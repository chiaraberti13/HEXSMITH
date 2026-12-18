import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FlowPlayback } from './FlowPlayback.tsx';
import { DEFAULT_FLOW_CONFIG, evaluateFlow } from '../lib/http-flow.ts';

describe('HTTP flow playback', () => {
  afterEach(() => vi.useRealTimers());

  it('steps through actual events and skips a server not reached by the request', () => {
    const outcome = evaluateFlow(
      { ...DEFAULT_FLOW_CONFIG, waf: 'block' },
      'search',
    );
    const { container } = render(<FlowPlayback lang="en" outcome={outcome} />);
    expect(container.querySelector('[data-state="skipped"]')).toHaveTextContent(
      'not reached',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Step' }));
    expect(container.querySelector('[aria-current="step"]')).toHaveTextContent(
      'Virtual browser',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Step' }));
    expect(container.querySelector('[aria-current="step"]')).toHaveTextContent(
      'WAF',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Step' }));
    expect(container.querySelector('[aria-current="step"]')).toHaveTextContent(
      'HTTP 403',
    );
    expect(screen.getByRole('status')).toHaveTextContent('Sequence complete');
    expect(screen.getByRole('button', { name: 'Step' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(container.querySelector('[aria-current="step"]')).toBeNull();
  });

  it('pauses and resumes timed playback without changing the engine result', () => {
    vi.useFakeTimers();
    const outcome = evaluateFlow(DEFAULT_FLOW_CONFIG, 'account');
    const { container } = render(<FlowPlayback lang="en" outcome={outcome} />);
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    act(() => vi.advanceTimersByTime(850));
    expect(container.querySelector('[aria-current="step"]')).toHaveTextContent(
      'WAF',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
    act(() => vi.advanceTimersByTime(2500));
    expect(container.querySelector('[aria-current="step"]')).toHaveTextContent(
      'WAF',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Play' }));
    act(() => vi.advanceTimersByTime(850));
    expect(container.querySelector('[aria-current="step"]')).toHaveTextContent(
      'Server',
    );
    act(() => vi.advanceTimersByTime(850));
    expect(container.querySelector('[aria-current="step"]')).toHaveTextContent(
      'HTTP 200',
    );
    expect(screen.getByRole('status')).toHaveTextContent('Sequence complete');
  });
});
