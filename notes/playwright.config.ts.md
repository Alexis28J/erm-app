# COMMENTI 

Questo file chiamato "playwright.config.ts" contiene la configurazione per i test end-to-end utilizzando Playwright.

La configurazione definita in questo file viene utilizzata da Playwright per eseguire i test, specificando directory dei test, browser da utilizzare, opzioni di esecuzione e server locale.


```TYPESCRIPT
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  /* Lancia i test in parallelo: Significa che i test nei diversi file possono essere eseguiti contemporaneamente */
  fullyParallel: true,
  reporter: 'html', // Significa che i risultati dei test saranno visualizzati in un report HTML.
  // E' utile per avere una rappresentazione visiva dei risultati dei test.

  use: {
    baseURL: 'http://localhost:4200',
    headless: false,  // Esegui i test in modalità non headless (con interfaccia visibile)
    trace: 'on',  // Indica che Playwright registrerà i trace dei test per il debug in modo che sia possibile analizzare i test falliti.
    launchOptions: {
      slowMo: 1000,  // Ritarda ogni azione di 1000 ms per facilitare il debug
    },
  },

  /* Configure projects for major browsers */
  /* Imposta i progetti per i principali browser: Significa che i test verranno eseguiti su Chromium, Firefox e WebKit */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  /* Lancia il server locale prima di eseguire i test: Significa che Playwright avvierà il server locale utilizzando il comando specificato prima di eseguire i test. */
  webServer: {
    command: 'ng serve',
    url: 'http://localhost:4200',
    reuseExistingServer: true,
    //timeout: 120000,
  },

  // Il timeout specificato nella configurazione del webServer indica il tempo massimo in millisecondi che Playwright aspetterà per l'avvio del server locale prima di considerarlo fallito.
  // In questo caso era impostato a 120000 ms (2 minuti). 
  // In parole semplici, Playwright aspetterà (aspetterebbe) fino a 2 minuti affinché il server locale sia pronto prima di considerare il test fallito.


});
```


 
