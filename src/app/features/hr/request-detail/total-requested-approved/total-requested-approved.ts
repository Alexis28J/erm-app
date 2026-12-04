/** Angular modules */
import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

/** Shared components */
import { TotalProgressBar } from '../../../../shared/total-progress-bar/total-progress-bar';

///////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Total Requested Approved component is a Request detail sub-component that handles the display 
 * of total requested, allowed, and approved amounts related to a refund request.
 * It provides a summary view of the financial aspects of the request.
 */

@Component({
  imports: [CommonModule, MatCardModule, MatIconModule, TotalProgressBar],
  selector: 'app-total-requested-approved',
  styleUrls: ['./total-requested-approved.scss'],
  templateUrl: './total-requested-approved.html',
})
export class TotalRequestedApproved {

  /**
   * Inputs for the Total Requested Approved component
   * - requestedAmount: The total requested amount
   * - allowedAmount: The total allowed amount
   * - approvedAmount: The total approved amount
   */

  requestedAmount = input.required<number>();

  allowedAmount = input.required<number>();

  approvedAmount = input.required<number>();

}



// VS Code Counter: 16 code lines (21/10/2026)

