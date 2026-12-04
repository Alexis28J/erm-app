import { ElementRef, Injectable, signal } from '@angular/core';

/**
 * This service manages the focus target element within the application.
 * It allows setting, resetting, and retrieving the current focus target element.
 * 
 * The goal is to provide a centralized way to manage focus within the application.
 * 
 * Accessibility: Focus is a way to direct user attention to a specific element 
 * within the application.
 */

@Injectable({
    providedIn: 'root'
})
export class FocusService {

    /** Signal that stores the reference to the current target element */
    private customTarget = signal<ElementRef<HTMLElement> | null>(null);


    /** 
     * Sets the custom target element for focusing.
     * 
     * @param elementRef The reference to the element to be focused
     */
    setCustomTarget(elementRef: ElementRef<HTMLElement>) {
        this.customTarget.set(elementRef);
    }


    /** 
     * Resets the custom target element to the default behavior.
     */
    resetTarget() {
        this.customTarget.set(null);
    }


    /** 
     * Gets the current target element.
     * 
     * @returns The reference to the current target element, or null if not set.
     */
    getTarget() {
        return this.customTarget();
    }

}



// VS Code Counter: 16 code lines (29/10/2026)
