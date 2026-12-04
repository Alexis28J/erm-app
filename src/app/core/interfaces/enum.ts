/**
 * Enum definitions for user roles, expense categories, and request statuses.
 * 
 * UserRole: Defines the roles a user can have within the application.
 * 
 * ExpenseCategoryName: Defines the different categories of expenses.
 * 
 * RequestStatus: Defines the possible statuses of a request.
 */


export enum UserRole {
    EMPLOYEE = 'EMPLOYEE',
    HR = 'HR'
}


export enum ExpenseCategoryName {
    TAXI = 'TAXI',
    TRAIN = 'TRAIN',
    MEAL = 'MEAL',
    HOTEL = 'HOTEL',
    FUEL = 'FUEL',
    OTHER = 'OTHER'
}


export enum RequestStatus {
    DRAFT = 'DRAFT',
    PENDING = 'PENDING',
    IN_PROGRESS = 'IN_PROGRESS',
    APPROVED = 'APPROVED',
    PARTIAL_APPROVED = 'PARTIAL_APPROVED',
    REJECTED = 'REJECTED'
}



// VS Code counter: 20 code lines (08/10/2026)