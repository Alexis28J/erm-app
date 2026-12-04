import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';


/**
 * Application configuration for the Angular app, defining the main providers.
 * It includes the HTTP client, global error listeners, and the router configuration.
 */


export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes)
  ]
};



// VS Code Counter: 11 code lines (08/10/2026)