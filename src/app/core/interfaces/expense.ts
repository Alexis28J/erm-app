import { ExpenseCategoryName } from './enum';

/**
 * Interface definitions for expenses and expense attachments.
 * 
 * ExpenseAttachment: Represents a file attached to an expense.
 * 
 * Expense: Represents an employee's expense with details such as category, date, 
 * 
 * description, amounts, and attachments.
 */

export interface ExpenseAttachment {
    // id: string;  
    fileName: string;
    fileContent: string;
    fileType: string;
}

export interface Expense {
    id: string;
    category: ExpenseCategoryName;
    date: string;
    description: string;
    requestedAmount: number;
    approvedAmount?: number;
    noteHr?: string;

    attachments?: ExpenseAttachment[];
}



// VS Code counter: 16 code lines (08/10/2026)