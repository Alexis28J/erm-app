/** Angular modules */
import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

/** Interfaces */
import { RefundRequest } from '../../../../core/interfaces/refund-request';

////////////////////////////////////////////////////////////////////////////////

/**
 * Review Actions component is a Request detail sub-component that handles the display 
 * and management of review actions related to a refund request.
 * It provides buttons and triggers for actions like approving, rejecting, starting, 
 * or exiting the review process.
 */

@Component({
  imports: [CommonModule, MatButtonModule, MatIconModule, RouterLink],
  selector: 'app-review-actions',
  styleUrls: ['./review-actions.scss'],
  templateUrl: './review-actions.html',
})
export class ReviewActions {

  /**
   * Inputs for the Review Actions component
   * - request: The RefundRequest object containing the request details
   * - reviewMode: Boolean indicating if the component is in review mode
   */

  request = input.required<RefundRequest>();

  reviewMode = input.required<boolean>();


  /**
   * Outputs for the Review Actions component
   * - approve: Event emitted when the approve action is triggered
   * - reject: Event emitted when the reject action is triggered
   * - startReview: Event emitted when the start review action is triggered
   * - exitReview: Event emitted when the exit review action is triggered
   */

  approve = output<void>();

  reject = output<void>();

  startReview = output<void>();

  exitReview = output<void>();

}



// VS Code Counter: 20 code lines (21/10/2026)