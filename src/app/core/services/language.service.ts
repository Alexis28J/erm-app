/** Angular modules */
import { computed, Injectable, signal } from '@angular/core';

/** i18n modules */
import { Language } from '../i18n/language.type';
import { translations } from '../i18n/translations';

////////////////////////////////////////////////////////////////////////////////////////

/**
 * Service for managing the application's language settings.
 * 
 * It provides methods for setting, toggling, and observing the current language.
 * 
 * For now, it supports toggling between Italian ('it') and English ('en').
 */

@Injectable({
    providedIn: "root"
})

export class LanguageService {

    /**
     * Signal that stores the current language setting.
     */
    private readonly _language = signal<Language>(
        (localStorage.getItem('language') as Language) ?? 'it'
    );


    /**
     * Signal that exposes as readonly the current language setting.
     * 
     * It provides a way to observe the current language without allowing direct modification.
     */
    readonly language = this._language.asReadonly();


    /**
     * Signal that contains the dictionary of the current language.
     * 
     * It provides the translations for the current language setting.
     */
    readonly dictionary = computed(
        () => translations[this.language()]
    );


    /**
     * Sets the current language. It updates both the local storage and the internal signal.
     * 
     * @param language The new language to be set.
     */
    setLanguage(language: Language): void {
        localStorage.setItem('language', language);
        this._language.set(language);
    }


    /**
     * Toggles the current language between 'it' and 'en'.
     * 
     * If the current language is 'it', it switches to 'en', and vice versa.
     */
    toggleLanguage(): void {
        this.setLanguage(
            this.language() === 'it'
                ? 'en'
                : 'it'
        );
    }

}



// VS Code Counter: 26 code lines (13/11/2026)