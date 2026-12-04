import { ExpenseCategoryName } from './enum';

/**
 * Interface representing an expense limit.
 * 
 * The expense limit defines the maximum allowable amount and receipt requirements 
 * 
 * for a specific expense category.
 */

export interface ExpenseLimit {
    id: string;
    name: ExpenseCategoryName;
    maxAmount: number;
    receiptRequired: boolean;
}



// VS Code counter: 7 code lines (13/10/2026)