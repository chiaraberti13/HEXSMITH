import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { RecipeBoard } from './RecipeBoard.tsx';
import { translate } from '../i18n/index.ts';

const t = (key: string) => translate('it', key);

describe('RecipeBoard', () => {
  it('starts empty with a guiding hint', () => {
    render(<RecipeBoard lang="it" />);
    expect(screen.getByText(t('recipe.empty'))).toBeInTheDocument();
  });

  it('adds a step and runs the chain end-to-end', async () => {
    render(<RecipeBoard lang="it" />);
    fireEvent.click(screen.getByRole('button', { name: /Aggiungi passaggio/ }));
    // default input "Hexsmith" + base64-encode → SGV4c21pdGg=
    expect(await screen.findAllByText('SGV4c21pdGg=')).not.toHaveLength(0);
    expect(screen.getByText(t('recipe.finalOutput'))).toBeInTheDocument();
  });

  it('undoes an added step back to the empty state', () => {
    render(<RecipeBoard lang="it" />);
    fireEvent.click(screen.getByRole('button', { name: /Aggiungi passaggio/ }));
    expect(screen.queryByText(t('recipe.empty'))).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Annulla/ }));
    expect(screen.getByText(t('recipe.empty'))).toBeInTheDocument();
  });

  it('shows the defense panel for the last step', async () => {
    render(<RecipeBoard lang="it" />);
    fireEvent.click(screen.getByRole('button', { name: /Aggiungi passaggio/ }));
    await screen.findAllByText('SGV4c21pdGg=');
    expect(
      screen.getByRole('region', { name: translate('it', 'defense.title') }),
    ).toBeInTheDocument();
  });

  it('imports a CyberChef recipe and reports unsupported operations', async () => {
    render(<RecipeBoard lang="it" />);
    fireEvent.click(screen.getByRole('button', { name: t('recipe.import') }));
    const textarea = screen.getByPlaceholderText(t('recipe.importPlaceholder'));
    fireEvent.change(textarea, {
      target: {
        value: JSON.stringify([
          { op: 'From Base64', args: [] },
          { op: 'AES Decrypt', args: [] },
        ]),
      },
    });
    fireEvent.click(screen.getByRole('button', { name: t('recipe.load') }));
    // L'operazione non supportata è segnalata (findBy attende l'effetto async)…
    expect(await screen.findByText(/AES Decrypt/)).toBeInTheDocument();
    // …e un passo supportato è stato caricato (stato non più vuoto).
    expect(screen.queryByText(t('recipe.empty'))).not.toBeInTheDocument();
  });
});
