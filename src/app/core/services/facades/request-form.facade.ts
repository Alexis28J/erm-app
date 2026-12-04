/** Angular modules */
import { computed, inject, Injectable } from '@angular/core';
import { FormArray, FormBuilder, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';

/** RXJS */
import { startWith } from 'rxjs';

/** Services */
import { AttachmentService } from '../attachment.service';
import { ConfigService } from '../config-service';

/** Interfaces */
import { Expense } from '../../interfaces/expense';

////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Shared facade responsible for managing the refund request form.
 * 
 * This facade provides: 
 * 
 * - form creation
 * 
 * - expense management
 * 
 * - attachment management
 * 
 * - validation logic - computes totals and checks limits
 * 
 * Both NewRequestFacade and EditRequestFacade depend on this shared facade 
 * 
 * for form management.
 */

@Injectable({
    providedIn: 'root'
})

export class RequestFormFacade {

    /** Injection of required services */
    private fb = inject(FormBuilder);
    private configService = inject(ConfigService);
    private attachmentService = inject(AttachmentService);


    /** 
     * Main reactive form used to create and edit refund requests. 
    */
    readonly requestForm = this.fb.group({
        referenceMonth: ['', Validators.required],
        noteEmployee: [''],
        expenses: this.fb.array([])
    });


    /** 
     * This getter returns the expenses FormArray contained in the request form.
     * 
     * @returns FormArray of expenses (each representing a single expense).
    */
    get expenses(): FormArray {
        return this.requestForm.controls.expenses;
    }


    /**
     * This method creates a FormGroup representing a single expense. 
     * 
     * Existing values are used when populating the form with an existing expense,
     * 
     * otherwise default values are assigned.
     * 
     * @param expense Optional expense data used to populate the form.
     * 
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


    /**
     * This method adds a new empty expense to the form.
     */
    addExpense(): void {
        this.expenses.push(
            this.createExpenseForm()
        );
    }


    /**
     * This method removes an expense from the form.
     * 
     * @param index Position of the expense to remove.
     */
    removeExpense(index: number) {
        this.expenses.removeAt(index);
    }


    /**
     * This method replaces all current expenses with the provided list of expenses.
     * 
     * This is used when loading an existing request.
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


    /**
     * This signal contains and tracks the current values of the expenses in the form.
     * 
     * It's read-only and reflects the current state of the expenses in the form.
     */
    readonly expensesValue = toSignal(
        this.expenses.valueChanges.pipe(
            startWith(this.expenses.getRawValue())
        ),
        {
            initialValue: []
        }
    );


    /**
     * This signal contains the current configuration of the application 
     * 
     * loaded from the config service.
     * 
     * When the configuration changes, this signal will automatically update.
     */
    readonly config = this.configService.config;


    /**
     * This computed signal returns the list of limits for each expense category.
     * 
     * It reflects the current expense limits based on the configuration.
     * 
     * If no expense limits are defined or available, it will return an empty array.
     */
    readonly expenseCategories = computed(
        () => this.config()?.expenseLimits ?? []
    );


    /**
     * This computed signal returns the progress data for each expense.
     * 
     * Each entry i.e., each item in the array, represents an expense with its category 
     * 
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


    /**
     * This computed signal calculates the total requested amount for all expenses.
     * 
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


    /** 
     * This computed signal calculates the maximum reimbursable amount 
     * 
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


    /**
     * This method validates the refund request form.
     * 
     * It checks that all required fields are filled and that there is at least one expense added.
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


    /**
     * This method converts uploaded files into attachments and associates them with the specified expense.
     * 
     * @param event File input change event containing the selected files.
     * 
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


    /**
     * This method removes an attachment from the specified expense.
     * 
     * @param expenseIndex Index of the expense from which to remove the attachment.
     * 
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



