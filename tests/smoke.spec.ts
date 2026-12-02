import { test, expect } from '@playwright/test';

/** TEST DI FUMO PER VERIFICARE IL CARICAMENTO DELL'APPLICAZIONE */
test('application loads', async ({ page }) => {
    await page.goto('/'); // Vai alla pagina principale dell'applicazione
    await expect(page).toHaveURL(/localhost.4200/); // Verifica che l'URL sia corretto
});



// VS Code Counter: 5 code lines (01/12/2026)



// Questo file contiene un test di fumo per verificare che l'applicazione si carichi correttamente.

// Perché si chiama test di fumo? Perché verifica rapidamente se l'applicazione si avvia correttamente senza entrare nei dettagli delle funzionalità.
// In questo caso, il test controlla semplicemente che la pagina principale venga caricata correttamente.
