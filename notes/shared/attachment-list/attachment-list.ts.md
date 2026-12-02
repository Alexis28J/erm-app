# COMMENTI

```TYPESCRIPT
import { Component, input } from '@angular/core';
import { ExpenseAttachment } from '../../../core/interfaces/expense';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [MatIconModule],
  selector: 'app-attachment-list',
  styleUrls: ['./attachment-list.scss'],
  templateUrl: './attachment-list.html',
})
export class AttachmentList {


  /** INPUT PER MEMORIZZARE LA LISTA DEGLI ALLEGATI DA VISUALIZZARE */
  // Questo input permette di passare la lista degli allegati al componente.
  attachments =
  input<ExpenseAttachment[]>([]);  // Significa che questo componente riceve un array di allegati come input


  /** INPUT PER GESTIRE LA LUNGHEZZA DEL TAGLIO (0 SIGNIFICA NESSUN TAGLIO) */
  // Con questo input posso controllare la lunghezza massima del nome del file visualizzato. 
  // In ogni componente che utilizza questa lista di allegati, posso specificare la lunghezza massima del nome del file tramite questo input.
    truncateLength = input<number>(0);


  /** METODO PER APRIRE UN ALLEGATO IN UNA NUOVA FINESTRA DEL BROWSER (SCHEDA SEPARATA) */
  openAttachment(attachment: ExpenseAttachment): void {  // Apre l'allegato in una nuova finestra del browser

    window.open(attachment.fileContent, '_blank');  // window è l'oggetto globale del browser che rappresenta la finestra corrente
    // attachment è l'allegato corrente che si sta aprendo
    // fileContent è il contenuto del file codificato in Base64
    // _blank indica che il file deve essere aperto in una nuova finestra o scheda del browser
    
  }

}
```