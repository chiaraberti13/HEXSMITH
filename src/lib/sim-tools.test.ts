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
  it('has no real-tool counterpart for a raw request without a response', () => {
    expect(realToolFor('http-inspect', 'GET / HTTP/1.1')).toBeNull();
  });

  it('serves cookie and CSP cases as the header a real curl -i would show', async () => {
    for (const [opId, header] of [
      ['cookie-inspect', 'set-cookie'],
      ['csp-analyze', 'content-security-policy'],
    ] as const) {
      for (const c of cases.filter((x) => x.opId === opId)) {
        const tool = realToolFor(c.opId, c.input)!;
        expect(tool.command, c.id).toMatch(
          /^curl -i https:\/\/case\.example\/$/,
        );
        const out = await runCommand(
          tool.command,
          tool.workspace,
          tool.servers,
        );
        expect(out.lines[0], c.id).toBe('HTTP/2 200');
        expect(out.lines, c.id).toContain(`${header}: ${c.input.trim()}`);
      }
    }
  });

  it('replays the CORS cases with the Origin the case sends and the headers it receives', async () => {
    const corsCases = cases.filter((x) => x.opId === 'cors-analyze');
    expect(corsCases.length).toBeGreaterThan(0);
    for (const c of corsCases) {
      const tool = realToolFor(c.opId, c.input)!;
      const origin = /^origin:\s*(.+)$/im.exec(c.input)?.[1]?.trim();
      if (origin)
        expect(tool.command, c.id).toContain(`-H 'Origin: ${origin}'`);
      const out = await runCommand(tool.command, tool.workspace, tool.servers);
      for (const line of c.input.split('\n')) {
        if (/^origin:/i.test(line.trim()) || !line.trim()) continue;
        const [name, ...rest] = line.split(':');
        expect(out.lines, c.id).toContain(
          `${name!.trim().toLowerCase()}: ${rest.join(':').trim()}`,
        );
      }
    }
  });

  it('keeps unknown hosts unresolvable even when a case server exists', async () => {
    const tool = realToolFor('cookie-inspect', 'a=1')!;
    const out = await runCommand(
      'curl -i https://other.example/',
      tool.workspace,
      tool.servers,
    );
    expect(out.lines[0]).toMatch(/Could not resolve host/);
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

  it('declares an objective that the real command itself emits (no button can fake it)', async () => {
    const mapped = cases.filter((c) => realToolFor(c.opId, c.input));
    expect(mapped.length).toBeGreaterThanOrEqual(10);
    for (const c of mapped) {
      const tool = realToolFor(c.opId, c.input)!;
      const out = await runCommand(tool.command, tool.workspace, tool.servers);
      expect(out.events, c.id).toContain(tool.objective);
      // A different command on the same world does not reach the objective.
      const other = await runCommand('ls', tool.workspace, tool.servers);
      expect(other.events, c.id).not.toContain(tool.objective);
    }
  });
});
