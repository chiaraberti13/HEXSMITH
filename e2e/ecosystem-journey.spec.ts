import { expect, test } from '@playwright/test';
import {
  assertCatalogCards,
  assertDashboardRhythm,
  assertStats,
} from '../scripts/eco-rendered';

for (const width of [355, 356, 390, 768, 1440]) {
  for (const lang of ['it', 'en'] as const) {
    for (const theme of ['light', 'dark']) {
      test(`ecosystem journey ${width} ${lang} ${theme}`, async ({ page }) => {
        const it = lang === 'it';
        const errors: string[] = [];
        page.on('pageerror', (error) => errors.push(error.message));
        await page.setViewportSize({ width, height: 900 });
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        await page.addInitScript(
          ({ lang, theme }) => {
            localStorage.setItem('ds-theme', theme);
            localStorage.setItem(
              'hexsmith-preferences',
              JSON.stringify({
                state: {
                  lang,
                  mode: 'guided',
                  onboardingSeen: true,
                  assessment: {},
                },
                version: 0,
              }),
            );
          },
          { lang, theme },
        );

        const noOverflow = async () => {
          expect(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= window.innerWidth,
            ),
          ).toBe(true);
        };

        await page.goto('/#/overview');
        const navLabels = it
          ? ['Dashboard', 'Manuale', 'Pratica', 'Glossario', 'Verifica']
          : ['Dashboard', 'Manual', 'Practice', 'Glossary', 'Assessment'];
        const menu = page.getByRole('button', {
          name: it ? 'Apri il menu' : 'Open menu',
        });
        if (await menu.isVisible()) {
          await menu.click();
          const drawer = page.getByRole('dialog');
          await expect(
            drawer.getByRole('navigation').getByRole('button'),
          ).toHaveText(navLabels);
          await page.keyboard.press('Escape');
          await expect(drawer).not.toBeVisible();
        } else {
          await expect(
            page.getByRole('tablist', { name: 'Hexsmith' }).getByRole('tab'),
          ).toHaveText(navLabels);
        }
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        const doors = page.locator('.eco-dashboard-card');
        await expect(doors).toHaveCount(4);
        await assertDashboardRhythm(page, width);
        await expect(doors.nth(0)).toContainText(it ? 'Manuale' : 'Manual');
        await expect(doors.nth(1)).toContainText(it ? 'Pratica' : 'Practice');
        await expect(doors.nth(2)).toContainText(it ? 'Glossario' : 'Glossary');
        await expect(doors.nth(3)).toContainText(
          it ? 'Verifica' : 'Assessment',
        );
        await doors.first().hover();
        await expect(doors.first()).toHaveCSS(
          'transform',
          'matrix(1, 0, 0, 1, 0, -4)',
        );
        await noOverflow();

        await doors.first().click();
        await expect(page).toHaveURL(/#\/guide$/);
        await expect(page.locator('.eco-manual-card')).toHaveCount(7);
        await assertCatalogCards(
          page,
          '.eco-manual-grid .eco-manual-card',
          width,
        );
        await assertStats(page, width);
        const search = page.getByRole('searchbox');
        await search.fill('JWT');
        await expect(
          page.getByRole('heading', { name: /JWT/ }).first(),
        ).toBeVisible();
        const jwt = page
          .locator('.eco-manual-card')
          .filter({ has: page.getByRole('heading', { name: /JWT/ }) })
          .first();
        await jwt.click();
        await expect(page).toHaveURL(/#\/guide\/jwt$/);
        const rail = page.getByRole('navigation', {
          name: it ? 'In questa pagina' : 'On this page',
        });
        await expect(rail).toBeVisible();
        await rail
          .getByRole('button', {
            name: it ? 'Checklist operativa' : 'Operational checklist',
          })
          .click();
        await expect(page.locator('#manual-checklist')).toBeFocused();
        await noOverflow();
        await page
          .getByRole('button', {
            name: it ? 'Torna ai moduli' : 'Back to modules',
          })
          .click();
        await expect(page).toHaveURL(/#\/guide$/);

        await page.goto('/#/practice');
        await expect(page.locator('#wf-practice-recommended')).toBeVisible();
        const practiceSearch = page.getByRole('searchbox');
        await practiceSearch.fill('not-a-real-activity-7da9');
        await expect(page.locator('.eco-practice-grid .eco-card')).toHaveCount(
          0,
        );
        await page
          .getByRole('button', { name: it ? 'Azzera filtri' : 'Reset filters' })
          .click();
        await expect(
          page.locator('.eco-practice-grid .eco-card').first(),
        ).toBeVisible();
        await assertCatalogCards(page, '.eco-practice-grid .eco-card', width);
        await assertStats(page, width);
        await noOverflow();
        await page
          .locator('section')
          .filter({ has: page.locator('#wf-practice-recommended') })
          .last()
          .getByRole('button')
          .click();
        await expect(page).toHaveURL(/#\/tools\/transform$/);
        await page
          .getByRole('button', {
            name: it ? 'Torna al catalogo' : 'Back to catalogue',
          })
          .click();
        await expect(page).toHaveURL(/#\/practice\/tools$/);
        await expect(
          page.locator('.eco-practice-grid .eco-card').first(),
        ).toBeVisible();
        await page.goto('/#/assessment');
        const assessmentHead = page.locator('.eco-assessment-head');
        await expect(assessmentHead).toBeVisible();
        await expect(assessmentHead).toHaveAttribute(
          'class',
          'eco-assessment-head',
        );
        await expect(assessmentHead.locator('h1.ds-h1')).toBeVisible();
        expect(
          await assessmentHead.locator('h1.ds-h1').evaluate((heading) => {
            const style = getComputedStyle(heading);
            return Number(
              (
                parseFloat(style.lineHeight) / parseFloat(style.fontSize)
              ).toFixed(2),
            );
          }),
        ).toBe(1.2);
        await noOverflow();
        expect(errors).toEqual([]);
      });
    }
  }
}
