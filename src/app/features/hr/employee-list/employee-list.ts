/** Angular and Material Design modules */
import {
  ChangeDetectorRef, Component, computed,
  effect, inject, signal, ViewChild
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';
import { MatTableModule, MatColumnDef, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatSort, MatSortModule } from '@angular/material/sort';

/** Services */
import { UserService } from '../../../core/services/user.service';
import { User } from '../../../core/interfaces/user';
import { ExcelExportService } from '../../../core/services/excel-export.service';

/////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Employee List Component
 * This component displays a list of employees in a table with sorting, filtering, and pagination capabilities.
 * It also provides functionality to export the employee list to an Excel file.
 */

@Component({
  imports: [MatCardModule, MatFormFieldModule, MatInputModule,
    ReactiveFormsModule, MatTableModule, MatColumnDef,
    CommonModule, MatButtonModule, RouterLink,
    MatIconModule, MatSortModule, MatPaginatorModule],
  selector: 'app-employee-list',
  styleUrls: ['./employee-list.scss'],
  templateUrl: './employee-list.html',
})
export class EmployeeList {

  constructor() {

    /** 
     * This effect updates the table data whenever the search filter changes 
     * or the underlying data changes.
     * Also handles sorting and pagination setup for the table.
     */
    effect(() => {

      /** It updates the table data based on the current search filter */
      this.dataSource.data = this.filteredEmployees();


      /** If there are no filtered results, exit the effect */
      if (!this.filteredEmployees() || this.filteredEmployees().length === 0) return;


      /** Force the view to update to reflect changes in the table data */
      this.cdr.detectChanges();


      /** If the sortingDataAccessor has not been set yet, set it now */
      if (!this.dataSource.sortingDataAccessor) {
        this.dataSource.sortingDataAccessor = (item, property) => {

          switch (property) {
            case "employeeCode": return item.employeeCode;
            case "name": return item.name;
            case "email": return item.email;
            default: return item[property as keyof User] as any;
          }
        };
      }


      /** Set the table sorting if it has not been set yet */
      if (this.sortComponent && !this.dataSource.sort) {
        this.dataSource.sort = this.sortComponent;
      }


      /** Set the table paginator if it has not been set yet */
      if (this.paginatorComponent && !this.dataSource.paginator) {
        this.dataSource.paginator = this.paginatorComponent;
      }


      /** Apply the initial table sorting if sorting has already been set */
      if (this.dataSource.sort) {
        this.dataSource.sort.sort({ id: "employeeCode", start: "asc", disableClear: false });
      }
    })

    /** Subscribe to changes in the search control */
    this.searchControl.valueChanges.subscribe(value => {
      this.search.set(value ?? '');
    });

  };


  /** References to the table components (sort and paginator) */
  @ViewChild(MatSort) sortComponent!: MatSort;
  @ViewChild(MatPaginator) paginatorComponent!: MatPaginator;


  /** 
   * Data source for the table. 
   * It holds the list of employees to be displayed 
   * */
  dataSource = new MatTableDataSource<User>();


  /** Dependency injections */
  private userService = inject(UserService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private excelExportService = inject(ExcelExportService);


  /** Search control (captures the value typed in the input) */
  searchControl = new FormControl('');


  /** 
   * Search signal (stores the value typed in the searchControl input 
   * to filter the list) 
  */
  search = signal('');


  /** Read-only signal that contains the list of employees */
  employees = toSignal(
    this.userService.getEmployees(),
    {
      initialValue: []
    }
  );


  /** 
   * This computed signal returns the filtered list of employees based on the search term.
   * It checks the employee's name, surname, and email against the search term.
   * The method toLowerCase() is used to perform a case-insensitive search.
   * 
   */
  filteredEmployees = computed(() => {

    const term = this.search().toLowerCase();

    return this.employees().filter(employee =>
      employee.name.toLowerCase().includes(term)
      || employee.surname.toLowerCase().includes(term)
      || employee.email.toLowerCase().includes(term)
    );

  });


  /** Displayed columns in the table */
  displayedColumns = [
    'employeeCode',
    'name',
    'email',
    'active',
    'actions'
  ];


  /** 
   * Method to navigate to the "Employee Details" page.
   * 
   * @param employeeId The ID of the employee to view details for.
   * */
  viewDetails(employeeId: string): void {
    this.router.navigate(['/hr/employee-details', employeeId]);
  };


  /** 
   * Method to export the list of employees to an Excel file.
   * The export file will contain names, emails, 
   * and active status of the employees.
   */
  exportEmployees(): void {
    this.excelExportService
      .exportEmployees(
        this.employees()
      );
  };

}



// VS Code Counter: 99 code lines (04/12/2026)