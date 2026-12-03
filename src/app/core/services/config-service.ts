import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { AppConfig } from '../interfaces/app-config';


/** 
 * Note on config record: Within the User resource, the record identified as config 
 * is a System Configuration Record (not a standard user or a service account). 
 * It is used solely to store application settings (expense limits for each category) 
 * readable by authenticated users and is filtered out from standard user lists. 
 * 
 * Taking this into account, this service is designed to specifically 
 * handle the retrieval and updating of the system configuration record, 
 * ensuring it is managed separately from standard user accounts.
 */


@Injectable({
    providedIn: 'root'
})

export class ConfigService {


    /** URL API PER LA CONFIGURAZIONE DEL SISTEMA */
    /**  
     * The URL endpoint for accessing the system configuration record.
     * It uses the base API URL defined in the environment configuration.
    */
    private readonly apiUrl = `${environment.apiUrl}/users/config`;


    private readonly http = inject(HttpClient);


    /** SIGNAL CHE MEMORIZZA LA CONFIGURAZIONE DEL SISTEMA */
    /** 
     * Signal used to store the system configuration (type AppConfig) retrieved from the API.
     * Initially set to null until the configuration is loaded from the API.
     */
    readonly config = signal<AppConfig | null>(null);


    /** METODO PER AGGIORNARE LA CONFIGURAZIONE DEL SISTEMA */
    /** 
     * Updates the system configuration by sending a PUT request to the API.
     * 
     * @param config The new configuration to be updated.
     */
    updateConfig(config: AppConfig) {
        return this.http.put<AppConfig>(
            this.apiUrl,
            config
        )
    }


    /** METODO PER CARICARE LA CONFIGURAZIONE DEL SISTEMA */
    /** 
     * Loads the system configuration by sending a GET request to the API.
     * 
     * @returns An observable containing the configuration (AppConfig).
     */
    loadConfig() {
        return this.http.get<AppConfig>(this.apiUrl);
    }


    /** METODO PER IMPOSTARE LA CONFIGURAZIONE DEL SISTEMA */
    /** 
     * Sets the system configuration in the signal.
     * 
     * @param config The configuration to be set.
     */
    setConfig(config: AppConfig) {
        this.config.set(config);
    }

}



// VS Code counter: 24 code lines (20/11/2026)

