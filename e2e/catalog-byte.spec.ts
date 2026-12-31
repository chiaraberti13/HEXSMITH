import { test, expect } from '@playwright/test';

test('catalog search preserves the tool journey and byte comparison on mobile', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/practice');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByLabel('Cerca attività').fill('zzzzzzzz');
  await expect(page.locator('.eco-practice-grid .eco-card')).toHaveCount(0);
  await page.getByLabel('Cerca attività').fill('trasform');
  await page.locator('.eco-practice-grid .eco-card').first().click();
  await expect(page).toHaveURL(/#\/tools\/transform/);
  const comparison = page.locator('details.wf-byte-compare');
  await expect(comparison).toBeVisible();
  await comparison.locator('summary').click();
  await expect(
    comparison.locator('li[data-changed="true"]').first(),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.getByRole('button', { name: 'Torna al catalogo' }).click();
  await expect(page).toHaveURL(/#\/practice/);
  await expect(page.getByLabel('Cerca attività')).toHaveValue('trasform');
});

test('dashboard routes to each practice area and a lab can be changed without returning', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/practice/labs');
  await expect(
    page.getByRole('button', { name: /Laboratori 14/ }),
  ).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.eco-practice-grid .eco-card')).toHaveCount(14);
  await page
    .getByRole('combobox', { name: 'Percorso di apprendimento' })
    .selectOption('data');
  await expect(page.locator('.eco-practice-grid .eco-card')).toHaveCount(2);
  await page.getByRole('button', { name: /Hashing: integrità/ }).click();
  await expect(
    page.getByRole('heading', { name: 'Hashing: integrità', level: 1 }),
  ).toBeVisible();
  await page.getByLabel('Cambia laboratorio').selectOption('terminal');
  await expect(
    page.getByRole('heading', { name: 'Terminale virtuale', level: 1 }),
  ).toBeVisible();
  await expect(page.locator('#vterm-input')).toBeVisible();
  await page.getByRole('button', { name: 'Torna al catalogo' }).click();
  await expect(page).toHaveURL(/#\/practice\/labs$/);
  await page.getByRole('button', { name: /Simulazioni 7/ }).click();
  await expect(page.locator('.eco-practice-grid .eco-card')).toHaveCount(7);
  await page.getByRole('button', { name: /Strumenti 5/ }).click();
  await expect(page.locator('.eco-practice-grid .eco-card')).toHaveCount(5);
  await page.getByRole('button', { name: /Trasforma/ }).click();
  await page.getByRole('button', { name: 'Dashboard', exact: true }).click();
  await expect(page).toHaveURL(/#\/overview$/);
  // The dashboard was redesigned: the overview now shows a row of stat tiles
  // (no <progress>). Assert the stats rendered after the round-trip navigation.
  await expect(
    page.locator('.wf-overview .studio .eco-stats .eco-stat'),
  ).toHaveCount(4);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});
