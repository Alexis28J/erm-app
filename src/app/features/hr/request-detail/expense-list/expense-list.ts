/** Angular modules */
import {
  afterNextRender, Component, ElementRef,
  inject, input, output, viewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { A11yModule } from '@angular/cdk/a11y';

/** Services */
import { FocusService } from '../../../../shared/focus-service/focus.service';

/** Interfaces */
import { RefundRequest } from '../../../../core/interfaces/refund-request';
import { ExpenseLimit } from '../../../../core/interfaces/expense-limit';

/** Shared components */
import { ProgressBar } from '../../../../shared/progress-bar/progress-bar';
import { AttachmentList } from '../../../../shared/attachment-list/attachment-list';

////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Expense list component is a Request detail sub-component that handles the display 
 * and management of expense items.
 * This sub-component is responsible for rendering the list of expenses 
 * and managing their approval amounts.
 */

@Component({
  selector: 'app-expense-list',
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule,
    MatTooltipModule,
    ProgressBar,
    AttachmentList,
    A11yModule
  ],
  templateUrl: './expense-list.html',
  styleUrls: ['./expense-list.scss']
})
export class ExpenseList {

  /** Constructor that initializes the focus on the card element */
  constructor() {

    afterNextRender(() => {
      this.focusService.setCustomTarget(this.focusCard());
    });

  }


  /** Reference to the focus card (DOM element) */
  private focusCard = viewChild.required<ElementRef<HTMLElement>>('focusCard');


  /** Focus service injection */
  private focusService = inject(FocusService);


  /** Inputs */
  request = input.required<RefundRequest>();

  reviewMode = input(false);

  formError = input('');

  expenseLimits = input.required<ExpenseLimit[]>();


  /** Outputs */
  approvedAmountChanged = output<{
    expenseId: string;
    value: number;
  }>();


  /**
   * This method retrieves the maximum allowed amount for a given expense category.
   * UI-only support method
   * 
   * @param categoryName The name of the expense category
   * @returns The maximum allowed amount for the given category
   */
  getMaxAmount(categoryName: string): number {

    return this.expenseLimits()
      .find(limit => limit.name === categoryName)
      ?.maxAmount ?? 0;

  }

}



// VS Code Counter: 56 code lines (04/12/2026)