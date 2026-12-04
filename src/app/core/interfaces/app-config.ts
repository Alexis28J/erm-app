import { ExpenseLimit } from './expense-limit'

/**
 * Interface representing the application configuration.
 * 
 * This configuration allows managing the expense limits rules for each expense category.
 */

export interface AppConfig {
    id: string;
    expenseLimits: ExpenseLimit[];
}



// VS Code counter: 5 code lines (13/10/2026)