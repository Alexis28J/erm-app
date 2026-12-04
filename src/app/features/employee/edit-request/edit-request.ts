/** Angular and Material Design modules */
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';

/** Services */
import { Notification } from '../../../shared/notification-service/notification';
import { RequestFormFacade } from '../../../core/services/facades/request-form.facade';
import { EditRequestFacade } from '../../../core/services/facades/edit-request.facade';

/** Interfaces */
import { RefundRequest } from '../../../core/interfaces/refund-request';

/** Shared components */
import { TotalProgressBar } from '../../../shared/total-progress-bar/total-progress-bar';
import { ExpenseEditor } from '../../../shared/expense-editor/expense-editor';
import { RequestDetailsCard } from '../../../shared/request-details-card/request-details-card';

///////////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Edit request component for employees serving to modify their refund requests 
 * 
 * (refund requests with status "draft").
 * 
 * It provides a form for editing the request and handles saving it as a draft or submitting it.
 * 
 * This component uses the EditRequestFacade to manage the state and operations related to editing 
 * 
 * a refund request and the RequestFormFacade which manages the form state and validation.
 * 
 * In this way, it separates the presentation logic from the business logic, making the component easier to maintain and test.
 */


@Component({
  imports: [ReactiveFormsModule, MatCardModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatProgressSpinnerModule,
    MatSelectModule, MatIconModule, RouterLink,
    CommonModule, TotalProgressBar, MatTooltipModule,
    ExpenseEditor, RequestDetailsCard],
  providers: [RequestFormFacade, EditRequestFacade],
  selector: 'app-edit-request',
  styleUrls: ['./edit-request.scss'],
  templateUrl: './edit-request.html',
})

export class EditRequest {

  /** 
   * Constructor of the component that initializes the facade with the request data 
  */
  constructor() {

    const request = this.route.snapshot.data['request'] as RefundRequest;

    this.editRequestFacade.initialize(request);

  }


  /** 
   * Injection of the facade for editing the request 
  */
  editRequestFacade = inject(EditRequestFacade);


  /** 
   * Initialization of the protected facade for editing the request.
   * 
   * It provides access to the form facade which manages the form state and validation.
  */
  protected readonly editFacade = this.editRequestFacade.formFacade;


  /** Injection of the router, the active route, and the notification service */
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private notificationService = inject(Notification);


  /** 
   * Variable to store any form errors 
  */
  formError = '';


  /**
   * This method saves the request as a draft using the edit request facade.
   * 
   * It also handles any form errors that may occur during the save operation.
   */
  saveDraft(): void {

    this.formError = '';

    this.editRequestFacade.saveDraft()
      .subscribe({
        next: () => {
          this.notificationService.success(
            'Request saved as draft successfully'
          );

          this.router.navigate([
            '/employee/request-list'
          ]);
        },

        error: error => {
          this.formError = error.message;
        }
      });
  }


  /**
   * This method submits the request using the edit request facade.
   * 
   * It also handles any form errors that may occur during the submission.
   */
  submitRequest(): void {

    this.formError = '';

    this.editRequestFacade.submitRequest()
      .subscribe({
        next: () => {
          this.notificationService.success(
            'Request submitted sucessfully'
          );

          this.router.navigate([
            '/employee/request-list'
          ]);
        },
        error: error => {
          this.formError = error.message;
        }
      });
  }

}



// VS Code Counter: 76 code lines (20/11/2026)