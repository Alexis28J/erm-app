import { ResolveFn } from '@angular/router';
import { RefundRequest } from '../core/interfaces/refund-request';
import { inject } from '@angular/core';
import { RefundRequestService } from '../core/services/refund-request.service';

export const requestResolver: ResolveFn<RefundRequest> = (route) => {

  /** INIIZIALIZZAZIONE DEL SERVIZIO DI RICHIESTE DI RIMBORSO */
  const refundRequestService = inject(RefundRequestService);


  /** ESTRAZIONE DELL'ID DELLA RICHIESTA DAI PARAMETRI DEL ROUTE */
  const id = route.paramMap.get('id');


  /** CONTROLLA CHE L'ID DELLA RICHIESTA SIA PRESENTE */
  if (!id) {
    throw new Error('Request id not found');
  }


  /** RECUPERO DELLA RICHIESTA DI RIMBORSO DAL SERVIZIO */
  return refundRequestService.getRequestById(id);

};



// VS Code Counter: 12 code lines (20/11/2026)


