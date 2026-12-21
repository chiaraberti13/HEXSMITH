import { test, expect } from '@playwright/test';
import { openRoute, openSection, skipOnboarding } from './helpers.ts';

/**
 * Gate di privacy (roadmap): l'app non deve fare richieste di rete inattese.
 * Tutto ciò che non è l'origine locale, un data: o un blob: è un fallimento —
 * così una connessione a terze parti introdotta per errore rompe la CI.
 */
test('makes no unexpected network requests while in use', async ({ page }) => {
  const unexpected: string[] = [];
  page.on('request', (request) => {
    const url = request.url();
    if (
      url.startsWith('http://127.0.0.1:4173') ||
      url.startsWith('data:') ||
      url.startsWith('blob:')
    ) {
      return;
    }
    unexpected.push(url);
  });

  await page.goto('/#/tools/transform');
  await skipOnboarding(page);

  // Exercise every section: tools, the cookie lab and the playground, the guide,
  // the simulations, the glossary and the assessment.
  await page.getByRole('tab', { name: 'Componi' }).click();
  await page.getByRole('button', { name: 'Aggiungi', exact: true }).click();
  await page.getByRole('tab', { name: 'Contesto XSS' }).click();
  await page.getByRole('button', { name: 'Suggerisci', exact: true }).click();
  await page.getByRole('button', { name: 'URL / href' }).click();
  await page.getByRole('tab', { name: 'Payload' }).click();
  await page.getByRole('tab', { name: 'Regex' }).click();
  await openSection(page, 'Pratica');
  await openRoute(page, '#/labs/cookie');
  await page.getByRole('button', { name: 'Solida' }).click();
  await page
    .getByLabel('Cambia laboratorio')
    .selectOption({ label: 'Defense Playground' });
  await openRoute(page, '#/simulations');
  await openSection(page, 'Manuale');
  await openSection(page, 'Glossario');
  await page.getByLabel('Cerca un termine').fill('cookie');
  await openSection(page, 'Verifica');
  await page.getByRole('radio').first().check();
  await page.getByRole('button', { name: 'Rispondi' }).first().click();
  await openSection(page, 'Dashboard');
  await page.waitForTimeout(500);

  expect(unexpected, unexpected.join('\n')).toEqual([]);
});
