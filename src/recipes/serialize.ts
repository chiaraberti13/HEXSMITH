import LZString from 'lz-string';
import { OPERATION_BY_ID } from '../content/operations.ts';
import { secretParamNames } from '../content/types.ts';
import { migrateRecipe } from './migrate.ts';
import { recipeSchema, type Recipe } from './types.ts';

/**
 * Rimuove i parametri SEGRETI (es. chiavi HMAC) da ogni passo prima di
 * esternalizzare la ricetta (URL, JSON esportato): i segreti non lasciano mai
 * il browser (promessa di privacy). Non muta l'input.
 */
function stripSecrets(recipe: Recipe): Recipe {
  return {
    ...recipe,
    steps: recipe.steps.map((step) => {
      const secrets = secretParamNames(OPERATION_BY_ID.get(step.opId));
      if (secrets.length === 0) return step;
      const params = { ...step.params };
      for (const name of secrets) delete params[name];
      return { ...step, params };
    }),
  };
}

/**
 * Serializzazione della ricetta nel fragment URL (`#recipe=…`).
 * Pipeline: JSON → compressione (lz-string) → stringa URL-safe. Oltre il limite
 * si evita un link rotto e si propone il fallback (export/copia).
 *
 * SICUREZZA: si serializzano solo operazioni e parametri (primitivi). L'input e i
 * segreti non fanno parte della ricetta e non vengono mai inclusi. In import, le
 * operazioni sconosciute vengono rifiutate (allowlist), le ricette malformate
 * respinte senza bloccare l'app.
 */
export const MAX_URL_RECIPE_CHARS = 1800;
export const RECIPE_HASH_KEY = 'recipe';

/**
 * Limiti di risorse all'INGRESSO (anti-DoS), prima di decomprimere/parsare/validare.
 * Una ricetta legittima emessa da WebFang sta entro `MAX_URL_RECIPE_CHARS` (1800
 * caratteri encoded) e genera pochi KB di JSON. Questi tetti, molto più alti,
 * lasciano margine ai link storici ma fermano input ostili:
 *  - `MAX_ENCODED_RECIPE_CHARS`: cap sulla stringa compressa prima di decomprimere
 *    (evita di dare in pasto megabyte al decompressore).
 *  - `MAX_RECIPE_JSON_CHARS`: cap sul JSON (decompresso o importato) prima di
 *    `JSON.parse`/validazione, così una "decompression bomb" (stringa minuscola →
 *    JSON enorme) o un import gigante non esauriscono memoria o CPU della validazione.
 */
export const MAX_ENCODED_RECIPE_CHARS = 16 * 1024; // 16 KB
export const MAX_RECIPE_JSON_CHARS = 128 * 1024; // 128 KB

export function serializeRecipe(recipe: Recipe): string {
  return LZString.compressToEncodedURIComponent(
    JSON.stringify(stripSecrets(recipe)),
  );
}

export function fitsInUrl(encoded: string): boolean {
  return encoded.length <= MAX_URL_RECIPE_CHARS;
}

export type DeserializeOutcome =
  | { ok: true; recipe: Recipe }
  | { ok: false; reason: 'corrupt' | 'invalid' | 'unknown-op' | 'too-large' };

/** Valida un JSON (già delimitato) contro lo schema ricetta + allowlist operazioni. */
function validateRecipeJson(json: string): DeserializeOutcome {
  if (json.length > MAX_RECIPE_JSON_CHARS) {
    return { ok: false, reason: 'too-large' };
  }

  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch {
    return { ok: false, reason: 'corrupt' };
  }

  const parsed = recipeSchema.safeParse(migrateRecipe(raw));
  if (!parsed.success) return { ok: false, reason: 'invalid' };

  for (const step of parsed.data.steps) {
    if (!OPERATION_BY_ID.has(step.opId)) {
      return { ok: false, reason: 'unknown-op' };
    }
  }
  return { ok: true, recipe: parsed.data };
}

export function deserializeRecipe(encoded: string): DeserializeOutcome {
  if (encoded.length > MAX_ENCODED_RECIPE_CHARS) {
    return { ok: false, reason: 'too-large' };
  }

  let json: string | null = null;
  try {
    json = LZString.decompressFromEncodedURIComponent(encoded);
  } catch {
    return { ok: false, reason: 'corrupt' };
  }
  if (!json) return { ok: false, reason: 'corrupt' };

  return validateRecipeJson(json);
}

/** Serializza la ricetta in JSON leggibile (export), senza parametri segreti. */
export function recipeToJson(recipe: Recipe): string {
  return JSON.stringify(stripSecrets(recipe), null, 2);
}

/** Valida e carica una ricetta da JSON (import), con allowlist delle operazioni. */
export function recipeFromJson(input: string): DeserializeOutcome {
  return validateRecipeJson(input);
}

/** Estrae e valida una ricetta dal fragment `#…recipe=…`; null se assente. */
export function readRecipeFromHash(hash: string): DeserializeOutcome | null {
  const clean = hash.startsWith('#') ? hash.slice(1) : hash;
  const params = new URLSearchParams(clean);
  const encoded = params.get(RECIPE_HASH_KEY);
  if (!encoded) return null;
  return deserializeRecipe(encoded);
}

/** Fragment da appendere all'URL per condividere la ricetta. */
export function recipeHash(recipe: Recipe): string {
  return `#${RECIPE_HASH_KEY}=${serializeRecipe(recipe)}`;
}
