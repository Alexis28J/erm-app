/** Angular modules */
import { Component, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatAnchor } from '@angular/material/button';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';

/** Interfaces */
import { User } from '../../../core/interfaces/user';

/** Services */
import { AuthService } from '../../../core/services/auth.service';
import { LanguageService } from '../../../core/services/language.service';

/** Shared components */
import { Notification } from '../../notification-service/notification';
import { ConfirmAction } from '../../dialogs/confirm-action/confirm-action';

/** Pipes */
import { TranslatePipe } from '../../pipes/translate-pipe';

/////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * HR Navbar component
 * Provides the navigation bar for HR pages, including logout and notification functionalities.
 * This navigation bar is specifically designed for HR-related pages within the application 
 * and is persistently available across HR pages.
 */

@Component({
  imports: [MatToolbarModule, MatAnchor, MatButtonModule,
    RouterLink, MatCardModule, MatIconModule,
    MatMenuModule, MatTooltipModule, TranslatePipe],
  selector: 'app-hr-navbar',
  styleUrls: ['./hr-navbar.scss'],
  templateUrl: './hr-navbar.html',
})
export class HrNavbar {

  /** Dependency injections */
  private authService = inject(AuthService);
  private router = inject(Router);
  private notificationService = inject(Notification);
  private dialog = inject(MatDialog);
  protected languageService = inject(LanguageService);


  /** Variable that contains the current user (obtained from the authentication service) */
  currentUser: User | null = this.authService.getCurrentUser();


  /** 
   * Logs out the current user after confirmation and shows a notification.
   */
  logout(): void {

    /** Opens the confirmation dialog for logout */
    const dialogRef = this.dialog.open(ConfirmAction, {
      autoFocus: false,
      data: {
        title: 'Logout',
        message: 'Are you sure you want to log out?'
      },
      width: '400px'
    });


    /** Handles the result of the confirmation dialog */
    dialogRef.afterClosed().subscribe(result => {


      /** If the user confirms the logout, perform the logout 
       * and show a notification */
      if (result === true) {
        this.authService.logout();
        this.router.navigate(['/login']);
        this.notificationService.success('Successfully logged out');
      }

    });

  };

};


/////////////////////////////////////////////////////////////////////

// COMMENTI:
// QUESTO COMPONENTE DEFINISCE LA NAVBAR PER LE PAGINE DELL'HR,
// INCLUDENDO LE FUNZIONALITÀ DI LOGOUT E NOTIFICHE.

/////////////////////////////////////////////////////////////////////


// VS Code Counter:  code lines (/11/2026)