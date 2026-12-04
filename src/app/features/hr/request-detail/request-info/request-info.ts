/** Angular modules */
import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

/** Interfaces */
import { RefundRequest } from '../../../../core/interfaces/refund-request';

////////////////////////////////////////////////////////////////////////////////

/**
 * Request Info component is a Request detail sub-component that handles the display 
 * of basic request information related to a refund request.
 * It serves as a summary view for the request, providing key details at a glance.
 */

@Component({
  imports: [MatCardModule, MatIconModule, CommonModule],
  selector: 'app-request-info',
  styleUrls: ['./request-info.scss'],
  templateUrl: './request-info.html',
})
export class RequestInfo {

  /** 
   * Inputs for the Request Info component
   * - request: The RefundRequest object containing the request details
   * - reviewMode: Boolean indicating if the component is in review mode
   * - requestData: Additional request data, can be of any type or null
   */

  request = input.required<RefundRequest>();

  reviewMode = input(false);

  requestData = input<any | null>(null);

}



// VS Code Counter: 16 code lines (22/10/2026)