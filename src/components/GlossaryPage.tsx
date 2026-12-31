import { EcosystemGlossary, sourceExpansion } from './EcosystemGlossary';
import { GLOSSARY, GLOSSARY_CATEGORY_FAMILY } from '../content/glossary.ts';
import { STUDY_MODULES } from '../content/study.ts';
import { LABS } from '../content/labs.ts';
import { referencesForFamily } from '../content/references.ts';
import { translate, type Lang } from '../i18n/index.ts';
import type { Route } from '../navigation.ts';
// These canonical spellings disambiguate bare acronyms and contextual
// suffixes in the original bilingual glossary (e.g. TTL (DNS)).
const acronymTerms: Record<string, [string, string]> = {
  dns: ['DNS', 'Domain Name System'],
  'ttl-dns': ['TTL', 'Time to Live'],
  tls: ['TLS', 'Transport Layer Security'],
  ca: ['CA', 'Certification Authority'],
  sop: ['SOP', 'Same-Origin Policy'],
  hmac: ['HMAC', 'Hash-based Message Authentication Code'],
  jwks: ['JWKS', 'JSON Web Key Set'],
  md5: ['MD5', 'Message Digest 5'],
  sha1: ['SHA-1', 'Secure Hash Algorithm 1'],
  sha256: ['SHA-256', 'Secure Hash Algorithm 256-bit'],
  utf8: ['UTF-8', 'Unicode Transformation Format, 8-bit'],
};
interface GlossaryPageProps {
  lang: Lang;
  focusId?: string | undefined;
  onNavigate: (route: Route) => void;
}
export function GlossaryPage({ lang, focusId, onNavigate }: GlossaryPageProps) {
  const t = (key: string) => translate(lang, key);
  return (
    <EcosystemGlossary
      lang={lang}
      project="hexsmith"
      focusId={focusId}
      description={
        lang === 'it'
          ? 'Concetti, trasformazioni web e difese, collegati alla guida e ai laboratori.'
          : 'Web concepts, transformations and defences, linked to the guide and labs.'
      }
      entries={GLOSSARY.map((e) => {
        const term = t(e.i18nBase + '.term'),
          family = GLOSSARY_CATEGORY_FAMILY[e.category];
        const refs = family ? referencesForFamily(family) : [];
        const modules = STUDY_MODULES.filter((m) =>
            m.glossary.includes(e.id as never),
          ),
          labs = LABS.filter((l) => l.glossary.includes(e.id as never));
        return {
          id: e.id,
          anchor: 'wf-term-' + e.id,
          term,
          definition: t(e.i18nBase + '.def'),
          acronym: acronymTerms[e.id]?.[0],
          expansion: acronymTerms[e.id]?.[1] ?? sourceExpansion(term),
          category: t('glossary.cat.' + e.category),
          details: (
            <>
              {modules.map((m) => (
                <button
                  key={m.id}
                  className="ds-btn ds-btn-link"
                  onClick={() => onNavigate({ section: 'guide', item: m.id })}
                >
                  {t('glossary.openModule')}: {t(m.i18nBase + '.title')}
                </button>
              ))}
              {labs.map((l) => (
                <button
                  key={l.id}
                  className="ds-btn ds-btn-link"
                  onClick={() => onNavigate({ section: 'labs', item: l.id })}
                >
                  {t('overview.col.lab')}: {t(l.i18nBase + '.title')}
                </button>
              ))}
              {!!refs.length && (
                <p className="wf-chip-line">
                  {t('glossary.standards')}:{' '}
                  {refs.map((ref) => (
                    <a
                      key={ref.id}
                      className="wf-chip"
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={ref.title}
                    >
                      {ref.code}
                    </a>
                  ))}
                </p>
              )}
            </>
          ),
        };
      })}
    />
  );
}
