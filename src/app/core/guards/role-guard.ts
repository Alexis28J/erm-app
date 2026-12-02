import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { UserRole } from '../interfaces/enum';

export const roleGuard: CanActivateFn = (route) => {

  /** INIEZIONE DELLE DIPENDENZE */
  const authService = inject(AuthService);
  const router = inject(Router);


  /** VARIABILE CHE CONTIENE LE INFORMAZIONI DELL'UTENTE LOGGATO */
  const currentUser = authService.getCurrentUser();


  /** VARIABILE CHE CONTIENE IL RUOLO ATTESO PER LA ROUTE */
  const expectedRole = route.data?.['role'];


  /** CONTROLO SE L'UTENTE CORRENTE È LOGGATO */
  if (!currentUser) {
    return router.createUrlTree(['/login']);
  }


  /** CONTROLO SE L'UTENTE CORRENTE HA IL RUOLO ATTESO PER ACCEDERE ALLA ROUTE */
  if (currentUser && currentUser.role === expectedRole) {
    return true;
  }


  /** CONTROLLO SE L'UTENTE CORRENTE È UN HR */
  if (currentUser.role === UserRole.HR) {
    return router.createUrlTree(['/hr/dashboard']);
  }


  /** ALTRIMENTI REDIREZIONO ALLA DASHBOARD DELL'EMPLOYEE */
  return router.createUrlTree(['/employee/dashboard']);

};



// VS Code counter: 20 code lines (08/10/2026)

