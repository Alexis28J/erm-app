import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeNavbar } from '../employee-navbar/employee-navbar';

/**
 * Employee layout component
 * This component defines the layout for employee pages, including the navbar and router outlet.
 */

@Component({
  imports: [RouterOutlet, EmployeeNavbar],
  selector: 'app-employee-layout',
  styleUrls: ['./employee-layout.scss'],
  templateUrl: './employee-layout.html',
})
export class EmployeeLayout {}



// VS Code Counter: 10 code lines (08/10/2026)