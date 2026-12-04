/** Angular modules */
import { inject, Injectable } from '@angular/core';

/** RxJS */
import { throwError } from 'rxjs';

/** Services */
import { RequestFormFacade } from './request-form.facade';
import { AuthService } from '../auth.service';
import { RefundRequestService } from '../refund-request.service';

/** Interfaces */
import { RefundRequest } from '../../interfaces/refund-request';
import { RequestStatus } from '../../interfaces/enum';
import { Expense } from '../../interfaces/expense';

///////////////////////////////////////////////////////////////////////////////////////

/**
 * Facade responsible for creating new refund requests.
 * 
 * This facade coordinates:
 * 
 * - managing request creation
 * 
 * - validating the request form before submission
 * 
 * - saving drafts of the request
 * 
 * - submitting the request for approval
 * 
 * It acts as an intermediary between the component and the underlying services
 * 
 * i.e., it handles the business logic while the component focuses on the UI.
 */

@Injectable({
    providedIn: 'root'
})

export class NewRequestFacade {

    /** Injection of required services */
    readonly formFacade = inject(RequestFormFacade);
    private authService = inject(AuthService);
    private refundRequestService = inject(RefundRequestService);


    /**
     * Builds a new RefundRequest object from the current form values.
     * 
     * The authenticated user is automatically assigned as the request owner.
     * 
     * @param status Target request status.
     * 
     * @returns New RefundRequest object.
     * 
     * @throws Error when the user is not found.
     */
    private buildRequest(
        status: RequestStatus
    ): RefundRequest {

        const currentUser = this.authService.getCurrentUser();

        if (!currentUser) {
            throw new Error(
                'User not found'
            );
        }

        return {

            userId: currentUser.id,

            referenceMonth: this.formFacade.requestForm
                .value.referenceMonth ?? '',

            noteEmployee: this.formFacade.requestForm
                .value.noteEmployee ?? '',

            noteHr: '',

            expenses: (
                this.formFacade.requestForm.value.expenses ?? []
            ) as Expense[],

            totalRequestedAmount: this.formFacade.totalRequestedAmount(),

            totalApprovedAmount: 0,

            status,

            creationDate: new Date().toISOString(),

            lastUpdateDate: new Date().toISOString()

        };
    }


    /** 
     * Creates a new refund request in "draft" status.
     * 
     * Draft requests can be modified later before submission.
     * 
     * @returns Observable returned by the refund request service.
     */
    saveDraft() {

        const request = this.buildRequest(RequestStatus.DRAFT);

        return this.refundRequestService.createRequest(request);

    }


    /** Validates and submits a new refund request.
     * 
     * If validation succeeds, the request is created (stored) with "pending" status
     * 
     * and becomes available for approval workflow.
     * 
     * @returns Observable returned by the refund request service.
     */
    submitRequest() {

        const validationError = this.formFacade.validateForm();

        if (validationError) {
            return throwError(
                () => new Error(
                    validationError
                )
            );
        }

        const request = this.buildRequest(
            RequestStatus.PENDING
        );

        return this.refundRequestService.createRequest(request);

    }

}



// VS Code Counter: 60 code lines (18/11/2026)