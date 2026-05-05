
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserDashboardComponent } from './dashboard/user-dashboard/user-dashboard.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, UserDashboardComponent],
  template: '<app-user-dashboard></app-user-dashboard>',
  styles: []
})
export class AppComponent {
  title = 'user-dashboard-app';
}
