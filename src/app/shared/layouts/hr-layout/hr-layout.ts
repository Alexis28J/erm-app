/** Angular modules */
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** Shared components */
import { HrNavbar } from '../hr-navbar/hr-navbar';

////////////////////////////////////////////////////////////////////////////////

/**
 * HR Layout component
 * Provides the layout for HR pages, including the HR navbar and router outlet.
 */

@Component({
  imports: [RouterOutlet, HrNavbar],
  selector: 'app-hr-layout',
  styleUrls: ['./hr-layout.scss'],
  templateUrl: './hr-layout.html',
})
export class HrLayout { }



// VS Code Counter: 10 code lines (08/10/2026)