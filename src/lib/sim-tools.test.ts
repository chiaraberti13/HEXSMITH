import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { SIMULATIONS } from '../content/simulations.ts';
import { realToolFor } from './sim-tools.ts';
import { runCommand } from './vterm.ts';

const cases = SIMULATIONS.flatMap((s) => s.cases);
const run = async (opId: string, input: string) => {
  const tool = realToolFor(opId, input);
  expect(tool, opId).not.toBeNull();
  return runCommand(tool!.command, tool!.workspace);
};

describe('realToolFor (QA-FORM-02)', () => {
  it('has no real-tool counterpart for analyzers without a genuine CLI', () => {
    expect(realToolFor('cors-analyze', 'x')).toBeNull();
    expect(realToolFor('cookie-inspect', 'x')).toBeNull();
  });

  it('reproduces every SHA-256 / MD5 case with sha256sum / md5sum, matching an independent digest', async () => {
    const hashed = cases.filter(
      (c) => c.opId === 'sha-256' || c.opId === 'md5',
    );
    expect(hashed.length).toBeGreaterThan(0);
    for (const c of hashed) {
      const algo = c.opId === 'md5' ? 'md5' : 'sha256';
      const result = await run(c.opId, c.input);
      const expected = createHash(algo).update(c.input).digest('hex');
      expect(result.lines[0], c.id).toBe(`${expected}  case.txt`);
    }
  });

  it('reproduces every Base64 decode case with base64 -d', async () => {
    for (const c of cases.filter((x) => x.opId === 'base64-decode')) {
      const result = await run(c.opId, c.input);
      expect(result.lines.join('\n'), c.id).toBe(
        Buffer.from(c.input.trim(), 'base64').toString('utf8'),
      );
    }
  });

  it('decodes every JWT case without claiming the signature was verified', async () => {
    for (const c of cases.filter((x) => x.opId === 'jwt-inspect')) {
      const result = await run(c.opId, c.input);
      const payload = JSON.parse(
        Buffer.from(c.input.split('.')[1]!, 'base64url').toString('utf8'),
      );
      expect(result.lines.join('\n'), c.id).toContain(JSON.stringify(payload));
      expect(result.lines.join('\n')).toMatch(/NOT verified/);
    }
  });

  it('keeps the workspace isolated: only the case file is visible', async () => {
    const tool = realToolFor('sha-256', 'abc')!;
    const ls = await runCommand('ls', tool.workspace);
    expect(ls.lines).toHaveLength(1);
    expect(ls.lines[0]).toContain('case.txt');
    expect(
      (await runCommand('cat invoice.pdf', tool.workspace)).lines[0],
    ).toMatch(/No such file/);
  });
});
