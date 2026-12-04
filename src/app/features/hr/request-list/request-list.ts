/** Angular modules */
import {
  ChangeDetectorRef, Component, effect,
  inject, signal, ViewChild
} from '@angular/core';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIconModule } from "@angular/material/icon";
import { MatCardModule } from '@angular/material/card';
import { DatePipe } from '@angular/common';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

/** Services */
import { ExcelExportService } from '../../../core/services/excel-export.service';
import { UserService } from '../../../core/services/user.service';
import { RefundRequestService } from '../../../core/services/refund-request.service';

/** Interfaces */
import { RefundRequest } from '../../../core/interfaces/refund-request';

////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Component to display and manage the list of refund requests.
 * It includes features such as filtering, sorting, pagination, and exporting to Excel.
 */

@Component({
  imports: [MatIconModule, MatCardModule, MatTableModule,
    DatePipe, CommonModule, MatButtonModule,
    RouterLink, MatSortModule, MatPaginatorModule,
    MatFormFieldModule, MatInputModule],
  selector: 'app-request-list',
  styleUrls: ['./request-list.scss'],
  templateUrl: './request-list.html',
})
export class RequestList {

  constructor() {

    /** 
     * Define a custom filter predicate i.e. 
     * how the table should filter its rows based on the search input 
     * 
     * In this case, it concatenates several properties of the request 
     * into a single string and checks if the filter text is included in it.
    */
    this.dataSource.filterPredicate = (request, filter) => {
      const searchableText = [
        request.referenceMonth,
        request.creationDate,
        request.status,
        request.totalRequestedAmount,
      ].join(' ').toLowerCase();

      return searchableText.includes(filter);
    };


    /** 
     * Effect to update the table whenever the refund request resource changes.
     * It filters out requests with the status 'DRAFT' and updates the table accordingly.
     * It also applies sorting and pagination to the table.
     */
    effect(() => {

      const currentRequests = this.requestResource();

      this.requests.set(
        currentRequests.filter(
          request => request.status !== 'DRAFT'
        ));


      /** Update the dataSource with the filtered requests */
      this.dataSource.data = this.requests();


      /** Apply the filter to the dataSource */
      this.dataSource.filter = this.filterValue().trim().toLowerCase();


      /** If there are no requests, exit the function */
      if (!this.requests() || this.requests().length === 0) return;


      /** Force change detection to refresh the table view */
      this.cdr.detectChanges();


      /** Set the accessor for sorting the data in the table */
      if (!this.dataSource.sortingDataAccessor) {
        this.dataSource.sortingDataAccessor = (item, property) => {
          switch (property) {
            case "referenceMonth": return item.referenceMonth;
            case "creationDate": return new Date(item.creationDate).getTime();
            case "totalRequestedAmount": return item.totalRequestedAmount;
            default: return item[property as keyof RefundRequest] as any;
          }
        };
      }

      /** Check if the sort component is present 
       * and if the dataSource does not yet have a sort assigned
       */
      if (this.sortComponent && !this.dataSource.sort) {
        this.dataSource.sort = this.sortComponent;

        this.sortComponent.active = "creationDate";
        this.sortComponent.direction = "desc";
      }


      /** Check if the paginator component is present 
       * and if the dataSource does not yet have a paginator assigned
       */
      if (this.paginatorComponent && !this.dataSource.paginator) {
        this.dataSource.paginator = this.paginatorComponent;
      }


      /** Check if the dataSource has a sort assigned and, 
       * if so, apply the initial sort
       */
      if (this.dataSource.sort) {
        this.dataSource.sort.sort({ id: "creationDate", start: "desc", disableClear: false });
      }

    });

  };


  /** References to the sort and paginator components */
  @ViewChild(MatSort) sortComponent!: MatSort;
  @ViewChild(MatPaginator) paginatorComponent!: MatPaginator;


  /** Data source for the refund requests table */
  dataSource = new MatTableDataSource<RefundRequest>();


  /** Service injections */
  private refundRequestService = inject(RefundRequestService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private excelExportService = inject(ExcelExportService);
  private userService = inject(UserService);


  /** Signal to store refund requests */
  requests = signal<RefundRequest[]>([]);


  /** Readonly signal to store the refund requests resource */
  requestResource = toSignal(
    this.refundRequestService.getRequests(),
    {
      initialValue: []
    }
  );


  /** 
   * Method to view the details of a refund request
   * 
   * @param id The ID of the refund request to view
   */
  viewDetails(id: string): void {

    this.router.navigate([
      '/hr/request-details', id
    ]);

  }


  /** Columns displayed in the refund requests table */
  displayedColumns = [
    'referenceMonth',
    'creationDate',
    'totalRequestedAmount',
    'status',
    'actions'
  ];


  /** Signal to store the value of the search filter */
  filterValue = signal('');


  /** 
   * Method to update the search filter value
   * 
   * @param event The input event containing the new filter value
   */
  updateFilter(event: Event): void {

    this.filterValue.set(
      (event.target as HTMLInputElement).value
    )

  }


  /** Signal to store the users */
  users = toSignal(
    this.userService.getUsers(),
    {
      initialValue: []
    }
  )


  /** 
   * Method to export the refund requests to an Excel file
   * Exports the refund requests to an Excel file using the ExcelExportService
   * The exported file will include the refund requests and associated user information.
   */
  exportRequests(): void {

    this.excelExportService
      .exportRequests(
        this.requests(),
        this.users()
      );

  }

}



// VS Code Counter: 121 code lines (04/12/2026)