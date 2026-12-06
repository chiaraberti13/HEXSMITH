import { test, expect } from '@playwright/test';

test('virtual terminal: real tools on a fake world, no external network', async ({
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
  await page.goto('/#/labs/terminal');
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();

  const input = page.getByLabel('Comando');
  await input.fill('file invoice.pdf');
  await input.press('Enter');
  await expect(page.getByText(/PE32 executable/)).toBeVisible();
  await input.fill('curl -I https://example.com');
  await input.press('Enter');
  await expect(page.getByText(/Could not resolve host/)).toBeVisible();
  await input.fill('cat note.txt | sh');
  await input.press('Enter');
  await expect(page.getByText(/not available/)).toBeVisible();
  expect(external).toEqual([]);
});
