/** Angular modules */
import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

/** RxJS operators */
import { catchError, map, of, switchMap } from 'rxjs';

/** Services */
import { UserService } from '../../../../core/services/user.service';
import { RefundRequestService } from '../../../../core/services/refund-request.service';

//////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Employee statistics component is a Employee Details sub-component that displays 
 * various statistics related to an employee's refund requests.
 * It provides computed signals for total requests, approved requests, rejected requests,
 * pending requests, total requested amount, and total approved amount.
 */

@Component({
  imports: [CommonModule, MatCardModule, MatIconModule],
  selector: 'app-employee-statistics',
  styleUrl: './employee-statistics.scss',
  templateUrl: './employee-statistics.html',
})
export class EmployeeStatistics {

  /** Dependency injection */
  private route = inject(ActivatedRoute)
  private userService = inject(UserService)
  private requestService = inject(RefundRequestService);


  /** Read-only signal for the employee ID */
  employeeID = toSignal(
    this.route.paramMap.pipe(
      map(params => params.get('id') ?? '')
    ),
    {
      initialValue: ''
    }
  );


  /** Read-only signal for the employee details */
  employee = toSignal(
    this.route.paramMap.pipe(
      switchMap(params =>
        this.userService.getUserById(params.get('id')!)
      )
    ),
    {
      initialValue: undefined
    }
  );


  /** Read-only signal for the employee's refund requests */
  requestsResource = toSignal(
    this.route.paramMap.pipe(
      switchMap(params =>
        this.requestService.getRequestsByUserId(params.get('id')!)
          .pipe(catchError(error => {
            console.error(error);
            return of([]);
          }))
      )
    ),
    {
      initialValue: []
    }
  );


  /** 
   * Computed signal for the total number of requests.
   * It excludes requests with status "DRAFT".
   */
  totalRequests = computed(
    () => this.requestsResource().filter(
      r => r.status !== 'DRAFT'
    ).length
  );


  /** 
   * Computed signal for the number of approved requests.
   * It counts only requests with status "APPROVED".
   */
  approvedRequests = computed(
    () => this.requestsResource().filter(
      r => r.status === 'APPROVED'
    ).length
  );


  /** 
   * Computed signal for the number of rejected requests.
   * It counts only requests with status "REJECTED".
   */
  rejectedRequests = computed(
    () => this.requestsResource().filter(
      r => r.status === 'REJECTED'
    ).length
  );


  /** 
   * Computed signal for the number of pending requests.
   * It counts requests with status "PENDING" or "IN_PROGRESS".
   */
  pendingRequests = computed(
    () => this.requestsResource().filter(
      r => r.status === 'PENDING' ||
        r.status === 'IN_PROGRESS'
    ).length
  );


  /** 
   * Computed signal for the total requested amount.
   * It sums the totalRequestedAmount of all requests excluding those with status "DRAFT".
   */
  totalRequestedAmount = computed(
    () => this.requestsResource().filter(
      r => r.status !== 'DRAFT'
    ).reduce(
      (sum, request) => sum + request.totalRequestedAmount,
      0
    )
  );


  /** 
   * Computed signal for the total approved amount.
   * It sums the totalApprovedAmount of all requests.
   */
  totalApprovedAmount = computed(
    () => this.requestsResource().reduce(
      (sum, request) => sum + (request.totalApprovedAmount ?? 0),
      0
    )
  );

}



// VS Code Counter: 87 code lines (02/12/2026)