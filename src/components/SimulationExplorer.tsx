import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  SIMULATION_BY_ID,
  SIMULATIONS,
  SIM_DIFFICULTIES,
  SIM_VERDICTS,
  type SimulationCase,
  type SimDifficulty,
  type SimVerdict,
} from '../content/simulations.ts';
import { OPERATION_BY_ID } from '../content/operations.ts';
import { defaultParams, type OperationMeta } from '../content/types.ts';
import { formatResult } from '../content/result.ts';
import { translateError } from '../content/format.ts';
import { translate, type Lang } from '../i18n/index.ts';
import { useOperation } from './useOperation.ts';
import { ReportView } from './ReportView.tsx';
import { Modal } from './Modal.tsx';
import { RealToolPanel } from './RealToolPanel.tsx';
import { realToolFor } from '../lib/sim-tools.ts';

const VERDICT_SEVERITY: Record<SimVerdict, 'ok' | 'danger' | 'warn'> = {
  correct: 'ok',
  dangerous: 'danger',
  ambiguous: 'warn',
};

interface SimulationExplorerProps {
  lang: Lang;
  scenarioId: string;
  onScenarioChange: (id: string) => void;
  /** Vai al modulo di Guida collegato (pratica → teoria). */
  onOpenStudy: (simulationId: string) => void;
}

/** `urlSafe` → `url-safe`, per comporre i flag della riga di comando simulata. */
function kebab(name: string): string {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

/** Parametri iniziali del caso: default dell'operazione + override espliciti. */
function caseParams(simCase: SimulationCase): Record<string, unknown> {
  const meta = OPERATION_BY_ID.get(simCase.opId);
  const base = meta ? defaultParams(meta) : {};
  return simCase.params ? { ...base, ...simCase.params } : base;
}

/**
 * Riga di comando simulata INERTE: una rappresentazione leggibile dell'invocazione
 * (`hexsmith <op> [flag] <<< 'input'`), mai eseguita sul sistema. L'input è troncato
 * per leggibilità.
 */
function buildCommand(
  meta: OperationMeta | undefined,
  params: Record<string, unknown>,
  input: string,
): string {
  if (!meta) return '';
  const parts = ['hexsmith', meta.id];
  for (const p of meta.booleanParams) {
    if (params[p.name]) parts.push(`--${kebab(p.name)}`);
  }
  for (const p of meta.selectParams ?? []) {
    const value = params[p.name];
    if (value != null && value !== '')
      parts.push(`--${kebab(p.name)} ${String(value)}`);
  }
  const firstLine = input.split('\n')[0] ?? '';
  const shown =
    firstLine.length > 54 ? `${firstLine.slice(0, 54)}…` : firstLine;
  return `${parts.join(' ')} <<< '${shown}'`;
}

/**
 * Mockup interattivo degli strumenti reali di Hexsmith.
 *
 * L'utente sceglie un caso preimpostato (dati SOLO sintetici), oppure modifica
 * l'input e i parametri, compone la riga di comando simulata e lancia
 * un'esecuzione simulata: l'operazione reale del catalogo gira sul dato locale e
 * produce un output strutturato. Niente rete, niente file, nessun link apribile,
 * nessun comando eseguito sul sistema. La spiegazione guidata (cosa si osserva /
 * significa / NON si può concludere / azione) è legata al caso preimpostato.
 */
export function SimulationExplorer({
  lang,
  scenarioId,
  onScenarioChange,
  onOpenStudy,
}: SimulationExplorerProps) {
  const t = (key: string) => translate(lang, key);
  const [difficulty, setDifficulty] = useState<SimDifficulty | 'all'>('all');
  const [verdict, setVerdict] = useState<SimVerdict | 'all'>('all');
  const [explainOpen, setExplainOpen] = useState(false);
  const [mission, setMission] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [prediction, setPrediction] = useState<SimVerdict | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const scenario = SIMULATION_BY_ID.get(scenarioId);
  const initialCase = scenario?.cases[0];

  // Caso attivo + stato modificabile (draft) e snapshot eseguito (run).
  const [activeCaseId, setActiveCaseId] = useState(initialCase?.id ?? '');
  const [draftInput, setDraftInput] = useState(initialCase?.input ?? '');
  const [draftParams, setDraftParams] = useState<Record<string, unknown>>(() =>
    initialCase ? caseParams(initialCase) : {},
  );
  const [runInput, setRunInput] = useState(initialCase?.input ?? '');
  const [runParams, setRunParams] = useState<Record<string, unknown>>(() =>
    initialCase ? caseParams(initialCase) : {},
  );
  // Holds whether the draft has unsaved edits, so an effect can read it without
  // re-running on every keystroke (that would swap the case away after a run).
  const dirtyRef = useRef(false);

  // Carica un caso: aggiorna sia il draft modificabile sia lo snapshot eseguito.
  const applyCase = useCallback((simCase: SimulationCase) => {
    const params = caseParams(simCase);
    setActiveCaseId(simCase.id);
    setDraftInput(simCase.input);
    setDraftParams(params);
    setRunInput(simCase.input);
    setRunParams(params);
    setHasRun(false);
    setPrediction(null);
    setSubmitted(false);
  }, []);

  // Cambiando scenario, carica il primo caso del nuovo scenario.
  useEffect(() => {
    const first = SIMULATION_BY_ID.get(scenarioId)?.cases[0];
    if (first) applyCase(first);
  }, [scenarioId, applyCase]);

  const activeCase =
    scenario?.cases.find((c) => c.id === activeCaseId) ?? scenario?.cases[0];
  const meta = activeCase ? OPERATION_BY_ID.get(activeCase.opId) : undefined;

  const filtered = useMemo(
    () =>
      (scenario?.cases ?? []).filter(
        (c) =>
          (difficulty === 'all' || c.difficulty === difficulty) &&
          (verdict === 'all' || c.verdict === verdict),
      ),
    [scenario, difficulty, verdict],
  );

  // Se i filtri nascondono il caso attivo, carica il primo caso visibile — ma solo
  // se non ci sono modifiche non salvate: in tal caso il filtro nasconde la voce dal
  // selettore e il banco resta operativo sul draft corrente, senza perderlo.
  useEffect(() => {
    if (dirtyRef.current) return;
    if (filtered.length > 0 && !filtered.some((c) => c.id === activeCaseId)) {
      const first = filtered[0];
      if (first) applyCase(first);
    }
  }, [filtered, activeCaseId, applyCase]);

  const { result, error, pending } = useOperation(
    mission && !hasRun ? undefined : meta,
    runInput,
    runParams,
  );
  const report = result?.kind === 'report' ? result.report : null;
  const display =
    result && result.kind !== 'report' ? formatResult(result) : null;

  const command = buildCommand(meta, draftParams, draftInput);
  const realTool = meta ? realToolFor(meta.id, runInput) : null;
  const dirty =
    draftInput !== runInput ||
    JSON.stringify(draftParams) !== JSON.stringify(runParams);
  // Keep the ref in step so the filter effect can protect unsaved edits.
  dirtyRef.current = dirty;
  // La spiegazione guidata vale solo se l'output eseguito è quello del preset.
  const executedPreset =
    !!activeCase &&
    runInput === activeCase.input &&
    JSON.stringify(runParams) === JSON.stringify(caseParams(activeCase));

  function runSimulated() {
    setRunInput(draftInput);
    setRunParams({ ...draftParams });
    setHasRun(true);
    setPrediction(null);
    setSubmitted(false);
  }

  function changeMode(next: boolean) {
    setMission(next);
    setVerdict('all');
    setHasRun(false);
    setPrediction(null);
    setSubmitted(false);
    setExplainOpen(false);
  }
  const visibleResult = !mission || hasRun;
  const canDecide =
    mission && hasRun && !pending && !dirty && !!(result || error);

  function setBool(name: string, value: boolean) {
    setDraftParams((prev) => ({ ...prev, [name]: value }));
  }

  function setChoice(name: string, value: string) {
    setDraftParams((prev) => ({ ...prev, [name]: value }));
  }

  const hasParams =
    !!meta &&
    (meta.booleanParams.length > 0 || (meta.selectParams?.length ?? 0) > 0);

  return (
    <div className="wf-sim">
      <section className="wf-panel wf-sim__controls">
        <label className="wf-panel__label" htmlFor="wf-sim-scenario">
          {t('sim.scenario')}
        </label>
        <select
          id="wf-sim-scenario"
          className="wf-select"
          value={scenarioId}
          onChange={(event) => onScenarioChange(event.target.value)}
        >
          {SIMULATIONS.map((entry) => (
            <option key={entry.id} value={entry.id}>
              {translate(lang, `${entry.i18nBase}.label`)}
            </option>
          ))}
        </select>
        {scenario && (
          <p className="wf-op__description">
            {translate(lang, `${scenario.i18nBase}.intro`)}
          </p>
        )}
        {scenario && (
          <button
            type="button"
            className="ds-btn ds-btn--sm wf-sim__study-link"
            onClick={() => onOpenStudy(scenario.id)}
          >
            {t('sim.openStudy')}
          </button>
        )}

        <div className="ds-seg" role="group" aria-label={t('sim.mode.title')}>
          <button
            type="button"
            aria-pressed={!mission}
            onClick={() => changeMode(false)}
          >
            {t('sim.mode.demo')}
          </button>
          <button
            type="button"
            aria-pressed={mission}
            onClick={() => changeMode(true)}
          >
            {t('sim.mode.mission')}
          </button>
        </div>
        {mission && (
          <p className="wf-op__description">{t('sim.mission.intro')}</p>
        )}

        <div
          className="wf-segmented"
          role="group"
          aria-label={t('sim.filter.difficulty')}
        >
          {(['all', ...SIM_DIFFICULTIES] as const).map((value) => (
            <button
              key={value}
              type="button"
              className="ds-btn ds-btn--sm"
              aria-pressed={difficulty === value}
              onClick={() => setDifficulty(value)}
            >
              {value === 'all'
                ? t('sim.filter.all')
                : t(`sim.difficulty.${value}`)}
            </button>
          ))}
        </div>
        {!mission && (
          <div
            className="wf-segmented"
            role="group"
            aria-label={t('sim.filter.verdict')}
          >
            {(['all', ...SIM_VERDICTS] as const).map((value) => (
              <button
                key={value}
                type="button"
                className="ds-btn ds-btn--sm"
                aria-pressed={verdict === value}
                onClick={() => setVerdict(value)}
              >
                {value === 'all'
                  ? t('sim.filter.all')
                  : t(`sim.verdict.${value}`)}
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="wf-panel wf-sim__bench" aria-label={t('sim.bench')}>
        <div className="wf-sim__presets">
          <span className="wf-panel__label">{t('sim.presets')}</span>
          {filtered.length === 0 ? (
            <p className="wf-output__hint">{t('sim.empty')}</p>
          ) : (
            <div className="wf-sim__preset-list">
              {filtered.map((simCase, caseIndex) => (
                <button
                  key={simCase.id}
                  type="button"
                  className="ds-btn ds-btn--sm"
                  aria-pressed={activeCaseId === simCase.id}
                  onClick={() => applyCase(simCase)}
                >
                  <span>
                    {mission
                      ? `${t('sim.mission.case')} ${caseIndex + 1}`
                      : t(`${simCase.i18nBase}.title`)}
                  </span>
                  {!mission && (
                    <span
                      className={`wf-verdict wf-verdict--${VERDICT_SEVERITY[simCase.verdict]}`}
                    >
                      {t(`sim.verdict.${simCase.verdict}`)}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="wf-sim__grid">
          <div className="wf-sim__editor-col">
            <label className="wf-panel__label" htmlFor="wf-sim-input">
              {t('sim.input')}
            </label>
            <textarea
              id="wf-sim-input"
              className="wf-sim__editor"
              rows={4}
              spellCheck={false}
              value={draftInput}
              onChange={(event) => setDraftInput(event.target.value)}
            />

            <span className="wf-panel__label">{t('sim.params')}</span>
            {hasParams ? (
              <div className="wf-sim__params">
                {meta?.booleanParams.map((p) => (
                  <label key={p.name} className="wf-sim__param">
                    <input
                      type="checkbox"
                      checked={Boolean(draftParams[p.name])}
                      onChange={(event) =>
                        setBool(p.name, event.target.checked)
                      }
                    />
                    <span>{t(p.labelKey)}</span>
                  </label>
                ))}
                {meta?.selectParams?.map((p) => (
                  <label key={p.name} className="wf-sim__param">
                    <span>{t(p.labelKey)}</span>
                    <select
                      className="wf-select"
                      value={String(draftParams[p.name] ?? p.default)}
                      onChange={(event) =>
                        setChoice(p.name, event.target.value)
                      }
                    >
                      {p.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            ) : (
              <p className="wf-output__hint">{t('sim.noParams')}</p>
            )}
          </div>

          <div className="wf-sim__run-col">
            {/* Terminal window: the inert command and the real output read as one simulated shell. */}
            <div
              className="wf-term"
              role="group"
              aria-label={t('sim.termTitle')}
            >
              <div className="wf-term__bar">
                <span className="wf-term__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="wf-term__title">{t('sim.termTitle')}</span>
                <span className="wf-term__tag">{t('sim.simTag')}</span>
              </div>
              <div className="wf-term__body">
                <span className="wf-term__label">{t('sim.command')}</span>
                <pre
                  tabIndex={0}
                  className="wf-sim__command"
                  aria-label={t('sim.command')}
                >
                  <span className="wf-term__prompt" aria-hidden="true">
                    ${' '}
                  </span>
                  {command}
                </pre>

                <div className="wf-sim__runbar">
                  <button
                    type="button"
                    className="ds-btn ds-btn-primary"
                    onClick={runSimulated}
                  >
                    {t('sim.run')}
                  </button>
                  {activeCase && (
                    <button
                      type="button"
                      className="ds-btn ds-btn--sm"
                      onClick={() => applyCase(activeCase)}
                    >
                      {t('sim.reset')}
                    </button>
                  )}
                </div>
                {dirty && (
                  <p className="wf-sim__dirty" role="status">
                    {t('sim.dirty')}
                  </p>
                )}

                <span className="wf-term__label">{t('sim.output')}</span>
                <div
                  className="wf-output wf-term__out"
                  aria-live="polite"
                  aria-busy={pending}
                >
                  {!visibleResult ? (
                    <p className="wf-output__hint">{t('sim.mission.await')}</p>
                  ) : error ? (
                    <span className="wf-output__error" role="alert">
                      {translateError(lang, error)}
                    </span>
                  ) : report ? (
                    <ReportView report={report} lang={lang} />
                  ) : display ? (
                    <pre tabIndex={0} className="wf-output__value">
                      {display.text}
                    </pre>
                  ) : null}
                </div>
              </div>
            </div>
            <p className="wf-sim__note">{t('sim.commandHint')}</p>

            {!mission && activeCase && (
              <button
                type="button"
                className="ds-btn"
                onClick={() => setExplainOpen(true)}
              >
                {t('sim.explain')}
              </button>
            )}
          </div>
        </div>
      </section>

      {visibleResult && realTool && meta && (
        <RealToolPanel
          key={`${meta.id}:${runInput}`}
          lang={lang}
          tool={realTool}
        />
      )}

      {mission && canDecide && activeCase && (
        <section
          className="wf-panel wf-mission"
          aria-labelledby="wf-mission-title"
        >
          <h3 id="wf-mission-title">{t('sim.mission.decide')}</h3>
          {!executedPreset ? (
            <p>{t('sim.mission.edited')}</p>
          ) : (
            <>
              <div
                className="wf-segmented"
                role="group"
                aria-label={t('sim.mission.decide')}
              >
                {SIM_VERDICTS.map((value) => (
                  <button
                    type="button"
                    key={value}
                    className="ds-btn"
                    aria-pressed={prediction === value}
                    disabled={submitted}
                    onClick={() => setPrediction(value)}
                  >
                    {t(`sim.verdict.${value}`)}
                  </button>
                ))}
              </div>
              {!submitted && (
                <button
                  type="button"
                  className="ds-btn ds-btn-primary"
                  disabled={!prediction}
                  onClick={() => setSubmitted(true)}
                >
                  {t('sim.mission.check')}
                </button>
              )}
              {submitted && (
                <div
                  className="wf-mission__feedback"
                  data-correct={prediction === activeCase.verdict}
                >
                  <p role="status">
                    {t(
                      prediction === activeCase.verdict
                        ? 'sim.mission.match'
                        : 'sim.mission.review',
                    )}{' '}
                    · {t(`sim.verdict.${activeCase.verdict}`)}
                  </p>
                  <dl className="wf-sim__explain">
                    {(['observe', 'meaning', 'cannot', 'action'] as const).map(
                      (field) => (
                        <div key={field}>
                          <dt>{t(`sim.${field}`)}</dt>
                          <dd>{t(`${activeCase.i18nBase}.${field}`)}</dd>
                        </div>
                      ),
                    )}
                  </dl>
                </div>
              )}
            </>
          )}
        </section>
      )}

      <p className="wf-sim__note" role="note">
        {t('sim.simulatedNote')}
      </p>

      {explainOpen && activeCase && (
        <Modal
          titleId="wf-sim-explain-title"
          onClose={() => setExplainOpen(false)}
          closeOnBackdrop
        >
          <h2 id="wf-sim-explain-title">{t(`${activeCase.i18nBase}.title`)}</h2>
          {!executedPreset && (
            <p className="wf-sim__edited" role="note">
              {t('sim.editedNote')}
            </p>
          )}
          <dl className="wf-sim__explain">
            {(['observe', 'meaning', 'cannot', 'action'] as const).map(
              (field) => (
                <div key={field}>
                  <dt>{t(`sim.${field}`)}</dt>
                  <dd>{t(`${activeCase.i18nBase}.${field}`)}</dd>
                </div>
              ),
            )}
          </dl>
          <button
            type="button"
            className="ds-btn"
            onClick={() => setExplainOpen(false)}
          >
            {t('sim.close')}
          </button>
        </Modal>
      )}
    </div>
  );
}
