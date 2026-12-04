import { Service, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';


/**
 * This service provides methods to display success and error notifications 
 * using Angular Material's MatSnackBar.
 */


@Service()
export class Notification {

    private snackBar = inject(MatSnackBar);

    /** 
     * Shows a success notification with the given message with a predefined duration and style.
     * Note: For now, the style is unused and only the duration is applied.
     * 
     * @param message The message to display in the success notification.
    */
    success(message: string): void {

        this.snackBar.open(
            message,
            '',
            {
                duration: 3000,
                panelClass: ['success-snackbar']
            }
        );

    }


    /** 
     * Shows an error notification with the given message with a predefined duration and style.
     * Note: For now, the style is unused and only the duration is applied.
     * 
     * @param message The message to display in the error notification.
     */
    error(message: string): void {

        this.snackBar.open(
            message,
            '',
            {
                duration: 5000,
                panelClass: ['error-snackbar']
            }
        )
    }
}



// VS Code Counter: 26 code lines (08/10/2026)