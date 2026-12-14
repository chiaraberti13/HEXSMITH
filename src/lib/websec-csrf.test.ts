import { describe, expect, it } from 'vitest';
import {
  CSRF_DEFENSES,
  CSRF_ORIGINS,
  CSRF_VECTORS,
  evaluateCsrf,
  recommendedDefenses,
} from './websec-csrf.ts';

describe('CSRF closed model', () => {
  it('a cross-site request with no defense is honoured (vulnerable)', () => {
    expect(evaluateCsrf('cross-site', 'form-post', 'none')).toMatchObject({
      cookieAttached: true,
      serverAccepts: true,
      honored: true,
      vulnerable: true,
      reason: 'vulnerable-no-defense',
    });
  });

  it('a same-site request is the app working normally, not a CSRF', () => {
    const r = evaluateCsrf('same-site', 'form-post', 'none');
    expect(r.honored).toBe(true);
    expect(r.vulnerable).toBe(false);
    expect(r.reason).toBe('legit-same-site');
  });

  it('a synchroniser token rejects the forged request (cookie still attached)', () => {
    const r = evaluateCsrf('cross-site', 'form-post', 'csrf-token');
    expect(r.cookieAttached).toBe(true);
    expect(r.serverAccepts).toBe(false);
    expect(r.vulnerable).toBe(false);
    expect(r.reason).toBe('blocked-token');
  });

  it('an Origin check rejects the cross-site request', () => {
    expect(
      evaluateCsrf('cross-site', 'link-get', 'origin-check'),
    ).toMatchObject({ vulnerable: false, reason: 'blocked-origin' });
  });

  it('SameSite=Strict withholds the cookie on any cross-site request', () => {
    for (const vector of CSRF_VECTORS) {
      const r = evaluateCsrf('cross-site', vector, 'samesite-strict');
      expect(r.cookieAttached).toBe(false);
      expect(r.vulnerable).toBe(false);
      expect(r.reason).toBe('blocked-samesite');
    }
  });

  it('SameSite=Lax blocks a cross-site POST but NOT a top-level GET (the gem)', () => {
    const post = evaluateCsrf('cross-site', 'form-post', 'samesite-lax');
    expect(post.cookieAttached).toBe(false);
    expect(post.vulnerable).toBe(false);

    const get = evaluateCsrf('cross-site', 'link-get', 'samesite-lax');
    expect(get.cookieAttached).toBe(true);
    expect(get.honored).toBe(true);
    expect(get.vulnerable).toBe(true);
    expect(get.reason).toBe('vulnerable-lax-get-gap');
    // Lax blocked the POST here but is still not a robust choice.
    expect(get.appropriate).toBe(false);
    expect(post.appropriate).toBe(false);
  });

  it('token, Origin check and Strict are the robust defenses', () => {
    expect(recommendedDefenses()).toEqual([
      'csrf-token',
      'origin-check',
      'samesite-strict',
    ]);
    expect(recommendedDefenses()).not.toContain('none');
    expect(recommendedDefenses()).not.toContain('samesite-lax');
  });

  it('every origin/vector/defense cell is deterministic and consistent', () => {
    for (const origin of CSRF_ORIGINS) {
      for (const vector of CSRF_VECTORS) {
        for (const defense of CSRF_DEFENSES) {
          const a = evaluateCsrf(origin, vector, defense);
          const b = evaluateCsrf(origin, vector, defense);
          expect(a).toEqual(b);
          expect(a.honored).toBe(a.cookieAttached && a.serverAccepts);
          expect(a.vulnerable).toBe(origin === 'cross-site' && a.honored);
        }
      }
    }
  });
});
