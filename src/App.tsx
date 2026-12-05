import { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  Bug,
  Compass,
  FlaskConical,
  GraduationCap,
  Layers,
  Regex,
  SquareTerminal,
  type LucideIcon,
  Braces,
} from 'lucide-react';
import { AppHeader, ICONS, Icon, type NavItem } from './ds';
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

const TAB_ICONS: Record<Tab, LucideIcon> = {
  transform: ArrowLeftRight,
  compose: Layers,
  context: Braces,
  payloads: Bug,
  playground: SquareTerminal,
  regex: Regex,
  simulations: FlaskConical,
  study: GraduationCap,
};

const FIRST_CONTEXT_ID = XSS_CONTEXTS[0]?.id ?? '';
const FIRST_PACK_ID = PAYLOAD_PACKS[0]?.id ?? '';
const FIRST_SCENARIO_ID = SIMULATIONS[0]?.id ?? '';
const FIRST_MODULE_ID = STUDY_MODULES[0]?.id ?? '';

export default function App() {
  const { lang, setLang, mode, setMode, onboardingSeen, dismissOnboarding } =
    useAppStore();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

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

  function pickFromWizard(contextId: string) {
    setXssContextId(contextId);
    setTab('context');
    setWizardOpen(false);
  }

  function finishOnboarding() {
    setOnboardingOpen(false);
    dismissOnboarding();
  }

  const navItems: NavItem[] = TABS.map((id) => ({
    id,
    label: t(`tab.${id}`),
    icon: TAB_ICONS[id],
    current: tab === id,
    tabId: `wf-tab-${id}`,
    panelId: `wf-panel-${id}`,
    onSelect: () => selectTab(id),
  }));

  // After choosing a section from the drawer, move focus to the section's content.
  function focusActivePanel() {
    requestAnimationFrame(() =>
      document
        .querySelector<HTMLElement>('[role="tabpanel"]:not([hidden])')
        ?.focus(),
    );
  }

  return (
    <>
      <AppHeader
        lang={lang}
        onLangChange={setLang}
        brand={{
          mark: <FangMark />,
          title: 'Hexsmith',
        }}
        items={navItems}
        navVariant="tabs"
        navLabel="Hexsmith"
        collapse="xl"
        onNavigate={focusActivePanel}
      />

      <div className="wf-app">
        <div className="wf-toolbar">
          <p className="wf-toolbar__tagline">{t('app.tagline')}</p>
          <button
            type="button"
            className="ds-btn"
            onClick={() => setWizardOpen(true)}
          >
            <Icon icon={Compass} />
            <span>{t('wizard.open')}</span>
          </button>
          <button
            type="button"
            className="ds-btn"
            onClick={() => setOnboardingOpen(true)}
          >
            <Icon icon={ICONS.help} />
            <span>{t('help.open')}</span>
          </button>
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
        </div>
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
                        className="ds-btn ds-btn-primary ds-btn--sm"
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
