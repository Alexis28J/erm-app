import { Component, input } from '@angular/core';
import { ExpenseAttachment } from '../../core/interfaces/expense';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

@Component({
  imports: [MatIconModule, CommonModule, MatButtonModule],
  selector: 'app-attachment-list',
  styleUrls: ['./attachment-list.scss'],
  templateUrl: './attachment-list.html',
})
export class AttachmentList {

  /** INPUT PER MEMORIZZARE LA LISTA DEGLI ALLEGATI DA VISUALIZZARE */
  attachments =
    input<ExpenseAttachment[]>([]);


  /** INPUT PER GESTIRE LA LUNGHEZZA DEL TAGLIO (0 SIGNIFICA NESSUN TAGLIO) */
  truncateLength = input<number>(0);


  /** METODO PER APRIRE UN ALLEGATO IN UNA NUOVA FINESTRA DEL BROWSER (SCHEDA SEPARATA) */
  openAttachment(attachment: ExpenseAttachment): void {
    window.open(attachment.fileContent, '_blank');
  }

}



// VS Code Counter: 19 code lines (08/10/2026)
