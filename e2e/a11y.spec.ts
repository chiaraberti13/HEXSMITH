import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { openRoute } from './helpers.ts';

const VIEWS: Array<[string, string]> = [
  ['overview', '#/overview'],
  ['practice catalog', '#/practice'],
  ['tools catalog', '#/practice/tools'],
  ['labs catalog', '#/practice/labs'],
  ['simulations catalog', '#/practice/simulations'],
  ['transform', '#/tools/transform'],
  ['compose', '#/tools/compose'],
  ['context', '#/tools/context'],
  ['payloads', '#/tools/payloads'],
  ['regex', '#/tools/regex'],
  ['cookie lab', '#/labs/cookie'],
  ['http flow lab', '#/labs/flow'],
  ['virtual terminal', '#/labs/terminal'],
  ['access lab', '#/labs/access'],
  ['artifact explorer', '#/labs/artifact'],
  ['web security lab', '#/labs/websec'],
  ['sqli lab', '#/labs/sqli'],
  ['csrf lab', '#/labs/csrf'],
  ['traffic inspector', '#/labs/traffic'],
  ['proxy waf console', '#/labs/proxy'],
  ['playground', '#/labs/playground'],
  ['simulations', '#/simulations'],
  ['simulation with real tool', '#/simulations/hashing'],
  ['simulation with curl', '#/simulations/cors'],
  ['guide', '#/guide'],
  ['glossary', '#/glossary'],
  ['assessment', '#/assessment'],
];

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();
});

for (const [name, hash] of VIEWS) {
  test(`no serious or critical WCAG 2 AA violations: ${name}`, async ({
    page,
  }) => {
    await openRoute(page, hash);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    const blocking = results.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    );
    expect(
      blocking,
      blocking.map((v) => `${v.id} (${v.nodes.length})`).join(', '),
    ).toEqual([]);
  });
}
