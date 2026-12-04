import { Component, signal, viewChild, ElementRef, inject, effect } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { FocusService } from './shared/focus-service/focus.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';

/**
 * Root component of the application, responsible for managing focus and navigation events.
 */

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet, MatButtonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {

  constructor() {

    /** 
     * Navigation End Event Signal 
     * This signal emits events whenever the navigation ends, 
     * allowing the application to react accordingly.
     */
    const navEnd = toSignal(this.router.events.pipe(filter(e => e instanceof NavigationEnd)));


    /** This effect ensures that the focus target is reset after each navigation end event 
     * to maintain proper focus management 
     */
    effect(() => {
      if (navEnd()) {
        this.focusService.resetTarget();
      }
    });

  };


  /** Signal for the application title */
  protected readonly title = signal('erm-app');


  /** 
   * This is a reference to the main content container of the page, used for focus management 
   * */
  private defaultMainContent = viewChild<ElementRef<HTMLElement>>('defaultMainContent');


  /** Dependency-injected services */
  private focusService = inject(FocusService);
  private router = inject(Router);


  /** 
   * This method allows jumping to the main content area, 
   * either the custom target set by the focus service or the default main content 
   */
  jumpToTheContent() {

    const customTarget = this.focusService.getTarget();

    if (customTarget) {
      customTarget.nativeElement.focus();
    } else {
      this.defaultMainContent()?.nativeElement.focus();
    }

  }

}



// VS Code Counter: 35 code lines (29/10/2026)