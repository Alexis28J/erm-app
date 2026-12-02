# COMMENTI 

```TYPESCRIPT
import { test, expect } from '@playwright/test';


/** DESCRIZIONE DEL TEST: L'EMPLOYEE PUÒ CREARE E INVIARE UNA NUOVA RICHIESTA */
test.describe('New Request Flow', () => {

    test('employee can create and submit a request', async ({ page }) => {

        /** Timeout di 2 minuti */
        test.setTimeout(120000);  // Imposta il timeout del test a 120000 ms (2 minuti) 
        // Se nel playwright.config.ts è già impostato un timeout, questo valore sovrascriverà quello globale per questo test specifico.


        // Login
        await page.goto('/');

        await page.getByRole('button', { name: 'Login' }).click();

        await page.getByRole('textbox', { name: 'Email' }).fill('jordy.trebejo@dgsspa.com');

        await page.getByRole('textbox', { name: 'Password' }).fill('jordy2806');

        await page.getByRole('button', { name: 'Login' }).click();


        // // Attende caricamento dashboard 
        // await page.waitForLoadState('networkidle');


        // Nuova richiesta
        await page.getByRole('button', { name: 'New Request' }).click();


        // // Verifica pagina caricata  (ASSERT RIDONDANTE)
        // await expect(page.getByRole('textbox', { name: /reference month/i })).toBeVisible();


        // Mese di riferimento
        await page.getByRole('textbox', { name: 'Reference Month' }).fill('2026-11');
        // textbox si riferisce a un campo di input di tipo testo.

        // // Attende caricamento pagina dopo aver selezionato il mese di riferimento
        // await page.waitForLoadState('networkidle');


        // Note del dipendente
        await page.getByRole('textbox', { name: 'Employee Notes' }).fill('Employee notes for the request');


        // Aggiungi una nuova spesa
        await page.getByRole('button', { name: 'Add a new expense' }).click();


        // Data
        await page.getByLabel('Select the date of the expense (Required)').click();
        // Il metodo getByLabel permette di selezionare l'elemento in base all'etichetta associata cioè il testo dell'etichetta (aria-label).
        // Mentre getByRole seleziona l'elemento in base al ruolo cioè button, textbox, combobox, ecc.

        await page.getByRole('button', { name: 'Go to previous month' }).click();

        await page.getByRole('button', { name: '19' }).click();

        // Categoria
        await page.getByRole('combobox', { name: 'Category' }).click();
        // combobox si riferisce a un campo di selezione a discesa.

        await page.getByRole('option').nth(2).click();
        // nth(<index>) permette di selezionare l'elemento con l'indice specificato tra quelli che corrispondono al selettore.
        // option si riferisce a un elemento della lista di selezione a discesa. Non è necessario che ci sia un'etichetta associata.


        // Descrizione della spesa
        await page.getByRole('textbox', { name: 'Description' }).fill('Expense description');


        // Importo
        await page.getByRole('spinbutton', { name: 'Amount' }).fill('25');
        // spinbutton si riferisce a un campo di input numerico.


        // Upload file
        await page.locator('input[type="file"]').setInputFiles('tests/fixtures/test.pdf')
        // locator è un metodo generico per selezionare elementi sulla pagina utilizzando un selettore CSS.
        // 'input[type="file"]' è un selettore CSS che seleziona l'elemento input di tipo file.
        // setInputFiles permette di caricare un file nel campo input di tipo file.
        // Il file 'tests/fixtures/test.pdf' deve esistere nel percorso specificato.


        // Verify file uploaded
        await expect(page.getByText('test.pdf')).toBeVisible();
        // Il metodo expect permette di verificare che un elemento sia visibile sulla pagina.
        // In questo caso verifica che il file caricato 'test.pdf' sia visibile nella pagina.
        // Se il file non è visibile, il test fallirà.
        // Il metodo getByText permette di selezionare un elemento in base al testo visibile sulla pagina.


        // Click sul file caricato per eventuali azioni aggiuntive
        await page.getByRole('button', { name: 'test.pdf' }).click();


        // Submit la richiesta
        await page.getByRole('button', { name: 'Submit the request' }).click();

    });

});
```