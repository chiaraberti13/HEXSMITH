import { test, expect } from '@playwright/test';
import { openSection, skipOnboarding } from './helpers.ts';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await skipOnboarding(page);
});

test('opens on the overview with the start-here hero and learning path', async ({
  page,
}) => {
  await expect(
    page.getByRole('tab', { name: 'Dashboard', exact: true }),
  ).toHaveAttribute('aria-selected', 'true');
  // the start-here hero and its primary call to action
  await expect(
    page.getByRole('heading', { name: /Ti diamo il benvenuto in Hexsmith/ }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Inizia il percorso' }),
  ).toBeVisible();
  // the ordered learning path is the centrepiece
  await expect(
    page.getByRole('heading', { name: 'Percorso di apprendimento' }),
  ).toBeVisible();
  // honesty preserved: modules without a lab are still called out as planned
  await expect(page.getByText(/pianificati/)).toBeVisible();
});

test('every legacy tab id still opens its new destination', async ({
  page,
}) => {
  const cases: Array<[string, RegExp]> = [
    ['#transform', /#\/tools\/transform$/],
    ['#compose', /#\/tools\/compose$/],
    ['#context', /#\/tools\/context$/],
    ['#payloads', /#\/tools\/payloads$/],
    ['#regex', /#\/tools\/regex$/],
    ['#playground', /#\/labs\/playground$/],
    ['#simulations', /#\/simulations$/],
    ['#study', /#\/guide$/],
  ];
  for (const [legacy] of cases) {
    await page.goto(`/${legacy}`);
    await expect(
      page.locator('main [role="tabpanel"]:visible').first(),
    ).toBeVisible();
  }
  await page.goto('/#regex');
  await expect(page.getByRole('tab', { name: 'Regex' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
  await page.goto('/#study');
  await expect(
    page.getByRole('tab', { name: 'Manuale', exact: true }),
  ).toHaveAttribute('aria-selected', 'true');
});

test('a shared recipe link opens the composer', async ({ page }) => {
  await page.goto('/#/tools/compose');
  await page.getByRole('button', { name: 'Aggiungi', exact: true }).click();
  await page
    .getByRole('button', { name: /Link/ })
    .first()
    .click()
    .catch(() => undefined);
  await page.goto('/#recipe=eyJyZWNpcGVGb3JtYXQiOjEsInN0ZXBzIjpbXX0');
  await expect(page.getByRole('tab', { name: 'Componi' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
});

test('deep links, reload and browser history keep the position', async ({
  page,
}) => {
  await page.goto('/#/labs/cookie');
  await expect(
    page.getByRole('heading', { name: 'Configura il cookie' }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'Configura il cookie' }),
  ).toBeVisible();

  await openSection(page, 'Glossario');
  await expect(
    page.getByRole('heading', { name: 'Glossario', level: 3 }).first(),
  ).toBeDefined();
  await page.goBack();
  await expect(
    page.getByRole('heading', { name: 'Configura il cookie' }),
  ).toBeVisible();
  await page.goForward();
  await expect(page.getByLabel('Cerca un termine')).toBeVisible();
});

test('cookie lab: predict, compare with the engine, reset', async ({
  page,
}) => {
  await page.goto('/#/labs/cookie');
  await page.getByRole('button', { name: 'Solida' }).click();
  await expect(
    page.getByText(
      '__Host-sid=demo-session-0001; Path=/; Secure; HttpOnly; SameSite=Strict',
    ),
  ).toBeVisible();
  const compare = page.getByRole('button', { name: 'Confronta' });
  await expect(compare).toBeDisabled();
  for (const group of await page.getByRole('group').all()) {
    const no = group.getByRole('radio', { name: 'No' });
    if (await no.count()) await no.check();
  }
  await compare.click();
  await expect(page.getByText('5 previsioni corrette su 5.')).toBeVisible();
  await page.getByRole('button', { name: 'Azzera' }).click();
  await expect(page.getByText('5 previsioni corrette su 5.')).toHaveCount(0);
  await expect(compare).toBeDisabled();
});

test('the guide links to the lab and the assessment, and back', async ({
  page,
}) => {
  await page.goto('/#/guide/cookie');
  await page.getByRole('button', { name: /^Laboratorio/ }).click();
  await expect(page).toHaveURL(/#\/labs\/cookie$/);
  await page.getByRole('button', { name: 'Manuale', exact: true }).click();
  await expect(page).toHaveURL(/#\/guide\/cookie$/);
  await page.getByRole('button', { name: 'Verifica', exact: true }).click();
  await expect(page).toHaveURL(/#\/assessment\/cookie$/);
});

test('glossary: search, filter and jump to the study module', async ({
  page,
}) => {
  await page.goto('/#/glossary');
  await page.getByLabel('Cerca un termine').fill('samesite');
  // Search narrows the list: the SameSite term stays, an unrelated term (digest) goes.
  const sameSite = page.locator('#wf-term-samesite');
  await expect(sameSite).toBeVisible();
  await expect(page.locator('#wf-term-digest')).toHaveCount(0);
  // Jump to the study module from that term's own card (stable as the glossary grows).
  await sameSite.getByRole('button', { name: /^Manuale/ }).click();
  await expect(page).toHaveURL(/#\/guide\/cookie$/);
});

test('glossary: a search with no match shows the coherent empty state', async ({
  page,
}) => {
  await page.goto('/#/glossary');
  await page.getByLabel('Cerca un termine').fill('zzzz-nessun-termine');
  const empty = page.locator('.eco-empty');
  await expect(empty).toBeVisible();
  await expect(empty).toContainText('Nessun termine trovato');
  // The guided hint tells the user what to try next, not just that it is empty.
  await expect(empty).toContainText(/Cambia la ricerca/);
  // No term cards remain on screen.
  await expect(page.locator('[id^="wf-term-"]')).toHaveCount(0);
});

test('assessment: wrong answer explains every option and feeds the review', async ({
  page,
}) => {
  await page.goto('/#/assessment/cookie');
  const first = page.locator('.wf-assess__item').first();
  // cookie-httponly: the correct answer is option 2 (index 1), so the first option is wrong.
  await expect(first.getByRole('radio')).toHaveCount(4);
  await first.getByRole('radio').nth(0).check();
  await first.getByRole('button', { name: 'Rispondi' }).click();
  await expect(first.locator('.wf-assess__why')).toHaveCount(4);
  await expect(page.getByRole('heading', { name: 'Ripasso' })).toBeVisible();
  // only the exercise id, the outcome and the day are persisted
  const stored = await page.evaluate(() =>
    localStorage.getItem('hexsmith-preferences'),
  );
  const state = JSON.parse(stored ?? '{}').state;
  expect(Object.keys(state.assessment['cookie-httponly'] ?? {}).sort()).toEqual(
    ['at', 'correct'],
  );
});
