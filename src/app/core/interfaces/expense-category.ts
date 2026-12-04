import { ExpenseCategoryName } from './enum';

/**
 * Interface representing an expense category.
 * The expense category defines the properties and constraints 
 * for a specific type of expense.
 */

export interface ExpenseCategory {
    id: string;
    name: ExpenseCategoryName;
    maxAmount: number;
    receiptRequired: boolean;
}



// VS Code counter: 7 code lines (08/10/2026)