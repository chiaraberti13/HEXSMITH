import { test, expect } from '@playwright/test';

test('traffic inspector: real dissection, host leak, no external network', async ({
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
  await page.goto('/#/labs/traffic');
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();

  // The ClientHello SNI is decoded from the capture bytes.
  await page.getByRole('button', { name: /TLS ClientHello/ }).click();
  await expect(
    page.getByRole('heading', { name: 'Dettaglio del frame' }),
  ).toBeVisible();
  await expect(page.getByText('portal.example').first()).toBeVisible();

  // The encrypted Application Data record is opaque.
  await page.getByRole('button', { name: /TLS Application Data/ }).click();
  await expect(page.getByRole('note')).toHaveAttribute('data-opaque', 'true');

  // The HTTPS payload is not readable from the capture (predict No → correct).
  await page.getByRole('radio').nth(1).click();
  await page.getByRole('button', { name: 'Confronta' }).click();
  await expect(page.locator('[data-verdict]')).toHaveAttribute(
    'data-verdict',
    'opaque',
  );

  expect(external).toEqual([]);
});
