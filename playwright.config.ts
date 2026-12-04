import { defineConfig, devices, type Project } from '@playwright/test';

// In locale si usa il Chromium preinstallato puntando HEXSMITH_CHROMIUM_PATH al
// binario; in CI Playwright usa i browser installati da `playwright install`.
const executablePath = process.env.HEXSMITH_CHROMIUM_PATH;

// Chromium è sempre attivo (anche in locale/sandbox). Firefox e WebKit entrano
// nella matrice solo in CI, dove i browser sono installati con --with-deps:
// la baseline cross-browser di QA-01 gira lì, senza rompere il flusso locale.
const projects: Project[] = [
  {
    name: 'chromium',
    use: {
      ...devices['Desktop Chrome'],
      launchOptions: {
        args: ['--no-sandbox'],
        ...(executablePath ? { executablePath } : {}),
      },
    },
  },
];

if (process.env.CI) {
  projects.push(
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  );
}

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    // Onora prefers-reduced-motion (già gestito in index.css): disattiva le
    // transizioni così le scansioni axe valutano lo stato stabilizzato e non
    // un fotogramma intermedio del cambio tema (contrasto deterministico).
    reducedMotion: 'reduce',
  },
  projects,
  webServer: {
    command:
      'pnpm build && pnpm preview --port 4173 --strictPort --host 127.0.0.1',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
