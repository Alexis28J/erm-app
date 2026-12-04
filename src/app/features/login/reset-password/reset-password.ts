/** Angular modules */
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCard, MatCardHeader, MatCardTitle, MatCardContent }
  from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormField, MatLabel } from '@angular/material/input';
import { MatInputModule } from '@angular/material/input';
import { MatAnchor } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';

/** Services */
import { UserService } from '../../../core/services/user.service';
import { Notification } from '../../../shared/notification-service/notification';

////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Reset Password Component
 * Handles the password reset functionality including form validation,
 * user verification, and password update.
 */

@Component({
  imports: [MatCard, MatCardHeader, MatCardTitle,
    MatIconModule, MatCardContent, CommonModule,
    ReactiveFormsModule, MatFormField, MatLabel,
    MatInputModule, MatAnchor, RouterLink,
    MatTooltipModule, MatButtonModule],
  selector: 'app-reset-password',
  styleUrls: ['./reset-password.scss'],
  templateUrl: './reset-password.html',
})
export class ResetPassword {

  /** Dependency injection */
  private readonly fb = inject(FormBuilder);
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);
  private readonly notification = inject(Notification);


  /** Reactive states */
  readonly loading = signal(false);
  readonly errorMessage = signal('');


  /** 
   * Reactive form for password reset.
   * Contains fields for email, new password, and password confirmation.
   * Is used to capture and validate user input for password reset.
   * 
   * Note: nonNullable form group ensures that form controls never return null
   * which helps prevent null-related errors in the form controls.
  */
  readonly form = this.fb.nonNullable.group({
    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],
    password: [
      '',
      [
        Validators.required,
        Validators.minLength(6)
      ]
    ],
    confirmPassword: [
      '',
      [
        Validators.required,
      ]
    ]
  });


  /** 
   * Method to handle the password reset form submission.
   * Validates the form, checks if the passwords match, and updates the user's password 
   * if all conditions are met.
   * 
   * In case of any errors during the process, appropriate error messages are displayed to the user.
   */
  onSubmit(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const {
      email,
      password,
      confirmPassword
    } = this.form.getRawValue();


    if (password !== confirmPassword) {
      this.errorMessage.set('Passwords do not match!');
      return;
    }

    this.loading.set(true);

    this.errorMessage.set('');

    this.userService
      .getUserByEmail(email)
      .subscribe({

        next: user => {

          /** Check if the user exists */
          if (!user) {
            this.loading.set(false);

            this.errorMessage.set(
              'User not found'
            );

            return;

          }


          /** Check if the user is active */
          if (user.active === false) {

            this.loading.set(false);

            this.errorMessage.set(
              'User account is disabled'
            );

            return;
          }


          /** Update the user's password */
          this.userService
            .updateUser(
              user.id,
              {
                ...user,
                password
              }
            )
            .subscribe({

              next: () => {
                this.loading.set(false);
                this.notification.success('Password updated sucessfully');
                this.router.navigate(['/login']);
              },

              error: () => {

                this.loading.set(false);

                this.errorMessage.set(
                  'Unexpected error'
                );
              }

            });
        }
      })

  }


  /** 
   * Method to toggle the visibility of the password input field 
   * changing it from hidden to visible and vice versa.
   */
  hidePassword = true;

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }


}



// VS Code Counter: 117 code lines (04/12/2026)