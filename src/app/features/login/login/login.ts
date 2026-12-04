/** Angular modules */
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from '@angular/material/tooltip';
import { ChangeDetectorRef } from '@angular/core';

/** Services */
import { AuthService } from '../../../core/services/auth.service';

/** Enums */
import { UserRole } from '../../../core/interfaces/enum';

/** Pipes */
import { TranslatePipe } from '../../../shared/pipes/translate-pipe';

/////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Login component is responsible for handling user authentication, including login form submission, 
 * validation, and redirection based on user roles.
*/

@Component({
  imports: [ReactiveFormsModule, CommonModule, MatCardModule,
    MatInputModule, MatButtonModule, MatFormFieldModule,
    MatIconModule, RouterLink, MatTooltipModule, TranslatePipe],
  selector: 'app-login',
  styleUrls: ['./login.scss'],
  templateUrl: './login.html',
})
export class Login {

  /** Dependency injection */
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);


  /** Error message (initially empty) */
  errorMessage = '';


  /** 
   * Login form initialization
   * This form contains the email and password fields for user login.
   */
  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });


  /** 
   * Method to handle login form submission.
   * Validates the form and attempts to log in the user.
   * Redirects the user based on their role if login is successful.
   * 
   * Sets the error message if login fails or the user is inactive.
   */
  onSubmit(): void {

    if (this.loginForm.invalid) {
      return;
    }

    const { email, password } = this.loginForm.getRawValue();

    this.authService.login(
      email!,
      password!
    )
      .subscribe(user => {

        /** Check if the user exists */
        if (!user) {
          this.errorMessage = "Invalid email or password";
          this.cdr.detectChanges();
          return;
        }

        /** Check if the user is active */
        if (user.active === false) {
          this.errorMessage = 'Your account has been disabled.';
          this.cdr.detectChanges();
          return;
        }


        this.errorMessage = '';


        /** Redirect based on the user's role */
        if (user.role === UserRole.HR) {
          this.router.navigate(
            ['/hr/dashboard']
          );
        } else {
          this.router.navigate(
            ['/employee/dashboard']
          );
        }

      });

  }


  /** 
   * Toggles the visibility of the password field 
   * changing the boolean flag `hidePassword`.
   */
  hidePassword = true;

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

}



// VS Code Counter: 69 code lines (14/10/2026)