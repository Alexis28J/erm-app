/** Angular modules */
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

/** RxJS operators */
import { map, switchMap } from 'rxjs';

/** Services */
import { UserService } from '../../../core/services/user.service';

/** Subcomponents */
import { EmployeeStatistics } from './employee-statistics/employee-statistics';
import { EmployeeRequestHistory } from './employee-request-history/employee-request-history';

//////////////////////////////////////////////////////////////////////////////////////////////

/**
 * EmployeeDetails component displays detailed information about a specific employee.
 * It retrieves the employee ID from the route parameters and fetches the corresponding
 * employee details from the UserService. It also includes subcomponents for displaying
 * employee statistics and request history.
 */

@Component({
  imports: [CommonModule, MatCardModule, RouterLink,
    MatButtonModule, MatIconModule, EmployeeStatistics,
    EmployeeRequestHistory],
  selector: 'app-employee-details',
  styleUrls: ['./employee-details.scss'],
  templateUrl: './employee-details.html',
})
export class EmployeeDetails {

  /** Activated route and user service injections */
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);


  /** Signal for the employee ID extracted from the route parameters */
  employeeId = toSignal(
    this.route.paramMap.pipe(
      map(params => params.get('id') ?? '')
    ),
    {
      initialValue: ''
    }
  );


  /** Signal for the employee details retrieved from the user service */
  employee = toSignal(
    this.route.paramMap.pipe(
      switchMap(params =>
        this.userService.getUserById(params.get('id')!)
      )
    ),
    {
      initialValue: undefined
    }
  );

}



// VS Code Counter: 41 code lines (20/10/2026)