import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/#/tools/transform');
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();
});

test('encodes the default input to Base64 on the transform tab', async ({
  page,
}) => {
  await expect(page.getByText('SGV4c21pdGg=')).toBeVisible();
});

test('composes a recipe and shows a final output', async ({ page }) => {
  await page.getByRole('tab', { name: 'Componi' }).click();
  await page.getByRole('button', { name: 'Aggiungi', exact: true }).click();
  await expect(page.getByText('Output finale')).toBeVisible();
});

test('the wizard routes to the chosen XSS context', async ({ page }) => {
  await page.getByRole('button', { name: 'Suggerisci', exact: true }).click();
  await page.getByRole('button', { name: 'SVG' }).click();
  await expect(
    page.getByText('<svg onload=alert(document.domain)>'),
  ).toBeVisible();
});

test('the regex tester runs in a worker and shows matches', async ({
  page,
}) => {
  await page.getByRole('tab', { name: 'Regex' }).click();
  // default pattern matches the two emails in the default test string
  await expect(page.getByText('test@example.com')).toBeVisible();
  await expect(page.getByText(/2 match/)).toBeVisible();
});

test('supports keyboard navigation between tool tabs', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#/overview');
  const transform = page.getByRole('tab', { name: 'Dashboard', exact: true });
  const compose = page.getByRole('tab', { name: 'Manuale', exact: true });
  const last = page.getByRole('tab', { name: 'Verifica', exact: true });
  await expect(
    page.getByRole('tablist', { name: 'Hexsmith' }).getByRole('tab'),
  ).toHaveText(['Dashboard', 'Manuale', 'Pratica', 'Glossario', 'Verifica']);
  await expect(transform).toBeVisible();

  await transform.focus();
  await page.keyboard.press('ArrowRight');
  await expect(compose).toBeFocused();
  await expect(compose).toHaveAttribute('aria-selected', 'true');
  await expect(transform).toHaveAttribute('tabindex', '-1');

  await page.keyboard.press('End');
  await expect(last).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(transform).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(last).toBeFocused();
  await page.keyboard.press('Home');
  await expect(transform).toBeFocused();
  // The header utilities (mode, wizard, help, language, theme) sit between the tab list
  // and the panel; the panel must stay reachable by Tab, and Tab must leave the tablist.
  const panel = page.getByRole('tabpanel', { name: 'Dashboard' });
  for (let i = 0; i < 12; i += 1) {
    await page.keyboard.press('Tab');
    if (await panel.evaluate((el) => el === document.activeElement)) break;
  }
  await expect(panel).toBeFocused();
});

test('keeps the workbench and recipe in memory when switching tabs', async ({
  page,
}) => {
  const transform = page.getByRole('tab', { name: 'Trasforma' });
  const compose = page.getByRole('tab', { name: 'Componi' });
  const recipe = page.getByRole('tabpanel', { name: 'Componi' });
  const input = page.getByRole('textbox', { name: 'Input', exact: true });

  await input.fill('Test di sessione');
  await compose.click();
  await recipe.getByRole('button', { name: 'Aggiungi', exact: true }).click();
  await transform.click();
  await expect(input).toHaveValue('Test di sessione');
  await compose.click();
  await expect(recipe.getByText('Output finale')).toBeVisible();

  await page.reload();
  await expect(input).toHaveValue('Hexsmith');
});

test('dialogs take focus and restore it when dismissed with Escape', async ({
  page,
}) => {
  for (const name of ['Aiuto', 'Suggerisci']) {
    const trigger = page.getByRole('button', { name, exact: true });
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.locator(':focus')).toHaveCount(1);

    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
  }
});

test('explains HTTP request interpretation in both languages', async ({
  page,
}) => {
  await page
    .getByRole('combobox', { name: 'Operazione' })
    .selectOption('http-inspect');
  await page
    .getByText('Come cambia il percorso tra client e applicazione')
    .click();
  await expect(
    page.getByText('Il client chiede la pagina /help.'),
  ).toBeVisible();
  await page
    .getByRole('group', { name: 'Lingua' })
    .getByRole('button', { name: /^EN · English/ })
    .click();
  await expect(
    page.getByText('The client requests the /help page.'),
  ).toBeVisible();
});

test('suggests decoding without automatically changing the selected operation', async ({
  page,
}) => {
  const input = page.getByRole('textbox', { name: 'Input', exact: true });
  const operation = page.getByRole('combobox', { name: 'Operazione' });
  await input.fill('SGk=');
  await expect(operation).toHaveValue('base64-encode');
  await page.getByRole('button', { name: 'Base64 — decodifica' }).click();
  await expect(operation).toHaveValue('base64-decode');
  await expect(operation).toBeFocused();
});

test('imports a supported CyberChef recipe through the recipe board', async ({
  page,
}) => {
  await page.getByRole('tab', { name: 'Componi' }).click();
  await page.getByRole('button', { name: 'Importa', exact: true }).click();
  await page
    .getByRole('textbox', { name: 'Importa JSON' })
    .fill('[{"op":"To Base64","args":["A-Za-z0-9+/="]}]');
  await page.getByRole('button', { name: 'Carica', exact: true }).click();
  await expect(page.getByText('SGV4c21pdGg=').last()).toBeVisible();
});

test('computes an HMAC and clears the key when leaving the operation', async ({
  page,
}) => {
  const operation = page.getByRole('combobox', { name: 'Operazione' });
  await operation.selectOption('hmac');
  await page
    .getByRole('textbox', { name: 'Input', exact: true })
    .fill('what do ya want for nothing?');
  const key = page.getByLabel('Chiave (segreta, non condivisa nel link)');
  await key.fill('Jefe');
  await expect(
    page.getByText(
      '5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843',
    ),
  ).toBeVisible();
  await operation.selectOption('base64-encode');
  await operation.selectOption('hmac');
  await expect(key).toHaveValue('');
});

test('runs a guided simulation and opens its explanation note', async ({
  page,
}) => {
  // Simulation view mounts the inspector report plus an isolated terminal panel;
  // heavier first paint on WebKit, so allow the tripled timeout.
  test.slow();
  // Nav a 5 voci: la Pratica è il catalogo; si entra nelle simulazioni via rotta storica.
  await page.getByRole('tab', { name: 'Pratica' }).click();
  await page.evaluate(() => {
    window.location.hash = '#/simulations/jwt';
  });
  // JWT scenario runs jwt-inspect on the synthetic token: the report shows HS256
  await expect(page.getByText('HS256').first()).toBeVisible();
  // open the explanation note for the first case and read the "cannot conclude" guidance
  await page.getByRole('button', { name: 'Spiega' }).first().click();
  await expect(page.getByText('Cosa NON si può concludere')).toBeVisible();
  // the note closes with Escape
  await page.keyboard.press('Escape');
  await expect(page.getByText('Cosa NON si può concludere')).toHaveCount(0);
});

test('study guide: switches level, uses the glossary and links to practice', async ({
  page,
}) => {
  await page.getByRole('tab', { name: 'Manuale', exact: true }).click();
  await page.evaluate(() => {
    window.location.hash = '#/guide/jwt';
  });
  // base level is shown first
  await expect(page.getByText('Obiettivi di apprendimento')).toBeVisible();
  await expect(page.getByText('Meccanismi interni')).toHaveCount(0);

  // the module path is shown and its first step is the base theory
  const path = page.getByRole('region', { name: 'Percorso del modulo' });
  await expect(path).toBeVisible();
  await expect(path.locator('[aria-current="step"]')).toHaveAttribute(
    'data-step-kind',
    'theory-base',
  );

  // "next step" advances the path to the advanced theory and reveals its content
  await path.getByRole('button', { name: 'Prossimo passo' }).click();
  await expect(path.locator('[aria-current="step"]')).toHaveAttribute(
    'data-step-kind',
    'theory-advanced',
  );
  await expect(page.getByText('Meccanismi interni')).toBeVisible();

  // the level control stays in sync with the path
  await page.getByRole('button', { name: 'Base', exact: true }).click();
  await expect(page.getByText('Meccanismi interni')).toHaveCount(0);

  // switch to the advanced track
  await page.getByRole('button', { name: 'Avanzato', exact: true }).click();
  await expect(page.getByText('Meccanismi interni')).toBeVisible();

  // open a glossary term and read its definition, then close with Escape
  const def =
    'Token compatto con header, payload e firma, usato per trasportare claim verificabili.';
  await page
    .getByRole('button', { name: 'JWT (JSON Web Token)', exact: true })
    .click();
  await expect(page.getByText(def)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByText(def)).toHaveCount(0);

  // theory → practice
  await page.getByRole('button', { name: 'Prova', exact: true }).click();
  await expect(page.getByRole('tab', { name: 'Pratica' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
  await expect(page.getByText('HS256').first()).toBeVisible();

  // practice → theory
  await page.getByRole('button', { name: 'Studio', exact: true }).click();
  await expect(
    page.getByRole('tab', { name: 'Manuale', exact: true }),
  ).toHaveAttribute('aria-selected', 'true');
});

test('the simulation mockup runs edited synthetic input on demand', async ({
  page,
}) => {
  await page.goto('/#/simulations');
  await page
    .getByRole('combobox', { name: 'Scenario' })
    .selectOption('encoding');
  // the first preset decodes a benign synthetic Base64 string
  await expect(page.getByText('ciao da Hexsmith')).toBeVisible();

  // editing the input shows the "unrun changes" hint but does not re-run yet
  const input = page.getByRole('textbox', { name: 'Dato sintetico' });
  await input.fill('aGVsbG8=');
  await expect(page.getByText(/Modifiche non eseguite/)).toBeVisible();

  // launching the simulated execution runs the real operation on the new input
  await page.getByRole('button', { name: 'Simula', exact: true }).click();
  await expect(page.getByText(/Modifiche non eseguite/)).toHaveCount(0);
  await expect(page.locator('.wf-output').getByText('hello')).toBeVisible();
});

test('below 1280px the sections move into the hamburger drawer', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#/overview');
  const menu = page.locator('[data-ds="menu-button"]');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.click();
  const drawer = page.getByRole('dialog');
  await expect(drawer).toBeVisible();
  await drawer.getByRole('button', { name: 'Pratica', exact: true }).click();
  await expect(drawer).toBeHidden();
  // Il catalogo della Pratica è ora il pannello attivo e raggiungibile da tastiera.
  await expect(page.getByRole('tabpanel', { name: 'Pratica' })).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Pratica', level: 1 }),
  ).toBeVisible();
  await menu.click();
  await expect(
    drawer.getByRole('button', { name: 'Chiudi il menu' }),
  ).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
});

test('the theme selector persists the choice under the shared key', async ({
  page,
}) => {
  await page.goto('/');
  const skip = page.getByRole('button', { name: 'Salta' });
  if (await skip.isVisible().catch(() => false)) await skip.click();
  await page.getByRole('button', { name: 'Modalità chiara' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  expect(await page.evaluate(() => localStorage.getItem('ds-theme'))).toBe(
    'light',
  );
});
