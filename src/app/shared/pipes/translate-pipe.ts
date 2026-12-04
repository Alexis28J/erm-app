/** Angular modules */
import { inject, Pipe, PipeTransform } from '@angular/core';

/** Services */
import { LanguageService } from '../../core/services/language.service';

////////////////////////////////////////////////////////////////////////////////////

/**
 * Translate pipe is a custom Angular pipe that translates keys into the corresponding
 * values from the current language dictionary provided by the LanguageService.
 */

@Pipe({
  name: 'translate',
  pure: false
})

export class TranslatePipe implements PipeTransform {

  /** Language service instance for accessing the current language dictionary */
  private readonly languageService = inject(LanguageService);


  /** 
   * Translates the given key based on the current language dictionary.
   * If the key is not found, it returns the key itself.
   * 
   * @param key The key to translate.
   * @returns The translated string or the key if not found.
   */
  transform(key: string): string {

    const dictionary = this.languageService.dictionary();

    const value = key
      .split('.')
      .reduce<any>(
        (obj, current) => obj?.[current],
        dictionary
      );

    return value ?? key;

  };

};



// VS Code Counter: 19 code lines (13/11/2026)


