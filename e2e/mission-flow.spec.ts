import { expect, test } from '@playwright/test';

test('mission requires real local evidence before decision, and the manual is interactive', async ({
  page,
}) => {
  const external: string[] = [];
  page.on('request', (req) => {
    const url = new URL(req.url());
    if (
      !['127.0.0.1', 'localhost'].includes(url.hostname) &&
      url.protocol.startsWith('http')
    )
      external.push(req.url());
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/simulations/jwt');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('button', { name: 'Missione', exact: true }).click();
  await expect(
    page.getByText('Esegui il caso per ottenere le evidenze.'),
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Verifica giudizio' }),
  ).toHaveCount(0);
  await page.getByRole('button', { name: 'Simula', exact: true }).click();
  await expect(
    page.getByRole('button', { name: 'Verifica giudizio' }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Verifica giudizio' }),
  ).toBeDisabled();
  await page.getByRole('button', { name: 'Corretto', exact: true }).click();
  await page.getByRole('button', { name: 'Verifica giudizio' }).click();
  await expect(page.locator('.wf-mission__feedback')).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.goto('/#/guide/jwt');
  const flow = page.getByRole('region', { name: 'Leggere e validare un JWT' });
  await expect(flow).toBeVisible();
  await flow.getByRole('button', { name: 'Firma' }).click();
  await expect(flow.getByRole('status')).toContainText(
    'La firma va verificata',
  );
  expect(external).toEqual([]);
});
