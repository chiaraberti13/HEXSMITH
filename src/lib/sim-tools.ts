import { textToBytes } from '../core/index.ts';
import type { Servers, Workspace } from './vterm.ts';

/**
 * Real-tool counterpart of a simulation case (QA-FORM-02). A case runs a Hexsmith
 * operation on a synthetic input; where a genuine command-line tool does the same
 * job (`sha256sum`, `md5sum`, `base64 -d`), this returns the exact command and an
 * isolated one-file workspace so the user can reproduce the result in the virtual
 * terminal. The file holds the input verbatim, with no trailing newline (as made by
 * `printf '%s'`), so the digests are comparable with the operation's output.
 * Everything stays in the closed fake world: no network, no persistence.
 */
export interface RealTool {
  command: string;
  /** Event the real command emits when it ran on the case's target (objective tracking). */
  objective: string;
  fileName: string;
  workspace: Workspace;
  /** Synthetic servers answering `curl` for header-based cases. */
  servers?: Servers;
}

const COMMAND_BY_OP: Readonly<Record<string, (file: string) => string>> = {
  'sha-256': (f) => `sha256sum ${f}`,
  md5: (f) => `md5sum ${f}`,
  'base64-decode': (f) => `base64 -d ${f}`,
  'jwt-inspect': (f) => `jwt decode ${f}`,
};

const CASE_HOST = 'case.example';

/** Header-based cases: a synthetic server returns exactly the case's header(s). */
function headerTool(opId: string, input: string): RealTool | null {
  const headerName: Record<string, string> = {
    'cookie-inspect': 'Set-Cookie',
    'csp-analyze': 'Content-Security-Policy',
  };
  const url = `https://${CASE_HOST}/`;
  const name = headerName[opId];
  if (name) {
    return {
      command: `curl -i ${url}`,
      objective: `curl:${CASE_HOST}`,
      fileName: '',
      workspace: {},
      servers: {
        [CASE_HOST]: { status: 200, headers: [[name, input.trim()]] },
      },
    };
  }
  if (opId === 'cors-analyze') {
    const lines = input.split('\n').map((l) => l.trim());
    const origin = lines
      .find((l) => /^origin:/i.test(l))
      ?.replace(/^origin:\s*/i, '');
    const response = lines
      .filter((l) => l && !/^origin:/i.test(l))
      .map((l): [string, string] => {
        const at = l.indexOf(':');
        return [l.slice(0, at).trim(), l.slice(at + 1).trim()];
      });
    return {
      command: origin
        ? `curl -i -H 'Origin: ${origin}' https://${CASE_HOST}/api`
        : `curl -i https://${CASE_HOST}/api`,
      objective: `curl:${CASE_HOST}`,
      fileName: '',
      workspace: {},
      servers: { [CASE_HOST]: { status: 200, headers: response } },
    };
  }
  return null;
}

export function realToolFor(opId: string, input: string): RealTool | null {
  const header = headerTool(opId, input);
  if (header) return header;
  const build = COMMAND_BY_OP[opId];
  if (!build) return null;
  const fileName = opId === 'jwt-inspect' ? 'token.jwt' : 'case.txt';
  const command = build(fileName);
  const tool = command.split(' ')[0] ?? '';
  return {
    command,
    objective: `${tool}:${fileName}`,
    fileName,
    workspace: { [fileName]: textToBytes(input) },
  };
}
