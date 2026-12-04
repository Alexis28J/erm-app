/** Angular modules */
import {
  Component, effect, ElementRef,
  inject, input, output, viewChild
} from '@angular/core';
import { FormArray, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

/** Interfaces */
import { ExpenseLimit } from '../../core/interfaces/expense-limit';

/** Services */
import { FocusService } from '../focus-service/focus.service';

/** Shared components */
import { ProgressBar } from '../progress-bar/progress-bar';
import { AttachmentList } from '../attachment-list/attachment-list';
import { CustomDatepicker } from '../custom-datepicker/custom-datepicker';

///////////////////////////////////////////////////////////////////////////////////////////

/**
 * Expense Editor Component
 * This component is responsible for editing expenses, including managing expense groups, 
 * attachments, and related data. 
 */

@Component({
  imports: [ReactiveFormsModule, MatCardModule, MatButtonModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatIconModule, MatTooltipModule, ProgressBar,
    AttachmentList, CustomDatepicker],
  selector: 'app-expense-editor',
  styleUrls: ['./expense-editor.scss'],
  templateUrl: './expense-editor.html',
})
export class ExpenseEditor {

  /** Constructor that initializes the component and sets up the focus effect for the card */
  constructor() {

    /** Effect for focusing the card */
    effect(() => {

      const card = this.focusCard();

      if (card && card.nativeElement) {
        this.focusService.setCustomTarget(card);
      }

    });

  };


  /** Injection of the focus service */
  private focusService = inject(FocusService);


  /** ViewChild for the reference to the card to be focused */
  private focusCard = viewChild<ElementRef<HTMLElement>>('focusCard')


  /** Inputs */
  form = input.required<FormGroup>();
  expenses = input.required<FormArray>();
  expenseProgressData = input.required<any[]>();
  expenseCategories = input.required<ExpenseLimit[]>();


  /** 
   * Gets the expense groups from the expenses FormArray.
   * 
   * @returns An array of FormGroup representing the expense groups
   */
  get expenseGroups(): FormGroup[] {
    return this.expenses()
      .controls as FormGroup[];
  }


  /** Output for adding and removing expenses */
  addExpense = output<void>();
  removeExpense = output<number>();


  /** Output for selected files */
  filesSelected = output<{
    event: Event;
    index: number;
  }>();


  /** Output for removing attachments */
  removeAttachment = output<{
    expenseIndex: number;
    attachmentIndex: number;
  }>();


  /** 
   * Gets the maximum amount for a specific expense category.
   * If the category is not found, it returns 0.
   * 
   * @param categoryName The name of the expense category
   * @returns The maximum amount for the specified category
   */
  getMaxAmount(categoryName: string): number {

    return this.expenseCategories()
      .find(
        c => c.name === categoryName
      )?.maxAmount ?? 0;

  }


}



// VS Code Counter: 62 code lines (04/12/2026)

