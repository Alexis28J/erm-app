import { Component, computed, effect, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RefundRequestService } from '../../../core/services/refund-request.service';
import { RefundRequest } from '../../../core/interfaces/refund-request';
import { toSignal } from '@angular/core/rxjs-interop';
import { RequestStatus } from '../../../core/interfaces/enum';
import { FormBuilder } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AppConfig } from '../../../core/interfaces/app-config';
import { ExpenseList } from '../../../features/hr/request-detail/expense-list/expense-list';
import { RequestInfo } from '../../../features/hr/request-detail/request-info/request-info';
import { EmployeeNote } from '../../../features/hr/request-detail/employee-note/employee-note';
import { A11yModule } from '@angular/cdk/a11y';
import { HrNotes } from '../../../features/hr/request-detail/hr-notes/hr-notes';
import { TotalRequestedApproved } from '../../../features/hr/request-detail/total-requested-approved/total-requested-approved';
import { ReviewActions } from '../../../features/hr/request-detail/review-actions/review-actions';
import { RequestWithUser } from '../../../core/interfaces/user';
import { UserService } from '../../../core/services/user.service';



@Component({
  imports: [MatCardModule, MatInputModule, MatFormFieldModule,
    CommonModule, ReactiveFormsModule, MatButtonModule,
    MatIconModule, MatTooltipModule, ExpenseList,
    A11yModule, RequestInfo, EmployeeNote,
    HrNotes, TotalRequestedApproved, ReviewActions],
  selector: 'app-request-detail',
  styleUrls: ['./request-detail.scss'],
  templateUrl: './request-detail.html',
})
export class RequestDetail implements OnInit {

  constructor() {

    /** EFFECT PER SINCRONIZZARE LA RISORSA DELLA RICHIESTA CON IL FORM E IL SEGNALE DELLA RICHIESTA CORRENTE */
    effect(() => {

      const request = this.requestResource();

      if (!request) {
        return;
      }

      this.request.set(request);

      this.form.patchValue({
        noteHr: request.noteHr ?? ''
      });

    })

  }


  /** CICLO DI VITA DEL COMPONENTE: INIZIALIZZAZIONE DEL COMPONENTE */
  ngOnInit() {
    this.userService.getRequestDetails(this.requestId).subscribe({
      next: (data) => this.requestData.set(data),
      error: (err) => console.error('Error fetching request details', err)
    })
  }


  /** INIEZIONI DI DIPENDENZE */
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private refundRequestService = inject(RefundRequestService);
  private fb = inject(FormBuilder);
  private userService = inject(UserService);


  /** VARIABILE CHE CONTIENE L'ID DELLA RICHIESTA DI RIMBORSO (PRESA DALL'URL) */
  requestId = this.route.snapshot.paramMap.get('id') ?? '';


  /** VARIABILE CHE CONTIENE LA RISORSA (OGGETTO GREZZO) DELLA RICHIESTA DI RIMBORSO (OTTENUTA DAL SERVIZIO) */
  requestResource = toSignal(
    this.refundRequestService.getRequestById(this.requestId!),
    {
      initialValue: null
    }
  );


  /** VARIABILE CHE CONTIENE LA RICHIESTA DI RIMBORSO CORRENTE (AGGIORNATA IN BASE ALLA RISORSA) */
  request = signal<RefundRequest | null>(null);


  /** VARIABILE CHE CONTIENE I DATI DELLA RICHIESTA ARRICCHITI CON I DATI DELL'UTENTE */
  requestData = signal<RequestWithUser | null>(null);


  /** VARIABILE CHE INDICA SE SI È IN MODALITÀ DI REVISIONE DELLA RICHIESTA */
  readonly reviewMode = signal(false);


  /** FORM PER LE NOTE DELLA RISORSA HR */
  form = this.fb.group({
    noteHr: ['']
  });


  /** VARIABILE COMPUTED CHE CONTIENE L'IMPORTO TOTALE APPROVATO DI TUTTE LE SPESE */
  approvedTotal = computed(() => {

    const request = this.request();

    if (!request) {
      return;
    }

    return request.expenses.reduce(
      (sum, expense) => sum + (expense.approvedAmount ?? 0),
      0
    );

  });


  /** METODO PER AGGIORNARE L'IMPORTO APPROVATO DI UNA SINGOLA SPESA */
  updatedApprovedAmount(expenseId: string, value: number): void {

    const request = this.request();

    if (!request) {
      return;
    }

    const updatedRequest: RefundRequest = {

      ...request,
      expenses: request.expenses.map(expense =>
        expense.id === expenseId
          ? {
            ...expense,
            approvedAmount: value
          }
          : expense
      )
    };

    this.request.set(updatedRequest);
  };


  /** VARIABILE PER IL MESSAGGIO DI ERRORE DEL FORM */
  formError = '';


  /** METODO PER APPROVARE LA RICHIESTA DI RIMBORSO */
  approveRequest(): void {

    const request = this.request();

    if (!request) {
      return;
    }

    /** Variabile che contiene l'importo totale approvato delle spese */
    const approvedAmount = this.approvedTotal() ?? 0;


    /** Controllo se la richiesta ha spese approvate (caso provvisorio in fase di sviluppo) */
    if (this.approvedTotal() === 0) {
      this.formError = 'No expenses have been approved for this request!';
      return;
    }


    /** Variabile che conterrà lo stato della richiesta in base all'importo approvato */
    let status: RequestStatus;


    /** Controllo se l'importo approvato è inferiore all'importo totale richiesto */
    if (approvedAmount < request.totalRequestedAmount) {
      status = RequestStatus.PARTIAL_APPROVED;
    } else {
      status = RequestStatus.APPROVED;
    }


    /** Aggiorno la richiesta con lo stato calcolato (parziale o approvato) e l'importo approvato */
    const updatedRequest: RefundRequest = {

      ...request,

      status,
      noteHr: this.form.value.noteHr ?? '',
      totalApprovedAmount: approvedAmount,
      lastUpdateDate: new Date().toISOString()

    };


    /** Aggiorno lo stato della richiesta nell'interfaccia utente */
    this.request.set(updatedRequest);


    /** Invio la richiesta aggiornata al server per salvare le modifiche */
    this.refundRequestService
      .updateRequest(updatedRequest.id!, updatedRequest)
      .subscribe({
        next: () => {
          this.router.navigate(['/hr/request-list']);
        }
      });

  }


  /** METODO PER RIFIUTARE LA RICHIESTA DI RIMBORSO */
  rejectRequest(): void {

    /** Ottengo la richiesta corrente dal contesto locale (interfaccia utente) */
    const request = this.request();


    /** Controllo se la richiesta esiste, altrimenti esco dal metodo */
    if (!request) {
      return;
    }


    /** Creo un nuovo oggetto RefundRequest aggiornato con lo stato rifiutato e le info dal form */
    const updatedRequest: RefundRequest = {

      ...request,

      status: RequestStatus.REJECTED,
      noteHr: this.form.value.noteHr ?? 'No HR Notes',
      totalApprovedAmount: 0,
      lastUpdateDate: new Date().toISOString()
    };


    /** Aggiorno lo stato della richiesta nell'interfaccia utente prima di inviarla al server */
    this.request.set(updatedRequest);


    /** Invio la richiesta aggiornata al server per salvare le modifiche */
    this.refundRequestService
      .updateRequest(updatedRequest.id!, updatedRequest)
      .subscribe({
        next: () => {
          this.router.navigate(['/hr/request-list']);
        }
      });

  }


  /** SIGNAL PER LA CONFIGURAZIONE DELL'APPLICAZIONE */
  config = signal<AppConfig>(
    this.route.snapshot.data['config']
  )


  /** COMPUTED DELLE CATEGORIE DI SPESA */
  expenseCategories = computed(
    () => this.config().expenseLimits
  )


  /** METODO PER OTTENERE L'IMPORTO MASSIMO CONSENTITO PER UNA CATEGORIA DI SPESA */
  getMaxAmount(categoryName: string): number {
    return this.expenseCategories()
      .find(c => c.name === categoryName)?.maxAmount ?? 0;
  }


  /** CALCOLO DELL'IMPORTO CONSENTITO TOTALE */
  readonly totalAllowedAmount = computed(() => {

    const request = this.request();

    if (!request) {
      return 0;
    }

    return request.expenses.reduce((total, expense) => {
      const category = this.expenseCategories().find(
        c => c.name === expense.category
      )
      return total + (category?.maxAmount ?? 0);
    }, 0
    );
  });


  /** CALCOLO DELL'IMPORTO RICHIESTO TOTALE */
  readonly totalRequestedAmount = computed(() => {

    const request = this.request();

    if (!request) {
      return 0;
    }

    return request.expenses.reduce(
      (sum, expense) => sum + expense.requestedAmount,
      0
    );
  });


  /** METODO PER INIZIARE LA REVISIONE DI UNA RICHIESTA */
  startReview(): void {

    const request = this.request();

    if (!request) {
      return;
    }

    this.reviewMode.set(true);


    /** Auto-compilazione degli importi approvati e cambio stato */
    if (request.status === RequestStatus.PENDING) {

      const updatedRequest: RefundRequest = {
        ...request,
        status: RequestStatus.IN_PROGRESS,
        lastUpdateDate: new Date().toISOString(),
        expenses: request.expenses.map(expense => ({
          ...expense,
          approvedAmount: Math.min(
            expense.requestedAmount,
            this.getMaxAmount(expense.category)
          )
        }))
      };

      this.request.set(updatedRequest);

      this.refundRequestService
        .updateRequest(updatedRequest.id!, updatedRequest)
        .subscribe();
    }

  };

};



// VS Code Counter: 213 code lines (29/10/2026)
