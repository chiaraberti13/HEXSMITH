import { XSS_CONTEXTS } from '../content/xss.ts';
import { translate, type Lang } from '../i18n/index.ts';
import { Modal } from './Modal.tsx';

interface WizardProps {
  lang: Lang;
  onPick: (contextId: string) => void;
  onClose: () => void;
}

/**
 * Wizard "non so cosa mi serve": una domanda in linguaggio semplice (dove viene
 * riflesso l'input) che instrada il principiante al contesto XSS pertinente, con
 * i suoi payload inerti e la difesa. Punto di partenza senza dover leggere la doc.
 */
export function Wizard({ lang, onPick, onClose }: WizardProps) {
  const t = (key: string) => translate(lang, key);
  return (
    <Modal titleId="wf-wizard-title" onClose={onClose}>
      <h2 id="wf-wizard-title">{t('wizard.title')}</h2>
      <p className="wf-op__description">{t('wizard.hint')}</p>
      <p className="wf-panel__label">{t('wizard.q1')}</p>
      <ul className="wf-wizard__options">
        {XSS_CONTEXTS.map((context) => (
          <li key={context.id}>
            <button
              type="button"
              className="ds-btn"
              onClick={() => onPick(context.id)}
            >
              {translate(lang, `${context.i18nBase}.label`)}
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="ds-btn" onClick={onClose}>
        {t('wizard.close')}
      </button>
    </Modal>
  );
}
