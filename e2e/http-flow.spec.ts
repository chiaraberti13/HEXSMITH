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
  await expect(
    page.locator('.wf-flow-compare__rows h4').filter({ hasText: 'Set-Cookie' }),
  ).toContainText('Modificato');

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
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Passo', exact: true }).click();
  await expect(
    page.locator('.wf-flow--playback [aria-current="step"]'),
  ).toContainText('Browser virtuale');
  await page.getByRole('button', { name: 'Passo', exact: true }).click();
  await expect(
    page.locator('.wf-flow--playback [aria-current="step"]'),
  ).toContainText('WAF');
  await page.getByRole('button', { name: 'Passo', exact: true }).click();
  await expect(
    page.locator('.wf-flow--playback [aria-current="step"]'),
  ).toContainText('HTTP 403');
  await expect(
    page.locator('.wf-flow--playback [data-state="skipped"]'),
  ).toContainText('non raggiunto');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.getByLabel('Velocità').selectOption('2');
  await page.getByRole('button', { name: /Browser virtuale/ }).click();
  await expect(
    page.locator('.wf-flow--playback [aria-current="step"]'),
  ).toContainText('Browser virtuale');
  await page.getByRole('button', { name: /Risposta.*HTTP 403/ }).focus();
  await page.keyboard.press('Enter');
  await expect(
    page.locator('.wf-flow--playback [aria-current="step"]'),
  ).toContainText('HTTP 403');
  await page.getByRole('tab', { name: /Confronto/ }).click();
  const comparison = page.locator('.wf-flow-compare');
  await expect(
    comparison.getByRole('region', { name: 'Debole (riferimento)' }),
  ).toContainText('HTTP 200');
  await expect(
    comparison.getByRole('region', { name: 'Configurazione corrente' }),
  ).toContainText('HTTP 403');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  expect(external).toEqual([]);
});
