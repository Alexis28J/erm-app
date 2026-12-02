import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { UserRole } from '../../../core/interfaces/enum';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from '@angular/material/tooltip';
import { ChangeDetectorRef } from '@angular/core';
import { TranslatePipe } from '../../../shared/pipes/translate-pipe';

@Component({
  imports: [ReactiveFormsModule, CommonModule, MatCardModule,
    MatInputModule, MatButtonModule, MatFormFieldModule,
    MatIconModule, RouterLink, MatTooltipModule, TranslatePipe],
  selector: 'app-login',
  styleUrls: ['./login.scss'],
  templateUrl: './login.html',
})
export class Login {

  /** INIEZIONE DELLE DIPENDENZE */
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);


  /** MESSAGGIO DI ERRORE (INIZIALMENTE VUOTO) */
  errorMessage = '';


  /** DEFINIZIONE DEL FORM DI LOGIN */
  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });


  /** METODO PER GESTIRE L'INVIO DEL FORM DI LOGIN */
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

        /** Controllo se l'utente esiste */
        if (!user) {
          this.errorMessage = "Invalid email or password";
          this.cdr.detectChanges();
          return;
        }

        /** Controllo se l'utente è attivo */
        if (user.active === false) {
          this.errorMessage = 'Your account has been disabled.';
          this.cdr.detectChanges();
          return;
        }


        this.errorMessage = '';


        /** Reindirizzamento in base al ruolo dell'utente */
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


  /** METODO PER MOSTRARE/NASCONDERE LA PASSWORD */
  hidePassword = true;

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

}



// VS Code Counter: 69 code lines (14/10/2026)