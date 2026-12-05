import { httpRequestReport, parseHttpRequest } from './http.ts';

export type HostMode = 'single' | 'missing' | 'duplicate';

export function evaluateHttpLab(host: HostMode) {
  const request = ['GET /account HTTP/1.1'];
  if (host !== 'missing') request.push('Host: portal.example');
  if (host === 'duplicate') request.push('Host: other.example');
  const input = request.join('\n');
  const report = httpRequestReport(parseHttpRequest(input));
  const warning = report.fields.find((field) => field.severity === 'warn');
  return { input, warning: warning?.valueKey, flagged: Boolean(warning) };
}
