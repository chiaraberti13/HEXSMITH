import { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Compass,
  FlaskConical,
  LayoutGrid,
  Library,
  MonitorPlay,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { AppHeader, ICONS, Icon, type NavItem } from './ds';
import { useAppStore } from './store.ts';
import { translate } from './i18n/index.ts';
import { ScrollDock } from './components/ScrollDock';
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
import { Overview } from './components/Overview.tsx';
import { GlossaryPage } from './components/GlossaryPage.tsx';
import { HmacLab } from './components/HmacLab.tsx';
import { VirtualTerminal } from './components/VirtualTerminal.tsx';
import { HttpFlowLab } from './components/HttpFlowLab.tsx';
import { AccessLab } from './components/AccessLab.tsx';
import { ArtifactExplorer } from './components/ArtifactExplorer.tsx';
import { WebSecLab } from './components/WebSecLab.tsx';
import { SqliLab } from './components/SqliLab.tsx';
import { CsrfLab } from './components/CsrfLab.tsx';
import { TrafficInspector } from './components/TrafficInspector.tsx';
import { ProxyWafConsole } from './components/ProxyWafConsole.tsx';
import { HashLab } from './components/HashLab.tsx';
import { HttpLab } from './components/HttpLab.tsx';
import { CookieLab } from './components/CookieLab.tsx';
import { AssessmentView } from './components/AssessmentView.tsx';
import { PracticeHub } from './components/PracticeHub.tsx';
import type { ProgressionStage } from './content/progression.ts';
import { SubPanel, SubTabs } from './components/SubTabs.tsx';
import { SIMULATIONS } from './content/simulations.ts';
import { LABS } from './content/labs.ts';
import { PROGRESSION_STAGES, labsInStage } from './content/progression.ts';
import { STUDY_MODULES, STUDY_BY_SIMULATION } from './content/study.ts';
import {
  TOOL_TABS,
  formatRoute,
  parseRoute,
  sameRoute,
  type Route,
  type Section,
  type ToolTab,
  type PracticeCategory,
} from './navigation.ts';
import { Wizard } from './components/Wizard.tsx';
import { Onboarding } from './components/Onboarding.tsx';

/** Logomark: due zanne ("fang"). Decorativo, monocromatico (currentColor): sta sul
 *  riquadro del brand (.ds-brand-mark) del design system condiviso. */
// Font Awesome Free, CC BY 4.0 — https://fontawesome.com/
function FangMark() {
  return (
    <svg viewBox="0 0 576 512" aria-hidden="true" focusable="false">
      <path
        d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"
        fill="currentColor"
      />
    </svg>
  );
}

const SECTION_ICONS: Record<Section, LucideIcon> = {
  overview: LayoutGrid,
  guide: BookOpen,
  practice: FlaskConical,
  tools: Wrench,
  labs: FlaskConical,
  simulations: MonitorPlay,
  glossary: Library,
  assessment: ClipboardCheck,
};

/** «Pratica» accorpa questi tre spazi operativi in un'unica voce di menu di primo
 *  livello, con un catalogo di attività. Le rotte restano invariate (navigation.ts),
 *  così i deep-link storici (#/tools/…, #/labs/…, #/simulations) continuano a funzionare. */
const PRACTICE_SECTIONS = ['tools', 'labs', 'simulations'] as const;
function isPracticeSection(s: Section): boolean {
  return (PRACTICE_SECTIONS as readonly string[]).includes(s);
}

const FIRST_CONTEXT_ID = XSS_CONTEXTS[0]?.id ?? '';
const FIRST_PACK_ID = PAYLOAD_PACKS[0]?.id ?? '';
const FIRST_SCENARIO_ID = SIMULATIONS[0]?.id ?? '';
const FIRST_MODULE_ID = STUDY_MODULES[0]?.id ?? '';
const FIRST_LAB_ID = LABS[0]?.id ?? '';

function toolOf(item: string | undefined): ToolTab {
  return TOOL_TABS.includes(item as ToolTab) ? (item as ToolTab) : 'transform';
}

function initialRoute(): Route {
  return parseRoute(typeof window === 'undefined' ? '' : window.location.hash);
}

export default function App() {
  const { lang, setLang, mode, setMode, onboardingSeen, dismissOnboarding } =
    useAppStore();

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const [route, setRoute] = useState<Route>(initialRoute);
  const [composeVisited, setComposeVisited] = useState(
    () => route.section === 'tools' && route.item === 'compose',
  );
  // La sezione Strumenti resta montata (nascosta) dopo la prima visita: input, operazione
  // scelta e ricetta non si perdono passando ad altre sezioni.
  const [toolsVisited, setToolsVisited] = useState(
    () => route.section === 'tools',
  );
  const [toolTab, setToolTab] = useState<ToolTab>(() => toolOf(route.item));
  const [wizardOpen, setWizardOpen] = useState(false);
  const [practiceQuery, setPracticeQuery] = useState('');
  // Held here so the Practice stage filter survives returning from a lab or simulation.
  const [practiceStage, setPracticeStage] = useState<ProgressionStage | 'all'>(
    'all',
  );
  // Auto-open onboarding only on the home route; a deep link (practice, a
  // simulation, a lab) must not be blocked by the modal. The Help button still
  // opens it anywhere.
  const [onboardingOpen, setOnboardingOpen] = useState(
    !onboardingSeen && route.section === 'overview',
  );
  const [xssContextId, setXssContextId] = useState(FIRST_CONTEXT_ID);
  const [packId, setPackId] = useState(FIRST_PACK_ID);

  const applyRoute = useCallback((next: Route) => {
    setRoute(next);
    if (next.section === 'tools') {
      setToolsVisited(true);
      setToolTab(toolOf(next.item));
      if (next.item === 'compose') setComposeVisited(true);
    }
  }, []);

  // Indietro/Avanti e link diretti: il fragment è la fonte di verità della rotta.
  useEffect(() => {
    const onHashChange = () => applyRoute(parseRoute(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [applyRoute]);

  const navigate = useCallback(
    (next: Route) => {
      if (sameRoute(next, route)) return;
      applyRoute(next);
      window.location.hash = formatRoute(next);
    },
    [route, applyRoute],
  );

  const t = (key: string) => translate(lang, key);

  const section = route.section;
  const labId = LABS.some((lab) => lab.id === route.item)
    ? (route.item as string)
    : FIRST_LAB_ID;
  const moduleId = STUDY_MODULES.some((module) => module.id === route.item)
    ? (route.item as string)
    : FIRST_MODULE_ID;
  const scenarioId = SIMULATIONS.some((scenario) => scenario.id === route.item)
    ? (route.item as string)
    : FIRST_SCENARIO_ID;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [route.section, route.item]);

  // Navigazione bidirezionale pratica ↔ teoria.
  function openStudyFor(simulationId: string) {
    const module = STUDY_BY_SIMULATION.get(simulationId);
    navigate({ section: 'guide', item: module?.id ?? FIRST_MODULE_ID });
  }

  function openSimulationFor(simulationId: string) {
    navigate({ section: 'simulations', item: simulationId });
  }

  function pickFromWizard(contextId: string) {
    setXssContextId(contextId);
    navigate({ section: 'tools', item: 'context' });
    setWizardOpen(false);
  }

  function finishOnboarding() {
    setOnboardingOpen(false);
    dismissOnboarding();
  }

  const hint = (() => {
    if (section === 'tools') return t(`guide.${toolTab}`);
    if (section === 'guide') return t('guide.study');
    if (section === 'simulations') return t('guide.simulations');
    if (section === 'labs') {
      return labId === 'playground'
        ? t('guide.playground')
        : t(`hint.lab.${labId}`);
    }
    return t(`hint.${section}`);
  })();

  const inPractice = isPracticeSection(section);
  // Il pannello visibile dell'area «Pratica» attiva: Strumenti resta montato a parte
  // (stato preservato), Laboratori e Simulazioni condividono il pannello comune.
  const practicePanelId =
    section === 'tools' ? 'wf-panel-tools' : `wf-panel-${section}`;

  const simpleNavItem = (id: Section): NavItem => ({
    id,
    label: t(`section.${id}`),
    icon: SECTION_ICONS[id],
    current: section === id,
    tabId: `wf-tab-${id}`,
    panelId: `wf-panel-${id}`,
    onSelect: () => navigate({ section: id }),
  });

  // Menu principale a 5 voci, stesso ordine e icone dell'ecosistema:
  // Dashboard · Manuale · Pratica · Verifica · Glossario.
  const navItems: NavItem[] = [
    simpleNavItem('overview'),
    simpleNavItem('guide'),
    {
      id: 'practice',
      label: t('section.practice'),
      icon: FlaskConical,
      current: inPractice || section === 'practice',
      tabId: 'wf-tab-practice',
      panelId: inPractice ? practicePanelId : 'wf-panel-practice',
      onSelect: () => navigate({ section: 'practice' }),
    },
    simpleNavItem('assessment'),
    simpleNavItem('glossary'),
  ];

  const currentTitle =
    section === 'tools'
      ? t(`tab.${toolTab}`)
      : section === 'labs'
        ? t(`${LABS.find((lab) => lab.id === labId)?.i18nBase}.title`)
        : t(
            `${SIMULATIONS.find((sim) => sim.id === scenarioId)?.i18nBase}.label`,
          );
  const practiceHeader = (
    <header className="wf-workspace-head">
      <nav className="wf-workspace-nav" aria-label={t('practice.crumb')}>
        <button
          type="button"
          className="ds-btn"
          onClick={() => navigate({ section: 'overview' })}
        >
          <Icon icon={LayoutGrid} />
          {t('section.overview')}
        </button>
        <button
          type="button"
          className="ds-btn"
          onClick={() =>
            navigate({ section: 'practice', item: section as PracticeCategory })
          }
        >
          {t('practice.back')}
        </button>
        <span className="wf-chip">{t(`section.${section}`)}</span>
      </nav>
      <h1 className="ds-h1">{currentTitle}</h1>
      <p className="ds-lead">{hint}</p>
    </header>
  );

  // After choosing a section from the drawer, move focus to the section's content.
  function focusActivePanel() {
    requestAnimationFrame(() =>
      document
        .querySelector<HTMLElement>(
          'main > section[role="tabpanel"]:not([hidden])',
        )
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
          href: '#/overview',
        }}
        items={navItems}
        navVariant="tabs"
        navLabel="Hexsmith"
        collapse="xl"
        onNavigate={focusActivePanel}
        actions={
          <>
            <button
              type="button"
              className="ds-btn"
              aria-label={t('wizard.open')}
              onClick={() => setWizardOpen(true)}
            >
              <Icon icon={Compass} />
              <span className="ds-btn-label">{t('wizard.open')}</span>
            </button>
            <button
              type="button"
              className="ds-btn"
              aria-label={t('help.open')}
              onClick={() => setOnboardingOpen(true)}
            >
              <Icon icon={ICONS.help} />
              <span className="ds-btn-label">{t('help.open')}</span>
            </button>
          </>
        }
      />

      <div className="wf-app">
        <main className="wf-main">
          {toolsVisited && (
            <section
              id="wf-panel-tools"
              role="tabpanel"
              aria-labelledby="wf-tab-practice"
              tabIndex={0}
              hidden={section !== 'tools'}
            >
              {practiceHeader}
              {section === 'tools' && toolTab === 'transform' && (
                <div className="wf-toolbar">
                  <div
                    className="ds-seg"
                    role="group"
                    aria-label={t('mode.label')}
                  >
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
              )}
              <SubTabs
                label={t('nav.subsections')}
                items={TOOL_TABS.map((id) => ({ id, label: t(`tab.${id}`) }))}
                current={toolTab}
                onSelect={(id) => navigate({ section: 'tools', item: id })}
              />
              <SubPanel id="transform" hidden={toolTab !== 'transform'}>
                <>
                  {mode === 'guided' && (
                    <details className="wf-intro wf-intro-compact">
                      <summary>{t('intro.lead')}</summary>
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
                    </details>
                  )}
                  <Workbench lang={lang} />
                </>
              </SubPanel>
              {composeVisited && (
                <SubPanel id="compose" hidden={toolTab !== 'compose'}>
                  <RecipeBoard lang={lang} />
                </SubPanel>
              )}
              {toolTab === 'context' && (
                <SubPanel id="context">
                  <XssExplorer
                    lang={lang}
                    contextId={xssContextId}
                    onContextChange={setXssContextId}
                  />
                </SubPanel>
              )}
              {toolTab === 'payloads' && (
                <SubPanel id="payloads">
                  <PayloadExplorer
                    lang={lang}
                    packId={packId}
                    onPackChange={setPackId}
                  />
                </SubPanel>
              )}
              {toolTab === 'regex' && (
                <SubPanel id="regex">
                  <RegexTester lang={lang} />
                </SubPanel>
              )}
            </section>
          )}
          {section !== 'tools' && (
            <section
              id={`wf-panel-${section}`}
              role="tabpanel"
              aria-labelledby={
                inPractice ? 'wf-tab-practice' : `wf-tab-${section}`
              }
              tabIndex={0}
            >
              {(section === 'labs' || section === 'simulations') &&
                practiceHeader}
              {section === 'assessment' && (
                <header className="eco-assessment-head intro">
                  <p className="ds-eyebrow">{t('overview.eyebrow')}</p>
                  <h1 className="ds-h1">{t(`section.${section}`)}</h1>
                  {hint ? <p className="ds-lead">{hint}</p> : null}
                </header>
              )}

              {section === 'overview' && (
                <Overview lang={lang} onNavigate={navigate} />
              )}

              {section === 'practice' && (
                <PracticeHub
                  lang={lang}
                  onOpen={navigate}
                  category={route.item as PracticeCategory | undefined}
                  onCategoryChange={(item) =>
                    navigate(
                      item
                        ? { section: 'practice', item }
                        : { section: 'practice' },
                    )
                  }
                  query={practiceQuery}
                  onQueryChange={setPracticeQuery}
                  stage={practiceStage}
                  onStageChange={setPracticeStage}
                />
              )}

              {section === 'guide' && (
                <StudyGuide
                  lang={lang}
                  moduleId={moduleId}
                  onModuleChange={(id) =>
                    navigate({ section: 'guide', item: id })
                  }
                  onOpenSimulation={openSimulationFor}
                  onOpenLab={(id) => navigate({ section: 'labs', item: id })}
                  onOpenAssessment={(id) =>
                    navigate({ section: 'assessment', item: id })
                  }
                />
              )}

              {section === 'labs' && (
                <>
                  <label className="wf-workspace-picker">
                    <span>{t('practice.switchLab')}</span>
                    <select
                      className="ds-select"
                      value={labId}
                      onChange={(e) =>
                        navigate({ section: 'labs', item: e.target.value })
                      }
                    >
                      {PROGRESSION_STAGES.map((stage) => (
                        <optgroup
                          key={stage}
                          label={t(`progression.stage.${stage}`)}
                        >
                          {labsInStage(stage).map((id) => (
                            <option key={id} value={id}>
                              {t(
                                `${LABS.find((lab) => lab.id === id)?.i18nBase}.title`,
                              )}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </label>
                  <section className="wf-subpanel" aria-label={currentTitle}>
                    {labId === 'cookie' && (
                      <CookieLab lang={lang} onNavigate={navigate} />
                    )}
                    {labId === 'http' && (
                      <HttpLab lang={lang} onNavigate={navigate} />
                    )}
                    {labId === 'hashing' && (
                      <HashLab lang={lang} onNavigate={navigate} />
                    )}
                    {labId === 'hmac' && (
                      <HmacLab lang={lang} onNavigate={navigate} />
                    )}
                    {labId === 'terminal' && <VirtualTerminal lang={lang} />}
                    {labId === 'flow' && <HttpFlowLab lang={lang} />}
                    {labId === 'access' && <AccessLab lang={lang} />}
                    {labId === 'artifact' && <ArtifactExplorer lang={lang} />}
                    {labId === 'websec' && <WebSecLab lang={lang} />}
                    {labId === 'sqli' && <SqliLab lang={lang} />}
                    {labId === 'csrf' && <CsrfLab lang={lang} />}
                    {labId === 'traffic' && <TrafficInspector lang={lang} />}
                    {labId === 'proxy' && <ProxyWafConsole lang={lang} />}
                    {labId === 'playground' && (
                      <DefensePlayground lang={lang} />
                    )}
                  </section>
                </>
              )}

              {section === 'simulations' && (
                <SimulationExplorer
                  lang={lang}
                  scenarioId={scenarioId}
                  onScenarioChange={(id) =>
                    navigate({ section: 'simulations', item: id })
                  }
                  onOpenStudy={openStudyFor}
                />
              )}

              {section === 'glossary' && (
                <GlossaryPage
                  lang={lang}
                  focusId={route.item}
                  onNavigate={navigate}
                />
              )}

              {section === 'assessment' && (
                <AssessmentView
                  lang={lang}
                  moduleId={route.item}
                  onNavigate={navigate}
                />
              )}
            </section>
          )}
        </main>

        <footer className="eco-footer">
          <p className="eco-footer-note">
            {lang === 'it'
              ? 'Strumento didattico · Dati sintetici · Nessuna azione reale o di rete · I progressi restano in questo browser · Non è una certificazione.'
              : 'Educational tool · Synthetic data · No real or network actions · Progress stays in this browser · Not a certification.'}
          </p>
          <div className="eco-footer-meta">
            <span>
              {lang === 'it'
                ? 'Costruito da Chiara Berti © 2026'
                : 'Built by Chiara Berti © 2026'}{' '}
              ·{' '}
              <a
                href="https://github.com/chiaraberti13/HEXSMITH"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </span>
            <span>
              <a
                href="https://github.com/chiaraberti13/HEXSMITH/blob/main/PRIVACY.md"
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacy
              </a>{' '}
              ·{' '}
              {lang === 'it'
                ? 'Progressi salvati nel browser'
                : 'Progress stays in this browser'}
            </span>
          </div>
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
      <ScrollDock lang={lang} />
    </>
  );
}
