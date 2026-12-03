import { ResolveFn } from '@angular/router';
import { AppConfig } from '../core/interfaces/app-config';
import { inject } from '@angular/core';
import { tap } from 'rxjs/operators';
import { ConfigService } from '../core/services/config-service';


/**
 * This resolver is responsible for loading the system configuration before the route is activated.
 * It ensures that the necessary configuration is available for the application to function correctly.
 * 
 * @returns An observable containing the loaded application configuration.
 */


export const configResolver: ResolveFn<AppConfig> = () => {

  /** INIIZIALIZZAZIONE DEL SERVIZIO DI CONFIGURAZIONE */
  /**
   * Initializes the configuration service by injecting it into the resolver.
   * This ensures that the configuration service is available for use within the resolver.
   */
  const configService = inject(ConfigService);


  /** CARICAMENTO DELLA CONFIGURAZIONE DEGLI UTENTI */
  /**
   * Loads the application configuration using the configuration service.
   * The loaded configuration is then set within the service for use throughout the application.
   */
  return configService.loadConfig().pipe(
    tap(config => configService.setConfig(config))
  );

};



// VS Code Counter: 11 code lines (20/11/2026)



