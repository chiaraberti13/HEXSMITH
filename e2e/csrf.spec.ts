import { test, expect } from '@playwright/test';

test('csrf lab: ambient-authority verdicts, no external network', async ({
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
  await page.goto('/#/labs/csrf');
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();

  const selects = page.locator('.wf-lab__controls select');
  const vector = selects.nth(1);
  const defense = selects.nth(2);
  const predictYes = page.getByRole('radio').first();
  const predictNo = page.getByRole('radio').nth(1);
  const compare = page.getByRole('button', { name: 'Confronta' });
  const verdict = page.locator('[data-verdict]');

  // Default: cross-site form POST, no defense → vulnerable.
  await predictYes.click();
  await compare.click();
  await expect(verdict).toHaveAttribute('data-verdict', 'vuln');

  // A CSRF token rejects the forged request.
  await defense.selectOption('csrf-token');
  await predictNo.click();
  await compare.click();
  await expect(verdict).toHaveAttribute('data-verdict', 'safe');

  // The gem: SameSite=Lax leaves a top-level GET state change exposed.
  await vector.selectOption('link-get');
  await defense.selectOption('samesite-lax');
  await predictYes.click();
  await compare.click();
  await expect(verdict).toHaveAttribute('data-verdict', 'vuln');
  await expect(verdict.locator('[data-appropriate="false"]')).toBeVisible();

  expect(external).toEqual([]);
});
