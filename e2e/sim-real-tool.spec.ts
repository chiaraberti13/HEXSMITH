import { test, expect } from '@playwright/test';

test('simulation: the same check runs with the real tool, matching the operation, no external network', async ({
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
  await page.goto('/#/simulations/hashing');
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();

  const panel = page.getByRole('region', {
    name: 'Stessa verifica con lo strumento reale',
  });
  await expect(panel).toBeVisible();

  // The simulated panel computes the digest with the catalogue operation...
  const simOutput = (await page.locator('.wf-term__out').first().innerText())
    .trim()
    .toLowerCase();
  const digest = simOutput.match(/[0-9a-f]{64}|[0-9a-f]{32}/)?.[0];
  expect(digest, 'digest shown by the simulation').toBeTruthy();

  // ...and the isolated real-tool terminal reproduces it with sha256sum/md5sum.
  const input = panel.getByLabel('Comando');
  await expect(input).toHaveValue(/^(sha256sum|md5sum) case\.txt$/);
  // The objective is reached only by running the real command, not by opening the panel.
  await expect(panel.locator('[data-reached]')).toHaveAttribute(
    'data-reached',
    'false',
  );
  await input.press('Enter');
  await expect(panel.locator('[data-reached]')).toHaveAttribute(
    'data-reached',
    'true',
  );
  await expect(panel.locator('.wf-vterm__out')).toContainText(digest!);
  await expect(panel.locator('.wf-vterm__out')).toContainText('case.txt');

  // The workspace is isolated: nothing but the case file is visible.
  await input.fill('cat invoice.pdf');
  await input.press('Enter');
  await expect(panel).toContainText('No such file or directory');
  expect(external).toEqual([]);
});

test('simulation: header cases are replayed with curl -i against a synthetic server', async ({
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
  await page.goto('/#/simulations/cookie');
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();

  const panel = page.getByRole('region', {
    name: 'Stessa verifica con lo strumento reale',
  });
  await expect(panel).toBeVisible();
  const input = panel.getByLabel('Comando');
  await expect(input).toHaveValue('curl -i https://case.example/');
  await input.press('Enter');
  await expect(panel.locator('.wf-vterm__out')).toContainText('HTTP/2 200');
  await expect(panel.locator('.wf-vterm__out')).toContainText(
    'set-cookie: __Host-session=9f1c0a; Path=/; Secure; HttpOnly; SameSite=Strict',
  );
  // A host that is not a synthetic server of the case stays unresolvable.
  await input.fill('curl -i https://example.com/');
  await input.press('Enter');
  await expect(panel).toContainText('Could not resolve host');
  expect(external).toEqual([]);
});
