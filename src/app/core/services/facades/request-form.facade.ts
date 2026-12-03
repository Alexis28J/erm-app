import { computed, inject, Injectable } from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { AttachmentService } from '../attachment.service';
import { Expense } from '../../interfaces/expense';
import { toSignal } from '@angular/core/rxjs-interop';
import { startWith } from 'rxjs';
import { ConfigService } from '../config-service';


/**
 * Shared facade responsible for managing the refund request form.
 * 
 * This facade provides: 
 * - form creation
 * - expense management
 * - attachment management
 * - validation logic - computes totals and checks limits
 * 
 * Both NewRequestFacade and EditRequestFacade depend on this shared facade 
 * for form management.
 */


@Injectable({
    providedIn: 'root'
})

export class RequestFormFacade {

    /** INIEZIONE DELLE DIPENDENZE */
    private fb = inject(FormBuilder);
    private configService = inject(ConfigService);
    private attachmentService = inject(AttachmentService);


    /** VARIABILE CHE RAPPRESENTA IL FORM REATTIVO PER LA RICHIESTA DI RIMBORSO */
    /** 
     * Main reactive form used to create and edit refund requests.
     * */
    readonly requestForm = this.fb.group({
        referenceMonth: ['', Validators.required],
        noteEmployee: [''],
        expenses: this.fb.array([])
    });


    /** GETTER PER L'ARRAY DELLE SPESE DEL FORM */
    /** 
     * Returns the expenses FormArray contained in the request form.
     * @returns FormArray of expenses (each representing a single expense).
    */
    get expenses(): FormArray {
        return this.requestForm.controls.expenses;
    }


    /** METODO PRIVATO PER CREARE UN FORM GROUP PER UNA SINGOLA SPESA */
    /**
     * Creates a FormGroup representing a single expense. 
     * 
     * Existing values are used when populating the form with an existing expense,
     * otherwise default values are assigned.
     * 
     * @param expense Optional expense data used to populate the form.
     * @returns expense FormGroup representing the single expense.
     */
    private createExpenseForm(
        expense?: Partial<Expense>
    ) {
        return this.fb.group({
            id: [expense?.id ?? crypto.randomUUID()],
            date: [expense?.date ?? '', Validators.required],
            category: [expense?.category ?? '', Validators.required],
            description: [expense?.description ?? ''],
            requestedAmount: [expense?.requestedAmount ?? null, Validators.required],
            approvedAmount: [expense?.approvedAmount ?? 0],
            attachments: [expense?.attachments ?? []]
        });
    }


    /** METODO PER AGGIUNGERE UNA NUOVA SPESA AL FORM */
    /**
     * Adds a new empty expense to the form.
     */
    addExpense(): void {
        this.expenses.push(
            this.createExpenseForm()
        );
    }


    /** METODO PER RIMUOVERE UNA SPESA DAL FORM */
    /**
     * Removes an expense form the form.
     * 
     * @param index Position of the expense to remove.
     */
    removeExpense(index: number) {
        this.expenses.removeAt(index);
    }


    /** METODO PER POPOLARE LE SPESE NEL FORM */
    /**
     * Replaces all current expenses with the provided list of expenses.
     * 
     * Using when loading an existing request.
     * 
     * @param expenses List of expenses to populate the form with.
     */
    populateExpenses(
        expenses: Expense[]
    ): void {

        this.expenses.clear();

        expenses.forEach(expense => {

            this.expenses.push(
                this.createExpenseForm(expense)
            );

        });
    }


    /** SIGNAL PER TENERE TRACCIA DEI VALORI DELLE SPESE (IMPORTO RICHIESTO, CATEGORIA, ETC.) */
    /**
     * Signal that contains and tracks the current values of the expenses in the form.
     */
    readonly expensesValue = toSignal(
        this.expenses.valueChanges.pipe(
            startWith(this.expenses.getRawValue())
        ),
        {
            initialValue: []
        }
    );


    /** SIGNAL PER LA CONFIGURAZIONE DELL'APPLICAZIONE */
    /**
     * Signal that contains the current configuration of the application 
     * loaded from the config service.
     * 
     * When the configuration changes, this signal will automatically update.
     */
    readonly config = this.configService.config;


    /** COMPUTED DELLE CATEGORIE DI SPESA */
    /**
     * Computed signal that returns the list of limits for each expense category.
     * Reflects the current expense limits based on the configuration.
     * 
     * If no expense limits are defined or available, it will return an empty array.
     */
    readonly expenseCategories = computed(
        () => this.config()?.expenseLimits ?? []
    );


    /** COMPUTED PER OTTENERE I DATI DI PROGRESSO DELLE SPESE (CATEGORIA E IMPORTO RICHIESTO) */
    /**
     * Computed signal that returns the progress data for each expense.
     * Each entry i.e., each item in the array, represents an expense with its category 
     * and the requested amount.
     */
    readonly expenseProgressData = computed(
        () =>
            this.expensesValue().map(
                (expense: Expense) => ({
                    category: expense.category ?? '',
                    amount: Number(expense.requestedAmount ?? 0)
                })
            )
    );


    /** COMPUTED PER OTTENERE L'IMPORTO TOTALE RICHIESTO PER LE SPESE */
    /**
     * Computed signal that calculates the total requested amount for all expenses.
     * Returns the sum of all requested amounts for the expenses.
     */
    readonly totalRequestedAmount = computed(
        () => {
            const expenses = this.expensesValue();

            return expenses.reduce(
                (total: number, expense: Expense) =>
                    total + (expense.requestedAmount ?? 0),
                0
            );
        }
    );


    /** COMPUTED PER OTTENERE L'IMPORTO MASSIMO CONSENTITO PER LE SPESE 
     * (SOMMA DEI MASSIMI PER CATEGORIA O TOTALE MASSIMO CONSENTITO)
     */
    /** 
     * Computed signal that calculates the maximum reimbursable amount 
     * according to configured expense limits.
     */
    readonly totalAllowedAmount = computed(
        () => {
            const expenses = this.expensesValue();

            return expenses.reduce(
                (total: number, expense: Expense) => {
                    const category = this.expenseCategories()
                        .find(c => c.name === expense.category);

                    return total + (category?.maxAmount ?? 0);
                },
                0
            );
        }
    );


    /** METODO PER VALIDARE IL FORM (CONTROLLA CHE TUTTI I CAMPI RICHIESTI SIANO COMPILATI E CHE CI SIA ALMENO UNA SPESA) */
    /**
     * Validates the refund request form.
     * Checks that all required fields are filled and that there is at least one expense added.
     * 
     * @returns Validation error message if the form is invalid, otherwise null.
     */
    validateForm(): string | null {

        if (this.requestForm.invalid) {
            this.requestForm.markAllAsTouched();
            return ('Please fill in all required fields')
        }


        if (this.expenses.length === 0) {
            return ('Please add at least one expense')
        };

        return null;
    }


    /** METODO PER GESTIRE LA SELEZIONE DEI FILE ALLEGATI PER LE SPESE */
    /**
     * Converts uploaded files into attachments and associates them with the specified expense.
     * @param event File input change event containing the selected files.
     * @param expendeIndex Target expense index to associate the attachments with.
     */
    async onFilesSelected(
        event: Event,
        expendeIndex: number
    ): Promise<void> {

        const files = (event.target as HTMLInputElement).files;

        if (!files?.length) {
            return;
        }

        const expense = this.expenses.at(expendeIndex);

        const attachments = expense.get('attachments')?.value ?? [];

        for (const file of Array.from(files)) {
            attachments.push(
                await this.attachmentService
                    .fileToAttachment(file)
            );
        }

        expense.patchValue({
            attachments
        });
    }


    /** METODO PER RIMUOVERE UN FILE ALLEGATO (PER OGNI SINGOLA SPESA) */
    /**
     * Removes an attachment from the specified expense.
     * 
     * @param expenseIndex Index of the expense from which to remove the attachment.
     * @param attachmentIndex Index of the attachment to be removed.
     */
    removeAttachment(
        expenseIndex: number,
        attachmentIndex: number
    ): void {
        const expense = this.expenses.at(expenseIndex);

        const attachments = [
            ...(expense.value.attachments ?? [])
        ];

        attachments.splice(
            attachmentIndex,
            1
        );

        expense.patchValue({
            attachments
        });
    }

}



// VS Code Counter: 144 code lines (20/11/2026)



