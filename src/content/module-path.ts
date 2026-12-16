import type { StudyModule } from './study.ts';
import { ASSESSMENT_BY_MODULE } from './assessment.ts';

/**
 * Progressione intra-modulo (QA-FORM-05 / EV-05).
 *
 * Il mandato formativo (AGENTS.md, «Progressione reale» e «Metodo di
 * ragionamento») chiede che ogni modulo guidi l'utente lungo un percorso
 * ordinato: prima la teoria di base, poi l'approfondimento, poi la pratica
 * nella simulazione collegata, infine i laboratori e la verifica.
 *
 * Questo file è la fonte DICHIARATIVA e PURA di quell'ordine: da un modulo di
 * studio deriva la sequenza dei passi, senza stato, senza persistenza e senza
 * rete. L'interfaccia (StudyGuide) usa la sequenza per mostrare «dove sei» e
 * «cosa viene dopo»; la posizione corrente è solo stato di sessione in memoria,
 * non una prova di completamento (nessun dato dell'utente è registrato).
 *
 * Le etichette leggibili vivono nei cataloghi i18n (`study.path.*`), mai qui.
 * L'integrità della sequenza è verificata da `module-path.test.ts`.
 */

/** Tipo di un passo del percorso di un modulo. */
export type ModuleStepKind =
  | 'theory-base' // leggere la teoria di base
  | 'theory-advanced' // approfondire (livello avanzato)
  | 'simulation' // provare la simulazione collegata
  | 'lab' // esercitarsi in un laboratorio collegato
  | 'assessment'; // verificare con gli esercizi del modulo

/** Un passo ordinato del percorso di un modulo. */
export interface ModuleStep {
  /** Posizione 0-based nel percorso. */
  index: number;
  /** Natura del passo. */
  kind: ModuleStepKind;
  /** Per i passi 'lab': l'id del laboratorio; altrimenti assente. */
  labId?: string;
}

/**
 * Sequenza ordinata dei passi di un modulo, in ordine didattico crescente:
 * teoria base → teoria avanzata → simulazione → laboratori (nell'ordine del
 * modulo) → verifica (solo se il modulo ha esercizi).
 *
 * Teoria e simulazione sono sempre presenti: ogni modulo dichiara un
 * `simulationId` e due livelli di contenuto. I passi di laboratorio e di
 * verifica compaiono solo quando i contenuti corrispondenti esistono, così la
 * sequenza non promette mai una pratica inesistente.
 */
export function moduleSteps(module: StudyModule): ModuleStep[] {
  const steps: ModuleStep[] = [];
  const push = (kind: ModuleStepKind, labId?: string) =>
    steps.push(
      labId === undefined
        ? { index: steps.length, kind }
        : { index: steps.length, kind, labId },
    );

  push('theory-base');
  push('theory-advanced');
  push('simulation');
  for (const labId of module.labIds) push('lab', labId);
  if (ASSESSMENT_BY_MODULE.has(module.id)) push('assessment');

  return steps;
}
