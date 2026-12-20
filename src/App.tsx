import { useCallback, useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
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
import { PageHeader } from './components/PageHeader.tsx';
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
  // Panoramica · Manuale · Laboratori · Verifica · Glossario.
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

  // Breadcrumb e intestazione comune, riusati dal pannello
  // Strumenti (montato a parte) e dal pannello condiviso (Laboratori/Simulazioni).
  const practiceHeader = (
    <>
      <nav className="wf-crumb" aria-label={t('practice.crumb')}>
        <button
          type="button"
          className="ds-btn ds-btn--sm wf-crumb__back"
          onClick={() => navigate({ section: 'practice' })}
        >
          <Icon icon={ChevronLeft} />
          <span>{t('practice.back')}</span>
        </button>
        <span className="wf-crumb__sep" aria-hidden="true">
          /
        </span>
        <span className="wf-crumb__here" aria-current="page">
          {t(`section.${section}`)}
        </span>
      </nav>
      <PageHeader
        eyebrow={t('section.practice')}
        title={t(`section.${section}`)}
        subtitle={hint}
      />
    </>
  );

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
        {section === 'tools' && toolTab === 'transform' && (
          <div className="wf-toolbar">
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
        )}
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
              <SubTabs
                label={t('nav.subsections')}
                items={TOOL_TABS.map((id) => ({ id, label: t(`tab.${id}`) }))}
                current={toolTab}
                onSelect={(id) => navigate({ section: 'tools', item: id })}
              />
              <SubPanel id="transform" hidden={toolTab !== 'transform'}>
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
              {(section === 'glossary' || section === 'assessment') && (
                <PageHeader
                  eyebrow={t('overview.eyebrow')}
                  title={t(`section.${section}`)}
                  subtitle={hint}
                />
              )}

              {section === 'overview' && (
                <Overview lang={lang} onNavigate={navigate} />
              )}

              {section === 'practice' && (
                <PracticeHub
                  lang={lang}
                  onOpen={navigate}
                  query={practiceQuery}
                  onQueryChange={setPracticeQuery}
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
                  <SubTabs
                    label={t('nav.subsections')}
                    groups={PROGRESSION_STAGES.map((stage) => ({
                      id: stage,
                      label: t(`progression.stage.${stage}`),
                      items: labsInStage(stage).map((id) => ({
                        id,
                        label: t(
                          `${LABS.find((lab) => lab.id === id)?.i18nBase ?? ''}.title`,
                        ),
                      })),
                    }))}
                    current={labId}
                    onSelect={(id) => navigate({ section: 'labs', item: id })}
                  />
                  <SubPanel id={labId}>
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
                  </SubPanel>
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
      <ScrollDock lang={lang} />
    </>
  );
}
