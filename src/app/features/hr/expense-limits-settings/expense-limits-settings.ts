/** Angular modules */
import { ChangeDetectorRef, Component, effect, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormArray } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';

/** Excel library for importing/exporting data */
import * as XLSX from 'xlsx';

/** Interfaces */
import { AppConfig } from '../../../core/interfaces/app-config';
import { ExpenseLimit } from '../../../core/interfaces/expense-limit';

/** Services */
import { ConfigService } from '../../../core/services/config-service';
import { Notification } from '../../../shared/notification-service/notification';

///////////////////////////////////////////////////////////////////////////////////////////

/**
 * Expense Limits Settings Component
 * This component allows HR users to view and manage expense limits.
 * It provides a reactive form interface for modifying expense limits and 
 * saving the changes to the HR configuration.
 */

@Component({
  imports: [CommonModule, ReactiveFormsModule, MatCardModule,
    MatTableModule, MatInputModule, MatCheckboxModule,
    MatIconModule, MatButtonModule, MatTooltipModule,
    RouterLink],
  selector: 'app-expense-limits-settings',
  styleUrls: ['./expense-limits-settings.scss'],
  templateUrl: './expense-limits-settings.html',
})
export class ExpenseLimitsSettings {

  constructor() {

    /** 
     * This effect monitors the HR configuration signal and 
     * updates the expense limits form accordingly.
     * It ensures that the form always reflects the latest configuration.
     */
    effect(() => {

      const config = this.config();

      if (!config) {
        return;
      }

      this.form.setControl(
        'expenseLimits',
        this.buildExpenseLimitForm(
          config.expenseLimits
        )
      );

      this.cdr.detectChanges();

    });

  }


  /** Injection of the FormBuilder service */
  private readonly fb = inject(FormBuilder);


  /** Injection of the HR configuration service */
  private readonly configService = inject(ConfigService);


  /** Injection of the notification service */
  private readonly notification = inject(Notification);


  /** Injection of the Router service */
  private readonly router = inject(Router);


  /** Injection of the ChangeDetectorRef service */
  private readonly cdr = inject(ChangeDetectorRef);


  /** Columns to display in the expense limits table */
  displayedColumns = [
    'category',
    'maxAmount',
    'receiptRequired'
  ]


  /** Signal containing the System configuration */
  readonly config = this.configService.config;


  /** 
   * Initialization of the reactive form.
   * This form contains the reactive array for managing expense limits i.e. 
   * the 'expenseLimits' FormArray.
  */
  form = this.fb.group({
    expenseLimits: this.fb.array([])
  });


  /** 
   * Getter for the reactive array of expense limits.
   * It retrieves the current FormArray of expense limits from the reactive form 
   * 
   * @returns The FormArray containing the expense limits.
   */
  get expenseLimits(): FormArray<any> {
    return this.form.controls.expenseLimits;
  }


  /** 
   * This method saves the current state of the expense limits form to the HR configuration.
   * The HR user can modify the expense limits and save the changes to the configuration.
   */
  save(): void {

    const currentConfig = this.config();

    if (!currentConfig) {
      this.notification.error('No configuration available.');
      return;
    }

    const updatedConfig: AppConfig = {
      ...currentConfig,
      expenseLimits: (this.form.getRawValue().expenseLimits as ExpenseLimit[] ?? [])
    };

    this.configService
      .updateConfig(updatedConfig)
      .subscribe({
        next: (config) => {
          this.configService.setConfig(config);
          this.notification.success('Configuration saved successfully.');
          this.router.navigate(['/hr/settings']);
        },
        error: (err) => {
          this.notification.error('Failed to save configuration.');
        }
      });
  }


  /** 
   * This method imports expense limits from an Excel file and updates the HR configuration accordingly.
   * The Excel file should contain the expense limits with columns for Name, MaxAmount, and ReceiptRequired.
   * Because, otherwise, the validation of the imported data willfail.
   * 
   * @param event The file input change event containing the selected Excel file.
   */
  importExpenseLimits(
    event: Event
  ): void {

    const config = this.config();

    if (!config) {
      this.notification.error('Configuration not loaded');
      return;
    }

    const file = (event.target as HTMLInputElement).files?.[0];

    if (!file) {
      this.notification.error('No file selected');
      return;
    }


    /** Create a FileReader to read the selected Excel file */
    const reader = new FileReader();

    reader.onload = (e) => {

      try {

        const arrayBuffer = e.target?.result as ArrayBuffer;

        const workbook = XLSX.read(arrayBuffer, { type: 'array' });

        const worksheet = workbook.Sheets[workbook.SheetNames[0]];

        const rawData = XLSX.utils.sheet_to_json(worksheet);


        /** Convert the raw data into ExpenseLimit objects */
        const limits: ExpenseLimit[] =
          rawData.map((row: any) => {

            const existingLimit = config.expenseLimits.find(
              limit => limit.name === row.Name
            );

            return {
              id: existingLimit?.id ?? crypto.randomUUID(),
              name: row.Name?.trim(),
              maxAmount: Number(row.MaxAmount),
              receiptRequired: row.ReceiptRequired === true ||
                row.ReceiptRequired === 'true'
            };

          });


        /** Validate the imported expense limits */
        const hasInvalidRows = limits.some(limit => !limit.name || isNaN(limit.maxAmount) ||
          limit.maxAmount < 0);

        if (hasInvalidRows) {
          this.notification.error('The Excel file contains invalid data');
          return;
        }


        /** Update the configuration with the imported limits */
        const mergedLimits = config.expenseLimits.map(

          existingLimit => {

            const importedLimit = limits.find(limit => limit.name === existingLimit.name);

            if (!importedLimit) {
              return existingLimit;
            }

            return {

              ...existingLimit,

              maxAmount: importedLimit.maxAmount,
              receiptRequired: importedLimit.receiptRequired

            };

          }

        );


        /** Create the updated configuration object */
        const updatedConfig: AppConfig = {
          ...config,
          expenseLimits: mergedLimits
        };


        this.configService
          .updateConfig(updatedConfig)
          .subscribe({
            next: (saveConfig) => {
              this.configService.setConfig(saveConfig);
              this.notification.success('Expense limits imported successfully');
            },

            error: () => {
              this.notification.error('Error while importing expense limits');
            }
          });

      } catch (error) {
        console.error(error);
        this.notification.error('Unable to read the Excel file');
      }

    };

    reader.readAsArrayBuffer(file);
  };


  /** 
   * This method builds a FormArray for the expense limits form based on the provided limits array.
   * It allows dynamic creation of form controls for each expense limit, 
   * facilitating form management and validation.
   * 
   * @param limits The array of expense limits to be used for building the form.
   * @returns A FormArray containing FormGroup instances for each expense limit.
   */
  private buildExpenseLimitForm(
    limits: ExpenseLimit[]
  ): FormArray {
    return this.fb.array(
      limits.map(limit =>
        this.fb.group({
          id: [limit.id],
          name: [limit.name],
          maxAmount: [limit.maxAmount],
          receiptRequired: [limit.receiptRequired]
        })
      )
    );
  };

}



// VS Code counter: 172 code lines (20/11/2026)



// Se analizzo pezzo per pezzo il metodo importExpenseLimits:
// 1. Legge il file Excel come ArrayBuffer.
// 2. Converte il contenuto del file in un workbook.
// 3. Estrae i dati dal primo foglio del workbook.
// 4. Mappa i dati in un array di limiti di spesa.
// 5. Valida i limiti importati.
// 6. Unisce i limiti importati con quelli esistenti.
// 7. Crea una nuova configurazione aggiornata.
// 8. Aggiorna la configurazione tramite il servizio.
// 9. Gestisce eventuali errori durante il processo.