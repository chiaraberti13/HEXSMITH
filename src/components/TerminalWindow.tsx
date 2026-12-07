import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  COMMANDS,
  runCommand,
  type Servers,
  type Workspace,
} from '../lib/vterm.ts';
import { translate, type Lang } from '../i18n/index.ts';

interface Entry {
  command: string;
  lines: string[];
  help?: boolean;
}

const MAX_ENTRIES = 100;

interface TerminalWindowProps {
  lang: Lang;
  /** Files visible to the commands; omitted = the shared case-001 world. */
  workspace?: Workspace;
  /** Synthetic HTTP servers answering `curl` (closed world, no network). */
  servers?: Servers;
  /** Completion pool for file operands. */
  fileNames: readonly string[];
  /** Window title shown in the bar (prompt context). */
  title: string;
  /** Unique DOM id prefix when several terminals live on one page. */
  idPrefix: string;
  suggestions: readonly string[];
  /** Pre-filled (not executed) command line. */
  initialValue?: string;
  /** Called with the events of every executed command (mission tracking). */
  onEvents?: (events: readonly string[]) => void;
}

export function TerminalWindow({
  lang,
  workspace,
  servers,
  fileNames,
  title,
  idPrefix,
  suggestions,
  initialValue = '',
  onEvents,
}: TerminalWindowProps) {
  const t = (key: string) => translate(lang, key);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [value, setValue] = useState(initialValue);
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  async function submit(command: string) {
    if (busy) return;
    setBusy(true);
    try {
      const result = await runCommand(command, workspace, servers);
      if (result.clear) setEntries([]);
      else
        setEntries((list) =>
          [
            ...list,
            {
              command,
              lines: result.lines,
              ...(result.help ? { help: true } : {}),
            },
          ].slice(-MAX_ENTRIES),
        );
      if (result.events.length > 0) onEvents?.(result.events);
      if (command.trim()) setHistory((h) => [...h, command]);
      setCursor(null);
      setValue('');
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  function complete() {
    const parts = value.split(/\s+/);
    const last = parts[parts.length - 1] ?? '';
    const pool = parts.length <= 1 ? [...COMMANDS] : [...fileNames];
    const hits = pool.filter((c) => c.startsWith(last));
    if (hits.length === 1) {
      parts[parts.length - 1] = hits[0]!;
      setValue(parts.join(' ') + (parts.length <= 1 ? ' ' : ''));
    }
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Tab') {
      e.preventDefault();
      complete();
    } else if (e.key === 'ArrowUp' && history.length > 0) {
      e.preventDefault();
      const next =
        cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next] ?? '');
    } else if (e.key === 'ArrowDown' && cursor !== null) {
      e.preventDefault();
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setValue('');
      } else {
        setCursor(next);
        setValue(history[next] ?? '');
      }
    }
  }

  return (
    <>
      <div className="wf-term" role="group" aria-label={t('lab.term.title')}>
        <div className="wf-term__bar">
          <span className="wf-term__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="wf-term__title">{title}</span>
          <span className="wf-term__tag">{t('lab.term.sim')}</span>
        </div>
        <div className="wf-term__body">
          <div
            ref={logRef}
            className="wf-vterm__log"
            role="log"
            aria-label={t('lab.term.log')}
            tabIndex={0}
          >
            {entries.length === 0 && (
              <p className="wf-vterm__hint">{t('lab.term.welcome')}</p>
            )}
            {entries.map((e, i) => (
              <div key={i}>
                <pre className="wf-vterm__line">
                  <span className="wf-term__prompt" aria-hidden="true">
                    ${' '}
                  </span>
                  {e.command}
                </pre>
                {e.help ? (
                  <pre className="wf-vterm__line">
                    {COMMANDS.map(
                      (c) => `${c.padEnd(10)} ${t(`lab.term.help.${c}`)}`,
                    ).join('\n')}
                  </pre>
                ) : (
                  e.lines.length > 0 && (
                    <pre className="wf-vterm__line wf-vterm__out">
                      {e.lines.join('\n')}
                    </pre>
                  )
                )}
              </div>
            ))}
          </div>
          <form
            className="wf-vterm__form"
            onSubmit={(e) => {
              e.preventDefault();
              void submit(value);
            }}
          >
            <label htmlFor={`${idPrefix}-input`} className="wf-vterm__sr">
              {t('lab.term.input')}
            </label>
            <span className="wf-term__prompt" aria-hidden="true">
              ${' '}
            </span>
            <input
              id={`${idPrefix}-input`}
              ref={inputRef}
              className="wf-vterm__input"
              value={value}
              maxLength={200}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              disabled={busy}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
            />
            <button type="submit" className="ds-btn" disabled={busy}>
              {t('lab.term.run')}
            </button>
          </form>
        </div>
      </div>
      <p>{t('lab.term.inert')}</p>
      <h4>{t('lab.term.try')}</h4>
      <div className="wf-lab__actions">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            className="ds-btn"
            onClick={() => {
              setValue(s);
              inputRef.current?.focus();
            }}
          >
            <code>{s}</code>
          </button>
        ))}
      </div>
    </>
  );
}
