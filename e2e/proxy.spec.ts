import { test, expect } from '@playwright/test';

test('proxy/waf console: real signature eval, encoding bypass, no external network', async ({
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
  await page.goto('/#/labs/proxy');
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();

  const predictYes = page.getByRole('radio').first();
  const predictNo = page.getByRole('radio').nth(1);
  const compare = page.getByRole('button', { name: 'Confronta' });
  const verdict = page.locator('[data-verdict]');

  // Default: raw SQLi payload, WAF mode "raw" → blocked.
  await predictYes.click();
  await compare.click();
  await expect(verdict).toHaveAttribute('data-verdict', 'blocked');

  // The same payload percent-encoded bypasses the naive WAF (the gem).
  await page.getByRole('button', { name: 'SQLi codificato' }).click();
  await predictNo.click();
  await compare.click();
  await expect(verdict).toHaveAttribute('data-verdict', 'bypass');
  await expect(verdict.locator('[data-flag="bypass"]')).toBeVisible();

  expect(external).toEqual([]);
});
