import { Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Progress bar component that displays the usage of a category's amount relative 
 * to its maximum amount.
 * 
 * It computes the percentage and determines the appropriate CSS class based on the usage level.
 */

@Component({
  imports: [CommonModule],
  selector: 'app-progress-bar',
  styleUrl: './progress-bar.scss',
  templateUrl: './progress-bar.html',
})
export class ProgressBar {

  /** Input signals for the category, amount, and maximum amount */
  category = input.required<string>();
  amount = input.required<number>();
  maxAmount = input.required<number>();


  /** 
   * Computes the percentage of the amount relative to the maximum amount.
   * This calculation ensures that the percentage does not exceed 100.
   * 
   * Returns 0 if the maximum amount is not defined.
   */
  readonly percentage = computed(() => {

    const max = this.maxAmount();
    const amount = Number(this.amount() || 0);

    if (!max) {
      return 0;
    }

    return max ? Math.min(
      (amount / max) * 100,
      100
    ) : 0;
  });


  /** 
   * Determines the CSS class for the progress bar based on the computed percentage.
   * Returns 'safe' for percentages up to 60, 'warning' for percentages up to 85,
   * and 'danger' for percentages above 85.
   */
  readonly progressClass = computed(() => {
    const percent = this.percentage();

    if (percent <= 60) {
      return 'safe';
    }

    if (percent <= 85) {
      return 'warning';
    }

    return 'danger';
  });

}



// VS Code Counter: 34 code lines (13/10/2026)