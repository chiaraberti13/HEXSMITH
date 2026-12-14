import { test, expect } from '@playwright/test';

test('web security lab: context-aware XSS verdicts, no external network', async ({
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
  await page.goto('/#/labs/websec');
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();

  const selects = page.locator('.wf-lab__controls select');
  const context = selects.nth(0);
  const payload = selects.nth(1);
  const defense = selects.nth(2);
  const predictYes = page.getByRole('radio').first();
  const compare = page.getByRole('button', { name: 'Confronta' });
  const verdict = page.locator('[data-verdict]');

  // Default: raw <script> in the HTML body executes (computed on the real output).
  await predictYes.click();
  await compare.click();
  await expect(verdict).toHaveAttribute('data-verdict', 'exec');

  // HTML-entity encoding makes the same payload inert in the HTML body.
  await defense.selectOption('html-encode');
  await compare.click();
  await expect(verdict).toHaveAttribute('data-verdict', 'safe');

  // The gem: HTML-entity encoding does NOT neutralise a javascript: URL.
  await context.selectOption('url');
  await payload.selectOption('url-scheme');
  await defense.selectOption('html-encode');
  await compare.click();
  await expect(verdict).toHaveAttribute('data-verdict', 'exec');
  await expect(verdict.locator('[data-appropriate="false"]')).toBeVisible();

  expect(external).toEqual([]);
});
