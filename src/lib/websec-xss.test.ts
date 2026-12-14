import { describe, expect, it } from 'vitest';
import {
  XSS_CONTEXTS,
  XSS_DEFENSES,
  XSS_PAYLOADS,
  appropriateDefenses,
  evaluateXss,
  htmlEntityEncode,
  jsStringEscape,
  sanitizeHtml,
  validateUrl,
} from './websec-xss.ts';

describe('XSS encoders (real string transforms)', () => {
  it('HTML-entity encodes the five significant characters', () => {
    expect(htmlEntityEncode(`<a href="x" id='y'>&`)).toBe(
      '&lt;a href=&quot;x&quot; id=&#39;y&#39;&gt;&amp;',
    );
  });

  it('JS string escape neutralises quotes and angle brackets, keeps alnum', () => {
    expect(jsStringEscape('";alert(1);//')).toBe(
      '\\x22\\x3balert\\x281\\x29\\x3b\\x2f\\x2f',
    );
    expect(jsStringEscape('abc123')).toBe('abc123');
    expect(jsStringEscape('</script>')).not.toContain('<');
  });

  it('URL validation keeps http(s) and relative, blocks dangerous schemes', () => {
    expect(validateUrl('https://portal.example/x')).toBe(
      'https://portal.example/x',
    );
    expect(validateUrl('/relative/path')).toBe('/relative/path');
    expect(validateUrl('javascript:alert(1)')).toBe(
      'about:blank#blocked-scheme',
    );
    // Scheme reading ignores leading control characters, as browsers do.
    expect(validateUrl('java\tscript:alert(1)')).toBe(
      'about:blank#blocked-scheme',
    );
  });

  it('sanitizer model strips scripts and handlers, keeps formatting tags', () => {
    expect(sanitizeHtml('<script>alert(1)</script>')).toBe('');
    expect(sanitizeHtml('Mario <b>Rossi</b>')).toBe('Mario <b>Rossi</b>');
    expect(sanitizeHtml('<img src=x onerror="alert(1)">')).not.toMatch(
      /onerror/i,
    );
    expect(sanitizeHtml('<a href="javascript:alert(1)">x</a>')).not.toMatch(
      /href="javascript:/i,
    );
  });
});

describe('XSS closed model — execution truth table', () => {
  it('HTML body: raw script executes, encoding and sanitizing neutralise it', () => {
    expect(evaluateXss('html', 'none', 'script')).toMatchObject({
      executes: true,
      reason: 'exec-script',
    });
    expect(evaluateXss('html', 'html-encode', 'script')).toMatchObject({
      executes: false,
      reason: 'blocked-encode',
      appropriate: true,
    });
    expect(evaluateXss('html', 'sanitize', 'script')).toMatchObject({
      executes: false,
      reason: 'blocked-sanitize',
      appropriate: true,
    });
  });

  it('HTML body: a benign formatting payload never executes', () => {
    expect(evaluateXss('html', 'none', 'benign')).toMatchObject({
      executes: false,
      reason: 'inert',
    });
  });

  it('Attribute: a quote breakout executes; HTML-encoding is the right fix', () => {
    expect(evaluateXss('attr', 'none', 'attr-breakout')).toMatchObject({
      executes: true,
      reason: 'exec-attr',
    });
    const fixed = evaluateXss('attr', 'html-encode', 'attr-breakout');
    expect(fixed.executes).toBe(false);
    expect(fixed.appropriate).toBe(true);
    expect(fixed.encoded).not.toContain('"');
  });

  it('JS string: a quote/`</script>` breakout executes; JS-escape fixes it', () => {
    expect(evaluateXss('js', 'none', 'js-breakout')).toMatchObject({
      executes: true,
      reason: 'exec-js',
    });
    // A raw </script> also breaks the element, even via the script payload.
    expect(evaluateXss('js', 'none', 'script')).toMatchObject({
      executes: true,
      reason: 'exec-js',
    });
    const jsFixed = evaluateXss('js', 'js-encode', 'js-breakout');
    expect(jsFixed.executes).toBe(false);
    expect(jsFixed.appropriate).toBe(true);
  });

  it('JS string: HTML-encoding blocks execution but is the WRONG tool', () => {
    const wrong = evaluateXss('js', 'html-encode', 'js-breakout');
    expect(wrong.executes).toBe(false);
    expect(wrong.appropriate).toBe(false);
  });

  it('URL: a javascript: scheme executes; URL validation rejects it', () => {
    expect(evaluateXss('url', 'none', 'url-scheme')).toMatchObject({
      executes: true,
      reason: 'exec-url-scheme',
    });
    expect(evaluateXss('url', 'url-validate', 'url-scheme')).toMatchObject({
      executes: false,
      reason: 'blocked-url',
      appropriate: true,
    });
  });

  it('URL: HTML-entity encoding does NOT neutralise a javascript: URL', () => {
    const r = evaluateXss('url', 'html-encode', 'url-scheme');
    expect(r.executes).toBe(true);
    expect(r.reason).toBe('exec-url-scheme');
    expect(r.appropriate).toBe(false);
  });

  it('the "none" defense is never appropriate in any context', () => {
    for (const context of XSS_CONTEXTS) {
      expect(appropriateDefenses(context)).not.toContain('none');
    }
  });

  it('every context/defense/payload cell is deterministic and well-formed', () => {
    for (const context of XSS_CONTEXTS) {
      for (const defense of XSS_DEFENSES) {
        for (const p of XSS_PAYLOADS) {
          const a = evaluateXss(context, defense, p.id);
          const b = evaluateXss(context, defense, p.id);
          expect(a).toEqual(b);
          expect(typeof a.executes).toBe('boolean');
          expect(a.rendered).toContain(a.encoded);
        }
      }
    }
  });
});
