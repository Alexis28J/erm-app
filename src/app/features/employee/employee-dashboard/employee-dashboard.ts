/** Angular and Material Design modules */
import { Component, inject } from '@angular/core';
import { MatAnchor } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { RouterLink } from '@angular/router';
import {
  MatCard, MatCardHeader, MatCardTitle,
  MatCardContent, MatCardSubtitle
} from "@angular/material/card";

/** Services */
import { AuthService } from '../../../core/services/auth.service';

/** Interfaces */
import { User } from '../../../core/interfaces/user';

/** Translation pipe */
import { TranslatePipe } from '../../../shared/pipes/translate-pipe';

//////////////////////////////////////////////////////////////////////////////////////////

/**
 * Employee dashboard component for displaying the current user's information 
 * 
 * and providing navigation options.
 * 
 * It uses the authentication service to retrieve the current user.
 */

@Component({
  imports: [MatAnchor, MatCard, MatCardHeader,
    MatCardTitle, MatCardContent, RouterLink,
    MatIconModule, MatCardSubtitle, TranslatePipe],
  selector: 'app-employee-dashboard',
  styleUrls: ['./employee-dashboard.scss'],
  templateUrl: './employee-dashboard.html',
})

export class EmployeeDashboard {

  /** 
   * Injection of the authentication service 
  */
  private authService = inject(AuthService);


  /** 
   * Variable to store the current user retrieved from the authentication service 
   * */
  currentUser: User | null = this.authService.getCurrentUser();

}



// VS Code counter: 23 code lines (04/12/2026)
