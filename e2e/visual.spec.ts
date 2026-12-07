import { test, expect } from '@playwright/test';

/**
 * Visual regression baseline (DS-04): Light/Dark × IT/EN on the main routes, desktop and
 * mobile. Opt-in and Chromium-only, because pixel output depends on browser build and OS:
 *   pnpm test:visual           compare with the committed baseline
 *   pnpm test:visual:update    regenerate it after an intentional visual change
 * A diff is a prompt to look at the change, never to silence it.
 */
test.skip(
  ({ browserName }) => browserName !== 'chromium' || !process.env['VISUAL'],
  'visual baseline runs only with VISUAL=1 on Chromium',
);

const DESKTOP = [
  'overview',
  'labs/flow',
  'labs/terminal',
  'simulations',
  'assessment',
];
const MOBILE = ['overview', 'labs/flow', 'labs/terminal', 'tools/payloads'];

for (const theme of ['dark', 'light'] as const) {
  for (const lang of ['it', 'en'] as const) {
    test.describe(`${theme} ${lang}`, () => {
      test.use({ colorScheme: theme });
      test.beforeEach(async ({ page }) => {
        await page.addInitScript(
          ([t, l]) => {
            localStorage.setItem('ds-theme', t!);
            localStorage.setItem(
              'hexsmith-preferences',
              JSON.stringify({
                state: {
                  lang: l,
                  onboardingSeen: true,
                  assessment: {},
                  mode: 'guided',
                },
                version: 0,
              }),
            );
          },
          [theme, lang],
        );
      });
      for (const [size, routes] of [
        [{ width: 1280, height: 800 }, DESKTOP],
        [{ width: 390, height: 844 }, MOBILE],
      ] as const) {
        for (const route of routes) {
          test(`${route} @${size.width}`, async ({ page }) => {
            await page.setViewportSize(size);
            await page.goto(`/#/${route}`);
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(150);
            await expect(page).toHaveScreenshot(
              `${theme}-${lang}-${size.width}-${route.replace('/', '_')}.png`,
              {
                fullPage: true,
                maxDiffPixelRatio: 0.002,
                animations: 'disabled',
              },
            );
          });
        }
      }
    });
  }
}
