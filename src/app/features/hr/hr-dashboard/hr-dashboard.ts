/** Angular modules */
import { Component, inject } from '@angular/core';
import { MatAnchor } from "@angular/material/button";
import {
  MatCardModule, MatCardHeader,
  MatCardTitle, MatCardContent
} from "@angular/material/card";
import { RouterLink } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatIconModule } from '@angular/material/icon';

/** Services */
import { AuthService } from '../../../core/services/auth.service';

/** Interfaces */
import { User } from '../../../core/interfaces/user';

/** Pipes */
import { TranslatePipe } from '../../../shared/pipes/translate-pipe';

/////////////////////////////////////////////////////////////////////////////////

/**
 * HR Dashboard component
 * This component represents the HR dashboard view.
 * It offers an overview of HR-related information and functionalities.
 */

@Component({
  imports: [MatAnchor, MatCardModule, MatCardHeader,
    MatCardTitle, MatCardContent, RouterLink,
    MatTooltipModule, MatIconModule, TranslatePipe],
  selector: 'app-hr-dashboard',
  styleUrls: ['./hr-dashboard.scss'],
  templateUrl: './hr-dashboard.html',
})
export class HrDashboard {

  /** INIEZIONI DI DIPENDENZE */
  private authService = inject(AuthService);


  /** 
   * Current logged-in user
   * This property holds the currently logged-in user obtained 
   * from the authentication service.
  */
  currentUser: User | null = this.authService.getCurrentUser();

}



// VS Code Counter: 24 code lines (04/12/2026)
