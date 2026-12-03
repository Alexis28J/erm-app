import { RequestStatus } from "./enum";
import { Expense } from "./expense";


/**
 * Interface representing a refund request.
 * The refund request contains details about the user, reference month, creation and update dates,
 * status, total amounts, notes, and associated expenses.
 */


export interface RefundRequest {
    id?: string;  
    userId: string;   
    referenceMonth: string; 
    creationDate: string;   
    lastUpdateDate: string;  
    status: RequestStatus;
    totalRequestedAmount: number;
    totalApprovedAmount?: number;  
    noteEmployee?: string;
    noteHr?: string;
    expenses: Expense[];  
}



// VS Code counter: 15 code lines (08/10/2026)