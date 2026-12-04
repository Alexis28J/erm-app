/** Angular modules */
import { Component, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatMenuModule } from '@angular/material/menu';
import { RouterLink } from '@angular/router';

/** Interfaces */
import { User } from '../../../core/interfaces/user';

/** Services */
import { Notification } from '../../../shared/notification-service/notification';
import { AuthService } from '../../../core/services/auth.service';
import { LanguageService } from '../../../core/services/language.service';

/** Dialogs */
import { ConfirmAction } from '../../../shared/dialogs/confirm-action/confirm-action';

/** Pipes */
import { TranslatePipe } from '../../pipes/translate-pipe';

////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Employee Navbar component
 * Provides the navigation bar for employee pages, including logout functionality and notifications.
 * This navigation bar is specifically designed for employee-related pages within the application 
 * and is persistently available across employee pages.
 */

@Component({
  imports: [MatToolbarModule, MatButtonModule, MatTooltipModule,
    MatIconModule, MatCardModule, MatMenuModule,
    RouterLink, TranslatePipe],
  selector: 'app-employee-navbar',
  styleUrls: ['./employee-navbar.scss'],
  templateUrl: './employee-navbar.html',
})
export class EmployeeNavbar {

  /** Dependency injections */
  private authService = inject(AuthService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private notificationService = inject(Notification);
  protected languageService = inject(LanguageService);


  /** Current logged-in user */
  currentUser: User | null = this.authService.getCurrentUser();


  /** 
   * This method handles the logout process for the current user.
   * It opens a confirmation dialog and, if confirmed, logs out the user
   * and shows a success notification.
   */
  logout(): void {

    /** Call to the confirmation dialog for logout */
    const dialogRef = this.dialog.open(ConfirmAction, {
      autoFocus: false,
      data: {
        title: 'Logout',
        message: 'Are you sure you want to log out?'
      },
      width: '400px'
    });


    /** Handling the result of the confirmation dialog */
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



// VS Code Counter:  code lines (/11/2026)