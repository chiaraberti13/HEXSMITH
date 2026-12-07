import { textToBytes } from '../core/index.ts';
import type { Workspace } from './vterm.ts';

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
  fileName: string;
  workspace: Workspace;
}

const COMMAND_BY_OP: Readonly<Record<string, (file: string) => string>> = {
  'sha-256': (f) => `sha256sum ${f}`,
  md5: (f) => `md5sum ${f}`,
  'base64-decode': (f) => `base64 -d ${f}`,
  'jwt-inspect': (f) => `jwt decode ${f}`,
};

export function realToolFor(opId: string, input: string): RealTool | null {
  const build = COMMAND_BY_OP[opId];
  if (!build) return null;
  const fileName = opId === 'jwt-inspect' ? 'token.jwt' : 'case.txt';
  return {
    command: build(fileName),
    fileName,
    workspace: { [fileName]: textToBytes(input) },
  };
}
