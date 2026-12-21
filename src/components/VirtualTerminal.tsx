import { useState } from 'react';
import { FILE_NAMES } from '../lib/vterm.ts';
import { translate, type Lang } from '../i18n/index.ts';
import { TerminalWindow } from './TerminalWindow.tsx';

/** Mission objectives: each completes when the real tool ran on the real target. */
const MISSIONS = [
  'file:invoice.pdf',
  'sha256sum:invoice.pdf',
  'strings:invoice.pdf',
  'dig:consegna-demo.example',
  'openssl:consegna-demo.example',
] as const;

const SUGGESTIONS = [
  'ls',
  'cat note.txt',
  'file invoice.pdf',
  'xxd -l 32 invoice.pdf',
  'sha256sum invoice.pdf',
  'strings invoice.pdf',
  'dig consegna-demo.example',
  'openssl s_client -connect consegna-demo.example:443',
  'curl -I https://portal.example/account',
  'jwt decode token.jwt',
] as const;

export function VirtualTerminal({ lang }: { lang: Lang }) {
  const t = (key: string) => translate(lang, key);
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());
  const completed = MISSIONS.filter((m) => done.has(m)).length;

  return (
    <div className="wf-lab wf-vterm-workspace">
      <p className="wf-xss__intro">{t('lab.term.intro')}</p>

      <section className="wf-panel">
        <h3>{t('lab.term.missions')}</h3>
        <p>{t('lab.term.scenario')}</p>
        <ul className="wf-vterm__missions">
          {MISSIONS.map((m) => (
            <li key={m}>
              <span aria-hidden="true">{done.has(m) ? '☑' : '☐'}</span>{' '}
              <span className="wf-vterm__sr">
                {t(done.has(m) ? 'lab.term.done' : 'lab.term.todo')}:
              </span>{' '}
              {t(`lab.term.mission.${m}`)}
            </li>
          ))}
        </ul>
        <p role="status">
          {completed}/{MISSIONS.length}
        </p>
      </section>

      <section className="wf-panel">
        <TerminalWindow
          lang={lang}
          fileNames={FILE_NAMES}
          title="analyst@hexsmith: ~/case-001"
          idPrefix="vterm"
          suggestions={SUGGESTIONS}
          onEvents={(events) =>
            setDone((prev) => new Set([...prev, ...events]))
          }
        />
      </section>

      {completed === MISSIONS.length && (
        <section className="wf-panel" role="status">
          <h3>{t('lab.term.debrief')}</h3>
          <p>
            <strong>{t('lab.term.facts')}</strong>
          </p>
          <ul>
            {['f1', 'f2', 'f3', 'f4'].map((k) => (
              <li key={k}>{t(`lab.term.debrief.${k}`)}</li>
            ))}
          </ul>
          <p>
            <strong>{t('lab.term.cannot')}</strong>
          </p>
          <ul>
            {['c1', 'c2', 'c3'].map((k) => (
              <li key={k}>{t(`lab.term.debrief.${k}`)}</li>
            ))}
          </ul>
          <p>{t('lab.term.next')}</p>
        </section>
      )}
    </div>
  );
}
