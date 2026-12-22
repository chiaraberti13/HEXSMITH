import { EcosystemGlossary, sourceExpansion } from './EcosystemGlossary';
import { GLOSSARY, GLOSSARY_CATEGORY_FAMILY } from '../content/glossary.ts';
import { STUDY_MODULES } from '../content/study.ts';
import { LABS } from '../content/labs.ts';
import { referencesForFamily } from '../content/references.ts';
import { translate, type Lang } from '../i18n/index.ts';
import type { Route } from '../navigation.ts';
interface GlossaryPageProps {lang:Lang;focusId?:string|undefined;onNavigate:(route:Route)=>void}
export function GlossaryPage({lang,focusId,onNavigate}:GlossaryPageProps){
 const t=(key:string)=>translate(lang,key);
 return <EcosystemGlossary lang={lang} project="hexsmith" focusId={focusId} description={lang==='it'?'Concetti, trasformazioni web e difese, collegati alla guida e ai laboratori.':'Web concepts, transformations and defences, linked to the guide and labs.'} entries={GLOSSARY.map(e=>{
 const term=t(e.i18nBase+'.term'), family=GLOSSARY_CATEGORY_FAMILY[e.category];
 const refs=family?referencesForFamily(family):[];
 const modules=STUDY_MODULES.filter(m=>m.glossary.includes(e.id as never)),labs=LABS.filter(l=>l.glossary.includes(e.id as never));
 return {id:e.id,anchor:'wf-term-'+e.id,term,definition:t(e.i18nBase+'.def'),expansion:sourceExpansion(term),category:t('glossary.cat.'+e.category),details:<>
 {modules.map(m=><button key={m.id} className="ds-btn ds-btn-link" onClick={()=>onNavigate({section:'guide',item:m.id})}>{t('glossary.openModule')}: {t(m.i18nBase+'.title')}</button>)}
 {labs.map(l=><button key={l.id} className="ds-btn ds-btn-link" onClick={()=>onNavigate({section:'labs',item:l.id})}>{t('overview.col.lab')}: {t(l.i18nBase+'.title')}</button>)}
 {!!refs.length&&<p>{t('glossary.standards')}: {refs.map(ref=><a key={ref.id} className="wf-chip" href={ref.url} target="_blank" rel="noopener noreferrer" title={ref.title}>{ref.code}</a>)}</p>}
 </>};
 })}/>;
}
