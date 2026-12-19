import { test, expect } from '@playwright/test';

test('catalog search preserves the tool journey and byte comparison on mobile', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/practice');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByLabel('Cerca nei laboratori').fill('zzzzzzzz');
  await expect(page.locator('.wf-practice__card')).toHaveCount(0);
  await page.getByLabel('Cerca nei laboratori').fill('trasform');
  await page.locator('.wf-practice__card').first().click();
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
  await page.getByRole('button', { name: 'Torna ai Laboratori' }).click();
  await expect(page).toHaveURL(/#\/practice/);
  await expect(page.getByLabel('Cerca nei laboratori')).toHaveValue('trasform');
});
