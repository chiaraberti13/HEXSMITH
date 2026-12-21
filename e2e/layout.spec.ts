import { test, expect } from '@playwright/test';

/**
 * Cross-browser layout gate (runs on every project, so Firefox and WebKit in CI):
 * no horizontal document overflow and no interactive control outside the viewport
 * (scrollable containers excepted) on every route, at the narrow widths where the
 * 2026-12-07 UI audit found defects. See docs/AUDIT_UI_UX.md.
 */
const ROUTES = [
  'overview',
  'guide',
  'practice',
  'practice/tools',
  'practice/labs',
  'practice/simulations',
  'tools/transform',
  'tools/compose',
  'tools/context',
  'tools/payloads',
  'tools/regex',
  'labs/cookie',
  'labs/http',
  'labs/hashing',
  'labs/hmac',
  'labs/flow',
  'labs/terminal',
  'labs/access',
  'labs/artifact',
  'labs/websec',
  'labs/sqli',
  'labs/csrf',
  'labs/traffic',
  'labs/proxy',
  'labs/playground',
  'simulations',
  'simulations/hashing',
  'simulations/cors',
  'glossary',
  'assessment',
];
const WIDTHS = [320, 390, 768, 1280];

test('no horizontal overflow or off-screen controls on any route', async ({
  page,
}) => {
  test.setTimeout(120_000);
  await page.addInitScript(() => {
    localStorage.setItem(
      'hexsmith-preferences',
      JSON.stringify({
        state: {
          lang: 'it',
          onboardingSeen: true,
          assessment: {},
          mode: 'guided',
        },
        version: 0,
      }),
    );
  });
  const failures: string[] = [];
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ROUTES) {
      await page.goto(`/#/${route}`);
      await page.waitForSelector('main, [role="tabpanel"], .ds-header');
      const result = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const inScrollable = (el: Element) => {
          for (let p = el.parentElement; p; p = p.parentElement) {
            const s = getComputedStyle(p);
            if (
              /(auto|scroll)/.test(s.overflowX) &&
              p.scrollWidth > p.clientWidth
            )
              return true;
          }
          return false;
        };
        const off: string[] = [];
        for (const el of document.querySelectorAll(
          'button, a[href], input:not([type=hidden]), select, textarea, [role=tab]',
        )) {
          const r = el.getBoundingClientRect();
          const s = getComputedStyle(el);
          if (
            s.display === 'none' ||
            s.visibility === 'hidden' ||
            r.width === 0
          )
            continue;
          if ((r.right > vw + 1 || r.left < -1) && !inScrollable(el)) {
            off.push(
              (el.textContent || el.getAttribute('aria-label') || el.tagName)
                .trim()
                .slice(0, 30),
            );
          }
        }
        const wide: string[] = [];
        for (const el of document.querySelectorAll('body *')) {
          const r = el.getBoundingClientRect();
          if (
            r.width > 0 &&
            r.right > vw + 1 &&
            !el.closest('.ds-dialog-root') &&
            !inScrollable(el)
          ) {
            wide.push(
              `${el.tagName.toLowerCase()}.${String(el.getAttribute('class') ?? '').split(' ')[0]}(${Math.round(r.right - vw)})`,
            );
          }
          if (
            el.scrollWidth > el.clientWidth + 1 &&
            el.clientWidth > 0 &&
            !el.closest('.ds-dialog-root') &&
            getComputedStyle(el).overflowX !== 'x-never'
          ) {
            wide.push(
              `inner:${el.tagName.toLowerCase()}[${getComputedStyle(el).overflowX}].${String(el.getAttribute('class') ?? '').split(' ')[0]}(sw${el.scrollWidth}/cw${el.clientWidth})`,
            );
          }
          const parent = el.parentElement;
          if (parent && !el.closest('.ds-dialog-root')) {
            const pr = parent.getBoundingClientRect();
            if (r.width > 0 && r.right > pr.right + 1 && pr.width > 0) {
              wide.push(
                `child:${el.tagName.toLowerCase()}.${String(el.getAttribute('class') ?? '').split(' ')[0]}(w${Math.round(r.width)}>${Math.round(pr.width)})`,
              );
            }
          }
          if (wide.length >= 10) break;
        }
        const walker = document.createTreeWalker(
          document.body,
          NodeFilter.SHOW_TEXT,
        );
        for (
          let n = walker.nextNode();
          n && wide.length < 14;
          n = walker.nextNode()
        ) {
          const parent = n.parentElement;
          if (!parent || parent.closest('.ds-dialog-root')) continue;
          const text = (n.textContent ?? '').trim();
          if (!text) continue;
          const range = document.createRange();
          range.selectNodeContents(n);
          const rr = range.getBoundingClientRect();
          if (rr.width > 0 && rr.right > vw + 1) {
            wide.push(
              `text:${parent.tagName.toLowerCase()}.${String(parent.getAttribute('class') ?? '').split(' ')[0]}(${Math.round(rr.right - vw)}:"${text.slice(0, 24)}")`,
            );
          }
        }
        return {
          overflow: document.documentElement.scrollWidth - vw,
          off,
          wide,
        };
      });
      if (result.overflow > 0)
        failures.push(
          `${width}px ${route}: document overflows by ${result.overflow}px [${result.wide.join(' ')}]`,
        );
      if (result.off.length)
        failures.push(
          `${width}px ${route}: off-screen ${result.off.join(', ')}`,
        );
    }
  }
  expect(failures).toEqual([]);
});
