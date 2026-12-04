import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';


/** CONFIGURAZIONE DELL'APPLICAZIONE: 
 * Questa configurazione definisce i provider principali dell'applicazione, 
 * inclusi il client HTTP, i listener globali per gli errori del browser e il router.
 */


export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};



// VS Code Counter: 11 code lines (08/10/2026)