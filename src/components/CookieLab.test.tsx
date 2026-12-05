import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { CookieLab } from './CookieLab.tsx';
import { translate } from '../i18n/index.ts';

const t = (key: string, params?: Record<string, string | number>) =>
  translate('it', key, params);

function setup() {
  const onNavigate = vi.fn();
  render(<CookieLab lang="it" onNavigate={onNavigate} />);
  return { onNavigate };
}

function answerAll(value: boolean) {
  for (const group of screen.getAllByRole('group')) {
    const label = value ? t('lab.yes') : t('lab.no');
    const radio = within(group).queryByRole('radio', { name: label });
    if (radio) fireEvent.click(radio);
  }
}

describe('CookieLab', () => {
  it('builds the header from the chosen attributes with the real parser', () => {
    setup();
    expect(
      screen.getByText(/Set-Cookie: sid=demo-session-0001; Path=\//),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', { name: t('lab.cookie.preset.hardened') }),
    );
    expect(
      screen.getByText(
        /__Host-sid=demo-session-0001; Path=\/; Secure; HttpOnly; SameSite=Strict/,
      ),
    ).toBeInTheDocument();
  });

  it('keeps the check button disabled until every prediction is made', () => {
    setup();
    const check = screen.getByRole('button', { name: t('lab.cookie.check') });
    expect(check).toBeDisabled();
    answerAll(false);
    expect(check).toBeEnabled();
  });

  it('scores the prediction against the engine and explains each outcome', () => {
    setup();
    fireEvent.click(
      screen.getByRole('button', { name: t('lab.cookie.preset.hardened') }),
    );
    answerAll(false); // the hardened cookie is withheld in every situation
    fireEvent.click(
      screen.getByRole('button', { name: t('lab.cookie.check') }),
    );
    expect(
      screen.getByText(t('lab.cookie.score', { ok: 5, n: 5 })),
    ).toBeInTheDocument();
    expect(
      screen.getByText(t('lab.cookie.reason.httpOnlySet')),
    ).toBeInTheDocument();
  });

  it('reports a wrong prediction and clears the result when the configuration changes', () => {
    setup();
    answerAll(false); // wrong for the weak preset: link, script read and plain HTTP are "yes"
    fireEvent.click(
      screen.getByRole('button', { name: t('lab.cookie.check') }),
    );
    expect(
      screen.getByText(t('lab.cookie.score', { ok: 2, n: 5 })),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('checkbox', { name: t('lab.cookie.secure') }),
    );
    expect(
      screen.queryByText(t('lab.cookie.score', { ok: 2, n: 5 })),
    ).toBeNull();
  });

  it('explains why the browser rejects an invalid combination', () => {
    setup();
    fireEvent.click(
      screen.getByRole('checkbox', { name: t('lab.cookie.hostPrefix') }),
    );
    expect(screen.getByRole('status')).toHaveTextContent(
      t('lab.cookie.rejected.hostPrefixRules'),
    );
  });

  it('resets configuration and predictions', () => {
    setup();
    fireEvent.click(
      screen.getByRole('button', { name: t('lab.cookie.preset.hardened') }),
    );
    answerAll(true);
    fireEvent.click(
      screen.getByRole('button', { name: t('lab.cookie.reset') }),
    );
    expect(
      screen.getByText(/Set-Cookie: sid=demo-session-0001; Path=\//),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: t('lab.cookie.check') }),
    ).toBeDisabled();
  });

  it('links back to the guide, the simulation and the assessment', () => {
    const { onNavigate } = setup();
    fireEvent.click(screen.getByRole('button', { name: t('lab.openGuide') }));
    fireEvent.click(screen.getByRole('button', { name: t('lab.openSim') }));
    fireEvent.click(screen.getByRole('button', { name: t('lab.openAssess') }));
    expect(onNavigate.mock.calls.map(([r]) => r)).toEqual([
      { section: 'guide', item: 'cookie' },
      { section: 'simulations', item: 'cookie' },
      { section: 'assessment', item: 'cookie' },
    ]);
  });
});
