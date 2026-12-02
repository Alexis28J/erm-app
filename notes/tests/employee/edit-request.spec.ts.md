# COMMENTI 

```TYPESCRIPT
import test, { expect, Page } from "@playwright/test";


/** FUNZIONE PER APRIRE LA PRIMA RICHIESTA IN BOZZA (DRAFT) NELLA LISTA DELLE RICHIESTE 
 *  SCORRE LE PAGINE FINO A TROVARE UNA RICHIESTA IN BOZZA E LA APRE PER LA MODIFICA */
async function openFirstDraft(page: Page) {

    // Itera sulle righe della tabella finché non trova una richiesta in bozza
    while (true) {   // while è un ciclo infinito  // true significa che continuerà a cercare finché non trova una richiesta in bozza
        const draftRow = page.locator('tr').filter({  // Filtra le righe della tabella per trovare quelle in bozza (Draft)
            // 'tr' rappresenta una riga della tabella
            // hasText: 'Draft' filtra solo le righe che contengono il testo 'Draft'
            hasText: 'Draft'
        });

        // Se trova almeno una riga in bozza, la apre per la modifica
        if (await draftRow.count() > 0) {
            await draftRow.first()
                .getByRole('button', {
                    name: 'See request options'
                })
                .click();

            await page.getByRole('menuitem', {
                name: 'Edit request'
            }).click();

            return;  // Esce dalla funzione una volta aperta la prima richiesta in bozza
        }

        // Se non trova righe in bozza, controlla se c'è una pagina successiva da cliccare
        const nextButton = page.getByRole('button', {
            name: 'Next page'
        });


        // Controlla se il pulsante "Next page" è disabilitato, 
        // il che significa che non ci sono altre pagine da controllare
        const disabled =
            (await nextButton.getAttribute('disabled')) !== null;

        // Se è disabilitato, significa che non ci sono altre pagine da controllare
        if (disabled) {
            throw new Error('No DRAFT request found');
        }

        // In caso contrario, clicca sul pulsante "Next page" per controllare la pagina successiva
        await nextButton.click();
    }
}


/** DESCRIZIONE DEL TEST: L'EMPLOYEE PUÒ MODIFICARE E INVIARE UNA RICHIESTA IN BOZZA */
test.describe('Edit Request Flow', () => {

    test('employee can edit and submit a draft request', async ({ page }) => {

        /** Timeout di 2 minuti */
        test.setTimeout(120000);


        // Login
        await page.goto('/');

        await page.getByRole('button', { name: 'Login' }).click();

        await page.getByRole('textbox', { name: 'Email' }).fill('jordy.trebejo@dgsspa.com');

        await page.getByRole('textbox', { name: 'Password' }).fill('jordy2806');

        await page.getByRole('button', { name: 'Login' }).click();


        // Le mie richieste
        await page.getByRole('button', { name: 'My Requests' }).click();


        // Apri la prima richiesta in bozza (DRAFT) per la modifica
        await openFirstDraft(page);


        // Mese di riferimento
        await page.getByRole('textbox', { name: 'Reference Month' }).fill('2026-09');


        // Note del dipendente
        await page.getByRole('textbox', { name: 'Employee Notes' }).fill('Employee notes for the request');


        // Rimozione di 2 spese (con indice)
        // Clicco sul pulsante "Remove all" specificando l'indice per selezionare il pulsante corretto
        // Rimuovo dall'ULTIMA spesa perché se rimuovessi dalla prima, gli indici cambierebbero e potrei cliccare sul pulsante sbagliato.
        // await page.getByRole('button', { name: 'Remove this expense' }).nth(2).click();
        // await page.getByRole('button', { name: 'Remove this expense' }).nth(1).click();

        // Invece se voglio fare un ciclo per rimuovere le spese dall'ultima alla prima, posso usare questo approccio.
        for (let i = 2; i >= 1; i--) {
            await page.getByRole('button', { name: 'Remove this expense' }).nth(i).click();
        }


        // Data della spesa
        await page.getByLabel('Select the date of the expense (Required)').click();

        for (let i = 0; i < 3; i++) {  // Ciclo per cliccare 3 volte sul pulsante "Go to previous month"
            await page.getByRole('button', { name: 'Go to previous month' }).click();
        }

        await page.getByRole('button', { name: '23' }).click();


        // Descrizione della spesa
        await page.getByRole('textbox', { name: 'Description' }).fill('Expense description');


        // Upload file
        await page.locator('input[type="file"]').setInputFiles('tests/fixtures/test.pdf')


        // Verify file uploaded
        await expect(page.getByText('test.pdf')).toBeVisible();


        // Click sul file caricato per eventuali azioni aggiuntive
        await page.getByRole('button', { name: 'test.pdf' }).click();


        // Submit la richiesta
        await page.getByRole('button', { name: 'Submit the request' }).click();


    });

});

// locator è un metodo di Page che permette di selezionare elementi nel DOM in base a un selettore CSS o a filtri specifici.
// filter è un metodo che permette di filtrare ulteriormente i risultati del locator in base a condizioni specifiche, come il testo contenuto nell'elemento.
```