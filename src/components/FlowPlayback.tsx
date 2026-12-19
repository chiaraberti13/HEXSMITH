import { useEffect, useState } from 'react';
import { Globe, Server, ShieldCheck, ArrowDownToLine } from 'lucide-react';
import type { FlowOutcome } from '../lib/http-flow.ts';
import { translate, type Lang } from '../i18n/index.ts';

/** Playback is a presentation of already-computed synthetic events, not a network request. */
export function FlowPlayback({
  lang,
  outcome,
}: {
  lang: Lang;
  outcome: FlowOutcome;
}) {
  const t = (key: string) => translate(lang, key);
  const [cursor, setCursor] = useState(-1);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const last = outcome.logs.length - 1;

  useEffect(() => {
    if (!running || cursor >= last) return;
    const timer = window.setTimeout(() => {
      const next = cursor + 1;
      setCursor(next);
      if (next === last) setRunning(false);
    }, 850 / speed);
    return () => window.clearTimeout(timer);
  }, [running, cursor, last, speed]);

  const nodes = [
    {
      id: 'browser',
      icon: Globe,
      event: 'request',
      detail: t('lab.flow.log.request'),
    },
    {
      id: 'waf',
      icon: ShieldCheck,
      event: outcome.logs.find((log) => log.actor === 'waf')?.code,
      detail: t(
        `lab.flow.log.${outcome.logs.find((log) => log.actor === 'waf')?.code ?? 'waf.pass'}`,
      ),
    },
    {
      id: 'server',
      icon: Server,
      event: 'served',
      detail: t(
        `lab.flow.node.${outcome.serverProcessed ? 'served' : 'skipped'}`,
      ),
    },
    {
      id: 'response',
      icon: ArrowDownToLine,
      event: 'response',
      detail: `HTTP ${outcome.response.status}`,
    },
  ] as const;

  function start() {
    if (cursor >= last || cursor < 0) setCursor(0);
    setRunning(last > 0);
  }

  return (
    <section className="wf-flow-player" aria-label={t('lab.flow.diagram')}>
      <div className="wf-flow-player__head">
        <h3>{t('lab.flow.diagram')}</h3>
        <span className="wf-chip">{t('lab.flow.sim')}</span>
      </div>
      <p className="wf-op__description">{t('lab.flow.play.hint')}</p>
      <ol className="wf-flow wf-flow--playback">
        {nodes.map(({ id, icon: NodeIcon, event, detail }) => {
          const index = outcome.logs.findIndex((log) => log.code === event);
          const isSkipped = index < 0;
          const state = isSkipped
            ? 'skipped'
            : index === cursor
              ? 'current'
              : index < cursor
                ? 'visited'
                : 'ready';
          return (
            <li
              key={id}
              data-state={state}
              aria-current={state === 'current' ? 'step' : undefined}
            >
              {isSkipped ? (
                <div className="wf-flow-node">
                  <NodeIcon aria-hidden="true" size={22} />
                  <strong>{t(`lab.flow.node.${id}`)}</strong>
                  <span>{detail}</span>
                </div>
              ) : (
                <button
                  type="button"
                  className="wf-flow-node"
                  onClick={() => {
                    setRunning(false);
                    setCursor(index);
                  }}
                >
                  <NodeIcon aria-hidden="true" size={22} />
                  <strong>{t(`lab.flow.node.${id}`)}</strong>
                  <span>{detail}</span>
                </button>
              )}
            </li>
          );
        })}
      </ol>
      <div className="wf-flow-player__controls">
        <button
          type="button"
          className="ds-btn ds-btn-primary"
          onClick={running ? () => setRunning(false) : start}
        >
          {t(running ? 'lab.flow.play.pause' : 'lab.flow.play.start')}
        </button>
        <button
          type="button"
          className="ds-btn"
          disabled={cursor >= last}
          onClick={() => {
            setRunning(false);
            setCursor((n) => Math.min(n + 1, last));
          }}
        >
          {t('lab.flow.play.step')}
        </button>
        <button
          type="button"
          className="ds-btn ds-btn-ghost"
          onClick={() => {
            setRunning(false);
            setCursor(-1);
          }}
        >
          {t('lab.flow.play.reset')}
        </button>
        <label className="wf-flow-player__speed">
          <span>{t('lab.flow.play.speed')}</span>
          <select
            className="wf-select"
            value={speed}
            onChange={(event) => setSpeed(Number(event.target.value))}
          >
            <option value={0.5}>0.5×</option>
            <option value={1}>1×</option>
            <option value={2}>2×</option>
          </select>
        </label>
      </div>
      <p className="wf-flow-player__status" role="status">
        {cursor < 0
          ? t('lab.flow.play.ready')
          : `${cursor + 1}/${outcome.logs.length} · ${t(`lab.flow.log.${outcome.logs[cursor]?.code}`)} · ${t(running ? 'lab.flow.play.running' : cursor === last ? 'lab.flow.play.complete' : 'lab.flow.play.paused')}`}
      </p>
    </section>
  );
}
