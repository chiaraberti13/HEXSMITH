import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { openRoute } from './helpers.ts';

/**
 * DESIGN-01: nessuna violazione WCAG 2 AA seria/critica (contrasto incluso)
 * sui flussi principali anche su viewport stretta (320 px) e nel tema chiaro,
 * non solo nel tema scuro di default coperto da `a11y.spec.ts`.
 */
const TABS = [
  '#/overview',
  '#/tools/transform',
  '#/tools/compose',
  '#/tools/context',
  '#/labs/cookie',
  '#/guide',
  '#/glossary',
  '#/assessment',
];

async function skipOnboarding(page: Page) {
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();
}

async function openTab(page: Page, hash: string) {
  await openRoute(page, hash);
}

async function scan(page: Page, label: string) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();
  const blocking = results.violations.filter(
    (v) => v.impact === 'serious' || v.impact === 'critical',
  );
  expect(
    blocking,
    `${label}: ${blocking.map((v) => `${v.id} (${v.nodes.length})`).join(', ')}`,
  ).toEqual([]);
}

test.describe('responsive + theme a11y (DESIGN-01)', () => {
  test('320px viewport, dark theme', async ({ page }) => {
    test.slow();
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/');
    await skipOnboarding(page);
    for (const tab of TABS) {
      await openTab(page, tab);
      await scan(page, `320/dark/${tab}`);
    }
  });

  test('HTTP inspector view with the request-interpretation diagram', async ({
    page,
  }) => {
    await page.goto('/');
    await skipOnboarding(page);
    await openTab(page, '#/tools/transform');
    await page.getByLabel('Operazione').selectOption('http-inspect');
    await page
      .getByLabel('Input')
      .fill('GET / HTTP/1.1\nHost: example.com\nContent-Length: 5');
    await page.getByRole('img', { name: /Interpretazione della richiesta/ });
    await scan(page, 'http-inspect/dark');
    // anche nel tema chiaro e su viewport stretta
    await page.getByRole('button', { name: 'Modalità chiara' }).click();
    await page.setViewportSize({ width: 320, height: 800 });
    await scan(page, 'http-inspect/light-320');
  });

  test('light theme at desktop and 320px', async ({ page }) => {
    // 8 tabs x 2 widths = 16 axe scans over a large DOM (104-term glossary):
    // genuinely slow on Firefox/WebKit, so grant the tripled timeout.
    test.slow();
    await page.goto('/');
    await skipOnboarding(page);
    await page.getByRole('button', { name: 'Modalità chiara' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    for (const tab of TABS) {
      await openTab(page, tab);
      await scan(page, `1280/light/${tab}`);
    }

    await page.setViewportSize({ width: 320, height: 800 });
    for (const tab of TABS) {
      await openTab(page, tab);
      await scan(page, `320/light/${tab}`);
    }
  });
});
