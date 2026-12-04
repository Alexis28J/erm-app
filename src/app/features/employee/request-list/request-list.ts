/** Angular and Material Design modules */
import { ChangeDetectorRef, Component, effect, inject, ViewChild } from '@angular/core';
import { MatCardModule } from "@angular/material/card";
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { MatAnchor } from "@angular/material/button";
import { Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatMenuModule } from "@angular/material/menu";
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSort } from '@angular/material/sort';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';

/** Interfaces */
import { User } from '../../../core/interfaces/user';
import { RefundRequest } from '../../../core/interfaces/refund-request';

/** Services */
import { AuthService } from '../../../core/services/auth.service';
import { RefundRequestService } from '../../../core/services/refund-request.service';
import { ExcelExportService } from '../../../core/services/excel-export.service';
import { UserService } from '../../../core/services/user.service';

/** Shared components */
import { ConfirmAction } from '../../../shared/dialogs/confirm-action/confirm-action';
import { Notification } from '../../../shared/notification-service/notification';

///////////////////////////////////////////////////////////////////////////////////////////////////

/**
 * RequestList component displays and manages the list of refund requests for the current user.
 * 
 * It provides features such as sorting, pagination, and exporting requests to Excel.
 * 
 * It also handles the connection of sorting and pagination components to the table.
 */

@Component({
  imports: [MatCardModule, MatTableModule, CommonModule,
    MatAnchor, MatIconModule, MatButtonModule,
    RouterLink, MatDialogModule, MatMenuModule,
    MatProgressSpinnerModule, MatSortModule,
    MatPaginatorModule],
  selector: 'app-request-list',
  styleUrls: ['./request-list.scss'],
  templateUrl: './request-list.html',
})
export class RequestList {

  constructor() {

    /** 
     * This effect updates the table data and configures sorting and pagination whenever the requests change.
     * 
     * It ensures that the table is properly updated and sorted whenever the underlying data changes.
     */
    effect(() => {

      const currentRequests = this.requests();

      /** 
       * 1. It updates the data source with the current requests 
      */
      this.dataSource.data = currentRequests;

      /** 
       * 2. If there are no requests, stop further processing 
      */
      if (!currentRequests || currentRequests.length === 0) return;

      /** 
       * 3. Force Angular to render the table DOM 
      */
      this.cdr.detectChanges();

      /** 
       * 4. Configure the sortingDataAccessor if it hasn't been set yet 
      */
      if (!this.dataSource.sortingDataAccessor) {
        this.dataSource.sortingDataAccessor = (item, property) => {
          switch (property) {
            case "referenceMonth": return item.referenceMonth;
            case "creationDate": return new Date(item.creationDate).getTime();
            case "totalRequestedAmount": return item.totalRequestedAmount;
            case "totalApprovedAmount": return item.totalApprovedAmount ?? 0;
            default: return item[property as keyof RefundRequest] as any;
          }
        };
      }

      /** 
       * 5. Connect Sort and Paginator if they are present in the DOM 
       * 
       * (i.e., if the components have been rendered) 
       */
      if (this.sortComponent && !this.dataSource.sort) {
        this.dataSource.sort = this.sortComponent;

        /** 
         * Set the initial sorting on the visual component 
        */
        this.sortComponent.active = 'creationDate';
        this.sortComponent.direction = 'desc';
      }

      /** 
       * 6. Connect the Paginator if it is present in the DOM 
      */
      if (this.paginatorComponent && !this.dataSource.paginator) {
        this.dataSource.paginator = this.paginatorComponent;
      }

      /** 
       * 7. Force the initial sorting on the actual data 
      */
      if (this.dataSource.sort) {
        this.dataSource.sort.sort({ id: 'creationDate', start: 'desc', disableClear: false });
      }

    });

  };


  /** 
   * References to the table's sorting and pagination components
  */
  @ViewChild(MatSort) sortComponent!: MatSort;
  @ViewChild(MatPaginator) paginatorComponent!: MatPaginator;


  /** 
   * Data source for the refund requests table 
  */
  dataSource = new MatTableDataSource<RefundRequest>()


  /** Service injections */
  private authService = inject(AuthService);
  private refundRequestService = inject(RefundRequestService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private notificationService = inject(Notification);
  private cdr = inject(ChangeDetectorRef);
  private excelExportService = inject(ExcelExportService);
  private userService = inject(UserService);


  /** 
   * Variable representing the current user 
  */
  currentUser: User = this.authService.getCurrentUser()!;


  /** 
   * Convertion of the refund requests observable to a signal.
   * 
   * It allows the component to reactively track changes in the refund requests.
   * 
   * Remember that this signal is read-only and cannot be directly modified.
   */
  requests = toSignal(
    this.refundRequestService
      .getRequestsByUserId(this.currentUser.id),
    {
      initialValue: []
    }
  )


  /** 
   * Navigates to the details page of a specific refund request.
   * 
   * @param requestId The ID of the refund request to view.
   */
  viewDetails(requestId: string): void {
    this.router.navigate([
      '/employee/request-details',
      requestId
    ]);

  }


  /**
   * This method deletes a refund request (draft) after user confirmation.
   * 
   * It first opens a confirmation dialog and proceeds with the deletion only if the user confirms.
   * 
   * If the user confirms, this method calls the refundRequestService to delete the request.
   * 
   * Otherwise, the deletion is not performed.
   * 
   * @param requestId The ID of the refund request to be deleted.
   */
  deleteRequest(requestId: string): void {

    const dialogRef = this.dialog.open(
      ConfirmAction,
      {
        autoFocus: false,
        data: {
          title: 'Delete Request',
          message: 'Are you sure you want to delete this request?'
        },
        width: '400px'
      }
    );

    dialogRef.afterClosed().subscribe(
      confirmed => {
        if (!confirmed) {
          return;
        }

        this.refundRequestService
          .deleteRequest(requestId)
          .subscribe({
            next: () => {
              this.notificationService.success('Request deleted successfully');
              this.loadRequests();
            },

            error: (err) => {
              this.notificationService.error('Error during request deletion');
              console.error(
                'Error during request deletion:',
                err
              );
            }
          })
      }
    )

  }


  /** 
   * This method loads the refund requests of the current user and 
   * 
   * updates the data source accordingly i.e., it refreshes the list of requests displayed to the user.
   */
  loadRequests(): void {

    const currentUser =
      this.authService.getCurrentUser();

    if (!currentUser) {
      return;
    }

    this.refundRequestService
      .getRequestsByUserId(currentUser.id)
      .subscribe({

        next: (requests) => {
          this.dataSource.data = requests;
        }

      });

  }


  /** 
   * Columns displayed in the refund requests table 
  */
  displayedColumns: string[] = [
    'referenceMonth',
    'creationDate',
    'status',
    'totalRequestedAmount',
    'totalApprovedAmount',
    'actions'
  ];


  /** 
   * Signal (readonly) to store the list of users (used for exporting requests to Excel) 
  */
  users = toSignal(
    this.userService.getUsers(),
    {
      initialValue: []
    }
  )


  /** 
   * This method exports the refund requests of the current user to an Excel file.
   * 
   * The export includes information about the requests and the associated user.
   */
  exportRequests(): void {

    this.excelExportService.exportRequests(
      this.requests(),
      this.users()
    );

  };

};



// VS Code Counter: 159 code lines (29/10/2026)