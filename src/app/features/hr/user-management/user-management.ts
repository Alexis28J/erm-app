/** Angular modules */
import {
  ChangeDetectorRef, Component, computed,
  effect, inject, signal, ViewChild
} from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { FormControl } from '@angular/forms';
import { MatLabel } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';

/** RxJS modules */
import { forkJoin } from 'rxjs';

/** SheetJS (XLSX) library */
import * as XLSX from 'xlsx';

/** Interfaces */
import { UserRole } from '../../../core/interfaces/enum';
import { User } from '../../../core/interfaces/user';

/** Services */
import { UserService } from '../../../core/services/user.service';
import { Notification } from '../../../shared/notification-service/notification';

//////////////////////////////////////////////////////////////////////////////////////////////

/**
 * User Management Component
 * Handles the display, sorting, filtering, and management of users within the HR area.
 * Provides functionalities for importing, updating, and managing user data efficiently.
 */
@Component({
  imports: [MatCardModule, MatIconModule, MatTableModule,
    MatSlideToggleModule, MatButtonModule, RouterLink,
    MatTooltipModule, MatSortModule, MatPaginatorModule,
    MatFormFieldModule, MatLabel, ReactiveFormsModule,
    MatInputModule, CommonModule],
  selector: 'app-user-management',
  styleUrls: ['./user-management.scss'],
  templateUrl: './user-management.html',
})
export class UserManagement {

  constructor() {

    /** Load the initial list of users every time the component is initialized */
    this.loadUsers()

    /** 
     * It subscribes to changes (value changes) in the search control and updates 
     * the search signal accordingly.
     */
    this.searchControl.valueChanges.subscribe(value => {
      this.search.set(value ?? '');
    })


    /** 
     * This effect updates the table data whenever the filtered list of users changes.
     * It ensures that the table's sorting and pagination are correctly set up and applied.
     */
    effect(() => {

      /** Update the table's data source with the filtered list of users */
      this.dataSource.data = this.filteredEmployees();

      /** If there are no filtered results, exit the effect */
      if (!this.filteredEmployees() || this.filteredEmployees().length === 0) {
        return;
      }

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
        this.dataSource.sort.sort({ id: "employeeCode", start: "asc", disableClear: false })
      }

    });

  };


  /** References to the table components (sort and paginator) */
  @ViewChild(MatSort) sortComponent!: MatSort;
  @ViewChild(MatPaginator) paginatorComponent!: MatPaginator;


  /** Data source for the table for displaying users */
  dataSource = new MatTableDataSource<User>();


  /** Injection of the necessary services */
  private readonly userService = inject(UserService);
  private readonly notification = inject(Notification);
  private cdr = inject(ChangeDetectorRef);


  /** Signal that contains the filtered list of users */
  users = signal<User[]>([]);


  /** Signal that contains the complete list of users obtained from the service */
  usersResource = toSignal(
    this.userService.getUsers(),
    {
      initialValue: []
    }
  );


  /** Search control (captures what the user types) */
  searchControl = new FormControl('');


  /** Search signal (stores the search term entered by the user) */
  search = signal('');


  /** 
   * Computes the list of users filtered based on the search term entered by the user.
   * It filters the users based on the search term matching their name, surname, or email.
   * It uses the method toLowerCase() to perform a case-insensitive search.
   * 
   * @returns The list of users that match the search term.
   */
  filteredEmployees = computed(() => {
    const term = this.search().toLowerCase();

    return this.users().filter(u =>
      u.name.toLowerCase().includes(term)
      || u.surname.toLowerCase().includes(term)
      || u.email.toLowerCase().includes(term)
    );
  });


  /** 
   * Loads the list of users from the service and updates the users signal 
   * with the filtered list of employees.
   * 
   * It filters out system-configured users and only includes employees.
   */
  loadUsers(): void {

    this.userService
      .getUsers()
      .subscribe(users => {
        this.users.set(
          users.filter(user => !user.systemConfig && user.role === UserRole.EMPLOYEE)
        );
      });

  }


  /** 
   * Toggles the active status of a user.
   * It updates the user's active property and sends the update to the service.
   * Upon successful update, it updates the users signal with the modified user.
   * 
   * @param user The user whose active status is to be toggled.
   */
  toggleUsers(user: User): void {

    const updateUser: User = {
      ...user,
      active: !user.active
    };

    this.userService
      .updateUser(user.id, updateUser)
      .subscribe(savedUser => {

        this.users.update(users =>
          users.map(u =>
            u.id === savedUser.id
              ? savedUser
              : u
          )
        );
      });
  }


  /** Columns to display in the user table */
  displayedColumns = [
    'employeeCode',
    'name',
    'email',
    'active'
  ]


  /** Method to import active users from an Excel file
  * (Version with forkJoin to update all users together) */
  /**
   * This method handles the import of active users from an Excel file, 
   * validates the data, and updates the existing users accordingly.
   * 
   * @param event The file input change event containing the Excel file.
   */
  importActiveUsers(event: Event): void {

    const file = (event.target as HTMLInputElement).files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {

      try {

        const arrayBuffer = e.target?.result as ArrayBuffer;

        const workbook = XLSX.read(
          arrayBuffer,
          {
            type: 'array'
          }
        );

        const worksheet = workbook.Sheets[
          workbook.SheetNames[0]
        ];

        const rawData = XLSX.utils.sheet_to_json(
          worksheet
        );


        /** CONVERSION: Converts raw Excel data into user objects with specific properties */
        const importedUsers = rawData.map(
          (row: any) => ({

            employeeCode: row.EmployeeCode.trim(),
            fullName: row.Name.trim(),
            active: row.Active === true || row.Active === 'true'
          })
        );


        /** VALIDATION: Checks that all imported users have valid employee code and full name */
        const hasInvalidRows = importedUsers.some(
          user =>
            !user.employeeCode ||
            !user.fullName
        )

        if (hasInvalidRows) {
          this.notification.error('The Excel file contains invalid data');
          return;
        }


        /** VALIDATION: Checks that all imported users already exist in the system */
        const unknownEmployees = importedUsers.filter(
          imported => !this.users().some(
            existing => existing.employeeCode === imported.employeeCode &&
              `${existing.name} ${existing.surname}` === imported.fullName
          )
        );

        if (unknownEmployees.length > 0) {
          this.notification.error('The Excel file contains unknown employees.');
          return;
        }


        /** MERGE: Updates the status of existing users with the imported data */
        const usersToUpdate = this.users()
          .map(existingUser => {

            const importedUser = importedUsers.find(
              user => user.employeeCode === existingUser.employeeCode &&
                user.fullName === `${existingUser.name} ${existingUser.surname}`
            );

            if (!importedUser) {
              return null;
            }

            return {
              ...existingUser,
              active: importedUser.active
            };


          })
          .filter(Boolean) as User[];


        /** HTTP CALLS: Sends update requests for modified users
         * PREPARATION (updatedRequests): Creates an array of HTTP requests to update the modified users
         * updatedRequests will contain the HTTP calls to update each modified user
         */
        const updatedRequests = usersToUpdate.map(
          user =>
            this.userService.updateUser(
              user.id,
              user
            )
        );

        if (updatedRequests.length === 0) {
          this.notification.error(
            'Not matching users found.'
          );
          return;
        }


        /** EXECUTION: Sends all update requests in parallel and handles the result
         * forkJoin: Combines all HTTP requests into a single observable that emits when all requests are completed
         */
        forkJoin(updatedRequests)
          .subscribe({
            next: () => {
              this.notification.success(
                'Users imported succesfully.'
              );

              this.loadUsers();
            },

            error: () => {
              this.notification.error(
                'Error importing users.'
              );
            }
          });

      }

      catch (error) {
        console.error(error);
        this.notification.error(
          'Unable to read the Excel file'
        );
      }


    };

    reader.readAsArrayBuffer(file);

  }


}



// VS Code Counter: 224 code lines (04/12/2026)