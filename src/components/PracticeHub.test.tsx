import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { PracticeHub } from './PracticeHub.tsx';
import { LABS } from '../content/labs.ts';
import { TOOL_TABS } from '../navigation.ts';
import { SIMULATIONS } from '../content/simulations.ts';
import type { ProgressionStage } from '../content/progression.ts';

describe('PracticeHub', () => {
  it('only shows the selected category; selecting a different category requests a route change', () => {
    const onCategoryChange = vi.fn();
    // The stage filter is controlled by the parent (so it survives returning from a
    // lab); drive it here with local state, as the app does.
    function Harness() {
      const [stage, setStage] = useState<ProgressionStage | 'all'>('all');
      return (
        <PracticeHub
          lang="en"
          category="labs"
          onOpen={vi.fn()}
          query=""
          onQueryChange={vi.fn()}
          onCategoryChange={onCategoryChange}
          stage={stage}
          onStageChange={setStage}
        />
      );
    }
    const { container } = render(<Harness />);
    expect(
      container.querySelectorAll('.eco-practice-grid .eco-card'),
    ).toHaveLength(LABS.length);
    fireEvent.click(screen.getByRole('button', { name: /Tools/ }));
    expect(onCategoryChange).toHaveBeenCalledWith('tools');
    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'data' },
    });
    expect(
      container.querySelectorAll('.eco-practice-grid .eco-card'),
    ).toHaveLength(2);
  });

  it('keeps all catalog activities and filters by localized title or description', () => {
    const onOpen = vi.fn();
    function Harness() {
      const [query, setQuery] = useState('');
      return (
        <PracticeHub
          lang="en"
          onOpen={onOpen}
          query={query}
          onQueryChange={setQuery}
        />
      );
    }
    const { container } = render(<Harness />);
    expect(
      container.querySelectorAll('.eco-practice-grid .eco-card'),
    ).toHaveLength(LABS.length + TOOL_TABS.length + SIMULATIONS.length);
    for (const desc of container.querySelectorAll(
      '.eco-practice-grid .eco-card-desc',
    )) {
      expect(desc.textContent).not.toMatch(/^(hint\.lab\.|guide\.|sim\.)/);
    }
    const query = screen.getByLabelText('Search activities');
    fireEvent.change(query, { target: { value: 'Defense Playground' } });
    const target = screen.getByRole('button', { name: /Defense Playground/ });
    fireEvent.click(target);
    expect(onOpen).toHaveBeenCalledWith({
      section: 'labs',
      item: 'playground',
    });
    fireEvent.change(query, { target: { value: 'no-such-activity-007' } });
    expect(
      screen.getByText('Try another term or check the spelling.'),
    ).toBeInTheDocument();
    expect(
      container.querySelectorAll('.eco-practice-grid .eco-card'),
    ).toHaveLength(0);
    fireEvent.click(screen.getByRole('button', { name: 'Reset filters' }));
    expect(
      container.querySelectorAll('.eco-practice-grid .eco-card'),
    ).toHaveLength(LABS.length + TOOL_TABS.length + SIMULATIONS.length);
    fireEvent.click(screen.getByRole('button', { name: /Open:.*Transform/ }));
    expect(onOpen).toHaveBeenLastCalledWith({
      section: 'tools',
      item: 'transform',
    });
  });
});
