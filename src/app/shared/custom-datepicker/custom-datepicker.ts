import {
  Component, computed, ElementRef,
  forwardRef, HostListener, signal
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

/////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Custom datepicker component 
 * Provides a custom datepicker with calendar functionality and integration with Angular forms.
 * This component allows users to select dates from a calendar interface 
 * and ensures proper form control integration.
 */


@Component({
  imports: [MatIconModule],
  selector: 'app-custom-datepicker',
  styleUrls: ['./custom-datepicker.scss'],
  templateUrl: './custom-datepicker.html',
  /** 
   * The "providers" array is used to register the ControlValueAccessor for this component.
   * This allows the component to integrate with Angular forms 
   * and handle form control values correctly.
  */
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomDatepicker),
      multi: true
    }
  ]
})
export class CustomDatepicker implements ControlValueAccessor {

  /** 
   * Injection of the ElementRef to access the host element.
   * It allows direct access to the host element (the DOM element) of the component.
  */
  constructor(private elementRef: ElementRef) { }


  /** Variable to store the internal value of the datepicker */
  value = '';

  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /** ControlValueAccessor methods to integrate the datepicker with Angular forms */
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  /** Function called when the datepicker value changes */
  onChange = (_: string) => { };


  /** Function called when the datepicker is touched (interacted with) */
  onTouched = () => { };


  /** Method called by Angular to update the datepicker value */
  writeValue(value: string): void {

    this.value = value;

    if (value) {
      const date = new Date(value);
      date.getMonth();
      date.getFullYear();

      this.viewDate.set(date);
    }

  }


  /** Method called by Angular to register the change function */
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }


  /** Method called by Angular to register the touch function of the datepicker */
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /// /** End of ControlValueAccessor methods */
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  /** 
   * This method is used to select a date from the calendar.
   * This method updates the internal value and triggers 
   * the necessary change and touch events.
   * 
   * @param date The date to be selected.
   * @param event The event triggered by the selection.
   */
  selectDate(date: Date, event: Event): void {

    this.today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(date);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate > this.today) {
      return;
    }

    const isoDate = selectedDate.toISOString();
    this.value = isoDate;

    this.onChange(isoDate);
    this.onTouched();

    this.toggleCalendar(event);

    this.isTouched = false;

  }


  /** 
   * Returns the formatted date as a string in the local date format.
   * If no date is selected, an empty string is returned.
   * 
   * @returns The formatted date string in the local date format.
   */
  formattedDate(): string {

    if (!this.value) {
      return '';
    }

    const date = new Date(this.value);
    return date.toLocaleDateString();

  }


  /** Boolean indicating if the calendar is open */
  isOpen: boolean = false;


  /** Boolean indicating if the div border is active */
  isClicked: boolean = false;


  /** 
   * Toggles the visibility of the calendar.
   * If the calendar is open, it will be closed, and vice versa.
   * 
   * @param event The event triggered by the toggle action.
   */
  toggleCalendar(event: Event): void {

    event.stopPropagation();
    this.isOpen = !this.isOpen;

    if (!this.isOpen) {
      this.isClicked = false;
    }

  }


  /** Host listener for document clicks (closes the calendar if clicked outside) */
  @HostListener('document:click', ['$event'])


  /**
   * Handles document click events to close the calendar if clicked outside.
   * This method uses the event to determine if the click occurred outside the calendar 
   * and closes it if necessary.
   * Note: HostListener ensures this method is called for all document clicks.
   * 
   * @param event The mouse event triggered by the click.
   */
  onDocumentClick(event: MouseEvent): void {

    const clickedInside = this.elementRef.nativeElement.contains(event.target);

    if (!clickedInside && this.isOpen) {
      this.isOpen = false;
      this.isClicked = false;
    }

  }


  /** 
   * Activates the border of the div when it is clicked.
   * 
   * @param event The event triggered by the click.
   */
  activateBorder(event: Event): void {
    this.isClicked = true;
  }


  /** Signal representing the currently displayed date in the calendar */
  viewDate = signal(new Date());


  /** The current date */
  today = new Date();


  /** Array of month names */
  months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];


  /** 
   * Navigates to the previous month in the calendar view.
   */
  goToPreviousMonth(): void {
    const current = this.viewDate();

    const previousMonth = new Date(
      current.getFullYear(),
      current.getMonth() - 1,
      1
    );

    this.viewDate.set(previousMonth);
    this.viewDate().getMonth();
    this.viewDate().getFullYear();
  }


  /** 
   * Navigates to the next month in the calendar view.
   * If the next month is beyond the current month, it will not navigate further.
   */
  goToNextMonth(): void {

    const current = this.viewDate();

    const nextMonth = new Date(
      current.getFullYear(),
      current.getMonth() + 1,
      1
    );

    if (
      nextMonth.getFullYear() > this.today.getFullYear() ||
      (nextMonth.getFullYear() === this.today.getFullYear() &&
        nextMonth.getMonth() > this.today.getMonth())
    ) {
      return;
    }

    this.viewDate.set(nextMonth);
    this.viewDate().getMonth();
    this.viewDate().getFullYear();

  }


  /** 
   * Checks if the next month is disabled.
   * 
   * @returns True if the next month is disabled, false otherwise.
   */
  isNextMonthDisabled() {
    return (this.viewDate().getFullYear() === this.today.getFullYear()
      && this.viewDate().getMonth() === this.today.getMonth());
  }


  /** 
   * Gets the name of the currently displayed month.
   * 
   * @returns The name of the currently displayed month.
   */
  currentMonthName(): string {
    return this.months[this.viewDate().getMonth()];
  }


  /** 
   * Computes the days of the currently displayed month.
   * 
   * The array includes days from the previous and next months to ensure the calendar grid 
   * is always filled with 42 cells (6 weeks).
   * 
   * @returns An array of Date objects representing all the days to be displayed 
   * in the calendar grid.
   */
  daysInMonth = computed(() => {

    /** Total number of days in the current month */
    const totalDays = new Date(
      this.viewDate().getFullYear(),
      this.viewDate().getMonth() + 1,
      0
    ).getDate();


    /** Index of the first day of the current month (0 = Sunday, 6 = Saturday) */
    let firstDayIndex = new Date(
      this.viewDate().getFullYear(),
      this.viewDate().getMonth(),
      1
    ).getDay();


    /** Adjustment of the first day index of the current month (0 = Monday, 6 = Sunday) */
    firstDayIndex = firstDayIndex === 0 ? 6 : firstDayIndex - 1;


    /** Last day of the previous month */
    const previousMonthLastDay =
      new Date(
        this.viewDate().getFullYear(),
        this.viewDate().getMonth(),
        0
      ).getDate();


    /** Days of the previous month */
    const previousMonthDays = Array.from(
      { length: firstDayIndex },
      (_, i) =>
        new Date(
          this.viewDate().getFullYear(),
          this.viewDate().getMonth() - 1,
          previousMonthLastDay - firstDayIndex + i + 1
        )
    );


    /** Days of the current month */
    const currentMonthDays = Array.from(
      { length: totalDays },
      (_, i) => new Date(
        this.viewDate().getFullYear(),
        this.viewDate().getMonth(),
        i + 1
      )
    );


    /** Sum of the days of the previous and current month */
    const allDays = [...previousMonthDays, ...currentMonthDays];


    /** Number of available cells in the calendar grid (6 rows x 7 columns = 42 cells) */
    const remainingCells = 42 - allDays.length;


    /** Days of the next month */
    const nextMonthDays = Array.from(
      { length: remainingCells },
      (_, i) => new Date(
        this.viewDate().getFullYear(),
        this.viewDate().getMonth() + 1,
        i + 1
      )
    );


    /** Return the complete array of days */
    return [...previousMonthDays, ...currentMonthDays, ...nextMonthDays];
  });


  /** 
   * Checks if the given date is the currently selected date
   * 
   * @param date The date to check
   * @returns True if the date is selected, false otherwise
   */
  isDaySelected(date: Date): boolean {
    if (!this.value) {
      return false;
    }

    const selected = new Date(this.value);

    return (
      selected.getDate() === date.getDate()
      && selected.getMonth() === date.getMonth()
      && selected.getFullYear() === date.getFullYear()
    );
  }


  /** 
   * Checks if the given date belongs to the current month
   * 
   * @param date The date to check
   * @returns True if the date belongs to the current month, false otherwise
   */
  isCurrentMonth(date: Date): boolean {
    return (
      date.getMonth() === this.viewDate().getMonth() &&
      date.getFullYear() === this.viewDate().getFullYear()
    );
  }


  /** 
   * Checks if the given date is a Sunday
   * 
   * @param date The date to check
   * @returns True if the date is a Sunday, false otherwise
   */
  isSunday(date: Date): boolean {
    return date.getDay() === 0;
  }


  /** Boolean flag to simulate the touched state of the form control */
  isTouched = false;


  /** 
   * Sets the touched state of the form control.
   * If the control is already touched, it remains touched.
   * If the control has a value, it resets the touched state.
   */
  setTouched() {

    if (!this.isTouched) {
      this.isTouched = true;
    }

    if (this.value) {
      this.isTouched = false;
    }

  }

}



// VS Code Counter: 196 code lines (04/12/2026)