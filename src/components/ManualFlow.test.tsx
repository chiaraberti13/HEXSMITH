import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ManualFlow } from './ManualFlow.tsx';
import { STUDY_MODULES } from '../content/study.ts';

describe('ManualFlow', () => {
  for (const lang of ['it', 'en'] as const) {
    for (const module of STUDY_MODULES) {
      it(`explains each step in ${module.id}/${lang}`, async () => {
        render(<ManualFlow moduleId={module.id} lang={lang} />);
        const region = screen.getByRole('region');
        const nodes = within(region).getAllByRole('button');
        const status = within(region).getByRole('status');
        expect(nodes).toHaveLength(3);
        const first = status.textContent;
        expect(first).not.toContain('manual.flow.');
        await userEvent.click(nodes[2]!);
        expect(nodes[2]).toHaveAttribute('aria-pressed', 'true');
        expect(nodes[0]).toHaveAttribute('aria-pressed', 'false');
        expect(status.textContent).not.toBe(first);
        expect(status.textContent).not.toContain('manual.flow.');
      });
    }
  }
});
