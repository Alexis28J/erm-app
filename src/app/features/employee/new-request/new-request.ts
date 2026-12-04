/** Angular and Material Design modules */
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatButtonModule } from "@angular/material/button";
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { CommonModule } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';

/** Services */
import { Notification } from '../../../shared/notification-service/notification';
import { NewRequestFacade } from '../../../core/services/facades/new-request.facade';
import { RequestFormFacade } from '../../../core/services/facades/request-form.facade';

/** Shared components */
import { TotalProgressBar } from '../../../shared/total-progress-bar/total-progress-bar';
import { ExpenseEditor } from '../../../shared/expense-editor/expense-editor';
import { RequestDetailsCard } from '../../../shared/request-details-card/request-details-card';

///////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * New request component for employees to create new refund requests.
 * 
 * It provides a form for entering request details and handles saving as "draft"
 * 
 * or submitting the request.
 * 
 * This component uses the NewRequestFacade to manage the state and operations 
 * 
 * related to creating a new request and the RequestFormFacade which manages 
 * 
 * the form state and validation.
 * 
 * In this way, it separates the presentation logic from the business logic, 
 * 
 * making the component easier to maintain and test.
 */

@Component({
  imports: [ReactiveFormsModule, MatFormFieldModule, MatButtonModule,
    MatCardModule, MatIconModule, RouterLink,
    MatInputModule, CommonModule, TotalProgressBar,
    MatTooltipModule, ExpenseEditor, RequestDetailsCard],
  providers: [RequestFormFacade, NewRequestFacade],
  selector: 'app-new-request',
  styleUrls: ['./new-request.scss'],
  templateUrl: './new-request.html',
})

export class NewRequest {

  /** 
   * Injection of the facade for creating a new request 
  */
  newRequestFacade = inject(NewRequestFacade);


  /** 
   * Protected facade for creating a new request 
  */
  protected readonly newFacade = this.newRequestFacade.formFacade;


  /** Injection of the router and the notification service */
  private router = inject(Router);
  private notificationService = inject(Notification);


  /** 
   * Variable to store any form errors 
  */
  formError = '';


  /**
   * This method saves the current request as a draft using the new request facade.
   * 
   * It also handles success and error notifications accordingly.
   */
  saveDraft(): void {

    this.formError = '';

    this.newRequestFacade.saveDraft()
      .subscribe({

        next: () => {

          this.notificationService.success(
            'Request saved as draft sucessfully'
          );

          this.router.navigate([
            '/employee/dashboard'
          ]);
        },
        error: error => {
          this.formError = error.message;
        }
      });
  }


  /**
   * This method submits the current request using the new request facade.
   * 
   * It also handles success and error notifications accordingly.
   */
  submitRequest(): void {

    this.formError = '';

    this.newRequestFacade.submitRequest()
      .subscribe({

        next: () => {
          this.notificationService.success(
            'Request submitted successfully'
          );

          this.router.navigate([
            '/employee/dashboard'
          ]);
        },
        error: error => {
          this.formError = error.message;
        }
      });
  }

}



// VS Code Counter: 67 code lines (17/11/2026)