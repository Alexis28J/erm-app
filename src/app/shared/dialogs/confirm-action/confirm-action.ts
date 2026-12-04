import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';

/////////////////////////////////////////////////////////////////////////////////

/**
 * Confirm action dialog component
 * Provides a dialog interface to confirm or cancel an action.
 * 
 * This component is typically used to prompt the user for confirmation
 * before performing a critical action.
 */

@Component({
  imports: [MatDialogModule, MatButtonModule],
  selector: 'app-confirm-action',
  styleUrls: ['./confirm-action.scss'],
  templateUrl: './confirm-action.html',
})
export class ConfirmAction {

  /** Injection of the MatDialogRef to access the dialog instance */
  readonly dialogRef = inject(MatDialogRef<ConfirmAction>);


  /** Injection of the data passed to the dialog */
  readonly data = inject(MAT_DIALOG_DATA);


  /** 
   * Closes the dialog without confirming the action.
   * This method is typically called when the user cancels the action.
   */
  onCancel(): void {
    this.dialogRef.close(false);
  }


  /** 
   * Closes the dialog with confirmation of the action.
   * This method is typically called when the user confirms the action.
   */
  onConfirm(): void {
    this.dialogRef.close(true);
  }

}



// VS Code Counter: 20 code lines (08/10/2026)
