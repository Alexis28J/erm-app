import { test, expect } from '@playwright/test';

/** TEST PER VERIFICARE IL LOGIN DELL'UTENTE */
test('test', async ({ page }) => {
  await page.goto('http://localhost:4200/');
  await page.getByRole('button', { name: 'Login (Start session)' }).click();
  await page.getByRole('textbox', { name: 'Input your email (Required)' }).click();
  await page.getByRole('textbox', { name: 'Input your email (Required)' }).fill('jordy.trebejo@dgsspa.com');
  await page.getByRole('textbox', { name: 'Input your password (Required)' }).click();
  await page.getByRole('textbox', { name: 'Input your password (Required)' }).fill('jordy2806');
  await page.getByRole('button', { name: 'Login (Initiate session)' }).click();
});



// VS Code Counter: 10 code lines (01/12/2026)



// NOTA: I click non sono strettamente necessari se si utilizza il metodo fill() subito dopo, 
// ma possono essere utili per simulare l'interazione dell'utente.