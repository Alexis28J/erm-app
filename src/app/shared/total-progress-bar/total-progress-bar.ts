import { Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Total progress bar component that displays the usage of the requested amount relative 
 * to the allowed amount.
 * 
 * It computes the percentage and determines the appropriate CSS class 
 * based on the usage level.
 */

@Component({
  imports: [CommonModule],
  selector: 'app-total-progress-bar',
  styleUrl: './total-progress-bar.scss',
  templateUrl: './total-progress-bar.html',
})
export class TotalProgressBar {

  /** Inputs for the requested and allowed amounts */
  requestedAmount = input.required<number>();
  allowedAmount = input.required<number>();


  /** 
   * Computes the percentage of the requested amount relative to the allowed amount.
   * Returns 0 if the allowed amount is not defined.
   */
  percentage = computed(() => {

    const requested = this.requestedAmount();
    const allowed = this.allowedAmount();

    if (!allowed) {
      return 0;
    }

    return Math.min(
      (requested / allowed) * 100,
      100
    );

  });


  /** 
   * Computes the CSS class for the progress bar based on the computed percentage.
   * Returns 'safe' for percentages up to 50, 'warning' for percentages up to 80,
   * and 'danger' for percentages above 80.
   */
  totalProgressClass = computed(() => {
    const percent = this.percentage();

    if (percent <= 50) {
      return 'safe';

    } else if (percent > 50 && percent <= 80) {
      return 'warning';

    } else {
      return 'danger';
    }
  });

}



// VS Code Counter: 33 code lines (08/10/2026)