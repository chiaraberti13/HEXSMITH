import { useState } from 'react';
import type { RealTool } from '../lib/sim-tools.ts';
import { translate, type Lang } from '../i18n/index.ts';
import { TerminalWindow } from './TerminalWindow.tsx';

/**
 * «Same check with the real tool» (QA-FORM-02): an isolated virtual terminal with the
 * case's real command pre-filled. The objective is reached only when the real command
 * actually ran on the case's target (event emitted by the terminal engine), never by
 * clicking a button.
 */
export function RealToolPanel({ lang, tool }: { lang: Lang; tool: RealTool }) {
  const t = (key: string) => translate(lang, key);
  const [reached, setReached] = useState(false);
  return (
    <section className="wf-panel" aria-labelledby="wf-sim-real-title">
      <h3 id="wf-sim-real-title">{t('sim.real.title')}</h3>
      <p>{t('sim.real.intro')}</p>
      <p role="status" data-reached={reached}>
        <span aria-hidden="true">{reached ? '☑' : '☐'}</span>{' '}
        {t(reached ? 'sim.real.goalDone' : 'sim.real.goal')}
      </p>
      <TerminalWindow
        lang={lang}
        workspace={tool.workspace}
        {...(tool.servers ? { servers: tool.servers } : {})}
        fileNames={tool.fileName ? [tool.fileName] : []}
        title="analyst@hexsmith: ~/sim"
        idPrefix="wf-sim-real"
        suggestions={['ls', tool.command]}
        initialValue={tool.command}
        onEvents={(events) => {
          if (events.includes(tool.objective)) setReached(true);
        }}
      />
      <p className="wf-sim__note">{t('sim.real.cannot')}</p>
    </section>
  );
}
