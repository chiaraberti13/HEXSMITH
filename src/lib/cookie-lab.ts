import { parseSetCookie } from './cookie.ts';

/**
 * Motore del laboratorio Cookie: costruisce un header `Set-Cookie` sintetico dalla
 * configurazione scelta, lo rilegge con il parser reale (`parseSetCookie`) e ne deduce
 * il comportamento atteso del browser. Funzione pura e deterministica: nessuna rete,
 * nessun valore reale. Riferimenti: RFC 6265 e RFC 6265bis (SameSite, prefissi).
 */
export type SameSiteSetting = 'unset' | 'Strict' | 'Lax' | 'None';

export const SAME_SITE_SETTINGS: readonly SameSiteSetting[] = [
  'unset',
  'Strict',
  'Lax',
  'None',
];

export interface CookieLabConfig {
  secure: boolean;
  httpOnly: boolean;
  sameSite: SameSiteSetting;
  /** Nome con prefisso `__Host-` (richiede Secure, Path=/ e nessun Domain). */
  hostPrefix: boolean;
  /** Attributo Domain: il cookie viene inviato anche ai sottodomini. */
  domain: boolean;
}

/** Domande a cui il laboratorio risponde (ordine di presentazione). */
export const COOKIE_FACTS = [
  'crossSitePost',
  'crossSiteLink',
  'scriptRead',
  'plainHttp',
  'subdomains',
] as const;
export type CookieFactId = (typeof COOKIE_FACTS)[number];

export type CookieReason =
  | 'rejected'
  | 'sameSiteNone'
  | 'sameSiteLaxDefault'
  | 'sameSiteLax'
  | 'sameSiteStrict'
  | 'httpOnlySet'
  | 'httpOnlyMissing'
  | 'secureSet'
  | 'secureMissing'
  | 'domainSet'
  | 'hostOnly';

export interface CookieFact {
  id: CookieFactId;
  /** `true` = sì (il cookie viene inviato / è leggibile / arriva ai sottodomini). */
  value: boolean;
  reason: CookieReason;
}

export type CookieRejection = 'hostPrefixRules' | 'noneNeedsSecure';

export interface CookieLabOutcome {
  /** Header sintetico costruito (senza il prefisso `Set-Cookie:`). */
  header: string;
  accepted: boolean;
  rejection?: CookieRejection;
  facts: CookieFact[];
}

export const DEFAULT_COOKIE_CONFIG: CookieLabConfig = {
  secure: false,
  httpOnly: false,
  sameSite: 'unset',
  hostPrefix: false,
  domain: false,
};

/** Configurazioni di partenza: debole (solo cookie) e solida (tutti i controlli). */
export const COOKIE_PRESETS: Readonly<
  Record<'weak' | 'hardened', CookieLabConfig>
> = {
  weak: DEFAULT_COOKIE_CONFIG,
  hardened: {
    secure: true,
    httpOnly: true,
    sameSite: 'Strict',
    hostPrefix: true,
    domain: false,
  },
};

export function buildSetCookie(config: CookieLabConfig): string {
  const name = config.hostPrefix ? '__Host-sid' : 'sid';
  const parts = [`${name}=demo-session-0001`, 'Path=/'];
  if (config.domain) parts.push('Domain=example.test');
  if (config.secure) parts.push('Secure');
  if (config.httpOnly) parts.push('HttpOnly');
  if (config.sameSite !== 'unset') parts.push(`SameSite=${config.sameSite}`);
  return parts.join('; ');
}

export function evaluateCookie(config: CookieLabConfig): CookieLabOutcome {
  const header = buildSetCookie(config);
  const cookie = parseSetCookie(header);
  const attr = cookie.attributes;
  const secure = attr['secure'] === true;
  const httpOnly = attr['httponly'] === true;
  const hasDomain = typeof attr['domain'] === 'string';
  const sameSite =
    typeof attr['samesite'] === 'string' ? attr['samesite'].toLowerCase() : '';

  let rejection: CookieRejection | undefined;
  if (
    cookie.name.startsWith('__Host-') &&
    (!secure || hasDomain || attr['path'] !== '/')
  ) {
    rejection = 'hostPrefixRules';
  } else if (sameSite === 'none' && !secure) {
    rejection = 'noneNeedsSecure';
  }

  if (rejection) {
    return {
      header,
      accepted: false,
      rejection,
      facts: COOKIE_FACTS.map((id) => ({
        id,
        value: false,
        reason: 'rejected',
      })),
    };
  }

  const sentCrossSitePost = sameSite === 'none';
  const sentCrossSiteLink = sameSite !== 'strict';
  const sameSiteReason = (): CookieReason =>
    sameSite === 'none'
      ? 'sameSiteNone'
      : sameSite === 'lax'
        ? 'sameSiteLax'
        : sameSite === 'strict'
          ? 'sameSiteStrict'
          : 'sameSiteLaxDefault';

  return {
    header,
    accepted: true,
    facts: [
      {
        id: 'crossSitePost',
        value: sentCrossSitePost,
        reason: sameSiteReason(),
      },
      {
        id: 'crossSiteLink',
        value: sentCrossSiteLink,
        reason: sameSiteReason(),
      },
      {
        id: 'scriptRead',
        value: !httpOnly,
        reason: httpOnly ? 'httpOnlySet' : 'httpOnlyMissing',
      },
      {
        id: 'plainHttp',
        value: !secure,
        reason: secure ? 'secureSet' : 'secureMissing',
      },
      {
        id: 'subdomains',
        value: hasDomain,
        reason: hasDomain ? 'domainSet' : 'hostOnly',
      },
    ],
  };
}
