import { effect, inject, Injectable, signal } from '@angular/core';
import { RequestFormFacade } from './request-form.facade';
import { AuthService } from '../auth.service';
import { RefundRequestService } from '../refund-request.service';
import { RequestStatus } from '../../interfaces/enum';
import { RefundRequest } from '../../interfaces/refund-request';
import { Expense } from '../../interfaces/expense';
import { throwError } from 'rxjs';


/**
 * Facade responsible for the Edit Request workflow.
 *
 * This facade coordinates:
 * - loading request data provided by the resolver
 * - populating the request form
 * - saving draft changes
 * - submitting the edited request
 *
 * It acts as an intermediary between the component and the underlying services,
 * i.e., it handles the business logic while the component focuses on the UI.
 */


@Injectable({
    providedIn: 'root'
})
export class EditRequestFacade {

    constructor() {

        /** EFFETTO PER POPOLARE IL FORM QUANDO LA RICHIESTA VIENE CARICATA */
        /**
         * Effect that populates the form when the request is loaded.
         * It checks if the request exists and if the form has not been initialized yet.
         * If both conditions are met, it patches the form with the request data and populates the expenses.
         * Finally, it sets the initialized flag to true.
         */
        effect(() => {

            const request = this.request();

            if (!request || this.initialized) {
                return;
            }

            this.formFacade.requestForm.patchValue({

                referenceMonth: request.referenceMonth,
                noteEmployee: request.noteEmployee ?? '',

            });

            this.formFacade.populateExpenses(request.expenses);
            this.initialized = true;

        });

    }


    /** INIEZIONE DEI SERVIZI E VARIABILI NECESSARIE PER LA MODIFICA DELLA RICHIESTA */
    readonly formFacade = inject(RequestFormFacade);
    private authService = inject(AuthService);
    private refundRequestService = inject(RefundRequestService);
    private initialized = false;


    /** SEGNALE PER MEMORIZZARE LA RICHIESTA CARICATA DAL RESOLVER */
    /** 
     * Signal that contains the request (RefundRequest object) loaded 
     * by the resolver (request-resolver).
     * 
     * When the signal changes, the form is automatically 
     * populated through the initialization effect.
    */
    readonly request = signal<RefundRequest | null>(null);


    /** METODO PER INIZIALIZZARE IL FACADE CON LA RICHIESTA CARICATA DAL RESOLVER */
    /**
     * Method that resets the form.
     * Calls populateExpenses with an empty array.
     * Resets the initialized flag.
     * Updates the request signal with the existing request loaded by the resolver (request-resolver).
     * 
     * @param request Request loaded by the resolver.
     */
    initialize(request: RefundRequest): void {
        this.formFacade.requestForm.reset();
        this.formFacade.populateExpenses([]);
        this.initialized = false;
        this.request.set(request);
    }


    /** METODO PRIVATO PER COSTRUIRE LA STRUTTURA DELLA RICHIESTA AGGIORNATA */
    /**  
     * Creates an updated RefundRequest object using the current form values.
     * The original request data is preserved while editable fields are replaced 
     * with the current form state.
     * 
     * @param status Target request status.
     * @returns Updated RefundRequest object.
     * @throws Error when the request is not loaded.
     */
    private buildRequest(
        status: RequestStatus
    ): RefundRequest {

        const request = this.request();

        if (!request) {
            throw new Error('Request not loaded');
        }

        return {

            ...request,

            referenceMonth: this.formFacade.requestForm.value.referenceMonth ?? '',

            noteEmployee: this.formFacade.requestForm.value.noteEmployee ?? '',

            expenses: (this.formFacade.requestForm.value.expenses ?? []) as Expense[],

            totalRequestedAmount: this.formFacade.totalRequestedAmount(),

            status,

            lastUpdateDate: new Date().toISOString()

        };

    }


    /** METODO PER SALVARE LA RICHIESTA COME BOZZA */
    /**
     * Saves the current request as a draft.
     * The request remains editable (by the employee) and is stored with "draft" status.
     * 
     * @returns Observable returned by the updateRequest method of the RefundRequestService.
     */
    saveDraft() {

        const request = this.buildRequest(RequestStatus.DRAFT);

        return this.refundRequestService.updateRequest(request.id!, request);

    }


    /** METODO PER INVIARE LA RICHIESTA */
    /**
     * The request status is changed to "pending" and can no longer be edited.
     * 
     * @returns Observable returned by the updateRequest method of the RefundRequestService.
     * @throws Error when the user is not found or the form is invalid.
     */
    submitRequest() {

        const currentUser = this.authService.getCurrentUser();

        if (!currentUser) {
            return throwError(
                () => new Error('User not found')
            );
        }

        const validationError = this.formFacade.validateForm();

        if (validationError) {

            return throwError(
                () => new Error(validationError)
            );
        }

        const request = this.buildRequest(RequestStatus.PENDING);

        return this.refundRequestService.updateRequest(request.id!, request);

    }

}



// VS Code Counter: 75 code lines (20/11/2026)




