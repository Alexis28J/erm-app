/** Angular modules */
import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule, MatLabel } from '@angular/material/input';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

/** Interfaces */
import { RefundRequest } from '../../../../core/interfaces/refund-request';

///////////////////////////////////////////////////////////////////////////////////////

/**
 * HR Notes component is a Request detail sub-component that handles the display 
 * and management of HR notes related to a refund request.
 */

@Component({
  imports: [CommonModule, MatCardModule, MatIconModule,
    MatFormFieldModule, MatInputModule, MatLabel,
    ReactiveFormsModule],
  selector: 'app-hr-notes',
  styleUrls: ['./hr-notes.scss'],
  templateUrl: './hr-notes.html',
})
export class HrNotes {

  /** 
   * Inputs 
   * - form: The FormGroup instance for the HR notes form
   * - reviewMode: Boolean indicating if the component is in review mode
   * - request: The RefundRequest object containing the request details
  */

  form = input.required<FormGroup>();

  reviewMode = input.required<boolean>();

  request = input.required<RefundRequest>();

}



// VS Code Counter: 21 code lines (04/12/2026)