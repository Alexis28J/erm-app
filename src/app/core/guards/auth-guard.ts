/** Angular modules */
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

/** Services */
import { AuthService } from '../services/auth.service';

///////////////////////////////////////////////////////////////////////////////////////


export const authGuard: CanActivateFn = () => {

  /** Injection of the necessary services */
  const authService = inject(AuthService);
  const router = inject(Router);


  /** 
   * This guard checks if the user is logged in and allows (returns true)
   * 
   * or denies (returns false or a UrlTree) access accordingly 
   */
  if (authService.isLoggedIn()) {
    return true;
  }


  /**  
   * Redirects the user to the login page if they are not logged in 
  */
  return router.createUrlTree(['/login']);

};



// VS Code counter: 11 code lines (08/10/2026)