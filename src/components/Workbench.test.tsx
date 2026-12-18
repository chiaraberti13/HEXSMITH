import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Workbench } from './Workbench.tsx';
import { translate } from '../i18n/index.ts';

function setInput(value: string) {
  const textarea = screen.getByLabelText(
    translate('it', 'app.inputLabel'),
  ) as HTMLTextAreaElement;
  fireEvent.change(textarea, { target: { value } });
}

function selectOperation(id: string) {
  const select = screen.getByLabelText(translate('it', 'app.operationLabel'));
  fireEvent.change(select, { target: { value: id } });
}

describe('Workbench', () => {
  it('encodes the default input to Base64 end-to-end', async () => {
    render(<Workbench lang="it" />);
    expect(await screen.findByText('SGV4c21pdGg=')).toBeInTheDocument();
    expect(screen.getByText('Risultato disponibile')).toBeInTheDocument();
  });

  it('decodes a valid Base64 string back to text', async () => {
    render(<Workbench lang="it" />);
    selectOperation('base64-decode');
    setInput('Zm9v');
    expect(await screen.findByText('foo')).toBeInTheDocument();
  });

  it('shows a gentle, structured error on invalid Base64 input', async () => {
    render(<Workbench lang="it" />);
    selectOperation('base64-decode');
    setInput('@@@invalid');
    const alert = await screen.findByRole('alert');
    expect(alert.textContent ?? '').not.toMatch(/WfError|stack|undefined/i);
    expect(alert.textContent ?? '').toMatch(/Decodifica fallita/);
    expect(screen.getByText('Errore di calcolo')).toBeInTheDocument();
  });

  it('renders a report for an analyze operation (JWT inspect)', async () => {
    render(<Workbench lang="it" />);
    selectOperation('jwt-inspect');
    setInput(
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9' +
        '.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ' +
        '.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
    );
    expect(await screen.findByText('HS256')).toBeInTheDocument();
    expect(screen.getByText(/John Doe/)).toBeInTheDocument();
  });

  it('shows the defense panel next to the operation', async () => {
    render(<Workbench lang="it" />);
    // `findBy*` è asincrono: lascia defluire l'effetto di useOperation dentro
    // act(), evitando il warning "update was not wrapped in act(...)".
    expect(
      await screen.findByRole('region', {
        name: translate('it', 'defense.title'),
      }),
    ).toBeInTheDocument();
  });

  it('computes an HMAC from a secret key entered in the workbench', async () => {
    render(<Workbench lang="it" />);
    selectOperation('hmac');
    setInput('The quick brown fox jumps over the lazy dog');
    const key = screen.getByLabelText(
      translate('it', 'op.param.hmacKey'),
    ) as HTMLInputElement;
    fireEvent.change(key, { target: { value: 'key' } });
    expect(
      await screen.findByText(
        'f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8',
      ),
    ).toBeInTheDocument();
  });

  it('shows the request-interpretation diagram only for the HTTP inspector', async () => {
    render(<Workbench lang="it" />);
    // Il nome accessibile dell'SVG combina titolo e descrizione: match per sottostringa.
    const diagramName = new RegExp(translate('it', 'diagram.reqint.title'));
    expect(screen.queryByRole('img', { name: diagramName })).toBeNull();
    selectOperation('http-inspect');
    setInput('GET / HTTP/1.1\nHost: example.com');
    expect(
      await screen.findByRole('img', { name: diagramName }),
    ).toBeInTheDocument();
  });

  it('proactively suggests a decoding and applies it only on click', async () => {
    render(<Workbench lang="it" />);
    setInput('%3Cscript%3E');
    const select = screen.getByLabelText(
      translate('it', 'app.operationLabel'),
    ) as HTMLSelectElement;
    // Il suggerimento compare da solo, ma l'operazione NON è ancora cambiata.
    const suggestion = await screen.findByRole('button', {
      name: translate('it', 'op.url-decode.label'),
    });
    expect(select.value).not.toBe('url-decode');
    // Clic sul suggerimento → applica l'operazione e sposta il focus al selettore.
    fireEvent.click(suggestion);
    expect(select.value).toBe('url-decode');
    expect(select).toHaveFocus();
    expect(await screen.findByText('<script>')).toBeInTheDocument();
  });
});
