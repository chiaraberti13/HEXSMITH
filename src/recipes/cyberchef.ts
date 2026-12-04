import { OPERATION_BY_ID } from '../content/operations.ts';
import { RECIPE_FORMAT, type Recipe, type RecipeStep } from './types.ts';
import { MAX_RECIPE_JSON_CHARS } from './serialize.ts';

/**
 * Importazione di ricette CyberChef (formato JSON: array di `{ op, args }`) verso
 * il modello ricetta di Hexsmith, limitata alle trasformazioni generiche supportate.
 * Le operazioni non mappabili non vengono eseguite: sono raccolte e segnalate, così
 * l'utente sa cosa manca invece di ottenere un risultato silenziosamente diverso.
 *
 * Non si tenta di riprodurre la semantica completa di CyberChef (300+ operazioni):
 * si coprono gli encoder/decoder e gli hash comuni, con mapping dichiarativo.
 */
export interface CyberChefOutcome {
  ok: boolean;
  recipe?: Recipe;
  /** Nomi delle operazioni CyberChef non supportate, nell'ordine incontrato. */
  skipped?: string[];
  reason?: 'corrupt' | 'invalid' | 'too-large' | 'empty';
}

interface CyberChefEntry {
  op: string;
  args?: unknown[];
  disabled?: boolean;
}

function arg(args: unknown[] | undefined, index: number): string {
  const value = args?.[index];
  return typeof value === 'string' ? value : '';
}

/** Mappa un'operazione CyberChef in un passo Hexsmith, o null se non supportata. */
function mapEntry(op: string, args: unknown[] | undefined): RecipeStep | null {
  switch (op) {
    case 'To Base64':
      return {
        opId: 'base64-encode',
        params: { urlSafe: isUrlSafe(arg(args, 0)) },
      };
    case 'From Base64':
      return {
        opId: 'base64-decode',
        params: { urlSafe: isUrlSafe(arg(args, 0)) },
      };
    case 'URL Encode':
      return { opId: 'url-encode', params: { double: false } };
    case 'URL Decode':
      return { opId: 'url-decode', params: { double: false } };
    case 'To Hex':
      return {
        opId: 'hex-encode',
        params: { spaced: arg(args, 0) === 'Space' },
      };
    case 'From Hex':
      return { opId: 'hex-decode', params: {} };
    case 'To HTML Entity':
      return { opId: 'html-encode', params: {} };
    case 'From HTML Entity':
      return { opId: 'html-decode', params: {} };
    case 'MD5':
      return { opId: 'md5', params: {} };
    case 'SHA1':
      return { opId: 'sha-1', params: {} };
    case 'SHA2':
      return { opId: sha2Op(arg(args, 0)), params: {} };
    case 'JWT Decode':
      return { opId: 'jwt-inspect', params: {} };
    default:
      return null;
  }
}

function isUrlSafe(alphabet: string): boolean {
  return alphabet.includes('-_') || alphabet.includes('-_=');
}

function sha2Op(size: string): string {
  if (size === '384') return 'sha-384';
  if (size === '512') return 'sha-512';
  return 'sha-256';
}

/** True se il JSON ha la forma di una ricetta CyberChef (array di `{ op }`). */
export function isCyberChefRecipe(raw: unknown): raw is CyberChefEntry[] {
  return (
    Array.isArray(raw) &&
    raw.length > 0 &&
    raw.every(
      (entry) =>
        typeof entry === 'object' &&
        entry !== null &&
        typeof (entry as { op?: unknown }).op === 'string',
    )
  );
}

export function importCyberChefJson(input: string): CyberChefOutcome {
  if (input.length > MAX_RECIPE_JSON_CHARS) {
    return { ok: false, reason: 'too-large' };
  }

  let raw: unknown;
  try {
    raw = JSON.parse(input);
  } catch {
    return { ok: false, reason: 'corrupt' };
  }

  if (!isCyberChefRecipe(raw)) {
    return { ok: false, reason: 'invalid' };
  }

  const steps: RecipeStep[] = [];
  const skipped: string[] = [];
  for (const entry of raw) {
    if (entry.disabled === true) continue; // passo disattivato in CyberChef
    const step = mapEntry(entry.op, entry.args);
    if (step && OPERATION_BY_ID.has(step.opId)) {
      steps.push(step);
    } else {
      skipped.push(entry.op);
    }
  }

  if (steps.length === 0) {
    return { ok: false, reason: 'empty', skipped };
  }

  return { ok: true, recipe: { recipeFormat: RECIPE_FORMAT, steps }, skipped };
}
