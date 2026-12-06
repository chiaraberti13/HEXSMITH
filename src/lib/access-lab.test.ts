import { describe, expect, it } from 'vitest';
import {
  ACCESS_POLICIES,
  evaluateAccess,
  isBrokenAccess,
} from './access-lab.ts';

const bobReadsAlice = { userId: 'u-bob', invoiceId: 1001 };

describe('access-control lab', () => {
  it('ui-only discloses to anyone, even without a session', () => {
    const d = evaluateAccess('ui-only', { userId: null, invoiceId: 1001 });
    expect(d.status).toBe(200);
    expect(isBrokenAccess(d)).toBe(true);
  });
  it('authn-only blocks anonymous callers but not other users (IDOR)', () => {
    expect(
      evaluateAccess('authn-only', { userId: null, invoiceId: 1001 }).status,
    ).toBe(401);
    const d = evaluateAccess('authn-only', bobReadsAlice);
    expect(d.status).toBe(200);
    expect(isBrokenAccess(d)).toBe(true);
  });
  it('ownership denies another user and allows owner and admin', () => {
    expect(evaluateAccess('ownership', bobReadsAlice)).toMatchObject({
      status: 403,
      disclosed: false,
    });
    expect(
      evaluateAccess('ownership', { userId: 'u-alice', invoiceId: 1001 }),
    ).toMatchObject({ status: 200, reason: 'owner' });
    expect(
      evaluateAccess('ownership', { userId: 'u-admin', invoiceId: 1001 }),
    ).toMatchObject({ status: 200, reason: 'admin' });
  });
  it('unknown objects return 404 under every policy', () => {
    for (const p of ACCESS_POLICIES) {
      expect(
        evaluateAccess(p, { userId: 'u-alice', invoiceId: 9 }).status,
      ).toBe(404);
    }
  });
  it('only the ownership policy never breaks access', () => {
    for (const user of [null, 'u-alice', 'u-bob', 'u-admin']) {
      for (const invoiceId of [1001, 1002]) {
        expect(
          isBrokenAccess(
            evaluateAccess('ownership', { userId: user, invoiceId }),
          ),
        ).toBe(false);
      }
    }
  });
});
