import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {

  /** INIETTA I SERVIZI NECESSARI */
  const authService = inject(AuthService);
  const router = inject(Router);

  /** VERIFICA SE L'UTENTE È LOGGATO */
  if (authService.isLoggedIn()) {
    return true;
  }

  /** REINDIRIZZA L'UTENTE ALLA PAGINA DI LOGIN SE NON È LOGGATO */
  return router.createUrlTree(['/login']);

};



// VS Code counter: 11 code lines (08/10/2026)