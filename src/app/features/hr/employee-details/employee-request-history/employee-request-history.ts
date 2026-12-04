/** Angular modules */
import {
  afterNextRender, Component, effect,
  ElementRef, signal, viewChild, ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource } from '@angular/material/table';
import { inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator'
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

/** RxJS operators */
import { catchError, of, switchMap } from 'rxjs';

/** Services */
import { UserService } from '../../../../core/services/user.service';
import { RefundRequestService } from '../../../../core/services/refund-request.service';
import { ExcelExportService } from '../../../../core/services/excel-export.service';
import { FocusService } from '../../../../shared/focus-service/focus.service';

/** Interfaces */
import { RefundRequest } from '../../../../core/interfaces/refund-request';

//////////////////////////////////////////////////////////////////////////////////////////////

/**
 * Employee Request History is a Employee Details sub-component that manages and displays 
 * the employee's refund request history.
 * It includes a table with sorting and pagination, and allows exporting the requests to Excel.
 */

@Component({
  imports: [CommonModule, MatCardModule, MatTableModule,
    MatSortModule, MatPaginatorModule, MatIconModule, MatButtonModule, RouterLink],
  selector: 'app-employee-request-history',
  styleUrls: ['./employee-request-history.scss'],
  templateUrl: './employee-request-history.html',
})
export class EmployeeRequestHistory {

  constructor() {

    /** After next render set the focus on the main custom card */
    afterNextRender(() => {
      this.focusService.setCustomTarget(this.focusCard());
    })


    /** 
     * This effect updates the table data whenever the requests change. 
     * It filters out requests with status "DRAFT" and updates the table's data source accordingly.
     * It also sets up sorting and pagination for the table. 
     */
    effect(() => {

      /** Get the current requests from the resource signal */
      const currentRequests = this.requestsResource();


      /** Exclude requests with status "DRAFT" and update the this.requests signal */
      this.requests.set(
        currentRequests.filter(
          r => r.status !== "DRAFT"
        )
      );


      /** Update the table's dataSource with the filtered requests */
      this.dataSource.data = this.requests();


      /** If there are no filtered requests, exit the effect to avoid further operations */
      if (!this.requests() || this.requests().length === 0) return;


      /** Force change detection to update the view with the new table data */
      this.cdr.detectChanges();


      /** Set the sorting data accessor for the table if it hasn't been set already */
      if (!this.dataSource.sortingDataAccessor) {
        this.dataSource.sortingDataAccessor = (item, property) => {
          switch (property) {
            case "referenceMonth": return item.referenceMonth;
            case "creationDate": return new Date(item.creationDate).getTime();
            case "status": return item.status;
            case "totalRequestedAmount": return item.totalRequestedAmount;
            case "totalApprovedAmount": return item.totalApprovedAmount ?? 0;
            default: return item[property as keyof RefundRequest] as any;
          }
        }
      }


      /** Set the table's sort component if it hasn't been set already */
      if (this.sortComponent && !this.dataSource.sort) {
        this.dataSource.sort = this.sortComponent;

        this.sortComponent.active = "creationDate";
        this.sortComponent.direction = "desc";
      }


      /** Set the table's paginator component if it hasn't been set already */
      if (this.paginatorComponent && !this.dataSource.paginator) {
        this.dataSource.paginator = this.paginatorComponent;
      }


      /** Apply the initial sorting of the table if the sort component is present */
      if (this.dataSource.sort) {
        this.dataSource.sort.sort({ id: "creationDate", start: "desc", disableClear: false });
      }

    });

  }

  /** Dependency injection */
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);
  private requestService = inject(RefundRequestService);
  private cdr = inject(ChangeDetectorRef);
  private excelExportService = inject(ExcelExportService);
  private focusService = inject(FocusService);

  /** Reference to the focus card element */
  private focusCard = viewChild.required<ElementRef<HTMLElement>>('focusCard');


  /** References to the table components (sort and paginator) */
  @ViewChild(MatSort) sortComponent!: MatSort;
  @ViewChild(MatPaginator) paginatorComponent!: MatPaginator;


  /** Data source for the requests table */
  dataSource = new MatTableDataSource<RefundRequest>();


  /** Signal for the employee's refund requests (writable signal) (unfiltered) */
  requests = signal<RefundRequest[]>([]);


  /** Signal for the employee's refund requests (read-only signal) */
  requestsResource = toSignal(
    this.route.paramMap.pipe(
      switchMap(params =>
        this.requestService.getRequestsByUserId(params.get('id')!)
          .pipe(catchError(error => {
            console.error(error);
            return of([]);
          }))
      )
    ),
    {
      initialValue: []
    }
  );


  /** Columns to display in the requests table */
  displayedColumns = [
    'referenceMonth',
    'creationDate',
    'status',
    'totalRequestedAmount',
    'totalApprovedAmount',
    'actions'
  ]


  /** Signal to store the users */
  users = toSignal(
    this.userService.getUsers(),
    {
      initialValue: []
    }
  );


  /** 
   * This method exports the employee's refund requests to an Excel file.
   * 
   * The export includes the refund requests and the associated user information.
   */
  exportRequests(): void {

    this.excelExportService
      .exportRequests(
        this.requests(),
        this.users()
      );

  };

}



// VS Code Counter: 117 code lines (04/12/2026)