import { test, expect } from '@playwright/test';


/** DESCRIZIONE DEL TEST: L'EMPLOYEE PUÒ CREARE E INVIARE UNA NUOVA RICHIESTA */
test.describe('New Request Flow', () => {

    test('employee can create and submit a request', async ({ page }) => {

        /** Timeout di 2 minuti */
        test.setTimeout(120000);


        /** Login */
        await page.goto('/');

        await page.getByRole('button', { name: 'Login' }).click();

        await page.getByRole('textbox', { name: 'Email' }).fill('jordy.trebejo@dgsspa.com');

        await page.getByRole('textbox', { name: 'Password' }).fill('jordy2806');

        await page.getByRole('button', { name: 'Login' }).click();


        /** Nuova richiesta */
        await page.getByRole('button', { name: 'New Request' }).click();


        /** Mese di riferimento */
        await page.getByRole('textbox', { name: 'Reference Month' }).fill('2026-11');


        /** Note del dipendente */
        await page.getByRole('textbox', { name: 'Employee Notes' }).fill('Employee notes for the request');


        /** Aggiungi una nuova spesa */
        await page.getByRole('button', { name: 'Add a new expense' }).click();


        /** Data della spesa */
        await page.getByLabel('Select the date of the expense (Required)').click();

        await page.getByRole('button', { name: 'Go to previous month' }).click();

        await page.getByRole('button', { name: '19' }).click();


        /** Categoria */
        await page.getByRole('combobox', { name: 'Category' }).click();

        await page.getByRole('option').nth(2).click();


        /** Descrizione della spesa */
        await page.getByRole('textbox', { name: 'Description' }).fill('Expense description');


        /** Importo */
        await page.getByRole('spinbutton', { name: 'Amount' }).fill('25');
        // spinbutton si riferisce a un campo di input numerico.


        /** Upload file */
        await page.locator('input[type="file"]').setInputFiles('tests/fixtures/test.pdf')


        /** Verify file uploaded */
        await expect(page.getByText('test.pdf')).toBeVisible();


        /** Click sul file caricato per eventuali azioni aggiuntive */
        await page.getByRole('button', { name: 'test.pdf' }).click();


        /** Submit la richiesta */
        await page.getByRole('button', { name: 'Submit the request' }).click();

    });

});



// VS Code Counter: 26 code lines (01/12/2026)



