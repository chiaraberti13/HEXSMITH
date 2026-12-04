import { useEffect, useState, type KeyboardEvent } from 'react';
import { useAppStore } from './store.ts';
import { translate } from './i18n/index.ts';
import { XSS_CONTEXTS } from './content/xss.ts';
import { PAYLOAD_PACKS } from './content/payloads.ts';
import { Workbench } from './components/Workbench.tsx';
import { RecipeBoard } from './components/RecipeBoard.tsx';
import { XssExplorer } from './components/XssExplorer.tsx';
import { PayloadExplorer } from './components/PayloadExplorer.tsx';
import { DefensePlayground } from './components/DefensePlayground.tsx';
import { RegexTester } from './components/RegexTester.tsx';
import { SimulationExplorer } from './components/SimulationExplorer.tsx';
import { StudyGuide } from './components/StudyGuide.tsx';
import { SIMULATIONS } from './content/simulations.ts';
import { STUDY_MODULES, STUDY_BY_SIMULATION } from './content/study.ts';
import { Wizard } from './components/Wizard.tsx';
import { Onboarding } from './components/Onboarding.tsx';

/** Logomark: due zanne ("fang"). Decorativo, monocromatico (currentColor): sta sul
 *  riquadro del brand (.ds-brand-mark) del design system condiviso. */
function FangMark() {
  return (
    <svg viewBox="0 0 32 32" role="presentation" aria-hidden="true">
      <path
        d="M8 9 Q8 5.5 12 5.5 Q16 5.5 16 9 L13.4 25 Q12 27 10.6 25 Z"
        fill="currentColor"
      />
      <path
        d="M24 9 Q24 5.5 20 5.5 Q16 5.5 16 9 L18.6 25 Q20 27 21.4 25 Z"
        fill="currentColor"
        opacity="0.8"
      />
    </svg>
  );
}

/** Sole = tema chiaro. */
function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2.4M12 19.1v2.4M4.2 4.2l1.7 1.7M18.1 18.1l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.2 19.8l1.7-1.7M18.1 5.9l1.7-1.7" />
    </svg>
  );
}

/** Luna = tema notte. */
function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.5 14.3A8.2 8.2 0 0 1 9.7 3.5a0.9 0.9 0 0 0-1.2-1.1A9.8 9.8 0 1 0 21.6 15.5a0.9 0.9 0 0 0-1.1-1.2Z" />
    </svg>
  );
}

const TABS = [
  'transform',
  'compose',
  'context',
  'payloads',
  'playground',
  'regex',
  'simulations',
  'study',
] as const;
type Tab = (typeof TABS)[number];

const FIRST_CONTEXT_ID = XSS_CONTEXTS[0]?.id ?? '';
const FIRST_PACK_ID = PAYLOAD_PACKS[0]?.id ?? '';
const FIRST_SCENARIO_ID = SIMULATIONS[0]?.id ?? '';
const FIRST_MODULE_ID = STUDY_MODULES[0]?.id ?? '';

export default function App() {
  const {
    lang,
    setLang,
    theme,
    setTheme,
    mode,
    setMode,
    onboardingSeen,
    dismissOnboarding,
  } = useAppStore();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = lang;
  }, [theme, lang]);

  const [tab, setTab] = useState<Tab>('transform');
  const [composeVisited, setComposeVisited] = useState(false);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [onboardingOpen, setOnboardingOpen] = useState(!onboardingSeen);
  const [xssContextId, setXssContextId] = useState(FIRST_CONTEXT_ID);
  const [packId, setPackId] = useState(FIRST_PACK_ID);
  const [simScenarioId, setSimScenarioId] = useState(FIRST_SCENARIO_ID);
  const [studyModuleId, setStudyModuleId] = useState(FIRST_MODULE_ID);

  // Navigazione bidirezionale pratica ↔ teoria.
  function openStudyFor(simulationId: string) {
    const module = STUDY_BY_SIMULATION.get(simulationId);
    if (module) setStudyModuleId(module.id);
    setTab('study');
  }

  function openSimulationFor(simulationId: string) {
    setSimScenarioId(simulationId);
    setTab('simulations');
  }

  const t = (key: string) => translate(lang, key);

  function selectTab(id: Tab) {
    setTab(id);
    if (id === 'compose') setComposeVisited(true);
  }

  function handleTabKey(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number;
    switch (event.key) {
      case 'ArrowLeft':
        nextIndex = (index + TABS.length - 1) % TABS.length;
        break;
      case 'ArrowRight':
        nextIndex = (index + 1) % TABS.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = TABS.length - 1;
        break;
      default:
        return;
    }

    const nextTab = TABS[nextIndex];
    if (!nextTab) return;
    event.preventDefault();
    selectTab(nextTab);
    document.getElementById(`wf-tab-${nextTab}`)?.focus();
  }

  function pickFromWizard(contextId: string) {
    setXssContextId(contextId);
    setTab('context');
    setWizardOpen(false);
  }

  function finishOnboarding() {
    setOnboardingOpen(false);
    dismissOnboarding();
  }

  return (
    <>
      <header className="ds-header">
        <div className="ds-header-inner">
          <div className="ds-brand">
            <span className="ds-brand-mark">
              <FangMark />
            </span>
            <div className="ds-brand-text">
              <h1 className="ds-brand-title">Hexsmith</h1>
              <p className="ds-brand-sub">{t('app.tagline')}</p>
            </div>
          </div>

          <nav className="ds-header-nav" aria-label="Hexsmith">
            <div className="ds-tabs" role="tablist" aria-label="Hexsmith">
              {TABS.map((id, index) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`wf-tab-${id}`}
                  aria-selected={tab === id}
                  aria-controls={`wf-panel-${id}`}
                  className="ds-tab"
                  tabIndex={tab === id ? 0 : -1}
                  onClick={() => selectTab(id)}
                  onKeyDown={(event) => handleTabKey(event, index)}
                >
                  {t(`tab.${id}`)}
                </button>
              ))}
            </div>
          </nav>

          <div className="ds-header-utilities wf-header__controls">
            <div className="ds-seg" role="group" aria-label={t('mode.label')}>
              {(['guided', 'expert'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                >
                  {t(`mode.${m}`)}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="ds-btn"
              onClick={() => setWizardOpen(true)}
            >
              {t('wizard.open')}
            </button>
            <button
              type="button"
              className="ds-btn"
              style={{ minWidth: 'var(--ds-control-min)', padding: 0 }}
              onClick={() => setOnboardingOpen(true)}
              aria-label={t('help.open')}
            >
              ?
            </button>
            <div className="ds-seg" role="group" aria-label={t('lang.switch')}>
              {(['it', 'en'] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  aria-pressed={lang === l}
                  onClick={() => setLang(l)}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="ds-seg" role="group" aria-label={t('theme.label')}>
              <button
                type="button"
                aria-pressed={theme === 'light'}
                aria-label={t('theme.day')}
                title={t('theme.day')}
                onClick={() => setTheme('light')}
              >
                <SunIcon />
              </button>
              <button
                type="button"
                aria-pressed={theme === 'dark'}
                aria-label={t('theme.night')}
                title={t('theme.night')}
                onClick={() => setTheme('dark')}
              >
                <MoonIcon />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="wf-app">
        {mode === 'guided' && <p className="wf-guide">{t(`guide.${tab}`)}</p>}

        <main className="wf-main">
          {TABS.map((id) => (
            <section
              key={id}
              id={`wf-panel-${id}`}
              role="tabpanel"
              aria-labelledby={`wf-tab-${id}`}
              tabIndex={0}
              hidden={tab !== id}
            >
              {id === 'transform' && (
                <>
                  {mode === 'guided' && (
                    <section className="wf-intro" aria-label={t('intro.lead')}>
                      <p className="wf-intro__lead">{t('intro.lead')}</p>
                      <ul className="wf-intro__points">
                        <li>
                          <strong>{t('intro.local.title')}</strong>
                          <span>{t('intro.local.desc')}</span>
                        </li>
                        <li>
                          <strong>{t('intro.defense.title')}</strong>
                          <span>{t('intro.defense.desc')}</span>
                        </li>
                        <li>
                          <strong>{t('intro.beginner.title')}</strong>
                          <span>{t('intro.beginner.desc')}</span>
                        </li>
                      </ul>
                      <button
                        type="button"
                        className="wf-button wf-button--primary wf-button--compact"
                        onClick={() => setOnboardingOpen(true)}
                      >
                        {t('intro.cta')}
                      </button>
                    </section>
                  )}
                  <Workbench lang={lang} />
                </>
              )}
              {id === 'compose' && composeVisited && (
                <RecipeBoard lang={lang} />
              )}
              {id === 'context' && tab === id && (
                <XssExplorer
                  lang={lang}
                  contextId={xssContextId}
                  onContextChange={setXssContextId}
                />
              )}
              {id === 'payloads' && tab === id && (
                <PayloadExplorer
                  lang={lang}
                  packId={packId}
                  onPackChange={setPackId}
                />
              )}
              {id === 'playground' && tab === id && (
                <DefensePlayground lang={lang} />
              )}
              {id === 'regex' && tab === id && <RegexTester lang={lang} />}
              {id === 'simulations' && tab === id && (
                <SimulationExplorer
                  lang={lang}
                  scenarioId={simScenarioId}
                  onScenarioChange={setSimScenarioId}
                  onOpenStudy={openStudyFor}
                />
              )}
              {id === 'study' && tab === id && (
                <StudyGuide
                  lang={lang}
                  moduleId={studyModuleId}
                  onModuleChange={setStudyModuleId}
                  onOpenSimulation={openSimulationFor}
                />
              )}
            </section>
          ))}
        </main>

        <footer className="wf-footer">
          <p className="wf-footer__disclaimer">{t('app.footerDisclaimer')}</p>
          <p className="wf-footer__author">
            {t('app.builtBy')} ·{' '}
            <a
              href="https://github.com/chiaraberti13/hexsmith"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </p>
        </footer>

        {wizardOpen && (
          <Wizard
            lang={lang}
            onPick={pickFromWizard}
            onClose={() => setWizardOpen(false)}
          />
        )}
        {onboardingOpen && <Onboarding lang={lang} onDone={finishOnboarding} />}
      </div>
    </>
  );
}
