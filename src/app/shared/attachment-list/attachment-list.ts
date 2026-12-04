/** Angular modules */
import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

/** Interfaces */
import { ExpenseAttachment } from '../../core/interfaces/expense';

//////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Attachment list component.
 * Displays a list of attachments with an option to open them in a new tab.
 * Also supports truncation of attachment names based on the specified truncate length.
 */

@Component({
  imports: [MatIconModule, CommonModule, MatButtonModule],
  selector: 'app-attachment-list',
  styleUrls: ['./attachment-list.scss'],
  templateUrl: './attachment-list.html',
})
export class AttachmentList {

  /** 
   * Input for the list of attachments to display. 
   * This input expects an array of ExpenseAttachment objects 
   * which will be rendered in the component.
   */
  attachments =
    input<ExpenseAttachment[]>([]);


  /** 
   * Input to manage the truncation length of attachment names.
   * 
   * Note: A value of 0 indicates no truncation.
   */
  truncateLength = input<number>(0);


  /** 
   * Method to open an attachment in a new browser window (separate tab).
   * 
   * @param attachment The attachment to be opened.
   */
  openAttachment(attachment: ExpenseAttachment): void {
    window.open(attachment.fileContent, '_blank');
  }

}



// VS Code Counter: 19 code lines (08/10/2026)
