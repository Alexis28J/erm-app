import { ResolveFn } from '@angular/router';
import { RefundRequest } from '../core/interfaces/refund-request';
import { inject } from '@angular/core';
import { RefundRequestService } from '../core/services/refund-request.service';


/**
 * This resolver is responsible for fetching a specific refund request based on the route parameter 'id'.
 * It ensures that the refund request is available before the route is activated.
 * 
 * @returns An observable containing the requested refund request.
 */


export const requestResolver: ResolveFn<RefundRequest> = (route) => {

  /** INIIZIALIZZAZIONE DEL SERVIZIO DI RICHIESTE DI RIMBORSO */
  /**
   * Initializes the refund request service by injecting it into the resolver.
   * This ensures that the service is available for use within the resolver.
   */
  const refundRequestService = inject(RefundRequestService);


  /** ESTRAZIONE DELL'ID DELLA RICHIESTA DAI PARAMETRI DEL ROUTE */
  /**
   * Extracts the request ID from the route parameters.
   * This ID is used to fetch the specific refund request from the service.
   */
  const id = route.paramMap.get('id');


  /** CONTROLLA CHE L'ID DELLA RICHIESTA SIA PRESENTE */
  /**
   * Checks if the request ID is present.
   * Throws an error if the ID is not found in the route parameters.
   */
  if (!id) {
    throw new Error('Request id not found');
  }


  /** RECUPERO DELLA RICHIESTA DI RIMBORSO DAL SERVIZIO */
  /**
   * Retrieves the refund request from the service using the extracted ID.
   * Returns an observable containing the requested refund request.
   */
  return refundRequestService.getRequestById(id);

};



// VS Code Counter: 12 code lines (20/11/2026)


