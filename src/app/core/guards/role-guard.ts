/** Angular modules */
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

/** Services */
import { AuthService } from '../services/auth.service';

/** Enums */
import { UserRole } from '../interfaces/enum';

///////////////////////////////////////////////////////////////////////////////////////

/**
 * Role guard to protect routes based on the user's role.
 * 
 * It checks if the current user is logged in and has the expected role to access the route.
 * 
 * If not logged in, redirects to the login page.
 * 
 * If logged in but does not have the expected role, redirects to the appropriate dashboard.
 */


export const roleGuard: CanActivateFn = (route) => {

  /** Injection of the necessary services */
  const authService = inject(AuthService);
  const router = inject(Router);


  /** 
   * This variable contains the information of the currently logged-in user 
  */
  const currentUser = authService.getCurrentUser();


  /** 
   * This variable contains the expected role for the route.
   * 
   * It is used to check if the current user has the required role to access the route.
   */
  const expectedRole = route.data?.['role'];


  /** 
   * If the current user is not logged in, redirect to the login page 
  */
  if (!currentUser) {
    return router.createUrlTree(['/login']);
  }


  /** 
   * If the current user is logged in and has the expected role, allow access to the route 
  */
  if (currentUser && currentUser.role === expectedRole) {
    return true;
  }


  /** 
   * If the current user is an HR, redirect to the HR dashboard 
  */
  if (currentUser.role === UserRole.HR) {
    return router.createUrlTree(['/hr/dashboard']);
  }


  /** 
  If the current user is not an HR, redirect to the employee dashboard 
  */
  return router.createUrlTree(['/employee/dashboard']);

};



// VS Code counter: 20 code lines (08/10/2026)

