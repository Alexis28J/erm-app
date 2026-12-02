# COMMENTI

```TYPESCRIPT

export class EmployeeStatistics {

  /** INIEZIONE DELLE DIPENDENZE */
  private route = inject(ActivatedRoute)
  private userService = inject(UserService)
  private requestService = inject(RefundRequestService);


  /** SIGNAL PER L'ID DELL'IMPIEGATO */
  employeeId = toSignal(
    this.route.paramMap.pipe(   // Ottieni i parametri della route corrente
      map(params => params.get('id') ?? '') // Estrai l'ID dell'impiegato dai parametri della route. Lascia una stringa vuota se non è presente.
    ),
    {
      initialValue: ''  // Valore iniziale per l'ID dell'impiegato
    }
  );


  /** SIGNAL PER I DETTAGLI DELL'IMPIEGATO */
  employee = toSignal(
    this.route.paramMap.pipe(  // Ottieni i parametri della route corrente per caricare i dettagli dell'impiegato
      switchMap(params =>
        this.userService.getUserById(params.get('id')!) // Carica i dettagli dell'impiegato utilizzando l'ID estratto dai parametri della route
      )
    ),
    {
      initialValue: undefined  // Valore iniziale per i dettagli dell'impiegato. undefined e non una stringa vuota, perché i dettagli sono un oggetto.
    }
     // Il metodo switchMap è un metodo di RxJS che permette di mappare un Observable in un altro Observable, annullando le emissioni precedenti se ne arriva una nuova.
     // Ad esempio, se l'ID dell'impiegato cambia, tutte le richieste precedenti verranno annullate e verranno caricate solo le richieste relative al nuovo ID.
     // Senza questo metodo, tutte le richieste precedenti verrebbero eseguite anche se l'ID dell'impiegato cambia, causando possibili conflitti o dati obsoleti.
  );


  /** SIGNAL PER LE RICHIESTE DI RIMBORSO DELL'IMPIEGATO (WRITABLE SIGNAL) (NON FILTRATE) */
  // requests = signal<RefundRequestService[]>([]);


  /** SIGNAL PER LE RICHIESTE DI RIMBORSO DELL'IMPIEGATO  (READ-ONLY SIGNAL) */
  requestsResource = toSignal(
    this.route.paramMap.pipe(
      switchMap(params =>
        this.requestService.getRequestsByUserId(params.get('id')!)
          .pipe(catchError(error => {
            console.error(error);
            return of([]);
          }))
      )
    ),
    {
      initialValue: []
    }
  );


  /** COMPUTED PER IL NUMERO TOTALE DI RICHIESTE */
  totalRequests = computed(
    () => this.requestsResource().filter(
      r => r.status !== 'DRAFT'
    ).length
  );


  /** COMPUTED PER IL NUMERO DI RICHIESTE APPROVATE */
  approvedRequests = computed(
    () => this.requestsResource().filter(
      r => r.status === 'APPROVED'
    ).length
  );


  /** COMPUTED PER IL NUMERO DI RICHIESTE RIFIUTATE */
  rejectedRequests = computed(
    () => this.requestsResource().filter(
      r => r.status === 'REJECTED'
    ).length
  );


  /** COMPUTED PER IL NUMERO DI RICHIESTE IN ATTESA */
  pendingRequests = computed(
    () => this.requestsResource().filter(
      r => r.status === 'PENDING' ||
        r.status === 'IN_PROGRESS'
    ).length
  );


  /** COMPUTED PER L'IMPORTO TOTALE RICHIESTO (SOMMA DI TUTTE LE RICHIESTE NON IN BOZZA) */
  totalRequestedAmount = computed(
    () => this.requestsResource().filter(
      r => r.status !== 'DRAFT'
    ).reduce(
      (sum, request) => sum + request.totalRequestedAmount,
      0
    )
  );


  /** COMPUTED PER L'IMPORTO TOTALE APPROVATO (SOMMA DI TUTTE LE RICHIESTE APPROVATE) */
  totalApprovedAmount = computed(
    () => this.requestsResource().reduce(
      (sum, request) => sum + (request.totalApprovedAmount ?? 0),
      0
    )
  );

};
```