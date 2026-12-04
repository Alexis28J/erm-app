/** Angular modules */
import { Component, computed, effect, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { RefundRequestService } from '../../../core/services/refund-request.service';
import { RefundRequest } from '../../../core/interfaces/refund-request';
import { FormBuilder } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { A11yModule } from '@angular/cdk/a11y';

/** Interfaces */
import { RequestStatus } from '../../../core/interfaces/enum';
import { AppConfig } from '../../../core/interfaces/app-config';
import { RequestWithUser } from '../../../core/interfaces/user';

/** Services */
import { UserService } from '../../../core/services/user.service';

/** Sub-components */
import { ExpenseList } from '../../../features/hr/request-detail/expense-list/expense-list';
import { RequestInfo } from '../../../features/hr/request-detail/request-info/request-info';
import { EmployeeNote } from '../../../features/hr/request-detail/employee-note/employee-note';
import { HrNotes } from '../../../features/hr/request-detail/hr-notes/hr-notes';
import { TotalRequestedApproved }
  from '../../../features/hr/request-detail/total-requested-approved/total-requested-approved';
import { ReviewActions } from '../../../features/hr/request-detail/review-actions/review-actions';

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Request Detail Component
 * This component displays the details of a refund request, including expenses, notes, 
 * and review actions.
 * 
 * It also handles the synchronization of the request data with the form 
 * and manages the component's state.
 * 
 * It uses various sub-components such as ExpenseList, RequestInfo, EmployeeNote, HrNotes, 
 * TotalRequestedApproved, and ReviewActions to present the request details comprehensively.
 */

@Component({
  imports: [MatCardModule, MatInputModule, MatFormFieldModule,
    CommonModule, ReactiveFormsModule, MatButtonModule,
    MatIconModule, MatTooltipModule, ExpenseList,
    A11yModule, RequestInfo, EmployeeNote,
    HrNotes, TotalRequestedApproved, ReviewActions],
  selector: 'app-request-detail',
  styleUrls: ['./request-detail.scss'],
  templateUrl: './request-detail.html',
})
export class RequestDetail implements OnInit {

  constructor() {

    /** 
     * This effect synchronizes the request resource with the current request signal and the form.
     * Whenever the request resource changes, it updates the current request signal 
     * and patches the form with the HR note.
     */
    effect(() => {

      const request = this.requestResource();

      if (!request) {
        return;
      }

      this.request.set(request);

      this.form.patchValue({
        noteHr: request.noteHr ?? ''
      });

    })

  }


  /** 
   * This lifecycle hook initializes the component by fetching 
   * the request details using the user service.
   * This ensures that the component has the latest request data when it is initialized.
   */
  ngOnInit() {
    this.userService.getRequestDetails(this.requestId).subscribe({
      next: (data) => this.requestData.set(data),
      error: (err) => console.error('Error fetching request details', err)
    })
  }


  /** Dependency injections */
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private refundRequestService = inject(RefundRequestService);
  private fb = inject(FormBuilder);
  private userService = inject(UserService);


  /** Request ID extracted from the URL */
  requestId = this.route.snapshot.paramMap.get('id') ?? '';


  /** Read-only signal for the raw refund request resource */
  requestResource = toSignal(
    this.refundRequestService.getRequestById(this.requestId!),
    {
      initialValue: null
    }
  );


  /** Signal containing the current refund request (updated based on the resource) */
  request = signal<RefundRequest | null>(null);


  /** Signal containing the request data enriched with user information */
  requestData = signal<RequestWithUser | null>(null);


  /** Signal indicating whether the request is in review mode */
  readonly reviewMode = signal(false);


  /** Form for HR resource notes */
  form = this.fb.group({
    noteHr: ['']
  });


  /** 
   * This computed signal calculates the total approved amount of all expenses 
   * in the current request.
   * It accumulates the approved amounts of all expenses in the request.
   */
  approvedTotal = computed(() => {

    const request = this.request();

    if (!request) {
      return;
    }

    return request.expenses.reduce(
      (sum, expense) => sum + (expense.approvedAmount ?? 0),
      0
    );

  });


  /**
   * This method updates the approved amount of a single expense within the current request.
   * This method ensures that the request's expenses are updated 
   * with the new approved amount without directly mutating the original request object.
   * 
   * @param expenseId The ID of the expense to update.
   * @param value The new approved amount for the expense.
   */
  updatedApprovedAmount(expenseId: string, value: number): void {

    const request = this.request();

    if (!request) {
      return;
    }

    const updatedRequest: RefundRequest = {

      ...request,
      expenses: request.expenses.map(expense =>
        expense.id === expenseId
          ? {
            ...expense,
            approvedAmount: value
          }
          : expense
      )
    };

    this.request.set(updatedRequest);
  };


  /** Variable for the form error message */
  formError = '';


  /** 
   * This method approves the current refund request (partially or fully) based 
   * on the approved amounts of its expenses.
   * 
   * Therefore the request status can be updated to either "partially approved" 
   * or "fully approved".
   */
  approveRequest(): void {

    const request = this.request();

    if (!request) {
      return;
    }

    /** Variable that contains the total approved amount of the expenses */
    const approvedAmount = this.approvedTotal() ?? 0;


    /** NOTE: Temporary case during development. Really it's not necessary. */
    /** Check if the request has approved expenses */
    if (this.approvedTotal() === 0) {
      this.formError = 'No expenses have been approved for this request!';
      return;
    }

    /** Variable that will hold the status of the request based on the approved amount */
    let status: RequestStatus;


    /** Check if the approved amount is less than the total requested amount */
    if (approvedAmount < request.totalRequestedAmount) {
      status = RequestStatus.PARTIAL_APPROVED;
    } else {
      status = RequestStatus.APPROVED;
    }


    /** Update the request with the calculated status (partial or approved) and the approved amount */
    const updatedRequest: RefundRequest = {

      ...request,

      status,
      noteHr: this.form.value.noteHr ?? '',
      totalApprovedAmount: approvedAmount,
      lastUpdateDate: new Date().toISOString()

    };


    /** Update the request status in the user interface */
    this.request.set(updatedRequest);


    /** Send the updated request to the server to save the changes */
    this.refundRequestService
      .updateRequest(updatedRequest.id!, updatedRequest)
      .subscribe({
        next: () => {
          this.router.navigate(['/hr/request-list']);
        }
      });

  }


  /** 
   * This method rejects the current refund request.
   * It sets the request status to rejected and updates the HR notes.
   * The approval amount is set to zero.
   */
  rejectRequest(): void {

    /** Get the current request from the local context (user interface) */
    const request = this.request();


    /** Check if the request exists, otherwise exit the method */
    if (!request) {
      return;
    }


    /** Create a new RefundRequest object updated with the rejected status and info from the form */
    const updatedRequest: RefundRequest = {

      ...request,

      status: RequestStatus.REJECTED,
      noteHr: this.form.value.noteHr ?? 'No HR Notes',
      totalApprovedAmount: 0,
      lastUpdateDate: new Date().toISOString()
    };


    /** Update the request status in the user interface before sending it to the server */
    this.request.set(updatedRequest);


    /** Send the updated request to the server to save the changes */
    this.refundRequestService
      .updateRequest(updatedRequest.id!, updatedRequest)
      .subscribe({
        next: () => {
          this.router.navigate(['/hr/request-list']);
        }
      });

  }


  /** Signal for the System configuration */
  config = signal<AppConfig>(
    this.route.snapshot.data['config']
  )


  /** 
   * This computed property retrieves the expense categories from the system configuration.
   */
  expenseCategories = computed(
    () => this.config().expenseLimits
  )


  /** 
   * This method returns the maximum allowed amount for a given expense category.
   * 
   * Note: If the category is not found, it returns 0.
  */
  getMaxAmount(categoryName: string): number {
    return this.expenseCategories()
      .find(c => c.name === categoryName)?.maxAmount ?? 0;
  }


  /** 
   * This computed property calculates the total allowed amount for the current request 
   * based on the expense categories and their maximum allowed amounts.
   * It accumulates the maximum allowed amounts for all expenses in the request.
   * 
   * Note: If the request is not found, it returns 0.
   */
  readonly totalAllowedAmount = computed(() => {

    const request = this.request();

    if (!request) {
      return 0;
    }

    return request.expenses.reduce((total, expense) => {
      const category = this.expenseCategories().find(
        c => c.name === expense.category
      )
      return total + (category?.maxAmount ?? 0);
    }, 0
    );
  });


  /** 
   * This computed property calculates the total requested amount for the current request.
   * It accumulates the requested amounts for all expenses in the request.
   * 
   * Note: If the request is not found, it returns 0.
   */
  readonly totalRequestedAmount = computed(() => {

    const request = this.request();

    if (!request) {
      return 0;
    }

    return request.expenses.reduce(
      (sum, expense) => sum + expense.requestedAmount,
      0
    );
  });


  /** 
   * This method initiates the review process for a refund request.
   * It sets the review mode to true and auto-fills the approved amounts 
   * based on the maximum allowed amounts for each expense category.
   * 
   * If the request is in the "pending" status, it updates the request status 
   * to "in-progress" and persists the changes.
   */
  startReview(): void {

    const request = this.request();

    if (!request) {
      return;
    }

    this.reviewMode.set(true);


    /** 
     * If the request is in the "pending" status, this block updates the request status 
     * to "in-progress" and auto-fills the approved amounts for each expense.
     */
    if (request.status === RequestStatus.PENDING) {

      const updatedRequest: RefundRequest = {
        ...request,
        status: RequestStatus.IN_PROGRESS,
        lastUpdateDate: new Date().toISOString(),
        expenses: request.expenses.map(expense => ({
          ...expense,
          approvedAmount: Math.min(
            expense.requestedAmount,
            this.getMaxAmount(expense.category)
          )
        }))
      };

      this.request.set(updatedRequest);

      this.refundRequestService
        .updateRequest(updatedRequest.id!, updatedRequest)
        .subscribe();
    }

  };

};



// VS Code Counter: 213 code lines (29/10/2026)
