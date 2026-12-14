import { test, expect } from '@playwright/test';

test('sqli lab: structural injection verdicts, no external network', async ({
  page,
}) => {
  const external: string[] = [];
  page.on('request', (req) => {
    const u = new URL(req.url());
    if (
      u.protocol.startsWith('http') &&
      !['127.0.0.1', 'localhost'].includes(u.hostname)
    ) {
      external.push(req.url());
    }
  });
  await page.goto('/#/labs/sqli');
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();

  const selects = page.locator('.wf-lab__controls select');
  const context = selects.nth(0);
  const payload = selects.nth(1);
  const defense = selects.nth(2);
  const predictYes = page.getByRole('radio').first();
  const compare = page.getByRole('button', { name: 'Confronta' });
  const verdict = page.locator('[data-verdict]');

  // Default: a concatenated tautology changes the query structure.
  await predictYes.click();
  await compare.click();
  await expect(verdict).toHaveAttribute('data-verdict', 'inj');

  // A parameterised query binds the value as data: not injectable.
  await defense.selectOption('parameterized');
  await compare.click();
  await expect(verdict).toHaveAttribute('data-verdict', 'safe');

  // The gem: quote-escaping does nothing for a numeric parameter.
  await context.selectOption('numeric');
  await payload.selectOption('numeric-tautology');
  await defense.selectOption('escape');
  await compare.click();
  await expect(verdict).toHaveAttribute('data-verdict', 'inj');
  await expect(verdict.locator('[data-appropriate="false"]')).toBeVisible();

  expect(external).toEqual([]);
});
