import { test, expect } from '@playwright/test';

// HS-G01: virtual browser -> simulated server -> inspector, no real network.
test('HTTP flow lab: change policy, compare, annotate, report', async ({
  page,
}) => {
  const external: string[] = [];
  page.on('request', (req) => {
    const url = new URL(req.url());
    if (
      !['127.0.0.1', 'localhost'].includes(url.hostname) &&
      url.protocol.startsWith('http')
    ) {
      external.push(req.url());
    }
  });
  await page.goto('/#/labs/flow');
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();

  await expect(page.getByText('Set-Cookie').first()).toBeVisible();
  await page.getByRole('button', { name: 'Configurazione rafforzata' }).click();
  await page.getByRole('tab', { name: /Confronto/ }).click();
  await expect(page.getByText(/~ Set-Cookie/)).toBeVisible();

  await page
    .getByRole('button', { name: 'Aggiungi al taccuino come fatto' })
    .first()
    .click();
  await page.getByRole('tab', { name: /Taccuino/ }).click();
  await expect(page.getByText('Fatti osservati')).toBeVisible();

  await page.getByRole('radio', { name: /GET \/search/ }).check();
  await page.getByLabel('WAF simulato').selectOption('block');
  await expect(page.getByText('non raggiunto')).toBeVisible();
  expect(external).toEqual([]);
});
