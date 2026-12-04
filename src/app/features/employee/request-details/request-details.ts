/** Angular and Material Design modules */
import {
  Component, computed, effect,
  ElementRef, signal, viewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';

/** Interfaces */
import { AppConfig } from '../../../core/interfaces/app-config';
import { RefundRequest } from '../../../core/interfaces/refund-request';

/** Services */
import { RefundRequestService } from '../../../core/services/refund-request.service';
import { FocusService } from '../../../shared/focus-service/focus.service';

/** Shared components */
import { AttachmentList } from '../../../shared/attachment-list/attachment-list';
import { ProgressBar } from '../../../shared/progress-bar/progress-bar';
import { TotalProgressBar } from '../../../shared/total-progress-bar/total-progress-bar';

///////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Request Details Component
 *
 * This component displays the details of a refund request, including the requested expenses,
 * the maximum allowed amounts for each expense category, and the total allowed and requested amounts.
 * It also manages focus for the request card and interacts with the relevant services to fetch
 * and display the request data.
 */

@Component({
  imports: [CommonModule, MatCardModule, MatIconModule,
    MatButtonModule, RouterLink, MatProgressSpinnerModule,
    ProgressBar, TotalProgressBar, AttachmentList,
    MatTooltipModule],
  selector: 'app-request-details',
  styleUrls: ['./request-details.scss'],
  templateUrl: './request-details.html',
})
export class RequestDetails {

  /** 
   * This constructor initializes the effect that monitors the focusCard signal
   * and sets the custom focus target when the card appears in the DOM.
   */
  constructor() {

    /** 2. Effect that monitors the focusCard signal */
    effect(() => {
      const card = this.focusCard();

      /** 3. As soon as the card appears in the DOM (becomes different from undefined), 
       * act accordingly */
      if (card) {
        this.focusService.setCustomTarget(card);
      }
    })

  }

  /** Injection of services and retrieval of the refund request ID */
  private route = inject(ActivatedRoute);
  private refundRequestService = inject(RefundRequestService);
  private focusService = inject(FocusService);


  /** 1. Remove .required() -> Now returns ElementRef or undefined */
  /** Signal for the focus card */
  private focusCard = viewChild<ElementRef<HTMLElement>>('focusCard');


  /** Signal for the System configuration */
  config = signal<AppConfig>(
    this.route.snapshot.data['config']
  )


  /** Signal for the expense categories */
  expenseCategories = computed(() =>
    this.config().expenseLimits
  )


  /** Retrieval of the refund request ID */
  private requestId = this.route.snapshot.paramMap.get('id');


  /** 
   * Conversion of the observable into a signal.
   * This signal is read-only and represents the current state of the refund request.
  */
  request = toSignal<RefundRequest | null>(
    this.refundRequestService
      .getRequestById(this.requestId!),
    {
      initialValue: null
    }
  );


  /**  
   * This method returns the maximum allowed amount for a specific expense category.
   * It looks up the expense category by name and retrieves its maximum allowed amount.
   * 
   * @param categoryName The name of the expense category.
   * @returns The maximum allowed amount for the specified category.
  */
  getMaxAmount(categoryName: string): number {
    return this.expenseCategories()
      .find(c => c.name === categoryName)?.maxAmount ?? 0;
  }


  /** 
   * This computed signal calculates the total allowed amount for the expenses in the request.
   * It iterates over each expense in the request and sums up the maximum allowed amounts 
   * based on the expense categories.
   * 
   * @returns The total allowed amount for the expenses in the request.
   */
  readonly totalAllowedAmount = computed(() => {

    const request = this.request();

    if (!request) {
      return 0;
    }

    return request.expenses.reduce((total, expense) => {
      // const category = EXPENSE_CATEGORIES.find(
      //   c => c.name === expense.category
      // );

      const category = this.expenseCategories().find(
        c => c.name === expense.category
      );

      return total + (category?.maxAmount ?? 0);
    }, 0
    );

  });


  /** 
   * This computed signal calculates the total requested amount for the expenses in the request.
   * It iterates over each expense and sums up the requested amounts.
   * 
   * @returns The total requested amount for the expenses in the request.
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

}



// VS Code Counter: 85 code lines (04/12/2026)




