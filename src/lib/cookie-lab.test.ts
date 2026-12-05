import { describe, expect, it } from 'vitest';
import {
  COOKIE_FACTS,
  COOKIE_PRESETS,
  DEFAULT_COOKIE_CONFIG,
  buildSetCookie,
  evaluateCookie,
  type CookieFactId,
} from './cookie-lab.ts';

const fact = (config = DEFAULT_COOKIE_CONFIG, id: CookieFactId) =>
  evaluateCookie(config).facts.find((f) => f.id === id)!;

describe('cookie lab engine', () => {
  it('builds a synthetic Set-Cookie value from the chosen attributes', () => {
    expect(buildSetCookie(DEFAULT_COOKIE_CONFIG)).toBe(
      'sid=demo-session-0001; Path=/',
    );
    expect(buildSetCookie(COOKIE_PRESETS.hardened)).toBe(
      '__Host-sid=demo-session-0001; Path=/; Secure; HttpOnly; SameSite=Strict',
    );
  });

  it('reports every question for every configuration', () => {
    for (const config of Object.values(COOKIE_PRESETS)) {
      expect(evaluateCookie(config).facts.map((f) => f.id)).toEqual([
        ...COOKIE_FACTS,
      ]);
    }
  });

  it('the weak preset is readable by script, sent over HTTP and Lax by default', () => {
    expect(fact(COOKIE_PRESETS.weak, 'scriptRead').value).toBe(true);
    expect(fact(COOKIE_PRESETS.weak, 'plainHttp').value).toBe(true);
    expect(fact(COOKIE_PRESETS.weak, 'crossSiteLink')).toMatchObject({
      value: true,
      reason: 'sameSiteLaxDefault',
    });
    expect(fact(COOKIE_PRESETS.weak, 'crossSitePost').value).toBe(false);
  });

  it('the hardened preset blocks script reads, plain HTTP and cross-site sending', () => {
    const outcome = evaluateCookie(COOKIE_PRESETS.hardened);
    expect(outcome.accepted).toBe(true);
    expect(outcome.facts.every((f) => f.value === false)).toBe(true);
  });

  it('SameSite=Strict withholds the cookie even on a cross-site link; Lax allows it', () => {
    const base = { ...DEFAULT_COOKIE_CONFIG };
    expect(fact({ ...base, sameSite: 'Strict' }, 'crossSiteLink').value).toBe(
      false,
    );
    expect(fact({ ...base, sameSite: 'Lax' }, 'crossSiteLink').value).toBe(
      true,
    );
    expect(fact({ ...base, sameSite: 'Lax' }, 'crossSitePost').value).toBe(
      false,
    );
  });

  it('SameSite=None sends the cookie cross-site but only when Secure is set', () => {
    const none = { ...DEFAULT_COOKIE_CONFIG, sameSite: 'None' as const };
    const rejected = evaluateCookie(none);
    expect(rejected.accepted).toBe(false);
    expect(rejected.rejection).toBe('noneNeedsSecure');
    const ok = evaluateCookie({ ...none, secure: true });
    expect(ok.accepted).toBe(true);
    expect(fact({ ...none, secure: true }, 'crossSitePost').value).toBe(true);
  });

  it('__Host- is rejected without Secure or with a Domain attribute', () => {
    const host = { ...DEFAULT_COOKIE_CONFIG, hostPrefix: true };
    expect(evaluateCookie(host).rejection).toBe('hostPrefixRules');
    expect(
      evaluateCookie({ ...host, secure: true, domain: true }).rejection,
    ).toBe('hostPrefixRules');
    expect(evaluateCookie({ ...host, secure: true }).accepted).toBe(true);
  });

  it('a Domain attribute shares the cookie with subdomains', () => {
    expect(
      fact({ ...DEFAULT_COOKIE_CONFIG, domain: true }, 'subdomains').value,
    ).toBe(true);
    expect(fact(DEFAULT_COOKIE_CONFIG, 'subdomains').value).toBe(false);
  });
});
