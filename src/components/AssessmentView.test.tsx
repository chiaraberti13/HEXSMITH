import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { AssessmentView } from './AssessmentView.tsx';
import { ASSESSMENT_BY_MODULE } from '../content/assessment.ts';
import { translate } from '../i18n/index.ts';
import { useAppStore } from '../store.ts';

const t = (key: string, params?: Record<string, string | number>) =>
  translate('it', key, params);

const first = ASSESSMENT_BY_MODULE.get('cookie')![0]!;

function section() {
  return screen.getByRole('group', { name: t(`assess.${first.id}.q`) });
}

describe('AssessmentView', () => {
  beforeEach(() => {
    useAppStore.getState().resetAssessment();
  });

  it('lists only the exercises of the selected module', () => {
    render(<AssessmentView lang="it" moduleId="cookie" onNavigate={vi.fn()} />);
    expect(screen.getAllByRole('group', { name: /./ }).length).toBeGreaterThan(
      0,
    );
    expect(screen.queryByText(t('assess.jwt-alg-none.q'))).toBeNull();
    expect(screen.getByText(t(`assess.${first.id}.q`))).toBeInTheDocument();
  });

  it('keeps Answer disabled until an option is chosen', () => {
    render(<AssessmentView lang="it" moduleId="cookie" onNavigate={vi.fn()} />);
    const answer = within(section().closest('section')!).getByRole('button', {
      name: t('assess.answer'),
    });
    expect(answer).toBeDisabled();
  });

  it('reveals an explanation for every option, records the result and offers review', () => {
    render(<AssessmentView lang="it" moduleId="cookie" onNavigate={vi.fn()} />);
    const wrongIndex = (first.correct + 1) % 3;
    fireEvent.click(
      screen.getByRole('radio', {
        name: t(`assess.${first.id}.o${wrongIndex}`),
      }),
    );
    fireEvent.click(
      within(section().closest('section')!).getByRole('button', {
        name: t('assess.answer'),
      }),
    );
    for (let n = 0; n < 3; n += 1) {
      expect(
        screen.getByText(t(`assess.${first.id}.w${n}`)),
      ).toBeInTheDocument();
    }
    expect(useAppStore.getState().assessment[first.id]?.correct).toBe(false);
    // the mistake shows up in the review list, with a link back to the guide
    const review = screen
      .getByRole('heading', { name: t('assess.review') })
      .closest('section')!;
    expect(
      within(review).getByText(t(`assess.${first.id}.q`)),
    ).toBeInTheDocument();
  });

  it('stores only id, outcome and day (no answers, no free text)', () => {
    render(<AssessmentView lang="it" moduleId="cookie" onNavigate={vi.fn()} />);
    fireEvent.click(
      screen.getByRole('radio', {
        name: t(`assess.${first.id}.o${first.correct}`),
      }),
    );
    fireEvent.click(
      within(section().closest('section')!).getByRole('button', {
        name: t('assess.answer'),
      }),
    );
    const record = useAppStore.getState().assessment[first.id]!;
    expect(Object.keys(record).sort()).toEqual(['at', 'correct']);
    expect(record.correct).toBe(true);
    expect(record.at).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('navigates when another module is chosen', () => {
    const onNavigate = vi.fn();
    render(<AssessmentView lang="it" onNavigate={onNavigate} />);
    fireEvent.change(screen.getByLabelText(t('assess.module')), {
      target: { value: 'csp' },
    });
    expect(onNavigate).toHaveBeenCalledWith({
      section: 'assessment',
      item: 'csp',
    });
  });
});
