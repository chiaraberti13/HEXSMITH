import { expect, type Page } from '@playwright/test';

/** Dismiss the first-run onboarding dialog when it is shown. */
export async function skipOnboarding(page: Page) {
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();
}

/**
 * Select a main section from the header tabs, or from the hamburger drawer when the
 * navigation does not fit inline (the header measures its own content).
 */
export async function openSection(page: Page, name: string) {
  const tab = page.getByRole('tab', { name, exact: true });
  if (await tab.isVisible()) {
    await tab.click();
    return;
  }
  await page.locator('[data-ds="menu-button"]').click();
  const drawer = page.getByRole('dialog');
  await drawer.getByRole('button', { name, exact: true }).click();
  await expect(drawer).toBeHidden();
}

/** Open a route by changing the fragment, as a deep link or the browser history would. */
export async function openRoute(page: Page, hash: string) {
  await page.evaluate((value) => {
    window.location.hash = value;
  }, hash);
  await expect(
    page.locator('main [role="tabpanel"]:visible').first(),
  ).toBeVisible();
}
