import { test, expect } from '@playwright/test';

test('artifact explorer: real analysis of a synthetic file, no external network', async ({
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
  await page.goto('/#/labs/artifact');
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();

  // invoice.pdf is a PE32 → extension/signature mismatch, computed from the bytes.
  const verdict = page.locator('[data-verdict]');
  await expect(verdict).toHaveAttribute('data-verdict', 'mismatch');
  await expect(page.getByText('4d 5a', { exact: false })).toBeVisible();
  // embedded synthetic indicators surface, never fetched
  const iocs = page.locator('.wf-artifact__iocs');
  await expect(
    iocs.getByText('http://consegna-demo.example/update.bin'),
  ).toBeVisible();
  await expect(iocs.getByText('198.51.100.7')).toBeVisible();

  // redaction: defang neutralises the indicators for safe sharing
  await page.getByLabel('Redazione degli indicatori').selectOption('defang');
  await expect(
    iocs.getByText('hxxp://consegna-demo[.]example/update[.]bin'),
  ).toBeVisible();

  // a plain-text artifact: the signature cannot decide a match
  await page.getByLabel('Artefatto').selectOption('note.txt');
  await expect(verdict).toHaveAttribute('data-verdict', 'unknown');

  expect(external).toEqual([]);
});
