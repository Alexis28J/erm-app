import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

/**
 * Employee Note component is a Request Detail sub-component.
 * This sub-component is specifically designed 
 * for handling employee notes within the request detail view.
 */

@Component({
  imports: [MatCardModule, CommonModule, MatIconModule],
  selector: 'app-employee-note',
  styleUrls: ['./employee-note.scss'],
  templateUrl: './employee-note.html',
})
export class EmployeeNote {

  /**
   * Employee note input
   * This property holds the note entered by the employee.
   */
  note = input('');

}



// VS Code Counter: 13 code lines (21/10/2026)
