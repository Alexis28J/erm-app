import { test, expect } from '@playwright/test';

/** TEST PER VERIFICARE IL TITOLO DEL SITO PLAYWRIGHT */
test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');  // Vai alla pagina principale di Playwright

  /** Verifica che il titolo contenga una sottostringa. */
  await expect(page).toHaveTitle(/Playwright/);  // Verifica che il titolo contenga la parola "Playwright"
});


/** TEST PER VERIFICARE IL LINK "GET STARTED" DEL SITO PLAYWRIGHT */
test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');  // Vai alla pagina principale di Playwright

  /** Clicca sul link "Get started". */
  await page.getByRole('link', { name: 'Get started' }).click();

  /** Verifica che la pagina abbia un'intestazione con il nome "Installation". */
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});



// VS Code Counter: 10 code lines (01/12/2026)



// 'has title' è il nome del test che verifica il titolo del sito Playwright.
// 'get started link' è il nome del test che verifica il link "Get started" del sito Playwright.
// I nomi dei test sono importanti perché ti aiutano a capire rapidamente cosa verifica ciascun test.