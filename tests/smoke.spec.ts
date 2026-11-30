import { test, expect } from '@playwright/test';

test('application loads', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/localhost.4200/)
});


// Questo file contiene un test di fumo per verificare che l'applicazione si carichi correttamente.

// Perché si chiama test di fumo? Perché verifica rapidamente se l'applicazione si avvia correttamente senza entrare nei dettagli delle funzionalità.
// In questo caso, il test controlla semplicemente che la pagina principale venga caricata correttamente.

