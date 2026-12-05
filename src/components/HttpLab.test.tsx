import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { HttpLab } from './HttpLab.tsx';
import { translate } from '../i18n/index.ts';

describe('HttpLab', () => {
  it.each(['it', 'en'] as const)(
    'checks predictions, clears stale feedback and links to study in %s',
    (lang) => {
      const navigate = vi.fn();
      const t = (key: string) => translate(lang, key);
      render(<HttpLab lang={lang} onNavigate={navigate} />);
      const check = screen.getByRole('button', { name: t('lab.cookie.check') });
      expect(check).toBeDisabled();
      fireEvent.change(screen.getByRole('combobox'), {
        target: { value: 'duplicate' },
      });
      fireEvent.click(screen.getByRole('radio', { name: t('lab.yes') }));
      fireEvent.click(check);
      expect(screen.getByRole('status')).toHaveTextContent(
        t('report.http.hostDuplicate'),
      );
      fireEvent.change(screen.getByRole('combobox'), {
        target: { value: 'missing' },
      });
      expect(screen.queryByRole('status')).not.toBeInTheDocument();
      expect(check).toBeDisabled();
      fireEvent.click(screen.getByRole('button', { name: t('lab.openGuide') }));
      expect(navigate).toHaveBeenCalledWith({ section: 'guide', item: 'http' });
    },
  );
});
