import { describe, expect, it } from 'vitest';
import { evaluateHttpLab } from './http-lab.ts';

describe('HTTP Host lab', () => {
  it('derives warnings from the actual request inspector', () => {
    expect(evaluateHttpLab('single').flagged).toBe(false);
    expect(evaluateHttpLab('missing').warning).toBe('report.http.hostMissing');
    expect(evaluateHttpLab('duplicate').warning).toBe(
      'report.http.hostDuplicate',
    );
  });
});
