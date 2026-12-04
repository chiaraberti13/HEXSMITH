import { useMemo, useState } from 'react';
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
import { defaultParams } from '../content/types.ts';
import { formatResult } from '../content/result.ts';
import { translateError } from '../content/format.ts';
import { translate, type Lang } from '../i18n/index.ts';
import { useOperation } from './useOperation.ts';
import { ReportView } from './ReportView.tsx';
import { Modal } from './Modal.tsx';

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

function CaseCard({
  simCase,
  lang,
  onExplain,
}: {
  simCase: SimulationCase;
  lang: Lang;
  onExplain: () => void;
}) {
  const t = (key: string) => translate(lang, key);
  const meta = OPERATION_BY_ID.get(simCase.opId);
  // Riferimento stabile: altrimenti l'effetto di useOperation si ri-eseguirebbe
  // a ogni render (params nuovo ogni volta) in un ciclo infinito.
  const params = useMemo(
    () => simCase.params ?? (meta ? defaultParams(meta) : {}),
    [simCase, meta],
  );
  const { result, error } = useOperation(meta, simCase.input, params);
  const report = result?.kind === 'report' ? result.report : null;
  const display =
    result && result.kind !== 'report' ? formatResult(result) : null;

  return (
    <li className="wf-panel wf-sim__case">
      <div className="wf-sim__case-head">
        <h3 className="wf-sim__case-title">{t(`${simCase.i18nBase}.title`)}</h3>
        <span className="wf-sim__badges">
          <span className="wf-chip">
            {t(`sim.difficulty.${simCase.difficulty}`)}
          </span>
          <span
            className={`wf-verdict wf-verdict--${VERDICT_SEVERITY[simCase.verdict]}`}
          >
            {t(`sim.verdict.${simCase.verdict}`)}
          </span>
        </span>
      </div>

      <span className="wf-panel__label">{t('sim.input')}</span>
      <pre className="wf-output__value wf-sim__input">{simCase.input}</pre>

      <span className="wf-panel__label">{t('sim.output')}</span>
      <div className="wf-output" aria-live="polite">
        {error ? (
          <span className="wf-output__error" role="alert">
            {translateError(lang, error)}
          </span>
        ) : report ? (
          <ReportView report={report} lang={lang} />
        ) : display ? (
          <pre className="wf-output__value">{display.text}</pre>
        ) : null}
      </div>

      <button type="button" className="wf-button" onClick={onExplain}>
        {t('sim.explain')}
      </button>
    </li>
  );
}

/**
 * Esploratore delle simulazioni pratiche: scelto lo scenario e filtrati i casi per
 * difficoltà ed esito, ogni caso esegue l'operazione reale sul dato sintetico e
 * apre una nota che spiega cosa si osserva, cosa significa, cosa NON si può
 * concludere e l'azione consigliata. Nessun pericolo reale è eseguito.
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
  const [openCase, setOpenCase] = useState<SimulationCase | null>(null);

  const scenario = SIMULATION_BY_ID.get(scenarioId);
  const cases = (scenario?.cases ?? []).filter(
    (c) =>
      (difficulty === 'all' || c.difficulty === difficulty) &&
      (verdict === 'all' || c.verdict === verdict),
  );

  return (
    <div className="wf-sim">
      <p className="wf-xss__intro">{t('sim.intro')}</p>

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
            className="wf-button wf-button--compact wf-sim__study-link"
            onClick={() => onOpenStudy(scenario.id)}
          >
            {t('sim.openStudy')}
          </button>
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
              className={`wf-button ${difficulty === value ? 'wf-button--active' : ''}`}
              aria-pressed={difficulty === value}
              onClick={() => setDifficulty(value)}
            >
              {value === 'all'
                ? t('sim.filter.all')
                : t(`sim.difficulty.${value}`)}
            </button>
          ))}
        </div>
        <div
          className="wf-segmented"
          role="group"
          aria-label={t('sim.filter.verdict')}
        >
          {(['all', ...SIM_VERDICTS] as const).map((value) => (
            <button
              key={value}
              type="button"
              className={`wf-button ${verdict === value ? 'wf-button--active' : ''}`}
              aria-pressed={verdict === value}
              onClick={() => setVerdict(value)}
            >
              {value === 'all'
                ? t('sim.filter.all')
                : t(`sim.verdict.${value}`)}
            </button>
          ))}
        </div>
      </section>

      {cases.length === 0 ? (
        <p className="wf-output__hint">{t('sim.empty')}</p>
      ) : (
        <ul className="wf-sim__cases">
          {cases.map((simCase) => (
            <CaseCard
              key={simCase.id}
              simCase={simCase}
              lang={lang}
              onExplain={() => setOpenCase(simCase)}
            />
          ))}
        </ul>
      )}

      <p className="wf-sim__note" role="note">
        {t('sim.simulatedNote')}
      </p>

      {openCase && (
        <Modal
          titleId="wf-sim-explain-title"
          onClose={() => setOpenCase(null)}
          closeOnBackdrop
        >
          <h2 id="wf-sim-explain-title">{t(`${openCase.i18nBase}.title`)}</h2>
          <dl className="wf-sim__explain">
            {(['observe', 'meaning', 'cannot', 'action'] as const).map(
              (field) => (
                <div key={field}>
                  <dt>{t(`sim.${field}`)}</dt>
                  <dd>{t(`${openCase.i18nBase}.${field}`)}</dd>
                </div>
              ),
            )}
          </dl>
          <button
            type="button"
            className="wf-button"
            onClick={() => setOpenCase(null)}
          >
            {t('sim.close')}
          </button>
        </Modal>
      )}
    </div>
  );
}
