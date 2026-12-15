import { STUDY_MODULES } from './study.ts';
import { LABS } from './labs.ts';

/**
 * Mappa di progressione per argomenti (QA-FORM-05).
 *
 * Il mandato formativo (AGENTS.md, «Progressione reale») richiede un percorso che
 * parta dalla rappresentazione e trasformazione dei dati, prosegua con protocolli
 * e comunicazioni web, introduca richieste/risposte, token, cookie, header e
 * controlli di sicurezza, fino all'interpretazione di vulnerabilità e artefatti.
 *
 * Questo file è la fonte dichiarativa di quella progressione: assegna ogni modulo
 * di studio e ogni laboratorio a uno stadio ordinato. I testi leggibili degli
 * stadi vivono nella documentazione ([docs/LEARNING_MODEL.md](../../docs/LEARNING_MODEL.md));
 * quando la mappa sarà esposta nell'interfaccia (EV-05) le etichette passeranno ai
 * cataloghi i18n, senza stringhe nude qui.
 *
 * L'integrità (ogni modulo/lab ha uno stadio valido; nessun id pendente) è
 * verificata da `progression.test.ts`.
 */

/** Stadi della progressione, in ordine didattico crescente. */
export const PROGRESSION_STAGES = [
  'data', // rappresentazione, trasformazione e integrità dei dati
  'protocols', // protocolli e comunicazioni web
  'controls', // sessioni, identità, header e controlli di sicurezza
  'vulnerabilities', // vulnerabilità applicative e analisi degli artefatti
] as const;

export type ProgressionStage = (typeof PROGRESSION_STAGES)[number];

/** Posizione ordinale dello stadio (0 = primo). */
export function stageIndex(stage: ProgressionStage): number {
  return PROGRESSION_STAGES.indexOf(stage);
}

/** Stadio di ogni modulo di studio (id in `content/study.ts`). */
export const MODULE_STAGE: Readonly<Record<string, ProgressionStage>> = {
  encoding: 'data',
  hashing: 'data',
  http: 'protocols',
  cookie: 'controls',
  jwt: 'controls',
  csp: 'controls',
  cors: 'controls',
};

/** Stadio di ogni laboratorio (id in `content/labs.ts`). */
export const LAB_STAGE: Readonly<Record<string, ProgressionStage>> = {
  hashing: 'data',
  hmac: 'data',
  http: 'protocols',
  cookie: 'controls',
  playground: 'controls',
  flow: 'vulnerabilities',
  access: 'vulnerabilities',
  terminal: 'vulnerabilities',
  artifact: 'vulnerabilities',
  websec: 'vulnerabilities',
  sqli: 'vulnerabilities',
  csrf: 'vulnerabilities',
  traffic: 'protocols',
  proxy: 'vulnerabilities',
};

/** Stadio di un modulo di studio, se definito. */
export function moduleStage(moduleId: string): ProgressionStage | undefined {
  return MODULE_STAGE[moduleId];
}

/** Moduli di studio appartenenti a uno stadio, nell'ordine del catalogo. */
export function modulesInStage(stage: ProgressionStage): string[] {
  return STUDY_MODULES.filter((m) => MODULE_STAGE[m.id] === stage).map(
    (m) => m.id,
  );
}

/** Laboratori appartenenti a uno stadio, nell'ordine del catalogo. */
export function labsInStage(stage: ProgressionStage): string[] {
  return LABS.filter((l) => LAB_STAGE[l.id] === stage).map((l) => l.id);
}
