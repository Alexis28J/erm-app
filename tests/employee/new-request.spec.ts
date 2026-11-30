import { test, expect } from '@playwright/test';


// test('new request', async ({ page }) => {
//     test.setTimeout(60000);  // Imposta il timeout del test a 60 secondi

//     await page.goto('/');  // siccome ho già impostato la baseURL nelle configurazioni di Playwright, basta passare il percorso relativo
//     await page.getByRole('button', { name: 'Login (Start session)' }).click();
//     await page.getByRole('textbox', { name: 'Input your email (Required)' }).click();
//     await page.getByRole('textbox', { name: 'Input your email (Required)' }).fill('jordy.trebejo@dgsspa.com');
//     await page.getByRole('textbox', { name: 'Input your password (Required)' }).click();
//     await page.getByRole('textbox', { name: 'Input your password (Required)' }).fill('jordy2806');
//     await page.getByRole('button', { name: 'Login (Initiate session)' }).click();
//     await page.getByRole('button', { name: 'Create a new request' }).click();
//     await page.getByRole('textbox', { name: 'Write the reference month in' }).fill('2026-11');
//     await page.getByRole('main').click();
//     await page.getByRole('textbox', { name: 'Write employee notes (' }).click();
//     await page.getByRole('button', { name: 'Add a new expense' }).click();
//     await page.getByLabel('Select a date. Required').click();
//     await page.getByRole('button', { name: '5' }).first().click();
//     await page.getByRole('combobox', { name: 'Select the category of the' }).click();
//     await page.getByRole('listbox', { name: 'Select the category of the' }).click();
//     await page.getByRole('main').click();
//     await page.getByRole('spinbutton', { name: 'Enter the requested amount (' }).click();
//     await page.getByRole('spinbutton', { name: 'Enter the requested amount (' }).fill('25');
//     await page.getByRole('button', { name: 'Attach files corresponding to' }).click();
//     await page.locator('input[type="file"]').setInputFiles('PDF di prova (accettabile) (file vuoto).pdf');
//     await page.getByRole('button', { name: 'Submit the request' }).click();

//     expect(page.getByText('Request submitted successfully')).toBeVisible();
// });


test.describe('New Request Flow', () => {

    test('employee can create and submit a request', async ({ page }) => {

        test.setTimeout(120000);

        // Login
        await page.goto('/');   // DA CORREGGERE!

        await page.getByRole('button', { name: /Login/i }).click();

        await page.getByRole('textbox', { name: /email/i }).fill('jordy.trebejo@dgsspa.com');

        await page.getByRole('textbox', { name: /password/i }).fill('jordy2806');

        await page.getByRole('button', { name: /Initiate session/i }).click();


        // Attende caricamento dashboard 
        await page.waitForLoadState('networkidle');


        // Nuova richiesta
        await page.getByRole('button', { name: /Create a new request/i }).click();


        // Verifica pagina caricata
        await expect(page.getByRole('heading')).toBeVisible();


        // Reference Month
        await page.getByRole('textbox', { name: /reference month/i }).fill('2026-11');


        // Add Expense
        await page.getByRole('button', { name: /Add expense/i }).click();


        // Date
        await page.getByLabel(/Select a date of the expense/i).click();

        await page.getByRole('button', { name: '19' }).click();


        // Categoria
        await page.getByRole('combobox', { name: /category/i }).click();

        await page.getByRole('option').nth(1).click();


        // Amount
        await page.getByRole('spinbutton', { name: /requested amount/i }).fill('25');


        // Upload file
        await page.locator('input[type="file"]').setInputFiles('tests/fixtures/test.pdf')


        // Verify file uploaded
        await expect(page.getByText('test.pdf')).toBeVisible();


        // Submit
        await page.getByRole('button', { name: /submit request/i }).click();

    });
})



