# COMMENTI

```TYPESCRIPT
  // Questo componente rappresenta un editor di spese, che permette di visualizzare, aggiungere e rimuovere spese all'interno di un modulo reattivo.
  // Dal componente edit-request, questo componente riceve il modulo principale delle spese e le informazioni sulle spese stesse.

export class ExpenseEditor {

  // COSTRUTTORE DEL COMPONENTE CHE INIZIALIZZA L'EFFECT PER IL FOCUS DELLA CARD
  constructor() {

    /** 2. EFFETTO PER IL FOCUS DELLA CARD */
    effect(() => {
      
      const card = this.focusCard();  // Riferimento alla card da focussare

      // 3. IMPORTANTE: Controlla che card esista E che abbia il nativeElement
      if (card && card.nativeElement) {  // Se il riferimento alla card è valido e contiene un elemento nativo (cioè un elemento HTML)
        this.focusService.setCustomTarget(card);  // Imposta il target personalizzato per il focus sulla card
      }
      
        // nativeElement è un riferimento all'elemento DOM effettivo e serve per impostare il focus correttamente

    });

  };


  /** INIEZIONE DEL SERVIZIO DI FOCUS */
  private focusService = inject(FocusService);


  /** COMMMENTATO: A causa del rendering condizionale (@if) della card, non posso usare viewChild.required immediatamente.
   * Questo perché l'elemento HTML da focalizzare si trova dentro un @if e il rendering potrebbe non essere ancora completato.
   * private focusCard = viewChild.required<ElementRef<HTMLElement>>('focusCard'); 
   */


  /** VIEWCHILD PER IL RIFERIMENTO ALLA CARD DA FOCUSSARE */
  // Definisco il viewChild SENZA .required() -> Ora restituisce ElementRef o undefined
  private focusCard = viewChild<ElementRef<HTMLElement>>('focusCard')



  // Il metodo input viene utilizzato per dichiarare le proprietà che riceveranno valori dall'esterno del componente
  // Il metodo output viene utilizzato per dichiarare gli eventi che il componente può emettere verso l'esterno


  /** INPUTS */
  // Form group per l'intero editor delle spese
  // Form array contiene i singoli gruppi di spesa
  form = input.required<FormGroup>();  // () indica che si sta chiamando il metodo required con il tipo FormGroup
  // In questo modo il componente può ricevere un oggetto FormGroup dall'esterno, che rappresenta il modulo principale delle spese.

  expenses = input.required<FormArray>();  // () indica che si sta chiamando il metodo required con il tipo FormArray
  // Cioè si sta dichiarando una proprietà chiamata expenses che riceverà un valore di tipo FormArray dall'esterno del componente


  expenseProgressData = input.required<any[]>();  // () indica che si sta chiamando il metodo required con il tipo any[]
  // any[] indica che si tratta di un array di elementi di tipo any cioè di qualsiasi tipo
  // Cioè si sta dichiarando una proprietà chiamata expenseProgressData che riceverà un valore di tipo any[] dall'esterno del componente


  expenseCategories = input.required<ExpenseLimit[]>();
  // expenseCategories contiene i limiti di spesa per ciascuna categoria


  /** GETTER PER I GRUPPI DI SPESE */
  get expenseGroups(): FormGroup[] {
    return this.expenses()
    .controls as FormGroup[];
  }


  /** OUTPUT PER L'AGGIUNTA DELLE SPESE */
  addExpense = output<void>();  // () indica che si sta chiamando il metodo output con il tipo void
  // Cioè si sta dichiarando un evento chiamato addExpense che il componente può emettere verso l'esterno senza passare alcun valore (void)


  /** OUTPUT PER LA RIMOZIONE DELLE SPESE */
  removeExpense = output<number>();  // () indica che si sta chiamando il metodo output con il tipo number
  // Cioè si sta dichiarando un evento chiamato removeExpense che il componente può emettere verso l'esterno passando un valore di tipo number
  

  /** OUTPUT PER I FILE SELEZIONATI */
  filesSelected = output<{
    event: Event;
    index: number;
  }>();  // () indica che si sta chiamando il metodo output con il tipo specificato
  // Quindi quando il componente emette l'evento fileSelected, passerà un oggetto contenente sia l'evento di tipo Event che l'indice di tipo number
  // In questo modo il componente può comunicare all'esterno quale file è stato selezionato e a quale indice corrisponde nell'elenco delle spese


  /** OUTPUT PER LA RIMOZIONE DEGLI ALLEGATI */
  removeAttachment = output<{
    expenseIndex: number;
    attachmentIndex: number;
  }>();  // () indica che si sta chiamando il metodo output con il tipo specificato
  // Cioè si sta dichiarando un evento chiamato removeAttachment che il componente può emettere verso l'esterno passando un oggetto contenente l'indice della spesa e l'indice dell'allegato da rimuovere
  // In questo modo il componente può comunicare all'esterno quale allegato deve essere rimosso e a quale spesa appartiene
}


  /** METODO PER OTTENERE L'IMPORTO MASSIMO PER UNA CATEGORIA SPECIFICA */
  // Restituisce l'importo massimo consentito per la categoria specificata nel parametro `categoryName`
  getMaxAmount(categoryName: string): number {

    return this.expenseCategories()
      .find(
        c => c.name === categoryName
      )?.maxAmount ?? 0;

  }

```